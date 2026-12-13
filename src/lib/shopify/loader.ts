import { loadOrBuildWebflowManifest } from "../webflow/loader";
import { buildShopifyManifest, type ShopifyTemplateManifest } from "./manifest";

export const SHOPIFY_RESPONSE_HEADERS = {
  "cache-control": "public, max-age=3600, s-maxage=86400",
  "x-content-type-options": "nosniff",
} as const;

/**
 * Load or build the Shopify Online Store 2.0 manifest for an allowlisted slug.
 */
export function loadShopifyManifest(slug: string): ShopifyTemplateManifest | null {
  const webflow = loadOrBuildWebflowManifest(slug);
  if (!webflow) return null;
  return buildShopifyManifest(webflow);
}
