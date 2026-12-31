import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, afterEach, beforeAll, beforeEach, expect, it, vi } from "vitest";
import { exportGated } from "../scripts/cloudflare/export-gated";
import { handleJsonRpcPayload } from "../src/lib/mcp/openlanding-mcp";

// The whole Worker, without a disk, as on Cloudflare.
const root = fs.mkdtempSync(path.join(os.tmpdir(), "worker-"));
const SLUGS = ["calder", "radius", "khora", "auven", "baro", "cairn", "herbanium", "larkmoor", "windward", "headland", "noctiluca", "koji"];
const RULE = { regex: "^(?!/_next)/megacityhero(?:/)?$", source: "/megacityhero", keys: [], destination: "/mega-city", status: 308 };
let worker: { fetch(request: Request, env: unknown, context: unknown): Promise<Response> };
let loaded: string[] = [];

const ASSETS = {
  async fetch(input: Request | URL) {
    const file = new URL(input instanceof Request ? input.url : input).pathname;
    loaded.push(file);
    const source = path.join(file.startsWith("/copy/") ? "public" : root, file);
    return fs.existsSync(source) ? new Response(fs.readFileSync(source)) : new Response("missing", { status: 404 });
  },
};
const ask = (address: string, init?: RequestInit) =>
  worker.fetch(new Request(`https://www.openlanding.page${address}`, init), { ASSETS }, { waitUntil: () => {} });
const call = (name: string, args: object, id = 1) => ({ jsonrpc: "2.0", id, method: "tools/call", params: { name, arguments: args } });
/** Posts to the Worker, compares with the Node handler and returns the files the Worker loaded. */
const mcp = async (payload: unknown) => {
  const body = JSON.stringify(payload);
  const expected = await handleJsonRpcPayload(body);
  const response = await ask("/api/mcp", { method: "POST", body });
  expect(response.status).toBe(expected.status);
  expect(await response.text()).toBe(JSON.stringify(expected.body));
  return loaded;
};

beforeAll(async () => {
  await exportGated({ outDir: root, generatedDir: path.join(root, "gen"), slugs: SLUGS });
  const generated = (name: string) => JSON.parse(fs.readFileSync(path.join(root, "gen", name), "utf8")) as unknown;
  vi.resetModules();
  vi.doMock("node:fs", () => import("./fs-shim"));
  vi.doMock("next/cache", () => import("./next-cache-shim"));
  vi.doMock("next/server", async (load) => ({
    ...(await load<typeof import("next/server")>()),
    connection: vi.fn(async () => {}),
  }));
  vi.doMock("./generated/gated.json", () => ({ default: generated("gated.json") }));
  vi.doMock("./generated/mcp.json", () => ({ default: generated("mcp.json") }));
  vi.doMock("./generated/redirects.json", () => ({ default: [RULE] }));
  vi.doMock("./generated/videos.json", () => ({ default: {} }));
  worker = (await import("./worker")).default as unknown as typeof worker;
}, 60_000);
beforeEach(() => { loaded = []; });
afterEach(() => {
  vi.unstubAllGlobals();
});
afterAll(() => {
  vi.doUnmock("node:fs");
  vi.doUnmock("next/cache");
  vi.doUnmock("next/server");
  fs.rmSync(root, { recursive: true, force: true });
});

it("answers a wrong section name without loading the template", async () => {
  expect(await mcp(call("get_shopify_section", { slug: "calder", sectionId: "hero" }))).toEqual([]);
});
it("answers a batch from one finished file per call", async () => {
  expect(await mcp([call("get_shopify_manifest", { slug: "calder" }), call("get_webflow_manifest", { slug: "radius" }, 2)]))
    .toEqual(["/_mcp/get_shopify_manifest/calder.all.json", "/_mcp/get_webflow_manifest/radius.all.json"]);
});
it("answers a request naming more than ten templates", async () => {
  expect(await mcp(SLUGS.map((slug, id) => call("get_template_prompt", { slug }, id)))).toHaveLength(SLUGS.length);
});
it("still refuses requests over 64 KB, and batches over 15", async () => {
  const big = await ask("/api/mcp", { method: "POST", body: `"${"é".repeat(33_000)}"` });
  expect([big.status, await big.json()]).toEqual([413, { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Request body too large" } }]);
  const many = await ask("/api/mcp", { method: "POST", body: JSON.stringify(Array(16).fill(call("list_templates", {}))) });
  expect([many.status, await many.json()]).toEqual([400, { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Batch size exceeds maximum of 15" } }]);
});
it("redirects an old address typed with capitals, and nothing else", async () => {
  const response = await ask("/MegaCityHero?utm_source=x");
  expect([response.status, response.headers.get("location")]).toEqual([308, "/mega-city?utm_source=x"]);
  expect((await ask("/Mega-City")).status).toBe(404);
});

it("marks every answer with the release it belongs to", async () => {
  for (const address of ["/api/auth/session", "/no-such-page"]) {
    const answer = await worker.fetch(new Request(`https://www.openlanding.page${address}`), { ASSETS, RELEASE: "r1" }, { waitUntil: () => {} });
    expect(answer.headers.get("X-Release")).toBe("r1");
  }
});

function stubWorkerCache() {
  const entries = new Map<string, { body: string; status: number; headers: [string, string][] }>();
  const pending: Promise<unknown>[] = [];
  const defaultCache = {
    async match(key: Request) {
      const hit = entries.get(key.url);
      if (!hit) return undefined;
      const headers = new Headers(hit.headers);
      headers.set("Age", "42");
      return new Response(hit.body, { status: hit.status, headers });
    },
    async put(key: Request, response: Response) {
      entries.set(key.url, {
        body: await response.text(),
        status: response.status,
        headers: [...response.headers.entries()],
      });
    },
  };
  vi.stubGlobal("caches", { default: defaultCache });
  return {
    entries,
    ctx: { waitUntil: (promise: Promise<unknown>) => { pending.push(promise); } },
    flush: async () => { await Promise.all(pending.splice(0)); },
  };
}

it("normalizes /api/github-stars cache keys so query strings cannot bypass caches.default", async () => {
  const cache = stubWorkerCache();
  const fetchMock = vi.fn().mockResolvedValue(
    new Response(JSON.stringify({ stargazers_count: 26 }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }),
  );
  vi.stubGlobal("fetch", fetchMock);

  const first = await worker.fetch(new Request("https://www.openlanding.page/api/github-stars"), { ASSETS }, cache.ctx);
  await cache.flush();
  const busted = await worker.fetch(new Request("https://www.openlanding.page/api/github-stars?_cb=12345"), { ASSETS }, cache.ctx);
  const another = await worker.fetch(new Request("https://www.openlanding.page/api/github-stars?foo=bar&baz=1"), { ASSETS }, cache.ctx);

  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect([...cache.entries.keys()]).toEqual(["https://www.openlanding.page/api/github-stars"]);
  for (const res of [first, busted, another]) {
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ stars: 26 });
  }
  expect(busted.headers.get("Age")).toBeNull();
});

it("does not cache 503 responses for /api/github-stars in caches.default", async () => {
  const cache = stubWorkerCache();
  const fetchMock = vi.fn()
    .mockResolvedValueOnce(new Response("rate limited", { status: 403 }))
    .mockResolvedValueOnce(new Response(JSON.stringify({ stargazers_count: 27 }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }));
  vi.stubGlobal("fetch", fetchMock);

  const failed = await worker.fetch(new Request("https://www.openlanding.page/api/github-stars?_cb=1"), { ASSETS }, cache.ctx);
  await cache.flush();
  expect(failed.status).toBe(503);
  expect(failed.headers.get("Cache-Control")).toBe("no-store");
  expect(cache.entries.size).toBe(0);

  const recovered = await worker.fetch(new Request("https://www.openlanding.page/api/github-stars?_cb=2"), { ASSETS }, cache.ctx);
  await cache.flush();
  expect(recovered.status).toBe(200);
  expect(await recovered.json()).toEqual({ stars: 27 });
  expect(fetchMock).toHaveBeenCalledTimes(2);
  expect([...cache.entries.keys()]).toEqual(["https://www.openlanding.page/api/github-stars"]);
});
