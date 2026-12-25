import { randomBytes } from "node:crypto";
import { isIP } from "node:net";
import type { NextRequest } from "next/server";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

export type RateLimitKind = "minute" | "daily";
export type RateLimiterFn = (key: string, kind: RateLimitKind) => Promise<{ success: boolean; reset: number }>;

let sharedRuntime: { redis: Redis | null; secret: string } | undefined;

export function getSharedRedisRuntime(featureName: string): { redis: Redis | null; secret: string } {
  if (sharedRuntime) return sharedRuntime;
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  const secret = process.env.VOTES_HMAC_SECRET;
  const localMemory = process.env.VOTES_ALLOW_MEMORY === "1" && !process.env.VERCEL;
  if (url || token || process.env.VERCEL || (process.env.NODE_ENV === "production" && !localMemory)) {
    if (!url || !token || !secret || Buffer.byteLength(secret) < 32 || !url.startsWith("https://")) {
      throw new Error(`${featureName} requires Redis and a VOTES_HMAC_SECRET of at least 32 bytes`);
    }
    sharedRuntime = { redis: new Redis({ url, token }), secret };
  } else {
    sharedRuntime = { redis: null, secret: secret || randomBytes(32).toString("hex") };
  }
  return sharedRuntime;
}

export function createUpstashRateLimiter(
  redis: Redis,
  config: { prefix: string; minuteLimit: number; dailyLimit: number; unavailableMessage: string },
): RateLimiterFn {
  const options = { redis, analytics: false, ephemeralCache: false as const, timeout: 0 };
  const limiters = {
    minute: new Ratelimit({ ...options, prefix: `${config.prefix}:minute`, limiter: Ratelimit.slidingWindow(config.minuteLimit, "1 m") }),
    daily: new Ratelimit({ ...options, prefix: `${config.prefix}:daily`, limiter: Ratelimit.fixedWindow(config.dailyLimit, "1 d") }),
  };
  return async (key, kind) => {
    const result = await limiters[kind].limit(key);
    await result.pending;
    if (result.reason === "timeout") throw new Error(config.unavailableMessage);
    return { success: result.success, reset: result.reset };
  };
}

export function createMemoryRateLimiter(config: { minuteLimit: number; dailyLimit: number }): RateLimiterFn {
  const limits = new Map<string, { count: number; reset: number }>();
  return async (key, kind) => {
    const now = Date.now();
    // Expired buckets are removed so the development fake stays bounded.
    for (const [id, value] of limits) if (value.reset <= now) limits.delete(id);
    const id = `${kind}:${key}`;
    const value = limits.get(id) ?? { count: 0, reset: now + (kind === "minute" ? 60_000 : 86_400_000) };
    value.count++;
    limits.set(id, value);
    return { success: value.count <= (kind === "minute" ? config.minuteLimit : config.dailyLimit), reset: value.reset };
  };
}

export function isSameOrigin(request: NextRequest): boolean {
  return request.headers.get("origin") === new URL(request.url).origin;
}

export function extractClientIp(request: NextRequest): string | null {
  // Each platform overwrites its own header. Never accept the other one, or any forwarded IP elsewhere: visitors can fake it.
  const ip = process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()
    : process.env.DEPLOY_PLATFORM === "cloudflare" ? request.headers.get("cf-connecting-ip")?.trim()
    : "127.0.0.1";
  return ip && isIP(ip) ? ip : null;
}

export function retryAfterHeader(reset: number): { "Retry-After": string } {
  return { "Retry-After": String(Math.max(1, Math.ceil((reset - Date.now()) / 1000))) };
}
