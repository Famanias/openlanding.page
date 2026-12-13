import { NextResponse } from "next/server";
import { loadShopifyManifest, SHOPIFY_RESPONSE_HEADERS } from "../../../../../lib/shopify/loader";
import { buildShopifyPromptMarkdown } from "../../../../../lib/shopify/manifest";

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

  const markdown = buildShopifyPromptMarkdown(manifest);
  return new Response(markdown, {
    status: 200,
    headers: {
      ...SHOPIFY_RESPONSE_HEADERS,
      "content-type": "text/markdown; charset=utf-8",
    },
  });
}
