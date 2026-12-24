import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { freshUrl, markFresh } from "./fresh-url";

const NOW = 1_800_000_000_000;
const MINUTE = 60_000;

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(NOW); });
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("freshUrl", () => {
  it.each([
    ["no mark", null],
    ["a mark 20 minutes old", String(NOW - 20 * MINUTE)],
    ["an older mark", String(NOW - 60 * MINUTE)],
    ["a non-numeric mark", "soon"],
    ["an empty mark", ""],
    ["a future mark", String(NOW + MINUTE)],
  ])("keeps the shared URL with %s", (_, mark) => {
    vi.stubGlobal("localStorage", { getItem: () => mark });
    expect(freshUrl("/api/votes", "votes")).toBe("/api/votes");
  });

  it("keeps the shared URL when storage is blocked", () => {
    const blocked = () => { throw new Error("blocked"); };
    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked });
    expect(() => markFresh("votes")).not.toThrow();
    expect(freshUrl("/api/votes", "votes")).toBe("/api/votes");
  });

  it("gives someone who just acted their own copy, for that kind only", () => {
    const stored = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => stored.get(key) ?? null,
      setItem: (key: string, value: string) => stored.set(key, value),
    });
    markFresh("votes");
    expect(stored).toEqual(new Map([["olp-fresh-votes", String(NOW)]]));
    vi.setSystemTime(NOW + MINUTE);
    expect(freshUrl("/api/votes", "votes")).toBe(`/api/votes?v=${NOW}`);
    expect(freshUrl("/api/downloads", "downloads")).toBe("/api/downloads");
  });
});
