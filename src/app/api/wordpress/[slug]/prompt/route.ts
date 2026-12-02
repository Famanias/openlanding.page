import { NextResponse } from "next/server";
import { buildElementorPromptMarkdown } from "../../../../../lib/wordpress/elementor";
import {
  WORDPRESS_RESPONSE_HEADERS,
  loadWordPressManifest,
} from "../../../../../lib/wordpress/loader";
import { buildWordPressPromptMarkdown } from "../../../../../lib/wordpress/manifest";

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

  const format = new URL(request.url).searchParams.get("format");
  if (format !== null && format !== "block-theme" && format !== "elementor") {
    return NextResponse.json(
      { error: "Invalid format. Expected 'block-theme' or 'elementor'." },
      { status: 400, headers: { "x-content-type-options": "nosniff" } },
    );
  }

  const markdown =
    format === "elementor"
      ? buildElementorPromptMarkdown(wpManifest)
      : buildWordPressPromptMarkdown(wpManifest);

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      ...WORDPRESS_RESPONSE_HEADERS,
      "content-type": "text/markdown; charset=utf-8",
    },
  });
}
