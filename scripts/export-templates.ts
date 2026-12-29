import path from "node:path";
import { pathToFileURL } from "node:url";
import { createR2Client } from "../src/lib/downloads/r2-client";
import {
  resolveLocalDownloadsDir,
  resolveR2ConfigFromEnv,
} from "../src/lib/downloads/storage";
import { enableTemplateDownload, selectSlugs } from "./standalone/config";
import { loadLocalEnv } from "./standalone/env";
import { exportTemplate } from "./standalone/export";
import { syncDownloadsToR2 } from "./sync-downloads-r2";

function isInsideDir(targetPath: string, parentDir: string): boolean {
  const rel = path.relative(path.resolve(parentDir), path.resolve(targetPath));
  return rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel));
}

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

  if (!allowPublic && isInsideDir(output, path.resolve(cwd, "public"))) {
    throw new Error(
      `Refusing to export standalone HTML into public/ (${output}). Use .local-downloads/ (default) or pass --allow-public explicitly.`,
    );
  }

  return { list, upload, allowPublic, enableDownload, explicitOutput, output, selectorArgs: args };
}

async function main() {
  loadLocalEnv();
  const { list, upload, enableDownload, explicitOutput, output, selectorArgs } = parseExportCliArgs(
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

  if (upload) {
    const r2Config = resolveR2ConfigFromEnv();
    if (!r2Config) {
      throw new Error(
        "Missing R2 credentials for --upload (set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET).",
      );
    }
    const result = await syncDownloadsToR2({
      fromDir: output,
      slugs,
      client: createR2Client(r2Config),
    });
    console.log(
      `downloads:upload: ${result.uploaded.length} uploaded, ${result.skipped.length} unchanged`,
    );
  }

  if (!explicitOutput || upload || enableDownload) {
    for (const slug of slugs) {
      if (enableTemplateDownload(slug, process.cwd())) {
        console.log(`export:templates: enabled hasDownload: true for ${slug}`);
      }
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
}
