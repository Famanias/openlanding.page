import { NextResponse } from "next/server";
import { extractDownloadRequestAttribution } from "../../../../../lib/analytics/utm-attribution";
import { buildDownloadGateResponse } from "../../../../../lib/auth/guard";
import { getRequestSession, PRIVATE_AUTH_HEADERS } from "../../../../../lib/auth/session";
import { persistDownloadAndSyncSafe } from "../../../../../lib/db/users-downloads";
import { buildElementorTemplateJson } from "../../../../../lib/wordpress/elementor";
import { loadWordPressManifest } from "../../../../../lib/wordpress/loader";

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

  const elementorJson = buildElementorTemplateJson(wpManifest);
  const download = new URL(request.url).searchParams.get("download") === "1";

  const headers: Record<string, string> = {
    ...PRIVATE_AUTH_HEADERS,
    "content-type": "application/json; charset=utf-8",
  };
  if (download) {
    headers["content-disposition"] = `attachment; filename="${wpManifest.slug}-elementor.json"`;
    await persistDownloadAndSyncSafe({
      user,
      templateSlug: wpManifest.slug,
      kind: "elementor",
      attribution: extractDownloadRequestAttribution(request),
    });
  }

  return new NextResponse(JSON.stringify(elementorJson, null, 2), {
    status: 200,
    headers,
  });
}
