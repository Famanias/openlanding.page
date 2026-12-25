import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, beforeEach, expect, it, vi } from "vitest";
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
  vi.doMock("./generated/gated.json", () => ({ default: generated("gated.json") }));
  vi.doMock("./generated/mcp.json", () => ({ default: generated("mcp.json") }));
  vi.doMock("./generated/redirects.json", () => ({ default: [RULE] }));
  vi.doMock("./generated/videos.json", () => ({ default: {} }));
  worker = (await import("./worker")).default as unknown as typeof worker;
}, 60_000);
beforeEach(() => { loaded = []; });
afterAll(() => {
  vi.doUnmock("node:fs");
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
