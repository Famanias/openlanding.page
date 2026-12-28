import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { checkFavicons, normalizePartialHeadSlice } from "./check-favicons";
import { validateHtmlFavicon } from "./standalone/favicon";

const VALID_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111"/><circle cx="32" cy="32" r="14" fill="#fff"/></svg>`;
const GENERIC_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111"/><text x="32" y="42" font-size="30" fill="#fff" text-anchor="middle">A</text></svg>`;

describe("checkFavicons", () => {
  let tmpDir: string;
  let originalDownloadsLocalDir: string | undefined;

  beforeEach(() => {
    originalDownloadsLocalDir = process.env.DOWNLOADS_LOCAL_DIR;
    delete process.env.DOWNLOADS_LOCAL_DIR;
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "check-favicons-test-"));
  });

  afterEach(() => {
    if (originalDownloadsLocalDir === undefined) {
      delete process.env.DOWNLOADS_LOCAL_DIR;
    } else {
      process.env.DOWNLOADS_LOCAL_DIR = originalDownloadsLocalDir;
    }
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const write = (rel: string, content: string) => {
    const full = path.join(tmpDir, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, "utf8");
  };

  it("passes when component and patched imported templates have valid icons and valid local downloads", () => {
    write("src/app/(demo)/demo/icon.svg", VALID_SVG);
    write("assets/imported-favicons/echolog.svg", VALID_SVG);
    const dataUri = `data:image/svg+xml;base64,${Buffer.from(VALID_SVG).toString("base64")}`;
    write(
      ".local-downloads/demo.html",
      `<!DOCTYPE html><html><head><link rel="icon" type="image/svg+xml" href="${dataUri}"></head><body></body></html>`,
    );

    const res = checkFavicons({
      root: tmpDir,
      templates: [{ slug: "demo" }, { slug: "echolog" }],
    });
    expect(res).toEqual({
      ok: true,
      checkedTemplates: 2,
      checkedLocalDownloads: 1,
      errors: [],
    });
  });

  it("fails on generic letter placeholder SVGs and relative download icon hrefs", () => {
    write("src/app/(demo)/demo/icon.svg", GENERIC_SVG);
    write(
      ".local-downloads/demo.html",
      `<!DOCTYPE html><html><head><link rel="icon" href="/icon.svg"></head><body></body></html>`,
    );

    const res = checkFavicons({
      root: tmpDir,
      templates: [{ slug: "demo" }],
    });
    expect(res.ok).toBe(false);
    expect(res.errors.length).toBeGreaterThanOrEqual(2);
    expect(res.errors.some((e) => /generic/i.test(e))).toBe(true);
    expect(res.errors.some((e) => /non-inline/i.test(e))).toBe(true);
  });

  it("ignores Offline CI fixture HTML in .openlanding-page/imported-html/", () => {
    write("assets/imported-favicons/echolog.svg", VALID_SVG);
    write(
      ".openlanding-page/imported-html/echolog.html",
      `<!DOCTYPE html><html><head></head><body>Offline CI fixture for echolog</body></html>`,
    );

    const res = checkFavicons({
      root: tmpDir,
      templates: [{ slug: "echolog" }],
    });
    expect(res.ok).toBe(true);
  });

  it("preserves a valid <link rel=icon> between a closed <style> and a truncated trailing <style> or <script>", () => {
    const dataUri = `data:image/svg+xml;base64,${Buffer.from(VALID_SVG).toString("base64")}`;
    const truncatedStyleSlice =
      `<!DOCTYPE html><html><head>` +
      `<style>body{margin:0}</style>` +
      `<link rel="icon" type="image/svg+xml" href="${dataUri}">` +
      `<style>.huge { background: url("data:image/png;base64,AAAA`;

    const normalizedStyle = normalizePartialHeadSlice(truncatedStyleSlice);
    expect(validateHtmlFavicon("demo", normalizedStyle)).toEqual({ ok: true, errors: [] });

    const truncatedScriptSlice =
      `<!DOCTYPE html><html><head>` +
      `<style>body{margin:0}</style>` +
      `<link rel="icon" type="image/svg+xml" href="${dataUri}">` +
      `<script>const bundle = "truncated...`;

    const normalizedScript = normalizePartialHeadSlice(truncatedScriptSlice);
    expect(validateHtmlFavicon("demo", normalizedScript)).toEqual({ ok: true, errors: [] });
  });
});
