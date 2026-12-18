import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { SESSION_COOKIE_NAME, signSessionToken } from "./lib/auth/session";
import { proxy } from "./proxy";

const TEST_SECRET = "test-auth-session-secret-at-least-32-bytes-long";

describe("src/proxy.ts", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env.AUTH_SESSION_SECRET = TEST_SECRET;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("returns 401 JSON for unauthenticated HEAD /downloads/calder.html", async () => {
    const req = new NextRequest("http://localhost:3000/downloads/calder.html", {
      method: "HEAD",
    });
    const res = await proxy(req);
    expect(res.status).toBe(401);
    expect(res.headers.get("cache-control")).toBe("private, no-store");
    expect(res.headers.get("vary")).toBe("Cookie");
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    const body = await res.json();
    expect(body.code).toBe("AUTH_REQUIRED");
  });

  it("returns 401 JSON for unauthenticated GET with Accept: */*", async () => {
    const req = new NextRequest("http://localhost:3000/downloads/calder.html", {
      method: "GET",
      headers: { accept: "*/*" },
    });
    const res = await proxy(req);
    expect(res.status).toBe(401);
  });

  it("returns 302 redirect to /login for unauthenticated browser navigation", async () => {
    const req = new NextRequest("http://localhost:3000/downloads/calder.html", {
      method: "GET",
      headers: {
        accept: "text/html,application/xhtml+xml",
        "sec-fetch-mode": "navigate",
      },
    });
    const res = await proxy(req);
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe(
      "http://localhost:3000/login?next=%2Flanding-page-templates%2Fcalder&dl=html%3Acalder",
    );
  });

  it("passes through authenticated GET /downloads/calder.html with private headers and attachment disposition", async () => {
    const token = await signSessionToken(
      {
        id: "google:1",
        provider: "google",
        name: "Test User",
        email: "test@example.com",
        avatarUrl: null,
      },
      TEST_SECRET,
    );
    const req = new NextRequest("http://localhost:3000/downloads/calder.html", {
      method: "GET",
      headers: { cookie: `${SESSION_COOKIE_NAME}=${token}` },
    });
    const res = await proxy(req);
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("private, no-store");
    expect(res.headers.get("vary")).toBe("Cookie");
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("content-disposition")).toBe(
      'attachment; filename="calder.html"',
    );
  });
});
