import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getCategoryHubSummaries } from "../app/(index)/data/category-copy";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { catalogIndexPath, categoryHubPath } from "./catalog-routes";
import { buildLlmsFullTxt, buildLlmsTxt, PUBLIC_TEMPLATES, templateCanonicalHeaders } from "./seo";

describe("discovery surfaces", () => {
  it("sitemap lists home, every public template, catalog index, and category hubs on the canonical origin", () => {
    const entries = sitemap();
    const urls = entries.map(entry => entry.url);
    expect(urls[0]).toBe("https://www.openlanding.page/");
    for (const t of PUBLIC_TEMPLATES) {
      expect(urls).toContain(`https://www.openlanding.page/templates/${t.slug}`);
      expect(urls).toContain(`https://www.openlanding.page/landing-page-templates/${t.slug}`);
    }
    const indexEntry = entries.find(e => e.url === `https://www.openlanding.page${catalogIndexPath()}`);
    expect(indexEntry?.priority).toBe(0.8);
    for (const hub of getCategoryHubSummaries(PUBLIC_TEMPLATES)) {
      const hubEntry = entries.find(e => e.url === `https://www.openlanding.page${categoryHubPath(hub.id)}`);
      expect(hubEntry?.priority).toBe(0.7);
    }
    expect(urls.every(url => url.startsWith("https://www.openlanding.page/"))).toBe(true);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("sitemap prioritizes detail pages (0.8) above live template demos (0.6)", () => {
    const t = PUBLIC_TEMPLATES.find(x => x.slug === "calder")!;
    const entries = sitemap();
    const entry = entries.find(e => e.url === "https://www.openlanding.page/landing-page-templates/calder");
    const liveEntry = entries.find(e => e.url === "https://www.openlanding.page/templates/calder");
    expect(entry).toMatchObject({ priority: 0.8, lastModified: t.createdAt });
    expect(liveEntry?.priority).toBe(0.6);
    expect(entry?.images).toEqual(["https://www.openlanding.page/gallery/calder.webp", "https://www.openlanding.page/templates/calder/preview-1600.webp"]);
  });

  it("robots allows AI crawlers and /api/mcp while disallowing private /api/ routes", () => {
    const result = robots();
    expect(result.sitemap).toBe("https://www.openlanding.page/sitemap.xml");
    const rules = [result.rules].flat();
    const agents = rules.flatMap(rule => [rule.userAgent].flat());
    for (const bot of ["GPTBot", "ClaudeBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "meta-webindexer"]) {
      expect(agents).toContain(bot);
    }
    for (const rule of rules) {
      expect([rule.allow].flat()).toContain("/api/mcp");
      expect([rule.disallow].flat()).toContain("/api/");
    }
  });

  it("llms.txt links every category hub, template, and existing prompt file", () => {
    const txt = buildLlmsTxt();
    expect(txt.startsWith("# OpenLandingPage")).toBe(true);
    expect(txt).toContain("## Categories");
    for (const hub of getCategoryHubSummaries(PUBLIC_TEMPLATES)) {
      expect(txt).toContain(`https://www.openlanding.page${categoryHubPath(hub.id)}`);
    }
    for (const t of PUBLIC_TEMPLATES) {
      expect(txt).toContain(`/templates/${t.slug})`);
      expect(txt).toContain(`Details: https://www.openlanding.page/landing-page-templates/${t.slug}`);
      expect(fs.existsSync(path.join("public/copy", `${t.slug}-prompt.md`)), t.slug).toBe(true);
    }
    const full = buildLlmsFullTxt();
    expect(full.length).toBeGreaterThan(txt.length);
    for (const t of PUBLIC_TEMPLATES) expect(full).toContain(`- Details: https://www.openlanding.page/landing-page-templates/${t.slug}`);
  });

  it("emits a canonical Link header per template page", () => {
    expect(templateCanonicalHeaders(["orrery", "orrery"])).toEqual([
      { source: "/templates/orrery", headers: [{ key: "Link", value: '<https://www.openlanding.page/templates/orrery>; rel="canonical"' }] },
    ]);
  });
});

describe("manifest", () => {
  it("names the site and uses the shared icon", async () => {
    const { default: manifest } = await import("../app/manifest");
    const result = manifest();
    expect(result.short_name).toBe("OpenLandingPage");
    expect(result.start_url).toBe("/");
    expect(result.icons?.[0].src).toBe("/icon.svg");
  });
});

describe("brand and about discovery", () => {
  it("lists the About, Pricing, MCP, Skill, Figma plugin, comparison, and guide pages in the sitemap and llms.txt", () => {
    const urls = sitemap().map(entry => entry.url);
    expect(urls).toContain("https://www.openlanding.page/about");
    expect(urls).toContain("https://www.openlanding.page/pricing");
    expect(urls).toContain("https://www.openlanding.page/mcp");
    expect(urls).toContain("https://www.openlanding.page/skill");
    expect(urls).toContain("https://www.openlanding.page/figma-plugin");
    expect(urls).toContain("https://www.openlanding.page/vs/cruip");
    expect(urls).toContain("https://www.openlanding.page/vs/magic-ui");
    expect(urls).toContain("https://www.openlanding.page/vs/tailark");
    expect(urls).toContain("https://www.openlanding.page/vs/shadcnblocks");
    expect(urls).toContain("https://www.openlanding.page/guides/claude-code-landing-page-prompts");
    expect(urls).toContain("https://www.openlanding.page/guides/free-html-to-figma");
    expect(urls).toContain("https://www.openlanding.page/guides/threejs-gsap-nextjs-landing-pages");
    expect(urls.some(url => url.endsWith(".md"))).toBe(false);
    const txt = buildLlmsTxt();
    expect(txt).toContain("- Also written as: Open Landing Page, openlandingpage, OpenLanding.page, openlanding page");
    expect(txt).toContain("- About: https://www.openlanding.page/about");
    expect(txt).toContain("- Pricing: https://www.openlanding.page/pricing (Markdown: https://www.openlanding.page/pricing.md)");
    expect(txt).toContain("- MCP server: https://www.openlanding.page/api/mcp (setup: https://www.openlanding.page/mcp)");
    expect(txt).toContain("- Agent skill: https://www.openlanding.page/skill");
    expect(txt).toContain("- Figma plugin: https://www.openlanding.page/figma-plugin");
    expect(txt).toContain("- Markdown docs: /about.md, /pricing.md, /mcp.md, /skill.md, /figma-plugin.md");
    expect(txt).toContain("https://www.openlanding.page/vs/cruip");
    expect(txt).toContain("https://www.openlanding.page/guides/free-html-to-figma");
    expect(txt).toContain("/api/wordpress/<slug>/theme");
    expect(txt).toContain("/api/wordpress/<slug>/elementor");
    expect(txt).toContain("/api/shopify/<slug>/bundle");
    expect(txt).toContain("/api/shopify/<slug>/prompt");
  });
});
