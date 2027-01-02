import { closeSync, existsSync, openSync, readdirSync, readFileSync, readSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { readTemplateFiles } from "./template-files";
import { TEMPLATES, type SourceFile, type TemplateSlug } from "./templates.config";
import { RAW_TEMPLATES } from "../src/app/(index)/data/templates";
import { IMPORTED_HTML_SLUGS, resolveImportedHtmlDir } from "../src/lib/imported-html";

export type MediaViolation = {
  slug: string;
  type: "missing_file" | "missing_picture_usage" | "unregistered_asset_key" | "invalid_imported_html";
  message: string;
};

/**
 * Validates that templates with registered assets in `assets.generated.ts`:
 * 1. Have corresponding generated webp files on disk in `public/templates/<slug>/`.
 * 2. Actually use `<Picture>` / `<Plate>` or `ASSETS` in their template components so images are rendered.
 * 3. Do not reference unregistered asset keys in template components.
 */
export function findMediaViolations(slug: string, files: SourceFile[]): MediaViolation[] {
  const config = TEMPLATES[slug as TemplateSlug];
  if (config?.mediaExempt) return [];

  const genPath = `src/app/(${slug})/${slug}/assets.generated.ts`;
  if (!existsSync(genPath)) return [];

  const content = readFileSync(genPath, "utf8");
  const assetKeys: string[] = [];
  for (const m of content.matchAll(/"([^"]+)":\s*\{\s*"w":/g)) {
    assetKeys.push(m[1]);
  }
  if (assetKeys.length === 0) return [];

  const violations: MediaViolation[] = [];
  const pubDir = `public/templates/${slug}`;

  // 1. Check generated files exist on disk in pubDir
  if (!existsSync(pubDir)) {
    violations.push({
      slug,
      type: "missing_file",
      message: `Assets registered in ${genPath} but public directory ${pubDir} does not exist`,
    });
  } else {
    const pubFiles = readdirSync(pubDir);
    for (const key of assetKeys) {
      if (!pubFiles.includes(`${key}-800.webp`)) {
        violations.push({
          slug,
          type: "missing_file",
          message: `Registered asset "${key}" is missing generated file ${pubDir}/${key}-800.webp`,
        });
      }
      if (!pubFiles.includes(`${key}-1600.webp`)) {
        violations.push({
          slug,
          type: "missing_file",
          message: `Registered asset "${key}" is missing generated file ${pubDir}/${key}-1600.webp`,
        });
      }
    }
  }

  // 2. Filter code files (ignore generated module, test files, and assets wrapper definition)
  const codeFiles = files.filter(
    (f) =>
      !f.path.endsWith("assets.generated.ts") &&
      !f.path.includes(".test.") &&
      !f.path.endsWith("assets.tsx"),
  );

  const usesAssets = codeFiles.some(
    (f) =>
      f.source.includes("<Picture") ||
      f.source.includes("Picture(") ||
      f.source.includes("Picture ") ||
      f.source.includes("<Plate") ||
      f.source.includes('from "../assets"') ||
      f.source.includes("from '../assets'") ||
      f.source.includes('from "./assets"') ||
      f.source.includes("from './assets'") ||
      f.source.includes("assets.generated") ||
      f.source.includes("ASSETS") ||
      f.source.includes("assetSrc") ||
      f.source.includes("hasAsset"),
  );

  if (!usesAssets) {
    violations.push({
      slug,
      type: "missing_picture_usage",
      message: `Template has ${assetKeys.length} registered asset(s) in assets.generated.ts, but neither <Picture> nor ASSETS is used in template components`,
    });
  }

  // 3. Check for unregistered assetKey references in JSX/code
  for (const file of codeFiles) {
    for (const match of file.source.matchAll(/assetKey\s*(?:=|\:)\s*["']([^"']+)["']/g)) {
      const referencedKey = match[1];
      if (!assetKeys.includes(referencedKey)) {
        violations.push({
          slug,
          type: "unregistered_asset_key",
          message: `File ${file.path} references assetKey "${referencedKey}", but "${referencedKey}" is not registered in ${genPath}`,
        });
      }
    }
  }

  return violations;
}

export function findPublicDownloadLeakFiles(cwd: string = process.cwd()): string[] {
  const pubDownloads = path.resolve(cwd, "public", "downloads");
  if (!existsSync(pubDownloads)) return [];
  return readdirSync(pubDownloads)
    .filter((name) => name.toLowerCase().endsWith(".html"))
    .sort();
}

/** Imported templates can carry JPEG or PNG bytes under a .webp name, several times larger than real WebP. */
export function findMislabelledWebp(): string[] {
  const header = Buffer.alloc(12);
  return ["public/assets", "public/templates"].filter((dir) => existsSync(dir)).flatMap((dir) =>
    readdirSync(dir, { recursive: true, encoding: "utf8" })
      .filter((name) => name.toLowerCase().endsWith(".webp"))
      .map((name) => `${dir}/${name.replaceAll("\\", "/")}`)
      .filter((file) => {
        const fd = openSync(file, "r");
        header.fill(0);
        try { readSync(fd, header, 0, 12, 0); } finally { closeSync(fd); }
        return header.toString("latin1", 0, 4) !== "RIFF" || header.toString("latin1", 8) !== "WEBP";
      })
      .sort(),
  );
}

const FORBIDDEN_IMPORTED_MARKERS: ReadonlyArray<{ label: string; pattern: RegExp }> = [
  { label: "/_next/ asset reference", pattern: /\/_next\// },
  { label: "<base> tag", pattern: /<base[\s>]/i },
  { label: "Offline CI fixture", pattern: /Offline CI fixture/ },
  { label: "Cloudflare analytics beacon", pattern: /cloudflareinsights|cf-beacon/i },
  { label: "olp-template-bar injection", pattern: /olp-template-bar/i },
];

export function findImportedHtmlViolations(
  cwd: string = process.cwd(),
  slugs: readonly string[] = IMPORTED_HTML_SLUGS,
): MediaViolation[] {
  const dir = resolveImportedHtmlDir(cwd);
  const violations: MediaViolation[] = [];

  for (const slug of slugs) {
    const filePath = path.join(dir, `${slug}.html`);
    if (!existsSync(filePath)) {
      violations.push({
        slug,
        type: "missing_file",
        message: `Missing imported HTML file at imported-html/${slug}.html`,
      });
      continue;
    }

    const html = readFileSync(filePath, "utf8");
    const registration = RAW_TEMPLATES.find((t) => t.slug === slug);
    const isHeroBackground =
      registration?.categories?.includes("hero-background") ||
      registration?.category === "hero-background";
    const hasMarkup = isHeroBackground
      ? /<(?:h1|main|canvas|svg|div)[\s>]/i.test(html)
      : /<h1[\s>]/i.test(html);

    if (!hasMarkup) {
      violations.push({
        slug,
        type: "invalid_imported_html",
        message: `imported-html/${slug}.html is missing an <h1> element`,
      });
    }

    for (const marker of FORBIDDEN_IMPORTED_MARKERS) {
      if (marker.pattern.test(html)) {
        violations.push({
          slug,
          type: "invalid_imported_html",
          message: `imported-html/${slug}.html contains forbidden ${marker.label}`,
        });
      }
    }
  }

  return violations;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  let failed = false;
  const leakedPublicHtml = findPublicDownloadLeakFiles();
  if (leakedPublicHtml.length > 0) {
    console.error(
      `media: public/downloads/ must contain zero HTML files (found ${leakedPublicHtml.length}: ${leakedPublicHtml.slice(0, 5).join(", ")})`,
    );
    failed = true;
  }

  for (const file of findMislabelledWebp()) {
    console.error(`media: ${file} is not WebP; re-encode it as WebP`);
    failed = true;
  }

  for (const v of findImportedHtmlViolations()) {
    console.error(`media [${v.slug}]: ${v.message}`);
    failed = true;
  }

  for (const slug of Object.keys(TEMPLATES) as TemplateSlug[]) {
    const violations = findMediaViolations(slug, readTemplateFiles(slug));
    for (const v of violations) {
      console.error(`media [${v.slug}]: ${v.message}`);
      failed = true;
    }
  }
  if (failed) process.exit(1);
  console.log("media: ok");
}
