import path from "node:path/posix";
import { pathToFileURL } from "node:url";
import { readTemplateFiles, resolveRouteDir } from "./template-files";
import { TEMPLATES, type SourceFile, type TemplateSlug } from "./templates.config";

const SPECIFIER =
  /(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g;
const TAILWIND_IMPORT = /@import\s+['"]tailwindcss['"](?:\s+source\(([^)]+)\))?/g;

export type IsolationViolation = { path: string; specifier: string };

/** A template may import npm packages and files inside its own `src/app/(<folder>)/` only. A few folders are not named after their slug. */
export function findIsolationViolations(slug: string, files: SourceFile[]): IsolationViolation[] {
  const dir = resolveRouteDir(slug);
  const root = `src/app/(${dir})/`;
  const violations: IsolationViolation[] = [];
  for (const file of files) {
    if (file.path.endsWith(".css")) {
      for (const match of file.source.matchAll(TAILWIND_IMPORT)) {
        const sourceArg = match[1]?.trim();
        if (isCssSourceViolation(sourceArg, file.path, root)) violations.push({ path: file.path, specifier: match[0] });
      }
      continue;
    }
    for (const match of file.source.matchAll(SPECIFIER)) {
      const specifier = match[1] ?? match[2] ?? match[3];
      if (isViolation(specifier, file.path, root, dir)) violations.push({ path: file.path, specifier });
    }
  }
  return violations;
}

function isCssSourceViolation(sourceArg: string | undefined, filePath: string, root: string): boolean {
  if (!sourceArg) return true;
  if (sourceArg === "none") return false;
  const unquoted = sourceArg.replace(/^['"]|['"]$/g, "");
  if (!unquoted || unquoted.startsWith("/")) return true;
  const resolved = path.normalize(path.join(path.dirname(filePath), unquoted));
  const rootNoSlash = root.slice(0, -1);
  return resolved !== rootNoSlash && !resolved.startsWith(root);
}

const IMPORTED_HTML_HELPER_PATH = "src/lib/downloads/imported-html";

function isViolation(specifier: string, filePath: string, root: string, dir: string): boolean {
  if (specifier.startsWith("@/") || specifier.startsWith("~/") || specifier.startsWith("/")) return true;
  if (!specifier.startsWith(".")) return false; // npm package
  const resolved = path.normalize(path.join(path.dirname(filePath), specifier));
  if (resolved.startsWith(root)) return false;
  // Imported-HTML live routes delegate to the single shared helper instead of reading public/downloads/.
  const normalizedFilePath = filePath.replace(/\\/g, "/");
  if (
    normalizedFilePath === `src/app/(${dir})/${dir}/route.ts` &&
    (resolved === IMPORTED_HTML_HELPER_PATH || resolved === `${IMPORTED_HTML_HELPER_PATH}.ts`)
  ) {
    return false;
  }
  return true;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  let failed = false;
  for (const slug of Object.keys(TEMPLATES) as TemplateSlug[]) {
    for (const v of findIsolationViolations(slug, readTemplateFiles(slug))) {
      console.error(`isolation: ${v.path} imports "${v.specifier}"`);
      failed = true;
    }
  }
  if (failed) process.exit(1);
  console.log("isolation: ok");
}
