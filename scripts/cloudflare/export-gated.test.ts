import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import JSZip from "jszip";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { GET as shopifyPrompt } from "../../src/app/api/shopify/[slug]/prompt/route";
import { GET as wordpressPrompt } from "../../src/app/api/wordpress/[slug]/prompt/route";
import { buildShopifyBundleFiles } from "../../src/lib/shopify/bundle-zip";
import { loadShopifyManifest } from "../../src/lib/shopify/loader";
import { prebuiltCall, type McpData } from "../../cloudflare/mcp";
import { handleJsonRpcPayload } from "../../src/lib/mcp/openlanding-mcp";
import { exportGated } from "./export-gated";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "export-gated-"));
const params = { params: Promise.resolve({ slug: "calder" }) };
let folder = "";
const read = (file: string) => fs.readFileSync(path.join(root, "out", file));
const names = async (file: string) => Object.keys((await JSZip.loadAsync(read(file))).files);

beforeAll(async () => {
  expect(await exportGated({ outDir: path.join(root, "out"), generatedDir: path.join(root, "gen"), slugs: ["calder"] })).toBeGreaterThan(6 + 9);
  folder = JSON.parse(fs.readFileSync(path.join(root, "gen/gated.json"), "utf8")).folder;
});
afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

describe("exportGated", () => {
  it("writes the same public prompts as the routes", async () => {
    const ask = (query = "") => new Request(`https://x.test/api/wordpress/calder/prompt${query}`);
    expect(read("api/shopify/calder/prompt").toString()).toBe(await (await shopifyPrompt(ask(), params)).text());
    expect(read("api/wordpress/calder/prompt").toString()).toBe(await (await wordpressPrompt(ask(), params)).text());
    expect(read("api/wordpress/calder/prompt-elementor").toString())
      .toBe(await (await wordpressPrompt(ask("?format=elementor"), params)).text());
  });
  it("prebuilds every MCP answer exactly as the handler gives it", async () => {
    const mcp = JSON.parse(fs.readFileSync(path.join(root, "gen/mcp.json"), "utf8")) as McpData;
    for (const params of [
      { name: "get_shopify_manifest", arguments: { slug: "calder" } },
      { name: "get_webflow_section", arguments: { slug: "calder", sectionId: "section-1" } },
      { name: "get_wordpress_prompt", arguments: { slug: "calder", builder: "elementor" } },
    ]) {
      const message = { jsonrpc: "2.0", id: 1, method: "tools/call", params };
      const { body } = await handleJsonRpcPayload(JSON.stringify(message));
      expect(read((prebuiltCall(message, mcp) as { file: string }).file).toString()).toBe(JSON.stringify((body as { result: unknown }).result));
    }
  });
  it("builds complete ZIPs in a folder nobody can guess", async () => {
    expect(folder).toMatch(/^[a-f0-9]{32}$/);
    const expected = Object.keys(buildShopifyBundleFiles(loadShopifyManifest("calder")!));
    const shopify = await names(`_gated/${folder}/shopify/calder.zip`);
    expect(shopify).toEqual(expect.arrayContaining(expected));
    expect(shopify.some(name => name.endsWith("/assets/ol-calder.js"))).toBe(true);
    expect((await names(`_gated/${folder}/wordpress/calder.zip`)).some(name => name.endsWith("screenshot.webp"))).toBe(true);
    expect(JSON.parse(read(`_gated/${folder}/elementor/calder.json`).toString())).toHaveProperty("content");
  });
  it("stops when a template cannot be built", async () => {
    await expect(exportGated({ outDir: path.join(root, "bad"), generatedDir: path.join(root, "bad"), slugs: ["nope"] })).rejects.toThrow(/nope/);
  });
});
