import { NextResponse } from "next/server";
import { extractDownloadRequestAttribution } from "../../../../../lib/analytics/utm-attribution";
import { buildDownloadGateResponse } from "../../../../../lib/auth/guard";
import { getRequestSession, PRIVATE_AUTH_HEADERS } from "../../../../../lib/auth/session";
import { persistDownloadAndSyncSafe } from "../../../../../lib/db/users-downloads";
import { buildShopifyBundleZip } from "../../../../../lib/shopify/bundle-zip";
import { loadShopifyManifest } from "../../../../../lib/shopify/loader";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const user = await getRequestSession(request);
  if (!user) {
    return buildDownloadGateResponse(request);
  }

  const { slug } = await context.params;
  const manifest = loadShopifyManifest(slug);
  if (!manifest) {
    return NextResponse.json(
      { error: "Unknown template slug" },
      { status: 404, headers: { "x-content-type-options": "nosniff" } }
    );
  }

  const zipBytes = await buildShopifyBundleZip(manifest);
  await persistDownloadAndSyncSafe({
    user,
    templateSlug: manifest.slug,
    kind: "shopify",
    attribution: extractDownloadRequestAttribution(request),
  });
  return new Response(new Uint8Array(zipBytes), {
    status: 200,
    headers: {
      ...PRIVATE_AUTH_HEADERS,
      "content-type": "application/zip",
      "content-disposition": `attachment; filename="${manifest.bundleFolder}.zip"`,
    },
  });
}
