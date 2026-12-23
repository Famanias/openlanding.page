import { NextRequest, NextResponse } from "next/server";
import type { Redis } from "@upstash/redis";
import {
  createMemoryRateLimiter,
  createUpstashRateLimiter,
  extractClientIp,
  getSharedRedisRuntime,
  isSameOrigin,
  retryAfterHeader,
  type RateLimiterFn,
} from "./upstash-runtime";
import { dailyIpHash } from "./votes/runtime";
import { markFresh, privateHeaders, voteError } from "./votes/http";

export const DOWNLOADS_KEY = "downloads:counts";

export interface DownloadStore {
  counts(slugs: string[]): Promise<Record<string, number>>;
  increment(slug: string): Promise<number>;
  limit(key: string, kind: "minute" | "daily"): Promise<{ success: boolean; reset: number }>;
}

export class UpstashDownloadStore implements DownloadStore {
  private limiter: RateLimiterFn;

  constructor(private redis: Redis) {
    this.limiter = createUpstashRateLimiter(redis, {
      prefix: "olp:dl:limit",
      minuteLimit: 30,
      dailyLimit: 3,
      unavailableMessage: "Download limiter unavailable",
    });
  }

  async counts(slugs: string[]) {
    const raw = await this.redis.hgetall<Record<string, string | number>>(DOWNLOADS_KEY);
    return Object.fromEntries(slugs.map((slug) => [slug, Number(raw?.[slug] ?? 0)]));
  }

  async increment(slug: string) {
    return this.redis.hincrby(DOWNLOADS_KEY, slug, 1);
  }

  async limit(key: string, kind: "minute" | "daily") {
    return this.limiter(key, kind);
  }
}

export class MemoryDownloadStore implements DownloadStore {
  private totals: Map<string, number>;
  private limiter = createMemoryRateLimiter({ minuteLimit: 30, dailyLimit: 3 });

  constructor(seed?: Record<string, number>) {
    this.totals = new Map(Object.entries(seed ?? {}));
  }

  async counts(slugs: string[]) {
    return Object.fromEntries(slugs.map((slug) => [slug, this.totals.get(slug) ?? 0]));
  }

  async increment(slug: string) {
    const next = (this.totals.get(slug) ?? 0) + 1;
    this.totals.set(slug, next);
    return next;
  }

  async limit(key: string, kind: "minute" | "daily") {
    return this.limiter(key, kind);
  }
}

// shortcut: static dev seed when Redis env vars are absent; remove or set UPSTASH_REDIS_REST_* to use live counts.
const DEV_DOWNLOAD_SEED: Record<string, number> = {
  cullet: 2, solway: 1, corbel: 1, talus: 1, asagiri: 1, thelastlight: 1, serraform: 1,
  rooted: 1, echolog: 1, velora: 1, vyra: 1, strata: 1, nicopark: 1, mercer: 1,
  xibalba: 1, perigee: 1, serein: 1, truecut: 1, satsuma: 1,
};

let runtime: { store: DownloadStore; secret: string } | undefined;

export function getDownloadRuntime() {
  if (runtime) return runtime;
  const { redis, secret } = getSharedRedisRuntime("Download tracking");
  const seed = process.env.NODE_ENV === "development" ? DEV_DOWNLOAD_SEED : undefined;
  runtime = { store: redis ? new UpstashDownloadStore(redis) : new MemoryDownloadStore(seed), secret };
  return runtime;
}

export function isLocalDownloadRequest(request: NextRequest): boolean {
  if (process.env.NODE_ENV === "development") return true;
  if (process.env.VERCEL) return false;
  try {
    return /^(localhost|127\.0\.0\.1|\[::1\])$/.test(new URL(request.url).hostname);
  } catch {
    return false;
  }
}

export async function handleDownloadTrack(
  request: NextRequest,
  slug: string,
  validSlugs: ReadonlySet<string>,
  store: DownloadStore,
  secret: string,
) {
  if (!validSlugs.has(slug)) return voteError("Template download not found.", 404);
  if (!isSameOrigin(request)) return voteError("Download from openlanding.page.", 403);

  // Skip counting on localhost/dev so local testing never alters download totals.
  if (isLocalDownloadRequest(request)) {
    const counts = await store.counts([slug]);
    return NextResponse.json({ slug, count: counts[slug] ?? 0, tracked: false }, { headers: privateHeaders });
  }

  const ip = extractClientIp(request);
  if (!ip) return voteError("Download tracking is temporarily unavailable.", 503);

  const ipHash = dailyIpHash(secret, ip);
  const minute = await store.limit(ipHash, "minute");
  if (!minute.success) {
    return voteError("Too many requests. Please try again later.", 429, retryAfterHeader(minute.reset));
  }
  const daily = await store.limit(`${ipHash}:${slug}`, "daily");
  if (!daily.success) {
    return voteError("Daily download tracking limit reached for this template.", 429, retryAfterHeader(daily.reset));
  }

  const count = await store.increment(slug);
  const response = NextResponse.json({ slug, count }, { headers: privateHeaders });
  markFresh(request, response, "downloads", slug);
  return response;
}
