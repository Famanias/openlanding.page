import { NextResponse } from "next/server";
import { extractDownloadRequestAttribution } from "../../../../../lib/analytics/utm-attribution";
import { buildDownloadGateResponse } from "../../../../../lib/auth/guard";
import { getRequestSession, PRIVATE_AUTH_HEADERS } from "../../../../../lib/auth/session";
import { persistDownloadAndSyncSafe } from "../../../../../lib/db/users-downloads";
import {
  loadGalleryScreenshotBytes,
  loadWordPressManifest,
} from "../../../../../lib/wordpress/loader";
import { buildWordPressThemeZip } from "../../../../../lib/wordpress/theme-zip";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const user = await getRequestSession(request);
  if (!user) {
    return buildDownloadGateResponse(request);
  }

  const { slug } = await context.params;
  const wpManifest = loadWordPressManifest(slug);
  if (!wpManifest) {
    return NextResponse.json(
      { error: "Unknown template slug" },
      { status: 404, headers: { "x-content-type-options": "nosniff" } },
    );
  }

  const screenshotBytes = loadGalleryScreenshotBytes(wpManifest.slug);
  const zipBytes = await buildWordPressThemeZip(wpManifest, { screenshotBytes });

  await persistDownloadAndSyncSafe({
    user,
    templateSlug: wpManifest.slug,
    kind: "wp-theme",
    attribution: extractDownloadRequestAttribution(request),
  });

  return new NextResponse(Buffer.from(zipBytes), {
    status: 200,
    headers: {
      ...PRIVATE_AUTH_HEADERS,
      "content-type": "application/zip",
      "content-disposition": `attachment; filename="openlanding-${wpManifest.slug}-wp-theme.zip"`,
    },
  });
}
