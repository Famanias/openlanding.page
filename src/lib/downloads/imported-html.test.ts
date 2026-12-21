import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  IMPORTED_HTML_SLUGS,
  readImportedTemplateHtml,
  resolveImportedHtmlCacheDir,
  serveImportedTemplateHtml,
} from "./imported-html";

const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    rmSync(tempDirs.pop()!, { recursive: true, force: true });
  }
});

describe("imported-html loader", () => {
  it("lists all 14 canonical imported-HTML slugs", () => {
    expect(IMPORTED_HTML_SLUGS).toHaveLength(14);
    expect(IMPORTED_HTML_SLUGS).toContain("axios");
    expect(IMPORTED_HTML_SLUGS).toContain("auven");
    expect(IMPORTED_HTML_SLUGS).toContain("vyra");
  });

  it("reads in priority order: DOWNLOADS_LOCAL_DIR -> .openlanding-page/imported-html -> .local-downloads", () => {
    const cwd = makeTempDir("olp-imported-");
    const customDir = makeTempDir("olp-custom-");
    const cacheDir = resolveImportedHtmlCacheDir(cwd);
    const localDir = path.join(cwd, ".local-downloads");

    mkdirSync(cacheDir, { recursive: true });
    mkdirSync(localDir, { recursive: true });

    writeFileSync(path.join(localDir, "auven.html"), "<body><h1>Local</h1></body>");
    expect(readImportedTemplateHtml("auven", { cwd, env: {} })).toContain("<h1>Local</h1>");

    writeFileSync(path.join(cacheDir, "auven.html"), "<body><h1>Cache</h1></body>");
    expect(readImportedTemplateHtml("auven", { cwd, env: {} })).toContain("<h1>Cache</h1>");

    writeFileSync(path.join(customDir, "auven.html"), "<body><h1>Custom</h1></body>");
    expect(
      readImportedTemplateHtml("auven", {
        cwd,
        env: { DOWNLOADS_LOCAL_DIR: customDir },
      }),
    ).toContain("<h1>Custom</h1>");
  });

  it("never reads from public/downloads even if a file exists there", () => {
    const cwd = makeTempDir("olp-nopub-");
    const pubDir = path.join(cwd, "public", "downloads");
    mkdirSync(pubDir, { recursive: true });
    writeFileSync(path.join(pubDir, "auven.html"), "<body><h1>Public</h1></body>");

    expect(() => readImportedTemplateHtml("auven", { cwd, env: {} })).toThrow(
      /Missing imported HTML template/,
    );
  });

  it("injects TEMPLATE_BAR before last </body> and sets Content-Type header", async () => {
    const cwd = makeTempDir("olp-serve-");
    const cacheDir = resolveImportedHtmlCacheDir(cwd);
    mkdirSync(cacheDir, { recursive: true });
    writeFileSync(
      path.join(cacheDir, "auven.html"),
      "<!doctype html><html><body><h1>Auven</h1></body></html>",
    );

    const response = serveImportedTemplateHtml("auven", { cwd, env: {} });
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/html; charset=utf-8");

    const body = await response.text();
    expect(body).toContain(
      '<script src="/olp-template-bar.js" defer data-olp-chrome></script></body>',
    );
  });

  it("returns fixture HTML only when DOWNLOADS_ALLOW_FIXTURE_FALLBACK=1 and VERCEL !== 1", async () => {
    const cwd = makeTempDir("olp-fixture-");

    expect(() =>
      readImportedTemplateHtml("axios", {
        cwd,
        env: { DOWNLOADS_ALLOW_FIXTURE_FALLBACK: "1", VERCEL: "1" },
      }),
    ).toThrow(/Missing imported HTML template/);

    const response = serveImportedTemplateHtml("axios", {
      cwd,
      env: { DOWNLOADS_ALLOW_FIXTURE_FALLBACK: "1" },
    });
    const body = await response.text();
    expect(body).toContain("<h1>");
    expect(body).toContain(
      '<script src="/olp-template-bar.js" defer data-olp-chrome></script>',
    );
  });
});
