import { connection } from "next/server";
import { getLastDownloadedBySlug } from "../../../../lib/db/users-downloads";
import { logPersistenceWarning } from "../../../../lib/db/neon";
import { PUBLIC_TEMPLATES } from "../../../../lib/seo";
import { voteError } from "../../../../lib/votes/http";

const PUBLIC_SLUGS = new Set(PUBLIC_TEMPLATES.map((item) => item.slug));

export async function GET() {
  await connection();
  try {
    const recent = await getLastDownloadedBySlug(PUBLIC_SLUGS);
    return Response.json(recent, {
      headers: {
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    logPersistenceWarning("recent-downloads", err);
    return voteError("Recent download times are temporarily unavailable.", 503);
  }
}
