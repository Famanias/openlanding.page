import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, getAuthSessionSecret, signSessionToken } from "./auth/session";
import { Redis } from "@upstash/redis";
import { MemoryAnalyticsStore } from "./analytics/store";
import * as usersDownloads from "./db/users-downloads";
import { DOWNLOADS_KEY, MemoryDownloadStore, UpstashDownloadStore, handleDownloadTrack } from "./downloads";
import { TEMPLATES } from "../app/(index)/data/templates";

const state = vi.hoisted(() => ({
  store: undefined as unknown,
  analyticsStore: undefined as unknown,
  secret: "test-download-secret-thirty-two-bytes",
}));
vi.mock("./downloads", async (load) => {
  const actual = await load<typeof import("./downloads")>();
  return { ...actual, getDownloadRuntime: () => ({ store: state.store, secret: state.secret }) };
});
vi.mock("./analytics/store", async (load) => {
  const actual = await load<typeof import("./analytics/store")>();
  return {
    ...actual,
    getAnalyticsRuntime: () => ({ store: state.analyticsStore, secret: state.secret }),
  };
});
vi.mock("next/server", async (load) => ({ ...await load<typeof import("next/server")>(), connection: vi.fn(async () => {}) }));
import { GET as publicDownloads } from "../app/api/downloads/route";
import { GET as publicRecentDownloads } from "../app/api/downloads/recent/route";
import {
  GET as getDownloadRoute,
  HEAD as headDownloadRoute,
  POST as trackDownloadRoute,
} from "../app/api/downloads/[slug]/route";

const downloadable = TEMPLATES.filter((t) => t.hasDownload);
function postRequest(slug = "koji", origin: string | null = "https://gallery.test") {
  return new NextRequest(`https://gallery.test/api/downloads/${slug}`, {
    method: "POST",
    headers: origin ? { origin } : {},
  });
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

describe("download tracking", () => {
  it("supports seeded initial counts in MemoryDownloadStore and increments from them", async () => {
    const store = new MemoryDownloadStore({ cullet: 2 });
    expect(await store.counts(["cullet", "koji"])).toEqual({ cullet: 2, koji: 0 });
    expect(await store.increment("cullet")).toBe(3);
  });
  it("increments and reads download counts in a single Redis hash", async () => {
    const redis = new Redis({ url: "https://example.test", token: "test", enableAutoPipelining: false });
    const store = new UpstashDownloadStore(redis);
    const hincrby = vi.spyOn(redis, "hincrby").mockResolvedValue(4);
    const hgetall = vi.spyOn(redis, "hgetall").mockResolvedValue({ koji: "4" });

    expect(await store.increment("koji")).toBe(4);
    expect(hincrby).toHaveBeenCalledExactlyOnceWith(DOWNLOADS_KEY, "koji", 1);
    expect(await store.counts(["koji", "orrery"])).toEqual({ koji: 4, orrery: 0 });
    expect(hgetall).toHaveBeenCalledExactlyOnceWith(DOWNLOADS_KEY);
  });

  it("returns public cached counts for downloadable templates and 503 on storage errors", async () => {
    const store = new MemoryDownloadStore();
    state.store = store;
    await store.increment("koji");

    const response = await publicDownloads();
    expect(response.headers.get("Cache-Control")).toBe("public, max-age=60, s-maxage=300, stale-while-revalidate=600");
    const body = await response.json();
    expect(Object.keys(body)).toHaveLength(downloadable.length);
    expect(body.koji).toBe(1);

    vi.spyOn(store, "counts").mockRejectedValue(new Error("redis secret detail"));
    const failed = await publicDownloads();
    expect(failed.status).toBe(503);
    expect(failed.headers.get("Cache-Control")).toBe("private, no-store");
    expect(await failed.text()).not.toContain("redis secret detail");
  });

  it("rejects unknown slugs, missing/hostile origins, and enforces daily per-template rate limits", async () => {
    vi.stubEnv("VERCEL", "");
    const store = new MemoryDownloadStore();
    state.store = store;
    const valid = new Set(["koji"]);

    const postRequest = (slug: string, origin: string | null = "https://openlanding.page", ip = "198.51.100.1", query = "") =>
      new NextRequest(`https://openlanding.page/api/downloads/${slug}${query}`, {
        method: "POST",
        headers: origin !== null ? { "x-forwarded-for": ip, origin } : { "x-forwarded-for": ip },
      });

    const token = await signSessionToken(
      { id: "google:1", provider: "google", name: "Test", email: null, avatarUrl: null },
      getAuthSessionSecret(),
    );
    const authPostRequest = (slug: string) =>
      new NextRequest(`https://openlanding.page/api/downloads/${slug}`, {
        method: "POST",
        headers: { "x-forwarded-for": "198.51.100.1", origin: "https://openlanding.page", cookie: `${SESSION_COOKIE_NAME}=${token}` },
      });

    expect((await trackDownloadRoute(postRequest("koji"), { params: Promise.resolve({ slug: "koji" }) })).status).toBe(401);
    expect((await handleDownloadTrack(postRequest("unknown"), "unknown", valid, store, state.secret)).status).toBe(404);
    expect((await handleDownloadTrack(postRequest("koji", null), "koji", valid, store, state.secret)).status).toBe(403);
    expect((await handleDownloadTrack(postRequest("koji", "https://evil.test"), "koji", valid, store, state.secret)).status).toBe(403);

    for (let i = 1; i <= 3; i++) {
      const ok = await trackDownloadRoute(authPostRequest("koji"), { params: Promise.resolve({ slug: "koji" }) });
      expect(ok.status).toBe(200);
      expect(ok.headers.get("Cache-Control")).toBe("private, no-store");
      expect(ok.headers.get("Set-Cookie")).toMatch(/^olp_fresh_downloads=koji\.[a-f0-9]{16}; Path=\/; Expires=[^;]+; Max-Age=1200; Secure; SameSite=lax$/);
      expect(await ok.json()).toEqual({ slug: "koji", count: i });
    }

    const limited = await trackDownloadRoute(authPostRequest("koji"), { params: Promise.resolve({ slug: "koji" }) });
    expect(limited.status).toBe(429);
    expect(limited.headers.get("Retry-After")).toBeTruthy();
    expect(limited.headers.get("Set-Cookie")).toBeNull();
    expect((await store.counts(["koji"])).koji).toBe(3);
  });

  it("records html_download AI attribution in one request while ignoring invalid ai_source params", async () => {
    vi.stubEnv("VERCEL", "");
    const store = new MemoryDownloadStore();
    const analyticsStore = new MemoryAnalyticsStore();
    state.store = store;
    state.analyticsStore = analyticsStore;

    const token = await signSessionToken(
      { id: "google:1", provider: "google", name: "Test", email: null, avatarUrl: null },
      getAuthSessionSecret(),
    );
    const reqAi = new NextRequest("https://gallery.test/api/downloads/koji?ai_source=chatgpt", {
      method: "POST",
      headers: { origin: "https://gallery.test", cookie: `${SESSION_COOKIE_NAME}=${token}` },
    });
    const resAi = await trackDownloadRoute(reqAi, { params: Promise.resolve({ slug: "koji" }) });
    expect(resAi.status).toBe(200);
    expect(analyticsStore.getEventCount("html_download:chatgpt")).toBe(1);
    expect(analyticsStore.getSlugCount("koji:html_download")).toBe(1);

    const reqInvalid = new NextRequest("https://gallery.test/api/downloads/koji?ai_source=evil", {
      method: "POST",
      headers: { origin: "https://gallery.test", cookie: `${SESSION_COOKIE_NAME}=${token}` },
    });
    const resInvalid = await trackDownloadRoute(reqInvalid, {
      params: Promise.resolve({ slug: "koji" }),
    });
    expect(resInvalid.status).toBe(200);
    expect(analyticsStore.getEventCount("html_download:direct")).toBe(1);
    expect((await store.counts(["koji"])).koji).toBe(2);
  });

  it("extracts the first IP from comma-separated x-vercel-forwarded-for on Vercel", async () => {
    vi.stubEnv("VERCEL", "1");
    const store = new MemoryDownloadStore();
    const valid = new Set(["koji"]);
    const okReq = new NextRequest("https://gallery.test/api/downloads/koji", {
      method: "POST",
      headers: {
        origin: "https://gallery.test",
        "x-vercel-forwarded-for": "203.0.113.1, 198.51.100.2",
      },
    });
    expect((await handleDownloadTrack(okReq, "koji", valid, store, state.secret)).status).toBe(200);

    const badReq = new NextRequest("https://gallery.test/api/downloads/koji", {
      method: "POST",
      headers: {
        origin: "https://gallery.test",
        "x-vercel-forwarded-for": "not-an-ip, 198.51.100.2",
      },
    });
    expect((await handleDownloadTrack(badReq, "koji", valid, store, state.secret)).status).toBe(503);
  });

  it("does not increment counts or analytics for local/dev download requests", async () => {
    vi.stubEnv("VERCEL", "");
    const store = new MemoryDownloadStore({ cinder: 0 });
    const analyticsStore = new MemoryAnalyticsStore();
    state.store = store;
    state.analyticsStore = analyticsStore;

    const token = await signSessionToken(
      { id: "google:1", provider: "google", name: "Test", email: null, avatarUrl: null },
      getAuthSessionSecret(),
    );
    const req = new NextRequest("http://localhost:3000/api/downloads/cinder", {
      method: "POST",
      headers: { origin: "http://localhost:3000", cookie: `${SESSION_COOKIE_NAME}=${token}` },
    });
    const res = await trackDownloadRoute(req, { params: Promise.resolve({ slug: "cinder" }) });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ slug: "cinder", count: 0, tracked: false });
    expect((await store.counts(["cinder"])).cinder).toBe(0);
    expect(analyticsStore.getSlugCount("cinder:html_download")).toBe(0);
  });
});

describe("auth-gated GET/HEAD /api/downloads/[slug]", () => {
  const tempDirs: string[] = [];

  afterEach(() => {
    while (tempDirs.length > 0) {
      rmSync(tempDirs.pop()!, { recursive: true, force: true });
    }
  });

  async function makeSessionCookie(userId = "google:dl-user-1") {
    const token = await signSessionToken(
      { id: userId, provider: "google", name: "Downloader", email: null, avatarUrl: null },
      getAuthSessionSecret(),
    );
    return `${SESSION_COOKIE_NAME}=${token}`;
  }

  it("blocks unauthenticated HEAD and GET API requests with 401 and noindex headers", async () => {
    const headReq = new NextRequest("https://gallery.test/api/downloads/calder", {
      method: "HEAD",
    });
    const headRes = await headDownloadRoute(headReq, {
      params: Promise.resolve({ slug: "calder" }),
    });
    expect(headRes.status).toBe(401);
    expect(headRes.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(headRes.headers.get("cache-control")).toBe("private, no-store");
    expect(headRes.headers.get("vary")).toBe("Cookie");

    const getReq = new NextRequest("https://gallery.test/api/downloads/calder", {
      method: "GET",
      headers: { accept: "*/*" },
    });
    const getRes = await getDownloadRoute(getReq, {
      params: Promise.resolve({ slug: "calder" }),
    });
    expect(getRes.status).toBe(401);
    expect(getRes.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(getRes.headers.get("cache-control")).toBe("private, no-store");
    expect(getRes.headers.get("vary")).toBe("Cookie");
    expect(await getRes.json()).toMatchObject({
      code: "AUTH_REQUIRED",
      loginUrl: "/login?next=%2Flanding-page-templates%2Fcalder&dl=html%3Acalder",
    });
  });

  it("redirects unauthenticated browser navigation to /login with next and dl params", async () => {
    const navReq = new NextRequest("https://gallery.test/api/downloads/calder", {
      method: "GET",
      headers: {
        accept: "text/html,application/xhtml+xml",
        "sec-fetch-mode": "navigate",
      },
    });
    const navRes = await getDownloadRoute(navReq, {
      params: Promise.resolve({ slug: "calder" }),
    });
    expect(navRes.status).toBe(302);
    expect(navRes.headers.get("location")).toBe(
      "https://gallery.test/login?next=%2Flanding-page-templates%2Fcalder&dl=html%3Acalder",
    );
    expect(navRes.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });

  it("returns 404 with noindex headers for invalid or unknown slugs when authenticated", async () => {
    const cookie = await makeSessionCookie();
    state.store = new MemoryDownloadStore();

    for (const badSlug of ["../etc", "calder.html", "nonexistent-template"]) {
      const req = new NextRequest(`http://localhost:3000/api/downloads/${encodeURIComponent(badSlug)}`, {
        method: "GET",
        headers: { cookie },
      });
      const res = await getDownloadRoute(req, {
        params: Promise.resolve({ slug: badSlug }),
      });
      expect(res.status).toBe(404);
      expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      expect(res.headers.get("cache-control")).toBe("private, no-store");

      const headRes = await headDownloadRoute(
        new NextRequest(`http://localhost:3000/api/downloads/${encodeURIComponent(badSlug)}`, {
          method: "HEAD",
          headers: { cookie },
        }),
        { params: Promise.resolve({ slug: badSlug }) },
      );
      expect(headRes.status).toBe(404);
      expect(headRes.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    }
  });

  it("streams local HTML file in local mode for HEAD and GET with required headers", async () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), "olp-route-local-"));
    tempDirs.push(dir);
    const html = "<!doctype html><html><body><h1>Calder Local</h1></body></html>";
    writeFileSync(path.join(dir, "calder.html"), html, "utf8");

    vi.stubEnv("VERCEL", "");
    vi.stubEnv("DOWNLOADS_STORAGE_MODE", "local");
    vi.stubEnv("DOWNLOADS_LOCAL_DIR", dir);
    state.store = new MemoryDownloadStore();
    const cookie = await makeSessionCookie();

    const headRes = await headDownloadRoute(
      new NextRequest("http://localhost:3000/api/downloads/calder", {
        method: "HEAD",
        headers: { cookie },
      }),
      { params: Promise.resolve({ slug: "calder" }) },
    );
    expect(headRes.status).toBe(200);
    expect(headRes.headers.get("content-length")).toBe(String(Buffer.byteLength(html)));
    expect(headRes.headers.get("content-disposition")).toBe('attachment; filename="calder.html"');
    expect(headRes.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(headRes.headers.get("cache-control")).toBe("private, no-store");

    const getRes = await getDownloadRoute(
      new NextRequest("http://localhost:3000/api/downloads/calder", {
        method: "GET",
        headers: { cookie },
      }),
      { params: Promise.resolve({ slug: "calder" }) },
    );
    expect(getRes.status).toBe(200);
    expect(getRes.headers.get("content-type")).toBe("text/html; charset=utf-8");
    expect(getRes.headers.get("content-disposition")).toBe('attachment; filename="calder.html"');
    expect(getRes.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(await getRes.text()).toBe(html);
  });

  it("returns 200 on HEAD and 302 presigned redirect on GET in r2 mode", async () => {
    vi.stubEnv("VERCEL", "");
    vi.stubEnv("DOWNLOADS_STORAGE_MODE", "r2");
    vi.stubEnv("R2_ACCOUNT_ID", "acct999");
    vi.stubEnv("R2_ACCESS_KEY_ID", "key999");
    vi.stubEnv("R2_SECRET_ACCESS_KEY", "secret999");
    vi.stubEnv("R2_BUCKET", "openlanding-downloads-private");

    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(null, { status: 200, headers: { "content-length": "9001" } }),
      )
      .mockResolvedValueOnce(new Response(null, { status: 404 }))
      .mockResolvedValueOnce(
        new Response(null, { status: 200, headers: { "content-length": "9001" } }),
      );

    state.store = new MemoryDownloadStore();
    const cookie = await makeSessionCookie();

    const headOk = await headDownloadRoute(
      new NextRequest("https://gallery.test/api/downloads/calder", {
        method: "HEAD",
        headers: { cookie },
      }),
      { params: Promise.resolve({ slug: "calder" }) },
    );
    expect(headOk.status).toBe(200);
    expect(headOk.headers.get("content-length")).toBe("9001");
    expect(headOk.headers.get("location")).toBeNull();
    expect(headOk.headers.get("x-robots-tag")).toBe("noindex, nofollow");

    const headMissing = await headDownloadRoute(
      new NextRequest("https://gallery.test/api/downloads/calder", {
        method: "HEAD",
        headers: { cookie },
      }),
      { params: Promise.resolve({ slug: "calder" }) },
    );
    expect(headMissing.status).toBe(404);

    const getRedirect = await getDownloadRoute(
      new NextRequest("https://gallery.test/api/downloads/calder", {
        method: "GET",
        headers: { cookie },
      }),
      { params: Promise.resolve({ slug: "calder" }) },
    );
    expect(getRedirect.status).toBe(302);
    const location = getRedirect.headers.get("location") ?? "";
    expect(location).toContain("https://acct999.r2.cloudflarestorage.com/openlanding-downloads-private/downloads/calder.html");
    expect(location).toContain("X-Amz-Signature=");
    expect(getRedirect.headers.get("content-disposition")).toBe('attachment; filename="calder.html"');
    expect(getRedirect.headers.get("referrer-policy")).toBe("no-referrer");
    expect(getRedirect.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(fetchSpy).toHaveBeenCalledTimes(3);
  });

  it("enforces per-user 30/min burst rate limit on non-local GET", async () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), "olp-rate-"));
    tempDirs.push(dir);
    writeFileSync(path.join(dir, "calder.html"), "<h1>Calder</h1>", "utf8");

    vi.stubEnv("VERCEL", "");
    vi.stubEnv("DOWNLOADS_STORAGE_MODE", "local");
    vi.stubEnv("DOWNLOADS_LOCAL_DIR", dir);
    state.store = new MemoryDownloadStore();
    const cookie = await makeSessionCookie("google:burst-user");

    for (let i = 0; i < 30; i += 1) {
      const res = await getDownloadRoute(
        new NextRequest("https://gallery.test/api/downloads/calder", {
          method: "GET",
          headers: { cookie },
        }),
        { params: Promise.resolve({ slug: "calder" }) },
      );
      expect(res.status).toBe(200);
    }

    const limited = await getDownloadRoute(
      new NextRequest("https://gallery.test/api/downloads/calder", {
        method: "GET",
        headers: { cookie },
      }),
      { params: Promise.resolve({ slug: "calder" }) },
    );
    expect(limited.status).toBe(429);
    expect(limited.headers.get("retry-after")).toBeTruthy();
    expect(limited.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });

  it("fails closed with sanitized 503 on Vercel when R2 config is missing", async () => {
    vi.stubEnv("VERCEL", "1");
    vi.stubEnv("AUTH_SESSION_SECRET", "prod-test-secret-with-at-least-32-bytes");
    vi.stubEnv("R2_ACCOUNT_ID", "");
    vi.stubEnv("R2_ACCESS_KEY_ID", "");
    vi.stubEnv("R2_SECRET_ACCESS_KEY", "");
    vi.stubEnv("R2_BUCKET", "");
    vi.stubEnv("DOWNLOADS_STORAGE_MODE", "");
    state.store = new MemoryDownloadStore();

    const cookie = await makeSessionCookie("google:prod-user");
    const res = await getDownloadRoute(
      new NextRequest("https://www.openlanding.page/api/downloads/calder", {
        method: "GET",
        headers: { cookie },
      }),
      { params: Promise.resolve({ slug: "calder" }) },
    );
    expect(res.status).toBe(503);
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    const text = await res.text();
    expect(text).toContain("temporarily unavailable");
    expect(text).not.toContain("R2_");
  });

  it("records DB persistence on GET only (not HEAD/POST) and never blocks downloads on DB failure", async () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), "olp-db-persist-"));
    tempDirs.push(dir);
    writeFileSync(path.join(dir, "calder.html"), "<h1>Calder</h1>", "utf8");

    vi.stubEnv("VERCEL", "");
    vi.stubEnv("DOWNLOADS_STORAGE_MODE", "local");
    vi.stubEnv("DOWNLOADS_LOCAL_DIR", dir);
    state.store = new MemoryDownloadStore();
    const persistSpy = vi
      .spyOn(usersDownloads, "persistDownloadAndSyncSafe")
      .mockResolvedValueOnce(undefined);

    const cookie = await makeSessionCookie("google:db-user");

    const headRes = await headDownloadRoute(
      new NextRequest("http://localhost:3000/api/downloads/calder", {
        method: "HEAD",
        headers: { cookie },
      }),
      { params: Promise.resolve({ slug: "calder" }) },
    );
    expect(headRes.status).toBe(200);
    expect(persistSpy).not.toHaveBeenCalled();

    const postRes = await trackDownloadRoute(
      new NextRequest("http://localhost:3000/api/downloads/calder", {
        method: "POST",
        headers: { origin: "http://localhost:3000", cookie },
      }),
      { params: Promise.resolve({ slug: "calder" }) },
    );
    expect(postRes.status).toBe(200);
    expect(persistSpy).not.toHaveBeenCalled();

    const getRes = await getDownloadRoute(
      new NextRequest("http://localhost:3000/api/downloads/calder", {
        method: "GET",
        headers: { cookie },
      }),
      { params: Promise.resolve({ slug: "calder" }) },
    );
    expect(getRes.status).toBe(200);
    expect(persistSpy).toHaveBeenCalledTimes(1);
    expect(persistSpy.mock.calls[0]?.[0]).toMatchObject({
      templateSlug: "calder",
      kind: "html",
    });
  });
});

describe("GET /api/downloads/recent", () => {
  it("returns public cached ISO timestamps with nosniff and zero PII", async () => {
    const spy = vi
      .spyOn(usersDownloads, "getLastDownloadedBySlug")
      .mockResolvedValueOnce({ orrery: "2026-12-22T10:15:30.000Z" });

    const response = await publicRecentDownloads();
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe(
      "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
    );
    expect(response.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(await response.json()).toEqual({ orrery: "2026-12-22T10:15:30.000Z" });

    const passedSlugs = spy.mock.calls[0]?.[0];
    expect(passedSlugs).toBeInstanceOf(Set);
    expect(passedSlugs?.has("orrery")).toBe(true);
  });

  it("returns 200 {} with public cache headers when DATABASE_URL is unset", async () => {
    vi.spyOn(usersDownloads, "getLastDownloadedBySlug").mockResolvedValueOnce({});

    const response = await publicRecentDownloads();
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe(
      "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
    );
    expect(response.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(await response.json()).toEqual({});
  });

  it("returns 503 with private no-store and sanitized message when Neon throws", async () => {
    vi.spyOn(usersDownloads, "getLastDownloadedBySlug").mockRejectedValueOnce(
      new Error("postgresql://secret:pass@db.example/main timeout"),
    );

    const response = await publicRecentDownloads();
    expect(response.status).toBe(503);
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    const body = await response.text();
    expect(body).toContain("Recent download times are temporarily unavailable.");
    expect(body).not.toContain("postgresql://");
    expect(body).not.toContain("secret:pass");
  });
});
