import { loadOrBuildWebflowManifest } from "../webflow/loader";
import { scopeShopifyCss } from "./css-scoper";
import {
  SHOPIFY_MAX_TEMPLATE_SECTIONS,
  buildShopifyManifest,
  formatShopifySchemaName,
  toShopifyHandle,
  type ShopifySectionSpec,
  type ShopifyTemplateManifest,
} from "./manifest";
import {
  inferSectionSummaryFromHtml,
  inferSectionTitleFromHtml,
  loadStandaloneTemplateHtml,
} from "./standalone-html";
import { loadShopifyRuntimeMeta } from "./runtime-loader";

export const SHOPIFY_RESPONSE_HEADERS = {
  "cache-control": "public, max-age=3600, s-maxage=86400",
  "x-content-type-options": "nosniff",
} as const;

function dedupeHandle(base: string, used: Set<string>, maxLen = 36): string {
  if (!used.has(base)) {
    used.add(base);
    return base;
  }
  let suffix = 2;
  while (true) {
    const tail = `-${suffix}`;
    const trimmed = base.slice(0, Math.max(1, maxLen - tail.length)).replace(/-+$/g, "");
    const candidate = `${trimmed}${tail}`;
    if (!used.has(candidate)) {
      used.add(candidate);
      return candidate;
    }
    suffix += 1;
  }
}

/**
 * Load or build the Shopify Online Store 2.0 manifest for an allowlisted slug,
 * hydrating DOM-truthful sections and AST-scoped CSS via 3-tier SSR/standalone extraction.
 */
export function loadShopifyManifest(slug: string): ShopifyTemplateManifest | null {
  const webflow = loadOrBuildWebflowManifest(slug);
  if (!webflow) return null;
  const manifest = buildShopifyManifest(webflow);

  const standalone = loadStandaloneTemplateHtml(manifest.slug, manifest.assets);
  if (!standalone) return manifest;

  const compiledCss = standalone.extractedCss
    ? scopeShopifyCss(standalone.extractedCss, {
        slug: manifest.slug,
        fonts: webflow.variables.fonts,
        staticOnlyCss: standalone.noscriptCss ?? undefined,
      })
    : undefined;

  const runtimeMeta = loadShopifyRuntimeMeta(manifest.slug);
  const needsScrollRuntime = Boolean(
    standalone.extractedCss &&
      /var\(\s*--p\b|\.reveal\b|data-[a-z-]*reveal/i.test(standalone.extractedCss)
  );
  const scriptAsset =
    runtimeMeta?.entryFile ??
    manifest.scriptAsset ??
    (needsScrollRuntime ? `${manifest.assetPrefix}.js` : null);

  let hydratedSections: ShopifySectionSpec[];
  let pageTemplateSectionIds: string[];
  let excludedChromeSectionIds: string[];

  if (standalone.contentSections.length > 0) {
    const usedHandles = new Set<string>();
    const baseContentSections = manifest.sections.filter((s) => s.role === "content");
    const domSections = standalone.contentSections.slice(0, SHOPIFY_MAX_TEMPLATE_SECTIONS);

    hydratedSections = domSections.map((html, idx) => {
      const base = baseContentSections[idx];
      const inferredTitle = inferSectionTitleFromHtml(html, idx + 1);
      const isGenericInferred = /^Section \d+$/i.test(inferredTitle);
      const baseTitle =
        base && !/^Main Landing Page$/i.test(base.title.trim()) ? base.title : undefined;
      const title = !isGenericInferred ? inferredTitle : baseTitle ?? inferredTitle;
      const handle = dedupeHandle(toShopifyHandle(title), usedHandles);
      const sectionType = `${manifest.assetPrefix}-${handle}`;
      const summary = inferSectionSummaryFromHtml(
        html,
        base && !/^act as\b/i.test(base.summary.trim()) ? base.summary : manifest.description
      );

      return {
        id: `section-${idx + 1}`,
        index: idx + 1,
        title,
        schemaName: formatShopifySchemaName(title, idx + 1),
        handle,
        sectionType,
        filePath: `sections/${sectionType}.liquid`,
        summary,
        role: "content",
        includedInPageTemplate: true,
        deliveryMode: base?.deliveryMode ?? "native-liquid",
        cssSelectors: base?.cssSelectors ?? [],
        htmlMarkup: html,
      };
    });

    pageTemplateSectionIds = hydratedSections.map((s) => s.id);
    excludedChromeSectionIds = [];

    if (standalone.headerHtml) {
      const idx = hydratedSections.length + 1;
      const handle = dedupeHandle("header", usedHandles);
      const sectionType = `${manifest.assetPrefix}-${handle}`;
      const id = `section-${idx}`;
      hydratedSections.push({
        id,
        index: idx,
        title: "Header",
        schemaName: formatShopifySchemaName("Header", idx),
        handle,
        sectionType,
        filePath: `sections/${sectionType}.liquid`,
        summary: "Optional standalone header navigation bar.",
        role: "chrome-header",
        includedInPageTemplate: false,
        deliveryMode: "native-liquid",
        cssSelectors: [],
        htmlMarkup: standalone.headerHtml,
      });
      excludedChromeSectionIds.push(id);
    }

    if (standalone.footerHtml) {
      const idx = hydratedSections.length + 1;
      const handle = dedupeHandle("footer", usedHandles);
      const sectionType = `${manifest.assetPrefix}-${handle}`;
      const id = `section-${idx}`;
      hydratedSections.push({
        id,
        index: idx,
        title: "Footer",
        schemaName: formatShopifySchemaName("Footer", idx),
        handle,
        sectionType,
        filePath: `sections/${sectionType}.liquid`,
        summary: "Optional standalone footer.",
        role: "chrome-footer",
        includedInPageTemplate: false,
        deliveryMode: "native-liquid",
        cssSelectors: [],
        htmlMarkup: standalone.footerHtml,
      });
      excludedChromeSectionIds.push(id);
    }
  } else if (standalone.fallbackBodyHtml) {
    const usedHandles = new Set<string>();
    const baseContent = manifest.sections.find((s) => s.role === "content") ?? manifest.sections[0];
    const title =
      baseContent && !/^Main Landing Page$/i.test(baseContent.title.trim())
        ? baseContent.title
        : manifest.title;
    const handle = dedupeHandle(toShopifyHandle(title), usedHandles);
    const sectionType = `${manifest.assetPrefix}-${handle}`;
    const summary = inferSectionSummaryFromHtml(
      standalone.fallbackBodyHtml,
      baseContent && !/^act as\b/i.test(baseContent.summary.trim())
        ? baseContent.summary
        : manifest.description
    );

    hydratedSections = [
      {
        id: "section-1",
        index: 1,
        title,
        schemaName: formatShopifySchemaName(title, 1),
        handle,
        sectionType,
        filePath: `sections/${sectionType}.liquid`,
        summary,
        role: "content",
        includedInPageTemplate: true,
        deliveryMode: baseContent?.deliveryMode ?? "native-liquid",
        cssSelectors: baseContent?.cssSelectors ?? [],
        htmlMarkup: standalone.fallbackBodyHtml,
      },
    ];
    pageTemplateSectionIds = ["section-1"];
    excludedChromeSectionIds = [];

    if (standalone.headerHtml) {
      const idx = hydratedSections.length + 1;
      const chromeHandle = dedupeHandle("header", usedHandles);
      const chromeType = `${manifest.assetPrefix}-${chromeHandle}`;
      const id = `section-${idx}`;
      hydratedSections.push({
        id,
        index: idx,
        title: "Header",
        schemaName: formatShopifySchemaName("Header", idx),
        handle: chromeHandle,
        sectionType: chromeType,
        filePath: `sections/${chromeType}.liquid`,
        summary: "Optional standalone header navigation bar.",
        role: "chrome-header",
        includedInPageTemplate: false,
        deliveryMode: "native-liquid",
        cssSelectors: [],
        htmlMarkup: standalone.headerHtml,
      });
      excludedChromeSectionIds.push(id);
    }

    if (standalone.footerHtml) {
      const idx = hydratedSections.length + 1;
      const chromeHandle = dedupeHandle("footer", usedHandles);
      const chromeType = `${manifest.assetPrefix}-${chromeHandle}`;
      const id = `section-${idx}`;
      hydratedSections.push({
        id,
        index: idx,
        title: "Footer",
        schemaName: formatShopifySchemaName("Footer", idx),
        handle: chromeHandle,
        sectionType: chromeType,
        filePath: `sections/${chromeType}.liquid`,
        summary: "Optional standalone footer.",
        role: "chrome-footer",
        includedInPageTemplate: false,
        deliveryMode: "native-liquid",
        cssSelectors: [],
        htmlMarkup: standalone.footerHtml,
      });
      excludedChromeSectionIds.push(id);
    }
  } else {
    hydratedSections = manifest.sections.map((section, idx) => {
      let htmlMarkup: string | undefined;
      let summary = section.summary;
      if (section.role === "chrome-header" && standalone.headerHtml) {
        htmlMarkup = standalone.headerHtml;
      } else if (section.role === "chrome-footer" && standalone.footerHtml) {
        htmlMarkup = standalone.footerHtml;
      } else if (idx === 0 && standalone.fallbackBodyHtml) {
        htmlMarkup = standalone.fallbackBodyHtml;
      } else if (/^act as\b/i.test(summary.trim())) {
        summary = manifest.description;
      }
      return {
        ...section,
        summary,
        ...(htmlMarkup ? { htmlMarkup } : {}),
      };
    });
    pageTemplateSectionIds = manifest.pageTemplateSectionIds;
    excludedChromeSectionIds = manifest.excludedChromeSectionIds;
  }

  return {
    ...manifest,
    scriptAsset,
    ...(standalone.rootStateClasses ? { wrapperClasses: standalone.rootStateClasses } : {}),
    ...(standalone.canvasClasses ? { canvasClasses: standalone.canvasClasses } : {}),
    ...(compiledCss ? { compiledCss } : {}),
    ...(needsScrollRuntime ? { needsScrollRuntime } : {}),
    ...(runtimeMeta
      ? {
          runtime: {
            kind: runtimeMeta.kind,
            entryAsset: runtimeMeta.entryFile,
            vendorAssets: runtimeMeta.vendors,
            entryBytes: runtimeMeta.entryBytes,
            capabilities: runtimeMeta.capabilities,
          },
        }
      : {}),
    sections: hydratedSections,
    pageTemplateSectionIds,
    excludedChromeSectionIds,
  };
}
