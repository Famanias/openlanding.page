import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { TEMPLATES } from "../src/app/(index)/data/templates";
import { IMPORTED_HTML_SLUGS, resolveImportedHtmlDir } from "../src/lib/imported-html";
import {
  resolveTemplateFavicon,
  validateFaviconBytes,
  validateHtmlFavicon,
} from "./favicon-utils";
import { resolveRouteDir } from "./template-files";

const IMPORTED_SET = new Set<string>(IMPORTED_HTML_SLUGS);

export interface CheckFaviconsOptions {
  root?: string;
  templates?: ReadonlyArray<{ slug: string }>;
}

export interface CheckFaviconsResult {
  ok: boolean;
  checkedTemplates: number;
  errors: string[];
}

export function checkFavicons(options?: CheckFaviconsOptions): CheckFaviconsResult {
  const root = options?.root ?? process.cwd();
  const templates = options?.templates ?? TEMPLATES;
  const errors: string[] = [];
  const importedDir = resolveImportedHtmlDir(root);

  for (const template of templates) {
    const { slug } = template;
    if (IMPORTED_SET.has(slug)) {
      const htmlPath = path.join(importedDir, `${slug}.html`);
      if (!fs.existsSync(htmlPath)) {
        errors.push(`[${slug}] (imported-html): missing imported-html/${slug}.html`);
        continue;
      }
      const html = fs.readFileSync(htmlPath, "utf8");
      if (html.includes("Offline CI fixture")) {
        errors.push(`[${slug}] (imported-html): contains Offline CI fixture`);
        continue;
      }
      const htmlCheck = validateHtmlFavicon(slug, html);
      if (!htmlCheck.ok) {
        errors.push(...htmlCheck.errors.map((e) => `[${slug}] (imported-html): ${e}`));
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

  return {
    ok: errors.length === 0,
    checkedTemplates: templates.length,
    errors,
  };
}

function main(): void {
  const localResult = checkFavicons();
  if (!localResult.ok) {
    console.error(`favicons: ${localResult.errors.length} error(s):`);
    for (const err of localResult.errors) {
      console.error(`  ${err}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(`favicons: ok (${localResult.checkedTemplates} templates verified)`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main();
}
