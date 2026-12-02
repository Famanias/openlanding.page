import { NextResponse } from "next/server";
import {
  WORDPRESS_RESPONSE_HEADERS,
  loadGalleryScreenshotBytes,
  loadWordPressManifest,
} from "../../../../../lib/wordpress/loader";
import { buildWordPressThemeZip } from "../../../../../lib/wordpress/theme-zip";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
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

  return new NextResponse(Buffer.from(zipBytes), {
    status: 200,
    headers: {
      ...WORDPRESS_RESPONSE_HEADERS,
      "content-type": "application/zip",
      "content-disposition": `attachment; filename="openlanding-${wpManifest.slug}-wp-theme.zip"`,
    },
  });
}
