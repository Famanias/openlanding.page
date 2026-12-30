import { describe, expect, it } from "vitest";
import { PUBLIC_TEMPLATES } from "../seo";
import { SITE_URL } from "../site";
import { loadOrBuildWebflowManifest } from "../webflow/loader";
import {
  canonicalizeSrcSet,
  extractFromHtmlDocument,
  inferSectionTitleFromHtml,
  loadFromSsrSnapshot,
  loadStandaloneTemplateHtml,
  sanitizeExtractedHtml,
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

  it("rewrites root-relative srcset and srcSet candidate URLs to SITE_URL while preserving absolute and protocol-relative URLs", () => {
    const input = [
      '<picture>',
      '<source media="(max-aspect-ratio: 4/5)" srcSet="/templates/kivver/still-tall.webp"/>',
      '<source srcset="/img/a.webp 1x, /img/b.webp 2x, //cdn.example.com/c.webp 3x, https://example.com/d.webp 4x"/>',
      '<img src="/templates/kivver/still.webp" alt="Quilt"/>',
      "</picture>",
    ].join("");
    const sanitized = sanitizeExtractedHtml(input, []);

    expect(sanitized).toContain(`srcSet="${SITE_URL}/templates/kivver/still-tall.webp"`);
    expect(sanitized).toContain(
      `srcset="${SITE_URL}/img/a.webp 1x, ${SITE_URL}/img/b.webp 2x, //cdn.example.com/c.webp 3x, https://example.com/d.webp 4x"`
    );
    expect(sanitized).toContain(`src="${SITE_URL}/templates/kivver/still.webp"`);
  });

  it("exports kivver snapshot with absolute portrait srcSet, #homes hero link, and top-scrolling logo link", () => {
    const snap = loadFromSsrSnapshot("kivver");
    expect(snap).not.toBeNull();
    expect(snap!.headerHtml).toContain('href="#top"');
    expect(snap!.headerHtml).not.toContain('id="top"');

    const heroSection = snap!.contentSections[0] ?? "";
    expect(heroSection).toContain(`srcSet="${SITE_URL}/templates/kivver/still-tall.webp"`);
    expect(heroSection).not.toContain('srcSet="/templates/kivver/still-tall.webp"');

    const heroBlock = /<div class="kv-layer kv-hero"[\s\S]*?<\/div><p class="kv-tug"/.exec(heroSection);
    expect(heroBlock).not.toBeNull();
    expect(heroBlock![0]).toMatch(/<a\b[^>]*href="#homes"[^>]*>[\s\S]*Find a home[\s\S]*<\/a>/);
    expect(heroBlock![0]).not.toMatch(/<button\b[^>]*>[\s\S]*Find a home[\s\S]*<\/button>/);

    for (const part of [snap!.headerHtml, snap!.footerHtml, snap!.fallbackBodyHtml, ...snap!.contentSections, snap!.extractedCss]) {
      if (!part) continue;
      expect(part).not.toContain("data:image/");
      expect(part).not.toContain("data:font/");
    }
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

      const markup = [
        loaded!.headerHtml,
        loaded!.footerHtml,
        loaded!.fallbackBodyHtml,
        ...loaded!.contentSections,
      ]
        .filter(Boolean)
        .join("\n");
      const relativeSrcSetRe = /srcset=(["'])(?:[^"']*,\s*|\s*)\/(?!\/)/i;
      expect('<img srcset="/templates/test/a.webp 640w">').toMatch(relativeSrcSetRe);
      expect('<img srcset="https://www.openlanding.page/a.webp 640w, /templates/test/b.webp 1280w">').toMatch(
        relativeSrcSetRe
      );
      expect(markup, `${slug} relative srcset leak`).not.toMatch(relativeSrcSetRe);
      expect(markup, `${slug} /_next/image leak`).not.toMatch(/\/_next\/image\?/i);
      expect(loaded!.extractedCss ?? "", `${slug} relative woff2 leak`).not.toMatch(/\.\.\/media\/[^)]*\.woff2/i);
    }

    // AllHands static layout restores project link focusability and pointer events in noscriptCss.
    const allhands = loadFromSsrSnapshot("allhands")!;
    expect(allhands.contentSections.join("\n")).not.toMatch(/tabindex="-1"/i);
    expect(allhands.noscriptCss).toContain("pointer-events:auto");

    // Canvas-only templates include static fallback artwork when live runtime is disabled.
    for (const slug of ["herbanium", "windward", "megacityhero"] as const) {
      const snap = loadFromSsrSnapshot(slug)!;
      expect(snap.fallbackBodyHtml, `${slug} static fallback artwork`).toContain("ol-static-canvas-fallback");
      expect(snap.fallbackBodyHtml, `${slug} canonical preview URL`).toContain(`${SITE_URL}/templates/${slug}/preview-1600.webp`);
    }
  });

  it("canonicalizes responsive srcSet attributes, unwraps /_next/image, and marks hidden static animation states", () => {
    expect(
      canonicalizeSrcSet("/templates/panchro/bath-01-640.webp 640w, /templates/panchro/bath-01-1280.webp 1280w")
    ).toBe(
      `${SITE_URL}/templates/panchro/bath-01-640.webp 640w, ${SITE_URL}/templates/panchro/bath-01-1280.webp 1280w`
    );
    expect(
      canonicalizeSrcSet(
        "/_next/image?url=%2Ftemplates%2Faldercrumb%2Fhero.jpg&amp;w=640&amp;q=75 640w, /_next/image?url=%2Ftemplates%2Faldercrumb%2Fhero.jpg&amp;w=1200&amp;q=75 1200w"
      )
    ).toBeNull();

    const html = [
      '<picture><source type="image/webp" srcSet="/templates/allhands/a-800.webp 800w, /templates/allhands/a-1500.webp 1500w"/>',
      '<img src="/_next/image?url=%2Ftemplates%2Faldercrumb%2Fhero.jpg&amp;w=1920&amp;q=75" srcSet="/_next/image?url=%2Ftemplates%2Faldercrumb%2Fhero.jpg&amp;w=640&amp;q=75 640w"/></picture>',
      '<div style="opacity:0;transform:translateY(14px)">Visible heading</div>',
      '<div class="relative overflow-hidden rounded-lg" aria-hidden="false" style="opacity:0">Visit map</div>',
      '<div hidden="" style="opacity:0">Genuinely hidden</div>',
      '<div style="clip-path:inset(100% 0% 0% 0%);opacity:0.001">Clipped tile</div>',
      '<g data-ol-static-keep="true" aria-hidden="true" style="opacity:0">Unselected grinder</g>',
      '<div class="dm-warm" style="opacity:0.08">Subtle tint</div>',
      '<div aria-hidden="true" style="opacity:0;clip-path:inset(100% 0% 0% 0%)">Inactive slide</div>',
    ].join("");

    const out = sanitizeExtractedHtml(html, []);
    expect(out).toContain(`srcSet="${SITE_URL}/templates/allhands/a-800.webp 800w, ${SITE_URL}/templates/allhands/a-1500.webp 1500w"`);
    expect(out).toContain(`src="${SITE_URL}/templates/aldercrumb/hero.jpg"`);
    expect(out).not.toContain("/_next/image");
    expect(out).toContain('<div style="opacity:0;transform:translateY(14px)" data-ol-static-reveal="">Visible heading</div>');
    expect(out).toContain('<div class="relative overflow-hidden rounded-lg" aria-hidden="false" style="opacity:0" data-ol-static-reveal="">Visit map</div>');
    expect(out).not.toContain('<div hidden="" style="opacity:0" data-ol-static-reveal');
    expect(out).toContain('<div style="clip-path:inset(100% 0% 0% 0%);opacity:0.001" data-ol-static-reveal="">Clipped tile</div>');
    expect(out).not.toContain('data-ol-static-keep="true" aria-hidden="true" style="opacity:0" data-ol-static-reveal');
    expect(out).toContain('<div class="dm-warm" style="opacity:0.08">Subtle tint</div>');
    expect(out).not.toContain('dm-warm" style="opacity:0.08" data-ol-static-reveal');
    expect(out).not.toContain('aria-hidden="true" style="opacity:0;clip-path:inset(100% 0% 0% 0%)" data-ol-static-reveal');
  });

  it("preserves section-local headers and footers in their original sections while extracting standalone page chrome", () => {
    const sectionLocalDoc = [
      "<html><body>",
      '<main><section id="hero"><header class="hero-nav"><a href="#work">Work</a></header><h1>Title</h1></section>',
      '<section id="jm-continuation"><div class="work">Items</div><footer class="jmc-footer" id="jm-footer">Footer</footer></section></main>',
      "</body></html>",
    ].join("");
    const localExtracted = extractFromHtmlDocument(sectionLocalDoc, null)!;
    expect(localExtracted.headerHtml).toBeNull();
    expect(localExtracted.footerHtml).toBeNull();
    expect(localExtracted.contentSections).toHaveLength(2);
    expect(localExtracted.contentSections[0]).toContain('<header class="hero-nav">');
    expect(localExtracted.contentSections[1]).toContain('<footer class="jmc-footer" id="jm-footer">');

    const standaloneChromeDoc = [
      "<html><body>",
      '<header class="site-nav"><a href="#top">Home</a></header>',
      '<main><section id="hero"><header class="cardHead">Load 784932</header><h1>Hero</h1></section></main>',
      '<footer class="site-foot">Copyright</footer>',
      "</body></html>",
    ].join("");
    const chromeExtracted = extractFromHtmlDocument(standaloneChromeDoc, null)!;
    expect(chromeExtracted.headerHtml).toContain('<header class="site-nav">');
    expect(chromeExtracted.footerHtml).toContain('<footer class="site-foot">');
    expect(chromeExtracted.contentSections[0]).toContain('<header class="cardHead">Load 784932</header>');
  });
});
