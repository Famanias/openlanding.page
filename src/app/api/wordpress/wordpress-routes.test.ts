import JSZip from "jszip";
import { afterEach, describe, expect, it, vi } from "vitest";
import * as usersDownloads from "../../../lib/db/users-downloads";
import {
  SESSION_COOKIE_NAME,
  getAuthSessionSecret,
  signSessionToken,
} from "../../../lib/auth/session";
import { GET as getPrompt } from "./[slug]/prompt/route";
import { GET as getElementor } from "./[slug]/elementor/route";
import { GET as getTheme } from "./[slug]/theme/route";

async function authHeaders() {
  const token = await signSessionToken(
    { id: "google:1", provider: "google", name: "Test", email: null, avatarUrl: null },
    getAuthSessionSecret(),
  );
  return { cookie: `${SESSION_COOKIE_NAME}=${token}` };
}

const ctx = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("/api/wordpress/[slug] routes", () => {
  it("serves Block Theme and Elementor Markdown prompts with cache headers", async () => {
    const wpRes = await getPrompt(new Request("http://localhost/api/wordpress/calder/prompt"), ctx("calder"));
    expect(wpRes.status).toBe(200);
    expect(wpRes.headers.get("content-type")).toContain("text/markdown");
    expect(wpRes.headers.get("cache-control")).toBe("public, max-age=3600, s-maxage=86400");
    expect(wpRes.headers.get("x-content-type-options")).toBe("nosniff");
    expect(await wpRes.text()).toContain("theme.json");

    const elRes = await getPrompt(
      new Request("http://localhost/api/wordpress/calder/prompt?format=elementor"),
      ctx("calder"),
    );
    expect(elRes.status).toBe(200);
    expect(elRes.headers.get("cache-control")).toBe("public, max-age=3600, s-maxage=86400");
    expect(elRes.headers.get("x-content-type-options")).toBe("nosniff");
    expect(await elRes.text()).toContain("Import Templates");

    const badFormat = await getPrompt(
      new Request("http://localhost/api/wordpress/calder/prompt?format=divi"),
      ctx("calder"),
    );
    expect(badFormat.status).toBe(400);
  });

  it("serves Elementor v0.4 JSON inline by default and as attachment with ?download=1", async () => {
    const anonInline = await getElementor(new Request("http://localhost/api/wordpress/calder/elementor"), ctx("calder"));
    expect(anonInline.status).toBe(401);
    expect(anonInline.headers.get("cache-control")).toBe("private, no-store");
    expect(anonInline.headers.get("vary")).toBe("Cookie");
    expect(anonInline.headers.get("x-robots-tag")).toBe("noindex, nofollow");

    const headers = await authHeaders();
    const inlineRes = await getElementor(new Request("http://localhost/api/wordpress/calder/elementor", { headers }), ctx("calder"));
    expect(inlineRes.status).toBe(200);
    expect(inlineRes.headers.get("content-type")).toContain("application/json");
    expect(inlineRes.headers.get("cache-control")).toBe("private, no-store");
    expect(inlineRes.headers.get("vary")).toBe("Cookie");
    expect(inlineRes.headers.get("x-content-type-options")).toBe("nosniff");
    expect(inlineRes.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(inlineRes.headers.get("content-disposition")).toBeNull();
    const json = await inlineRes.json();
    expect(json.version).toBe("0.4");
    expect(json.type).toBe("page");

    const dlRes = await getElementor(
      new Request("http://localhost/api/wordpress/calder/elementor?download=1", { headers }),
      ctx("calder"),
    );
    expect(dlRes.status).toBe(200);
    expect(dlRes.headers.get("cache-control")).toBe("private, no-store");
    expect(dlRes.headers.get("x-content-type-options")).toBe("nosniff");
    expect(dlRes.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(dlRes.headers.get("content-disposition")).toBe('attachment; filename="calder-elementor.json"');
  });

  it("serves a valid downloadable WordPress Block Theme zip including screenshot.webp", async () => {
    const anonRes = await getTheme(new Request("http://localhost/api/wordpress/calder/theme"), ctx("calder"));
    expect(anonRes.status).toBe(401);

    const res = await getTheme(
      new Request("http://localhost/api/wordpress/calder/theme", { headers: await authHeaders() }),
      ctx("calder"),
    );
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/zip");
    expect(res.headers.get("cache-control")).toBe("private, no-store");
    expect(res.headers.get("vary")).toBe("Cookie");
    expect(res.headers.get("content-disposition")).toBe('attachment; filename="openlanding-calder-wp-theme.zip"');
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");

    const bytes = new Uint8Array(await res.arrayBuffer());
    expect(bytes.byteLength).toBeLessThan(1024 * 1024);
    const zip = await JSZip.loadAsync(bytes);
    expect(zip.file("openlanding-calder/theme.json")).not.toBeNull();
    expect(zip.file("openlanding-calder/screenshot.webp")).not.toBeNull();
    expect(zip.file("openlanding-calder/elementor/calder-elementor.json")).not.toBeNull();
  });

  it("normalizes uppercase known slugs and rejects unknown, empty, and path-traversal slugs with 404 across all three routes", async () => {
    const upperRes = await getPrompt(new Request("http://localhost/api/wordpress/CALDER/prompt"), ctx("CALDER"));
    expect(upperRes.status).toBe(200);

    const headers = await authHeaders();
    for (const badSlug of ["../secrets", "nonexistent-slug", "", "calder/../../etc"]) {
      for (const [handler, url] of [
        [getPrompt, `http://localhost/api/wordpress/${encodeURIComponent(badSlug)}/prompt`],
        [getElementor, `http://localhost/api/wordpress/${encodeURIComponent(badSlug)}/elementor`],
        [getTheme, `http://localhost/api/wordpress/${encodeURIComponent(badSlug)}/theme`],
      ] as const) {
        const res = await handler(new Request(url, { headers }), ctx(badSlug));
        expect(res.status, `${url}`).toBe(404);
      }
    }
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("records download persistence only on authenticated ?download=1/theme, not inline/401/404", async () => {
    const persistSpy = vi
      .spyOn(usersDownloads, "persistDownloadAndSyncSafe")
      .mockResolvedValue(undefined);

    // 401
    expect((await getElementor(new Request("http://localhost/api/wordpress/calder/elementor?download=1"), ctx("calder"))).status).toBe(401);
    expect((await getTheme(new Request("http://localhost/api/wordpress/calder/theme"), ctx("calder"))).status).toBe(401);
    expect(persistSpy).not.toHaveBeenCalled();

    const headers = await authHeaders();
    // inline
    expect((await getElementor(new Request("http://localhost/api/wordpress/calder/elementor", { headers }), ctx("calder"))).status).toBe(200);
    // 404
    expect((await getTheme(new Request("http://localhost/api/wordpress/nonexistent/theme", { headers }), ctx("nonexistent"))).status).toBe(404);
    expect(persistSpy).not.toHaveBeenCalled();

    // ?download=1
    expect((await getElementor(new Request("http://localhost/api/wordpress/calder/elementor?download=1", { headers }), ctx("calder"))).status).toBe(200);
    // theme download
    expect((await getTheme(new Request("http://localhost/api/wordpress/calder/theme", { headers }), ctx("calder"))).status).toBe(200);
    expect(persistSpy).toHaveBeenCalledTimes(2);
    expect(persistSpy.mock.calls[0]?.[0]).toMatchObject({ templateSlug: "calder", kind: "elementor" });
    expect(persistSpy.mock.calls[1]?.[0]).toMatchObject({ templateSlug: "calder", kind: "wp-theme" });
  });
});
