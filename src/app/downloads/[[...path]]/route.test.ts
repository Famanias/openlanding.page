import { describe, expect, it, vi } from "vitest";

vi.mock("next/server", async (load) => ({
  ...(await load<typeof import("next/server")>()),
  connection: vi.fn(async () => {}),
}));

import { GET, HEAD } from "./route";

describe("legacy /downloads/[[...path]] route", () => {
  it("returns 404 with noindex, private no-store, and nosniff headers for GET", async () => {
    const res = await GET();
    expect(res.status).toBe(404);
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(res.headers.get("cache-control")).toBe("private, no-store");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(await res.json()).toEqual({ error: "Not found." });
  });

  it("returns empty 404 with required headers for HEAD", async () => {
    const res = await HEAD();
    expect(res.status).toBe(404);
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(res.headers.get("cache-control")).toBe("private, no-store");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(await res.text()).toBe("");
  });
});
