import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TEMPLATES, type TemplateItem } from "../../data/templates";
import {
  buildHowToSteps, buildTemplateFaq, DETAIL_DESCRIPTION_MAX, DETAIL_TITLE_MAX, detailDescription, detailHeading, detailSummary,
  detailTitle, elementorTemplatePath, findTemplate, formatCreatedDate, formatStack, relatedTemplates, shopifyBundlePath, shopifyPromptPath, templatePlatform,
  webflowManifestPath, webflowPromptPath, wordpressPromptPath, wordpressThemeZipPath,
} from "./detail-content";
import { fetchPromptText } from "./CopyPromptButton";
import { fetchWebflowPrompt } from "./CopyWebflowPromptButton";

const calder = TEMPLATES.find(t => t.slug === "calder")!;
const sample = (patch: Partial<TemplateItem>): TemplateItem => ({ ...calder, ...patch });

describe("detailTitle", () => {
  it("front-loads search intent and keeps the stack and license note when it fits", () => {
    expect(detailTitle(sample({ title: "Mio", industry: "Art" }))).toBe("Free Art landing page template — Mio (Next.js, MIT)");
  });

  it("drops the stack note before the title when the industry and title are longer", () => {
    expect(detailTitle(calder)).toBe("Free Law & Advisory landing page template — CALDER & ROWE");
  });

  it("names HTML for static-HTML templates", () => {
    expect(detailTitle(sample({ title: "Nema", industry: "Art", stack: "HTML · CSS · JavaScript" }))).toContain("(HTML, MIT)");
  });

  it("falls back to the primary category when the industry is too long", () => {
    const t = sample({ title: "VALENCE", industry: "B2B Lead Generation & Funnel Intelligence and More", category: "saas" });
    expect(detailTitle(t)).toBe("Free SaaS landing page template — VALENCE (Next.js, MIT)");
  });

  it("is unique, search-intent first, keyword-bearing, and within 65 characters for every public template", () => {
    const titles = TEMPLATES.map(detailTitle);
    expect(new Set(titles).size).toBe(titles.length);
    for (const title of titles) {
      expect(title.startsWith("Free ")).toBe(true);
      expect(title).toContain("landing page template");
      expect(title.length).toBeLessThanOrEqual(DETAIL_TITLE_MAX);
    }
  });

  it("uses reclassified primary categories when industry + title fall back", () => {
    const bySlug = (slug: string) => TEMPLATES.find((t) => t.slug === slug)!;
    expect(detailTitle(bySlug("caleratileworks"))).toBe("Free Commerce landing page template — Calera Tileworks");
    expect(detailTitle(bySlug("herbanium"))).toBe("Free Hero Background landing page template — Midnight Herbarium");
    expect(detailTitle(bySlug("megacityhero"))).toBe("Free Hero Background landing page template — Cyberpunk Megacity");
    expect(detailTitle(bySlug("elsewhere"))).toBe("Free Hospitality landing page template — ELSEWHERE (Next.js, MIT)");
    expect(detailTitle(bySlug("truecut"))).toBe("Free Marketing landing page template — TRUECUT Works");
  });
});

describe("copy", () => {
  it("formats the stack as a readable list", () => {
    expect(formatStack("Next.js 16 · Tailwind v4 · React 19 · SVG · Lenis")).toBe("Next.js 16, Tailwind v4, React 19, SVG and Lenis");
    expect(formatStack("HTML")).toBe("HTML");
    expect(templatePlatform({ stack: "HTML · CSS · JavaScript" })).toBe("HTML");
  });

  it("opens with an answer-first summary and aligned search-intent heading", () => {
    expect(detailHeading(calder)).toBe("Free Law & Advisory landing page template — CALDER & ROWE");
    expect(detailSummary(calder)).toBe("CALDER & ROWE is a free, MIT-licensed Law & Advisory landing page template built with Next.js 16, Tailwind v4, React 19, SVG and Lenis.");
  });

  it("builds meta descriptions that start with the summary and fit 160 characters", () => {
    for (const t of TEMPLATES) {
      const description = detailDescription(t);
      expect(description.length, t.slug).toBeLessThanOrEqual(DETAIL_DESCRIPTION_MAX);
      expect(description.startsWith(`${t.title} is a free, MIT-licensed`) || description.endsWith("…"), t.slug).toBe(true);
    }
    expect(detailDescription(sample({ title: "Mio", industry: "Art", stack: "Next.js", description: "Tiny worlds. More text." })))
      .toBe("Mio is a free, MIT-licensed Art landing page template built with Next.js. Tiny worlds. Live demo, AI rebuild prompt and HTML download.");
  });

  it("finds public templates only", () => {
    expect(findTemplate(TEMPLATES, "calder")?.title).toBe("CALDER & ROWE");
    expect(findTemplate(TEMPLATES, "category")).toBeUndefined();
  });

  it("formats the created date independent of timezone", () => {
    expect(formatCreatedDate("2026-10-21")).toBe("October 21, 2026");
  });
});

describe("how-to and FAQ", () => {
  it("lists four concise numbered steps in US spelling that name the agents and stack", () => {
    const steps = buildHowToSteps(calder);
    expect(steps.map(s => s.name)).toEqual([
      "Copy the rebuild prompt",
      "Paste into your AI coding agent",
      "Customize brand, copy, and colors",
      "Deploy",
    ]);
    expect(steps[0].text).toContain("/copy/calder-prompt.md");
    expect(steps[1].text).toContain("Claude Code, Cursor, Codex or Antigravity");
    expect(steps[1].text).toContain("Next.js 16, Tailwind v4");
    expect(steps[2].text).toContain("colors");
    expect(steps[2].text).not.toContain("colours");
    expect(buildHowToSteps(sample({ stack: "HTML · CSS", hasDownload: false }))[3].text).toContain("no build step");
  });

  it("answers three concise template-specific questions referencing /pricing and /mcp", () => {
    const faq = buildTemplateFaq(calder);
    expect(faq).toHaveLength(3);
    expect(faq.map(q => q.question)).toEqual([
      "Is CALDER & ROWE free for commercial use?",
      "What is CALDER & ROWE built with?",
      "How do I customize CALDER & ROWE for my Law & Advisory site?",
    ]);
    expect(faq[0].answer.startsWith("Yes.")).toBe(true);
    expect(faq[0].answer).toContain("/pricing");
    expect(faq[0].answer).toContain("Google or GitHub");
    expect(faq[1].answer).toContain(calder.model);
    expect(faq[2].answer).toContain("colors");
    expect(faq[2].answer).not.toContain("colours");
    expect(faq[2].answer).toContain("/mcp");
    expect(webflowPromptPath("snoot")).toBe("/copy/snoot-webflow-prompt.md");
    expect(webflowManifestPath("snoot")).toBe("/copy/snoot-webflow.json");
    expect(shopifyPromptPath("calder")).toBe("/api/shopify/calder/prompt");
    expect(shopifyBundlePath("calder")).toBe("/api/shopify/calder/bundle");
    expect(buildTemplateFaq(sample({ hasDownload: false }))[0].answer).not.toContain("download");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("fetches the static Webflow prompt by slug without bundling the manifest builder on the client", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response("# Webflow MCP Import Prompt: CALDER & ROWE\nUse data_variable_tool", { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const prompt = await fetchWebflowPrompt("calder");
    expect(fetchMock).toHaveBeenCalledExactlyOnceWith("/copy/calder-webflow-prompt.md");
    expect(prompt).toContain("Webflow MCP Import Prompt: CALDER & ROWE");

    fetchMock.mockResolvedValueOnce(new Response("not found", { status: 404 }));
    await expect(fetchWebflowPrompt("calder")).rejects.toThrow("404");

    for (const rel of ["CopyPromptButton.tsx", "CopyWebflowPromptButton.tsx", "../McpSetupDialog.tsx"]) {
      const src = fs.readFileSync(path.resolve(import.meta.dirname, rel), "utf8");
      expect(src).not.toContain("webflow/manifest");
    }
  });

  it("fetches WordPress and Elementor prompts without bundling server builders or jszip on the client", async () => {
    expect(wordpressPromptPath("calder")).toBe("/api/wordpress/calder/prompt");
    expect(wordpressPromptPath("calder", "elementor")).toBe("/api/wordpress/calder/prompt?format=elementor");
    expect(wordpressThemeZipPath("calder")).toBe("/api/wordpress/calder/theme");
    expect(elementorTemplatePath("calder", true)).toBe("/api/wordpress/calder/elementor?download=1");

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response("# WordPress Block Theme", { status: 200 }))
      .mockResolvedValueOnce(new Response("# Elementor Playbook", { status: 200 }))
      .mockResolvedValueOnce(new Response("boom", { status: 500 }));
    vi.stubGlobal("fetch", fetchMock);

    expect(await fetchPromptText(wordpressPromptPath("calder"))).toContain("WordPress Block Theme");
    expect(await fetchPromptText(wordpressPromptPath("calder", "elementor"))).toContain("Elementor Playbook");
    await expect(fetchPromptText(wordpressPromptPath("calder"))).rejects.toThrow("500");

    for (const rel of ["CopyPromptButton.tsx", "CopyWebflowPromptButton.tsx", "DownloadHtmlLink.tsx", "TrackedExportLink.tsx", "../McpSetupDialog.tsx", "../TemplateCard.tsx"]) {
      const src = fs.readFileSync(path.resolve(import.meta.dirname, rel), "utf8");
      expect(src, rel).not.toContain("webflow/manifest");
      expect(src, rel).not.toContain("lib/wordpress");
      expect(src, rel).not.toContain("lib/shopify");
      expect(src, rel).not.toContain("jszip");
    }
  });
});

describe("relatedTemplates", () => {
  it("returns 4 to 6 other templates sharing categories, deterministically", () => {
    for (const t of TEMPLATES) {
      const related = relatedTemplates(t, TEMPLATES);
      expect(related.length, t.slug).toBeGreaterThanOrEqual(4);
      expect(related.length, t.slug).toBeLessThanOrEqual(6);
      expect(related.some(r => r.slug === t.slug)).toBe(false);
      expect(new Set(related.map(r => r.slug)).size).toBe(related.length);
    }
    expect(relatedTemplates(calder, TEMPLATES).map(r => r.slug)).toEqual(relatedTemplates(calder, [...TEMPLATES]).map(r => r.slug));
  });

  it("ranks by shared categories, then registry order, and tops up when too few share", () => {
    const base = { ...calder, industry: "X" };
    const a = { ...base, slug: "a", categories: ["3d", "ai"] } as unknown as TemplateItem;
    const b = { ...base, slug: "b", categories: ["3d"] } as unknown as TemplateItem;
    const c = { ...base, slug: "c", categories: ["3d", "ai"] } as unknown as TemplateItem;
    const d = { ...base, slug: "d", categories: ["food"] } as unknown as TemplateItem;
    const e = { ...base, slug: "e", categories: ["deck"] } as unknown as TemplateItem;
    const self = { ...base, slug: "self", categories: ["3d", "ai"] } as unknown as TemplateItem;
    expect(relatedTemplates(self, [d, b, a, self, c, e]).map(r => r.slug)).toEqual(["a", "c", "b", "d"]);
  });
});
