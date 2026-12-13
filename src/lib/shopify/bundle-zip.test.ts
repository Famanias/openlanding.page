import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import { TEMPLATES } from "../../app/(index)/data/templates";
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
      expect(css).not.toMatch(/:root\s*\{/);
      expect(css).not.toMatch(/@theme/);
      expect(css).not.toContain("data:image/");
      expect(css).not.toContain("data:font/");
    }

    // Spot-check zip size on a few templates including calder, synapxe, razorline, strata
    for (const slug of ["calder", "synapxe", "razorline", "strata", TEMPLATES[0].slug, TEMPLATES[TEMPLATES.length - 1].slug]) {
      const manifest = loadShopifyManifest(slug)!;
      const zipBytes = await buildShopifyBundleZip(manifest);
      expect(zipBytes.byteLength, `${slug} zip size`).toBeLessThan(500 * 1024);
    }

    // Verify synapxe includes compiled Tailwind utility CSS, all 6 sections hydrated, and no gallery screenshot ghosting
    const synapxeManifest = loadShopifyManifest("synapxe")!;
    expect(synapxeManifest.sections.every((s) => Boolean(s.htmlMarkup))).toBe(true);
    const synapxeFiles = buildShopifyBundleFiles(synapxeManifest);
    const synapxeCss = synapxeFiles[`${synapxeManifest.bundleFolder}/assets/${synapxeManifest.stylesheetAsset}`] as string;
    expect(synapxeCss).toContain("synapxe");
    expect(synapxeCss.length).toBeGreaterThan(10_000);
    const synapxeHero = synapxeFiles[`${synapxeManifest.bundleFolder}/${synapxeManifest.sections[0].filePath}`] as string;
    expect(synapxeHero).not.toContain("/gallery/synapxe.webp");

    // Verify razorline does not emit an empty <div id="root"> SPA stub or raw "Act as..." LLM prompt text
    const razorlineManifest = loadShopifyManifest("razorline")!;
    const razorlineFiles = buildShopifyBundleFiles(razorlineManifest);
    const razorFirst = razorlineManifest.sections.find((s) => s.includedInPageTemplate)!;
    const razorLiquid = razorlineFiles[`${razorlineManifest.bundleFolder}/${razorFirst.filePath}`] as string;
    expect(razorLiquid.split("{% schema %}")[0]).not.toContain('<div id="root">');
    expect(razorLiquid.split("{% schema %}")[0]).toContain("section.settings.heading");
    expect(razorLiquid).not.toContain("Act as a Principal Design Technologist");

    // Verify strata preserves hero-first order, adds hero-entered for immediate hero visibility, and scopes body.hero-entered
    const strataManifest = loadShopifyManifest("strata")!;
    expect(strataManifest.wrapperClasses).toContain("hero-entered");
    const strataFiles = buildShopifyBundleFiles(strataManifest);
    const strataPage = JSON.parse(
      strataFiles[`${strataManifest.bundleFolder}/${strataManifest.pageTemplatePath}`] as string
    ) as { order: string[]; sections: Record<string, { type: string }> };
    expect(strataPage.order[0]).toContain("hero");
    const strataCss = strataFiles[`${strataManifest.bundleFolder}/assets/${strataManifest.stylesheetAsset}`] as string;
    expect(strataCss).toContain(".ol-strata.hero-entered");
  }, 30_000);
});
