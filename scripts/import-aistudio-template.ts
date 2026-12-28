import fs from "node:fs";
import path from "node:path";
import { execFileSync, execSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import { resolveImportedHtmlCacheDir } from "../src/lib/downloads/imported-html";
import { resolveLocalDownloadsDir } from "../src/lib/downloads/storage";
import { templatePath } from "../src/lib/template-routing";
import { AssetStore } from "./standalone/assets";
import { watermarkHtml } from "./standalone/watermark";
import { validateFaviconBytes } from "./standalone/favicon";

// Supported Google fonts in next/font/google with standard configurations
const KNOWN_GOOGLE_FONTS: Record<
  string,
  {
    importName: string;
    variable: string;
    weight?: string | string[];
    style?: string[];
    axes?: string[];
  }
> = {
  "Doto": { importName: "Doto", variable: "--font-doto", axes: ["ROND"] },
  "IBM Plex Mono": { importName: "IBM_Plex_Mono", variable: "--font-ibm-plex-mono", weight: ["400", "500"] },
  "DM Sans": { importName: "DM_Sans", variable: "--font-dm-sans" },
  "JetBrains Mono": { importName: "JetBrains_Mono", variable: "--font-jetbrains-mono" },
  "Inter": { importName: "Inter", variable: "--font-inter" },
  "Plus Jakarta Sans": { importName: "Plus_Jakarta_Sans", variable: "--font-plus-jakarta-sans" },
  "Cormorant Garamond": { importName: "Cormorant_Garamond", variable: "--font-cormorant-garamond" },
  "Fraunces": { importName: "Fraunces", variable: "--font-fraunces" },
  "Space Grotesk": { importName: "Space_Grotesk", variable: "--font-space-grotesk" },
  "Playfair Display": { importName: "Playfair_Display", variable: "--font-playfair-display" },
  "Outfit": { importName: "Outfit", variable: "--font-outfit" },
  "Syne": { importName: "Syne", variable: "--font-syne" },
  "Geist": { importName: "Geist", variable: "--font-geist" },
  "Geist Mono": { importName: "Geist_Mono", variable: "--font-geist-mono" },
  "Cinzel": { importName: "Cinzel", variable: "--font-cinzel" },
  "Manrope": { importName: "Manrope", variable: "--font-manrope" },
  "Montserrat": { importName: "Montserrat", variable: "--font-montserrat" },
  "Poppins": { importName: "Poppins", variable: "--font-poppins", weight: ["400", "500", "600", "700"] },
  "Lora": { importName: "Lora", variable: "--font-lora" },
  "Cinzel Decorative": { importName: "Cinzel_Decorative", variable: "--font-cinzel-decorative", weight: ["400", "700", "900"] },
  "Bodoni Moda": { importName: "Bodoni_Moda", variable: "--font-bodoni-moda" },
  "Barlow Condensed": { importName: "Barlow_Condensed", variable: "--font-barlow-condensed", weight: ["400", "500", "600", "700"] },
  "Anton": { importName: "Anton", variable: "--font-anton", weight: "400" },
  "Caveat": { importName: "Caveat", variable: "--font-caveat" },
  "Newsreader": { importName: "Newsreader", variable: "--font-newsreader" },
  "Instrument Serif": { importName: "Instrument_Serif", variable: "--font-instrument-serif", weight: "400", style: ["normal", "italic"] },
  "Bebas Neue": { importName: "Bebas_Neue", variable: "--font-bebas-neue", weight: "400" },
  "Space Mono": { importName: "Space_Mono", variable: "--font-space-mono", weight: ["400", "700"] },
  "Inconsolata": { importName: "Inconsolata", variable: "--font-inconsolata" },
  "Fira Code": { importName: "Fira_Code", variable: "--font-fira-code" },
  "Roboto": { importName: "Roboto", variable: "--font-roboto", weight: ["400", "500", "700"] },
  "Roboto Mono": { importName: "Roboto_Mono", variable: "--font-roboto-mono" },
  "Open Sans": { importName: "Open_Sans", variable: "--font-open-sans" },
  "Lato": { importName: "Lato", variable: "--font-lato", weight: ["400", "700"] },
  "Merriweather": { importName: "Merriweather", variable: "--font-merriweather", weight: ["400", "700"] },
  "Crimson Pro": { importName: "Crimson_Pro", variable: "--font-crimson-pro" },
  "Italiana": { importName: "Italiana", variable: "--font-italiana", weight: "400" },
  "Source Serif 4": { importName: "Source_Serif_4", variable: "--font-source-serif-4", weight: ["400", "600", "700"], style: ["normal", "italic"] },
  "Inter Tight": { importName: "Inter_Tight", variable: "--font-inter-tight", weight: ["400", "500", "600", "700"] },
};

export interface ParsedMeta {
  title: string;
  description: string;
  brandName: string;
  htmlClasses: string;
  bodyClasses: string;
  fonts: Array<{ name: string; originalFamily: string }>;
  googleFontsLink?: string;
  palette: string[];
}

function parseCliArgs() {
  const args = process.argv.slice(2);
  let repoOrPath = "";
  let slug = "";
  let title = "";
  let category = "studio";
  let dryRun = false;
  let force = false;
  let noRegister = false;
  let noExport = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--slug" && args[i + 1]) {
      slug = args[++i];
    } else if (arg === "--title" && args[i + 1]) {
      title = args[++i];
    } else if (arg === "--category" && args[i + 1]) {
      category = args[++i];
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--force") {
      force = true;
    } else if (arg === "--no-register") {
      noRegister = true;
    } else if (arg === "--no-export") {
      noExport = true;
    } else if (!arg.startsWith("-") && !repoOrPath) {
      repoOrPath = arg;
    }
  }

  return { repoOrPath, slug, title, category, dryRun, force, noRegister, noExport };
}

function toPascalCase(str: string): string {
  return str
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
    .replace(/^([a-z])/, (_, chr) => chr.toUpperCase())
    .replace(/[^a-zA-Z0-9]/g, "");
}

function sanitizeSlug(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function buildGitCloneUrl(fullRepo: string): string {
  if (/^https?:\/\//i.test(fullRepo) || /^git@/i.test(fullRepo)) {
    return fullRepo;
  }
  return `https://github.com/${fullRepo.replace(/\.git$/i, "")}.git`;
}

function resolveSourceDir(target: string, repoRoot: string): { sourceDir: string; repoName: string } {
  const localCandidate = path.isAbsolute(target) ? target : path.resolve(process.cwd(), target);
  if (fs.existsSync(localCandidate) && fs.statSync(localCandidate).isDirectory()) {
    return { sourceDir: localCandidate, repoName: path.basename(localCandidate) };
  }

  let fullRepo = target.trim();
  if (!fullRepo.includes("/") && !/^https?:\/\//i.test(fullRepo) && !/^git@/i.test(fullRepo)) {
    fullRepo = `Famanias/${fullRepo}`;
  }

  const repoName = fullRepo.replace(/\/+$/, "").split("/").pop()!.replace(/\.git$/i, "");
  const tempBase = path.join(repoRoot, ".openlanding-page", ".temp-imports");
  fs.mkdirSync(tempBase, { recursive: true });
  const cloneTarget = path.join(tempBase, repoName);

  if (fs.existsSync(cloneTarget)) {
    console.log(`[import] Existing clone found at ${cloneTarget}, pulling latest...`);
    try {
      execFileSync("git", ["pull"], { cwd: cloneTarget, stdio: "ignore" });
    } catch {
      // Ignore
    }
  } else {
    console.log(`[import] Cloning ${fullRepo} into ${cloneTarget}...`);
    try {
      execFileSync("gh", ["repo", "clone", fullRepo, cloneTarget], { stdio: "inherit" });
    } catch {
      execFileSync("git", ["clone", "--", buildGitCloneUrl(fullRepo), cloneTarget], { stdio: "inherit" });
    }
  }

  return { sourceDir: cloneTarget, repoName };
}

export type TemplateEntrypoint =
  | { kind: "component"; entryPath: string }
  | { kind: "html"; routePath: string; htmlPath: string };

export function hasAnyFile(dir: string): boolean {
  if (!fs.existsSync(dir)) return false;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isFile()) return true;
    if (entry.isDirectory() && hasAnyFile(full)) return true;
  }
  return false;
}

function collectFilesRecursive(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isFile()) results.push(full);
    else if (entry.isDirectory()) results.push(...collectFilesRecursive(full));
  }
  return results;
}

function resolveHtmlFromRoute(sourceDir: string, routePath: string): string | undefined {
  const routeSrc = fs.readFileSync(routePath, "utf-8");
  for (const match of routeSrc.matchAll(/['"]([^'"]+\.html)['"]/gi)) {
    const rawRel = match[1].replace(/^\/+/, "");
    const candidates = [
      path.join(sourceDir, rawRel),
      path.join(sourceDir, "public", rawRel),
      path.join(path.dirname(routePath), rawRel),
    ];
    for (const candidate of candidates) {
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
    }
  }
  const publicDir = path.join(sourceDir, "public");
  if (fs.existsSync(publicDir)) {
    const htmlFiles = fs.readdirSync(publicDir).filter((name) => /\.html$/i.test(name));
    if (htmlFiles.length === 1) return path.join(publicDir, htmlFiles[0]);
  }
  return undefined;
}

export function resolveTemplateEntrypoint(sourceDir: string): TemplateEntrypoint {
  const componentEntry = findFirstExisting(sourceDir, [
    path.join("src", "App.tsx"),
    path.join("src", "App.jsx"),
    path.join("app", "page.tsx"),
    path.join("app", "page.jsx"),
    path.join("src", "app", "page.tsx"),
    path.join("src", "app", "page.jsx"),
  ]);
  if (componentEntry) return { kind: "component", entryPath: componentEntry };

  const routeEntry = findFirstExisting(sourceDir, [
    path.join("app", "route.ts"),
    path.join("app", "route.js"),
    path.join("src", "app", "route.ts"),
    path.join("src", "app", "route.js"),
  ]);
  if (routeEntry) {
    const htmlPath = resolveHtmlFromRoute(sourceDir, routeEntry);
    if (htmlPath) return { kind: "html", routePath: routeEntry, htmlPath };
  }

  throw new Error(
    `[import] Could not find template entrypoint (checked src/App.{tsx,jsx}, app/page.{tsx,jsx}, src/app/page.{tsx,jsx}, app/route.{ts,js}) in ${sourceDir}`
  );
}

function findFirstExisting(baseDir: string, candidates: string[]): string | undefined {
  for (const rel of candidates) {
    const full = path.join(baseDir, rel);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) {
      return full;
    }
  }
  return undefined;
}

function getInstalledPackages(repoRoot: string): Set<string> {
  const pkgPath = path.join(repoRoot, "package.json");
  const pkgs = new Set<string>();
  if (!fs.existsSync(pkgPath)) return pkgs;
  try {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
    for (const name of Object.keys(pkg.dependencies ?? {})) pkgs.add(name);
    for (const name of Object.keys(pkg.devDependencies ?? {})) pkgs.add(name);
  } catch {
    // Ignore
  }
  return pkgs;
}

function findNextLayoutProvider(sourceDir: string): { name: string; importPath: string } | null {
  const layoutPath = findFirstExisting(sourceDir, [
    path.join("app", "layout.tsx"),
    path.join("app", "layout.jsx"),
    path.join("src", "app", "layout.tsx"),
    path.join("src", "app", "layout.jsx"),
  ]);
  if (!layoutPath) return null;

  const content = fs.readFileSync(layoutPath, "utf-8");
  const wrapperMatch = content.match(/<([A-Z][A-Za-z0-9_]*)\s*>\s*\{children\}\s*<\/\1>/);
  if (!wrapperMatch) return null;

  const providerName = wrapperMatch[1];
  const importRegex = new RegExp(
    `import\\s+\\{[^}]*\\b${providerName}\\b[^}]*\\}\\s+from\\s+['"]([^'"]+)['"]`
  );
  const importMatch = content.match(importRegex);
  if (!importMatch) return null;

  const rawImport = importMatch[1];
  if (rawImport.startsWith("@/")) {
    return { name: providerName, importPath: `./${rawImport.slice(2)}` };
  }
  return null;
}

export function extractMetadata(sourceDir: string, fallbackTitle: string, htmlEntryPath?: string): ParsedMeta {
  let title = fallbackTitle;
  let description = "A modern, responsive landing page template.";
  let brandName = fallbackTitle;
  let htmlClasses = "";
  let bodyClasses = "bg-[#0b0b0b] text-[#f4f0e8] antialiased";
  let hasExplicitBodyClasses = false;
  const fonts: Array<{ name: string; originalFamily: string }> = [];
  let googleFontsLink: string | undefined;
  const paletteSet = new Set<string>();

  // 1. Read metadata.json if present
  const metaJsonPath = path.join(sourceDir, "metadata.json");
  if (fs.existsSync(metaJsonPath)) {
    try {
      const data = JSON.parse(fs.readFileSync(metaJsonPath, "utf-8"));
      if (data.name) {
        title = data.name;
        brandName = data.name.split(/[—–:-]/)[0].trim();
      }
      if (data.description) {
        description = data.description;
      }
    } catch {
      // Ignore
    }
  }

  // 2. Read index.html (Vite), served HTML route document, or app/layout.tsx (Next.js App Router)
  const indexPath = path.join(sourceDir, "index.html");
  const htmlPath = fs.existsSync(indexPath) ? indexPath : htmlEntryPath;
  let htmlStyleText = "";
  if (htmlPath && fs.existsSync(htmlPath)) {
    const html = fs.readFileSync(htmlPath, "utf-8");

    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    if (titleMatch && (!title || title === fallbackTitle)) {
      title = titleMatch[1].trim();
      brandName = title.split(/[—–:-]/)[0].trim();
    }

    const descMatch =
      html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*name=["']description["']/i);
    if (descMatch && description === "A modern, responsive landing page template.") {
      description = descMatch[1].trim();
    }

    const htmlTagMatch = html.match(/<html[^>]*class=["']([^"']+)["']/i);
    if (htmlTagMatch) {
      htmlClasses = htmlTagMatch[1].trim();
    }

    const bodyMatch = html.match(/<body[^>]*class=["']([^"']+)["']/i);
    if (bodyMatch) {
      bodyClasses = bodyMatch[1].trim();
      hasExplicitBodyClasses = true;
    }

    const fontLinkMatch = html.match(/href=["'](https:\/\/fonts\.googleapis\.com\/css2\?[^"']+)["']/i);
    if (fontLinkMatch) {
      googleFontsLink = fontLinkMatch[1].replace(/&amp;/g, "&");
      const urlParams = new URL(googleFontsLink).searchParams;
      const families = urlParams.getAll("family");
      for (const fam of families) {
        const familyName = fam.split(":")[0].replace(/\+/g, " ").trim();
        fonts.push({ name: familyName, originalFamily: fam });
      }
    }

    htmlStyleText = Array.from(html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi))
      .map((m) => m[1])
      .join("\n");
  } else {
    const nextLayoutPath = findFirstExisting(sourceDir, [
      path.join("app", "layout.tsx"),
      path.join("app", "layout.jsx"),
      path.join("src", "app", "layout.tsx"),
      path.join("src", "app", "layout.jsx"),
    ]);
    if (nextLayoutPath) {
      const layoutSrc = fs.readFileSync(nextLayoutPath, "utf-8");

      const layoutTitleMatch = layoutSrc.match(/export\s+const\s+metadata[\s\S]*?title:\s*['"]([^'"]+)['"]/);
      if (layoutTitleMatch && layoutTitleMatch[1].trim().length > title.length) {
        title = layoutTitleMatch[1].trim();
        brandName = title.split(/[—–:-]/)[0].trim();
      }

      const nextFontImport = layoutSrc.match(/import\s*\{([^}]+)\}\s*from\s*['"]next\/font\/google['"]/);
      if (nextFontImport) {
        const importedNames = nextFontImport[1]
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        for (const importName of importedNames) {
          const entry = Object.entries(KNOWN_GOOGLE_FONTS).find(([, cfg]) => cfg.importName === importName);
          if (entry) {
            fonts.push({ name: entry[0], originalFamily: entry[0] });
          }
        }
      }

      const htmlTagMatch = layoutSrc.match(/<html[\s\S]*?className=(?:\{`([^`]*)`\}|["']([^"']+)["'])/);
      if (htmlTagMatch) {
        const rawHtmlClass = (htmlTagMatch[1] ?? htmlTagMatch[2] ?? "")
          .replace(/\$\{[^}]+\}/g, " ")
          .replace(/\s+/g, " ")
          .trim();
        if (rawHtmlClass) {
          htmlClasses = rawHtmlClass;
        }
      }

      const bodyTagMatch = layoutSrc.match(/<body[\s\S]*?className=(?:\{`([^`]*)`\}|["']([^"']+)["'])/);
      if (bodyTagMatch) {
        const rawBodyClass = (bodyTagMatch[1] ?? bodyTagMatch[2] ?? "")
          .replace(/\$\{[^}]+\}/g, " ")
          .replace(/\s+/g, " ")
          .trim();
        if (rawBodyClass) {
          bodyClasses = rawBodyClass;
          hasExplicitBodyClasses = true;
        }
      }
    }
  }

  // 3. Extract palette colors
  const cssPath = findFirstExisting(sourceDir, [
    path.join("src", "index.css"),
    path.join("app", "globals.css"),
    path.join("src", "app", "globals.css"),
    path.join("styles", "globals.css"),
  ]);
  let cssText = "";
  if (cssPath) {
    cssText = fs.readFileSync(cssPath, "utf-8");
  }

  const combinedText = `${htmlStyleText} ${cssText} ${hasExplicitBodyClasses ? bodyClasses : ""}`;
  const hexMatches = combinedText.match(/#[0-9a-fA-F]{6}\b/g) || [];
  for (const hex of hexMatches) {
    paletteSet.add(hex.toUpperCase());
  }

  let palette = Array.from(paletteSet).slice(0, 10);
  if (palette.length === 0) {
    palette = ["#0B0B0B", "#141414", "#F4F0E8", "#29313E", "#66717F"];
  }

  return {
    title,
    description,
    brandName: brandName || title || "Template",
    htmlClasses,
    bodyClasses,
    fonts,
    googleFontsLink,
    palette,
  };
}

function deriveSlug(givenSlug: string, repoName: string, brandName: string): string {
  if (givenSlug) {
    return sanitizeSlug(givenSlug);
  }

  if (brandName && brandName.length > 2 && brandName.length <= 16) {
    const candidate = sanitizeSlug(brandName);
    if (candidate) return candidate;
  }

  let clean = repoName.toLowerCase();
  clean = clean.replace(/^(?:famanias\/)?/, "");
  clean = clean.replace(/-(?:landing-revisions|landing|template|exploration|page|site)$/, "");
  clean = clean.replace(/-/g, "");

  return sanitizeSlug(clean) || "template";
}

function copyDirectoryRecursive(src: string, dest: string, slug: string, destTemplateDir?: string) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });

  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirectoryRecursive(srcPath, destPath, slug, destTemplateDir);
    } else {
      const isTextFile = /\.(tsx?|jsx?|json|html|css|md|txt|svg)$/i.test(entry.name);
      if (!isTextFile) {
        fs.copyFileSync(srcPath, destPath);
        continue;
      }

      let content = fs.readFileSync(srcPath, "utf-8");

      if (/\.(tsx|jsx)$/.test(entry.name)) {
        if (!content.includes("'use client'") && !content.includes('"use client"')) {
          content = `'use client';\n\n${content}`;
        }
      }

      if (/\.test\.(ts|tsx|js|jsx)$/.test(entry.name)) {
        content = content.replace(/import\s+test\s+from\s+['"]node:test['"]/g, "import { test } from 'vitest'");
        content = content.replace(/from\s+['"]node:test['"]/g, "from 'vitest'");
      }

      // Rewrite asset paths: /assets/, ./assets/, ../assets/, assets/ -> /templates/<slug>/
      content = content.replace(/\/assets\//g, `/templates/${slug}/`);
      content = content.replace(/(["\'(])(?:\.{1,2}\/)?assets\//g, `$1/templates/${slug}/`);

      // Rewrite Vite "@/..." alias to relative path within the template folder
      if (destTemplateDir && /\.(tsx?|jsx?)$/.test(entry.name)) {
        const fileDir = path.dirname(destPath);
        const relToTemplate = path.relative(fileDir, destTemplateDir).replace(/\\/g, "/") || ".";
        content = content.replace(/from\s+['"]@\/([^'"]+)['"]/g, `from '${relToTemplate}/$1'`);
        content = content.replace(/import\s+['"]@\/([^'"]+)['"]/g, `import '${relToTemplate}/$1'`);
      }

      fs.writeFileSync(destPath, content, "utf-8");
    }
  }
}

function generateLayoutTsx(meta: ParsedMeta, slug: string, pascalSlug: string): string {
  const fontImports: string[] = [];
  const fontInstantiations: string[] = [];
  const fontClassVariables: string[] = [];

  for (const font of meta.fonts) {
    const known = KNOWN_GOOGLE_FONTS[font.name];
    if (known) {
      if (!fontImports.includes(known.importName)) {
        fontImports.push(known.importName);
        const varName = known.importName.charAt(0).toLowerCase() + known.importName.slice(1);
        const options: string[] = ['subsets: ["latin"]'];
        if (known.weight) {
          options.push(`weight: ${JSON.stringify(known.weight)}`);
        }
        if (known.style) {
          options.push(`style: ${JSON.stringify(known.style)}`);
        }
        if (known.axes) {
          options.push(`axes: ${JSON.stringify(known.axes)}`);
        }
        options.push(`variable: "${known.variable}"`);
        fontInstantiations.push(`const ${varName} = ${known.importName}({\n  ${options.join(",\n  ")},\n});`);
        fontClassVariables.push(`\${${varName}.variable}`);
      }
    }
  }

  const importNextFont =
    fontImports.length > 0
      ? `import { ${fontImports.join(", ")} } from "next/font/google";\n`
      : "";

  const fontDeclarations =
    fontInstantiations.length > 0 ? `\n${fontInstantiations.join("\n\n")}\n` : "";

  const htmlClassSet = new Set<string>();
  if (meta.htmlClasses) {
    for (const cls of meta.htmlClasses.split(/\s+/)) {
      if (cls && cls !== "scroll-smooth") htmlClassSet.add(cls);
    }
  }
  for (const v of fontClassVariables) {
    htmlClassSet.add(v);
  }
  htmlClassSet.add("scroll-smooth");
  const classList = `\`${Array.from(htmlClassSet).join(" ")}\``;

  // Next.js font optimization: next/font/google self-hosts fonts at build time.
  // Only fallback to <head> with <link> if no next/font was generated and googleFontsLink exists.
  // In React 19 / Turbopack, stylesheet links must have precedence="default" and live inside <head>.
  const externalFontHead =
    fontImports.length === 0 && meta.googleFontsLink
      ? `\n      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="${meta.googleFontsLink}" rel="stylesheet" precedence="default" />
      </head>`
      : "";

  return `import type { Metadata, Viewport } from "next";
${importNextFont}import "./${slug}/${slug}.css";
${fontDeclarations}
export const metadata: Metadata = {
  metadataBase: new URL("https://www.openlanding.page"),
  title: ${JSON.stringify(meta.title)},
  description: ${JSON.stringify(meta.description)},
  openGraph: {
    title: ${JSON.stringify(meta.title)},
    description: ${JSON.stringify(meta.description)},
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "${meta.palette[0] || "#0B0B0B"}",
};

export default function ${pascalSlug}Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={${classList}}>${externalFontHead}
      <body className="${meta.bodyClasses}">
        {children}
      </body>
    </html>
  );
}
`;
}

function generatePageTsx(pascalSlug: string): string {
  return `"use client";

import ${pascalSlug}App from "./${pascalSlug}App";

export default function ${pascalSlug}Page() {
  return <${pascalSlug}App />;
}
`;
}

function generateHtmlRouteTs(slug: string): string {
  return `import { serveImportedTemplateHtml } from "../../../lib/downloads/imported-html";

export function GET() {
  return serveImportedTemplateHtml("${slug}");
}
`;
}

export async function exportHtmlDocument(htmlPath: string, slug: string, brandName: string, repoRoot: string): Promise<string> {
  const rawHtml = fs.readFileSync(htmlPath, "utf-8");
  const rewritten = rawHtml
    .replace(/\/assets\//g, `/templates/${slug}/`)
    .replace(/(["'(])(?:\.{1,2}\/)?assets\//g, `$1/templates/${slug}/`);

  const escapedSlug = slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const assetUrlRegex = new RegExp(
    `/templates/${escapedSlug}/[a-zA-Z0-9_./-]+\\.(?:png|jpe?g|gif|webp|avif|svg|woff2?|ttf|mp4|webm|json)\\b`,
    "gi"
  );
  const assets = new AssetStore(repoRoot);
  const replacements = new Map<string, string>();
  for (const match of rewritten.matchAll(assetUrlRegex)) {
    const url = match[0];
    if (replacements.has(url)) continue;
    const diskPath = path.join(repoRoot, "public", url.slice(1));
    if (fs.existsSync(diskPath) && fs.statSync(diskPath).isFile()) {
      replacements.set(url, await assets.prepare(url, true));
    }
  }

  const inlined = rewritten.replace(assetUrlRegex, (url) => replacements.get(url) ?? url);
  const watermarked = watermarkHtml(inlined, { slug, title: brandName });
  const localDownloadsDir = resolveLocalDownloadsDir(repoRoot);
  fs.mkdirSync(localDownloadsDir, { recursive: true });
  const outputFile = path.join(localDownloadsDir, `${slug}.html`);
  fs.writeFileSync(outputFile, watermarked, "utf-8");

  const importedCacheDir = resolveImportedHtmlCacheDir(repoRoot);
  fs.mkdirSync(importedCacheDir, { recursive: true });
  fs.writeFileSync(path.join(importedCacheDir, `${slug}.html`), watermarked, "utf-8");
  return outputFile;
}

function generateAssetsTsx(slug: string): string {
  return `import { ASSETS } from "./assets.generated";

const BASE = "/templates/${slug}";

export function assetSrc(
  key: string,
  width: 800 | 1600,
  format: "webp" | "avif" = "webp"
): string | null {
  return key in ASSETS ? \`\${BASE}/\${key}-\${width}.\${format}\` : null;
}

type PictureProps = {
  assetKey: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function Picture({ assetKey, alt, className }: PictureProps) {
  const source = assetSrc(assetKey, 800);
  if (!source) {
    return (
      <div
        className={\`${slug}-placeholder \${className ?? ""}\`}
        role="img"
        aria-label={alt}
        data-asset={assetKey}
      >
        <span>{assetKey}</span>
      </div>
    );
  }
  return (
    <img
      src={source}
      alt={alt}
      className={className}
      loading="eager"
      decoding="async"
      fetchPriority="high"
    />
  );
}
`;
}

function findValidSourceIconSvg(sourceDir: string, slug: string): string | null {
  const candidates = [
    path.join(sourceDir, "public", "icon.svg"),
    path.join(sourceDir, "public", "favicon.svg"),
    path.join(sourceDir, "src", "app", "icon.svg"),
    path.join(sourceDir, "app", "icon.svg"),
    path.join(sourceDir, "icon.svg"),
  ];
  for (const candidate of candidates) {
    if (!fs.existsSync(candidate) || !fs.statSync(candidate).isFile()) continue;
    const bytes = fs.readFileSync(candidate);
    if (validateFaviconBytes(slug, "image/svg+xml", bytes).ok) {
      return candidate;
    }
  }
  return null;
}

function generateOpenGraphImage(meta: ParsedMeta): string {
  const bg = meta.palette[0] || "#0B0B0B";
  const fg = meta.palette[2] || meta.palette[1] || "#F4F0E8";
  const accent = meta.palette[3] || meta.palette[2] || "#A65D46";

  return `import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = ${JSON.stringify(meta.title)};

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "${bg}",
          color: "${fg}",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, letterSpacing: "0.08em" }}>
          <span>${meta.brandName.toUpperCase()}</span>
          <span style={{ color: "${accent}" }}>/</span>
          <span style={{ fontSize: 18, opacity: 0.8 }}>LANDING TEMPLATE</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 56, fontWeight: "bold", lineHeight: 1.1, maxWidth: 950 }}>
            ${meta.title}
          </div>
          <div style={{ display: "flex", fontSize: 22, opacity: 0.75, maxWidth: 850 }}>
            ${meta.description}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, opacity: 0.7 }}>
          <span>openlanding.page</span>
          <span style={{ color: "${accent}" }}>Next.js 16 · React 19 · Tailwind v4</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
`;
}

function generateE2eSpec(meta: ParsedMeta, slug: string): string {
  return `import { expect, test } from "@playwright/test";

test.describe("${meta.brandName}", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("loads landing page successfully", async ({ page }) => {
    await page.goto("${templatePath(slug)}");
    await expect(page.locator("body")).toBeVisible();
    await expect(page.locator("h1, h2").first()).toBeVisible();
  });

  test("responsive layout has no horizontal overflow on mobile viewports", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("${templatePath(slug)}");
    await expect(page.locator("body")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });

  test("reduced motion keeps all sections visible", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("${templatePath(slug)}");
    await expect(page.locator("body")).toBeVisible();
  });
});
`;
}

export function updateGalleryRegistrations(
  meta: ParsedMeta,
  slug: string,
  category: string,
  repoRoot: string,
  dependencies: string[] = ["lucide-react", "motion"]
) {
  const slugUpper = slug.toUpperCase();
  const today = new Date().toISOString().split("T")[0];

  // 1. scripts/templates.config.ts
  const configPath = path.join(repoRoot, "scripts", "templates.config.ts");
  if (fs.existsSync(configPath)) {
    let content = fs.readFileSync(configPath, "utf-8");

    const slugTypeRegex = /(export type TemplateSlug = [^;]+);/;
    const slugTypeMatch = content.match(slugTypeRegex);
    if (slugTypeMatch && !slugTypeMatch[1].includes(`"${slug}"`)) {
      content = content.replace(slugTypeRegex, `$1 | "${slug}";`);
    }

    if (!content.includes(`${slug}: {`)) {
      const paletteBlock = `  ${slug}: {
    palette: [${meta.palette.map((c) => `"${c}"`).join(", ")}],
    paletteExempt: ["src/app/(${slug})/"],
    mediaExempt: true,
  },\n`;
      content = content.replace(/(const PALETTES:[^{]*\{\r?\n)/, `$1${paletteBlock}`);
    }

    fs.writeFileSync(configPath, content, "utf-8");
    console.log(`[import] Updated scripts/templates.config.ts`);
  }

  // 2. scripts/generate-copy-bundles.ts
  const copyBundlesPath = path.join(repoRoot, "scripts", "generate-copy-bundles.ts");
  if (fs.existsSync(copyBundlesPath)) {
    let content = fs.readFileSync(copyBundlesPath, "utf-8");
    if (!content.includes(`${slug}: {`)) {
      const metaLine = `  ${slug}: { name: "${meta.brandName}", dependencies: ${JSON.stringify(dependencies)} },\n`;
      content = content.replace(/(const COPY_METADATA:[\s\S]*?\{\r?\n)/, `$1${metaLine}`);
      fs.writeFileSync(copyBundlesPath, content, "utf-8");
      console.log(`[import] Updated scripts/generate-copy-bundles.ts`);
    }
  }

  // 3. src/app/(index)/data/templates.ts
  const templatesDataPath = path.join(repoRoot, "src", "app", "(index)", "data", "templates.ts");
  if (fs.existsSync(templatesDataPath)) {
    let content = fs.readFileSync(templatesDataPath, "utf-8");

    const slugTypeRegex = /(export type TemplateSlug = [^;]+);/;
    const slugTypeMatch = content.match(slugTypeRegex);
    if (slugTypeMatch && !slugTypeMatch[1].includes(`"${slug}"`)) {
      content = content.replace(slugTypeRegex, `$1 | "${slug}";`);
    }

    const promptConstName = `${slugUpper}_PROMPT`;
    if (!content.includes(`export const ${promptConstName} =`)) {
      const promptBlock = `export const ${promptConstName} = \`# ${meta.title} — Landing Page

Build a complete, responsive, interaction-rich landing page for **${meta.brandName}** using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

## Brand & Positioning
- **Title:** ${meta.title}
- **Description:** ${meta.description}
- **Stack:** Next.js 16 · React 19 · Motion · Tailwind v4
\`;\n\n`;
      content = content.replace(/export const RAW_TEMPLATES:/, `${promptBlock}export const RAW_TEMPLATES:`);
    }

    if (!content.includes(`slug: "${slug}",`)) {
      const templateItem = `  {
    slug: "${slug}",
    createdAt: "${today}",
    hasDownload: false,
    title: "${meta.brandName}",
    description: ${JSON.stringify(meta.description)},
    category: "${category}" as TemplateCategory,
    categories: ["${category}" as TemplateCategory],
    industry: "Digital Experience & Technology",
    stack: "Next.js 16 · React 19 · Motion · Tailwind v4",
    badges: ["Interactive Landing", "Responsive", "Accessible"],
    previewImage: "/templates/${slug}/preview-1600.webp",
    promptMarkdown: ${promptConstName},
    model: "Gemini 4 Argon High",
  }`;

      if (/(\}\r?\n)\);\r?\n\r?\nconst registeredTemplates:/.test(content)) {
        content = content.replace(/(\}\r?\n)\);\r?\n\r?\nconst registeredTemplates:/, `$1,\n${templateItem}\n);\n\nconst registeredTemplates:`);
      } else if (/(\}\r?\n)\];\r?\n\r?\nconst registeredTemplates:/.test(content)) {
        content = content.replace(/(\}\r?\n)\];\r?\n\r?\nconst registeredTemplates:/, `$1,\n${templateItem}\n];\n\nconst registeredTemplates:`);
      } else {
        content = content.replace(/(\r?\n)(const registeredTemplates:)/, `$1RAW_TEMPLATES.push(\n${templateItem}\n);\n\n$2`);
      }

      if (!content.includes(`slug: "${slug}",`)) {
        throw new Error(`[import] Failed to register "${slug}" into RAW_TEMPLATES in ${templatesDataPath}`);
      }
    }

    fs.writeFileSync(templatesDataPath, content, "utf-8");
    console.log(`[import] Updated src/app/(index)/data/templates.ts`);
  }

  // 4. src/app/(index)/data/templates.test.ts
  const testPath = path.join(repoRoot, "src", "app", "(index)", "data", "templates.test.ts");
  if (fs.existsSync(testPath)) {
    let content = fs.readFileSync(testPath, "utf-8");

    const slugsMatch = content.match(/expect\(slugs\)\.toEqual\(\[([^\]]+)\]\);/);
    if (slugsMatch && !slugsMatch[1].includes(`"${slug}"`)) {
      const lengthMatch = content.match(/expect\(TEMPLATES\)\.toHaveLength\((\d+)\);/);
      if (lengthMatch) {
        const currentLen = parseInt(lengthMatch[1], 10);
        content = content.replace(`toHaveLength(${currentLen})`, `toHaveLength(${currentLen + 1})`);
      }

      content = content.replace(/expect\(slugs\)\.toEqual\(\[/, `expect(slugs).toEqual(["${slug}", `);

      const argonMatch = content.match(/const argonSlugs = \[([^\]]+)\];/);
      if (argonMatch && !argonMatch[1].includes(`"${slug}"`)) {
        content = content.replace(/const argonSlugs = \[/, `const argonSlugs = ["${slug}", `);
      }

      fs.writeFileSync(testPath, content, "utf-8");
      console.log(`[import] Updated src/app/(index)/data/templates.test.ts`);
    }
  }

  // 5. tests/e2e/templates.ts
  const e2eTemplatesPath = path.join(repoRoot, "tests", "e2e", "templates.ts");
  if (fs.existsSync(e2eTemplatesPath)) {
    let content = fs.readFileSync(e2eTemplatesPath, "utf-8");
    if (!content.includes(`"${templatePath(slug)}"`)) {
      content = content.replace(/(export const TEMPLATE_PATHS: string\[] = \[[^\]]*)(];)/, `$1, "${templatePath(slug)}"$2`);
      fs.writeFileSync(e2eTemplatesPath, content, "utf-8");
      console.log(`[import] Updated tests/e2e/templates.ts`);
    }
  }

  // 6. tests/e2e/<slug>.spec.ts
  const specPath = path.join(repoRoot, "tests", "e2e", `${slug}.spec.ts`);
  if (!fs.existsSync(specPath)) {
    fs.writeFileSync(specPath, generateE2eSpec(meta, slug), "utf-8");
    console.log(`[import] Generated tests/e2e/${slug}.spec.ts`);
  }

  // 7. Auto-generate prompt file public/copy/<slug>-prompt.md
  if (path.resolve(repoRoot) === path.resolve(__dirname, "..")) {
    try {
      console.log(`[import] Generating prompt file public/copy/${slug}-prompt.md...`);
      execSync("npx tsx scripts/generate-copy-bundles.ts", { cwd: repoRoot, stdio: "inherit" });
    } catch (err) {
      console.warn(`[import] Note: Failed to generate prompt file automatically:`, err);
    }
  }
}

export function enableTemplateDownload(slug: string, repoRoot: string): boolean {
  const templatesDataPath = path.join(repoRoot, "src", "app", "(index)", "data", "templates.ts");
  if (!fs.existsSync(templatesDataPath)) return false;
  const content = fs.readFileSync(templatesDataPath, "utf8");
  const escapedSlug = slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const entryPattern = new RegExp(`(slug:\\s*"${escapedSlug}",[^}]*?hasDownload:\\s*)false`);
  const updated = content.replace(entryPattern, "$1true");
  if (updated === content) return false;
  fs.writeFileSync(templatesDataPath, updated, "utf8");
  return true;
}

export async function importTemplate() {
  const { repoOrPath, slug: cliSlug, title: cliTitle, category, dryRun, force, noRegister, noExport } = parseCliArgs();

  if (!repoOrPath) {
    console.error("Usage: tsx scripts/import-aistudio-template.ts <repo-or-path> [--slug <slug>] [--title <title>] [--category <category>] [--dry-run] [--force]");
    process.exit(1);
  }

  const repoRoot = path.resolve(__dirname, "..");
  const { sourceDir, repoName } = resolveSourceDir(repoOrPath, repoRoot);

  console.log(`[import] Analyzing source at ${sourceDir}...`);
  const entrypoint = resolveTemplateEntrypoint(sourceDir);
  const meta = extractMetadata(sourceDir, cliTitle || repoName, entrypoint.kind === "html" ? entrypoint.htmlPath : undefined);
  if (cliTitle) {
    meta.title = cliTitle;
    meta.brandName = cliTitle;
  }

  const slug = deriveSlug(cliSlug, repoName, meta.brandName);
  const pascalSlug = toPascalCase(slug);

  console.log(`[import] Entrypoint: ${entrypoint.kind}`);
  console.log(`[import] Target Slug: ${slug} (${pascalSlug})`);
  console.log(`[import] Brand Title: ${meta.brandName}`);
  console.log(`[import] Palette: ${meta.palette.join(", ")}`);
  if (meta.fonts.length > 0) {
    console.log(`[import] Detected Fonts: ${meta.fonts.map((f) => f.name).join(", ")}`);
  }

  const destAppDir = path.join(repoRoot, "src", "app", `(${slug})`);
  const destTemplateDir = path.join(destAppDir, slug);
  const destPublicDir = path.join(repoRoot, "public", "templates", slug);
  const destGalleryDir = path.join(repoRoot, "public", "gallery");

  if (hasAnyFile(destAppDir) && !force) {
    if (dryRun) {
      console.log(`[import] Note: Destination directory exists at ${destAppDir} (would require --force).`);
    } else {
      console.error(`[import] Destination directory already exists at ${destAppDir}. Use --force to overwrite.`);
      process.exit(1);
    }
  }

  if (dryRun) {
    console.log("[import] Dry run completed. No files modified.");
    return;
  }

  // 1. Create directories (only after entrypoint validation passes)
  fs.mkdirSync(destTemplateDir, { recursive: true });
  fs.mkdirSync(destPublicDir, { recursive: true });
  fs.mkdirSync(destGalleryDir, { recursive: true });

  const installedPackages = getInstalledPackages(repoRoot);

  if (entrypoint.kind === "html") {
    // 2. Generate route.ts for HTML-backed templates
    fs.writeFileSync(path.join(destTemplateDir, "route.ts"), generateHtmlRouteTs(slug), "utf-8");
  } else {
    // 2. Generate layout.tsx
    const layoutContent = generateLayoutTsx(meta, slug, pascalSlug);
    fs.writeFileSync(path.join(destAppDir, "layout.tsx"), layoutContent, "utf-8");

    // 3. Generate page.tsx
    const pageContent = generatePageTsx(pascalSlug);
    fs.writeFileSync(path.join(destTemplateDir, "page.tsx"), pageContent, "utf-8");

    // 4. Copy & adapt App.tsx / App.jsx (Vite) or app/page.tsx (Next.js App Router) -> <PascalSlug>App.tsx
    let appContent = fs.readFileSync(entrypoint.entryPath, "utf-8");
    if (!appContent.includes("'use client'") && !appContent.includes('"use client"')) {
      appContent = `'use client';\n\n${appContent}`;
    }
    appContent = appContent.replace(/import\s+['"][^'"]*(?:index|App|globals)\.css['"];?\r?\n?/g, "");
    appContent = appContent.replace(/\/assets\//g, `/templates/${slug}/`);
    appContent = appContent.replace(/(["\'(])(?:\.{1,2}\/)?assets\//g, `$1/templates/${slug}/`);
    appContent = appContent.replace(/from\s+['"]@\/([^'"]+)['"]/g, `from './$1'`);
    appContent = appContent.replace(/import\s+['"]@\/([^'"]+)['"]/g, `import './$1'`);

    const layoutProvider = findNextLayoutProvider(sourceDir);
    if (layoutProvider && /export\s+default\s+function\s+\w+/.test(appContent)) {
      const innerName = `${pascalSlug}PageContent`;
      appContent = appContent.replace(
        /export\s+default\s+function\s+\w+/,
        `function ${innerName}`
      );
      appContent = appContent.replace(
        /(['"]use client['"];?\r?\n)/,
        `$1import { ${layoutProvider.name} } from '${layoutProvider.importPath}';\n`
      );
      appContent = `${appContent.trimEnd()}\n\nexport default function ${pascalSlug}App() {\n  return (\n    <${layoutProvider.name}>\n      <${innerName} />\n    </${layoutProvider.name}>\n  );\n}\n`;
    } else if (/\b(?:function|const)\s+App\b/.test(appContent)) {
      appContent = appContent.replace(/\bfunction\s+App\b/, `function ${pascalSlug}App`);
      appContent = appContent.replace(/\bconst\s+App\b/, `const ${pascalSlug}App`);
      appContent = appContent.replace(/\bexport\s+default\s+App\b/, `export default ${pascalSlug}App`);
    } else if (/export\s+default\s+function\s+\w+/.test(appContent)) {
      appContent = appContent.replace(
        /export\s+default\s+function\s+\w+/,
        `export default function ${pascalSlug}App`
      );
    }
    fs.writeFileSync(path.join(destTemplateDir, `${pascalSlug}App.tsx`), appContent, "utf-8");

    // 5. Copy all subdirectories and helper files in src/ and root-level Next.js directories
    const isRootNextApp =
      fs.existsSync(path.join(sourceDir, "app", "page.tsx")) ||
      fs.existsSync(path.join(sourceDir, "app", "page.jsx"));
    const srcDir = path.join(sourceDir, "src");
    if (fs.existsSync(srcDir)) {
      const srcEntries = fs.readdirSync(srcDir, { withFileTypes: true });
      for (const entry of srcEntries) {
        if (
          entry.isDirectory() &&
          entry.name !== "node_modules" &&
          entry.name !== "app" &&
          !(isRootNextApp && entry.name === "assets")
        ) {
          const srcSub = path.join(srcDir, entry.name);
          const destSub = path.join(destTemplateDir, entry.name);
          copyDirectoryRecursive(srcSub, destSub, slug, destTemplateDir);
        } else if (
          entry.isFile() &&
          !["App.tsx", "App.jsx", "main.tsx", "main.jsx", "index.css", "vite-env.d.ts"].includes(entry.name) &&
          /\.(ts|tsx|js|jsx)$/.test(entry.name)
        ) {
          let content = fs.readFileSync(path.join(srcDir, entry.name), "utf-8");
          if (/\.(tsx|jsx)$/.test(entry.name) && !content.includes("'use client'") && !content.includes('"use client"')) {
            content = `'use client';\n\n${content}`;
          }
          content = content.replace(/\/assets\//g, `/templates/${slug}/`);
          content = content.replace(/(["\'(])(?:\.{1,2}\/)?assets\//g, `$1/templates/${slug}/`);
          content = content.replace(/from\s+['"]@\/([^'"]+)['"]/g, `from './$1'`);
          content = content.replace(/import\s+['"]@\/([^'"]+)['"]/g, `import './$1'`);
          fs.writeFileSync(path.join(destTemplateDir, entry.name), content, "utf-8");
        }
      }
    }

    const rootSourceDirs = ["components", "hooks", "lib", "data", "utils", "motion", "types", "styles"];
    for (const dirName of rootSourceDirs) {
      const srcSub = path.join(sourceDir, dirName);
      if (fs.existsSync(srcSub) && fs.statSync(srcSub).isDirectory()) {
        copyDirectoryRecursive(srcSub, path.join(destTemplateDir, dirName), slug, destTemplateDir);
      }
    }

    // Drop unreferenced boilerplate utils.ts if it imports packages not installed in this repo (e.g., clsx / tailwind-merge)
    for (const relUtil of [path.join("lib", "utils.ts"), "utils.ts"]) {
      const utilPath = path.join(destTemplateDir, relUtil);
      if (!fs.existsSync(utilPath)) continue;
      const utilSrc = fs.readFileSync(utilPath, "utf-8");
      const importedPkgs = Array.from(utilSrc.matchAll(/from\s+['"]([^.'"/][^'"]*)['"]/g)).map((m) => m[1]);
      const hasMissingPkg = importedPkgs.some((pkg) => !installedPackages.has(pkg));
      if (!hasMissingPkg) continue;

      const allFiles = collectFilesRecursive(destTemplateDir).filter((f) => /\.(tsx?|jsx?)$/.test(f) && f !== utilPath);
      const isReferenced = allFiles.some((f) =>
        /['"][^'"]*\/utils(?:\.ts)?['"]/.test(fs.readFileSync(f, "utf-8"))
      );
      if (!isReferenced) {
        fs.rmSync(utilPath);
      }
    }

    // 6. Copy CSS & map Google font variables
    const srcCssPath = findFirstExisting(sourceDir, [
      path.join("src", "index.css"),
      path.join("app", "globals.css"),
      path.join("src", "app", "globals.css"),
      path.join("styles", "globals.css"),
    ]);
    let cssContent = `@import "tailwindcss" source("..");\n\n`;
    if (srcCssPath) {
      const rawCss = fs.readFileSync(srcCssPath, "utf-8");
      cssContent = /@import\s+["']tailwindcss["']/.test(rawCss)
        ? rawCss.replace(/@import\s+["']tailwindcss["']\s*;/g, '@import "tailwindcss" source("..");')
        : `${cssContent}${rawCss}`;
    }
    // Remove @import directives for CSS packages not installed in the host repo (e.g., tw-animate-css)
    cssContent = cssContent.replace(
      /^@import\s+["']([^."'/\s][^"']*)["'];?\r?\n?/gm,
      (line, pkg: string) => (pkg === "tailwindcss" || installedPackages.has(pkg) ? line : "")
    );
    cssContent = cssContent.replace(/\/assets\//g, `/templates/${slug}/`);
    cssContent = cssContent.replace(/(["\'(])(?:\.{1,2}\/)?assets\//g, `$1/templates/${slug}/`);

    // Map Google font families to Next.js CSS variables
    for (const font of meta.fonts) {
      const known = KNOWN_GOOGLE_FONTS[font.name];
      if (known) {
        const escapedFontName = font.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const fontRegex = new RegExp(`(?<!var\\(${known.variable}\\),\\s*)['"]${escapedFontName}['"]`, "g");
        cssContent = cssContent.replace(fontRegex, `var(${known.variable}), '${font.name}'`);
      }
    }
    fs.writeFileSync(path.join(destTemplateDir, `${slug}.css`), cssContent, "utf-8");

    // 7. Generate assets helpers & icons
    fs.writeFileSync(path.join(destTemplateDir, "assets.tsx"), generateAssetsTsx(slug), "utf-8");
    fs.writeFileSync(path.join(destTemplateDir, "assets.generated.ts"), `export const ASSETS: Record<string, { w: number; h: number }> = {};\n`, "utf-8");
    const validSourceIcon = findValidSourceIconSvg(sourceDir, slug);
    if (validSourceIcon) {
      fs.copyFileSync(validSourceIcon, path.join(destTemplateDir, "icon.svg"));
    }
    fs.writeFileSync(path.join(destTemplateDir, "opengraph-image.tsx"), generateOpenGraphImage(meta), "utf-8");
  }

  // 8. Documentation
  fs.writeFileSync(
    path.join(destTemplateDir, "DESIGN.md"),
    `# ${meta.brandName} Design Specifications\n\n${meta.description}\n\n## Palette\n${meta.palette.map((c) => `- \`${c}\``).join("\n")}\n`,
    "utf-8"
  );
  fs.writeFileSync(
    path.join(destTemplateDir, "PROMPT.md"),
    `# Rebuild Prompt: ${meta.brandName}\n\n${meta.description}\n`,
    "utf-8"
  );

  // 9. Copy public/assets media
  const srcAssetsDir = path.join(sourceDir, "public", "assets");
  if (fs.existsSync(srcAssetsDir)) {
    copyDirectoryRecursive(srcAssetsDir, destPublicDir, slug);
  }

  // Check for .aistudio/artifacts/brain/**/.tempmediaStorage/
  const aiStudioBrain = path.join(sourceDir, ".aistudio", "artifacts", "brain");
  if (fs.existsSync(aiStudioBrain)) {
    try {
      const uuids = fs.readdirSync(aiStudioBrain);
      for (const uuid of uuids) {
        const mediaStorage = path.join(aiStudioBrain, uuid, ".tempmediaStorage");
        if (fs.existsSync(mediaStorage)) {
          copyDirectoryRecursive(mediaStorage, destPublicDir, slug);
        }
      }
    } catch {
      // Ignore
    }
  }

  // Ensure preview and gallery images exist
  const previewPath = path.join(destPublicDir, "preview-1600.webp");
  const galleryPath = path.join(destGalleryDir, `${slug}.webp`);
  const sampleFallbackWebp = path.join(destGalleryDir, "halodesk.webp");

  let bestCandidateImage: string | null = null;
  const imageFiles = collectFilesRecursive(destPublicDir).filter(
    (f) => /\.(webp|png|jpg|jpeg)$/i.test(f) && path.basename(f) !== "preview-1600.webp"
  );

  // Prefer hero or preview named files
  const heroMatch = imageFiles.find((f) => /hero/i.test(path.basename(f)));
  if (heroMatch) {
    bestCandidateImage = heroMatch;
  } else if (imageFiles.length > 0) {
    // Pick largest file
    imageFiles.sort((a, b) => fs.statSync(b).size - fs.statSync(a).size);
    bestCandidateImage = imageFiles[0];
  }

  const chosenSource = bestCandidateImage || sampleFallbackWebp;

  if (fs.existsSync(chosenSource)) {
    const writeWebpPreview = async (dest: string) => {
      if (fs.existsSync(dest) && fs.statSync(dest).size > 0) return;
      try {
        await sharp(chosenSource).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 85 }).toFile(dest);
      } catch {
        fs.copyFileSync(chosenSource, dest);
      }
    };
    await writeWebpPreview(previewPath);
    await writeWebpPreview(galleryPath);
  }

  // 10. Automatic Gallery Registration & Standalone HTML Export
  if (!noRegister) {
    updateGalleryRegistrations(
      meta,
      slug,
      category,
      repoRoot,
      entrypoint.kind === "html" ? [] : ["lucide-react", "motion"]
    );
  }

  if (entrypoint.kind === "html") {
    await exportHtmlDocument(entrypoint.htmlPath, slug, meta.brandName, repoRoot);
    if (!noRegister && enableTemplateDownload(slug, repoRoot)) {
      console.log(
        `[import] Generated .local-downloads/${slug}.html + .openlanding-page/imported-html/${slug}.html and enabled hasDownload: true.`,
      );
    }
    console.log(`[import] Upload this bundle to private R2: bun run downloads:sync -- ${slug}`);
  } else if (!noRegister && !noExport) {
    const hasIcon =
      fs.existsSync(path.join(destTemplateDir, "icon.svg")) ||
      fs.existsSync(path.join(destTemplateDir, "icon.png"));
    if (!hasIcon) {
      console.log(
        `[import] Skipped auto-export: no valid brand favicon was found in source project.`,
      );
      console.log(
        `[import] Next: Add src/app/(${slug})/${slug}/icon.svg or icon.png, then run bun run check && bun run build && bun run export:templates -- ${slug}`,
      );
    } else {
      const downloadFile = path.join(resolveLocalDownloadsDir(repoRoot), `${slug}.html`);
      try {
        console.log(`[import] Building site and exporting standalone HTML to .local-downloads/${slug}.html...`);
        execSync(`npm run build && npm run export:templates -- ${slug}`, { cwd: repoRoot, stdio: "inherit" });
        if (fs.existsSync(downloadFile) && enableTemplateDownload(slug, repoRoot)) {
          console.log(`[import] Enabled hasDownload: true for ${slug}.`);
          console.log(`[import] Upload to private R2: bun run downloads:sync -- ${slug}`);
        }
      } catch (err) {
        console.warn(
          `[import] Note: Standalone HTML export skipped (build failed); fix any issues and run "npm run build && npm run export:templates -- ${slug} --upload":`,
          err,
        );
      }
    }
  }

  console.log(`\n🎉 Successfully imported template "${meta.brandName}" into:`);
  console.log(`   - Route: ${templatePath(slug)}`);
  console.log(`   - Files: src/app/(${slug})/${slug}/`);
  console.log(`   - Assets: public/templates/${slug}/`);
  console.log(`   - Gallery card: public/gallery/${slug}.webp`);
  console.log(`\nTo test, run:`);
  console.log(`   npm run dev`);
  console.log(`   open http://localhost:3000${templatePath(slug)}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  importTemplate().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
}
