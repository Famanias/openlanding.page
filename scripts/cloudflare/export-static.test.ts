import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { IMPORTED_HTML_SLUGS } from "../../src/lib/downloads/imported-html";
import { assertNoBuildAddresses, exportStatic } from "./export-static";

let root: string;
const put = (file: string, content: string) => {
  const target = path.join(root, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
};
const page = (route: string, content: string, meta: object = {}, ext = "html") => {
  put(`next/server/app${route}.${ext}`, content);
  put(`next/server/app${route}.meta`, JSON.stringify(meta));
};
const typed = (type: string) => ({ headers: { "content-type": type } });
const run = (testCopy = false) => exportStatic({
  nextDir: path.join(root, "next"), publicDir: path.join(root, "public"),
  outDir: path.join(root, "out"), generatedDir: path.join(root, "generated"), testCopy,
});
const read = (file: string) => fs.readFileSync(path.join(root, "out", file), "utf8");
const exists = (file: string) => fs.existsSync(path.join(root, "out", file));

const routes = [
  "/", "/_not-found", "/_global-error", "/api/auth/session", "/robots.txt", "/aerune", "/mega-city",
  "/aerune/opengraph-image-15mzhy", "/aerune/icon-15mzhy.svg", ...IMPORTED_HTML_SLUGS.map(slug => `/${slug}`),
];

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), "export-static-"));
  put("next/static/chunks/a.js", "js");
  put("public/gallery/aerune.webp", "img");
  put("public/downloads/secret.html", "private");
  put("public/templates/aerune/a clip.mp4", "12345");
  page("/index", "home"); page("/_not-found", "missing", { status: 404 }); page("/_global-error", "error");
  page("/api/auth/session", "{}", typed("application/json"), "body");
  page("/robots.txt", "Allow: /", typed("text/plain"), "body");
  page("/aerune", "aerune page"); page("/mega-city", "mega page");
  put("next/server/app/aerune.rsc", "rsc"); put("next/server/app/aerune.segments/_tree.segment.rsc", "rsc");
  page("/aerune/opengraph-image-15mzhy", "png", typed("image/png"), "body");
  page("/aerune/icon-15mzhy.svg", "svg", typed("image/svg+xml"), "body");
  for (const slug of IMPORTED_HTML_SLUGS) page(`/${slug}`, `real ${slug}`, typed("text/html; charset=utf-8"), "body");
  put("next/prerender-manifest.json", JSON.stringify({ routes: Object.fromEntries(routes.map(route => [route, {}])) }));
  put("next/routes-manifest.json", JSON.stringify({
    redirects: [
      { source: "/:path*", destination: "https://www.openlanding.page/:path*", regex: "x", statusCode: 308, has: [{}] },
      { source: "/templates", destination: "/landing-page-templates", regex: "x", statusCode: 308 },
      { source: "/aerune/:path*", destination: "/templates/aerune/:path*", regex: "^/aerune/(.*)$", statusCode: 308 },
    ],
    rewrites: { afterFiles: ["aerune", ...IMPORTED_HTML_SLUGS].map(slug => ({ destination: `/${slug}/:path*` })) },
  }));
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

describe("exportStatic", () => {
  it("puts every finished file at its public address and leaves internal files out", () => {
    run();
    expect(read("index.html")).toBe("home");
    expect(read("404.html")).toBe("missing");
    expect(read("templates/aerune.html")).toBe("aerune page");
    expect(read("mega-city.html")).toBe("mega page");
    expect(read("templates/auven.html")).toBe("real auven");
    expect(read("_next/static/chunks/a.js")).toBe("js");
    const all = fs.readdirSync(path.join(root, "out"), { recursive: true }).map(String);
    expect(all.filter(file => /rsc|meta|segments|_global-error|session|secret|^downloads/.test(file))).toEqual([]);
  });

  it("notes the size of every video for the Worker and stores it in pieces", () => {
    run();
    expect(read("_video/templates/aerune/a clip.mp4/0")).toBe("12345");
    expect(JSON.parse(fs.readFileSync(path.join(root, "generated/videos.json"), "utf8"))).toEqual({ "/templates/aerune/a%20clip.mp4": 5 });
  });

  it("gives share images a .png name and keeps their older addresses off the Worker", () => {
    run();
    expect(read("templates/aerune/opengraph-image-15mzhy.png")).toBe("png");
    expect(exists("templates/aerune/icon-15mzhy.svg")).toBe(true);
    expect(read("_redirects").trim().split("\n")).toEqual([
      "/aerune/opengraph-image-15mzhy /templates/aerune/opengraph-image-15mzhy.png 308",
      "/templates/aerune/opengraph-image-15mzhy /templates/aerune/opengraph-image-15mzhy.png 308",
      "/aerune/icon-15mzhy.svg /templates/aerune/icon-15mzhy.svg 308",
      "/templates /landing-page-templates 308",
    ]);
    expect(JSON.parse(fs.readFileSync(path.join(root, "generated/redirects.json"), "utf8"))).toEqual([
      { source: "/templates", regex: "x", keys: [], destination: "/landing-page-templates", status: 308 },
      { source: "/aerune/:path*", regex: "^/aerune/(.*)$", keys: ["path"], destination: "/templates/aerune/:path*", status: 308 },
    ]);
  });

  it("exports icon.png routes without double .png.png extensions for mounted and unmounted templates", () => {
    const pngRoutes = [...routes, "/aerune/icon-15mzhy.png", "/mega-city/icon-15mzhy.png"];
    page("/aerune/icon-15mzhy.png", "png-aerune", typed("image/png"), "body");
    page("/mega-city/icon-15mzhy.png", "png-mega", typed("image/png"), "body");
    put("next/prerender-manifest.json", JSON.stringify({ routes: Object.fromEntries(pngRoutes.map(route => [route, {}])) }));
    run();
    expect(read("templates/aerune/icon-15mzhy.png")).toBe("png-aerune");
    expect(exists("templates/aerune/icon-15mzhy.png.png")).toBe(false);
    expect(read("mega-city/icon-15mzhy.png")).toBe("png-mega");
    expect(exists("mega-city/icon-15mzhy.png.png")).toBe(false);
    const redirects = read("_redirects").trim().split("\n");
    expect(redirects).toContain("/aerune/icon-15mzhy.png /templates/aerune/icon-15mzhy.png 308");
    expect(redirects).not.toContain("/mega-city/icon-15mzhy.png /mega-city/icon-15mzhy.png 308");
  });

  it("sends the live site's HTTPS header with every file and marks fictional demo pages noindex, nofollow", () => {
    run();
    const headers = read("_headers");
    expect(headers).toMatch(/^\/\*\n  Strict-Transport-Security: max-age=63072000\n/);
    expect(headers).not.toContain('rel="canonical"');
    expect(headers).not.toContain("/api/github-stars");
    expect(exists("api/github-stars")).toBe(false);
    for (const page of ["/templates/:slug", "/loyly-and-alder", "/mega-city"]) {
      expect(headers).toContain(`${page}\n  X-Robots-Tag: noindex, nofollow\n`);
    }
  });

  it.each([
    ["templates/baro.html", '<meta property="og:image" content="http://localhost:3000/baro/opengraph-image">'],
    ["sitemap.xml", "<loc>https://x.workers.dev/</loc>"],
    ["llms.txt", "http://127.0.0.1:3000"],
    ["api/shopify/baro/prompt", "see http://localhost:3000"],
  ])("refuses a build address in %s", (file, content) => {
    run();
    const out = path.join(root, "out");
    put("out/templates/meridian.html", "<span>Bind address</span><strong>127.0.0.1</strong><span>127.0.0.1 · local</span>");
    expect(() => assertNoBuildAddresses(out)).not.toThrow();
    put(`out/${file}`, content);
    expect(() => assertNoBuildAddresses(out)).toThrow(/Build addresses in 1 exported files/);
  });

  it("blocks search engines everywhere only for a test copy", () => {
    run();
    expect(read("robots.txt")).toBe("Allow: /");
    expect(read("_headers")).not.toMatch(/^\/\*\n  X-Robots-Tag/m);
    expect(read("_headers")).toContain("/*.mp4\n  Cache-Control: public, max-age=86400\n");
    expect(read("_headers")).toContain("/*.txt\n  Content-Type: text/plain; charset=utf-8\n");
    run(true);
    expect(read("robots.txt")).toBe("User-agent: *\nDisallow: /\n");
    expect(read("_headers")).toContain("\n/*\n  X-Robots-Tag: noindex, nofollow\n");
  });

  it.each([
    ["placeholder text", () => page("/auven", "Offline CI fixture for auven.", typed("text/html"), "body"), /placeholder/],
    ["a page that needs a server", () => page("/aerune", "x", { postponed: "state" }), /needs a server/],
    ["a page that needs the image optimiser", () => page("/aerune", '<img src="/_next/image?url=a">'), /optimiser/],
    ["two different files for one address", () => put("public/templates/aerune.html", "other"), /same address/],
    ["a missing imported template", () => put("next/prerender-manifest.json",
      JSON.stringify({ routes: Object.fromEntries(routes.filter(route => route !== "/vyra").map(route => [route, {}])) })), /"vyra" is missing/],
    ["a file over 25 MiB", () => put("public/big.bin", "x".repeat(25 * 1024 * 1024 + 1)), /1 over 25 MiB/],
  ])("refuses %s", (_name, breakIt, message) => {
    breakIt();
    expect(() => run()).toThrow(message);
  });
});
