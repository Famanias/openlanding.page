import { NextResponse } from "next/server";
import { buildElementorTemplateJson } from "../../../../../lib/wordpress/elementor";
import {
  WORDPRESS_RESPONSE_HEADERS,
  loadWordPressManifest,
} from "../../../../../lib/wordpress/loader";

export async function GET(
  request: Request,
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

  const elementorJson = buildElementorTemplateJson(wpManifest);
  const download = new URL(request.url).searchParams.get("download") === "1";

  const headers: Record<string, string> = {
    ...WORDPRESS_RESPONSE_HEADERS,
    "content-type": "application/json; charset=utf-8",
  };
  if (download) {
    headers["content-disposition"] = `attachment; filename="${wpManifest.slug}-elementor.json"`;
  }

  return new NextResponse(JSON.stringify(elementorJson, null, 2), {
    status: 200,
    headers,
  });
}
