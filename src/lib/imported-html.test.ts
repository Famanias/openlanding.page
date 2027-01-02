import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  IMPORTED_HTML_SLUGS,
  readImportedTemplateHtml,
  serveImportedTemplateHtml,
  type ImportedHtmlSlug,
} from "./imported-html";

describe("local imported HTML helper", () => {
  it("lists all 14 canonical imported HTML slugs in sorted order", () => {
    expect(IMPORTED_HTML_SLUGS).toEqual([
      "auven",
      "axios",
      "cirro",
      "echolog",
      "khora",
      "meridian",
      "nema",
      "orova",
      "pitchlane",
      "rooted",
      "stillwater",
      "strata",
      "velora",
      "vyra",
    ]);
    expect(IMPORTED_HTML_SLUGS).toHaveLength(14);
  });

  it("reads every committed imported-html/<slug>.html cleanly with MIT header and zero hosting markers", () => {
    for (const slug of IMPORTED_HTML_SLUGS) {
      const html = readImportedTemplateHtml(slug);
      expect(html, slug).toContain("MIT License");
      expect(html, slug).toMatch(/<h1[\s>]/i);
      expect(html, slug).not.toMatch(/olp-template-bar/i);
      expect(html, slug).not.toMatch(/cloudflareinsights|cf-beacon/i);
      expect(html, slug).not.toContain("/_next/");
      expect(html, slug).not.toContain("Offline CI fixture");
    }
  });

  it("serves vyra verbatim with text/html content-type and zero template bar injection", async () => {
    const response = serveImportedTemplateHtml("vyra");
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/html; charset=utf-8");
    const expected = readFileSync(path.resolve(process.cwd(), "imported-html/vyra.html"), "utf8");
    expect(await response.text()).toBe(expected);
  });

  it("rejects non-allowlisted slugs explicitly", () => {
    expect(() => readImportedTemplateHtml("../package.json" as ImportedHtmlSlug)).toThrow(
      /Invalid imported template slug/,
    );
  });

  it("throws loudly when imported-html/<slug>.html is missing in cwd", () => {
    const emptyDir = mkdtempSync(path.join(tmpdir(), "imported-html-missing-"));
    try {
      expect(() => readImportedTemplateHtml("vyra", { cwd: emptyDir })).toThrow(
        /Missing imported HTML template/,
      );
    } finally {
      rmSync(emptyDir, { recursive: true, force: true });
    }
  });
});
