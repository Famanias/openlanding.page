import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { signSessionToken } from "../src/lib/auth/session";
import * as downloads from "../src/lib/db/users-downloads";
import { serveGated, type GatedKind } from "./gated";

const SECRET = "test-auth-session-secret-at-least-32-bytes-long";
const assets = { fetch: vi.fn(async (input: Request | URL) => new Response(`file ${(input as URL).pathname}`)) };
let record: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  vi.stubEnv("AUTH_SESSION_SECRET", SECRET);
  record = vi.spyOn(downloads, "persistDownloadAndSyncSafe").mockResolvedValue(undefined as never);
  assets.fetch.mockClear();
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

async function ask(kind: GatedKind, slug: string, signedIn: boolean, path = "https://x.test/api/shopify/calder/bundle") {
  const token = signedIn
    ? await signSessionToken({ id: "google:1", provider: "google", name: "Ada", email: null, avatarUrl: null }, SECRET) : "";
  return serveGated(new Request(path, { headers: { cookie: `olp_session=${token}` } }), kind, slug, assets, "random");
}

describe("serveGated", () => {
  it("refuses a visitor who is not signed in and never touches the file", async () => {
    const response = await ask("shopify", "calder", false);
    expect(response.status).toBe(401);
    expect((await response.json()).code).toBe("AUTH_REQUIRED");
    expect(assets.fetch).not.toHaveBeenCalled();
    expect(record).not.toHaveBeenCalled();
  });
  it("hands out the file privately and records the download", async () => {
    const response = await ask("shopify", "CALDER", true);
    expect(await response.text()).toBe("file /_gated/random/shopify/calder.zip");
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(response.headers.get("content-disposition")).toBe('attachment; filename="openlanding-calder-shopify.zip"');
    expect(record).toHaveBeenCalledWith(expect.objectContaining({ templateSlug: "calder", kind: "shopify" }));
  });
  it("records Elementor only when a download is asked for", async () => {
    const view = await ask("elementor", "calder", true, "https://x.test/api/wordpress/calder/elementor");
    expect(view.headers.get("content-disposition")).toBeNull();
    expect(record).not.toHaveBeenCalled();
    await ask("elementor", "calder", true, "https://x.test/api/wordpress/calder/elementor?download=1");
    expect(record).toHaveBeenCalledTimes(1);
  });
  it("answers 404 for an unknown template and fails loudly when a built file is missing", async () => {
    expect((await ask("wp-theme", "../secret", true)).status).toBe(404);
    assets.fetch.mockResolvedValueOnce(new Response(null, { status: 404 }));
    await expect(ask("wp-theme", "calder", true)).rejects.toThrow(/missing/);
  });
});
