import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { matchRedirect, type RedirectRule } from "../../cloudflare/redirect";
import { SITE_URL } from "../../src/lib/site";
import { MAX_FILES } from "./export-static";
import firstRelease from "./first-release.json";

/** Published as /release.json, so the next run knows what is really live, also after a manual go-back. */
interface Release { commit: string; pages: string[]; files: string[] }

export interface PublishOptions {
  outDir: string;
  generatedDir: string;
  commit: string;
  /** Runs wrangler and returns its normal output. */
  wrangler: (...args: string[]) => string;
  /** Uploads without going live and returns the new version's id. The Worker must answer with X-Release: `release`. */
  upload: (release: string) => string;
  fetch: typeof fetch;
  wait: () => Promise<unknown>;
}

const WORKER = "openlanding-site";
const CHECK_TRIES = 12;
const GO_BACK_TRIES = 5;
/** Home, a gallery page, a template and an imported template. */
const CHECKED_PAGES = { "/": "index.html", "/landing-page-templates/calder": "landing-page-templates/calder.html", "/templates/calder": "templates/calder.html", "/templates/velora": "templates/velora.html" };
/** Checked demo pages that must send X-Robots-Tag: noindex, nofollow (Phase 1 de-indexing). */
const NOINDEX_DEMO_PAGES = new Set(["/templates/calder", "/templates/velora"]);

/** The only pages that search engines should not list. */
const HIDDEN_PAGES = ["404.html", "login.html", "request-sent.html"];

/** Refuses a build with a blank main page, or with any page hidden from search engines by mistake. A comparison with the build cannot see that. */
export function assertGoodPages(outDir: string): void {
  const read = (file: string) => fs.readFileSync(path.join(outDir, file), "utf8");
  for (const file of Object.values(CHECKED_PAGES)) {
    const text = read(file).replace(/<(script|style)\b[\s\S]*?<\/\1>|<[^>]+>/gi, " ").replace(/\s+/g, " ");
    if (text.length < 1000) throw new Error(`${file} in this build is blank or nearly blank.`);
  }
  const hidden = listFiles(outDir).filter(file => file.endsWith(".html") && !HIDDEN_PAGES.includes(file) && (read(file).match(/<meta\b[^>]*>/gi) ?? [])
    .some(tag => /\bname=["']?(robots|googlebot)\b/i.test(tag) && /\b(noindex|none)\b/i.test(tag)));
  if (hidden.length > 0) throw new Error(`${hidden.length} pages in this build have noindex, which hides them from search engines: ${hidden.slice(0, 20).join(", ")}`);
}

type Counts = Record<string, unknown> | null;
/** Both need the database. An error text must not count as an answer. */
const COUNTS: Record<string, (counts: Counts) => boolean> = {
  "/api/votes": counts => { const calder = counts?.calder as Counts; return Number.isInteger(calder?.up) && Number.isInteger(calder?.down); },
  "/api/downloads": counts => Number.isInteger(counts?.calder),
};

const listFiles = (dir: string) => fs.readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => path.relative(dir, path.join(entry.parentPath, entry.name)).replaceAll("\\", "/"));

/**
 * Puts a finished build live. The new version first gets 0% of the visitors and is checked there.
 * If anything fails, the previous version is made the only active one again and this throws.
 */
export async function publish({ outDir, generatedDir, commit, wrangler, upload, fetch, wait }: PublishOptions): Promise<void> {
  const get = (address: string, init?: RequestInit) =>
    fetch(`${SITE_URL}${address}`, { ...init, redirect: "manual", signal: AbortSignal.timeout(30_000) });
  const getOld = async (address: string): Promise<Response> => {
    for (let tries = 1; ; tries += 1) {
      const reply = await get(address).catch((error: Error) => error);
      if (reply instanceof Response && (reply.status < 500 || tries === 3)) return reply;
      if (tries === 3) throw reply;
      await wait();
    }
  };
  const built = (file: string) => fs.readFileSync(path.join(outDir, file));

  assertGoodPages(outDir);

  const reply = await getOld(`/release.json?${commit}`);
  // 404: the live version was published by hand, before this file existed.
  if (reply.status !== 200 && reply.status !== 404) throw new Error(`The live site answered ${reply.status} for /release.json.`);
  const live: Release = reply.status === 200 ? await reply.json() : firstRelease;

  const release: Release = {
    commit,
    pages: listFiles(outDir).filter(file => file.endsWith(".html"))
      .map(file => `/${file.replace(/\.html$/, "").replace(/^index$/, "")}`).sort(),
    files: listFiles(path.join(outDir, "_next/static")).sort(),
  };
  const pages = new Set(release.pages);
  const rules = JSON.parse(fs.readFileSync(path.join(generatedDir, "redirects.json"), "utf8")) as RedirectRule[];
  const lost = live.pages.filter(page => !pages.has(page) && !matchRedirect(new URL(page, SITE_URL), rules));
  if (lost.length > 0) {
    throw new Error(`${lost.length} live pages are missing from this build (${pages.size} pages, live has ${live.pages.length}). ` +
      `Restore them or redirect them in next.config.ts: ${lost.slice(0, 20).join(", ")}`);
  }

  // Open tabs still ask for the live release's own files. Files it carried over itself are not in its list, so nothing piles up.
  const own = new Set(release.files);
  const missing = live.files.filter(file => !own.has(file));
  let carried = 0;
  for (let index = 0; index < missing.length; index += 8) {
    await Promise.all(missing.slice(index, index + 8).map(async file => {
      const target = path.resolve(outDir, "_next/static", file);
      if (!target.startsWith(path.resolve(outDir, "_next/static") + path.sep)) throw new Error(`Bad file name in the live release: ${file}`);
      const old = await getOld(`/_next/static/${file}`);
      if (old.status === 404) return; // Not live, so no open tab can need it.
      if (old.status !== 200) throw new Error(`The live site answered ${old.status} for ${file}.`);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, Buffer.from(await old.arrayBuffer()));
      carried += 1;
    }));
  }
  fs.writeFileSync(path.join(outDir, "release.json"), JSON.stringify(release));

  // Every answer of the new version carries this mark, files and Worker alike. Two builds of one commit differ too.
  const mark = `${commit.slice(0, 8)}-${randomUUID()}`;
  const headers = built("_headers").toString();
  if (!headers.startsWith("/*\n")) throw new Error("_headers must start with the rule for every file.");
  fs.writeFileSync(path.join(outDir, "_headers"), headers.replace("/*\n", `/*\n  X-Release: ${mark}\n`));

  const count = listFiles(outDir).length;
  if (count > MAX_FILES) throw new Error(`Over the Cloudflare limit: ${count} files with the old ones, ${MAX_FILES} allowed.`);
  console.log(`${pages.size} pages, ${count} files. ${carried} of ${missing.length} old files carried over from ${live.commit}.`);

  /** What Cloudflare says is active, such as "<id>@0% <id>@100%". */
  const active = () => (JSON.parse(wrangler("deployments", "status", "--json")) as { versions: { version_id: string; percentage: number }[] })
    .versions.map(version => `${version.version_id}@${version.percentage}%`).sort();
  // A run that was stopped can leave its version at 0%.
  const serving = active().filter(version => !version.endsWith("@0%"));
  if (serving.length !== 1 || !serving[0].endsWith("@100%")) {
    throw new Error(`Visitors are split between versions (${serving.join(" ")}). Give one of them 100% in Cloudflare first.`);
  }
  const previous = serving[0];

  /** Only accepts an answer of the new version: Cloudflare ignores the version header without saying so. */
  const ask = async (address: string, init?: RequestInit) => {
    const answer = await get(address, init);
    if (answer.headers.get("x-release") !== mark) throw new Error(`${address} was not answered by the new version`);
    return answer;
  };
  const countsWork = async (address: string, init?: RequestInit) => {
    const answer = await (init ? ask : get)(`${address}?${randomUUID()}`, init); // The Worker stores answers per address, for all versions.
    return answer.status === 200 && COUNTS[address](await answer.json().catch(() => null) as Counts);
  };
  const downBefore = new Set<string>();
  for (const address of Object.keys(COUNTS)) if (!(await countsWork(address).catch(() => false))) downBefore.add(address);

  const version = upload(mark);
  const next = `${version}@100%`;

  const deploy = async (...versions: string[]) => {
    try {
      wrangler("versions", "deploy", ...versions, "--yes");
    } catch (error) {
      // A call that failed or timed out may still have gone through, so Cloudflare's own state decides.
      await wait();
      if (active().join(" ") !== [...versions].sort().join(" ")) throw error;
      console.warn(`Wrangler failed, but Cloudflare shows ${versions.join(" ")} as active.`);
    }
  };

  const checkFile = async (address: string, file: string, init?: RequestInit) => {
    const answer = await ask(address, init);
    if (answer.status !== 200) throw new Error(`${address} answered ${answer.status}, not 200`);
    const robots = answer.headers.get("x-robots-tag") ?? "";
    if (NOINDEX_DEMO_PAGES.has(address)) {
      if (!/\bnoindex\b/i.test(robots) || !/\bnofollow\b/i.test(robots)) throw new Error(`${address} is missing noindex, nofollow`);
    } else if (/\b(noindex|none)\b/i.test(robots)) {
      throw new Error(`${address} is sent with noindex`);
    }
    if (!Buffer.from(await answer.arrayBuffer()).equals(built(file))) throw new Error(`${address} is not the file from this build`);
  };
  const checkWorker = async (address: string, expected: string, seen: (answer: Response) => unknown, init?: RequestInit) => {
    const answer = await ask(address, init);
    if (!(await seen(answer))) throw new Error(`${address} answered ${answer.status}, not ${expected}`);
  };
  const checkGate = (init?: RequestInit) => checkWorker("/api/downloads/calder", "401", answer => answer.status === 401, init);

  const checkAll = async () => {
    const init = { headers: { "Cloudflare-Workers-Version-Overrides": `${WORKER}="${version}"` } };
    const assets = new Set(built("index.html").toString().match(/\/_next\/static\/[^"'\\?\s)]+\.(?:js|css)/g));
    const files = [...Object.entries(CHECKED_PAGES), ["/robots.txt", "robots.txt"], ...[...assets].map(asset => [asset, asset.slice(1)])];
    await Promise.all(files.map(([address, file]) => checkFile(address, file, init)));
    await checkGate(init);
    for (const [provider, page] of [["google", "https://accounts.google.com/"], ["github", "https://github.com/login/oauth/"]]) {
      await checkWorker(`/api/auth/${provider}`, "the sign-in page", answer => answer.headers.get("location")?.startsWith(page), init);
    }
    const call = { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "get_template_prompt", arguments: { slug: "calder" } } };
    await checkWorker("/api/mcp", "a prompt", async answer => {
      const body = await answer.json().catch(() => null) as { result?: { isError?: boolean; content?: { text?: string }[] } } | null;
      return answer.status === 200 && !body?.result?.isError && body?.result?.content?.[0]?.text;
    }, { method: "POST", body: JSON.stringify(call), headers: { ...init.headers, "Content-Type": "application/json" } });
    for (const address of Object.keys(COUNTS)) {
      if (await countsWork(address, init)) continue;
      if (!downBefore.has(address) || await countsWork(address).catch(() => false)) throw new Error(`${address} gives no counts`);
      console.warn(`${address} gives no counts, but it was already down on the previous version. Not held against this release.`);
    }
  };
  const until = async (check: () => Promise<unknown>) => {
    for (let tries = 1; ; tries += 1) {
      try {
        return await check();
      } catch (error) {
        if (tries === CHECK_TRIES) throw error;
        await wait();
      }
    }
  };

  let wentLive = false;
  try {
    await deploy(previous, `${version}@0%`);
    await until(checkAll);
    wentLive = true;
    await deploy(next);
    await until(async () => { await checkFile("/", "index.html"); await checkGate(); });
  } catch (error) {
    console.error(`Version ${version} failed ${wentLive ? "while going live or just after" : "at 0% of the visitors"}: ${(error as Error).message}. Going back to ${previous}.`);
    let state = "";
    for (let tries = 1; tries <= GO_BACK_TRIES && state !== previous; tries += 1) {
      try {
        await deploy(previous);
        await wait(); // An earlier call that timed out could still arrive.
        state = active().join(" ");
      } catch (failure) {
        console.error(`Going back, try ${tries} of ${GO_BACK_TRIES}: ${(failure as Error).message}`);
        await wait();
      }
    }
    if (state === previous) throw new Error("Not published. The previous version is active.", { cause: error });
    try { state = active().join(" "); } catch { state = ""; }
    const command = `npx wrangler versions deploy ${previous} --name ${WORKER} --env= --yes`;
    if (!wentLive || state.split(" ").includes(previous)) throw new Error(`Not published. Visitors still get the previous version, but the new one may still be listed at 0%. To clean up:\n${command}`, { cause: error });
    throw new Error(`THE BAD VERSION ${version} ${state.includes(next) ? "IS LIVE" : "MAY BE LIVE (Cloudflare does not say)"}. Go back now:\n${command}`, { cause: error });
  }
  console.log(`Live: ${commit}, version ${version}. To go back: version ${previous}.`);
}

/** Build logs are public. Wrangler can list the signed-in files' secret folder and, on errors, the account's email address. */
export const publicLog = (output: string) => output.split("\n").filter(line => !line.includes("_gated")).join("\n")
  .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "(email hidden)");

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const outputFile = path.join(os.tmpdir(), `wrangler-${process.pid}.ndjson`);
  const wrangler = (...args: string[]) => {
    const minutes = args[1] === "upload" ? 15 : 2;
    try {
      // Not bin/wrangler.js: that starts a second process, which would survive the time limit and could still deploy.
      return execFileSync(process.execPath, ["--no-warnings", "node_modules/wrangler/wrangler-dist/cli.js", ...args, "--name", WORKER, "--env="], {
        encoding: "utf8", stdio: "pipe", maxBuffer: 64 * 1024 * 1024, env: { ...process.env, WRANGLER_OUTPUT_FILE_PATH: outputFile },
        timeout: minutes * 60_000, killSignal: "SIGKILL",
      });
    } catch (error) {
      const { stdout, stderr, code } = error as { stdout: string; stderr: string; code?: string };
      const reason = code === "ETIMEDOUT" ? `took longer than ${minutes} minutes` : "failed";
      throw new Error(`wrangler ${args[0]} ${args[1]} ${reason}.\n${publicLog(`${stdout}\n${stderr}`)}`); // No cause: it holds the full output.
    }
  };
  const commit = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  publish({
    outDir: "dist-cloudflare",
    generatedDir: "cloudflare/generated",
    commit,
    wrangler,
    upload: mark => {
      console.log(publicLog(wrangler("versions", "upload", "--tag", commit.slice(0, 8), "--message", "Published from GitHub", "--var", `RELEASE:${mark}`)));
      const entries = fs.readFileSync(outputFile, "utf8").trim().split("\n").map(line => JSON.parse(line) as { type: string; version_id?: string });
      const id = entries.find(entry => entry.type === "version-upload")?.version_id;
      if (!id) throw new Error("Wrangler did not name the uploaded version.");
      return id;
    },
    fetch,
    wait: () => new Promise(resolve => setTimeout(resolve, 10_000)),
  }).catch((error: Error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
