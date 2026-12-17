import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, getAuthSessionSecret, signSessionToken } from "./auth/session";
import { Redis } from "@upstash/redis";
import { MemoryAnalyticsStore } from "./analytics/store";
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
import { POST as trackDownloadRoute } from "../app/api/downloads/[slug]/route";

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
    expect(response.headers.get("Cache-Control")).toBe("public, s-maxage=30, stale-while-revalidate=60");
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
      expect(await ok.json()).toEqual({ slug: "koji", count: i });
    }

    const limited = await trackDownloadRoute(authPostRequest("koji"), { params: Promise.resolve({ slug: "koji" }) });
    expect(limited.status).toBe(429);
    expect(limited.headers.get("Retry-After")).toBeTruthy();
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
