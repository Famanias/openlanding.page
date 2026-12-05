import type { NextRequest } from "next/server";
import { getAnalyticsRuntime } from "../../../../lib/analytics/store";
import { voteError } from "../../../../lib/votes/http";
import { handleAnalyticsEvent } from "./handler";

export async function POST(request: NextRequest) {
  try {
    const { store, secret } = getAnalyticsRuntime();
    return await handleAnalyticsEvent(request, store, secret);
  } catch {
    return voteError("Analytics tracking is temporarily unavailable.", 503);
  }
}
