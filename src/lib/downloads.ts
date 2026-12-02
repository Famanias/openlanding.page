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
import { privateHeaders, voteError } from "./votes/http";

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
  private totals = new Map<string, number>();
  private limiter = createMemoryRateLimiter({ minuteLimit: 30, dailyLimit: 3 });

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

let runtime: { store: DownloadStore; secret: string } | undefined;

export function getDownloadRuntime() {
  if (runtime) return runtime;
  const { redis, secret } = getSharedRedisRuntime("Download tracking");
  runtime = { store: redis ? new UpstashDownloadStore(redis) : new MemoryDownloadStore(), secret };
  return runtime;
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
  return NextResponse.json({ slug, count }, { headers: privateHeaders });
}
