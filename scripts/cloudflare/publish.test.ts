import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import firstRelease from "./first-release.json";
import { publicLog, publish } from "./publish";

/** A pretend Cloudflare: `site` is what www serves, and only "versions deploy" changes it. */
let root: string;
let out: string;
let site: Record<string, string>;
let active: string;
let commands: string[];
let broken: Record<string, number>;

const json = (value: unknown) => JSON.stringify(value);
const put = (file: string, content: string) => {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), content);
};
const read = (dir: string) => Object.fromEntries(fs.readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => path.join(entry.parentPath, entry.name))
  .map(file => [`/${path.relative(dir, file).replaceAll("\\", "/")}`, fs.readFileSync(file, "utf8")]));

function build(chunk: string, pages = ["index", "templates/velora", "about"]) {
  fs.rmSync(out, { recursive: true, force: true });
  for (const page of pages) put(`out/${page}.html`, page);
  put("out/robots.txt", "Allow: /");
  put(`out/_next/static/${chunk}.js`, chunk);
  put("out/_next/static/shared.js", "shared");
}

function run(commit: string) {
  const versions: Record<string, Record<string, string>> = { old: site };
  return publish({
    outDir: out,
    generatedDir: path.join(root, "generated"),
    commit,
    upload: () => { versions[commit] = read(out); commands.push(`upload ${commit}`); return commit; },
    wrangler: (...args) => {
      commands.push(args.join(" "));
      if (args[0] === "deployments") return json({ versions: [{ version_id: "old", percentage: 100 }] });
      active = args[2].split("@")[0];
      site = versions[active];
      return "";
    },
    fetch: (async (input: string) => {
      const { pathname } = new URL(input);
      if (broken[pathname]) return new Response("", { status: broken[pathname] });
      if (pathname === "/api/votes") return new Response("{}");
      if (pathname === "/api/downloads/calder") return new Response("", { status: 401 });
      const body = site[pathname] ?? site[`${pathname === "/" ? "/index" : pathname}.html`];
      return new Response(body ?? "", { status: body === undefined ? 404 : 200 });
    }) as typeof fetch,
    wait: async () => {},
  });
}
const statics = () => Object.keys(site).filter(file => file.startsWith("/_next/")).sort();

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), "publish-"));
  out = path.join(root, "out");
  put("generated/redirects.json", json([{ source: "/about", regex: "^/about$", keys: [], destination: "/", status: 308 }]));
  site = { "/release.json": json({ commit: "a", pages: ["/", "/templates/velora"], files: ["a.js", "shared.js"] }), "/_next/static/a.js": "a", "/_next/static/shared.js": "shared" };
  active = "old";
  commands = [];
  broken = {};
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
  fs.rmSync(root, { recursive: true, force: true });
});

describe("publish", () => {
  it("uploads, goes live, and keeps only one earlier release's files", async () => {
    build("b");
    await run("b");
    expect(commands).toEqual(["deployments status --json", "upload b", "versions deploy b@100% --yes"]);
    expect(statics()).toEqual(["/_next/static/a.js", "/_next/static/b.js", "/_next/static/shared.js"]);
    build("c");
    await run("c");
    expect(statics()).toEqual(["/_next/static/b.js", "/_next/static/c.js", "/_next/static/shared.js"]);
  });

  it("changes nothing when a live page is missing, unless it redirects", async () => {
    build("b", ["index", "templates/velora"]);
    site["/release.json"] = json({ commit: "a", pages: ["/", "/about"], files: [] });
    await run("b");
    commands = [];
    build("c", ["index"]);
    await expect(run("c")).rejects.toThrow("1 live pages are missing from this build (1 pages, live has 2). Restore them or redirect them in next.config.ts: /templates/velora");
    expect(commands).toEqual([]);
  });

  it.each([
    ["a page", "/templates/velora", 500, "/templates/velora answered 500, not 200"],
    ["the Worker", "/api/votes", 503, "answered 503, not 200"],
    ["the download gate", "/api/downloads/calder", 200, "/api/downloads/calder answered 200, not 401"],
  ])("makes the previous version active again when %s fails live", async (_name, address, status, message) => {
    build("b");
    broken[address] = status;
    await expect(run("b")).rejects.toThrow("Not published. The previous version is active again.");
    expect(vi.mocked(console.error).mock.calls[0][0]).toContain(message);
    expect(commands.at(-1)).toBe("versions deploy old@100% --yes");
    expect(active).toBe("old");
  });

  it("stops before uploading when the live site cannot be read", async () => {
    build("b");
    broken["/release.json"] = 503;
    await expect(run("b")).rejects.toThrow("answered 503 for /release.json");
    delete broken["/release.json"];
    broken["/_next/static/a.js"] = 500;
    await expect(run("b")).rejects.toThrow("answered 500 for a.js");
    expect(commands).toEqual([]);
  });

  it("compares with the last release published by hand when there is no release.json", async () => {
    build("b");
    delete site["/release.json"];
    await expect(run("b")).rejects.toThrow(`live has ${firstRelease.pages.length}`);
  });

  it("keeps the signed-in files' folder name and email addresses out of public logs", () => {
    expect(publicLog("+ /_gated/0123abcd/shopify/calder.zip\nWorker Version ID: x")).toBe("Worker Version ID: x");
    expect(publicLog("Account: Some.One@example.com's Account")).toBe("Account: (email hidden)'s Account");
  });
});

describe("publish workflow", () => {
  const workflow = fs.readFileSync(".github/workflows/publish.yml", "utf8").replaceAll("\r\n", "\n");

  it("runs only for master, one at a time, and always builds the newest master", () => {
    expect(workflow).toContain("\non:\n  push:\n    branches: [master]\n\npermissions:\n  contents: read\n");
    expect(workflow).toContain("\nconcurrency:\n  group: publish\n  cancel-in-progress: false\n");
    expect(workflow).toContain("          ref: master\n");
    expect(workflow).toContain("    environment: cloudflare\n");
  });

  it("stores no build output, which strangers could download", () => {
    expect(workflow).not.toMatch(/actions\/(cache|upload-artifact)/);
  });
});
