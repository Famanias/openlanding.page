import redirects from "./generated/redirects.json";
import { matchRedirect } from "./redirect";

interface Env {
  ASSETS: { fetch(input: Request | URL): Promise<Response> };
}

const LIVE_HOST = "www.openlanding.page";

// Runs only for addresses that are not static files: the API, pattern redirects and unknown pages.
async function handle(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/downloads/")) {
    // A clicked link must land on a page, not on raw JSON.
    if (request.headers.get("sec-fetch-mode") === "navigate") {
      return new Response(null, { status: 302, headers: { Location: "/login?error=unavailable", "Cache-Control": "no-store" } });
    }
    return Response.json(
      { error: "Sign-in, voting and downloads are temporarily unavailable. Templates and prompts still work." },
      { status: 503, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } },
    );
  }
  const moved = matchRedirect(url, redirects);
  if (moved) return moved;
  const page = await env.ASSETS.fetch(new URL("/404", url));
  return new Response(page.body, { status: 404, headers: page.headers });
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const response = await handle(request, env);
    if (new URL(request.url).hostname === LIVE_HOST) return response;
    const copy = new Response(response.body, response);
    copy.headers.set("X-Robots-Tag", "noindex, nofollow");
    copy.headers.set("X-Served-By", "worker"); // Lets tests see which responses ran code.
    return copy;
  },
};
export default worker;
