import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import firstRelease from "./first-release.json";
import * as limits from "./export-static";
import { publicLog, publish } from "./publish";

/** A pretend Cloudflare: `share` says which versions are active, and the override header picks one of them, as on the real one. */
type Share = Record<string, number>;
type Alter = (address: string, isNew: boolean) => Response | undefined;
let root: string;
let out: string;
let sites: Record<string, Record<string, string>>;
let share: Share;
let commands: string[];
let alter: Alter;
/** Runs before a "versions deploy" takes effect. Throwing makes the call fail. */
let onDeploy: (next: Share, apply: () => void) => void;
let ignoreHeader: boolean;
let waits: number;
/** Good counts by full address, shared by all versions, as in the Worker's cached(). Off unless a test sets it. */
let stored: Map<string, string> | undefined;

const TEXT = "Words that visitors can read. ".repeat(50);
const HOME = `<link href="/_next/static/home.css"><script src="/_next/static/shared.js"></script>${TEXT}`;
const PAGES = ["index", "templates/velora", "templates/calder", "landing-page-templates/calder", "about"];
const json = (value: unknown) => JSON.stringify(value);
const reply = (body: string, status = 200, headers = {}) => new Response(body, { status, headers });
const put = (file: string, content: string) => {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), content);
};
const read = (dir: string) => Object.fromEntries(fs.readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => path.join(entry.parentPath, entry.name))
  .map(file => [`/${path.relative(dir, file).replaceAll("\\", "/")}`, fs.readFileSync(file, "utf8")]));

function build(chunk: string, pages = PAGES) {
  fs.rmSync(out, { recursive: true, force: true });
  for (const page of pages) put(`out/${page}.html`, page === "index" ? HOME : `${page} ${TEXT}`);
  put("out/robots.txt", "Allow: /");
  put("out/_headers", "/*\n  Strict-Transport-Security: max-age=1\n");
  for (const file of [`${chunk}.js`, "shared.js", "home.css"]) put(`out/_next/static/${file}`, file);
}

const live = () => Object.keys(share).find(id => share[id] >= 50)!;
const run = (commit: string) => publish({
  outDir: out,
  generatedDir: path.join(root, "generated"),
  commit,
  upload: mark => {
    commands.push(`upload ${commit}`);
    sites[commit] = { ...read(out), mark };
    return commit;
  },
  wrangler: (...args) => {
    if (args[0] === "deployments") return json({ versions: Object.entries(share).map(([version_id, percentage]) => ({ version_id, percentage })) });
    commands.push(args.slice(2, -1).join(" "));
    const next = Object.fromEntries(args.slice(2, -1).map(spec => [spec.split("@")[0], Number.parseInt(spec.split("@")[1])]));
    onDeploy(next, () => { share = next; });
    share = next;
    return "";
  },
  fetch: (async (input: string, init?: RequestInit) => {
    const { pathname } = new URL(input);
    const counts = pathname === "/api/votes" || pathname === "/api/downloads";
    const wanted = /^openlanding-site="(.+)"$/.exec(new Headers(init?.headers).get("Cloudflare-Workers-Version-Overrides") ?? "")?.[1];
    const id = wanted && wanted in share && !ignoreHeader ? wanted : live();
    const site = sites[id];
    const kept = stored?.get(input);
    const answer = kept ? reply(kept) : alter(pathname, id === commit) ?? ({
      "/api/votes": () => reply(json({ calder: { up: 1, down: 0 } })),
      "/api/downloads": () => reply(json({ calder: 3 })),
      "/api/downloads/calder": () => reply("", 401),
      "/api/auth/google": () => reply("", 302, { location: "https://accounts.google.com/o" }),
      "/api/auth/github": () => reply("", 302, { location: "https://github.com/login/oauth/authorize" }),
      "/api/mcp": () => reply(json({ result: { content: [{ text: "# Prompt" }] } })),
    } as Record<string, () => Response>)[pathname]?.() ?? (() => {
      const body = site[pathname] ?? site[`${pathname === "/" ? "/index" : pathname}.html`];
      const headers = pathname.startsWith("/templates/") ? { "x-robots-tag": "noindex, nofollow" } : {};
      return reply(body ?? "", body === undefined ? 404 : 200, headers);
    })();
    if (counts && answer.status === 200) stored?.set(input, await answer.clone().text());
    // The mark comes from _headers for files and from the Worker's variable for the rest. Both must be the uploaded one.
    const mark = pathname.startsWith("/api/") ? site.mark : /X-Release: (.+)/.exec(site["/_headers"] ?? "")?.[1];
    if (mark && !answer.headers.has("x-release")) answer.headers.set("x-release", mark);
    return answer;
  }) as typeof fetch,
  wait: async () => { waits += 1; },
});
const statics = () => Object.keys(sites[live()]).filter(file => /^\/_next\/static\/.\.js/.test(file)).sort();
const problem = () => String(vi.mocked(console.error).mock.calls[0]?.[0]);

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), "publish-"));
  out = path.join(root, "out");
  put("generated/redirects.json", json([{ source: "/about", regex: "^/about$", keys: [], destination: "/", status: 308 }]));
  sites = { old: {
    "/release.json": json({ commit: "a", pages: ["/", "/templates/velora"], files: ["a.js", "shared.js"] }),
    "/index.html": "old home", "/_next/static/a.js": "a", "/_next/static/shared.js": "shared",
  } };
  share = { old: 100 };
  commands = [];
  alter = () => undefined;
  onDeploy = () => {};
  ignoreHeader = false;
  waits = 0;
  stored = undefined;
  for (const method of ["log", "warn", "error"] as const) vi.spyOn(console, method).mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
  fs.rmSync(root, { recursive: true, force: true });
});

describe("publish", () => {
  it("checks at 0%, goes live, and keeps only one earlier release's files", async () => {
    build("b");
    await run("b");
    expect(commands).toEqual(["upload b", "old@100% b@0%", "b@100%"]);
    expect(statics()).toEqual(["/_next/static/a.js", "/_next/static/b.js"]);
    build("c");
    await run("c");
    expect(statics()).toEqual(["/_next/static/b.js", "/_next/static/c.js"]);
  });

  it("changes nothing when a live page is missing, unless it redirects", async () => {
    build("b", PAGES.slice(0, -1));
    sites.old["/release.json"] = json({ commit: "a", pages: ["/", "/about", "/gone"], files: [] });
    await expect(run("b")).rejects.toThrow("1 live pages are missing from this build (4 pages, live has 3). Restore them or redirect them in next.config.ts: /gone");
    expect(commands).toEqual([]);
    sites.old["/release.json"] = json({ commit: "a", pages: ["/", "/about"], files: [] });
    await run("b");
  });

  it.each([
    ["a blank home page", "index", "<script>x</script>", "index.html in this build is blank or nearly blank."],
    ["an error text as home page", "index", "Application error", "index.html in this build is blank or nearly blank."],
    ["noindex on the home page", "index", `<meta name="robots" content="noindex"/>${TEXT}`, "1 pages in this build have noindex, which hides them from search engines: index.html"],
    ["noindex on a gallery page", "landing-page-templates/calder", `<meta content="none" name="googlebot">${TEXT}`, "noindex, which hides them from search engines: landing-page-templates/calder.html"],
    ["noindex on a page that is not checked live", "about", `<meta name="robots" content="noindex, nofollow">${TEXT}`, "noindex, which hides them from search engines: about.html"],
  ])("refuses a build with %s before uploading", async (_name, page, html, message) => {
    build("b");
    put(`out/${page}.html`, html);
    await expect(run("b")).rejects.toThrow(message);
    expect(commands).toEqual([]);
  });

  const only = (address: string | RegExp, answer: () => Response): Alter => (asked, isNew) =>
    isNew && (typeof address === "string" ? asked === address : address.test(asked)) ? answer() : undefined;
  it.each<[string, Alter, string]>([
    ["blank home page", only("/", () => reply("")), "/ is not the file from this build"],
    ["old home page", only("/", () => reply("old home")), "/ is not the file from this build"],
    ["error text with status 200", only("/", () => reply("Application error")), "/ is not the file from this build"],
    ["noindex header on the home page", only("/", () => reply(HOME, 200, { "x-robots-tag": "noindex" })), "/ is sent with noindex"],
    ["demo page missing noindex, nofollow", only("/templates/calder", () => reply(`templates/calder ${TEXT}`, 200)), "/templates/calder is missing noindex, nofollow"],
    ["scripts missing", only(/shared\.js/, () => reply("", 404)), "/_next/static/shared.js answered 404, not 200"],
    ["styles missing", only(/home\.css/, () => reply("", 404)), "/_next/static/home.css answered 404, not 200"],
    ["gallery pages down", only(/^\/landing-page/, () => reply("", 500)), "/landing-page-templates/calder answered 500, not 200"],
    ["all templates but velora down", only(/^\/templates\/(?!velora)/, () => reply("", 500)), "/templates/calder answered 500, not 200"],
    ["velora blank", only("/templates/velora", () => reply("", 200, { "x-robots-tag": "noindex, nofollow" })), "/templates/velora is not the file from this build"],
    ["robots.txt changed", only("/robots.txt", () => reply("Disallow: /")), "/robots.txt is not the file from this build"],
    ["MCP down", only("/api/mcp", () => reply("", 503)), "/api/mcp answered 503, not a prompt"],
    ["MCP answers with an error", only("/api/mcp", () => reply('{"error":{"code":1}}')), "/api/mcp answered 200, not a prompt"],
    ["sign-in down", only(/^\/api\/auth/, () => reply("", 503)), "/api/auth/google answered 503, not the sign-in page"],
    ["votes down", only("/api/votes", () => reply("", 503)), "/api/votes gives no counts"],
    ["votes with an error body", only("/api/votes", () => reply('{"error":"x"}')), "/api/votes gives no counts"],
    ["download counts down", only("/api/downloads", () => reply("", 503)), "/api/downloads gives no counts"],
    ["download gate open", only("/api/downloads/calder", () => reply("")), "/api/downloads/calder answered 200, not 401"],
    ["one answer from another version", only("/templates/calder", () => reply(`templates/calder ${TEXT}`, 200, { "x-release": "other" })), "/templates/calder was not answered by the new version"],
    ["Worker of another version", only("/api/mcp", () => reply("{}", 200, { "x-release": "other" })), "/api/mcp was not answered by the new version"],
  ])("never shows visitors a version with: %s", async (_name, broken, message) => {
    build("b");
    alter = broken;
    await expect(run("b")).rejects.toThrow("Not published. The previous version is active.");
    expect(problem()).toContain(`failed at 0% of the visitors: ${message}`);
    expect(commands).toEqual(["upload b", "old@100% b@0%", "old@100%"]);
  });

  it("does not take the old version's answers for the new one's when the header is ignored", async () => {
    build("b");
    sites.old = { ...read(out), "/release.json": sites.old["/release.json"], mark: "b-older" }; // The very same files.
    ignoreHeader = true;
    await expect(run("b")).rejects.toThrow("The previous version is active.");
    expect(problem()).toContain("was not answered by the new version");
    expect(share).toEqual({ old: 100 });
  });

  it("allows noindex on the 404, login, and request-sent pages only", async () => {
    build("b", [...PAGES, "login", "404", "request-sent"]);
    put("out/404.html", '<meta name="robots" content="noindex"/>');
    for (const page of ["login", "request-sent"]) {
      put(`out/${page}.html`, '<meta name="robots" content="noindex, nofollow"/>');
    }
    await run("b");
    expect(share).toEqual({ b: 100 });

    share = { old: 100 };
    commands = [];
    put("out/nested/request-sent.html", '<meta name="robots" content="noindex, nofollow"/>');
    await expect(run("b")).rejects.toThrow("1 pages in this build have noindex, which hides them from search engines: nested/request-sent.html");
    expect(commands).toEqual([]);
  });

  it.each(["/api/votes", "/api/downloads"])("does not take a stored answer of the old version for the new one's: %s", async address => {
    build("b");
    stored = new Map();
    alter = (asked, isNew) => (isNew && asked === address ? reply("", 503) : undefined);
    await expect(run("b")).rejects.toThrow("Not published. The previous version is active.");
    expect(problem()).toContain(`failed at 0% of the visitors: ${address} gives no counts`);
    expect(commands).toEqual(["upload b", "old@100% b@0%", "old@100%"]);
  });

  it("waits for a slow location before it judges", async () => {
    build("b");
    let slow = 11;
    alter = (address, isNew) => (isNew && address === "/" && slow-- > 0 ? reply("", 500) : undefined);
    await run("b");
    expect(waits).toBe(11);
    expect(share).toEqual({ b: 100 });
  });

  it("does not blame the new version for votes that were already down", async () => {
    build("b");
    alter = address => (address === "/api/votes" ? reply("", 503) : undefined);
    await run("b");
    expect(share).toEqual({ b: 100 });
    expect(vi.mocked(console.warn).mock.calls[0][0]).toContain("/api/votes gives no counts, but it was already down");
  });

  it("does blame it when votes work again on the previous version", async () => {
    build("b");
    let asked = 0;
    alter = (address, isNew) => (address === "/api/votes" && (isNew || asked++ === 0) ? reply("", 503) : undefined);
    await expect(run("b")).rejects.toThrow("Not published.");
    expect(problem()).toContain("/api/votes gives no counts");
  });

  /** The new version passes at 0% and breaks once everyone gets it. */
  const breaksWhenLive = () => { alter = (address, isNew) => (isNew && address === "/" && share.b === 100 ? reply("", 500) : undefined); };

  it("tries the go-back again after one failure", async () => {
    build("b");
    breaksWhenLive();
    let failures = 1;
    onDeploy = next => { if (next.old === 100 && !("b" in next) && failures-- > 0) throw new Error("internal error"); };
    await expect(run("b")).rejects.toThrow("Not published. The previous version is active.");
    expect(problem()).toContain("failed while going live or just after: / answered 500, not 200");
    expect(commands.slice(-3)).toEqual(["b@100%", "old@100%", "old@100%"]);
    expect(share).toEqual({ old: 100 });
  });

  it("says that the bad version is live when the go-back never works", async () => {
    build("b");
    breaksWhenLive();
    onDeploy = next => { if (next.old === 100 && !("b" in next)) throw new Error("internal error"); };
    await expect(run("b")).rejects.toThrow(
      "THE BAD VERSION b IS LIVE. Go back now:\nnpx wrangler versions deploy old@100% --name openlanding-site --env= --yes");
    expect(commands.filter(command => command === "old@100%")).toHaveLength(5);
  });

  it("leaves visitors on the previous version when the go-back fails at 0%", async () => {
    build("b");
    alter = only("/", () => reply("", 500));
    onDeploy = next => { if (!("b" in next)) throw new Error("internal error"); };
    await expect(run("b")).rejects.toThrow("Not published. Visitors still get the previous version");
    expect(share).toEqual({ old: 100, b: 0 });
  });

  it("goes on when a call timed out but went through, and goes back when it did not", async () => {
    build("b");
    onDeploy = (next, apply) => { if (next.b === 100) { apply(); throw new Error("took longer than 2 minutes"); } };
    await run("b");
    expect(share).toEqual({ b: 100 });

    share = { old: 100 };
    build("b");
    onDeploy = next => { if (next.b === 100) throw new Error("took longer than 2 minutes"); };
    await expect(run("b")).rejects.toThrow("Not published. The previous version is active.");
    expect(share).toEqual({ old: 100 });
  });

  it("publishes over a version that a stopped run left at 0%, but not over a split", async () => {
    build("b");
    share = { old: 100, stopped: 0 };
    await run("b");
    expect(commands).toEqual(["upload b", "old@100% b@0%", "b@100%"]);
    share = { old: 50, b: 50 };
    commands = [];
    await expect(run("b")).rejects.toThrow("Visitors are split between versions (b@50% old@50%)");
    expect(commands).toEqual([]);
  });

  it("asks for an old file again after a server error, and stops before uploading if it stays", async () => {
    build("b");
    let failures = 2;
    alter = address => (address.endsWith("/a.js") && failures-- > 0 ? reply("", 502) : undefined);
    await run("b");
    expect(statics()).toContain("/_next/static/a.js");

    share = { old: 100 };
    commands = [];
    build("b");
    failures = 99;
    await expect(run("b")).rejects.toThrow("answered 502 for a.js");
    alter = address => (address === "/release.json" ? reply("", 503) : undefined);
    await expect(run("b")).rejects.toThrow("answered 503 for /release.json");
    expect(commands).toEqual([]);
  });

  it("counts the files after the old ones are added", async () => {
    build("b");
    for (let index = 0; index < 12; index += 1) put(`out/${index}.txt`, "");
    vi.spyOn(limits, "MAX_FILES", "get").mockReturnValue(20 as never);
    await expect(run("b")).rejects.toThrow("Over the Cloudflare limit: 24 files with the old ones, 20 allowed.");
    expect(commands).toEqual([]);
  });

  it("compares with the last release published by hand when there is no release.json", async () => {
    build("b");
    delete sites.old["/release.json"];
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
    expect(workflow).toContain("\non:\n  push:\n    branches: [master]\n\npermissions:\n  contents: read\n  actions: read");
    expect(workflow).toContain("    concurrency:\n      group: publish\n      cancel-in-progress: false\n");
    expect(workflow).toContain("  notify-indexnow:\n    needs: publish\n");
    expect(workflow).toContain("          ref: master\n");
    expect(workflow).toContain("    environment: cloudflare\n");
  });

  it("stores no build output, which strangers could download", () => {
    expect(workflow).not.toMatch(/actions\/(cache|upload-artifact)/);
  });
});
