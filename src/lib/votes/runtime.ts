import { createHmac } from "node:crypto";
import { getSharedRedisRuntime } from "../upstash-runtime";
import { MemoryVoteStore, UpstashVoteStore } from "./store";
import type { VoteStore } from "./types";

let runtime: { store: VoteStore; secret: string } | undefined;
export function getVoteRuntime() {
  if (runtime) return runtime;
  const { redis, secret } = getSharedRedisRuntime("Voting");
  runtime = { store: redis ? new UpstashVoteStore(redis) : new MemoryVoteStore(), secret };
  return runtime;
}
export function voterHash(secret: string, vid: string) {
  return createHmac("sha256", secret).update(`visitor:${vid}`).digest("hex");
}
export function dailyIpHash(secret: string, ip: string, date = new Date()) {
  const salt = createHmac("sha256", secret).update(`ip:${date.toISOString().slice(0, 10)}`).digest();
  return createHmac("sha256", salt).update(ip).digest("hex");
}
