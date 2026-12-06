import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { MemoryAnalyticsStore } from "../../../../lib/analytics/store";
import { handleAnalyticsEvent } from "./handler";

const SECRET = "test-analytics-secret-thirty-two-bytes";

function makeRequest(
  body: string,
  options: { origin?: string | null; contentType?: string | null } = {},
) {
  const headers: Record<string, string> = {};
  const origin = options.origin === undefined ? "https://gallery.test" : options.origin;
  const contentType =
    options.contentType === undefined ? "application/json" : options.contentType;
  if (origin !== null) headers.origin = origin;
  if (contentType !== null) headers["content-type"] = contentType;

  return new NextRequest("https://gallery.test/api/analytics/event", {
    method: "POST",
    headers,
    body,
  });
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("POST /api/analytics/event", () => {
  it("records valid events, project_type buckets, and validated slug counters", async () => {
    vi.stubEnv("VERCEL", "");
    const store = new MemoryAnalyticsStore();

    const res1 = await handleAnalyticsEvent(
      makeRequest(JSON.stringify({ event: "prompt_copy", slug: "calder", ai_source: "chatgpt" })),
      store,
      SECRET,
    );
    expect(res1.status).toBe(200);
    expect(res1.headers.get("Cache-Control")).toBe("private, no-store");
    expect(store.getEventCount("prompt_copy:chatgpt")).toBe(1);
    expect(store.getSlugCount("calder:prompt_copy")).toBe(1);

    const res2 = await handleAnalyticsEvent(
      makeRequest(
        JSON.stringify({
          event: "template_request_submit",
          project_type: "private",
          ai_source: "perplexity",
          email: "ignored@example.com",
        }),
      ),
      store,
      SECRET,
    );
    expect(res2.status).toBe(200);
    expect(store.getEventCount("template_request_submit:private:perplexity")).toBe(1);

    const res3 = await handleAnalyticsEvent(
      makeRequest(JSON.stringify({ event: "snippet_copy" })),
      store,
      SECRET,
    );
    expect(res3.status).toBe(200);
    expect(store.getEventCount("snippet_copy:direct")).toBe(1);
  });

  it("rejects cross-origin, non-JSON, >1 KB payloads, unknown slugs, and invalid events", async () => {
    vi.stubEnv("VERCEL", "");
    const store = new MemoryAnalyticsStore();

    expect(
      (await handleAnalyticsEvent(makeRequest('{"event":"snippet_copy"}', { origin: "https://evil.test" }), store, SECRET)).status,
    ).toBe(403);
    expect(
      (await handleAnalyticsEvent(makeRequest('{"event":"snippet_copy"}', { origin: null }), store, SECRET)).status,
    ).toBe(403);
    expect(
      (await handleAnalyticsEvent(makeRequest('{"event":"snippet_copy"}', { contentType: "text/plain" }), store, SECRET)).status,
    ).toBe(400);
    expect(
      (await handleAnalyticsEvent(makeRequest(JSON.stringify({ event: "snippet_copy", pad: "x".repeat(1100) })), store, SECRET)).status,
    ).toBe(413);
    expect(
      (await handleAnalyticsEvent(makeRequest(JSON.stringify({ event: "prompt_copy", slug: "not-a-real-template" })), store, SECRET)).status,
    ).toBe(400);
    expect(
      (await handleAnalyticsEvent(makeRequest(JSON.stringify({ event: "arbitrary_event" })), store, SECRET)).status,
    ).toBe(400);
    expect(
      (await handleAnalyticsEvent(makeRequest(JSON.stringify({ event: "snippet_copy", ai_source: "evil" })), store, SECRET)).status,
    ).toBe(400);
  });

  it("enforces rate limits with 429 and Retry-After", async () => {
    vi.stubEnv("VERCEL", "");
    const store = new MemoryAnalyticsStore({ minuteLimit: 2, dailyLimit: 10 });

    expect((await handleAnalyticsEvent(makeRequest('{"event":"snippet_copy"}'), store, SECRET)).status).toBe(200);
    expect((await handleAnalyticsEvent(makeRequest('{"event":"snippet_copy"}'), store, SECRET)).status).toBe(200);
    const limited = await handleAnalyticsEvent(makeRequest('{"event":"snippet_copy"}'), store, SECRET);
    expect(limited.status).toBe(429);
    expect(limited.headers.get("Retry-After")).toBeTruthy();
  });
});
