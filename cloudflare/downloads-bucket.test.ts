import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  headTemplateDownload, resolveTemplateDownloadResponse, setDownloadsBucket, type DownloadsBucket,
} from "../src/lib/downloads/storage";
import { readOnlyBucket } from "./downloads-bucket";

const used: string[] = [];
const objects: Record<string, string> = { "downloads/calder.html": "<p>made-up file</p>", "downloads/radius.html": "", "other/calder.html": "other" };
const read = (name: string) => async (key: string) => {
  used.push(`${name} ${key}`);
  const text = objects[key];
  return text === undefined ? null : { size: text.length, body: new Response(text).body! };
};
// Any other call on the binding, such as put, delete or list, fails the test.
const strict = new Proxy({ head: read("head"), get: read("get") } as DownloadsBucket, {
  get(target, name) {
    if (name !== "head" && name !== "get") throw new Error(`Forbidden bucket call: ${String(name)}`);
    return target[name];
  },
});

afterEach(() => {
  setDownloadsBucket(undefined);
  vi.unstubAllEnvs();
  used.length = 0;
});

describe("private downloads through the R2 binding", () => {
  it("streams the file and only ever reads", async () => {
    setDownloadsBucket(readOnlyBucket(strict));
    const file = await resolveTemplateDownloadResponse("calder", { env: {} });
    expect(file).toMatchObject({ kind: "stream", contentLength: 19 });
    expect(await new Response((file as { stream: ReadableStream }).stream).text()).toBe("<p>made-up file</p>");
    expect(await headTemplateDownload("calder", { env: {} })).toMatchObject({ exists: true, contentLength: 19 });
    expect(used).toEqual(["get downloads/calder.html", "head downloads/calder.html"]);
  });
  it("treats a missing or empty file as not found and never looks up an unsafe name", async () => {
    setDownloadsBucket(readOnlyBucket(strict));
    expect(await resolveTemplateDownloadResponse("koji", { env: {} })).toEqual({ kind: "not_found" });
    expect(await resolveTemplateDownloadResponse("radius", { env: {} })).toEqual({ kind: "not_found" });
    expect((await headTemplateDownload("radius", { env: {} })).exists).toBe(false);
    used.length = 0;
    expect(await resolveTemplateDownloadResponse("../calder", { env: {} })).toEqual({ kind: "not_found" });
    expect(used).toEqual([]);
  });
  it("uses the configured folder", async () => {
    setDownloadsBucket(readOnlyBucket(strict));
    await resolveTemplateDownloadResponse("calder", { env: { R2_KEY_PREFIX: "/other/" } });
    expect(used).toEqual(["get other/calder.html"]);
  });
  it("has one place in the Worker that touches the binding, and no writing call there", () => {
    const sources = fs.readdirSync(__dirname).filter(file => file.endsWith(".ts") && !/\.(test|d)\.ts$/.test(file));
    const mentions = sources.filter(file => /env\.DOWNLOADS\b|\bDOWNLOADS\b/.test(fs.readFileSync(path.join(__dirname, file), "utf8")));
    expect(mentions).toEqual(["worker.ts"]);
    const worker = fs.readFileSync(path.join(__dirname, "worker.ts"), "utf8");
    expect(worker.match(/env\.DOWNLOADS\b/g)).toHaveLength(2);
    expect(worker).toContain("setDownloadsBucket(env.DOWNLOADS && readOnlyBucket(env.DOWNLOADS));");
    expect(Object.keys(readOnlyBucket(strict))).toEqual(["head", "get"]);
  });
});
