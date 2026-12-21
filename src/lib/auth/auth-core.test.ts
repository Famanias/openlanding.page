import { afterEach, describe, expect, it } from "vitest";
import { buildDownloadGateResponse, isBrowserDocumentNavigation } from "./guard";
import { getCanonicalAuthRedirectUrl } from "./oauth";
import {
  appendDownloadResumeParam,
  mapDownloadPathToAction,
  parseDownloadAction,
  resolveDownloadTarget,
  sanitizeNextPath,
  serializeDownloadAction,
} from "./redirect";
import {
  signOAuthStateToken,
  signSessionToken,
  verifyOAuthStateToken,
  verifySessionToken,
} from "./session";
import type { AuthUser, OAuthStatePayload } from "./types";

const TEST_SECRET = "test-auth-session-secret-at-least-32-bytes-long";

const SAMPLE_USER: AuthUser = {
  id: "google:123456",
  provider: "google",
  name: "Jane Doe",
  email: "jane@example.com",
  avatarUrl: "https://lh3.googleusercontent.com/a/example",
};

describe("session crypto", () => {
  it("signs and verifies a session token round-trip", async () => {
    const now = 1_700_000_000;
    const token = await signSessionToken(SAMPLE_USER, TEST_SECRET, now);
    const verified = await verifySessionToken(token, TEST_SECRET, now + 60);
    expect(verified).toEqual(SAMPLE_USER);
  });

  it("rejects tampered signature, tampered payload, expired exp, and wrong secret", async () => {
    const now = 1_700_000_000;
    const token = await signSessionToken(SAMPLE_USER, TEST_SECRET, now);
    const [v, payload, sig] = token.split(".");

    const tamperedSig = `${v}.${payload}.${sig.slice(0, -2)}aa`;
    expect(await verifySessionToken(tamperedSig, TEST_SECRET, now)).toBeNull();

    const tamperedPayload = `${v}.${payload.slice(0, -2)}aa.${sig}`;
    expect(
      await verifySessionToken(tamperedPayload, TEST_SECRET, now),
    ).toBeNull();

    expect(
      await verifySessionToken(token, "wrong-secret-at-least-32-bytes-long", now),
    ).toBeNull();

    expect(
      await verifySessionToken(token, TEST_SECRET, now + 60 * 60 * 24 * 31),
    ).toBeNull();
  });

  it("signs and verifies OAuth state tokens", async () => {
    const now = 1_700_000_000;
    const statePayload: OAuthStatePayload = {
      v: 1,
      provider: "github",
      state: "abc123",
      codeVerifier: "verifier123",
      next: "/landing-page-templates/calder",
      dl: "html:calder",
      iat: now,
      exp: now + 600,
    };
    const token = await signOAuthStateToken(statePayload, TEST_SECRET);
    expect(await verifyOAuthStateToken(token, TEST_SECRET, now + 100)).toEqual(
      statePayload,
    );
    expect(
      await verifyOAuthStateToken(token, TEST_SECRET, now + 601),
    ).toBeNull();
  });
});

describe("redirect & download action sanitizers", () => {
  it("rejects open redirects, login loops, and control chars", () => {
    expect(sanitizeNextPath("//evil.com")).toBe("/");
    expect(sanitizeNextPath("https://evil.com")).toBe("/");
    expect(sanitizeNextPath("/\\evil.com")).toBe("/");
    expect(sanitizeNextPath("/login")).toBe("/");
    expect(sanitizeNextPath("/login?next=/")).toBe("/");
    expect(sanitizeNextPath("/api/auth/google")).toBe("/");
    expect(sanitizeNextPath("/bad\u0000path")).toBe("/");
    expect(sanitizeNextPath("/landing-page-templates/calder")).toBe(
      "/landing-page-templates/calder",
    );
    expect(sanitizeNextPath("/?q=calder#gallery")).toBe("/?q=calder#gallery");
  });

  it("validates download actions against allowlist and knownSlugs", () => {
    const known = new Set(["calder", "koji"]);
    expect(parseDownloadAction("html:calder", known)).toEqual({
      kind: "html",
      id: "calder",
    });
    expect(parseDownloadAction("wp-theme:calder", known)).toEqual({
      kind: "wp-theme",
      id: "calder",
    });
    expect(parseDownloadAction("elementor:calder", known)).toEqual({
      kind: "elementor",
      id: "calder",
    });
    expect(parseDownloadAction("shopify:calder", known)).toEqual({
      kind: "shopify",
      id: "calder",
    });
    expect(parseDownloadAction("community:abc_123", known)).toEqual({
      kind: "community",
      id: "abc_123",
    });

    expect(parseDownloadAction("html:../etc/passwd", known)).toBeNull();
    expect(parseDownloadAction("evil:calder", known)).toBeNull();
    expect(parseDownloadAction("html:unknown", known)).toBeNull();
    expect(serializeDownloadAction({ kind: "html", id: "calder" })).toBe(
      "html:calder",
    );
  });

  it("appends olp_dl while preserving query and hash", () => {
    expect(
      appendDownloadResumeParam("/?q=calder#gallery", "html:calder"),
    ).toBe("/?q=calder&olp_dl=html%3Acalder#gallery");
  });

  it("maps download paths and resolves targets", () => {
    expect(mapDownloadPathToAction("/api/downloads/calder")).toEqual({
      dl: "html:calder",
      fallbackNext: "/landing-page-templates/calder",
    });
    expect(mapDownloadPathToAction("/downloads/calder.html")).toEqual({
      dl: "html:calder",
      fallbackNext: "/landing-page-templates/calder",
    });
    expect(
      resolveDownloadTarget({ kind: "html", id: "calder" }),
    ).toEqual({
      href: "/api/downloads/calder",
      filename: "calder.html",
      label: "Standalone HTML",
    });
    expect(
      resolveDownloadTarget({ kind: "elementor", id: "calder" }),
    ).toMatchObject({
      href: "/api/wordpress/calder/elementor?download=1",
      filename: "calder-elementor.json",
    });
  });
});

describe("download gate guard", () => {
  it("returns 401 JSON for HEAD, curl, and cors fetch", async () => {
    const headReq = new Request("http://localhost:3000/api/downloads/calder", {
      method: "HEAD",
    });
    expect(isBrowserDocumentNavigation(headReq)).toBe(false);
    const headRes = buildDownloadGateResponse(headReq);
    expect(headRes.status).toBe(401);
    expect(headRes.headers.get("cache-control")).toBe("private, no-store");
    expect(headRes.headers.get("vary")).toBe("Cookie");
    expect(headRes.headers.get("x-robots-tag")).toBe("noindex, nofollow");

    const curlReq = new Request("http://localhost:3000/api/downloads/calder", {
      method: "GET",
      headers: { accept: "*/*" },
    });
    expect(buildDownloadGateResponse(curlReq).status).toBe(401);

    const corsReq = new Request("http://localhost:3000/api/downloads/calder", {
      method: "GET",
      headers: { accept: "text/html", "sec-fetch-mode": "cors" },
    });
    expect(buildDownloadGateResponse(corsReq).status).toBe(401);
  });

  it("returns 302 redirect to /login for browser document navigation", () => {
    const navReq = new Request("http://localhost:3000/api/downloads/calder", {
      method: "GET",
      headers: {
        accept: "text/html,application/xhtml+xml",
        "sec-fetch-mode": "navigate",
      },
    });
    expect(isBrowserDocumentNavigation(navReq)).toBe(true);
    const res = buildDownloadGateResponse(navReq);
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe(
      "http://localhost:3000/login?next=%2Flanding-page-templates%2Fcalder&dl=html%3Acalder",
    );
    expect(res.headers.get("cache-control")).toBe("private, no-store");
    expect(res.headers.get("vary")).toBe("Cookie");
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });
});

describe("getCanonicalAuthRedirectUrl", () => {
  const originalAuthUrl = process.env.AUTH_URL;

  afterEach(() => {
    if (originalAuthUrl === undefined) {
      delete process.env.AUTH_URL;
    } else {
      process.env.AUTH_URL = originalAuthUrl;
    }
  });

  it("returns null when origins match or AUTH_URL is unset", () => {
    delete process.env.AUTH_URL;
    expect(
      getCanonicalAuthRedirectUrl(
        new Request("https://openlanding.page/api/auth/google?next=/"),
      ),
    ).toBeNull();

    process.env.AUTH_URL = "https://www.openlanding.page";
    expect(
      getCanonicalAuthRedirectUrl(
        new Request("https://www.openlanding.page/api/auth/google?next=/"),
      ),
    ).toBeNull();
  });

  it("returns canonical URL preserving query params on origin mismatch", () => {
    process.env.AUTH_URL = "https://www.openlanding.page";
    expect(
      getCanonicalAuthRedirectUrl(
        new Request(
          "https://openlanding.page/api/auth/google?next=%2Fpricing&dl=html%3Acalder",
        ),
      ),
    ).toBe(
      "https://www.openlanding.page/api/auth/google?next=%2Fpricing&dl=html%3Acalder",
    );

    process.env.AUTH_URL = "http://localhost:3000";
    expect(
      getCanonicalAuthRedirectUrl(
        new Request("http://127.0.0.1:3000/api/auth/github?next=%2F"),
      ),
    ).toBe("http://localhost:3000/api/auth/github?next=%2F");
  });

  it("respects x-forwarded-host and x-forwarded-proto", () => {
    process.env.AUTH_URL = "https://www.openlanding.page";
    expect(
      getCanonicalAuthRedirectUrl(
        new Request("http://127.0.0.1:3000/api/auth/google?next=/", {
          headers: {
            "x-forwarded-host": "www.openlanding.page, proxy.internal",
            "x-forwarded-proto": "https, http",
          },
        }),
      ),
    ).toBeNull();

    expect(
      getCanonicalAuthRedirectUrl(
        new Request("http://127.0.0.1:3000/api/auth/google?next=/", {
          headers: {
            "x-forwarded-host": "openlanding.page",
            "x-forwarded-proto": "https",
          },
        }),
      ),
    ).toBe("https://www.openlanding.page/api/auth/google?next=/");
  });
});
