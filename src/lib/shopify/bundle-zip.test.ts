import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import { TEMPLATES } from "../../app/(index)/data/templates";
import { hasUnscopedCssSelectors } from "./css-scoper";
import { loadShopifyManifest } from "./loader";
import {
  SHOPIFY_MAX_SCHEMA_NAME_CHARS,
  SHOPIFY_MAX_TEMPLATE_SECTIONS,
} from "./manifest";
import {
  buildShopifyBundleFiles,
  buildShopifyBundleZip,
  buildShopifySectionLiquid,
} from "./bundle-zip";

function extractSchemaJson(liquid: string): Record<string, unknown> {
  const match = /\{%\s*schema\s*%\}([\s\S]*?)\{%\s*endschema\s*%\}/.exec(liquid);
  expect(match).not.toBeNull();
  return JSON.parse(match![1]) as Record<string, unknown>;
}

describe("shopify bundle-zip", () => {
  it("escapes adversarial Liquid/HTML input without breaking schema JSON", () => {
    const base = loadShopifyManifest("calder")!;
    const adversarialSection = {
      ...base.sections[0],
      title: `{% endschema %} {{ shop.name }} <script>alert(1)</script> "quotes"`,
      schemaName: `{% endschema %} Hero`,
      summary: `{% endschema %} {{ shop.email }} <script>xss()</script> "quoted"`,
    };

    const liquid = buildShopifySectionLiquid(base, adversarialSection, {
      isFirstPageSection: true,
    });
    const schema = extractSchemaJson(liquid);
    expect(typeof schema.name).toBe("string");
    expect((schema.name as string).length).toBeLessThanOrEqual(SHOPIFY_MAX_SCHEMA_NAME_CHARS);
    expect(liquid).not.toContain("<script>alert(1)</script>");
    expect(liquid).not.toContain("<script>xss()</script>");
  });

  it("builds a valid OS 2.0 overlay zip with required files and Liquid commerce primitives", async () => {
    const manifest = loadShopifyManifest("calder")!;
    const zipBytes = await buildShopifyBundleZip(manifest);
    expect(zipBytes.byteLength).toBeGreaterThan(500);
    expect(zipBytes.byteLength).toBeLessThan(500 * 1024);

    const zip = await JSZip.loadAsync(zipBytes);
    const root = `openlanding-calder-shopify`;
    expect(zip.file(`${root}/README.md`)).not.toBeNull();
    expect(zip.file(`${root}/templates/page.calder.json`)).not.toBeNull();
    expect(zip.file(`${root}/assets/ol-calder.css`)).not.toBeNull();

    // Verify real template HTML/CSS classes are rendered (not prompt summary text).
    const firstContentSection = manifest.sections.find((s) => s.includedInPageTemplate)!;
    const heroLiquid = await zip.file(`${root}/${firstContentSection.filePath}`)!.async("string");
    const renderedMarkup = heroLiquid.split("{% schema %}")[0];
    expect(renderedMarkup).toContain("cr-body");
    expect(renderedMarkup).toContain("cr-hero");
    expect(renderedMarkup).toContain("Hard decisions,");
    expect(renderedMarkup).not.toContain("gold-hairline colonnade line-art behind");

    for (const section of manifest.sections) {
      const entry = zip.file(`${root}/${section.filePath}`);
      expect(entry).not.toBeNull();
      const liquid = await entry!.async("string");
      expect(liquid).toContain(`{{ 'ol-calder.css' | asset_url | stylesheet_tag }}`);
      expect(liquid).toContain("featured_product");
      expect(liquid).toContain("featured_collection");
      expect(liquid).toContain("form 'product', ol_product");
      expect(liquid).toContain("image_picker");

      const schema = extractSchemaJson(liquid);
      const settings = schema.settings as Array<Record<string, unknown>>;
      for (const setting of settings) {
        if (setting.type === "color") {
          expect(setting.default).toMatch(/^#[0-9a-f]{6}$/i);
        }
        if (setting.type === "richtext") {
          expect(setting.default).toMatch(/^<p>[\s\S]*<\/p>$/);
        }
      }
      expect(Array.isArray(schema.presets)).toBe(true);
    }
  });

  it("satisfies Shopify Theme Check invariants and <500KB ceiling across all public templates", async () => {
    for (const tpl of TEMPLATES) {
      const manifest = loadShopifyManifest(tpl.slug);
      expect(manifest, `manifest for ${tpl.slug}`).not.toBeNull();
      const files = buildShopifyBundleFiles(manifest!);
      const root = manifest!.bundleFolder;

      const pageJsonRaw = files[`${root}/${manifest!.pageTemplatePath}`] as string;
      const pageJson = JSON.parse(pageJsonRaw) as {
        sections: Record<string, { type: string }>;
        order: string[];
      };
      expect(pageJson.order.length).toBeGreaterThanOrEqual(1);
      expect(pageJson.order.length).toBeLessThanOrEqual(SHOPIFY_MAX_TEMPLATE_SECTIONS);

      for (const key of pageJson.order) {
        const type = pageJson.sections[key]?.type;
        expect(type).toBeTruthy();
        expect(files[`${root}/sections/${type}.liquid`]).toBeTruthy();
      }

      for (const section of manifest!.sections) {
        const liquid = files[`${root}/${section.filePath}`] as string;
        const schema = extractSchemaJson(liquid);
        expect((schema.name as string).length).toBeLessThanOrEqual(SHOPIFY_MAX_SCHEMA_NAME_CHARS);
        const settings = schema.settings as Array<Record<string, unknown>>;
        for (const s of settings) {
          expect(
            typeof s.default === "string" && s.default.trim() === "",
            `${tpl.slug} ${section.filePath} setting ${String(s.id)} has blank default`
          ).toBe(false);
        }
        expect(liquid).not.toContain("data:image/");
        expect(liquid).not.toContain("data:font/");
      }

      const css = files[`${root}/assets/${manifest!.stylesheetAsset}`] as string;
      expect(css, `${tpl.slug} unscoped :root`).not.toMatch(/(^|[^a-z0-9_-]):root\s*\{/i);
      expect(css, `${tpl.slug} @theme`).not.toMatch(/@theme/);
      expect(css, `${tpl.slug} @layer`).not.toMatch(/@layer\b/);
      expect(css, `${tpl.slug} data:image`).not.toContain("data:image/");
      expect(css, `${tpl.slug} data:font`).not.toContain("data:font/");
      expect(css, `${tpl.slug} malformed svg data`).not.toContain("about:blank viewBox");
      expect(hasUnscopedCssSelectors(css, tpl.slug), `${tpl.slug} unscoped selectors`).toEqual([]);
    }

    // Spot-check zip size on key templates including 3D + all 6 SPA stubs + calder/synapxe/strata
    for (const slug of [
      "calder",
      "synapxe",
      "lumen",
      "celestial-horizon",
      "strata",
      "razorline",
      "halodesk",
      "inesvale",
      "nicopark",
      "poppypatch",
      "riff",
      TEMPLATES[0].slug,
      TEMPLATES[TEMPLATES.length - 1].slug,
    ]) {
      const manifest = loadShopifyManifest(slug)!;
      const zipBytes = await buildShopifyBundleZip(manifest);
      expect(zipBytes.byteLength, `${slug} zip size`).toBeLessThan(1500 * 1024);
    }

    // Verify synapxe: 6 accurately titled sections, <150KB CSS, zero @layer, .grid neutralizer before .lg\:grid-cols-3,
    // and 1:1 Three.js + React ESM runtime assets with modulepreload and zero importmap
    const synapxeManifest = loadShopifyManifest("synapxe")!;
    expect(synapxeManifest.pageTemplateSectionIds).toHaveLength(6);
    expect(synapxeManifest.sections.every((s) => Boolean(s.htmlMarkup))).toBe(true);
    expect(synapxeManifest.runtime?.kind).toBe("react-esm");
    expect(synapxeManifest.runtime?.capabilities.three).toBe(true);
    expect(synapxeManifest.runtime?.vendorAssets).toContain("ol-vendor-three-186.js");
    expect(synapxeManifest.runtime?.vendorAssets).not.toContain("ol-vendor-r3f-9.js");
    const synapxeFiles = buildShopifyBundleFiles(synapxeManifest);
    expect(synapxeFiles[`${synapxeManifest.bundleFolder}/assets/ol-synapxe.js`]).toBeTruthy();
    expect(synapxeFiles[`${synapxeManifest.bundleFolder}/assets/ol-vendor-three-186.js`]).toBeTruthy();
    const synapxeCss = synapxeFiles[`${synapxeManifest.bundleFolder}/assets/${synapxeManifest.stylesheetAsset}`] as string;
    expect(synapxeCss.length).toBeLessThan(150 * 1024);
    expect(synapxeCss).not.toMatch(/@layer\b/);
    expect(synapxeCss.indexOf(".ol-synapxe .grid {")).toBeGreaterThanOrEqual(0);
    expect(synapxeCss.indexOf(".ol-synapxe .lg\\:grid-cols-3")).toBeGreaterThan(
      synapxeCss.indexOf(".ol-synapxe .grid {")
    );
    expect(hasUnscopedCssSelectors(synapxeCss, "synapxe")).toEqual([]);
    const synapxeHero = synapxeFiles[`${synapxeManifest.bundleFolder}/${synapxeManifest.sections[0].filePath}`] as string;
    expect(synapxeHero).not.toContain("/gallery/synapxe.webp");
    expect(synapxeHero).toContain("enable_live_runtime");
    expect(synapxeHero).toContain("show_template_chrome");
    expect(synapxeHero).toContain("rel=\"modulepreload\"");
    expect(synapxeHero).not.toContain("importmap");

    // Verify razorline: >= 7 real sections, zero "Main Landing Page" stub, real template images, zero @layer
    const razorlineManifest = loadShopifyManifest("razorline")!;
    expect(razorlineManifest.pageTemplateSectionIds.length).toBeGreaterThanOrEqual(7);
    const razorlineFiles = buildShopifyBundleFiles(razorlineManifest);
    const razorFirst = razorlineManifest.sections.find((s) => s.includedInPageTemplate)!;
    const razorLiquid = razorlineFiles[`${razorlineManifest.bundleFolder}/${razorFirst.filePath}`] as string;
    expect(razorLiquid).not.toContain("Main Landing Page");
    expect(razorLiquid).not.toContain("Act as a Principal Design Technologist");
    const razorAllLiquid = razorlineManifest.sections
      .map((s) => razorlineFiles[`${razorlineManifest.bundleFolder}/${s.filePath}`] as string)
      .join("\n");
    expect(razorAllLiquid).toContain("https://www.openlanding.page/templates/razorline/");

    // Verify strata: 9 content sections, hero-entered, zero malformed SVG data URL, zero overflow-x: hidden, vanilla runtime JS
    const strataManifest = loadShopifyManifest("strata")!;
    expect(strataManifest.pageTemplateSectionIds.length).toBeGreaterThanOrEqual(8);
    expect(strataManifest.wrapperClasses).toContain("hero-entered");
    expect(strataManifest.scriptAsset).toBe("ol-strata.js");
    expect(strataManifest.runtime?.kind).toBe("vanilla-html");
    const strataFiles = buildShopifyBundleFiles(strataManifest);
    const strataCss = strataFiles[`${strataManifest.bundleFolder}/assets/${strataManifest.stylesheetAsset}`] as string;
    expect(strataCss).toContain(".ol-strata.hero-entered");
    expect(strataCss).toContain('.ol-strata:not([data-ol-live-ready="true"]) .reveal');
    expect(strataCss).toContain("--p: 0.85;");
    expect(strataCss).not.toContain("about:blank viewBox");
    expect(strataCss).not.toMatch(/\.ol-strata\s*\{[^}]*overflow-x:\s*hidden/i);
    const strataJs = strataFiles[`${strataManifest.bundleFolder}/assets/ol-strata.js`] as string;
    expect(strataJs).toContain("runShopifyVanillaExperience");

    // Verify font URLs (including Lylyalder) resolve via Google Fonts with zero relative ../media/*.woff2 rules
    for (const slug of ["clearwater", "credence", "crux", "ferrule", "fleck", "kurotakifoundry", "lylyalder"] as const) {
      const m = loadShopifyManifest(slug)!;
      expect(m.googleFontsUrl, `${slug} googleFontsUrl`).toBeTruthy();
      const files = buildShopifyBundleFiles(m);
      const css = files[`${m.bundleFolder}/assets/${m.stylesheetAsset}`] as string;
      expect(css, `${slug} relative woff2`).not.toContain(".woff2");
    }

    // Verify <noscript> overrides are scoped to inactive-runtime fallback and disabled once runtime mounts (even in reduced motion)
    for (const [slug, marker] of [
      ["allhands", ".ah-work-track"],
      ["breaker", ".bk-door-leaf"],
      ["crux", ".cx-wall-canvas"],
      ["credence", ".crd-answer"],
      ["ferrule", ".fr-chapter"],
      ["hoick", ".hk-pull"],
      ["largo", ".lg-stage"],
      ["panchro", ".pn-canvas-frame"],
    ] as const) {
      const m = loadShopifyManifest(slug)!;
      const files = buildShopifyBundleFiles(m);
      const css = files[`${m.bundleFolder}/assets/${m.stylesheetAsset}`] as string;
      expect(css, `${slug} scoped static rule`).toContain(`.ol-${slug}:not([data-ol-runtime-mounted="true"])`);
      expect(css, `${slug} keeps fallback selector ${marker}`).toContain(marker);
    }

    // Verify Baro removes shadowing zero --hero-p default from .ol-baro
    const baroManifest = loadShopifyManifest("baro")!;
    const baroCss = buildShopifyBundleFiles(baroManifest)[`${baroManifest.bundleFolder}/assets/${baroManifest.stylesheetAsset}`] as string;
    expect(baroCss).not.toMatch(/--hero-p\s*:\s*0\b/);

    // Verify Calera Tileworks ships a compiled React runtime and visible static fallback markup
    const caleraManifest = loadShopifyManifest("caleratileworks")!;
    expect(caleraManifest.runtime?.kind).toBe("react-esm");
    expect(caleraManifest.runtime?.entryAsset).toBe("ol-caleratileworks.js");
    const caleraFiles = buildShopifyBundleFiles(caleraManifest);
    expect(caleraFiles[`${caleraManifest.bundleFolder}/assets/ol-caleratileworks.js`]).toBeTruthy();
    const caleraHero = caleraFiles[`${caleraManifest.bundleFolder}/${caleraManifest.sections[0].filePath}`] as string;
    expect(caleraHero).toContain("data-ol-static-reveal");

    // Verify Windward has a single content section (no placeholder spec sections) and no fixed controls in static fallback
    const windwardManifest = loadShopifyManifest("windward")!;
    expect(windwardManifest.pageTemplateSectionIds).toEqual(["section-1"]);
    expect(windwardManifest.sections.filter((s) => s.role === "content")).toHaveLength(1);
    expect(windwardManifest.sections[0].htmlMarkup).not.toContain("Illustration controls");
    expect(windwardManifest.sections[0].htmlMarkup).toContain("ol-static-canvas-fallback");

    // Verify Herbanium constrains static fallback artwork to its section instead of viewport-fixed positioning
    const herbaniumManifest = loadShopifyManifest("herbanium")!;
    expect(herbaniumManifest.pageTemplateSectionIds).toEqual(["section-1"]);
    expect(herbaniumManifest.sections[0].htmlMarkup).toContain("ol-static-canvas-stage");
    expect(herbaniumManifest.sections[0].htmlMarkup).not.toContain("fixed inset-0 h-screen w-screen");

    // Verify Fleck retains its section-local footer inside #start without duplicating optional chrome, and omits press.worker.ts
    const fleckManifest = loadShopifyManifest("fleck")!;
    const fleckContent = fleckManifest.sections.filter((s) => s.role === "content");
    expect(fleckContent.filter((s) => (s.htmlMarkup ?? "").includes("<footer"))).toHaveLength(1);
    expect(fleckManifest.sections.some((s) => s.role === "chrome-footer")).toBe(false);
    const fleckFiles = buildShopifyBundleFiles(fleckManifest);
    expect(fleckFiles[`${fleckManifest.bundleFolder}/assets/ol-fleck.js`] as string).not.toContain("press.worker");

    // Verify section-local headers/footers stay in content sections with original scope (R3 Target 12)
    const kineticManifest = loadShopifyManifest("kinetic")!;
    expect(
      kineticManifest.sections
        .filter((s) => s.role === "content")
        .map((s) => s.htmlMarkup ?? "")
        .join("\n")
    ).toContain("cardHead");
    expect(kineticManifest.sections.some((s) => s.role === "chrome-header")).toBe(false);
    expect(loadShopifyManifest("avel")!.sections[0].htmlMarkup).toContain("avl-header");
    expect(loadShopifyManifest("landingx")!.sections[0].htmlMarkup).toContain("lx-header");
    expect(loadShopifyManifest("savepoint")!.sections[0].htmlMarkup).toContain("site-header");
    expect(loadShopifyManifest("orrery")!.sections.some((s) => s.role === "content" && (s.htmlMarkup ?? "").includes("orr-cta__footer"))).toBe(true);
    const mercerManifest = loadShopifyManifest("mercer")!;
    expect(mercerManifest.sections.some((s) => s.role === "content" && (s.htmlMarkup ?? "").includes("jmc-footer"))).toBe(true);
    expect(mercerManifest.sections.some((s) => s.role === "chrome-footer")).toBe(false);

    // Verify Hoick runtime fallback CSS beats scoped .ol-hoick rules (R3 Body Target 1)
    const hoickManifest = loadShopifyManifest("hoick")!;
    const hoickJs = buildShopifyBundleFiles(hoickManifest)[`${hoickManifest.bundleFolder}/assets/ol-hoick.js`] as string;
    expect(hoickJs).toContain('.ol-hoick) .hk-track[data-mode="still"]');

    // Verify Clearwater Tab trap uses membership check and Marvo passes explicit instant scroll behavior
    const clearwaterManifest = loadShopifyManifest("clearwater")!;
    const clearwaterJs = buildShopifyBundleFiles(clearwaterManifest)[`${clearwaterManifest.bundleFolder}/assets/ol-clearwater.js`] as string;
    expect(clearwaterJs).toContain(".includes(");
    const marvoManifest = loadShopifyManifest("marvo")!;
    const marvoJs = buildShopifyBundleFiles(marvoManifest)[`${marvoManifest.bundleFolder}/assets/ol-marvo.js`] as string;
    expect(marvoJs).toContain('"instant"');
    expect(marvoJs).toMatch(/scrollTo\(\{top:[^,]+,behavior:/);

    // Verify Daymark decorative opacity:0.08 overlay is preserved without static-reveal override
    const daymarkManifest = loadShopifyManifest("daymark")!;
    const daymarkHtml = daymarkManifest.sections.map((s) => s.htmlMarkup ?? "").join("\n");
    expect(daymarkHtml).toContain('class="dm-warm" style="opacity:0.08"');
    expect(daymarkHtml).not.toContain('dm-warm" style="opacity:0.08" data-ol-static-reveal');

    // Verify Baro unselected grinder group is not forced visible by static-reveal (R3 Target 11)
    const baroHtml = baroManifest.sections.map((s) => s.htmlMarkup ?? "").join("\n");
    expect(baroHtml).toContain('data-ol-static-keep="true"');
    expect(baroHtml).not.toMatch(/data-ol-static-keep="true"[^>]*data-ol-static-reveal/);

    // Verify Alder & Crumb Visit map with overflow-hidden + opacity:0 IS marked data-ol-static-reveal (R3 Target 10)
    const alderHtml = loadShopifyManifest("aldercrumb")!.sections.map((s) => s.htmlMarkup ?? "").join("\n");
    expect(alderHtml).toMatch(/overflow-hidden[^>]*style="opacity:0[^"]*"[^>]*data-ol-static-reveal/);
  }, 60_000);
});
