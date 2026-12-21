import { readFileSync } from "node:fs";
import path from "node:path";
import {
  resolveLocalDownloadsDir,
  resolveSafeLocalHtmlPath,
  type DownloadsEnv,
} from "./storage";

// Live-only "free template from openlanding.page" bar (docs/seo.md, "Live template info bar"),
// added to the response only: stored download bundles are never modified.
const TEMPLATE_BAR = '<script src="/olp-template-bar.js" defer data-olp-chrome></script>';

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

export function resolveImportedHtmlCacheDir(cwd: string = process.cwd()): string {
  return path.resolve(cwd, ".openlanding-page", "imported-html");
}

function buildFixtureHtml(slug: ImportedHtmlSlug): string {
  return [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    '<meta charset="utf-8" />',
    `<title>${slug} — OpenLandingPage</title>`,
    "</head>",
    "<body>",
    `<main><h1>${slug}</h1><p>Offline CI fixture for ${slug}.</p></main>`,
    "</body>",
    "</html>",
  ].join("");
}

export function readImportedTemplateHtml(
  slug: ImportedHtmlSlug,
  options?: { cwd?: string; env?: DownloadsEnv },
): string {
  const cwd = options?.cwd ?? process.cwd();
  const env = options?.env ?? process.env;

  const candidateDirs: string[] = [];
  if (env.DOWNLOADS_LOCAL_DIR?.trim()) {
    candidateDirs.push(resolveLocalDownloadsDir(cwd, env));
  }
  candidateDirs.push(resolveImportedHtmlCacheDir(cwd));
  candidateDirs.push(path.resolve(cwd, ".local-downloads"));

  for (const dir of candidateDirs) {
    const filePath = resolveSafeLocalHtmlPath(slug, dir);
    if (filePath) {
      return readFileSync(filePath, "utf8");
    }
  }

  if (env.VERCEL !== "1" && env.DOWNLOADS_ALLOW_FIXTURE_FALLBACK === "1") {
    return buildFixtureHtml(slug);
  }

  throw new Error(
    `Missing imported HTML template "${slug}". Run "bun run downloads:fetch-imported" (with R2 credentials) or populate .local-downloads/${slug}.html.`,
  );
}

export function serveImportedTemplateHtml(
  slug: ImportedHtmlSlug,
  options?: { cwd?: string; env?: DownloadsEnv },
): Response {
  const html = readImportedTemplateHtml(slug, options);
  const end = html.lastIndexOf("</body>");
  const live =
    end < 0 ? html + TEMPLATE_BAR : html.slice(0, end) + TEMPLATE_BAR + html.slice(end);
  return new Response(live, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
