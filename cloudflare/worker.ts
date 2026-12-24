import { NextRequest } from "next/server";
import * as analytics from "../src/app/api/analytics/event/route";
import * as githubCallback from "../src/app/api/auth/github/callback/route";
import * as github from "../src/app/api/auth/github/route";
import * as googleCallback from "../src/app/api/auth/google/callback/route";
import * as google from "../src/app/api/auth/google/route";
import * as logout from "../src/app/api/auth/logout/route";
import * as session from "../src/app/api/auth/session/route";
import * as download from "../src/app/api/downloads/[slug]/route";
import * as recentDownloads from "../src/app/api/downloads/recent/route";
import * as downloads from "../src/app/api/downloads/route";
import * as githubStars from "../src/app/api/github-stars/route";
import * as mcp from "../src/app/api/mcp/route";
import * as vote from "../src/app/api/votes/[slug]/route";
import * as myVotes from "../src/app/api/votes/me/route";
import * as votes from "../src/app/api/votes/route";
import * as oldDownloads from "../src/app/downloads/[[...path]]/route";
import { setDownloadsBucket, type DownloadsBucket } from "../src/lib/downloads/storage";
import { readOnlyBucket } from "./downloads-bucket";
import { withFiles, type LoadedFiles } from "./fs-shim";
import { serveGated, type Assets, type GatedKind } from "./gated";
import gated from "./generated/gated.json";
import redirects from "./generated/redirects.json";
import videos from "./generated/videos.json";
import { prebuiltCall } from "./mcp";
import { nativePipe } from "./pipe";
import { applyRange } from "./range";
import { matchRedirect } from "./redirect";

interface Env {
  ASSETS: Assets;
  /** Private template downloads. The test copy has no such binding, so its downloads answer 503. */
  DOWNLOADS?: DownloadsBucket;
}
interface Context { waitUntil(promise: Promise<unknown>): void }
type Handler = (request: NextRequest, context: { params: Promise<{ slug: string }> }) => Promise<Response> | Response;
type Route = Partial<Record<string, unknown>>;

const LIVE_HOST = "www.openlanding.page";
const MAX_MCP_BYTES = 64 * 1024;
const VIDEO_SIZES: Record<string, number> = videos;

const ROUTES: Record<string, Route> = {
  "/api/analytics/event": analytics,
  "/api/auth/github": github,
  "/api/auth/github/callback": githubCallback,
  "/api/auth/google": google,
  "/api/auth/google/callback": googleCallback,
  "/api/auth/logout": logout,
  "/api/auth/session": session,
  "/api/mcp": mcp,
  "/api/votes/me": myVotes,
};
/** The same answer for everyone, so one visitor's request can serve the next ones. */
const PUBLIC_ROUTES: Record<string, Route> = {
  "/api/downloads": downloads,
  "/api/downloads/recent": recentDownloads,
  "/api/github-stars": githubStars,
  "/api/votes": votes,
};
const GATED: Record<string, GatedKind> = { "shopify/bundle": "shopify", "wordpress/theme": "wp-theme", "wordpress/elementor": "elementor" };

async function call(route: Route, request: Request, slug = ""): Promise<Response> {
  const head = request.method === "HEAD" && !route.HEAD;
  const handler = route[head ? "GET" : request.method] as Handler | undefined;
  if (!handler) {
    const allow = ["GET", "HEAD", "POST", "DELETE", "OPTIONS"].filter(method => route[method]).join(", ");
    return new Response(null, { status: 405, headers: { Allow: allow } });
  }
  const response = await handler(new NextRequest(request), { params: Promise.resolve({ slug }) });
  return head ? new Response(null, response) : response;
}

async function cached(route: Route, request: Request, context: Context): Promise<Response> {
  if (request.method !== "GET") return call(route, request);
  const cache = (caches as unknown as { default: Cache }).default;
  const key = new Request(request.url);
  const hit = await cache.match(key);
  if (hit) {
    // With the stored copy's age the browser would call its own 60-second copy expired and ask again.
    const copy = new Response(hit.body, hit);
    copy.headers.delete("Age");
    return copy;
  }
  const response = await call(route, request);
  // Each route's own s-maxage=300 decides how long the copy lives.
  if (response.status === 200) context.waitUntil(cache.put(key, response.clone()));
  return response;
}

/** Answers one call from its prebuilt file, streamed around the caller's id. */
async function prebuiltMcp(request: Request, text: string, assets: Assets, context: Context): Promise<Response | null> {
  let message: unknown;
  try { message = JSON.parse(text); } catch { return null; }
  const call = prebuiltCall(message);
  const asset = call && await assets.fetch(new URL(`/${call.file}`, request.url));
  if (!asset?.ok || !asset.body) return null;

  const { readable, writable } = nativePipe();
  const send = async (part: string) => {
    const writer = writable.getWriter();
    await writer.write(new TextEncoder().encode(part));
    writer.releaseLock();
  };
  context.waitUntil((async () => {
    await send(`{"jsonrpc":"2.0","id":${JSON.stringify(call!.id)},"result":`);
    await asset.body!.pipeTo(writable, { preventClose: true });
    await send("}");
    await writable.close();
  })());
  const headers = new Headers((await mcp.OPTIONS()).headers);
  headers.set("Content-Type", "application/json");
  return new Response(readable, { status: 200, headers });
}

/** Loads the files the MCP tools read from disk, for the templates named in this request. */
async function callMcp(request: Request, assets: Assets, context: Context): Promise<Response> {
  if (request.method !== "POST" || Number(request.headers.get("content-length") ?? 0) > MAX_MCP_BYTES) return call(mcp, request);
  const reader = request.clone().body?.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (let part = await reader?.read(); part && !part.done && text.length <= MAX_MCP_BYTES; part = await reader?.read()) {
    text += decoder.decode(part.value, { stream: true });
  }
  void reader?.cancel();

  const files: LoadedFiles = new Map();
  if (text.length <= MAX_MCP_BYTES) {
    const answer = await prebuiltMcp(request, text, assets, context);
    if (answer) return answer;
    const slugs = new Set([...text.matchAll(/"slug"\s*:\s*"\s*([A-Za-z0-9-]+)\s*"/g)].map(match => match[1].toLowerCase()));
    const names = [...slugs].slice(0, 10).flatMap(slug => [
      `${slug}-prompt.md`, `${slug}-webflow-prompt.md`, `${slug}-webflow.json`, `shopify-ssr/${slug}.json`,
    ]);
    if (names.length > 0) names.push("shopify-runtime/manifest.json");
    await Promise.all(names.map(async name => {
      const asset = await assets.fetch(new URL(`/copy/${name}`, request.url));
      if (!asset.ok && asset.status !== 404) throw new Error(`Could not load /copy/${name}: ${asset.status}`);
      files.set(`copy/${name}`, asset.ok ? await asset.text() : null);
    }));
  }
  return withFiles(files, () => call(mcp, request));
}

async function wordpressPrompt(request: Request, url: URL, slug: string, assets: Assets): Promise<Response> {
  const format = url.searchParams.get("format");
  if (format !== null && format !== "block-theme" && format !== "elementor") {
    return Response.json(
      { error: "Invalid format. Expected 'block-theme' or 'elementor'." },
      { status: 400, headers: { "x-content-type-options": "nosniff" } },
    );
  }
  const asset = await assets.fetch(new URL(`/api/wordpress/${slug.toLowerCase()}/prompt${format === "elementor" ? "-elementor" : ""}`, url));
  return asset.ok ? asset : unknownSlug();
}

const unknownSlug = () =>
  Response.json({ error: "Unknown template slug" }, { status: 404, headers: { "x-content-type-options": "nosniff" } });

async function api(request: Request, url: URL, env: Env, context: Context): Promise<Response> {
  const path = url.pathname;
  if (path === "/api/mcp") return callMcp(request, env.ASSETS, context);
  if (Object.hasOwn(PUBLIC_ROUTES, path)) return cached(PUBLIC_ROUTES[path], request, context);
  if (Object.hasOwn(ROUTES, path)) return call(ROUTES[path], request);

  const [, , group, slug = "", action, extra] = path.split("/");
  if (group === "votes" && slug && !action) return call(vote, request, slug);
  if (group === "downloads" && slug && !action) return call(download, request, slug);
  if ((group === "shopify" || group === "wordpress") && action && extra === undefined) {
    const kind = GATED[`${group}/${action}`];
    if (kind || action === "prompt") {
      if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
      if (kind) return serveGated(request, kind, slug, env.ASSETS, gated.folder);
      return group === "wordpress" ? wordpressPrompt(request, url, slug, env.ASSETS) : unknownSlug();
    }
  }
  return Response.json({ error: "Not found." }, { status: 404, headers: { "Cache-Control": "no-store" } });
}

async function notFound(url: URL, env: Env): Promise<Response> {
  const page = await env.ASSETS.fetch(new URL("/404", url));
  return new Response(page.body, { status: 404, headers: page.headers });
}

// Runs only for addresses that are not static files, plus videos and signed-in files (run_worker_first in wrangler.jsonc).
async function handle(request: Request, env: Env, context: Context): Promise<Response> {
  const url = new URL(request.url);
  if (/^\/+_gated(\/|$)/i.test(url.pathname)) return notFound(url, env);
  if (Object.hasOwn(VIDEO_SIZES, url.pathname)) {
    return applyRange(request, await env.ASSETS.fetch(request), VIDEO_SIZES[url.pathname], index =>
      env.ASSETS.fetch(new URL(`/_video${url.pathname}/${index}`, url)));
  }
  if (url.pathname.startsWith("/api/")) {
    try {
      return await api(request, url, env, context);
    } catch (error) {
      console.error("API request failed", url.pathname, error instanceof Error ? error.message : "unknown error");
      // A clicked link, such as a sign-in button, must land on a page and not on raw JSON.
      if (request.headers.get("sec-fetch-mode") === "navigate") {
        return new Response(null, { status: 302, headers: { Location: "/login?error=unavailable", "Cache-Control": "no-store" } });
      }
      return Response.json({ error: "This is temporarily unavailable. Please try again." }, { status: 503, headers: { "Cache-Control": "no-store" } });
    }
  }
  if (url.pathname === "/downloads" || url.pathname.startsWith("/downloads/")) return call(oldDownloads, request);
  return matchRedirect(url, redirects) ?? notFound(url, env);
}

const worker = {
  async fetch(request: Request, env: Env, context: Context): Promise<Response> {
    setDownloadsBucket(env.DOWNLOADS && readOnlyBucket(env.DOWNLOADS));
    const response = await handle(request, env, context);
    const copy = new Response(response.body, response);
    copy.headers.set("Strict-Transport-Security", "max-age=63072000"); // _headers covers static files only.
    if (new URL(request.url).hostname === LIVE_HOST) return copy;
    copy.headers.set("X-Robots-Tag", "noindex, nofollow");
    copy.headers.set("X-Served-By", "worker"); // Lets tests see which responses ran code.
    return copy;
  },
};
export default worker;
