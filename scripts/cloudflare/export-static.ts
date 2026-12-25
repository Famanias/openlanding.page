import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { IMPORTED_HTML_SLUGS } from "../../src/lib/downloads/imported-html";
import { SITE_URL } from "../../src/lib/site";
import { exportGated } from "./export-gated";
import { PIECE_BYTES } from "../../cloudflare/range";
import type { RedirectRule } from "../../cloudflare/redirect";

interface NextRedirect { source: string; destination: string; regex: string; statusCode: number; has?: unknown }
interface Meta { postponed?: string; headers?: Record<string, string> }

export interface ExportOptions {
  nextDir: string;
  publicDir: string;
  outDir: string;
  generatedDir: string;
  /** Blocks every address from search engines, for a copy that is not the real site. */
  testCopy?: boolean;
}

const MAX_FILE_BYTES = 25 * 1024 * 1024;
export const MAX_FILES = 20_000;
const HSTS = "Strict-Transport-Security: max-age=63072000"; // Same as the live site on Vercel.
const TEXT_PROMPT = [
  "Content-Type: text/markdown; charset=utf-8",
  "X-Content-Type-Options: nosniff",
  "Cache-Control: public, max-age=3600, s-maxage=86400",
];

/** Turns a finished `next build` into plain files that Cloudflare serves without running the Worker. */
export function exportStatic(options: ExportOptions): { files: number; redirects: number } {
  const { nextDir, publicDir, outDir, generatedDir, testCopy = false } = options;
  const readJson = <T>(file: string): T => JSON.parse(fs.readFileSync(file, "utf8")) as T;
  const { routes } = readJson<{ routes: Record<string, unknown> }>(path.join(nextDir, "prerender-manifest.json"));
  const routing = readJson<{ redirects: NextRedirect[]; rewrites: { afterFiles: { destination: string }[] } }>(
    path.join(nextDir, "routes-manifest.json"),
  );

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.cpSync(publicDir, outDir, {
    recursive: true,
    filter: source => path.relative(publicDir, source).split(path.sep)[0] !== "downloads",
  });
  fs.cpSync(path.join(nextDir, "static"), path.join(outDir, "_next", "static"), { recursive: true });

  const write = (file: string, content: string | Buffer) => {
    const target = path.join(outDir, file);
    if (fs.existsSync(target) && !fs.readFileSync(target).equals(Buffer.from(content))) {
      throw new Error(`Two sources want the same address: ${file}`);
    }
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  };

  // `/templates/<slug>/...` is a rewrite to `/<slug>/...`, so finished files move to their public address.
  const mounted = new Set(routing.rewrites.afterFiles.map(rule => rule.destination.split("/")[1]));
  const exact: string[] = [];
  const written = new Set<string>();
  for (const route of Object.keys(routes)) {
    if (route.startsWith("/api/") || route === "/_global-error") continue;
    const source = path.join(nextDir, "server", "app", route === "/" ? "index" : route);
    const meta = readJson<Meta>(`${source}.meta`);
    if (meta.postponed) throw new Error(`${route} needs a server at request time, so it cannot be a static file.`);

    const type = meta.headers?.["content-type"] ?? "text/html";
    const isPage = type.startsWith("text/html");
    const body = fs.readFileSync(fs.existsSync(`${source}.html`) ? `${source}.html` : `${source}.body`);
    if (isPage && body.includes("Offline CI fixture")) throw new Error(`${route} is placeholder text, not the real template.`);
    if (isPage && body.includes("/_next/image?url=")) {
      throw new Error(`${route} needs the image optimiser. Build with DEPLOY_PLATFORM=cloudflare.`);
    }

    const address = route === "/_not-found" ? "/404" : route === "/" ? "/index"
      : mounted.has(route.split("/")[1]) ? `/templates${route}` : route;
    const file = isPage ? `${address}.html` : type === "image/png" && !address.endsWith(".png") ? `${address}.png` : address;
    write(file, route === "/robots.txt" && testCopy ? "User-agent: *\nDisallow: /\n" : body);
    written.add(address);
    // Pages link icons and share images at these older addresses; exact rules keep them off the Worker.
    if (!isPage) for (const old of new Set([route, address])) if (old !== file) exact.push(`${old} ${file} 308`);
  }
  for (const slug of IMPORTED_HTML_SLUGS) {
    if (!written.has(`/templates/${slug}`)) throw new Error(`Imported template "${slug}" is missing from the build.`);
  }

  // Cloudflare allows 2,000 exact rules but only 100 patterns, and its rules are case-sensitive while Next.js's are not.
  // So the Worker gets every rule, for patterns and for addresses typed with capitals.
  const rules: RedirectRule[] = [];
  for (const rule of routing.redirects) {
    if (rule.has) continue; // Bare domain to www: a Cloudflare zone rule, so it costs no Worker request.
    const keys = [...rule.source.matchAll(/:(\w+)/g)].map(match => match[1]);
    if (keys.length === 0) exact.push(`${rule.source} ${rule.destination} ${rule.statusCode}`);
    rules.push({ source: rule.source, regex: rule.regex, keys, destination: rule.destination, status: rule.statusCode });
  }
  fs.mkdirSync(generatedDir, { recursive: true });
  fs.writeFileSync(path.join(generatedDir, "redirects.json"), JSON.stringify(rules));
  write("_redirects", `${exact.join("\n")}\n`);

  const rule = (source: string, ...headers: string[]) => [source, ...headers.map(header => `  ${header}`)].join("\n");
  const noindex = "X-Robots-Tag: noindex, nofollow";
  const headers = [
    rule("/*", HSTS),
    rule("/api/github-stars", "Content-Type: application/json", "Cache-Control: public, max-age=3600"),
    rule("/_next/static/*", "Cache-Control: public, max-age=31536000, immutable"),
    rule("/gallery/*", "Cache-Control: public, max-age=86400"),
    // Each video request runs the Worker, so repeat visits should use the browser's copy.
    ...["/*.mp4", "/*.webm"].map(files => rule(files, "Cache-Control: public, max-age=86400")),
    // Cloudflare sends no charset (wrangler dev does), and browsers then garble symbols such as an en dash.
    rule("/*.txt", "Content-Type: text/plain; charset=utf-8"),
    rule("/*.md", "Content-Type: text/markdown; charset=utf-8"),
    rule("/templates/:slug", "Content-Type: text/html; charset=utf-8"),
    ...["/templates/:slug", "/loyly-and-alder", "/mega-city"].flatMap(page => [
      rule(page, `Link: <${SITE_URL}${page}>; rel="canonical"`),
      rule(`${page}/opengraph-image-*`, "X-Robots-Tag: noindex"),
    ]),
    rule("/api/shopify/:slug/prompt", ...TEXT_PROMPT),
    rule("/api/wordpress/:slug/prompt", ...TEXT_PROMPT),
    rule("/api/wordpress/:slug/prompt-elementor", ...TEXT_PROMPT),
    rule("/_mcp/*", noindex),
    rule("/_video/*", noindex),
    // Preview hosts only: search engines must never list a second copy of the site.
    rule("https://:worker.:account.workers.dev/*", noindex),
    rule("https://preview.openlanding.page/*", noindex),
    ...(testCopy ? [rule("/*", noindex)] : []),
  ];
  write("_headers", `${headers.join("\n")}\n`);

  const files = fs.readdirSync(outDir, { recursive: true, withFileTypes: true }).filter(entry => entry.isFile());
  const videos = files.filter(file => /\.(mp4|webm)$/.test(file.name)).map(file => path.join(file.parentPath, file.name));
  fs.writeFileSync(path.join(generatedDir, "videos.json"), JSON.stringify(Object.fromEntries(videos.map(file => [
    new URL(path.relative(outDir, file).replaceAll("\\", "/"), "https://x/").pathname, fs.statSync(file).size,
  ]))));
  let count = files.length;
  for (const video of videos) {
    const bytes = fs.readFileSync(video);
    const folder = path.join(outDir, "_video", path.relative(outDir, video));
    fs.mkdirSync(folder, { recursive: true });
    for (let index = 0; index * PIECE_BYTES < bytes.length; index += 1, count += 1) {
      fs.writeFileSync(path.join(folder, String(index)), bytes.subarray(index * PIECE_BYTES, (index + 1) * PIECE_BYTES));
    }
  }
  const tooBig = files.filter(file => fs.statSync(path.join(file.parentPath, file.name)).size > MAX_FILE_BYTES);
  if (count > MAX_FILES || tooBig.length > 0 || exact.length > 2_000 || headers.length > 100) {
    throw new Error(
      `Over a Cloudflare limit: ${count} files, ${tooBig.length} over 25 MiB, ` +
      `${exact.length} exact redirects, ${headers.length} header rules.`,
    );
  }
  return { files: count, redirects: exact.length + rules.filter(rule => rule.keys.length > 0).length };
}

/** Page text of the Meridian template, which shows a made-up app running on the visitor's own computer. */
const SHOWN_LOCAL_ADDRESS = /127\.0\.0\.1 · local|<strong>127\.0\.0\.1<\/strong>|Bind address: 127\.0\.0\.1/g;

/** A build address in a finished page breaks share images and links for everyone. */
export function assertNoBuildAddresses(outDir: string): void {
  const bad: string[] = [];
  for (const entry of fs.readdirSync(outDir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !/\.(html|xml|txt|md|webmanifest)$|^prompt(-elementor)?$|^_redirects$/.test(entry.name)) continue;
    const file = path.join(entry.parentPath, entry.name);
    const found = fs.readFileSync(file, "utf8").replace(SHOWN_LOCAL_ADDRESS, "").match(/.{0,30}(localhost|127\.0\.0\.1|workers\.dev).{0,30}/);
    if (found) bad.push(`${path.relative(outDir, file)}: ${found[0]}`);
  }
  if (bad.length > 0) throw new Error(`Build addresses in ${bad.length} exported files:\n${bad.slice(0, 20).join("\n")}`);
}

/** GitHub refuses most calls from Cloudflare's shared addresses, so the star count is read once per build. */
async function exportStars(outDir: string): Promise<void> {
  const reply = await fetch("https://api.github.com/repos/Famanias/openlanding.page", {
    headers: {
      Accept: "application/vnd.github+json", "User-Agent": "openlandingpage",
      ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }), // Shared build machines run out of anonymous calls.
    },
  }).then(response => response.json() as Promise<{ stargazers_count?: number }>, () => null);
  if (!Number.isSafeInteger(reply?.stargazers_count)) {
    return console.warn("GitHub did not answer: the star count will show as unavailable.");
  }
  fs.mkdirSync(path.join(outDir, "api"), { recursive: true });
  fs.writeFileSync(path.join(outDir, "api", "github-stars"), JSON.stringify({ stars: reply!.stargazers_count }));
}

// cf:build builds the site first; add --test-copy for a copy that search engines must not list.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.includes("--build")) {
    execSync("bun run build", { stdio: "inherit", env: { ...process.env, DEPLOY_PLATFORM: "cloudflare" } });
  }
  const testCopy = process.argv.includes("--test-copy");
  const target = { outDir: "dist-cloudflare", generatedDir: "cloudflare/generated" };
  const result = exportStatic({ nextDir: ".next", publicDir: "public", ...target, testCopy });
  void exportGated(target).then(async exports => {
    await exportStars(target.outDir);
    assertNoBuildAddresses(target.outDir);
    if (result.files + exports >= MAX_FILES) throw new Error(`Over the Cloudflare limit: ${result.files + exports} files.`);
    console.log(
      `${testCopy ? "TEST COPY (noindex)" : "REAL SITE"}: ${result.files + exports} files, ${result.redirects} redirects.`,
    );
  });
}
