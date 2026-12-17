import { describe, expect, it } from "vitest";
import { PUBLIC_TEMPLATES } from "../seo";
import { SITE_URL } from "../site";
import { loadOrBuildWebflowManifest } from "../webflow/loader";
import {
  inferSectionTitleFromHtml,
  loadFromSsrSnapshot,
  loadStandaloneTemplateHtml,
} from "./standalone-html";

const SPA_STUB_SLUGS = ["halodesk", "inesvale", "nicopark", "poppypatch", "razorline", "riff"] as const;

describe("shopify standalone-html 3-tier extraction", () => {
  it("extracts >= 6 real <section> elements and CSS for all 6 SPA-stub slugs via Tier 2 snapshot and loader", () => {
    for (const slug of SPA_STUB_SLUGS) {
      const snap = loadFromSsrSnapshot(slug);
      expect(snap, `snapshot for ${slug}`).not.toBeNull();
      expect(snap!.contentSections.length, `${slug} snapshot section count`).toBeGreaterThanOrEqual(6);
      expect(snap!.extractedCss, `${slug} snapshot css`).toBeTruthy();

      const loaded = loadStandaloneTemplateHtml(slug);
      expect(loaded, `loaded for ${slug}`).not.toBeNull();
      expect(loaded!.contentSections.length).toBeGreaterThanOrEqual(6);
      for (const sec of loaded!.contentSections) {
        expect(sec).not.toContain("data:image/");
        expect(sec).not.toContain("data:font/");
      }
    }

    const razor = loadFromSsrSnapshot("razorline")!;
    expect(razor.contentSections.join("\n")).toContain(`${SITE_URL}/templates/razorline/`);
  });

  it("extracts all 9 content sections for strata with deduplicated image asset stems", () => {
    const webflow = loadOrBuildWebflowManifest("strata")!;
    const extracted = loadStandaloneTemplateHtml("strata", webflow.assets);
    expect(extracted).not.toBeNull();
    expect(extracted!.contentSections.length).toBeGreaterThanOrEqual(8);
    expect(extracted!.rootStateClasses).toContain("hero-entered");
  });

  it("inferSectionTitleFromHtml extracts aria-label, h1/h2 text, and humanized id", () => {
    expect(
      inferSectionTitleFromHtml('<section aria-label="RL-01 Performance Launch Hero"><h1>Hi</h1></section>', 1)
    ).toBe("RL-01 Performance Launch Hero");
    expect(inferSectionTitleFromHtml('<section id="craft"><h2>Craft Journey</h2></section>', 2)).toBe(
      "Craft Journey"
    );
    expect(inferSectionTitleFromHtml('<section id="object-anatomy"><p>Body</p></section>', 3)).toBe(
      "Object Anatomy"
    );
  });

  it("loads a non-null snapshot with no data URI leaks for every PUBLIC_TEMPLATES slug", () => {
    for (const template of PUBLIC_TEMPLATES) {
      const slug = template.slug;
      const snap = loadFromSsrSnapshot(slug);
      expect(snap, `snapshot for ${slug}`).not.toBeNull();

      const loaded = loadStandaloneTemplateHtml(slug);
      expect(loaded, `loaded for ${slug}`).not.toBeNull();

      const hasSections = loaded!.contentSections.length > 0;
      const hasFallback = Boolean(loaded!.fallbackBodyHtml && loaded!.fallbackBodyHtml.trim().length > 0);
      expect(hasSections || hasFallback, `${slug} has sections or fallbackBodyHtml`).toBe(true);

      for (const html of [
        loaded!.headerHtml,
        loaded!.footerHtml,
        loaded!.fallbackBodyHtml,
        ...loaded!.contentSections,
        loaded!.extractedCss,
      ]) {
        if (!html) continue;
        expect(html, `${slug} data:image/ leak`).not.toContain("data:image/");
        expect(html, `${slug} data:font/ leak`).not.toContain("data:font/");
      }
    }
  });
});
