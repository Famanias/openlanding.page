import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import JSZip from "jszip";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { GET as shopifyPrompt } from "../../src/app/api/shopify/[slug]/prompt/route";
import { GET as wordpressPrompt } from "../../src/app/api/wordpress/[slug]/prompt/route";
import { buildShopifyBundleFiles } from "../../src/lib/shopify/bundle-zip";
import { loadShopifyManifest } from "../../src/lib/shopify/loader";
import { exportGated } from "./export-gated";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "export-gated-"));
const params = { params: Promise.resolve({ slug: "calder" }) };
let folder = "";
const read = (file: string) => fs.readFileSync(path.join(root, "out", file));
const names = async (file: string) => Object.keys((await JSZip.loadAsync(read(file))).files);

beforeAll(async () => {
  expect(await exportGated({ outDir: path.join(root, "out"), generatedDir: path.join(root, "gen"), slugs: ["calder"] })).toBe(7);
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
  it("prebuilds the Shopify manifest the MCP tools answer with", () => {
    expect(JSON.parse(read("copy/shopify-manifest/calder.json").toString())).toEqual(JSON.parse(JSON.stringify(loadShopifyManifest("calder"))));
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
