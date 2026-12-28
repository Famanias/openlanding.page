import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { exportGated } from "../scripts/cloudflare/export-gated";
import { handleJsonRpcPayload } from "../src/lib/mcp/openlanding-mcp";
import { answerMcp, MAX_BATCH, prebuiltCall, type McpData } from "./mcp";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "mcp-"));
// More than ten, because the Worker used to load files for only the first ten.
const SLUGS = ["calder", "radius", "khora", "auven", "baro", "cairn", "herbanium", "larkmoor", "windward", "headland", "noctiluca", "koji"];
let data: McpData;
let loads: string[] = [];

const call = (name: string, args: unknown, extra: object = {}) =>
  ({ jsonrpc: "2.0", id: 7, method: "tools/call", params: { name, arguments: args }, ...extra });
const load = async (file: string) => {
  loads.push(file);
  return new Response(fs.readFileSync(path.join(root, file))).body!;
};
const worker = async (text: string) => {
  const answer = await answerMcp(text, load, data);
  return answer && (await Promise.all(answer.parts.map(part => typeof part === "string" ? part : new Response(part as BodyInit).text()))).join("");
};
const node = async (text: string) => JSON.stringify((await handleJsonRpcPayload(text)).body);
const same = async (payload: unknown) => {
  const text = JSON.stringify(payload);
  const expected = await node(text);
  // The Worker has no disk, so an answer that still reads a template file would fail there.
  const disk = vi.spyOn(fs, "readFileSync");
  loads = [];
  const answer = await worker(text);
  const read = disk.mock.calls.length;
  disk.mockRestore();
  expect(answer).toBe(expected);
  expect(read).toBe(loads.length);
};

beforeAll(async () => {
  await exportGated({ outDir: root, generatedDir: path.join(root, "gen"), slugs: SLUGS });
  data = JSON.parse(fs.readFileSync(path.join(root, "gen/mcp.json"), "utf8"));
}, 60_000);
afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

describe("answerMcp", () => {
  it("answers a wrong section name without building the template", async () => {
    for (const name of ["get_webflow_section", "get_wordpress_section", "get_shopify_section"]) {
      for (const args of [{ slug: "calder", sectionId: "hero" }, { slug: " Calder ", sectionId: ' a "b" / é ' }, { slug: "calder", sectionId: "constructor" }]) {
        await same(call(name, args));
      }
    }
  });
  it("answers a batch from the same prebuilt files as single calls", async () => {
    await same([
      call("get_shopify_manifest", { slug: " Calder " }, { id: "a" }),
      { jsonrpc: "2.0", method: "notifications/initialized" },
      call("get_webflow_section", { slug: "radius", sectionId: " section-1 " }, { id: null }),
      call("get_wordpress_prompt", { slug: "calder", builder: "elementor" }, { id: undefined }),
      call("get_wordpress_section", { slug: "calder", sectionId: "nope" }),
      { jsonrpc: "2.0", id: 1, method: "tools/list" }, { jsonrpc: "2.0", id: 2, method: "nope" }, null, [], "x", 5,
    ]);
    expect(loads).toHaveLength(3);
  });
  it("answers a request naming more than ten templates", async () => {
    await same(SLUGS.map((slug, id) => call("get_shopify_manifest", { slug }, { id })));
    expect(loads).toHaveLength(SLUGS.length);
  });
  it("lists templates exactly like the handler", async () => {
    for (const args of [{}, undefined, [], { limit: 200 }, { limit: 2.9 }, { limit: -1 }, { limit: "5" }, { category: " SaaS " }, { category: "hospitality" }, { category: "all", query: "Studio" },
      { category: "nope" }, { query: "calder" }, { query: "no such words" }, { category: 5, query: null }]) await same(call("list_templates", args));
  });
  it("gives the handler's own error for every other mistake", async () => {
    for (const message of [
      call("get_shopify_manifest", {}), call("get_shopify_manifest", { slug: "../x" }), call("get_shopify_manifest", { slug: "constructor" }),
      call("get_template_prompt", { slug: "nope" }), call("get_webflow_section", { slug: "calder" }), call("get_shopify_section", { slug: "calder", sectionId: " " }),
      call("get_wordpress_prompt", { slug: "calder", builder: "a/b" }), call("get_wordpress_prompt", { slug: "calder", builder: ["elementor"] }),
      call("nope", { slug: "calder" }), call("get_shopify_manifest", { slug: "calder" }, { jsonrpc: "1.0" }), call("get_shopify_manifest", "calder"),
    ]) { await same(message); await same([message]); }
  });
  it("leaves requests without an answer to the handler", async () => {
    const ping = { jsonrpc: "2.0", id: 1, method: "ping" };
    const notice = { jsonrpc: "2.0", method: "notifications/initialized" };
    for (const payload of [[], notice, [notice]]) expect(await worker(JSON.stringify(payload))).toBeNull();
    expect(await worker("{")).toBeNull();
    await same(Array(MAX_BATCH).fill(ping));
  });
  it("refuses a larger batch and names the limit", async () => {
    const answer = await answerMcp(JSON.stringify(Array(MAX_BATCH + 1).fill(call("get_shopify_manifest", { slug: "calder" }))), load, data);
    expect(answer).toEqual({ status: 400, parts: ['{"jsonrpc":"2.0","id":null,"error":{"code":-32600,"message":"Batch size exceeds maximum of 15"}}'] });
  });
});

describe("prebuiltCall", () => {
  it("names one file per answer", () => {
    expect(prebuiltCall(call("get_shopify_manifest", { slug: " Calder " }), data)).toEqual({ file: "_mcp/get_shopify_manifest/calder.all.json" });
    expect(prebuiltCall(call("get_webflow_section", { slug: "calder", sectionId: " section-1 " }), data))
      .toEqual({ file: "_mcp/get_webflow_section/calder.section-1.json" });
    expect(prebuiltCall(call("get_wordpress_prompt", { slug: "calder" }), data)).toEqual({ file: "_mcp/get_wordpress_prompt/calder.block-theme.json" });
  });
});
