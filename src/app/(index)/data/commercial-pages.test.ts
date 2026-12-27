import { describe, expect, it } from "vitest";
import {
  COMMERCIAL_DESCRIPTION_MAX,
  COMMERCIAL_TITLE_MAX,
  COMPARISON_PAGES,
  GUIDE_PAGES,
  buildPricingMarkdown,
  buildPricingPageData,
  findComparisonPage,
  findGuidePage,
} from "./commercial-pages";

describe("commercial-pages data", () => {
  it("builds length-safe metadata, dynamic templateCount, plain-text $0 pricing, and pricing.md", () => {
    const pricing = buildPricingPageData(122);
    expect(pricing.title.length).toBeLessThanOrEqual(COMMERCIAL_TITLE_MAX);
    expect(pricing.description.length).toBeLessThanOrEqual(COMMERCIAL_DESCRIPTION_MAX);
    expect(pricing.directAnswer).toContain("$0");
    expect(pricing.directAnswer).toContain("122");
    expect(pricing.lastChecked).toContain("December 2026");
    expect(pricing.tiers.some((t) => t.price === "$0")).toBe(true);
    expect(pricing.competitorRows.length).toBeGreaterThanOrEqual(5);
    expect(pricing.faq.length).toBeGreaterThanOrEqual(3);
    expect(pricing.faq[0].answer).toContain("Google or GitHub sign-in");

    const md = buildPricingMarkdown(122);
    expect(md).toContain("# Pricing — OpenLandingPage");
    expect(md).toContain("$0");
    expect(md).toContain("122");
  });

  it("provides split comparison slugs with length-safe titles, alternatives framing, and balanced pros", () => {
    const slugs = COMPARISON_PAGES.map((p) => p.slug);
    expect(slugs).toEqual(["cruip", "magic-ui", "tailark", "shadcnblocks"]);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const page of COMPARISON_PAGES) {
      expect(page.title.length).toBeLessThanOrEqual(COMMERCIAL_TITLE_MAX);
      expect(page.description.length).toBeLessThanOrEqual(COMMERCIAL_DESCRIPTION_MAX);
      expect(page.lastChecked).toContain("December 2026");
      expect(page.directAnswer.length).toBeGreaterThan(40);
      expect(page.rows.length).toBeGreaterThanOrEqual(5);
      expect(page.whenCompetitorWins.length).toBeGreaterThanOrEqual(2);
      expect(page.whenOpenLandingWins.length).toBeGreaterThanOrEqual(2);
      expect(page.faq.some((f) => /alternative/i.test(f.question))).toBe(true);
    }
    expect(findComparisonPage("cruip")?.competitorName).toBe("Cruip");
    expect(findComparisonPage("unknown")).toBeUndefined();
  });

  it("provides 3 buyer-word guides with length-safe metadata, checked dates, steps, and FAQs", () => {
    expect(GUIDE_PAGES.map((g) => g.slug)).toEqual([
      "claude-code-landing-page-prompts",
      "free-html-to-figma",
      "threejs-gsap-nextjs-landing-pages",
    ]);
    for (const guide of GUIDE_PAGES) {
      expect(guide.title.length).toBeLessThanOrEqual(COMMERCIAL_TITLE_MAX);
      expect(guide.description.length).toBeLessThanOrEqual(COMMERCIAL_DESCRIPTION_MAX);
      expect(guide.lastChecked).toContain("December 2026");
      expect(guide.sections.length).toBeGreaterThanOrEqual(3);
      expect(guide.faq.length).toBeGreaterThanOrEqual(2);
    }
    expect(findGuidePage("free-html-to-figma")?.sections[2].paragraphs[0]).toContain("Google or GitHub");
    expect(findGuidePage("unknown")).toBeUndefined();

    const claudeGuide = findGuidePage("claude-code-landing-page-prompts")!;
    const claudeTable = claudeGuide.sections.find((s) => s.table)?.table;
    expect(claudeTable).toBeDefined();
    expect(claudeTable?.source).toContain("OpenLandingPage live template registry");
    expect(claudeTable?.rows.flat().join(" ")).toContain("12 tools");

    const threeGuide = findGuidePage("threejs-gsap-nextjs-landing-pages")!;
    const threeTable = threeGuide.sections.find((s) => s.table)?.table;
    expect(threeTable).toBeDefined();
    expect(threeTable?.source).toContain("OpenLandingPage live template registry");
    expect(threeGuide.faq[1].answer).toContain("GSAP Standard License");
  });
});
