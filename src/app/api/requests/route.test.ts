import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import RequestSentPage, { metadata as requestSentMetadata } from "../../(index)/request-sent/page";
import { handleTemplateRequest, resetRequestsStateForTest } from "./route";

const ORIGIN = "https://www.openlanding.page";
const SECRET = "test-secret-key-at-least-32-bytes-long";

function makeRequest(
  body: Record<string, string>,
  options: { origin?: string; contentType?: "json" | "form" } = {},
) {
  const isForm = options.contentType === "form";
  const raw = isForm ? new URLSearchParams(body).toString() : JSON.stringify(body);
  return new NextRequest(`${ORIGIN}/api/requests`, {
    method: "POST",
    headers: {
      origin: options.origin ?? ORIGIN,
      "content-type": isForm ? "application/x-www-form-urlencoded" : "application/json",
    },
    body: raw,
  });
}

const allowLimit = async () => ({ success: true, reset: Date.now() + 60_000 });

beforeEach(() => {
  resetRequestsStateForTest();
});

describe("POST /api/requests", () => {
  it("rejects cross-origin and invalid payloads", async () => {
    const cross = await handleTemplateRequest(
      makeRequest({ email: "a@b.com", idea: "Landing page" }, { origin: "https://evil.example" }),
      { limit: allowLimit, secret: SECRET, sql: null },
    );
    expect(cross.status).toBe(403);

    const badEmail = await handleTemplateRequest(
      makeRequest({ email: "not-an-email", idea: "Landing page" }),
      { limit: allowLimit, secret: SECRET, sql: null },
    );
    expect(badEmail.status).toBe(400);

    const emptyIdea = await handleTemplateRequest(
      makeRequest({ email: "founder@acme.com", idea: "   " }),
      { limit: allowLimit, secret: SECRET, sql: null },
    );
    expect(emptyIdea.status).toBe(400);
  });

  it("persists valid JSON requests to Neon and optionally notifies Resend", async () => {
    const sqlMock = vi.fn(async () => []);
    const fetchMock = vi.fn<typeof fetch>(async () => new Response(JSON.stringify({ id: "re_1" }), { status: 200 }));

    const res = await handleTemplateRequest(
      makeRequest({
        project_type: "Paid private commission",
        email: "founder@acme.com",
        idea: "Custom SaaS landing page for Acme.",
        heard_from: "claude",
        heard_from_detail: "best nextjs templates",
      }),
      {
        limit: allowLimit,
        secret: SECRET,
        sql: sqlMock,
        fetchImpl: fetchMock,
        env: { NODE_ENV: "production", RESEND_API_KEY: "re_test_key" },
      },
    );

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(sqlMock).toHaveBeenCalledTimes(2); // DDL once + INSERT
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe("https://api.resend.com/emails");
  });

  it("silently drops honeypot spam without calling DB, limiter, or Resend", async () => {
    const sqlMock = vi.fn(async () => []);
    const limitMock = vi.fn(allowLimit);
    const res = await handleTemplateRequest(
      makeRequest({ email: "bot@spam.io", idea: "Buy stuff", website: "http://spam.io" }),
      { limit: limitMock, secret: SECRET, sql: sqlMock, env: { NODE_ENV: "production" } },
    );
    expect(res.status).toBe(200);
    expect(sqlMock).not.toHaveBeenCalled();
    expect(limitMock).not.toHaveBeenCalled();
  });

  it("fails closed with 503 in production if neither DB nor email delivery succeeds", async () => {
    const res = await handleTemplateRequest(
      makeRequest({ email: "founder@acme.com", idea: "Landing page" }),
      { limit: allowLimit, secret: SECRET, sql: null, env: { NODE_ENV: "production" } },
    );
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({ error: expect.stringContaining("famianas.dev@gmail.com") });
  });

  it("supports progressive-enhancement form-urlencoded submissions with 303 redirect to /request-sent", async () => {
    const sqlMock = vi.fn(async () => []);
    const res = await handleTemplateRequest(
      makeRequest(
        { project_type: "Free gallery template", email: "dev@example.com", idea: "Observatory landing page" },
        { contentType: "form" },
      ),
      { limit: allowLimit, secret: SECRET, sql: sqlMock, env: { NODE_ENV: "production" } },
    );
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe(`${ORIGIN}/request-sent`);

    expect(requestSentMetadata.robots).toEqual({ index: false, follow: false });

    const confirmationHtml = renderToStaticMarkup(React.createElement(RequestSentPage));
    expect(confirmationHtml).toContain("Request received.");
    expect(confirmationHtml).toContain("famianas.dev@gmail.com");
  });

  it("accepts 3,000-character Unicode descriptions in both JSON and URL-encoded forms while bounding oversized payloads", async () => {
    const sqlMock = vi.fn(async () => []);
    const unicodeIdea = "界".repeat(3000);

    const jsonRes = await handleTemplateRequest(
      makeRequest({ email: "founder@acme.com", idea: unicodeIdea }, { contentType: "json" }),
      { limit: allowLimit, secret: SECRET, sql: sqlMock, env: { NODE_ENV: "production" } },
    );
    expect(jsonRes.status).toBe(200);

    const formRes = await handleTemplateRequest(
      makeRequest({ email: "founder@acme.com", idea: unicodeIdea }, { contentType: "form" }),
      { limit: allowLimit, secret: SECRET, sql: sqlMock, env: { NODE_ENV: "production" } },
    );
    expect(formRes.status).toBe(303);
    expect(formRes.headers.get("location")).toBe(`${ORIGIN}/request-sent`);

    const tooLarge = await handleTemplateRequest(
      makeRequest({ email: "founder@acme.com", idea: "a".repeat(70_000) }, { contentType: "json" }),
      { limit: allowLimit, secret: SECRET, sql: sqlMock, env: { NODE_ENV: "production" } },
    );
    expect(tooLarge.status).toBe(413);
  });

  it("enforces rate limiting with 429 and Retry-After", async () => {
    const blocked = vi.fn(async () => ({ success: false, reset: Date.now() + 30_000 }));
    const res = await handleTemplateRequest(
      makeRequest({ email: "founder@acme.com", idea: "Landing page" }),
      { limit: blocked, secret: SECRET, sql: null },
    );
    expect(res.status).toBe(429);
    expect(res.headers.get("retry-after")).toBeTruthy();
  });

  it("reuses a stable UUID and ON CONFLICT (id) DO NOTHING so retries after a DB timeout cannot insert duplicates", async () => {
    const insertedIds = new Set<string>();
    const observedIds: string[] = [];
    let attempt = 0;

    const sqlMock = vi.fn(async (strings: TemplateStringsArray, ...values: unknown[]) => {
      const query = strings.join(" ");
      if (query.includes("CREATE TABLE")) return [];
      expect(query).toContain("ON CONFLICT (id) DO NOTHING");
      const id = String(values[0]);
      observedIds.push(id);
      attempt += 1;
      if (attempt === 1) {
        // Simulate a late-finishing insert that exceeds the timeout before committing.
        await new Promise((resolve) => setTimeout(resolve, 25));
        insertedIds.add(id);
        throw new Error("template-request-insert timed out");
      }
      insertedIds.add(id);
      return [];
    });

    const first = await handleTemplateRequest(
      makeRequest({ email: "founder@acme.com", idea: "Observatory landing page" }),
      { limit: allowLimit, secret: SECRET, sql: sqlMock, env: { NODE_ENV: "production" } },
    );
    expect(first.status).toBe(503);

    const retry = await handleTemplateRequest(
      makeRequest({ email: "founder@acme.com", idea: "Observatory landing page" }),
      { limit: allowLimit, secret: SECRET, sql: sqlMock, env: { NODE_ENV: "production" } },
    );
    expect(retry.status).toBe(200);
    expect(observedIds).toHaveLength(2);
    expect(observedIds[0]).toBe(observedIds[1]);
    expect(insertedIds.size).toBe(1);
  });

  it("deduplicates Resend email delivery by submission ID while still retrying failed email attempts", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response("upstream error", { status: 500 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: "re_ok" }), { status: 200 }));

    const submissionId = "11111111-2222-4333-8444-555555555555";
    const env = { NODE_ENV: "production", RESEND_API_KEY: "re_test_key" };

    // First attempt fails email delivery -> 503 (email-only deployment).
    const failed = await handleTemplateRequest(
      makeRequest({ submission_id: submissionId, email: "founder@acme.com", idea: "Email-only retry test" }),
      { limit: allowLimit, secret: SECRET, sql: null, fetchImpl: fetchMock, env },
    );
    expect(failed.status).toBe(503);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // Second attempt retries and succeeds, sending Idempotency-Key.
    const ok = await handleTemplateRequest(
      makeRequest({ submission_id: submissionId, email: "founder@acme.com", idea: "Email-only retry test" }),
      { limit: allowLimit, secret: SECRET, sql: null, fetchImpl: fetchMock, env },
    );
    expect(ok.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const secondHeaders = fetchMock.mock.calls[1]?.[1]?.headers as Record<string, string>;
    expect(secondHeaders["Idempotency-Key"]).toBe(submissionId);

    // Third attempt with the same submission ID is deduplicated and does not send another email.
    const duplicate = await handleTemplateRequest(
      makeRequest({ submission_id: submissionId, email: "founder@acme.com", idea: "Email-only retry test" }),
      { limit: allowLimit, secret: SECRET, sql: null, fetchImpl: fetchMock, env },
    );
    expect(duplicate.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
