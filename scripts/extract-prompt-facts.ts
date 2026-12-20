import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import fg from "fast-glob";
import { RAW_TEMPLATES } from "../src/app/(index)/data/templates";
import { resolveImportedHtmlCacheDir } from "../src/lib/downloads/imported-html";
import { resolveLocalDownloadsDir } from "../src/lib/downloads/storage";
import { normalizeHexColor } from "../src/lib/prompt-completeness";
import { stripDataUrls } from "../src/lib/webflow/manifest";
import { TEMPLATES, type TemplateSlug } from "./templates.config";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const HEX_COLOR_RE = /(?<![A-Za-z0-9_&#-])#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;
const THREE_HEX_RE = /\b0x([0-9a-fA-F]{6})\b/g;
const DATA_IMAGE_LITERAL_RE = /(["'`])data:image\/[^"'`]+\1/gi;

export interface GoogleFontFact {
  importName: string;
  localName: string;
  variable?: string;
  weight?: string | string[];
  style?: string | string[];
  subsets?: string[];
  display?: string;
  axes?: string[];
  preload?: boolean;
  file: string;
}

export interface FontFaceFact {
  family?: string;
  weight?: string;
  stretch?: string;
  style?: string;
  display?: string;
  src?: string;
  file: string;
}

export interface CssCustomPropertyFact {
  name: string;
  value: string;
  file: string;
}

export interface KeyframeFact {
  name: string;
  file: string;
}

export interface FileFact {
  path: string;
  lines: number;
}

export interface TemplateFacts {
  slug: TemplateSlug;
  meta: {
    title: string;
    description: string;
    category: string;
    categories: string[];
    industry: string;
    stack: string;
    badges: string[];
    previewImage: string;
    model?: string;
    createdAt: string;
    hasDownload: boolean;
    promptMarkdownLength: number;
  };
  palette: {
    configPalette: string[];
    sourceHexes: string[];
    threeHexes: string[];
  };
  allowedHexes: Set<string>;
  fonts: {
    googleFonts: GoogleFontFact[];
    fontFaces: FontFaceFact[];
  };
  cssTokensAndKeyframes: {
    customProperties: CssCustomPropertyFact[];
    keyframes: KeyframeFact[];
    easingCurves: string[];
  };
  files: FileFact[];
  dependencies: string[];
  existingDocs: string[];
  publicAssets: string[];
  tests: {
    unit: string[];
    e2e: string[];
  };
}

function assertValidSlug(slug: string): asserts slug is TemplateSlug {
  if (!(slug in TEMPLATES)) {
    throw new Error(`Unknown template slug "${slug}".`);
  }
}

function stripAllDataPayloads(source: string): string {
  return stripDataUrls(source).replace(DATA_IMAGE_LITERAL_RE, '""');
}

function normalizePackageName(specifier: string): string | null {
  if (
    specifier.startsWith(".") ||
    specifier.startsWith("/") ||
    specifier.startsWith("@/") ||
    specifier.startsWith("node:")
  ) {
    return null;
  }
  const parts = specifier.split("/");
  const pkg = specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
  if (pkg === "react" || pkg === "react-dom" || pkg === "next") {
    return null;
  }
  return pkg;
}

function extractBalancedBraces(source: string, openBraceIdx: number): string | null {
  let depth = 0;
  let quote: string | null = null;
  for (let i = openBraceIdx; i < source.length; i++) {
    const ch = source[i];
    const prev = i > 0 ? source[i - 1] : "";
    if (quote) {
      if (ch === quote && prev !== "\\") quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) {
        return source.slice(openBraceIdx + 1, i);
      }
    }
  }
  return null;
}

function parseStringField(body: string, key: string): string | undefined {
  const re = new RegExp(`\\b${key}\\s*:\\s*["'\`]([^"'\`]+)["'\`]`);
  return body.match(re)?.[1];
}

function parseStringOrArrayField(body: string, key: string): string | string[] | undefined {
  const arrMatch = body.match(new RegExp(`\\b${key}\\s*:\\s*\\[([^\\]]+)\\]`));
  if (arrMatch) {
    const items = Array.from(arrMatch[1].matchAll(/["'`]([^"'`]+)["'`]/g), (m) => m[1]);
    return items.length > 0 ? items : undefined;
  }
  return parseStringField(body, key);
}

function parseArrayField(body: string, key: string): string[] | undefined {
  const arrMatch = body.match(new RegExp(`\\b${key}\\s*:\\s*\\[([^\\]]+)\\]`));
  if (!arrMatch) return undefined;
  const items = Array.from(arrMatch[1].matchAll(/["'`]([^"'`]+)["'`]/g), (m) => m[1]);
  return items.length > 0 ? items : undefined;
}

function parseBooleanField(body: string, key: string): boolean | undefined {
  const match = body.match(new RegExp(`\\b${key}\\s*:\\s*(true|false)\\b`));
  if (!match) return undefined;
  return match[1] === "true";
}

function extractGoogleFonts(source: string, file: string): GoogleFontFact[] {
  const results: GoogleFontFact[] = [];
  const importRe = /import\s*\{([^}]+)\}\s*from\s*["']next\/font\/google["']/g;

  for (const importMatch of source.matchAll(importRe)) {
    const specifiers = importMatch[1]
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    for (const spec of specifiers) {
      const aliasMatch = spec.match(/^([A-Za-z0-9_]+)(?:\s+as\s+([A-Za-z0-9_]+))?$/);
      if (!aliasMatch) continue;
      const importName = aliasMatch[1];
      const localName = aliasMatch[2] ?? importName;

      const callRe = new RegExp(`\\b${localName}\\s*\\(\\s*\\{`, "g");
      for (const callMatch of source.matchAll(callRe)) {
        const braceIdx = callMatch.index! + callMatch[0].length - 1;
        const body = extractBalancedBraces(source, braceIdx);
        if (body === null) continue;

        results.push({
          importName,
          localName,
          ...(parseStringField(body, "variable") ? { variable: parseStringField(body, "variable") } : {}),
          ...(parseStringOrArrayField(body, "weight") ? { weight: parseStringOrArrayField(body, "weight") } : {}),
          ...(parseStringOrArrayField(body, "style") ? { style: parseStringOrArrayField(body, "style") } : {}),
          ...(parseArrayField(body, "subsets") ? { subsets: parseArrayField(body, "subsets") } : {}),
          ...(parseStringField(body, "display") ? { display: parseStringField(body, "display") } : {}),
          ...(parseArrayField(body, "axes") ? { axes: parseArrayField(body, "axes") } : {}),
          ...(parseBooleanField(body, "preload") !== undefined
            ? { preload: parseBooleanField(body, "preload") }
            : {}),
          file,
        });
      }
    }
  }

  return results;
}

function extractFontFaces(source: string, file: string): FontFaceFact[] {
  const results: FontFaceFact[] = [];
  const fontFaceRe = /@font-face\s*\{([^}]*)\}/gi;
  for (const match of source.matchAll(fontFaceRe)) {
    const body = match[1];
    const getProp = (prop: string): string | undefined => {
      const m = body.match(new RegExp(`${prop}\\s*:\\s*([^;]+)`, "i"));
      return m ? m[1].trim().replace(/data:[^)'"\s]+/gi, "data:...") : undefined;
    };
    results.push({
      ...(getProp("font-family") ? { family: getProp("font-family")?.replace(/^["']|["']$/g, "") } : {}),
      ...(getProp("font-weight") ? { weight: getProp("font-weight") } : {}),
      ...(getProp("font-stretch") ? { stretch: getProp("font-stretch") } : {}),
      ...(getProp("font-style") ? { style: getProp("font-style") } : {}),
      ...(getProp("font-display") ? { display: getProp("font-display") } : {}),
      ...(getProp("src") ? { src: getProp("src") } : {}),
      file,
    });
  }
  return results;
}

function extractCssTokens(
  source: string,
  file: string,
  customProperties: CssCustomPropertyFact[],
  keyframes: KeyframeFact[],
  easingCurves: Set<string>,
): void {
  const seenProps = new Set<string>();
  for (const m of source.matchAll(/(--[a-zA-Z0-9_-]+)\s*:\s*([^;}\n]+)/g)) {
    const name = m[1].trim();
    const value = m[2].trim();
    const key = `${file}:${name}:${value}`;
    if (!seenProps.has(key)) {
      seenProps.add(key);
      customProperties.push({ name, value, file });
    }
  }

  const seenKeyframes = new Set<string>();
  for (const m of source.matchAll(/@keyframes\s+([a-zA-Z0-9_-]+)/g)) {
    const name = m[1];
    const key = `${file}:${name}`;
    if (!seenKeyframes.has(key)) {
      seenKeyframes.add(key);
      keyframes.push({ name, file });
    }
  }

  for (const m of source.matchAll(/\bcubic-bezier\([^)]+\)/g)) {
    easingCurves.add(m[0].replace(/\s+/g, " ").trim());
  }
  for (const m of source.matchAll(/\blinear\(\s*[-+]?\d[^)]*\)/g)) {
    easingCurves.add(m[0].replace(/\s+/g, " ").trim());
  }
}

interface ScannedSourceFile {
  relPath: string;
  raw: string;
  cleaned: string;
}

function readCodeAndStyleSources(slug: TemplateSlug): {
  allFilePaths: string[];
  scannedFiles: ScannedSourceFile[];
} {
  const allFilePaths = fg
    .sync(`src/app/\\(${slug}\\)/${"**/*"}`, {
      cwd: REPO_ROOT,
      onlyFiles: true,
      dot: false,
    })
    .sort();

  const codeAndStylePaths = allFilePaths.filter(
    (p) =>
      /\.(?:[cm]?[jt]sx?|css|svg)$/i.test(p) &&
      !/\.test\.[cm]?[jt]sx?$/i.test(p),
  );

  const hasRouteFile = codeAndStylePaths.some((p) => /(?:^|\/)route\.[cm]?[jt]s$/i.test(p));
  const candidateHtmlAbs = hasRouteFile
    ? [
        path.join(resolveImportedHtmlCacheDir(REPO_ROOT), `${slug}.html`),
        path.join(resolveLocalDownloadsDir(REPO_ROOT), `${slug}.html`),
        path.join(REPO_ROOT, "public", "copy", "shopify-ssr", `${slug}.json`),
      ].find((candidate) => fs.existsSync(candidate))
    : undefined;
  const candidateHtml = candidateHtmlAbs
    ? path.relative(REPO_ROOT, candidateHtmlAbs).replace(/\\/g, "/")
    : null;
  const pathsToScan = candidateHtml ? [...codeAndStylePaths, candidateHtml] : codeAndStylePaths;

  const scannedFiles = pathsToScan.map((relPath) => {
    const raw = fs.readFileSync(path.join(REPO_ROOT, relPath), "utf8");
    return {
      relPath,
      raw,
      cleaned: stripAllDataPayloads(raw),
    };
  });

  return { allFilePaths, scannedFiles };
}

function collectHexes(
  slug: TemplateSlug,
  scannedFiles: ScannedSourceFile[],
): {
  configPalette: string[];
  sourceHexes: string[];
  threeHexes: string[];
  allowedHexes: Set<string>;
} {
  const configPalette = TEMPLATES[slug].palette.map((h) => normalizeHexColor(h));
  const sourceHexSet = new Set<string>();
  const threeHexSet = new Set<string>();
  const allowedHexes = new Set<string>(configPalette);

  for (const { relPath, cleaned } of scannedFiles) {
    for (const m of cleaned.matchAll(HEX_COLOR_RE)) {
      const normalized = normalizeHexColor(m[1]);
      sourceHexSet.add(normalized);
      allowedHexes.add(normalized);
    }

    if (/\.(?:[cm]?[jt]sx?)$/i.test(relPath)) {
      for (const m of cleaned.matchAll(THREE_HEX_RE)) {
        const normalized = `#${m[1].toUpperCase()}`;
        threeHexSet.add(normalized);
        allowedHexes.add(normalized);
      }
    }
  }

  return {
    configPalette,
    sourceHexes: Array.from(sourceHexSet).sort(),
    threeHexes: Array.from(threeHexSet).sort(),
    allowedHexes,
  };
}

export function loadAllowedHexes(slug: TemplateSlug): Set<string> {
  assertValidSlug(slug);
  const { scannedFiles } = readCodeAndStyleSources(slug);
  return collectHexes(slug, scannedFiles).allowedHexes;
}

export function extractTemplateFacts(slug: TemplateSlug): TemplateFacts {
  assertValidSlug(slug);

  const config = TEMPLATES[slug];
  const rawMeta = RAW_TEMPLATES.find((item) => item.slug === slug);
  if (!rawMeta) {
    throw new Error(`Template metadata for "${slug}" not found in RAW_TEMPLATES.`);
  }

  const { allFilePaths, scannedFiles } = readCodeAndStyleSources(slug);

  const files: FileFact[] = allFilePaths.map((relPath) => {
    const content = fs.readFileSync(path.join(REPO_ROOT, relPath), "utf8");
    const lines = content.length === 0 ? 0 : content.split(/\r?\n/).length;
    return { path: relPath, lines };
  });

  const { configPalette, sourceHexes, threeHexes, allowedHexes } = collectHexes(
    slug,
    scannedFiles,
  );

  const googleFonts: GoogleFontFact[] = [];
  const fontFaces: FontFaceFact[] = [];
  const customProperties: CssCustomPropertyFact[] = [];
  const keyframes: KeyframeFact[] = [];
  const easingCurves = new Set<string>();
  const dependencies = new Set<string>();

  for (const { relPath, raw, cleaned } of scannedFiles) {
    fontFaces.push(...extractFontFaces(raw, relPath));

    if (/\.(?:[cm]?[jt]sx?)$/i.test(relPath)) {
      googleFonts.push(...extractGoogleFonts(raw, relPath));

      for (const m of raw.matchAll(
        /(?:import\s+(?:[\s\S]*?\s+from\s+)?|import\(|require\()\s*["']([^"']+)["']/g,
      )) {
        const pkg = normalizePackageName(m[1]);
        if (pkg) dependencies.add(pkg);
      }

      for (const m of cleaned.matchAll(/\bcubic-bezier\([^)]+\)/g)) {
        easingCurves.add(m[0].replace(/\s+/g, " ").trim());
      }
      for (const m of cleaned.matchAll(/\blinear\(\s*[-+]?\d[^)]*\)/g)) {
        easingCurves.add(m[0].replace(/\s+/g, " ").trim());
      }
    }

    if (/\.(?:css|html)$/i.test(relPath)) {
      extractCssTokens(cleaned, relPath, customProperties, keyframes, easingCurves);
    }
  }

  const existingDocs = Array.from(
    new Set([
      ...allFilePaths.filter((p) => /\.md$/i.test(p)),
      ...fg.sync(
        [
          `docs/image-video-prompts/${slug}.md`,
          `public/templates/${slug}/*.md`,
          `public/copy/${slug}-prompt.md`,
        ],
        { cwd: REPO_ROOT, onlyFiles: true },
      ),
    ]),
  ).sort();

  const publicAssets = fg
    .sync([`public/templates/${slug}/**/*`, `public/assets/${slug}/**/*`], {
      cwd: REPO_ROOT,
      onlyFiles: true,
    })
    .sort();

  const unitTests = allFilePaths.filter((p) => /\.test\.[cm]?[jt]sx?$/i.test(p));
  const e2eTests = fg
    .sync(`tests/e2e/*${slug}*`, { cwd: REPO_ROOT, onlyFiles: true })
    .sort();

  return {
    slug,
    meta: {
      title: rawMeta.title,
      description: rawMeta.description,
      category: rawMeta.category,
      categories: [...rawMeta.categories],
      industry: rawMeta.industry,
      stack: rawMeta.stack,
      badges: [...rawMeta.badges],
      previewImage: rawMeta.previewImage,
      ...(rawMeta.model ? { model: rawMeta.model } : {}),
      createdAt: config.createdAt,
      hasDownload: config.hasDownload,
      promptMarkdownLength: rawMeta.promptMarkdown.length,
    },
    palette: {
      configPalette,
      sourceHexes,
      threeHexes,
    },
    allowedHexes,
    fonts: {
      googleFonts,
      fontFaces,
    },
    cssTokensAndKeyframes: {
      customProperties,
      keyframes,
      easingCurves: Array.from(easingCurves).sort(),
    },
    files,
    dependencies: Array.from(dependencies).sort(),
    existingDocs,
    publicAssets,
    tests: {
      unit: unitTests,
      e2e: e2eTests,
    },
  };
}

function serializeFactsForCli(facts: TemplateFacts): string {
  return JSON.stringify(
    {
      ...facts,
      allowedHexes: Array.from(facts.allowedHexes).sort(),
    },
    null,
    2,
  );
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const slugArg = process.argv[2];
  if (!slugArg) {
    console.error("Usage: npx tsx scripts/extract-prompt-facts.ts <slug>");
    process.exit(1);
  }
  const facts = extractTemplateFacts(slugArg as TemplateSlug);
  console.log(serializeFactsForCli(facts));
}
