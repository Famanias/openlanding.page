import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TEMPLATES } from "../../src/app/(index)/data/templates";
import { resolveLocalDownloadsDir } from "../../src/lib/downloads/storage";
import { TEMPLATE_METADATA } from "../generate-copy-bundles";
import { STANDALONE_SLUGS } from "./config";

const published = STANDALONE_SLUGS.filter((slug) =>
  TEMPLATES.some((template) => template.slug === slug && template.hasDownload),
);

function assertValidStandaloneHtml(html: string, slug: string, isHeroBackground: boolean): void {
  expect(/^\uFEFF?<!doctype html>/i.test(html)).toBe(true);
  expect(
    isHeroBackground ? /<(?:h1|main|canvas|svg|div)[\s>]/i.test(html) : /<h1[\s>]/i.test(html),
  ).toBe(true);
  expect(html.includes("/_next/")).toBe(false);
  if (html.includes(`<!-- Generated from the current ${slug} components.`)) {
    expect(html.includes('id="standalone-root"')).toBe(true);
  }
}

describe("published component template downloads", () => {
  it("validates standalone HTML assertion helper with a fixture even when .local-downloads is empty", () => {
    const fixture =
      '<!doctype html><html><head><title>Calder</title></head><body><!-- Generated from the current calder components. --><div id="standalone-root"><h1>Calder</h1></div></body></html>';
    assertValidStandaloneHtml(fixture, "calder", false);
  });

  it.each(published)("%s has valid /api/downloads metadata and valid local export when present", (slug) => {
    const metadata = TEMPLATE_METADATA[slug as keyof typeof TEMPLATE_METADATA];
    expect(metadata.downloadPath).toBe(`/api/downloads/${slug}`);

    const localFile = path.join(resolveLocalDownloadsDir(), `${slug}.html`);
    if (!fs.existsSync(localFile)) return;

    const html = fs.readFileSync(localFile, "utf8");
    const template = TEMPLATES.find((t) => t.slug === slug);
    const isHeroBackground = Boolean(
      template?.categories.includes("hero-background") || template?.category === "hero-background",
    );
    assertValidStandaloneHtml(html, slug, isHeroBackground);
  });
});
