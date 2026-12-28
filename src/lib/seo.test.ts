import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getCategoryHubSummaries } from "../app/(index)/data/category-copy";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { catalogIndexPath, categoryHubPath } from "./catalog-routes";
import { buildLlmsFullTxt, buildLlmsTxt, PUBLIC_TEMPLATES, templateCanonicalHeaders } from "./seo";
import { templatePath } from "./template-routing";

describe("discovery surfaces", () => {
  it("sitemap lists home, every public template, catalog index, and category hubs on the canonical origin", () => {
    const entries = sitemap();
    const urls = entries.map(entry => entry.url);
    expect(urls[0]).toBe("https://www.openlanding.page/");
    for (const t of PUBLIC_TEMPLATES) {
      expect(urls).not.toContain(`https://www.openlanding.page/templates/${t.slug}`);
      expect(urls).toContain(`https://www.openlanding.page/landing-page-templates/${t.slug}`);
    }
    const indexEntry = entries.find(e => e.url === `https://www.openlanding.page${catalogIndexPath()}`);
    expect(indexEntry?.priority).toBe(0.8);
    for (const hub of getCategoryHubSummaries(PUBLIC_TEMPLATES)) {
      const hubEntry = entries.find(e => e.url === `https://www.openlanding.page${categoryHubPath(hub.id)}`);
      expect(hubEntry?.priority).toBe(0.7);
    }
    expect(urls).toContain("https://www.openlanding.page/landing-page-templates/category/hospitality");
    expect(urls.every(url => url.startsWith("https://www.openlanding.page/"))).toBe(true);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("sitemap prioritizes detail pages (0.8) and excludes live template demos", () => {
    const t = PUBLIC_TEMPLATES.find(x => x.slug === "calder")!;
    const entries = sitemap();
    const entry = entries.find(e => e.url === "https://www.openlanding.page/landing-page-templates/calder");
    const liveEntry = entries.find(e => e.url === "https://www.openlanding.page/templates/calder");
    expect(entry).toMatchObject({ priority: 0.8, lastModified: t.createdAt });
    expect(liveEntry).toBeUndefined();
    expect(entry?.images).toEqual(["https://www.openlanding.page/gallery/calder.webp"]);
  });

  it("every non-(index) template layout declares metadataBase on the canonical origin", () => {
    const appDir = path.join(process.cwd(), "src/app");
    const layouts = fs
      .readdirSync(appDir, { withFileTypes: true })
      .filter(d => d.isDirectory() && d.name.startsWith("(") && d.name !== "(index)")
      .map(d => path.join(appDir, d.name, "layout.tsx"))
      .filter(p => fs.existsSync(p));
    // Not an exact number: an outdated count once hid layouts without the line below.
    expect(layouts.length).toBeGreaterThan(100);
    for (const layoutPath of layouts) {
      const content = fs.readFileSync(layoutPath, "utf8");
      expect(content, `${layoutPath} missing metadataBase`).toContain('metadataBase: new URL("https://www.openlanding.page")');
    }
  });

  // A template may describe itself in JSON-LD, but a copied page must not claim to be openlanding.page.
  const siteJsonLd = (html: string) =>
    [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(json => /openlanding\.page/i.test(json));

  it("tells a template's own JSON-LD from JSON-LD that points to openlanding.page", () => {
    const page = (url: string) => `<a href="https://www.openlanding.page/">Credit</a><script type="application/ld+json">{"@type":"Person","url":"${url}"}</script>`;
    expect(siteJsonLd(page("https://sam.example"))).toEqual([]);
    expect(siteJsonLd(page("https://sam.example") + page("https://www.openlanding.page/templates/allhands"))).toHaveLength(1);
  });

  it("public/downloads is removed and any local download HTML files contain no off-origin canonical/og:url/og:image or openlanding.page JSON-LD", () => {
    const publicDownloadsDir = path.join(process.cwd(), "public/downloads");
    expect(fs.existsSync(publicDownloadsDir)).toBe(false);

    const localDownloadsDir = path.join(process.cwd(), ".local-downloads");
    if (!fs.existsSync(localDownloadsDir)) return;
    const htmlFiles = fs.readdirSync(localDownloadsDir).filter(f => f.endsWith(".html"));
    for (const file of htmlFiles) {
      const content = fs.readFileSync(path.join(localDownloadsDir, file), "utf8");
      expect(content, `${file} has <link rel="canonical"`).not.toMatch(/<link[^>]+rel=["']canonical["']/i);
      expect(content, `${file} has og:url`).not.toMatch(/<meta[^>]+property=["']og:url["']/i);
      expect(content, `${file} has og:image`).not.toMatch(/<meta[^>]+property=["']og:image["']/i);
      expect(siteJsonLd(content), `${file} has JSON-LD that points to openlanding.page`).toEqual([]);
    }
  }, 15000);

  it("robots allows every crawler, including AI training ones, plus /api/mcp while disallowing private /api/ routes", () => {
    const result = robots();
    expect(result.sitemap).toBe("https://www.openlanding.page/sitemap.xml");
    const rules = [result.rules].flat();
    const rulesFor = (bot: string) => rules.filter(rule => [rule.userAgent].flat().includes(bot));
    expect(rules.flatMap(rule => rule.disallow ?? [])).not.toContain("/");
    for (const bot of ["*", "GPTBot", "CCBot", "Applebot-Extended", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "meta-webindexer"]) {
      expect(rulesFor(bot), bot).toHaveLength(1);
      expect([rulesFor(bot)[0].allow].flat(), bot).toContain("/api/mcp");
      expect([rulesFor(bot)[0].disallow].flat(), bot).toContain("/api/");
    }
  });

  it("llms.txt links every category hub, template, and existing prompt file", () => {
    const txt = buildLlmsTxt();
    expect(txt.startsWith("# OpenLandingPage")).toBe(true);
    expect(txt).toContain("## Categories");
    for (const hub of getCategoryHubSummaries(PUBLIC_TEMPLATES)) {
      expect(txt).toContain(`https://www.openlanding.page${categoryHubPath(hub.id)}`);
    }
    expect(txt).toContain("https://www.openlanding.page/landing-page-templates/category/hospitality");
    for (const t of PUBLIC_TEMPLATES) {
      expect(txt).toContain(`${templatePath(t.slug)})`);
      expect(txt).toContain(`Details: https://www.openlanding.page/landing-page-templates/${t.slug}`);
      expect(fs.existsSync(path.join("public/copy", `${t.slug}-prompt.md`)), t.slug).toBe(true);
    }
    // Written out: templatePath itself could be wrong.
    for (const address of ["/mega-city)", "/loyly-and-alder)"]) expect(txt).toContain(address);
    const full = buildLlmsFullTxt();
    expect(full.length).toBeGreaterThan(txt.length);
    for (const t of PUBLIC_TEMPLATES) expect(full).toContain(`- Details: https://www.openlanding.page/landing-page-templates/${t.slug}`);
  });

  it("emits an X-Robots-Tag noindex, nofollow header per live demo template page", () => {
    expect(templateCanonicalHeaders(["orrery", "orrery"])).toEqual([
      { source: "/templates/orrery", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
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
    expect(urls).toContain("https://www.openlanding.page/privacy");
    expect(urls).toContain("https://www.openlanding.page/terms");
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
    expect(txt).toContain("- Privacy: https://www.openlanding.page/privacy");
    expect(txt).toContain("- Terms: https://www.openlanding.page/terms");
    expect(txt).toContain("/api/downloads/<slug>");
    expect(txt).toContain("olp_session");
    expect(txt).toContain("returns the HTML file itself");
    const full = buildLlmsFullTxt();
    expect(full).toContain("- Privacy: https://www.openlanding.page/privacy");
    expect(full).toContain("- Terms: https://www.openlanding.page/terms");
    expect(full).toContain("/api/downloads/<slug>");
    expect(full).toContain("olp_session");
    expect(full).toContain("returns the HTML file itself");
  });
});
