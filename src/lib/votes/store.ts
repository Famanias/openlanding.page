import type { Redis } from "@upstash/redis";
import { createMemoryRateLimiter, createUpstashRateLimiter, type RateLimiterFn } from "../upstash-runtime";
import type { CountsBySlug, VoteCounts, VoteDirection, VoteResult, VotesBySlug, VoteStore } from "./types";

export const VOTE_SCRIPT = `
local existing = redis.call('HGET', KEYS[1], ARGV[1])
local accepted = 0
if not existing or existing == 'none' then
  redis.call('HSET', KEYS[1], ARGV[1], ARGV[2])
  redis.call('HINCRBY', KEYS[2], ARGV[2], 1)
  accepted = 1
end
return {tonumber(redis.call('HGET', KEYS[2], 'up') or '0'),
        tonumber(redis.call('HGET', KEYS[2], 'down') or '0'),
        redis.call('HGET', KEYS[1], ARGV[1]), accepted}
`;

export const REVOKE_SCRIPT = `
local existing = redis.call('HGET', KEYS[1], ARGV[1])
local accepted = 0
if existing == ARGV[2] then
  redis.call('HSET', KEYS[1], ARGV[1], 'none')
  local count = tonumber(redis.call('HGET', KEYS[2], existing) or '0')
  if count > 0 then redis.call('HINCRBY', KEYS[2], existing, -1) end
  accepted = 1
end
local current = redis.call('HGET', KEYS[1], ARGV[1])
if not current or current == 'none' then current = '' end
return {tonumber(redis.call('HGET', KEYS[2], 'up') or '0'),
        tonumber(redis.call('HGET', KEYS[2], 'down') or '0'), current, accepted}
`;

const VOTER_INIT_FIELD = "_init";

export class UpstashVoteStore implements VoteStore {
  private limiter: RateLimiterFn;
  constructor(private redis: Redis) {
    this.limiter = createUpstashRateLimiter(redis, {
      prefix: "olp:limit",
      minuteLimit: 20,
      dailyLimit: 5,
      unavailableMessage: "Vote limiter unavailable",
    });
  }
  async counts(slugs: string[]) {
    const pipeline = this.redis.pipeline();
    for (const slug of slugs) pipeline.hgetall(`counts:{${slug}}`);
    const values = await pipeline.exec<(VoteCounts | null)[]>();
    return Object.fromEntries(slugs.map((slug, i) => [slug, { up: Number(values[i]?.up ?? 0), down: Number(values[i]?.down ?? 0) }]));
  }
  async mine(slugs: string[], voter: string): Promise<VotesBySlug> {
    const key = `voter:${voter}`;
    const cached = await this.redis.hgetall<Record<string, string>>(key);
    if (cached?.[VOTER_INIT_FIELD] === "1") {
      return Object.fromEntries(
        slugs.flatMap((slug) => {
          const dir = cached[slug];
          return dir === "up" || dir === "down" ? [[slug, dir]] : [];
        }),
      );
    }
    const pipeline = this.redis.pipeline();
    for (const slug of slugs) pipeline.hget(`votes:{${slug}}`, voter);
    const values = await pipeline.exec<(VoteDirection | null)[]>();
    const found = Object.fromEntries(
      slugs.flatMap((slug, i) => (values[i] === "up" || values[i] === "down" ? [[slug, values[i]]] : [])),
    );
    await this.redis.hset(key, { [VOTER_INIT_FIELD]: "1", ...found });
    return found;
  }
  async vote(slug: string, voter: string, dir: VoteDirection): Promise<VoteResult> {
    const [up, down, myVote, accepted] = await this.redis.eval<[string, VoteDirection], [number, number, VoteDirection, number]>(
      VOTE_SCRIPT, [`votes:{${slug}}`, `counts:{${slug}}`], [voter, dir]);
    if (accepted === 1) await this.redis.hset(`voter:${voter}`, { [slug]: myVote });
    return { up, down, myVote, accepted: accepted === 1 };
  }
  async hasVoted(slug: string, voter: string) {
    return (await this.redis.hexists(`votes:{${slug}}`, voter)) === 1;
  }
  async revoke(slug: string, voter: string, dir: VoteDirection): Promise<VoteResult> {
    const [up, down, current, accepted] = await this.redis.eval<[string, VoteDirection], [number, number, VoteDirection | "", number]>(
      REVOKE_SCRIPT, [`votes:{${slug}}`, `counts:{${slug}}`], [voter, dir]);
    if (accepted === 1) await this.redis.hdel(`voter:${voter}`, slug);
    return { up, down, myVote: current || null, accepted: accepted === 1 };
  }
  async limit(key: string, kind: "minute" | "daily") {
    return this.limiter(key, kind);
  }
}

/** Development/test fake. All writes are synchronous before the Promise resolves. */
export class MemoryVoteStore implements VoteStore {
  private votes = new Map<string, Map<string, VoteDirection | null>>();
  private totals: Map<string, VoteCounts>;
  private limiter = createMemoryRateLimiter({ minuteLimit: 20, dailyLimit: 5 });
  constructor(seed?: Record<string, VoteCounts>) {
    this.totals = new Map(Object.entries(seed ?? {}).map(([slug, counts]) => [slug, { ...counts }]));
  }
  async counts(slugs: string[]): Promise<CountsBySlug> {
    return Object.fromEntries(slugs.map((slug) => [slug, { ...(this.totals.get(slug) ?? { up: 0, down: 0 }) }]));
  }
  async mine(slugs: string[], voter: string): Promise<VotesBySlug> {
    return Object.fromEntries(slugs.flatMap((slug) => {
      const value = this.votes.get(slug)?.get(voter);
      return value ? [[slug, value]] : [];
    }));
  }
  async vote(slug: string, voter: string, dir: VoteDirection): Promise<VoteResult> {
    const votes = this.votes.get(slug) ?? new Map<string, VoteDirection | null>();
    const counts = this.totals.get(slug) ?? { up: 0, down: 0 };
    const existing = votes.get(voter);
    if (!existing) {
      votes.set(voter, dir);
      counts[dir]++;
      this.votes.set(slug, votes);
      this.totals.set(slug, counts);
    }
    return { ...counts, myVote: existing ?? dir, accepted: !existing };
  }
  async hasVoted(slug: string, voter: string) {
    return this.votes.get(slug)?.has(voter) ?? false;
  }
  async revoke(slug: string, voter: string, dir: VoteDirection): Promise<VoteResult> {
    const existing = this.votes.get(slug)?.get(voter) ?? null;
    const counts = this.totals.get(slug) ?? { up: 0, down: 0 };
    if (existing === dir) {
      this.votes.get(slug)!.set(voter, null);
      counts[dir] = Math.max(0, counts[dir] - 1);
    }
    return { ...counts, myVote: existing === dir ? null : existing, accepted: existing === dir };
  }
  async limit(key: string, kind: "minute" | "daily") {
    return this.limiter(key, kind);
  }
}
