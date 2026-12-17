import { afterEach, describe, expect, it, vi } from "vitest";
import {
  classifyAiSource,
  copyTextAndTrack,
  getSessionAiSource,
  isAiConversionEvent,
  persistSessionAiSource,
  sanitizeEventPayload,
  trackAiEvent,
} from "./ai-attribution";

function makeMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (k: string) => map.get(k) ?? null,
    key: (i: number) => [...map.keys()][i] ?? null,
    removeItem: (k: string) => {
      map.delete(k);
    },
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
  };
}

afterEach(() => vi.unstubAllGlobals());

describe("classifyAiSource", () => {
  it("matches exact AI referrer domains and subdomains without false positives", () => {
    expect(classifyAiSource("https://chatgpt.com/c/123")).toBe("chatgpt");
    expect(classifyAiSource("https://chat.openai.com/")).toBe("chatgpt");
    expect(classifyAiSource("https://www.perplexity.ai/search")).toBe("perplexity");
    expect(classifyAiSource("https://gemini.google.com/app")).toBe("gemini");
    expect(classifyAiSource("https://copilot.microsoft.com/")).toBe("copilot");
    expect(classifyAiSource("https://claude.ai/new")).toBe("claude");
    expect(classifyAiSource("https://not-chatgpt.com/")).toBeNull();
    expect(classifyAiSource("not a url")).toBeNull();
    expect(classifyAiSource("javascript:alert(1)")).toBeNull();
  });

  it("detects AI utm_source tags when referrer is empty", () => {
    expect(classifyAiSource("", "?utm_source=chatgpt.com")).toBe("chatgpt");
    expect(classifyAiSource("", "?utm_source=openai")).toBe("chatgpt");
    expect(classifyAiSource("", "?utm_source=perplexity.ai")).toBe("perplexity");
    expect(classifyAiSource("", "?utm_source=claude.ai")).toBe("claude");
    expect(classifyAiSource("", "?utm_source=gemini")).toBe("gemini");
    expect(classifyAiSource("", "?utm_source=copilot")).toBe("copilot");
    expect(classifyAiSource("", "?utm_source=google")).toBeNull();
  });
});

describe("persistSessionAiSource & getSessionAiSource", () => {
  it("persists for 7 days, preserves active source on direct return, expires after 7 days, and tolerates blocked storage", () => {
    const local = makeMemoryStorage();
    const session = makeMemoryStorage();
    vi.stubGlobal("localStorage", local);
    vi.stubGlobal("sessionStorage", session);

    const t0 = 1_700_000_000_000;
    const sevenDays = 7 * 86_400_000;
    expect(persistSessionAiSource("https://chatgpt.com/c/1", "", t0)).toBe("chatgpt");
    expect(getSessionAiSource(t0 + sevenDays - 1000)).toBe("chatgpt");

    // Direct return within 7 days must not wipe the unexpired localStorage attribution.
    session.clear();
    expect(persistSessionAiSource("", "", t0 + 86_400_000)).toBe("chatgpt");
    expect(getSessionAiSource(t0 + 86_400_000)).toBe("chatgpt");

    // Expired (> 7 days) returns null and cleans up.
    session.clear();
    expect(getSessionAiSource(t0 + sevenDays + 1)).toBeNull();

    // Blocked/throwing storage never throws.
    const broken = {
      getItem: () => {
        throw new Error("denied");
      },
      setItem: () => {
        throw new Error("denied");
      },
      removeItem: () => {
        throw new Error("denied");
      },
    };
    vi.stubGlobal("localStorage", broken);
    vi.stubGlobal("sessionStorage", broken);
    expect(persistSessionAiSource("https://claude.ai/new", "", t0)).toBe("claude");
    expect(getSessionAiSource(t0)).toBeNull();
  });
});

describe("sanitizeEventPayload, trackAiEvent & copyTextAndTrack", () => {
  it("accepts Shopify conversion events in the allowlist", () => {
    expect(isAiConversionEvent("shopify_prompt_copy")).toBe(true);
    expect(isAiConversionEvent("shopify_bundle_download")).toBe(true);
    expect(sanitizeEventPayload("shopify_bundle_download", { slug: "calder" })).toEqual({
      event: "shopify_bundle_download",
      slug: "calder",
    });
  });

  it("strips non-allowlisted PII keys, respects explicit undefined ai_source, and swallows transport errors", async () => {
    expect(
      sanitizeEventPayload("prompt_copy", {
        slug: "orrery",
        email: "a@b.com",
        idea: "secret",
        heard_from_detail: "what is the best template",
        ai_source: "chatgpt",
      }),
    ).toEqual({
      event: "prompt_copy",
      slug: "orrery",
      ai_source: "chatgpt",
    });

    const local = makeMemoryStorage();
    const session = makeMemoryStorage();
    vi.stubGlobal("localStorage", local);
    vi.stubGlobal("sessionStorage", session);
    persistSessionAiSource("https://chatgpt.com/c/1");

    const explicitTransport = vi.fn();
    trackAiEvent(
      "template_request_submit",
      { project_type: "free", ai_source: undefined },
      explicitTransport,
    );
    expect(JSON.parse(explicitTransport.mock.calls[0][0])).toEqual({
      event: "template_request_submit",
      project_type: "free",
    });

    const implicitTransport = vi.fn();
    trackAiEvent("prompt_copy", { slug: "orrery" }, implicitTransport);
    expect(JSON.parse(implicitTransport.mock.calls[0][0])).toEqual({
      event: "prompt_copy",
      slug: "orrery",
      ai_source: "chatgpt",
    });

    const badTransport = vi.fn(() => {
      throw new Error("blocked");
    });
    expect(() => trackAiEvent("prompt_copy", { slug: "orrery" }, badTransport)).not.toThrow();
    expect(badTransport).toHaveBeenCalledOnce();

    const writeText = vi.fn(async () => {});
    const track = vi.fn();
    await copyTextAndTrack(
      async () => "# prompt",
      "wordpress_prompt_copy",
      { slug: "calder" },
      { writeText, track },
    );
    expect(writeText).toHaveBeenCalledWith("# prompt");
    expect(track).toHaveBeenCalledWith("wordpress_prompt_copy", { slug: "calder" });
  });
});
