import { TEMPLATES } from "../src/app/(index)/data/templates";
import { extractDownloadRequestAttribution } from "../src/lib/analytics/utm-attribution";
import { buildDownloadGateResponse } from "../src/lib/auth/guard";
import { getRequestSession, PRIVATE_AUTH_HEADERS } from "../src/lib/auth/session";
import { persistDownloadAndSyncSafe } from "../src/lib/db/users-downloads";

export interface Assets { fetch(input: Request | URL): Promise<Response> }
export type GatedKind = "shopify" | "wp-theme" | "elementor";

const SLUGS = new Set<string>(TEMPLATES.map(template => template.slug));
const KINDS: Record<GatedKind, { file: (slug: string) => string; type: string; filename: (slug: string) => string }> = {
  shopify: { file: slug => `shopify/${slug}.zip`, type: "application/zip", filename: slug => `openlanding-${slug}-shopify.zip` },
  "wp-theme": { file: slug => `wordpress/${slug}.zip`, type: "application/zip", filename: slug => `openlanding-${slug}-wp-theme.zip` },
  elementor: { file: slug => `elementor/${slug}.json`, type: "application/json; charset=utf-8", filename: slug => `${slug}-elementor.json` },
};

/** Hands out a file built by export-gated.ts, with the checks and headers of the matching Next.js route. */
export async function serveGated(
  request: Request, kind: GatedKind, rawSlug: string, assets: Assets, folder: string,
): Promise<Response> {
  const user = await getRequestSession(request);
  if (!user) return buildDownloadGateResponse(request);

  const slug = rawSlug.trim().toLowerCase();
  if (!SLUGS.has(slug)) {
    return Response.json({ error: "Unknown template slug" }, { status: 404, headers: { "x-content-type-options": "nosniff" } });
  }
  const { file, type, filename } = KINDS[kind];
  const asset = await assets.fetch(new URL(`/_gated/${folder}/${file(slug)}`, request.url));
  if (!asset.ok) throw new Error(`Prebuilt file is missing: ${file(slug)}`);

  const headers: Record<string, string> = { ...PRIVATE_AUTH_HEADERS, "content-type": type };
  // Elementor JSON is shown in the page unless a download is asked for.
  if (kind !== "elementor" || new URL(request.url).searchParams.get("download") === "1") {
    headers["content-disposition"] = `attachment; filename="${filename(slug)}"`;
    await persistDownloadAndSyncSafe({
      user, templateSlug: slug, kind, attribution: extractDownloadRequestAttribution(request),
    });
  }
  return new Response(asset.body, { status: 200, headers });
}
