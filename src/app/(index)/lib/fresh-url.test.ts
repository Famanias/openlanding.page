import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clearPending, freshUrl, readPending, setPending, whenConfirmed } from "./fresh-url";

const page = { cookie: "" };
const stored = new Map<string, string>();

beforeEach(() => {
  vi.useFakeTimers();
  page.cookie = "";
  stored.clear();
  vi.stubGlobal("document", page);
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => stored.set(key, value),
  });
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("freshUrl", () => {
  it("adds the server's mark for that kind only, and keeps the shared URL without one", () => {
    expect(freshUrl("/api/votes", "votes")).toBe("/api/votes");
    page.cookie = "a=b; xolp_fresh_votes=no; olp_fresh_votes=koji.1a2b";
    expect(freshUrl("/api/votes", "votes")).toBe("/api/votes?v=koji.1a2b");
    expect(freshUrl("/api/downloads", "downloads")).toBe("/api/downloads");
  });

  it("does not add a mark just because an action was sent", () => {
    setPending("downloads", "koji", 5);
    expect(freshUrl("/api/downloads", "downloads")).toBe("/api/downloads");
  });
});

describe("pending actions", () => {
  it("last until the server confirms that template, the page clears them, or 30 seconds pass", () => {
    page.cookie = "olp_fresh_downloads=koji.old";
    setPending("downloads", "koji", 5);
    setPending("downloads", "orrery", 2);
    expect(readPending("downloads")).toEqual({ koji: 5, orrery: 2 });
    expect(readPending("votes")).toEqual({});
    page.cookie = "olp_fresh_downloads=koji.new";
    expect(readPending("downloads")).toEqual({ orrery: 2 });
    clearPending("downloads", "orrery");
    expect(readPending("downloads")).toEqual({});
    setPending("downloads", "orrery", 3);
    vi.advanceTimersByTime(30_000);
    expect(readPending("downloads")).toEqual({});
  });

  it("are ignored when storage is blocked or damaged", () => {
    stored.set("olp-pending-votes", '{"koji":null}');
    expect(readPending("votes")).toEqual({});
    const blocked = () => { throw new Error("blocked"); };
    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked });
    expect(() => { setPending("votes", "koji", 1); clearPending("votes", "koji"); }).not.toThrow();
    expect(readPending("votes")).toEqual({});
  });
});

describe("whenConfirmed", () => {
  it("does nothing for a visitor with no pending action", () => {
    const refetch = vi.fn();
    whenConfirmed("votes", refetch);
    page.cookie = "olp_fresh_votes=koji.1a";
    vi.advanceTimersByTime(60_000);
    expect(refetch).not.toHaveBeenCalled();
  });

  it("refetches once when the server confirms, or once when it never does", () => {
    const refetch = vi.fn();
    setPending("votes", "koji", 1);
    whenConfirmed("votes", refetch);
    vi.advanceTimersByTime(3000);
    expect(refetch).not.toHaveBeenCalled();
    page.cookie = "olp_fresh_votes=koji.1a";
    vi.advanceTimersByTime(60_000);
    expect(refetch).toHaveBeenCalledOnce();

    setPending("votes", "koji", 1);
    whenConfirmed("votes", refetch);
    vi.advanceTimersByTime(60_000);
    expect(refetch).toHaveBeenCalledTimes(2);
  });

  it("stops when asked", () => {
    const refetch = vi.fn();
    setPending("votes", "koji", 1);
    whenConfirmed("votes", refetch)();
    vi.advanceTimersByTime(60_000);
    expect(refetch).not.toHaveBeenCalled();
  });
});
