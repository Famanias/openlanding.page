import path from "node:path";
import { pathToFileURL } from "node:url";
import { createR2Client } from "../src/lib/downloads/r2-client";
import {
  isPathInsideDir,
  resolveLocalDownloadsDir,
  resolveR2ConfigFromEnv,
} from "../src/lib/downloads/storage";
import { enableTemplateDownload, selectSlugs } from "./standalone/config";
import { loadLocalEnv } from "./standalone/env";
import { exportTemplate } from "./standalone/export";
import { syncDownloadsToR2 } from "./sync-downloads-r2";

export function parseExportCliArgs(
  rawArgs: string[],
  cwd: string = process.cwd(),
): {
  list: boolean;
  upload: boolean;
  allowPublic: boolean;
  enableDownload: boolean;
  explicitOutput: boolean;
  output: string;
  selectorArgs: string[];
} {
  const args = [...rawArgs];
  const takeFlag = (flag: string): boolean => {
    const idx = args.indexOf(flag);
    if (idx === -1) return false;
    args.splice(idx, 1);
    return true;
  };

  const list = takeFlag("--list");
  const upload = takeFlag("--upload");
  const allowPublic = takeFlag("--allow-public");
  const enableDownload = takeFlag("--enable-download");

  const outputIndex = args.indexOf("--output");
  if (
    outputIndex !== -1 &&
    (!args[outputIndex + 1] || args[outputIndex + 1].startsWith("--"))
  ) {
    throw new Error("--output requires a directory");
  }

  const explicitOutput = outputIndex !== -1;
  const output = explicitOutput
    ? path.resolve(cwd, args.splice(outputIndex, 2)[1] ?? "")
    : resolveLocalDownloadsDir(cwd, process.env, { allowPublic });

  if (!allowPublic && isPathInsideDir(output, path.resolve(cwd, "public"))) {
    throw new Error(
      `Refusing to export standalone HTML into public/ (${output}). Use .local-downloads/ (default) or pass --allow-public explicitly.`,
    );
  }

  return { list, upload, allowPublic, enableDownload, explicitOutput, output, selectorArgs: args };
}

export function resolveSlugsToEnableDownload(params: {
  slugs: readonly string[];
  upload: boolean;
  enableDownload: boolean;
  syncResult?: { uploaded: readonly string[]; skipped: readonly string[] };
}): string[] {
  if (params.upload && params.syncResult) {
    return [...new Set([...params.syncResult.uploaded, ...params.syncResult.skipped])];
  }
  if (params.enableDownload) {
    return [...params.slugs];
  }
  return [];
}

async function main() {
  loadLocalEnv();
  const { list, upload, enableDownload, output, selectorArgs } = parseExportCliArgs(
    process.argv.slice(2),
  );
  const slugs = selectSlugs(selectorArgs, { outputDirectory: output });
  if (list) {
    console.log(slugs.join("\n"));
    return;
  }
  if (!slugs.length) {
    console.log("No component templates selected.");
    return;
  }

  for (const slug of slugs) {
    console.log(JSON.stringify(await exportTemplate(slug, output)));
  }

  let syncResult: { uploaded: string[]; skipped: string[] } | undefined;
  if (upload) {
    const r2Config = resolveR2ConfigFromEnv();
    if (!r2Config) {
      throw new Error(
        "Missing R2 credentials for --upload (set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET).",
      );
    }
    syncResult = await syncDownloadsToR2({
      fromDir: output,
      slugs,
      client: createR2Client(r2Config),
    });
    console.log(
      `downloads:upload: ${syncResult.uploaded.length} uploaded, ${syncResult.skipped.length} unchanged`,
    );
  }

  const slugsToEnable = resolveSlugsToEnableDownload({
    slugs,
    upload,
    enableDownload,
    syncResult,
  });
  for (const slug of slugsToEnable) {
    if (enableTemplateDownload(slug, process.cwd())) {
      console.log(`export:templates: enabled hasDownload: true for ${slug}`);
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
}
