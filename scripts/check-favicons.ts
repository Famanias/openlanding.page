import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { TEMPLATES } from "../src/app/(index)/data/templates";
import {
  IMPORTED_HTML_SLUGS,
  resolveImportedHtmlCacheDir,
} from "../src/lib/downloads/imported-html";
import { createR2Client } from "../src/lib/downloads/r2-client";
import {
  resolveLocalDownloadsDir,
  resolveR2ConfigFromEnv,
} from "../src/lib/downloads/storage";
import { PATCHED_IMPORTED_SLUGS } from "./patch-imported-favicons";
import { loadLocalEnv } from "./standalone/env";
import {
  resolveImportedFavicon,
  resolveTemplateFavicon,
  validateFaviconBytes,
  validateHtmlFavicon,
} from "./standalone/favicon";
import {
  findHeadRange,
  findRawTextClose,
  findTagEnd,
  findTitleClose,
} from "./standalone/watermark";
import { resolveRouteDir } from "./template-files";

const IMPORTED_SET = new Set<string>(IMPORTED_HTML_SLUGS);
const PATCHED_IMPORTED_SET = new Set<string>(PATCHED_IMPORTED_SLUGS);

export interface CheckFaviconsOptions {
  root?: string;
  templates?: ReadonlyArray<{ slug: string }>;
  checkLocalDownloads?: boolean;
}

export interface CheckFaviconsResult {
  ok: boolean;
  checkedTemplates: number;
  checkedLocalDownloads: number;
  errors: string[];
}

export function checkFavicons(options?: CheckFaviconsOptions): CheckFaviconsResult {
  const root = options?.root ?? process.cwd();
  const templates = options?.templates ?? TEMPLATES;
  const checkLocalDownloads = options?.checkLocalDownloads ?? true;
  const errors: string[] = [];

  const importedCacheDir = resolveImportedHtmlCacheDir(root);
  const localDownloadsDir = resolveLocalDownloadsDir(root);

  for (const template of templates) {
    const { slug } = template;
    if (IMPORTED_SET.has(slug)) {
      if (PATCHED_IMPORTED_SET.has(slug)) {
        try {
          const icon = resolveImportedFavicon(slug, root);
          const check = validateFaviconBytes(slug, icon.mime, icon.bytes);
          if (!check.ok) {
            errors.push(...check.errors.map((e) => `[${slug}]: ${e}`));
          }
        } catch (err) {
          errors.push(`[${slug}]: ${err instanceof Error ? err.message : String(err)}`);
        }
      }

      const cachedHtmlPath = path.join(importedCacheDir, `${slug}.html`);
      if (fs.existsSync(cachedHtmlPath)) {
        const html = fs.readFileSync(cachedHtmlPath, "utf8");
        if (!html.includes("Offline CI fixture")) {
          const htmlCheck = validateHtmlFavicon(slug, html);
          if (!htmlCheck.ok) {
            errors.push(
              ...htmlCheck.errors.map((e) => `[${slug}] (imported-html): ${e}`),
            );
          }
        }
      }
      continue;
    }

    const routeDir = resolveRouteDir(slug);
    try {
      const icon = resolveTemplateFavicon(slug, routeDir, root);
      const check = validateFaviconBytes(slug, icon.mime, icon.bytes);
      if (!check.ok) {
        errors.push(...check.errors.map((e) => `[${slug}]: ${e}`));
      }
    } catch (err) {
      errors.push(`[${slug}]: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  let checkedLocalDownloads = 0;
  if (checkLocalDownloads && fs.existsSync(localDownloadsDir)) {
    const activeSlugs = new Set(templates.map((t) => t.slug));
    const entries = fs
      .readdirSync(localDownloadsDir)
      .filter((name) => name.endsWith(".html"))
      .sort();
    for (const file of entries) {
      const slug = file.slice(0, -".html".length);
      if (!activeSlugs.has(slug)) continue;
      const html = fs.readFileSync(path.join(localDownloadsDir, file), "utf8");
      if (html.includes("Offline CI fixture")) continue;
      checkedLocalDownloads += 1;
      const htmlCheck = validateHtmlFavicon(slug, html);
      if (!htmlCheck.ok) {
        errors.push(
          ...htmlCheck.errors.map((e) => `[${slug}] (.local-downloads): ${e}`),
        );
      }
    }
  }

  return {
    ok: errors.length === 0,
    checkedTemplates: templates.length,
    checkedLocalDownloads,
    errors,
  };
}

/**
 * Close a truncated partial `<head>` slice (e.g. from an HTTP 206 Range fetch) by stripping only
 * an unclosed trailing `<style>`/`<script>` block, comment, or truncated tag before appending `</head>`.
 */
export function normalizePartialHeadSlice(slice: string): string {
  if (findHeadRange(slice)) return slice;
  const headOpenMatch = slice.match(/<head(?=[\s>])/i);
  if (!headOpenMatch || headOpenMatch.index === undefined) return slice;
  const headOpenEnd = findTagEnd(slice, headOpenMatch.index);
  if (headOpenEnd === slice.length && !slice.endsWith(">")) {
    return `${slice.slice(0, headOpenMatch.index)}<head></head>`;
  }

  let pos = headOpenEnd;
  while (pos < slice.length) {
    const lt = slice.indexOf("<", pos);
    if (lt === -1) break;
    if (slice.startsWith("<!--", lt)) {
      const commentEnd = slice.indexOf("-->", lt + 4);
      if (commentEnd === -1) {
        return `${slice.slice(0, lt)}</head>`;
      }
      pos = commentEnd + 3;
      continue;
    }
    const tagEnd = findTagEnd(slice, lt);
    if (tagEnd === slice.length && !slice.endsWith(">")) {
      return `${slice.slice(0, lt)}</head>`;
    }
    if (slice[lt + 1] === "!" || slice[lt + 1] === "?" || slice[lt + 1] === "/") {
      pos = tagEnd;
      continue;
    }
    const nameMatch = slice.slice(lt + 1, lt + 32).match(/^([a-zA-Z][a-zA-Z0-9:-]*)(?=[\s/>])/);
    if (!nameMatch) {
      pos = tagEnd;
      continue;
    }
    const tagName = nameMatch[1].toLowerCase();
    if (tagName === "style" || tagName === "script") {
      const closeEnd = findRawTextClose(slice, tagEnd, tagName);
      const closedTag =
        closeEnd < slice.length ||
        new RegExp(`</${tagName}\\s*>$`, "i").test(slice.slice(tagEnd));
      if (!closedTag) {
        return `${slice.slice(0, lt)}</head>`;
      }
      pos = closeEnd;
      continue;
    }
    if (tagName === "title") {
      const closeEnd = findTitleClose(slice, tagEnd);
      const closedTag =
        closeEnd < slice.length || /<\/title\s*>$/i.test(slice.slice(tagEnd));
      if (!closedTag) {
        return `${slice.slice(0, lt)}</head>`;
      }
      pos = closeEnd;
      continue;
    }
    pos = tagEnd;
  }

  return `${slice}</head>`;
}

async function auditR2RangeHeaders(slugs: readonly string[]): Promise<{
  ok: boolean;
  checked: number;
  stale: string[];
  errors: string[];
}> {
  const r2Config = resolveR2ConfigFromEnv();
  if (!r2Config) {
    throw new Error(
      "Missing R2 credentials for --check-r2 (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET).",
    );
  }
  const client = createR2Client(r2Config);
  const stale: string[] = [];
  const errors: string[] = [];
  let nextIdx = 0;
  const concurrency = 6;

  const workers = Array.from({ length: Math.min(concurrency, slugs.length) }, async () => {
    while (nextIdx < slugs.length) {
      const slug = slugs[nextIdx];
      nextIdx += 1;
      try {
        const url = client.presignGetUrl(slug);
        const res = await fetch(url, {
          headers: { Range: "bytes=0-163839" },
          signal: AbortSignal.timeout(30_000),
        });
        if (res.status !== 200 && res.status !== 206) {
          errors.push(`[${slug}] (R2): HTTP ${res.status}`);
          stale.push(slug);
          continue;
        }
        let slice = await res.text();
        // Partial 206 range slices may truncate inside a large inlined <style>/<script> block before </head>.
        if (res.status === 206) {
          slice = normalizePartialHeadSlice(slice);
        }
        const check = validateHtmlFavicon(slug, slice);
        if (!check.ok) {
          stale.push(slug);
          errors.push(...check.errors.map((e) => `[${slug}] (R2): ${e}`));
        }
      } catch (err) {
        stale.push(slug);
        errors.push(`[${slug}] (R2): ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  });

  await Promise.all(workers);
  stale.sort();
  return { ok: stale.length === 0, checked: slugs.length, stale, errors };
}

async function main(): Promise<void> {
  loadLocalEnv();
  const args = new Set(process.argv.slice(2));

  const localResult = checkFavicons();
  if (!localResult.ok) {
    console.error(`favicons: ${localResult.errors.length} error(s):`);
    for (const err of localResult.errors) {
      console.error(`  ${err}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    `favicons: ok (${localResult.checkedTemplates} templates, ${localResult.checkedLocalDownloads} local downloads verified)`,
  );

  if (args.has("--check-r2")) {
    const allSlugs = TEMPLATES.filter((t) => t.hasDownload).map((t) => t.slug);
    const r2Result = await auditR2RangeHeaders(allSlugs);
    if (!r2Result.ok) {
      console.error(
        `favicons --check-r2: ${r2Result.stale.length}/${r2Result.checked} stale R2 bundle(s): ${r2Result.stale.join(", ")}`,
      );
      for (const err of r2Result.errors) {
        console.error(`  ${err}`);
      }
      process.exitCode = 1;
      return;
    }
    console.log(`favicons --check-r2: ok (${r2Result.checked} R2 bundles verified)`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  });
}
