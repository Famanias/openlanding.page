import type { Redis } from "@upstash/redis";
import {
  createMemoryRateLimiter,
  createUpstashRateLimiter,
  getSharedRedisRuntime,
  type RateLimiterFn,
  type RateLimitKind,
} from "../upstash-runtime";
import type { AiConversionEvent, AiSourceId } from "./ai-attribution";

export interface AnalyticsEventRecord {
  event: AiConversionEvent;
  ai_source?: AiSourceId;
  slug?: string;
  project_type?: "free" | "private";
}

export interface AnalyticsStore {
  record(entry: AnalyticsEventRecord, now?: Date): Promise<void>;
  limit(key: string, kind: RateLimitKind): Promise<{ success: boolean; reset: number }>;
}

export function analyticsMonthKey(now: Date = new Date()): string {
  return now.toISOString().slice(0, 7);
}

export function analyticsEventField(entry: AnalyticsEventRecord): string {
  const source = entry.ai_source ?? "direct";
  return entry.project_type
    ? `${entry.event}:${entry.project_type}:${source}`
    : `${entry.event}:${source}`;
}

export class UpstashAnalyticsStore implements AnalyticsStore {
  private limiter: RateLimiterFn;

  constructor(private redis: Redis) {
    this.limiter = createUpstashRateLimiter(redis, {
      prefix: "olp:aeo:limit",
      minuteLimit: 60,
      dailyLimit: 300,
      unavailableMessage: "Analytics limiter unavailable",
    });
  }

  async record(entry: AnalyticsEventRecord, now: Date = new Date()): Promise<void> {
    const month = analyticsMonthKey(now);
    const ops: Promise<unknown>[] = [
      this.redis.hincrby(`olp:aeo:events:${month}`, analyticsEventField(entry), 1),
    ];
    if (entry.slug) {
      ops.push(this.redis.hincrby(`olp:aeo:slugs:${month}`, `${entry.slug}:${entry.event}`, 1));
    }
    await Promise.all(ops);
  }

  async limit(key: string, kind: RateLimitKind) {
    return this.limiter(key, kind);
  }
}

export class MemoryAnalyticsStore implements AnalyticsStore {
  private events = new Map<string, number>();
  private slugs = new Map<string, number>();
  private limiter: RateLimiterFn;

  constructor(limits: { minuteLimit: number; dailyLimit: number } = { minuteLimit: 60, dailyLimit: 300 }) {
    this.limiter = createMemoryRateLimiter(limits);
  }

  async record(entry: AnalyticsEventRecord, now: Date = new Date()): Promise<void> {
    const month = analyticsMonthKey(now);
    const eventKey = `${month}|${analyticsEventField(entry)}`;
    this.events.set(eventKey, (this.events.get(eventKey) ?? 0) + 1);
    if (entry.slug) {
      const slugKey = `${month}|${entry.slug}:${entry.event}`;
      this.slugs.set(slugKey, (this.slugs.get(slugKey) ?? 0) + 1);
    }
  }

  async limit(key: string, kind: RateLimitKind) {
    return this.limiter(key, kind);
  }

  getEventCount(field: string, month: string = analyticsMonthKey()): number {
    return this.events.get(`${month}|${field}`) ?? 0;
  }

  getSlugCount(field: string, month: string = analyticsMonthKey()): number {
    return this.slugs.get(`${month}|${field}`) ?? 0;
  }
}

let runtime: { store: AnalyticsStore; secret: string } | undefined;

export function getAnalyticsRuntime(): { store: AnalyticsStore; secret: string } {
  if (runtime) return runtime;
  const { redis, secret } = getSharedRedisRuntime("Analytics tracking");
  runtime = {
    store: redis ? new UpstashAnalyticsStore(redis) : new MemoryAnalyticsStore(),
    secret,
  };
  return runtime;
}
