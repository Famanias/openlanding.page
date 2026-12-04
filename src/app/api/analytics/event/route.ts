import { NextRequest, NextResponse } from "next/server";
import {
  isAiConversionEvent,
  isAiSourceId,
} from "../../../../lib/analytics/ai-attribution";
import {
  getAnalyticsRuntime,
  type AnalyticsEventRecord,
  type AnalyticsStore,
} from "../../../../lib/analytics/store";
import { PUBLIC_TEMPLATES } from "../../../../lib/seo";
import { extractClientIp, isSameOrigin, retryAfterHeader } from "../../../../lib/upstash-runtime";
import { privateHeaders, voteError } from "../../../../lib/votes/http";
import { dailyIpHash } from "../../../../lib/votes/runtime";

const MAX_BODY_BYTES = 1024;
const VALID_SLUGS = new Set<string>(PUBLIC_TEMPLATES.map((template) => template.slug));

type ReadResult =
  | { ok: true; body: Record<string, unknown> }
  | { ok: false; status: 400 | 413; message: string };

async function readJsonBody(request: Request): Promise<ReadResult> {
  const mediaType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (mediaType !== "application/json") {
    return { ok: false, status: 400, message: "Content-Type must be application/json." };
  }

  const reader = request.body?.getReader();
  if (!reader) {
    return { ok: false, status: 400, message: "Request body is required." };
  }

  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return { ok: false, status: 413, message: "Payload too large." };
      }
      chunks.push(part.value);
    }
    const parsed: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, status: 400, message: "Invalid analytics payload." };
    }
    return { ok: true, body: parsed as Record<string, unknown> };
  } catch {
    return { ok: false, status: 400, message: "Invalid JSON body." };
  } finally {
    reader.releaseLock();
  }
}

function validateEventRecord(body: Record<string, unknown>): AnalyticsEventRecord | null {
  if (!isAiConversionEvent(body.event)) return null;

  const record: AnalyticsEventRecord = { event: body.event };

  if (body.ai_source !== undefined) {
    if (!isAiSourceId(body.ai_source)) return null;
    record.ai_source = body.ai_source;
  }

  if (body.slug !== undefined) {
    if (typeof body.slug !== "string" || !VALID_SLUGS.has(body.slug)) return null;
    record.slug = body.slug;
  }

  if (body.project_type !== undefined) {
    if (body.project_type !== "free" && body.project_type !== "private") return null;
    record.project_type = body.project_type;
  }

  return record;
}

export async function handleAnalyticsEvent(
  request: NextRequest,
  store: AnalyticsStore,
  secret: string,
): Promise<NextResponse> {
  if (!isSameOrigin(request)) {
    return voteError("Analytics events must originate from openlanding.page.", 403);
  }

  const read = await readJsonBody(request);
  if (!read.ok) {
    return voteError(read.message, read.status);
  }

  const entry = validateEventRecord(read.body);
  if (!entry) {
    return voteError("Invalid analytics event payload.", 400);
  }

  const ip = extractClientIp(request);
  if (!ip) {
    return voteError("Analytics tracking is temporarily unavailable.", 503);
  }

  const ipHash = dailyIpHash(secret, ip);
  const minute = await store.limit(ipHash, "minute");
  if (!minute.success) {
    return voteError("Too many requests.", 429, retryAfterHeader(minute.reset));
  }
  const daily = await store.limit(ipHash, "daily");
  if (!daily.success) {
    return voteError("Daily analytics limit reached.", 429, retryAfterHeader(daily.reset));
  }

  await store.record(entry);
  return NextResponse.json({ ok: true }, { status: 200, headers: privateHeaders });
}

export async function POST(request: NextRequest) {
  try {
    const { store, secret } = getAnalyticsRuntime();
    return await handleAnalyticsEvent(request, store, secret);
  } catch {
    return voteError("Analytics tracking is temporarily unavailable.", 503);
  }
}
