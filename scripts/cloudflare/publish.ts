import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { matchRedirect, type RedirectRule } from "../../cloudflare/redirect";
import { SITE_URL } from "../../src/lib/site";
import firstRelease from "./first-release.json";

/** Published as /release.json, so the next run knows what is really live, also after a manual go-back. */
interface Release { commit: string; pages: string[]; files: string[] }

export interface PublishOptions {
  outDir: string;
  generatedDir: string;
  commit: string;
  /** Runs wrangler and returns its normal output. */
  wrangler: (...args: string[]) => string;
  /** Uploads without going live and returns the new version's id. */
  upload: () => string;
  fetch: typeof fetch;
  wait: () => Promise<unknown>;
}

const LIVE_CHECK_TRIES = 12;

const listFiles = (dir: string) => fs.readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => path.relative(dir, path.join(entry.parentPath, entry.name)).replaceAll("\\", "/"));

/** Puts a finished build live. If the live check fails, the previous version is made active again and this throws. */
export async function publish({ outDir, generatedDir, commit, wrangler, upload, fetch, wait }: PublishOptions): Promise<void> {
  const get = (address: string) => fetch(`${SITE_URL}${address}`, { redirect: "manual", signal: AbortSignal.timeout(30_000) });

  const reply = await get(`/release.json?${commit}`);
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
      const old = await get(`/_next/static/${file}`);
      if (old.status === 404) return; // Not live, so no open tab can need it.
      if (old.status !== 200) throw new Error(`The live site answered ${old.status} for ${file}.`);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, Buffer.from(await old.arrayBuffer()));
      carried += 1;
    }));
  }
  fs.writeFileSync(path.join(outDir, "release.json"), JSON.stringify(release));
  console.log(`${pages.size} pages. ${carried} of ${missing.length} old files carried over from ${live.commit}.`);

  const { versions } = JSON.parse(wrangler("deployments", "status", "--json")) as { versions: { version_id: string; percentage: number }[] };
  const previous = versions.map(version => `${version.version_id}@${version.percentage}%`);
  if (previous.length === 0) throw new Error("Cloudflare names no active version, so there is nothing to go back to.");
  const version = upload();

  const problem = async (): Promise<string | null> => {
    const check = await get(`/release.json?${version}`);
    const seen = check.status === 200 ? ((await check.json()) as Release).commit : check.status;
    if (seen !== commit) return `/release.json shows ${seen}, not ${commit}`;
    // A page, an imported page, a route that needs the Worker and its secrets, and a download without sign-in.
    for (const [address, status] of [["/", 200], ["/templates/velora", 200], [`/api/votes?${version}`, 200], ["/api/downloads/calder", 401]] as const) {
      const answer = await get(address);
      if (answer.status !== status) return `${address} answered ${answer.status}, not ${status}`;
    }
    const robots = await (await get("/robots.txt")).text();
    return robots === fs.readFileSync(path.join(outDir, "robots.txt"), "utf8") ? null : "/robots.txt is not the file from this build";
  };
  try {
    wrangler("versions", "deploy", `${version}@100%`, "--yes");
    for (let tries = 1; ; tries += 1) {
      const found = await problem().catch((error: Error) => error.message);
      if (!found) break;
      if (tries === LIVE_CHECK_TRIES) throw new Error(found);
      await wait();
    }
  } catch (error) {
    console.error(`Version ${version} failed: ${(error as Error).message}. Going back to ${previous.join(" ")}.`);
    wrangler("versions", "deploy", ...previous, "--yes");
    throw new Error("Not published. The previous version is active again.", { cause: error });
  }
  console.log(`Live: ${commit}, version ${version}. To go back: version ${previous.join(" ")}.`);
}

/** Build logs are public. Wrangler can list the signed-in files' secret folder and, on errors, the account's email address. */
export const publicLog = (output: string) => output.split("\n").filter(line => !line.includes("_gated")).join("\n")
  .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "(email hidden)");

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const outputFile = path.join(os.tmpdir(), `wrangler-${process.pid}.ndjson`);
  const wrangler = (...args: string[]) => {
    try {
      return execFileSync(process.execPath, ["node_modules/wrangler/bin/wrangler.js", ...args, "--name", "openlanding-site", "--env="], {
        encoding: "utf8", stdio: "pipe", maxBuffer: 64 * 1024 * 1024, env: { ...process.env, WRANGLER_OUTPUT_FILE_PATH: outputFile },
      });
    } catch (error) {
      const { stdout, stderr } = error as { stdout: string; stderr: string };
      throw new Error(`wrangler ${args[0]} ${args[1]} failed.\n${publicLog(`${stdout}\n${stderr}`)}`); // No cause: it holds the full output.
    }
  };
  const commit = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  publish({
    outDir: "dist-cloudflare",
    generatedDir: "cloudflare/generated",
    commit,
    wrangler,
    upload: () => {
      console.log(publicLog(wrangler("versions", "upload", "--tag", commit.slice(0, 8), "--message", "Published from GitHub")));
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
