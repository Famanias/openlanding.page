import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { checkFavicons } from "./check-favicons";

const VALID_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111"/><circle cx="32" cy="32" r="14" fill="#fff"/></svg>`;
const GENERIC_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111"/><text x="32" y="42" font-size="30" fill="#fff" text-anchor="middle">A</text></svg>`;

describe("checkFavicons", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "check-favicons-test-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const write = (rel: string, content: string) => {
    const full = path.join(tmpDir, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, "utf8");
  };

  it("passes when component templates and imported-html files have valid favicons", () => {
    write("src/app/(demo)/demo/icon.svg", VALID_SVG);
    const dataUri = `data:image/svg+xml;base64,${Buffer.from(VALID_SVG).toString("base64")}`;
    write(
      "imported-html/echolog.html",
      `<!DOCTYPE html><html><head><link rel="icon" type="image/svg+xml" href="${dataUri}"></head><body><h1>ECHOLOG</h1></body></html>`,
    );

    const res = checkFavicons({
      root: tmpDir,
      templates: [{ slug: "demo" }, { slug: "echolog" }],
    });
    expect(res).toEqual({
      ok: true,
      checkedTemplates: 2,
      errors: [],
    });
  });

  it("fails loudly when an imported-html file is missing", () => {
    const res = checkFavicons({
      root: tmpDir,
      templates: [{ slug: "echolog" }],
    });
    expect(res.ok).toBe(false);
    expect(res.errors[0]).toMatch(/missing imported-html\/echolog\.html/);
  });

  it("fails on generic letter placeholder SVGs, relative icon hrefs, and Offline CI fixtures", () => {
    write("src/app/(demo)/demo/icon.svg", GENERIC_SVG);
    write(
      "imported-html/echolog.html",
      `<!DOCTYPE html><html><head></head><body>Offline CI fixture for echolog</body></html>`,
    );
    write(
      "imported-html/vyra.html",
      `<!DOCTYPE html><html><head><link rel="icon" href="/icon.svg"></head><body><h1>VYRA</h1></body></html>`,
    );

    const res = checkFavicons({
      root: tmpDir,
      templates: [{ slug: "demo" }, { slug: "echolog" }, { slug: "vyra" }],
    });
    expect(res.ok).toBe(false);
    expect(res.errors.some((e) => /generic/i.test(e))).toBe(true);
    expect(res.errors.some((e) => /Offline CI fixture/.test(e))).toBe(true);
    expect(res.errors.some((e) => /non-inline/.test(e))).toBe(true);
  });
});
