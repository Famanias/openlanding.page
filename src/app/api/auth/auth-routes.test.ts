import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as usersDownloads from "../../../lib/db/users-downloads";
import {
  OAUTH_STATE_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  signOAuthStateToken,
  signSessionToken,
  verifySessionToken,
} from "../../../lib/auth/session";
import { GET as githubStart } from "./github/route";
import { GET as githubCallback } from "./github/callback/route";
import { GET as googleStart } from "./google/route";
import { GET as googleCallback } from "./google/callback/route";
import { POST as logoutPost } from "./logout/route";
import { GET as sessionGet } from "./session/route";

const TEST_SECRET = "test-auth-session-secret-at-least-32-bytes-long";

describe("auth API routes", () => {
  const originalEnv = { ...process.env };
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    process.env.AUTH_SESSION_SECRET = TEST_SECRET;
    process.env.AUTH_URL = "http://localhost:3000";
    process.env.GOOGLE_CLIENT_ID = "google-client-id";
    process.env.GOOGLE_CLIENT_SECRET = "google-client-secret";
    process.env.GITHUB_CLIENT_ID = "github-client-id";
    process.env.GITHUB_CLIENT_SECRET = "github-client-secret";
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it("GET /api/auth/session returns unauthenticated and authenticated states", async () => {
    const anonRes = await sessionGet(
      new Request("http://localhost:3000/api/auth/session"),
    );
    expect(anonRes.status).toBe(200);
    expect(anonRes.headers.get("cache-control")).toBe("private, no-store");
    expect(await anonRes.json()).toEqual({
      authenticated: false,
      user: null,
      providers: { google: true, github: true },
    });

    const user = {
      id: "google:42",
      provider: "google" as const,
      name: "Alice",
      email: "alice@example.com",
      avatarUrl: "https://lh3.googleusercontent.com/a/alice",
    };
    const token = await signSessionToken(user, TEST_SECRET);
    const authRes = await sessionGet(
      new Request("http://localhost:3000/api/auth/session", {
        headers: { cookie: `${SESSION_COOKIE_NAME}=${token}; olp_signed_in=1` },
      }),
    );
    expect(authRes.status).toBe(200);
    expect(authRes.headers.getSetCookie()).toEqual([]);
    expect(await authRes.json()).toEqual({
      authenticated: true,
      user,
      providers: { google: true, github: true },
    });
  });

  it("GET /api/auth/session gives a signed-in browser its missing hint", async () => {
    const token = await signSessionToken(
      { id: "google:1", provider: "google", name: "Ada", email: null, avatarUrl: null },
      TEST_SECRET,
    );
    const hints = async (cookie: string) =>
      (await sessionGet(new Request("https://localhost/api/auth/session", { headers: { cookie } }))).headers.getSetCookie();
    const [hint] = await hints(`olp_session=${token}`);
    expect(hint).toMatch(/^olp_signed_in=1;/);
    expect(hint).not.toMatch(/HttpOnly/i);
    expect(await hints(`olp_session=${token}; olp_signed_in=1`)).toEqual([]);
  });

  it("GET /api/auth/session clears only the stale cookies the request carried", async () => {
    const clearedBy = async (cookie: string) => {
      const res = await sessionGet(
        new Request("http://localhost:3000/api/auth/session", { headers: { cookie } }),
      );
      expect((await res.json()).authenticated).toBe(false);
      const cookies = res.headers.getSetCookie();
      for (const value of cookies) expect(value).toMatch(/^\w+=;.*Max-Age=0/);
      return cookies.map((value) => value.split("=")[0]);
    };
    expect(await clearedBy("other=1")).toEqual([]);
    expect(await clearedBy("olp_session=invalid")).toEqual(["olp_session"]);
    expect(await clearedBy("olp_signed_in=1")).toEqual(["olp_signed_in"]);
    expect(await clearedBy("olp_session=invalid; olp_signed_in=1")).toEqual(["olp_session", "olp_signed_in"]);

    // A server fault is not a verdict on the session, so it must not sign anyone out.
    process.env.AUTH_SESSION_SECRET = "too-short";
    expect(await clearedBy("olp_session=invalid; olp_signed_in=1")).toEqual([]);
  });

  it("POST /api/auth/logout rejects cross-origin and clears cookie on same-origin", async () => {
    const badRes = await logoutPost(
      new NextRequest("http://localhost:3000/api/auth/logout", {
        method: "POST",
        headers: { origin: "https://evil.com" },
      }),
    );
    expect(badRes.status).toBe(403);

    const okRes = await logoutPost(
      new NextRequest("http://localhost:3000/api/auth/logout", {
        method: "POST",
        headers: { origin: "http://localhost:3000" },
      }),
    );
    expect(okRes.status).toBe(200);
    expect(okRes.headers.get("set-cookie")).toContain(
      `${SESSION_COOKIE_NAME}=;`,
    );
    expect(okRes.headers.get("set-cookie")).toContain("Max-Age=0");
    expect(okRes.headers.getSetCookie().find((value) => value.startsWith("olp_signed_in=;"))).toContain("Max-Age=0");
  });

  it("GET /api/auth/google and /api/auth/github redirect with PKCE and sanitize next/dl", async () => {
    const gRes = await googleStart(
      new Request(
        "http://localhost:3000/api/auth/google?next=//evil.com&dl=html:../../etc/passwd",
      ),
    );
    expect(gRes.status).toBe(302);
    const gLoc = new URL(gRes.headers.get("location")!);
    expect(gLoc.origin).toBe("https://accounts.google.com");
    expect(gLoc.searchParams.get("code_challenge_method")).toBe("S256");
    expect(gRes.headers.get("set-cookie")).toContain(OAUTH_STATE_COOKIE_NAME);

    delete process.env.GITHUB_CLIENT_ID;
    const ghUnconfigured = await githubStart(
      new Request("http://localhost:3000/api/auth/github"),
    );
    expect(ghUnconfigured.status).toBe(302);
    expect(ghUnconfigured.headers.get("location")).toContain(
      "/login?error=provider_unconfigured",
    );
  });

  it("GET /api/auth/google/callback handles state mismatch, access_denied, and success", async () => {
    const mismatchRes = await googleCallback(
      new Request(
        "http://localhost:3000/api/auth/google/callback?code=abc&state=wrong",
      ),
    );
    expect(mismatchRes.status).toBe(302);
    expect(mismatchRes.headers.get("location")).toContain(
      "/login?error=invalid_state",
    );

    const now = Math.floor(Date.now() / 1000);
    const stateToken = await signOAuthStateToken(
      {
        v: 1,
        provider: "google",
        state: "state-123",
        codeVerifier: "verifier-123",
        next: "/landing-page-templates/calder",
        dl: "html:calder",
        iat: now,
        exp: now + 600,
      },
      TEST_SECRET,
    );

    const deniedRes = await googleCallback(
      new Request(
        "http://localhost:3000/api/auth/google/callback?error=access_denied",
        {
          headers: { cookie: `${OAUTH_STATE_COOKIE_NAME}=${stateToken}` },
        },
      ),
    );
    expect(deniedRes.status).toBe(302);
    expect(deniedRes.headers.get("location")).toContain(
      "/login?error=access_denied",
    );

    globalThis.fetch = vi.fn(async (input) => {
      const url = String(input);
      if (url.includes("oauth2.googleapis.com/token")) {
        return new Response(JSON.stringify({ access_token: "g-token" }), {
          status: 200,
        });
      }
      if (url.includes("openidconnect.googleapis.com/v1/userinfo")) {
        return new Response(
          JSON.stringify({
            sub: "999",
            name: "Calder User",
            email: "calder@example.com",
            picture: "https://lh3.googleusercontent.com/a/calder",
          }),
          { status: 200 },
        );
      }
      return new Response("Not Found", { status: 404 });
    }) as typeof fetch;

    const okRes = await googleCallback(
      new Request(
        "http://localhost:3000/api/auth/google/callback?code=ok-code&state=state-123",
        {
          headers: { cookie: `${OAUTH_STATE_COOKIE_NAME}=${stateToken}` },
        },
      ),
    );
    expect(okRes.status).toBe(302);
    expect(okRes.headers.get("location")).toBe(
      "http://localhost:3000/landing-page-templates/calder?olp_dl=html%3Acalder",
    );
    const setCookie = okRes.headers.get("set-cookie") ?? "";
    expect(setCookie).toContain(`${SESSION_COOKIE_NAME}=`);
    const match = /olp_session=([^;]+)/.exec(setCookie);
    expect(match).not.toBeNull();
    const verified = await verifySessionToken(match![1], TEST_SECRET);
    expect(verified?.id).toBe("google:999");
    const hint = okRes.headers.getSetCookie().find((value) => value.startsWith("olp_signed_in=1;"));
    expect(hint).toContain("Max-Age=2592000");
    expect(hint).not.toContain("HttpOnly");
  });

  it("GET /api/auth/github/callback falls back to /user/emails for private email", async () => {
    const now = Math.floor(Date.now() / 1000);
    const stateToken = await signOAuthStateToken(
      {
        v: 1,
        provider: "github",
        state: "gh-state",
        codeVerifier: "gh-verifier",
        next: "/",
        dl: "shopify:calder",
        iat: now,
        exp: now + 600,
      },
      TEST_SECRET,
    );

    globalThis.fetch = vi.fn(async (input) => {
      const url = String(input);
      if (url.includes("github.com/login/oauth/access_token")) {
        return new Response(JSON.stringify({ access_token: "gh-token" }), {
          status: 200,
        });
      }
      if (url === "https://api.github.com/user") {
        return new Response(
          JSON.stringify({
            id: 777,
            login: "octocat",
            name: null,
            email: null,
            avatar_url: "https://avatars.githubusercontent.com/u/777",
          }),
          { status: 200 },
        );
      }
      if (url === "https://api.github.com/user/emails") {
        return new Response(
          JSON.stringify([
            { email: "secondary@example.com", primary: false, verified: true },
            { email: "primary@example.com", primary: true, verified: true },
          ]),
          { status: 200 },
        );
      }
      return new Response("Not Found", { status: 404 });
    }) as typeof fetch;

    const okRes = await githubCallback(
      new Request(
        "http://localhost:3000/api/auth/github/callback?code=gh-code&state=gh-state",
        {
          headers: { cookie: `${OAUTH_STATE_COOKIE_NAME}=${stateToken}` },
        },
      ),
    );
    expect(okRes.status).toBe(302);
    expect(okRes.headers.get("location")).toBe(
      "http://localhost:3000/?olp_dl=shopify%3Acalder",
    );
    const setCookie = okRes.headers.get("set-cookie") ?? "";
    const match = /olp_session=([^;]+)/.exec(setCookie);
    const verified = await verifySessionToken(match![1], TEST_SECRET);
    expect(verified).toEqual({
      id: "github:777",
      provider: "github",
      name: "octocat",
      email: "primary@example.com",
      avatarUrl: "https://avatars.githubusercontent.com/u/777",
    });
    const hint = okRes.headers.getSetCookie().find((value) => value.startsWith("olp_signed_in=1;"));
    expect(hint).toContain("Max-Age=2592000");
    expect(hint).not.toContain("HttpOnly");
  });

  it("GET /api/auth/google and /api/auth/github redirect to canonical AUTH_URL origin without setting cookies", async () => {
    process.env.AUTH_URL = "https://www.openlanding.page";

    const gRes = await googleStart(
      new Request(
        "https://openlanding.page/api/auth/google?next=%2Fpricing&dl=html%3Acalder",
      ),
    );
    expect(gRes.status).toBe(302);
    expect(gRes.headers.get("location")).toBe(
      "https://www.openlanding.page/api/auth/google?next=%2Fpricing&dl=html%3Acalder",
    );
    expect(gRes.headers.get("cache-control")).toBe("private, no-store");
    expect(gRes.headers.get("set-cookie")).toBeNull();

    const ghRes = await githubStart(
      new Request(
        "https://openlanding.page/api/auth/github?next=%2Fpricing&dl=html%3Acalder",
      ),
    );
    expect(ghRes.status).toBe(302);
    expect(ghRes.headers.get("location")).toBe(
      "https://www.openlanding.page/api/auth/github?next=%2Fpricing&dl=html%3Acalder",
    );
    expect(ghRes.headers.get("cache-control")).toBe("private, no-store");
    expect(ghRes.headers.get("set-cookie")).toBeNull();
  });

  it("drops unverified Google email and skips unverified GitHub primary email", async () => {
    const now = Math.floor(Date.now() / 1000);
    const gState = await signOAuthStateToken(
      {
        v: 1,
        provider: "google",
        state: "g-unverified",
        codeVerifier: "v1",
        next: "/",
        dl: null,
        iat: now,
        exp: now + 600,
      },
      TEST_SECRET,
    );
    const ghState = await signOAuthStateToken(
      {
        v: 1,
        provider: "github",
        state: "gh-unverified",
        codeVerifier: "v2",
        next: "/",
        dl: null,
        iat: now,
        exp: now + 600,
      },
      TEST_SECRET,
    );

    globalThis.fetch = vi.fn(async (input) => {
      const url = String(input);
      if (url.includes("oauth2.googleapis.com/token")) {
        return new Response(JSON.stringify({ access_token: "g-tok" }), { status: 200 });
      }
      if (url.includes("openidconnect.googleapis.com/v1/userinfo")) {
        return new Response(
          JSON.stringify({
            sub: "u1",
            name: "Unverified Google",
            email: "spoof@example.com",
            email_verified: false,
          }),
          { status: 200 },
        );
      }
      if (url.includes("github.com/login/oauth/access_token")) {
        return new Response(JSON.stringify({ access_token: "gh-tok" }), { status: 200 });
      }
      if (url === "https://api.github.com/user") {
        return new Response(
          JSON.stringify({ id: 888, login: "octo", name: "Octo", email: "public-unverified@example.com" }),
          { status: 200 },
        );
      }
      if (url === "https://api.github.com/user/emails") {
        return new Response(
          JSON.stringify([
            { email: "unverified@example.com", primary: true, verified: false },
            { email: "verified-secondary@example.com", primary: false, verified: true },
          ]),
          { status: 200 },
        );
      }
      return new Response("Not Found", { status: 404 });
    }) as typeof fetch;

    const gRes = await googleCallback(
      new Request("http://localhost:3000/api/auth/google/callback?code=c&state=g-unverified", {
        headers: { cookie: `${OAUTH_STATE_COOKIE_NAME}=${gState}` },
      }),
    );
    expect(gRes.status).toBe(302);
    const gToken = /olp_session=([^;]+)/.exec(gRes.headers.get("set-cookie") ?? "")?.[1];
    expect((await verifySessionToken(gToken, TEST_SECRET))?.email).toBeNull();

    const ghRes = await githubCallback(
      new Request("http://localhost:3000/api/auth/github/callback?code=c&state=gh-unverified", {
        headers: { cookie: `${OAUTH_STATE_COOKIE_NAME}=${ghState}` },
      }),
    );
    expect(ghRes.status).toBe(302);
    const ghToken = /olp_session=([^;]+)/.exec(ghRes.headers.get("set-cookie") ?? "")?.[1];
    expect((await verifySessionToken(ghToken, TEST_SECRET))?.email).toBe("verified-secondary@example.com");
  });

  it("does not lock out OAuth login when DB persistence throws", async () => {
    vi.spyOn(usersDownloads, "persistOAuthCallbackSafe").mockRejectedValueOnce(new Error("neon down"));
    const now = Math.floor(Date.now() / 1000);
    const stateToken = await signOAuthStateToken(
      {
        v: 1,
        provider: "google",
        state: "state-db-fail",
        codeVerifier: "verifier-db-fail",
        next: "/",
        dl: null,
        iat: now,
        exp: now + 600,
      },
      TEST_SECRET,
    );
    globalThis.fetch = vi.fn(async (input) => {
      const url = String(input);
      if (url.includes("oauth2.googleapis.com/token")) {
        return new Response(JSON.stringify({ access_token: "g-tok" }), { status: 200 });
      }
      if (url.includes("openidconnect.googleapis.com/v1/userinfo")) {
        return new Response(
          JSON.stringify({ sub: "999", name: "User", email: "user@example.com", email_verified: true }),
          { status: 200 },
        );
      }
      return new Response("Not Found", { status: 404 });
    }) as typeof fetch;

    const res = await googleCallback(
      new Request("http://localhost:3000/api/auth/google/callback?code=ok&state=state-db-fail", {
        headers: { cookie: `${OAUTH_STATE_COOKIE_NAME}=${stateToken}` },
      }),
    );
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe("http://localhost:3000/");
    const token = /olp_session=([^;]+)/.exec(res.headers.get("set-cookie") ?? "")?.[1];
    expect((await verifySessionToken(token, TEST_SECRET))?.id).toBe("google:999");
  });

  it("keeps olp_oauth_state cookie under 3500 bytes even with 10KB query params", async () => {
    const huge = "a".repeat(2500);
    const res = await googleStart(
      new Request(
        `http://localhost:3000/api/auth/google?next=/templates/calder&utm_source=${huge}&utm_medium=${huge}&utm_campaign=${huge}&utm_term=${huge}`,
      ),
    );
    expect(res.status).toBe(302);
    const setCookie = res.headers.get("set-cookie") ?? "";
    const match = new RegExp(`${OAUTH_STATE_COOKIE_NAME}=([^;]+)`).exec(setCookie);
    expect(match).not.toBeNull();
    expect(Buffer.byteLength(match![1], "utf8")).toBeLessThan(3500);
  });
});
