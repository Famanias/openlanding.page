import { loadOrBuildWebflowManifest } from "../webflow/loader";
import {
  buildShopifyManifest,
  normalizeShopifyCss,
  type ShopifyTemplateManifest,
} from "./manifest";
import { loadStandaloneTemplateHtml } from "./standalone-html";

export const SHOPIFY_RESPONSE_HEADERS = {
  "cache-control": "public, max-age=3600, s-maxage=86400",
  "x-content-type-options": "nosniff",
} as const;

/**
 * Load or build the Shopify Online Store 2.0 manifest for an allowlisted slug,
 * hydrating sections with the actual rendered template HTML from public/downloads/<slug>.html.
 */
export function loadShopifyManifest(slug: string): ShopifyTemplateManifest | null {
  const webflow = loadOrBuildWebflowManifest(slug);
  if (!webflow) return null;
  const manifest = buildShopifyManifest(webflow);

  const standalone = loadStandaloneTemplateHtml(manifest.slug, manifest.assets);
  if (!standalone) return manifest;

  let contentIdx = 0;
  const hydratedSections = manifest.sections.map((section) => {
    let htmlMarkup: string | undefined;
    let summary = section.summary;
    if (section.role === "chrome-header" && standalone.headerHtml) {
      htmlMarkup = standalone.headerHtml;
    } else if (section.role === "chrome-footer" && standalone.footerHtml) {
      htmlMarkup = standalone.footerHtml;
    } else if (section.role === "content") {
      if (standalone.contentSections.length > 0) {
        htmlMarkup = standalone.contentSections[contentIdx];
        contentIdx += 1;
      } else if (contentIdx === 0 && standalone.fallbackBodyHtml) {
        htmlMarkup = standalone.fallbackBodyHtml;
        contentIdx += 1;
      } else if (/^act as\b/i.test(summary.trim())) {
        // Never leak raw LLM prompt instructions into client-only SPA fallback sections.
        summary = manifest.description;
      }
    }
    return {
      ...section,
      summary,
      ...(htmlMarkup ? { htmlMarkup } : {}),
    };
  });

  const compiledCss = standalone.extractedCss
    ? normalizeShopifyCss(standalone.extractedCss, manifest.slug, webflow.variables.fonts)
    : undefined;

  return {
    ...manifest,
    ...(standalone.wrapperClasses ? { wrapperClasses: standalone.wrapperClasses } : {}),
    ...(compiledCss ? { compiledCss } : {}),
    sections: hydratedSections,
  };
}
