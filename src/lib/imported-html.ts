import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export const IMPORTED_HTML_SLUGS = [
  "auven",
  "axios",
  "cirro",
  "echolog",
  "khora",
  "meridian",
  "nema",
  "orova",
  "pitchlane",
  "rooted",
  "stillwater",
  "strata",
  "velora",
  "vyra",
] as const;

export type ImportedHtmlSlug = (typeof IMPORTED_HTML_SLUGS)[number];

const IMPORTED_SLUG_SET = new Set<string>(IMPORTED_HTML_SLUGS);

export function resolveImportedHtmlDir(cwd: string = process.cwd()): string {
  return path.resolve(cwd, "imported-html");
}

export function readImportedTemplateHtml(
  slug: ImportedHtmlSlug,
  options?: { cwd?: string },
): string {
  if (!IMPORTED_SLUG_SET.has(slug)) {
    throw new Error(`Invalid imported template slug: "${String(slug)}"`);
  }
  const filePath = path.join(resolveImportedHtmlDir(options?.cwd), `${slug}.html`);
  if (!existsSync(filePath)) {
    throw new Error(`Missing imported HTML template at ${filePath}`);
  }
  return readFileSync(filePath, "utf8");
}

export function serveImportedTemplateHtml(
  slug: ImportedHtmlSlug,
  options?: { cwd?: string },
): Response {
  const html = readImportedTemplateHtml(slug, options);
  return new Response(html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
