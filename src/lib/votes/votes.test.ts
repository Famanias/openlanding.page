import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { MemoryVoteStore, UpstashVoteStore, VOTE_SCRIPT, REVOKE_SCRIPT } from "./store";
import { handleVote } from "./http";
import { dailyIpHash, voterHash } from "./runtime";
import { extractClientIp } from "../upstash-runtime";
import { Redis } from "@upstash/redis";

const secret = "test-secret-at-least-thirty-two-bytes";
const slugs = ["orrery", "koji"];
function request(body: string = '{"dir":"up"}', cookie?: string, origin = "https://gallery.test", method = "POST") {
  return new NextRequest("https://gallery.test/api/votes/orrery", { method,
    headers: { origin, "Content-Type": "application/json", ...(cookie ? { cookie: `olp_vid=${cookie}` } : {}) }, body });
}
afterEach(() => vi.unstubAllEnvs());

describe("one active vote per visitor", () => {
  it("supports seeded counts in MemoryVoteStore without marking visitors as having voted", async () => {
    const store = new MemoryVoteStore({ orrery: { up: 3, down: 1 } });
    expect(await store.counts(["orrery", "koji"])).toEqual({ orrery: { up: 3, down: 1 }, koji: { up: 0, down: 0 } });
    expect(await store.mine(["orrery", "koji"], "visitor")).toEqual({});
    expect(await store.vote("orrery", "visitor", "up")).toEqual({ up: 4, down: 1, myVote: "up", accepted: true });
  });
  it("revokes each direction exactly once under concurrent requests and permits a new choice", async () => {
    for (const dir of ["up", "down"] as const) {
      const store = new MemoryVoteStore();
      await store.vote("orrery", "owner", dir);
      await store.vote("orrery", "other", dir);
      expect((await store.revoke("orrery", "stranger", dir)).accepted).toBe(false);
      const results = await Promise.all(Array.from({ length: 20 }, () => store.revoke("orrery", "owner", dir)));
      expect(results.filter(result => result.accepted)).toHaveLength(1);
      expect(results.every(result => result[dir] === 1 && result.myVote === null)).toBe(true);
      expect(await store.mine(slugs, "owner")).toEqual({});
      expect(await store.hasVoted("orrery", "owner")).toBe(true);
      const opposite = dir === "up" ? "down" : "up";
      expect((await store.vote("orrery", "owner", opposite)).accepted).toBe(true);
      expect(await store.revoke("orrery", "owner", dir)).toMatchObject({ accepted: false, myVote: opposite });
    }
  });
  it("atomically revokes in Redis and normalizes the no-vote response", async () => {
    const redis = new Redis({ url: "https://example.test", token: "test", enableAutoPipelining: false });
    const store = new UpstashVoteStore(redis);
    const evaluate = vi.spyOn(redis, "eval").mockResolvedValue([0, 0, "", 1]);
    const hdel = vi.spyOn(redis, "hdel").mockResolvedValue(1);
    expect(await store.revoke("orrery", "hashed-visitor", "down")).toEqual({ up: 0, down: 0, myVote: null, accepted: true });
    expect(evaluate).toHaveBeenCalledExactlyOnceWith(REVOKE_SCRIPT, ["votes:{orrery}", "counts:{orrery}"], ["hashed-visitor", "down"]);
    expect(hdel).toHaveBeenCalledExactlyOnceWith("voter:hashed-visitor", "orrery");
  });
  it("requires the visitor cookie and the same-origin checks for revocation", async () => {
    vi.stubEnv("VERCEL", "");
    const store = new MemoryVoteStore();
    const first = await handleVote(request(), "orrery", slugs, store, secret);
    const cookie = first.cookies.get("olp_vid")!.value;
    expect((await handleVote(request(undefined, undefined, undefined, "DELETE"), "orrery", slugs, store, secret)).status).toBe(401);
    expect((await handleVote(request(undefined, cookie, "https://evil.test", "DELETE"), "orrery", slugs, store, secret)).status).toBe(403);
    const response = await handleVote(request(undefined, cookie, undefined, "DELETE"), "orrery", slugs, store, secret);
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    expect(await response.json()).toEqual({ up: 0, down: 0, myVote: null, accepted: true });
    const replay = await handleVote(request(undefined, cookie, undefined, "DELETE"), "orrery", slugs, store, secret);
    expect(await replay.json()).toEqual({ up: 0, down: 0, myVote: null, accepted: false });
  });
  it("does not spend the new-voter daily quota when revoking and voting again", async () => {
    vi.stubEnv("VERCEL", "");
    const store = new MemoryVoteStore();
    const response = await handleVote(request(), "orrery", slugs, store, secret);
    const cookie = response.cookies.get("olp_vid")!.value;
    const limit = vi.spyOn(store, "limit");
    for (let i = 0; i < 6; i++) {
      expect((await handleVote(request(undefined, cookie, undefined, "DELETE"), "orrery", slugs, store, secret)).status).toBe(200);
      expect((await handleVote(request(undefined, cookie), "orrery", slugs, store, secret)).status).toBe(200);
    }
    expect(limit.mock.calls.every(([, kind]) => kind === "minute")).toBe(true);
    expect((await store.counts(slugs)).orrery).toEqual({ up: 1, down: 0 });
  });
  it("accepts only the first concurrent vote, including switch attempts", async () => {
    const store = new MemoryVoteStore();
    const results = await Promise.all(Array.from({ length: 30 }, (_, i) => store.vote("orrery", "visitor", i % 2 ? "down" : "up")));
    expect(results.filter((result) => result.accepted)).toHaveLength(1);
    expect(await store.counts(slugs)).toEqual({ orrery: { up: 1, down: 0 }, koji: { up: 0, down: 0 } });
    expect(await store.mine(slugs, "visitor")).toEqual({ orrery: "up" });
    expect(await store.vote("orrery", "visitor", "down")).toEqual({ up: 1, down: 0, myVote: "up", accepted: false });
    expect((await store.vote("koji", "visitor", "down")).accepted).toBe(true);
  });
  it("uses one Lua operation for the vote write and both counts", async () => {
    const redis = new Redis({ url: "https://example.test", token: "test", enableAutoPipelining: false });
    const store = new UpstashVoteStore(redis);
    const evaluate = vi.spyOn(redis, "eval").mockResolvedValue([1, 0, "up", 0]);
    const hset = vi.spyOn(redis, "hset").mockResolvedValue(1);
    expect(await store.vote("orrery", "hashed-visitor", "down")).toEqual({ up: 1, down: 0, myVote: "up", accepted: false });
    expect(evaluate).toHaveBeenCalledExactlyOnceWith(VOTE_SCRIPT, ["votes:{orrery}", "counts:{orrery}"], ["hashed-visitor", "down"]);
    expect(hset).not.toHaveBeenCalled();

    evaluate.mockResolvedValueOnce([1, 0, "up", 1]);
    expect(await store.vote("orrery", "hashed-visitor", "up")).toEqual({ up: 1, down: 0, myVote: "up", accepted: true });
    expect(hset).toHaveBeenCalledExactlyOnceWith("voter:hashed-visitor", { orrery: "up" });
  });
  it("reads voter history from a single Redis hash once initialized and backfills once for legacy voters", async () => {
    const redis = new Redis({ url: "https://example.test", token: "test", enableAutoPipelining: false });
    const store = new UpstashVoteStore(redis);
    const pipelineSpy = vi.spyOn(redis, "pipeline");
    const hgetall = vi.spyOn(redis, "hgetall").mockResolvedValueOnce({ _init: "1", orrery: "up", stale: "down", koji: "none" });
    expect(await store.mine(slugs, "hashed-visitor")).toEqual({ orrery: "up" });
    expect(hgetall).toHaveBeenCalledExactlyOnceWith("voter:hashed-visitor");
    expect(pipelineSpy).not.toHaveBeenCalled();

    hgetall.mockResolvedValueOnce(null);
    const hgetCalls: Array<[string, string]> = [];
    pipelineSpy.mockReturnValueOnce({
      hget: (k: string, f: string) => { hgetCalls.push([k, f]); },
      exec: async () => ["down", null],
    } as never);
    const hset = vi.spyOn(redis, "hset").mockResolvedValue(1);
    expect(await store.mine(slugs, "legacy-visitor")).toEqual({ orrery: "down" });
    expect(hgetCalls).toEqual([["votes:{orrery}", "legacy-visitor"], ["votes:{koji}", "legacy-visitor"]]);
    expect(hset).toHaveBeenCalledExactlyOnceWith("voter:legacy-visitor", { _init: "1", orrery: "down" });
  });
  it("sets a secure opaque cookie, restores it and refuses to switch", async () => {
    vi.stubEnv("VERCEL", "");
    const store = new MemoryVoteStore();
    const response = await handleVote(request(), "orrery", slugs, store, secret);
    expect(response.status).toBe(200);
    const cookie = response.cookies.get("olp_vid")!;
    expect(cookie.value).toMatch(/^[a-f0-9]{32}$/);
    expect(response.headers.get("set-cookie")).toMatch(/HttpOnly/i);
    expect(response.headers.get("set-cookie")).toMatch(/Secure/);
    expect(response.headers.get("set-cookie")).toMatch(/SameSite=lax/i);
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    const replay = await handleVote(request('{"dir":"down"}', cookie.value), "orrery", slugs, store, secret);
    expect(await replay.json()).toEqual({ up: 1, down: 0, myVote: "up", accepted: false });
    expect(await store.mine(slugs, voterHash(secret, cookie.value))).toEqual({ orrery: "up" });
  });
  it("rejects hostile origin, missing origin, unknown slugs, invalid and oversized bodies before storage", async () => {
    vi.stubEnv("VERCEL", "");
    const store = new MemoryVoteStore();
    expect((await handleVote(request(undefined, undefined, "https://evil.test"), "orrery", slugs, store, secret)).status).toBe(403);
    expect((await handleVote(request(undefined, undefined, "null"), "orrery", slugs, store, secret)).status).toBe(403);
    expect((await handleVote(request(), "__proto__", slugs, store, secret)).status).toBe(404);
    for (const body of ['{"dir":"delete"}', 'null', '{}', '{', JSON.stringify({ dir: "up", extra: "x".repeat(300) })]) {
      expect((await handleVote(request(body), "orrery", slugs, store, secret)).status).toBe(400);
    }
    expect((await store.counts(slugs)).orrery).toEqual({ up: 0, down: 0 });
  });
  it("limits cookie-clearing and new identities per template without blocking a replay", async () => {
    vi.stubEnv("VERCEL", "");
    const store = new MemoryVoteStore();
    let cookie = "";
    for (let i = 0; i < 5; i++) {
      const response = await handleVote(request(), "orrery", slugs, store, secret);
      expect(response.status).toBe(200);
      cookie = response.cookies.get("olp_vid")!.value;
    }
    const denied = await handleVote(request(), "orrery", slugs, store, secret);
    expect(denied.status).toBe(429);
    expect(denied.headers.get("Retry-After")).toBeTruthy();
    expect(denied.cookies.get("olp_vid")).toBeUndefined();
    expect((await handleVote(request('{"dir":"down"}', cookie), "orrery", slugs, store, secret)).status).toBe(200);
    expect((await store.counts(slugs)).orrery).toEqual({ up: 5, down: 0 });
  });
  it("enforces the network minute limit on replays too", async () => {
    vi.stubEnv("VERCEL", "");
    const store = new MemoryVoteStore();
    const first = await handleVote(request(), "orrery", slugs, store, secret);
    const cookie = first.cookies.get("olp_vid")!.value;
    for (let i = 1; i < 20; i++) expect((await handleVote(request(undefined, cookie), "orrery", slugs, store, secret)).status).toBe(200);
    expect((await handleVote(request(undefined, cookie), "orrery", slugs, store, secret)).status).toBe(429);
  });
  it("rotates IP hashes daily and separates voter hashes from IP hashes", () => {
    const date = new Date("2026-10-28T00:00:00Z");
    expect(dailyIpHash(secret, "1.2.3.4", date)).toHaveLength(64);
    expect(dailyIpHash(secret, "1.2.3.4", date)).not.toBe(dailyIpHash(secret, "1.2.3.4", new Date("2026-10-29T00:00:00Z")));
    expect(voterHash(secret, "1.2.3.4")).not.toBe(dailyIpHash(secret, "1.2.3.4", date));
  });
  it("extracts the first IP from comma-separated x-vercel-forwarded-for on Vercel", async () => {
    vi.stubEnv("VERCEL", "1");
    const store = new MemoryVoteStore();
    const okReq = new NextRequest("https://gallery.test/api/votes/orrery", {
      method: "POST",
      headers: {
        origin: "https://gallery.test",
        "Content-Type": "application/json",
        "x-vercel-forwarded-for": "203.0.113.1, 198.51.100.2",
      },
      body: '{"dir":"up"}',
    });
    expect((await handleVote(okReq, "orrery", slugs, store, secret)).status).toBe(200);

    const badReq = new NextRequest("https://gallery.test/api/votes/orrery", {
      method: "POST",
      headers: {
        origin: "https://gallery.test",
        "Content-Type": "application/json",
        "x-vercel-forwarded-for": "not-an-ip, 198.51.100.2",
      },
      body: '{"dir":"up"}',
    });
    expect((await handleVote(badReq, "orrery", slugs, store, secret)).status).toBe(503);
  });
  it("trusts cf-connecting-ip only on Cloudflare", () => {
    const ip = (headers: Record<string, string>) =>
      extractClientIp(new NextRequest("https://gallery.test/", { headers }));
    vi.stubEnv("VERCEL", "");
    vi.stubEnv("DEPLOY_PLATFORM", "cloudflare");
    expect(ip({ "cf-connecting-ip": "203.0.113.7", "x-vercel-forwarded-for": "198.51.100.2" })).toBe("203.0.113.7");
    expect(ip({ "x-vercel-forwarded-for": "198.51.100.2" })).toBeNull();
    expect(ip({ "cf-connecting-ip": "not-an-ip" })).toBeNull();

    vi.stubEnv("VERCEL", "1");
    vi.stubEnv("DEPLOY_PLATFORM", "");
    expect(ip({ "cf-connecting-ip": "203.0.113.7" })).toBeNull();
    expect(ip({ "cf-connecting-ip": "203.0.113.7", "x-vercel-forwarded-for": "198.51.100.2" })).toBe("198.51.100.2");
  });
});
