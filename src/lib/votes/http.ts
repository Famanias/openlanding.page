import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { FRESH_SECONDS, freshCookie, type FreshKind } from "../../app/(index)/lib/fresh-url";
import { isSecureCookieRequest } from "../auth/session";
import { extractClientIp, isSameOrigin, retryAfterHeader } from "../upstash-runtime";
import { dailyIpHash, voterHash } from "./runtime";
import type { VoteStore } from "./types";

export const privateHeaders = { "Cache-Control": "private, no-store" };
export const publicCountsHeaders = { "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600" };
export function voteError(message: string, status: number, extra: Record<string, string> = {}) {
  return NextResponse.json({ error: message }, { status, headers: { ...privateHeaders, ...extra } });
}
/** Call only after the count has changed: it gives this browser its own copy of the public counts. */
export function markFresh(request: Request, response: NextResponse, kind: FreshKind, slug: string) {
  response.cookies.set(freshCookie(kind), `${slug}.${randomBytes(8).toString("hex")}`, {
    path: "/", maxAge: FRESH_SECONDS, sameSite: "lax", secure: isSecureCookieRequest(request),
  });
}
export function readVisitor(request: NextRequest) {
  const value = request.cookies.get("olp_vid")?.value;
  return value && /^[a-f0-9]{32}$/.test(value) ? value : undefined;
}

async function readDirection(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.byteLength;
      if (size > 256) { await reader.cancel(); return null; }
      chunks.push(part.value);
    }
    const body: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!body || typeof body !== "object" || !("dir" in body)) return null;
    return body.dir === "up" || body.dir === "down" ? body.dir : null;
  } catch { return null; }
  finally { reader.releaseLock(); }
}

export async function handleVote(request: NextRequest, slug: string, slugs: string[], store: VoteStore, secret: string) {
  if (!slugs.includes(slug)) return voteError("Template not found.", 404);
  if (!isSameOrigin(request)) return voteError("Vote from the gallery page.", 403);
  const dir = await readDirection(request);
  if (!dir) return voteError("Choose a like or dislike.", 400);

  const ip = extractClientIp(request);
  if (!ip) return voteError("Voting is temporarily unavailable.", 503);
  const ipHash = dailyIpHash(secret, ip);
  const minute = await store.limit(ipHash, "minute");
  if (!minute.success) return voteError("Too many votes. Please try again later.", 429, retryAfterHeader(minute.reset));

  const revoking = request.method === "DELETE";
  const visitor = readVisitor(request);
  if (revoking && !visitor) return voteError("Your browser could not identify this vote. Refresh the gallery and try again.", 401);
  const vid = visitor ?? randomBytes(16).toString("hex");
  const voter = voterHash(secret, vid);
  if (!revoking && !await store.hasVoted(slug, voter)) {
    const daily = await store.limit(`${ipHash}:${slug}`, "daily");
    if (!daily.success) return voteError("This network has reached its daily limit for this template. Try again tomorrow.", 429,
      retryAfterHeader(daily.reset));
  }
  const result = revoking ? await store.revoke(slug, voter, dir) : await store.vote(slug, voter, dir);
  const response = NextResponse.json(result, { headers: privateHeaders });
  response.cookies.set("olp_vid", vid, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 60 * 60 * 24 * 730, path: "/" });
  markFresh(request, response, "votes", slug);
  return response;
}
