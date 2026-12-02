import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ cacheLife: vi.fn() }));
vi.mock("next/server", async (load) => ({
  ...(await load<typeof import("next/server")>()),
  connection: vi.fn(async () => {}),
}));

import { GET } from "./route";

describe("/api/github-stars route", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("returns the repository star count with public caching headers", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ stargazers_count: 128 }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toContain("public, max-age=300");
    expect(await res.json()).toEqual({ stars: 128 });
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
