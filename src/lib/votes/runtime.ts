import { createHmac } from "node:crypto";
import { getSharedRedisRuntime } from "../upstash-runtime";
import { MemoryVoteStore, UpstashVoteStore } from "./store";
import type { VoteStore } from "./types";

// shortcut: static dev seed when Redis env vars are absent; remove or set UPSTASH_REDIS_REST_* to use live counts.
const DEV_VOTE_SEED = {
  elsewhere: { up: 2, down: 0 }, serraform: { up: 2, down: 0 }, firstday: { up: 2, down: 0 },
  nightline: { up: 2, down: 0 }, flori: { up: 2, down: 0 }, snoot: { up: 1, down: 0 },
  tolvar: { up: 1, down: 0 }, mizunowa: { up: 1, down: 0 }, zeno: { up: 1, down: 0 },
  lowtide: { up: 1, down: 0 }, satsuma: { up: 1, down: 0 },
};

let runtime: { store: VoteStore; secret: string } | undefined;
export function getVoteRuntime() {
  if (runtime) return runtime;
  const { redis, secret } = getSharedRedisRuntime("Voting");
  const seed = process.env.NODE_ENV === "development" ? DEV_VOTE_SEED : undefined;
  runtime = { store: redis ? new UpstashVoteStore(redis) : new MemoryVoteStore(seed), secret };
  return runtime;
}
export function voterHash(secret: string, vid: string) {
  return createHmac("sha256", secret).update(`visitor:${vid}`).digest("hex");
}
export function dailyIpHash(secret: string, ip: string, date = new Date()) {
  const salt = createHmac("sha256", secret).update(`ip:${date.toISOString().slice(0, 10)}`).digest();
  return createHmac("sha256", salt).update(ip).digest("hex");
}
