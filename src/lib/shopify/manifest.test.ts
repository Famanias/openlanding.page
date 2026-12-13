import { describe, expect, it } from "vitest";
import { SITE_URL } from "../site";
import { loadOrBuildWebflowManifest } from "../webflow/loader";
import type { WebflowTemplateManifest } from "../webflow/manifest";
import { contrastRatioHex } from "../wordpress/manifest";
import { loadShopifyManifest } from "./loader";
import { buildShopifySectionLiquid } from "./bundle-zip";
import {
  SHOPIFY_MAX_SCHEMA_NAME_CHARS,
  buildShopifyManifest,
  buildShopifyPromptMarkdown,
  classifyShopifySectionRole,
  formatShopifySchemaName,
  normalizeShopifyCss,
  resolveShopifyPalette,
} from "./manifest";

function makeMinimalWebflowManifest(
  overrides: Partial<WebflowTemplateManifest> = {}
): WebflowTemplateManifest {
  return {
    slug: "calder",
    title: "CALDER & ROWE",
    industry: "Architecture",
    description: "Architectural landing page.",
    stack: "Next.js",
    liveUrl: `${SITE_URL}/calder`,
    downloadUrl: null,
    manifestUrl: `${SITE_URL}/copy/calder-webflow.json`,
    webflowPromptUrl: `${SITE_URL}/api/webflow/calder/prompt`,
    variables: {
      collectionName: "CALDER",
      colors: [
        { name: "Color / Paper", cssVar: "--color-bg", value: "#0f1110", isCustomExpression: false },
        { name: "Color / Ink", cssVar: "--color-ink", value: "#f4f1e9", isCustomExpression: false },
        { name: "Color / Error", cssVar: "--color-error", value: "#ff4444", isCustomExpression: false },
        { name: "Color / Accent", cssVar: "--color-accent", value: "#daf0bc", isCustomExpression: false },
      ],
      fonts: [
        {
          name: "Font / Display",
          cssVar: "--font-display",
          family: "Fraunces",
          fallback: "var(--font-serif), Georgia, serif",
          googleFont: "Fraunces",
        },
      ],
      sizes: [],
    },
    assets: [],
    sections: [
      {
        id: "section-1",
        index: 1,
        title: "Sticky Header & Mobile Drawer (`Header.tsx`)",
        summary: "Top navigation bar.",
        deliveryMode: "native-whtml",
        cssSelectors: [".header"],
      },
      {
        id: "section-2",
        index: 2,
        title: "Top Navigation & Diagonal Split Hero (`DaymarkPage.tsx`)",
        summary: "Hero section with CTA.",
        deliveryMode: "native-whtml",
        cssSelectors: [".hero"],
      },
      {
        id: "section-3",
        index: 3,
        title: "Final CTA, Convergence Reactor & Footer",
        summary: "Closing CTA and footer.",
        deliveryMode: "native-whtml",
        cssSelectors: [".cta-footer"],
      },
      {
        id: "section-4",
        index: 4,
        title: "Editorial Footer (`Footer.tsx`)",
        summary: "Standalone colophon footer.",
        deliveryMode: "native-whtml",
        cssSelectors: [".footer"],
      },
    ],
    customCodeBlocks: [],
    ...overrides,
  };
}

describe("shopify manifest", () => {
  it("formatShopifySchemaName strips backticks, .tsx refs, numeric prefixes, and caps at 25 chars", () => {
    expect(formatShopifySchemaName("06 // Sticky Header & Mobile Drawer (`Header.tsx`)", 6)).toBe(
      "Sticky Header & Mobile Dr"
    );
    expect(formatShopifySchemaName("01 // Hero (`Hero.tsx`)", 1)).toBe("Hero");
    expect(formatShopifySchemaName("(`OnlyFile.tsx`)", 3)).toBe("Section 3");
    expect(
      formatShopifySchemaName("Very Long Section Title That Exceeds Twenty Five Characters", 2)
        .length
    ).toBeLessThanOrEqual(SHOPIFY_MAX_SCHEMA_NAME_CHARS);
  });

  it("classifyShopifySectionRole distinguishes standalone chrome from combined sections", () => {
    expect(classifyShopifySectionRole("Sticky Header & Mobile Drawer (`Header.tsx`)")).toBe(
      "chrome-header"
    );
    expect(classifyShopifySectionRole("Editorial Footer (`Footer.tsx`)")).toBe("chrome-footer");
    expect(
      classifyShopifySectionRole("Top Navigation & Diagonal Split Hero (`DaymarkPage.tsx`)")
    ).toBe("content");
    expect(classifyShopifySectionRole("Final CTA, Convergence Reactor & Footer")).toBe("content");
  });

  it("buildShopifyManifest excludes standalone chrome, preserves combined sections, and falls back when all sections are chrome", () => {
    const manifest = buildShopifyManifest(makeMinimalWebflowManifest());
    expect(manifest.pageTemplateSectionIds).toEqual(["section-2", "section-3"]);
    expect(manifest.excludedChromeSectionIds).toEqual(["section-1", "section-4"]);

    const allChrome = buildShopifyManifest(
      makeMinimalWebflowManifest({
        sections: [
          {
            id: "section-1",
            index: 1,
            title: "Header (`Header.tsx`)",
            summary: "Header",
            deliveryMode: "native-whtml",
            cssSelectors: [],
          },
          {
            id: "section-2",
            index: 2,
            title: "Footer (`Footer.tsx`)",
            summary: "Footer",
            deliveryMode: "native-whtml",
            cssSelectors: [],
          },
        ],
      })
    );
    expect(allChrome.pageTemplateSectionIds).toEqual(["section-1", "section-2"]);
  });

  it("resolveShopifyPalette enforces 6-digit hex, WCAG AA contrast >= 4.5:1, and avoids error tokens as accent", () => {
    const palette = resolveShopifyPalette(makeMinimalWebflowManifest());
    expect(palette.background).toBe("#0f1110");
    expect(palette.text).toBe("#f4f1e9");
    expect(palette.accent).toBe("#daf0bc");
    expect(contrastRatioHex(palette.background, palette.text)).toBeGreaterThanOrEqual(4.5);

    const darkOnDark = resolveShopifyPalette(
      makeMinimalWebflowManifest({
        variables: {
          collectionName: "CALDER",
          colors: [
            { name: "BG", cssVar: "--color-bg", value: "#101010", isCustomExpression: false },
            { name: "Ink", cssVar: "--color-ink", value: "#181818", isCustomExpression: false },
          ],
          fonts: [],
          sizes: [],
        },
      })
    );
    expect(darkOnDark.background).toBe("#101010");
    expect(darkOnDark.text).toBe("#ffffff");
    expect(contrastRatioHex(darkOnDark.background, darkOnDark.text)).toBeGreaterThanOrEqual(4.5);

    const oklchOnly = resolveShopifyPalette(
      makeMinimalWebflowManifest({
        variables: {
          collectionName: "CALDER",
          colors: [{ name: "BG", cssVar: "--color-bg", value: "oklch(0.2 0.02 250)", isCustomExpression: false }],
          fonts: [],
          sizes: [],
        },
      })
    );
    expect(oklchOnly.background).toBe("#ffffff");
    expect(oklchOnly.text).toBe("#111111");
  });

  it("normalizeShopifyCss scopes @theme/:root/html/body, rewrites root-relative URLs, strips data URLs, and scopes font vars", () => {
    const rawCss = `
@theme inline {
  --color-bg: #111;
}
:root {
  --a: 1;
}
html, body {
  font-family: var(--font-display);
  background: url('/images/hero.jpg');
}
.body-copy {
  background: url("//cdn.example.com/bg.png");
  mask-image: url("data:image/svg+xml;base64,PHN2Zz4=");
}
`;
    const normalized = normalizeShopifyCss(rawCss, "calder", [
      {
        name: "Display",
        cssVar: "--font-display",
        family: "Fraunces",
        fallback: "var(--font-serif), Georgia, serif",
        googleFont: "Fraunces",
      },
    ]);

    expect(normalized).not.toMatch(/@theme/);
    expect(normalized).not.toMatch(/:root\s*\{/);
    expect(normalized).toContain(".ol-calder {");
    expect(normalized).toContain(".ol-calder, .ol-calder {");
    expect(normalized).toContain(".body-copy {");
    expect(normalized).toContain(`url('${SITE_URL}/images/hero.jpg')`);
    expect(normalized).toContain(`url("//cdn.example.com/bg.png")`);
    expect(normalized).not.toContain("data:image/");
    expect(normalized).toContain('--font-display: "Fraunces", Georgia, serif;');
  });

  it("buildShopifyPromptMarkdown includes MCP pairing, CLI fallback, and template details", () => {
    const webflow = loadOrBuildWebflowManifest("calder");
    expect(webflow).not.toBeNull();
    const manifest = buildShopifyManifest(webflow!);
    const md = buildShopifyPromptMarkdown(manifest);

    expect(md).toContain("shopify-store-tools");
    expect(md).toContain("SHOPIFY_STORE_DOMAIN");
    expect(md).toContain("SHOPIFY_ADMIN_ACCESS_TOKEN");
    expect(md).toContain("shopify theme push");
    expect(md).toContain("get_shopify_manifest");
    expect(md).toContain("get_shopify_section");
    expect(md).toContain("shopify_theme_active");
    expect(md).toContain("shopify_product_list");
    expect(md).toContain("collections");
    expect(md).toContain(manifest.shopifyBundleUrl);
    expect(md).toContain("templates/page.calder.json");
  });

  it("loadShopifyManifest normalizes uppercase slugs and rejects traversal/unknown slugs", () => {
    const calder = loadShopifyManifest("CALDER");
    expect(calder).not.toBeNull();
    expect(calder?.slug).toBe("calder");
    expect(loadShopifyManifest("../bad")).toBeNull();
    expect(loadShopifyManifest("nonexistent")).toBeNull();
  });

  it("omits blank string defaults in generated Liquid schema settings", () => {
    const manifest = loadShopifyManifest("calder")!;
    for (const section of manifest.sections) {
      const liquid = buildShopifySectionLiquid(manifest, section, {
        isFirstPageSection: section.id === manifest.pageTemplateSectionIds[0],
      });
      const match = /\{%\s*schema\s*%\}([\s\S]*?)\{%\s*endschema\s*%\}/.exec(liquid);
      expect(match).not.toBeNull();
      const schema = JSON.parse(match![1]) as { settings: Array<Record<string, unknown>> };
      for (const s of schema.settings) {
        expect(typeof s.default === "string" && s.default.trim() === "").toBe(false);
      }
    }
  });
});
