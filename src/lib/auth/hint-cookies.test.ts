import { afterEach, describe, expect, it, vi } from "vitest";
import {
  hasHint, hintCookieHeaders, markSessionChecked, needsSessionCheck, SIGNED_IN_HINT, VOTED_HINT,
} from "./hint-cookies";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("hint cookies", () => {
  it("reads only an exact name=1 pair and is false on the server", () => {
    expect(hasHint(SIGNED_IN_HINT)).toBe(false);
    for (const [cookie, expected] of [
      ["a=b; olp_signed_in=1", true],
      ["olp_signed_in=0", false],
      ["xolp_signed_in=1", false],
    ] as const) {
      vi.stubGlobal("document", { cookie });
      expect(hasHint(SIGNED_IN_HINT), cookie).toBe(expected);
    }
  });

  it("asks the server about the session once per browser, and only on static hosting", () => {
    const stored = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => stored.get(key) ?? null,
      setItem: (key: string, value: string) => void stored.set(key, value),
    });
    expect(needsSessionCheck()).toBe(false);
    vi.stubEnv("NEXT_PUBLIC_STATIC_HOST", "1");
    expect(needsSessionCheck()).toBe(true);
    markSessionChecked();
    expect(needsSessionCheck()).toBe(false);
  });

  it("adds each hint to page responses only when its private cookie is present and the hint is missing", () => {
    const cookie = (key: string) => ({ type: "cookie", key });
    const rule = (has: string, missing: string[], hint: string) => ({
      source: "/((?!_next/|api/|.*\\..*).*)",
      has: [cookie(has)],
      missing: missing.map(cookie),
      headers: [{ key: "Set-Cookie", value: `${hint}=1; Path=/; Max-Age=2592000; SameSite=Lax; Secure` }],
    });
    expect(hintCookieHeaders).toEqual([
      rule("olp_session", ["olp_signed_in"], SIGNED_IN_HINT),
      rule("olp_vid", ["olp_voted", "olp_session"], VOTED_HINT),
    ]);
  });
});
