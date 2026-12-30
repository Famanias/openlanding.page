import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { DOWNLOAD_DB_TIMEOUT_MS, getSql, logPersistenceWarning, withTimeout, type SqlClient } from "../../../lib/db/neon";
import {
  createMemoryRateLimiter,
  createUpstashRateLimiter,
  extractClientIp,
  getSharedRedisRuntime,
  isSameOrigin,
  retryAfterHeader,
  type RateLimiterFn,
} from "../../../lib/upstash-runtime";
import { privateHeaders, voteError } from "../../../lib/votes/http";
import { dailyIpHash } from "../../../lib/votes/runtime";

const MAX_BODY_BYTES = 64 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FALLBACK_EMAIL = "famianas.dev@gmail.com";

function toDeterministicUuid(seed: string): string {
  const bytes = Buffer.from(createHash("sha256").update(seed, "utf8").digest().subarray(0, 16));
  bytes[6] = (bytes[6] & 0x0f) | 0x50;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = bytes.toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

function resolveSubmissionId(
  request: NextRequest,
  fields: Record<string, string>,
  ipHash: string,
  payload: TemplateRequestPayload,
): string {
  const explicit = (fields.submission_id ?? request.headers.get("idempotency-key") ?? "").trim();
  if (explicit) {
    if (UUID_RE.test(explicit)) return explicit.toLowerCase();
    // Fallback for non-JS/direct callers without an explicit key: daily ipHash bounds dedup
  // to the same UTC day so retries deduplicate without permanently suppressing future identical requests.
  return toDeterministicUuid(`key:${ipHash}:${explicit.slice(0, 128)}`);
  }
  // Fallback for non-JS/direct callers without an explicit key: daily ipHash bounds dedup
  // to the same UTC day so retries deduplicate without permanently suppressing future identical requests.
  return toDeterministicUuid(
    [
      "req",
      ipHash,
      payload.projectType,
      payload.email.toLowerCase(),
      payload.idea,
      payload.heardFrom ?? "",
      payload.heardFromDetail ?? "",
    ].join("\0"),
  );
}

export interface TemplateRequestPayload {
  projectType: "free" | "private";
  email: string;
  idea: string;
  heardFrom: string | null;
  heardFromDetail: string | null;
}

export interface RequestsDeps {
  limit?: RateLimiterFn;
  secret?: string;
  sql?: SqlClient | null;
  fetchImpl?: typeof fetch;
  env?: Readonly<Record<string, string | undefined>>;
}

let cachedLimiter: { limit: RateLimiterFn; secret: string } | undefined;
let tableEnsured = false;
const MAX_DELIVERED_EMAIL_IDS = 2000;
const deliveredEmailIds = new Set<string>();

function rememberDeliveredEmail(submissionId: string): void {
  if (deliveredEmailIds.size >= MAX_DELIVERED_EMAIL_IDS) {
    const oldest = deliveredEmailIds.values().next().value;
    if (oldest !== undefined) deliveredEmailIds.delete(oldest);
  }
  deliveredEmailIds.add(submissionId);
}

function getRequestLimiter(): { limit: RateLimiterFn; secret: string } {
  if (cachedLimiter) return cachedLimiter;
  const { redis, secret } = getSharedRedisRuntime("Template requests");
  const limit = redis
    ? createUpstashRateLimiter(redis, {
        prefix: "olp:requests",
        minuteLimit: 3,
        dailyLimit: 15,
        unavailableMessage: "Requests are temporarily unavailable.",
      })
    : createMemoryRateLimiter({ minuteLimit: 3, dailyLimit: 15 });
  cachedLimiter = { limit, secret };
  return cachedLimiter;
}

async function readRequestFields(
  request: Request,
): Promise<{ ok: true; fields: Record<string, string>; isJson: boolean } | { ok: false; status: 400 | 413; message: string }> {
  const mediaType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() ?? "";
  const reader = request.body?.getReader();
  if (!reader) return { ok: false, status: 400, message: "Request body is required." };

  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return { ok: false, status: 413, message: "Request is too large." };
      }
      chunks.push(part.value);
    }
  } finally {
    reader.releaseLock();
  }

  const raw = Buffer.concat(chunks).toString("utf8");
  if (mediaType === "application/json") {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { ok: false, status: 400, message: "Invalid JSON payload." };
      }
      const fields: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
        if (typeof v === "string") fields[k] = v;
      }
      return { ok: true, fields, isJson: true };
    } catch {
      return { ok: false, status: 400, message: "Invalid JSON payload." };
    }
  }

  if (mediaType === "application/x-www-form-urlencoded") {
    const params = new URLSearchParams(raw);
    const fields: Record<string, string> = {};
    for (const [k, v] of params.entries()) fields[k] = v;
    return { ok: true, fields, isJson: false };
  }

  return { ok: false, status: 400, message: "Unsupported Content-Type." };
}

function validateFields(
  fields: Record<string, string>,
): { ok: true; payload: TemplateRequestPayload; spam: boolean } | { ok: false; message: string } {
  if ((fields.website ?? "").trim().length > 0) {
    return {
      ok: true,
      spam: true,
      payload: { projectType: "free", email: "", idea: "", heardFrom: null, heardFromDetail: null },
    };
  }

  const email = (fields.email ?? "").trim();
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  const idea = (fields.idea ?? "").trim();
  if (!idea) return { ok: false, message: "Please tell us about your website." };
  if (idea.length > 3000) return { ok: false, message: "Description must be 3,000 characters or fewer." };

  const rawType = (fields.project_type ?? "").trim();
  const projectType: "free" | "private" =
    rawType === "Paid private commission" || rawType === "private" ? "private" : "free";

  const heardFrom = (fields.heard_from ?? "").trim().slice(0, 64) || null;
  const heardFromDetail = (fields.heard_from_detail ?? "").trim().slice(0, 200) || null;

  return { ok: true, spam: false, payload: { projectType, email, idea, heardFrom, heardFromDetail } };
}

async function persistRequest(
  sql: SqlClient,
  payload: TemplateRequestPayload,
  submissionId: string,
): Promise<void> {
  // shortcut: auto-create table once per isolate until 002_template_requests.sql is applied in Neon; remove DDL once migrated.
  if (!tableEnsured) {
    await sql`
      CREATE TABLE IF NOT EXISTS template_requests (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        project_type TEXT NOT NULL CHECK (project_type IN ('free', 'private')),
        email TEXT NOT NULL,
        idea TEXT NOT NULL,
        heard_from TEXT,
        heard_from_detail TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    tableEnsured = true;
  }

  await sql`
    INSERT INTO template_requests (id, project_type, email, idea, heard_from, heard_from_detail)
    VALUES (
      ${submissionId}::uuid,
      ${payload.projectType},
      ${payload.email},
      ${payload.idea},
      ${payload.heardFrom}::text,
      ${payload.heardFromDetail}::text
    )
    ON CONFLICT (id) DO NOTHING
  `;
}

async function sendResendEmail(
  payload: TemplateRequestPayload,
  submissionId: string,
  env: Readonly<Record<string, string | undefined>>,
  fetchImpl: typeof fetch,
): Promise<boolean> {
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;
  if (deliveredEmailIds.has(submissionId)) return true;
  const to = env.REQUEST_NOTIFY_EMAIL?.trim() || FALLBACK_EMAIL;
  const from = env.REQUEST_FROM_EMAIL?.trim() || "OpenLandingPage <onboarding@resend.dev>";
  const label = payload.projectType === "private" ? "Paid private commission" : "Free gallery template";
  const lines = [
    `Project type: ${label}`,
    `Email: ${payload.email}`,
    ...(payload.heardFrom ? [`Heard from: ${payload.heardFrom}`] : []),
    ...(payload.heardFromDetail ? [`Prompt / detail: ${payload.heardFromDetail}`] : []),
    "",
    payload.idea,
  ];
  const res = await fetchImpl("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": submissionId,
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.email,
      subject: `[OpenLandingPage] ${label} from ${payload.email}`,
      text: lines.join("\n"),
    }),
    signal: AbortSignal.timeout(5_000),
  });
  if (res.ok) {
    rememberDeliveredEmail(submissionId);
  }
  return res.ok;
}

export async function handleTemplateRequest(
  request: NextRequest,
  deps?: RequestsDeps,
): Promise<NextResponse> {
  if (!isSameOrigin(request)) {
    return voteError("Requests must originate from openlanding.page.", 403);
  }

  const read = await readRequestFields(request);
  if (!read.ok) {
    return voteError(read.message, read.status);
  }

  const validated = validateFields(read.fields);
  if (!validated.ok) {
    return voteError(validated.message, 400);
  }

  const successResponse = () =>
    read.isJson
      ? NextResponse.json({ ok: true }, { status: 200, headers: privateHeaders })
      : NextResponse.redirect(new URL("/request-sent", request.url), {
          status: 303,
          headers: privateHeaders,
        });

  if (validated.spam) {
    return successResponse();
  }

  const ip = extractClientIp(request);
  if (!ip) {
    return voteError(`Requests are temporarily unavailable. Please email ${FALLBACK_EMAIL} directly.`, 503);
  }

  const limiter = deps?.limit && deps?.secret
    ? { limit: deps.limit, secret: deps.secret }
    : getRequestLimiter();
  const ipHash = dailyIpHash(limiter.secret, ip);
  const minute = await limiter.limit(ipHash, "minute");
  if (!minute.success) {
    return voteError("Too many requests. Please wait a minute and try again.", 429, retryAfterHeader(minute.reset));
  }
  const daily = await limiter.limit(ipHash, "daily");
  if (!daily.success) {
    return voteError(`Daily request limit reached. Email ${FALLBACK_EMAIL} directly.`, 429, retryAfterHeader(daily.reset));
  }

  const env = deps?.env ?? process.env;
  const sql = deps?.sql === undefined ? getSql() : deps.sql;
  const fetchImpl = deps?.fetchImpl ?? fetch;
  const submissionId = resolveSubmissionId(request, read.fields, ipHash, validated.payload);

  let persisted = false;
  if (sql) {
    try {
      await withTimeout(
        persistRequest(sql, validated.payload, submissionId),
        DOWNLOAD_DB_TIMEOUT_MS,
        "template-request-insert",
      );
      persisted = true;
    } catch (err) {
      logPersistenceWarning("template-request", err);
    }
  }

  let emailed = false;
  try {
    emailed = await sendResendEmail(validated.payload, submissionId, env, fetchImpl);
  } catch (err) {
    logPersistenceWarning("template-request-email", err);
  }

  if (!persisted && !emailed && env.NODE_ENV === "production") {
    return voteError(
      `Could not deliver your request right now. Please email ${FALLBACK_EMAIL} directly.`,
      503,
    );
  }

  return successResponse();
}

export function resetRequestsStateForTest(): void {
  cachedLimiter = undefined;
  tableEnsured = false;
  deliveredEmailIds.clear();
}

export async function POST(request: NextRequest) {
  try {
    return await handleTemplateRequest(request);
  } catch {
    return voteError(
      `Requests are temporarily unavailable. Please email ${FALLBACK_EMAIL} directly.`,
      503,
    );
  }
}
