import { describe, expect, it } from "vitest";
import { loadOrBuildWebflowManifest } from "../webflow/loader";
import { buildWebflowManifest } from "../webflow/manifest";
import {
  WP_THEME_JSON_SCHEMA,
  WP_THEME_JSON_VERSION,
  buildGoogleFontsUrl,
  buildWordPressManifest,
  buildWordPressPromptMarkdown,
  buildWordPressThemeJson,
  contrastRatioHex,
  normalizeWordPressCss,
  parseHexColor,
  sanitizeFontFallback,
  toWpSlug,
} from "./manifest";

const baseManifest = () =>
  buildWebflowManifest({
    template: {
      slug: "calder",
      title: "CALDER & ROWE",
      industry: "Law & Advisory",
      description: "A bound brief being drafted.",
      stack: "Next.js 16 · Tailwind v4 · React 19 · Lenis",
      hasDownload: true,
      promptMarkdown: [
        "1. **Hero Brief** — Editorial headline and firm seal.",
        "2. **Pinned Memorandum** — Pinned scroll-scrub track writing margin notes.",
      ].join("\n"),
    },
    palette: ["#070C17", "#F5F0E4", "#C9A55A"],
    dependencies: ["lenis"],
    cssSources: [
      `:root { --color-ink: #070C17; --color-mix-bg: color-mix(in srgb, #070C17 80%, transparent); --font-display: "Instrument Serif", Georgia, serif; --space-hero: clamp(48px, 8vw, 120px); background: url("data:image/png;base64,AAAA"); }`,
    ],
    layoutSource: `import { Instrument_Serif, Inter } from "next/font/google";`,
    assetPaths: ["/gallery/calder.webp", "/templates/calder/preview-1600.webp"],
  });

describe("WordPress manifest & theme.json v3", () => {
  it("builds valid theme.json v3 with unique slugs, skipping expression-only color tokens", () => {
    const themeJson = buildWordPressThemeJson(baseManifest());
    expect(themeJson.$schema).toBe(WP_THEME_JSON_SCHEMA);
    expect(themeJson.version).toBe(WP_THEME_JSON_VERSION);
    expect(themeJson.settings.appearanceTools).toBe(true);
    expect(themeJson.settings.color.palette.some((c) => c.color === "#070C17")).toBe(true);
    expect(themeJson.settings.color.palette.some((c) => c.color.includes("color-mix("))).toBe(false);
    const paletteSlugs = themeJson.settings.color.palette.map((c) => c.slug);
    expect(new Set(paletteSlugs).size).toBe(paletteSlugs.length);
    expect(themeJson.settings.typography.fontFamilies.some((f) => f.fontFamily.includes("Instrument Serif"))).toBe(true);
    expect(themeJson.styles.color.background).toMatch(/^var\(--wp--preset--color--[a-z0-9-]+\)$/);
    expect(themeJson.styles.color.text).toMatch(/^var\(--wp--preset--color--[a-z0-9-]+\)$/);
  });

  it("picks readable >= 4.5:1 text contrast on dark-on-dark, non-hex, and low-contrast palettes and skips var(--font-*) in fontFamilies", () => {
    const darkOnDark = buildWebflowManifest({
      template: {
        slug: "calder",
        title: "Dark Pair",
        industry: "Law",
        description: "Test",
        stack: "Next.js",
        hasDownload: true,
        promptMarkdown: "1. **Hero** — Copy.",
      },
      cssSources: [
        `@theme inline { --color-ink: #070C17; --color-midnight: #0E1830; --color-ivory: #F5F0E4; --font-sans: var(--font-sans), sans-serif; }`,
      ],
      layoutSource: `import { Plus_Jakarta_Sans } from "next/font/google"; const f = Plus_Jakarta_Sans({ variable: "--font-sans" });`,
    });
    const tj = buildWordPressThemeJson(darkOnDark);
    expect(tj.styles.color.background).toBe("var(--wp--preset--color--ink)");
    expect(tj.styles.color.text).toBe("var(--wp--preset--color--ivory)");
    expect(tj.settings.typography.fontFamilies.some((f) => f.fontFamily.includes("var("))).toBe(false);

    const oklchFirst = buildWebflowManifest({
      template: {
        slug: "calder",
        title: "Oklch First",
        industry: "Demo",
        description: "Test",
        stack: "Next.js",
        hasDownload: true,
        promptMarkdown: "1. **Hero** — Copy.",
      },
      cssSources: [`:root { --color-error: oklch(52% 0.19 27); --color-tomato: #D94C32; }`],
    });
    const tj2 = buildWordPressThemeJson(oklchFirst);
    expect(tj2.styles.color.background).toBe("var(--wp--preset--color--tomato)");
    expect(tj2.styles.color.text).toMatch(/^var\(--wp--preset--color--(base|contrast)\)$/);
  });

  it("normalizes @theme/@theme inline/@theme static blocks, root-relative url(/...) paths, and next/font aliases", () => {
    const css = [
      `@theme inline { --color-bg: #111; --font-sans: var(--font-sans), sans-serif; }`,
      `@theme static { --font-body: var(--font-custom-body), sans-serif; }`,
      `@theme { --color-accent: #c9a55a; }`,
      `.hero { background-image: url('/templates/aerune/hero.webp'); }`,
      `.cdn { background-image: url("//cdn.example.com/a.webp"); }`,
    ].join("\n");
    const out = normalizeWordPressCss(css, [
      { name: "Font / Plus Jakarta Sans", cssVar: "--font-sans", family: "Plus Jakarta Sans", fallback: "sans-serif", googleFont: "Plus Jakarta Sans" },
      { name: "Font / Inter Tight", cssVar: "--font-custom-body", family: "Inter Tight", fallback: "sans-serif", googleFont: "Inter Tight" },
    ]);
    expect(out).not.toMatch(/@theme\b/);
    expect(out).toContain(":root {");
    expect(out).toContain("https://www.openlanding.page/templates/aerune/hero.webp");
    expect(out).toContain('url("//cdn.example.com/a.webp")');
    expect(out).toContain('--font-sans: "Plus Jakarta Sans", sans-serif;');
    expect(out).toContain('--font-custom-body: "Inter Tight", sans-serif;');
  });

  it("falls back cleanly when a template has sparse or expression-only tokens", () => {
    const sparse = buildWebflowManifest({
      template: {
        slug: "calder",
        title: "Sparse",
        industry: "Demo",
        description: "Minimal",
        stack: "HTML",
        hasDownload: false,
        promptMarkdown: "Simple landing page without numbered headings.",
      },
      cssSources: [`:root { --color-a: var(--missing); --color-b: color-mix(in oklch, red, blue); }`],
    });
    const themeJson = buildWordPressThemeJson(sparse);
    expect(themeJson.settings.color.palette.length).toBeGreaterThanOrEqual(2);
    expect(themeJson.settings.typography.fontFamilies.length).toBeGreaterThanOrEqual(1);
    expect(themeJson.settings.spacing.spacingSizes.length).toBeGreaterThanOrEqual(1);
    expect(buildGoogleFontsUrl(sparse.variables.fonts)).toBeNull();
  });

  it("maps sections to Gutenberg delivery modes, strips data URLs, and builds Google Fonts URL", () => {
    const wp = buildWordPressManifest(baseManifest());
    expect(wp.themeSlug).toBe("openlanding-calder");
    expect(wp.textDomain).toBe("openlanding-calder");
    expect(wp.wordpressPromptUrl).toBe("https://www.openlanding.page/api/wordpress/calder/prompt");
    expect(wp.themeZipUrl).toBe("https://www.openlanding.page/api/wordpress/calder/theme");
    expect(wp.elementorJsonUrl).toBe("https://www.openlanding.page/api/wordpress/calder/elementor");
    expect(wp.googleFontsUrl).toContain("https://fonts.googleapis.com/css2?");
    expect(wp.googleFontsUrl).toContain("Instrument+Serif");
    expect(wp.sections[0].deliveryMode).toBe("native-blocks");
    expect(wp.sections[0].patternSlug).toBe("openlanding-calder/section-1");
    expect(wp.sections[1].deliveryMode).toBe("hybrid-html-block");
    expect(JSON.stringify(wp)).not.toContain("data:image/png;base64");
    expect(toWpSlug("Color / Ink & Gold!!")).toBe("color-ink-gold");
  });

  it("renders a WordPress Block Theme + MCP Adapter playbook referencing tools and downloads", () => {
    const wp = buildWordPressManifest(baseManifest());
    const md = buildWordPressPromptMarkdown(wp);
    expect(md).toContain("theme.json");
    expect(md).toContain("WordPress/mcp-adapter");
    expect(md).toContain("get_wordpress_manifest");
    expect(md).toContain("get_wordpress_section");
    expect(md).toContain(wp.themeZipUrl);
    expect(md).toContain(wp.elementorJsonUrl);
    expect(md).toContain("openlanding-calder/section-1");
  });

  it("handles 3-char #RGB hex contrast, duplicate slug deduping, and empty font fallbacks", () => {
    const edge = buildWebflowManifest({
      template: {
        slug: "calder",
        title: "Edge",
        industry: "Demo",
        description: "Edge cases",
        stack: "HTML",
        hasDownload: false,
        promptMarkdown: "1. **Hero** — Copy.",
      },
      cssSources: [
        `:root { --color-bg: #111; --color-ink: #111111; --color-accent: #fff; --color-accent-alt: #f5f5f5; --size-sm: 1rem; --space-sm: 1.5rem; }`,
      ],
    });
    const tj = buildWordPressThemeJson(edge);
    expect(tj.styles.color.background).toBe("var(--wp--preset--color--bg)");
    expect(tj.styles.color.text).toBe("var(--wp--preset--color--accent)");

    const spacingSlugs = tj.settings.spacing.spacingSizes.map((s) => s.slug);
    expect(new Set(spacingSlugs).size).toBe(spacingSlugs.length);
    expect(spacingSlugs).toContain("sm");
    expect(spacingSlugs).toContain("sm-2");

    const cssOut = normalizeWordPressCss(`.a { font-family: var(--font-body); }`, [
      { name: "Font / Body", cssVar: "--font-body", family: "Inter", fallback: "", googleFont: "Inter" },
    ]);
    expect(cssOut).toContain('--font-body: "Inter", system-ui, sans-serif;');
  });

  it("strips unresolved var(...) tokens from font.fallback in theme.json and :root CSS, and sanitizes uppercase/padded data: asset paths", () => {
    const forumWebflow = loadOrBuildWebflowManifest("forum")!;
    const forumWp = buildWordPressManifest(forumWebflow);

    for (const font of forumWp.themeJson.settings.typography.fontFamilies) {
      expect(font.fontFamily, font.slug).not.toMatch(/var\(/i);
    }

    const headCss = forumWp.customCodeBlocks
      .filter((block) => block.location === "head")
      .map((block) => block.code)
      .join("\n");
    const lastRootIndex = headCss.lastIndexOf(":root {");
    expect(lastRootIndex).toBeGreaterThan(-1);
    const emittedRoot = headCss.slice(lastRootIndex);
    const fontVarLines = emittedRoot
      .split("\n")
      .filter((line) => /^\s*--font-[a-z0-9-]+\s*:/i.test(line));
    expect(fontVarLines.length).toBeGreaterThan(0);
    for (const line of fontVarLines) {
      expect(line, line).not.toMatch(/var\(/i);
    }

    const varOnlyFallbackCss = normalizeWordPressCss(`.b { font-family: var(--font-only); }`, [
      { name: "Font / Only", cssVar: "--font-only", family: "Inter", fallback: "var(--font-inter)", googleFont: "Inter" },
    ]);
    expect(varOnlyFallbackCss).toContain('--font-only: "Inter", system-ui, sans-serif;');

    const withMixedDataAsset = buildWordPressManifest({
      ...baseManifest(),
      assets: [
        {
          fileName: "inline.png",
          publicPath: "  DATA:image/png;base64,BBBB",
          contentType: "image/png",
          role: "Inline test",
        },
      ],
    });
    expect(withMixedDataAsset.assets[0].publicPath).toBe("about:blank");

    expect(sanitizeFontFallback("var(--font-x), Plus Jakarta Sans, sans-serif")).toBe(
      "Plus Jakarta Sans, sans-serif",
    );
    expect(sanitizeFontFallback("var(--font-only)")).toBe("system-ui, sans-serif");
    expect(parseHexColor("#fff")).toEqual([255, 255, 255]);
    expect(parseHexColor("rgba(0,0,0,0.5)")).toBeNull();
    expect(contrastRatioHex("#ffffff", "#000000")).toBeCloseTo(21, 5);
    expect(contrastRatioHex("#ffffff", "oklch(50% 0.1 20)")).toBeNull();
  });
});
