import { NextResponse } from "next/server";
import { buildShopifyBundleZip } from "../../../../../lib/shopify/bundle-zip";
import { loadShopifyManifest, SHOPIFY_RESPONSE_HEADERS } from "../../../../../lib/shopify/loader";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const manifest = loadShopifyManifest(slug);
  if (!manifest) {
    return NextResponse.json(
      { error: "Unknown template slug" },
      { status: 404, headers: { "x-content-type-options": "nosniff" } }
    );
  }

  const zipBytes = await buildShopifyBundleZip(manifest);
  return new Response(new Uint8Array(zipBytes), {
    status: 200,
    headers: {
      ...SHOPIFY_RESPONSE_HEADERS,
      "content-type": "application/zip",
      "content-disposition": `attachment; filename="${manifest.bundleFolder}.zip"`,
    },
  });
}
