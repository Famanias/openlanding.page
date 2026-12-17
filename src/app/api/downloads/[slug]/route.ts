import { NextResponse, type NextRequest } from "next/server";
import { TEMPLATES } from "../../../(index)/data/templates";
import { isAiSourceId } from "../../../../lib/analytics/ai-attribution";
import { getAnalyticsRuntime } from "../../../../lib/analytics/store";
import { getRequestSession, PRIVATE_AUTH_HEADERS } from "../../../../lib/auth/session";
import { getDownloadRuntime, handleDownloadTrack, isLocalDownloadRequest } from "../../../../lib/downloads";
import { voteError } from "../../../../lib/votes/http";

const downloadableSlugs = new Set<string>(
  TEMPLATES.filter((item) => item.hasDownload).map((item) => item.slug),
);

export async function POST(request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  try {
    const user = await getRequestSession(request);
    if (!user) {
      return NextResponse.json(
        { error: "Sign in with Google or GitHub to download templates.", code: "AUTH_REQUIRED" },
        { status: 401, headers: PRIVATE_AUTH_HEADERS },
      );
    }

    const { slug } = await context.params;
    const { store, secret } = getDownloadRuntime();
    const response = await handleDownloadTrack(request, slug, downloadableSlugs, store, secret);

    if (response.status === 200 && !isLocalDownloadRequest(request)) {
      try {
        const rawSource = request.nextUrl.searchParams.get("ai_source");
        const ai_source = isAiSourceId(rawSource) ? rawSource : undefined;
        await getAnalyticsRuntime().store.record({ event: "html_download", slug, ai_source });
      } catch {
        // Analytics counter failure must never turn a counted download into an error.
      }
    }

    return response;
  } catch {
    return voteError("Download tracking is temporarily unavailable.", 503);
  }
}
