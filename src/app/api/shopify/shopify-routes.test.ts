import JSZip from "jszip";
import { afterEach, describe, expect, it, vi } from "vitest";
import * as usersDownloads from "../../../lib/db/users-downloads";
import {
  SESSION_COOKIE_NAME,
  getAuthSessionSecret,
  signSessionToken,
} from "../../../lib/auth/session";
import { GET as getBundle } from "./[slug]/bundle/route";
import { GET as getPrompt } from "./[slug]/prompt/route";

async function authHeaders() {
  const token = await signSessionToken(
    { id: "google:1", provider: "google", name: "Test", email: null, avatarUrl: null },
    getAuthSessionSecret(),
  );
  return { cookie: `${SESSION_COOKIE_NAME}=${token}` };
}

function routeContext(slug: string) {
  return { params: Promise.resolve({ slug }) };
}

describe("Shopify API routes", () => {
  it("GET /api/shopify/calder/prompt returns Markdown playbook with expected headers", async () => {
    const res = await getPrompt(
      new Request("https://www.openlanding.page/api/shopify/calder/prompt"),
      routeContext("calder")
    );
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
    expect(res.headers.get("cache-control")).toBe("public, max-age=3600, s-maxage=86400");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");

    const text = await res.text();
    expect(text).toContain("SHOPIFY_STORE_DOMAIN");
    expect(text).toContain("SHOPIFY_ADMIN_ACCESS_TOKEN");
    expect(text).toContain("shopify-store-tools");
    expect(text).toContain("templates/page.calder.json");
  });

  it("GET /api/shopify/calder/bundle requires auth and returns a valid OS 2.0 overlay zip", async () => {
    const anonRes = await getBundle(
      new Request("https://www.openlanding.page/api/shopify/calder/bundle"),
      routeContext("calder")
    );
    expect(anonRes.status).toBe(401);
    expect(anonRes.headers.get("cache-control")).toBe("private, no-store");
    expect(anonRes.headers.get("vary")).toBe("Cookie");
    expect(anonRes.headers.get("x-robots-tag")).toBe("noindex, nofollow");

    const res = await getBundle(
      new Request("https://www.openlanding.page/api/shopify/calder/bundle", {
        headers: await authHeaders(),
      }),
      routeContext("calder")
    );
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/zip");
    expect(res.headers.get("content-disposition")).toBe(
      'attachment; filename="openlanding-calder-shopify.zip"'
    );
    expect(res.headers.get("cache-control")).toBe("private, no-store");
    expect(res.headers.get("vary")).toBe("Cookie");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");

    const zip = await JSZip.loadAsync(new Uint8Array(await res.arrayBuffer()));
    const names = Object.keys(zip.files);
    expect(names).toContain("openlanding-calder-shopify/templates/page.calder.json");
    expect(names).toContain("openlanding-calder-shopify/assets/ol-calder.css");
    expect(names).toContain("openlanding-calder-shopify/README.md");
    expect(names.some((n) => /^openlanding-calder-shopify\/sections\/ol-calder-.*\.liquid$/.test(n))).toBe(true);
  });

  it("normalizes uppercase slugs and returns 404 with nosniff for invalid or traversal slugs", async () => {
    const upperPrompt = await getPrompt(
      new Request("https://www.openlanding.page/api/shopify/CALDER/prompt"),
      routeContext("CALDER")
    );
    expect(upperPrompt.status).toBe(200);

    const headers = await authHeaders();
    const upperBundle = await getBundle(
      new Request("https://www.openlanding.page/api/shopify/CALDER/bundle", { headers }),
      routeContext("CALDER")
    );
    expect(upperBundle.status).toBe(200);

    for (const badSlug of ["../secrets", "nonexistent-slug", "", "calder/../../etc"]) {
      const pRes = await getPrompt(
        new Request("https://www.openlanding.page/api/shopify/bad/prompt"),
        routeContext(badSlug)
      );
      expect(pRes.status, `prompt ${badSlug}`).toBe(404);
      expect(pRes.headers.get("x-content-type-options")).toBe("nosniff");

      const bRes = await getBundle(
        new Request("https://www.openlanding.page/api/shopify/bad/bundle", { headers }),
        routeContext(badSlug)
      );
      expect(bRes.status, `bundle ${badSlug}`).toBe(404);
      expect(bRes.headers.get("x-content-type-options")).toBe("nosniff");
    }
  });

  it("returns >= 6 sections and < 500 KB zips for all 6 SPA-stub slugs", async () => {
    const headers = await authHeaders();
    for (const slug of ["halodesk", "inesvale", "nicopark", "poppypatch", "razorline", "riff"]) {
      const res = await getBundle(
        new Request(`https://www.openlanding.page/api/shopify/${slug}/bundle`, { headers }),
        routeContext(slug)
      );
      expect(res.status, slug).toBe(200);
      const buf = new Uint8Array(await res.arrayBuffer());
      expect(buf.byteLength, `${slug} zip size`).toBeLessThan(500 * 1024);
      const zip = await JSZip.loadAsync(buf);
      const pageJsonRaw = await zip.file(`openlanding-${slug}-shopify/templates/page.${slug}.json`)!.async("string");
      const pageJson = JSON.parse(pageJsonRaw) as { order: string[] };
      expect(pageJson.order.length, `${slug} section count`).toBeGreaterThanOrEqual(6);
    }
  });

  it("packages 1:1 Three.js runtime + vendor chunks in GET /api/shopify/synapxe/bundle and prompt", async () => {
    const bRes = await getBundle(
      new Request("https://www.openlanding.page/api/shopify/synapxe/bundle", { headers: await authHeaders() }),
      routeContext("synapxe")
    );
    expect(bRes.status).toBe(200);
    const zip = await JSZip.loadAsync(new Uint8Array(await bRes.arrayBuffer()));
    expect(zip.file("openlanding-synapxe-shopify/assets/ol-synapxe.js")).not.toBeNull();
    expect(zip.file("openlanding-synapxe-shopify/assets/ol-vendor-three-186.js")).not.toBeNull();

    const pRes = await getPrompt(
      new Request("https://www.openlanding.page/api/shopify/synapxe/prompt"),
      routeContext("synapxe")
    );
    expect(pRes.status).toBe(200);
    const md = await pRes.text();
    expect(md).toContain("ol-vendor-three-186.js");
    expect(md).toContain("enable_live_runtime");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("records download persistence only on authenticated bundle GET, not prompt/401/404", async () => {
    const persistSpy = vi
      .spyOn(usersDownloads, "persistDownloadAndSyncSafe")
      .mockResolvedValue(undefined);

    // 401
    expect((await getBundle(new Request("https://www.openlanding.page/api/shopify/calder/bundle"), routeContext("calder"))).status).toBe(401);
    // prompt
    expect((await getPrompt(new Request("https://www.openlanding.page/api/shopify/calder/prompt"), routeContext("calder"))).status).toBe(200);
    // 404
    const headers = await authHeaders();
    expect((await getBundle(new Request("https://www.openlanding.page/api/shopify/nonexistent/bundle", { headers }), routeContext("nonexistent"))).status).toBe(404);
    expect(persistSpy).not.toHaveBeenCalled();

    // authenticated bundle download
    expect((await getBundle(new Request("https://www.openlanding.page/api/shopify/calder/bundle", { headers }), routeContext("calder"))).status).toBe(200);
    expect(persistSpy).toHaveBeenCalledTimes(1);
    expect(persistSpy.mock.calls[0]?.[0]).toMatchObject({ templateSlug: "calder", kind: "shopify" });
  });
});
