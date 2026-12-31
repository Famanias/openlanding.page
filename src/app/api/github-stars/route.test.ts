import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ cacheLife: vi.fn() }));
vi.mock("next/server", async (load) => ({
  ...(await load<typeof import("next/server")>()),
  connection: vi.fn(async () => {}),
}));

import { GET } from "./route";

describe("/api/github-stars route", () => {
  const originalToken = process.env.GITHUB_TOKEN;

  afterEach(() => {
    if (originalToken === undefined) delete process.env.GITHUB_TOKEN;
    else process.env.GITHUB_TOKEN = originalToken;
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("returns the repository star count with public caching headers and omits Authorization when GITHUB_TOKEN is unset", async () => {
    delete process.env.GITHUB_TOKEN;
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ stargazers_count: 128 }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toBe("public, max-age=300, s-maxage=900, stale-while-revalidate=3600");
    expect(await res.json()).toEqual({ stars: 128 });

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.github.com/repos/Famanias/openlanding.page");
    const headers = new Headers(init.headers);
    expect(headers.get("Accept")).toBe("application/vnd.github+json");
    expect(headers.get("User-Agent")).toBe("openlanding.page");
    expect(headers.get("Authorization")).toBeNull();
  });

  it("sends a trimmed Authorization Bearer header when GITHUB_TOKEN is set", async () => {
    process.env.GITHUB_TOKEN = "  ghp_test_token_123  ";
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ stargazers_count: 26 }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const res = await GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ stars: 26 });

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const headers = new Headers(init.headers);
    expect(headers.get("Accept")).toBe("application/vnd.github+json");
    expect(headers.get("User-Agent")).toBe("openlanding.page");
    expect(headers.get("Authorization")).toBe("Bearer ghp_test_token_123");
  });

  it("omits Authorization header when GITHUB_TOKEN is blank whitespace", async () => {
    process.env.GITHUB_TOKEN = "   \t\n  ";
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ stargazers_count: 26 }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const res = await GET();
    expect(res.status).toBe(200);
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(new Headers(init.headers).get("Authorization")).toBeNull();
  });

  it("returns 503 no-store when GitHub returns an invalid payload", async () => {
    for (const payload of [{ stargazers_count: -1 }, { stargazers_count: "128" }, {}]) {
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue(
          new Response(JSON.stringify(payload), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          }),
        ),
      );

      const res = await GET();
      expect(res.status).toBe(503);
      expect(res.headers.get("Cache-Control")).toBe("no-store");
    }
  });

  it("returns 503 no-store on upstream errors or network failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("rate limited", { status: 403 })));
    const forbidden = await GET();
    expect(forbidden.status).toBe(503);
    expect(forbidden.headers.get("Cache-Control")).toBe("no-store");

    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("timeout")));
    const failed = await GET();
    expect(failed.status).toBe(503);
    expect(failed.headers.get("Cache-Control")).toBe("no-store");
  });
});
