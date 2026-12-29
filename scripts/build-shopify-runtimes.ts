import fs from "node:fs";
import path from "node:path";
import * as esbuild from "esbuild";
import { TEMPLATES } from "../src/app/(index)/data/templates";
import { resolveImportedHtmlCacheDir } from "../src/lib/downloads/imported-html";
import { resolveLocalDownloadsDir } from "../src/lib/downloads/storage";
import { SITE_URL } from "../src/lib/site";
import { loadOrBuildWebflowManifest } from "../src/lib/webflow/loader";
import { buildShopifyVendorChunks, VENDOR_CHUNKS, type VendorBuildMeta } from "./shopify-runtime/build-vendors";
import { shopifyNextAdapters } from "./shopify-runtime/next-adapters";
import { resolveRouteDir } from "./template-files";

export interface ShopifyRuntimeEntry {
  slug: string;
  kind: "react-esm" | "vanilla-html";
  entryFile: string;
  vendors: string[];
  entryBytes: number;
  vendorBytes: Record<string, number>;
  capabilities: {
    three: boolean;
    r3f: boolean;
    gsap: boolean;
    scrollTrigger: boolean;
    motion: boolean;
    lenis: boolean;
    canvas: boolean;
  };
}

export interface ShopifyRuntimeManifestFile {
  version: 1;
  vendors: Record<string, VendorBuildMeta>;
  templates: Record<string, ShopifyRuntimeEntry>;
}

const RUNTIME_OUT_DIR = path.join(process.cwd(), "public", "copy", "shopify-runtime");
const VENDOR_OUT_DIR = path.join(RUNTIME_OUT_DIR, "vendor");

function findReactEntry(slug: string): string | null {
  const routeDir = resolveRouteDir(slug);
  const candidates = [
    path.join(process.cwd(), "src", "app", `(${routeDir})`, routeDir, "page.tsx"),
    path.join(process.cwd(), "src", "app", `(${routeDir})`, "page.tsx"),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

function vendorResolverPlugin(usedVendors: Set<string>): esbuild.Plugin {
  const pkgMap: Array<[string, string]> = [
    ["@react-three/fiber", VENDOR_CHUNKS.r3f],
    ["@react-three/drei", VENDOR_CHUNKS.r3f],
    ["react-dom/client", VENDOR_CHUNKS.react],
    ["react-dom", VENDOR_CHUNKS.react],
    ["react/jsx-runtime", VENDOR_CHUNKS.react],
    ["react", VENDOR_CHUNKS.react],
    ["gsap/ScrollTrigger", VENDOR_CHUNKS.gsap],
    ["@gsap/react", VENDOR_CHUNKS.gsap],
    ["gsap", VENDOR_CHUNKS.gsap],
    ["motion/react", VENDOR_CHUNKS.motion],
    ["framer-motion", VENDOR_CHUNKS.motion],
    ["lenis", VENDOR_CHUNKS.lenis],
  ];

  return {
    name: "shopify-template-vendors",
    setup(build) {
      // Exact "three" import -> shared vendor; allow three/examples/jsm/* to bundle into template chunk
      // while its internal "three" import still resolves to ./ol-vendor-three-186.js!
      build.onResolve({ filter: /^three$/ }, () => {
        usedVendors.add(VENDOR_CHUNKS.three);
        return { path: `./${VENDOR_CHUNKS.three}`, external: true };
      });

      build.onResolve({ filter: /^\.\/ol-vendor-host-v1\.js$/ }, (a) => {
        usedVendors.add(VENDOR_CHUNKS.host);
        return { path: a.path, external: true };
      });

      build.onResolve({ filter: /^[^./]/ }, (args) => {
        for (const [pkg, vendorFile] of pkgMap) {
          if (args.path === pkg || (pkg !== "react" && pkg !== "gsap" && args.path.startsWith(`${pkg}/`))) {
            usedVendors.add(vendorFile);
            return { path: `./${vendorFile}`, external: true };
          }
        }
        return null;
      });
    },
  };
}

export function rewriteStaticAssetPaths(code: string, _slug?: string): string {
  // Rewrite quoted "/templates/..." & "/assets/..." and CSS url(/templates/...) / url(/assets/...) to canonical SITE_URL.
  return code
    .replace(
      /(["'`])(\/(?:templates|assets)\/[^"'`\s)]+)\1/g,
      (_m, q: string, p: string) => `${q}${SITE_URL}${p}${q}`
    )
    .replace(
      /(url\(\s*['"]?)(\/(?:templates|assets)\/[^"'`\s)]+)/gi,
      (_m, prefix: string, p: string) => `${prefix}${SITE_URL}${p}`
    );
}

function sanitizeVanillaScript(rawScript: string, slug: string): string {
  const webflow = loadOrBuildWebflowManifest(slug);
  const imageAssets = (webflow?.assets ?? []).filter(
    (a) => a.contentType.startsWith("image/") && !/^data:/i.test(a.publicPath) && !/\/gallery\/|preview-1600/i.test(a.publicPath)
  );
  let idx = 0;

  let clean = rawScript.replace(/data:(?:image|font)\/[^"')`\s]+/gi, (match) => {
    if (/^data:image\//i.test(match) && imageAssets.length > 0) {
      const asset = imageAssets[idx % imageAssets.length];
      idx += 1;
      return asset.publicPath.startsWith("/") ? `${SITE_URL}${asset.publicPath}` : asset.publicPath;
    }
    return "about:blank";
  });

  clean = rewriteStaticAssetPaths(clean, slug);
  return clean;
}

export async function buildTemplateRuntime(
  slug: string,
  vendorMeta: Record<string, VendorBuildMeta>
): Promise<ShopifyRuntimeEntry | null> {
  const outFile = path.join(RUNTIME_OUT_DIR, `${slug}.js`);
  const reactEntry = findReactEntry(slug);

  if (reactEntry) {
    const usedVendors = new Set<string>([VENDOR_CHUNKS.host, VENDOR_CHUNKS.react]);
    const entrySource = `
      import * as React from "react";
      import { createRoot } from "react-dom/client";
      import Page from ${JSON.stringify(reactEntry)};
      import { mountShopifyReactExperience } from "./${VENDOR_CHUNKS.host}";
      mountShopifyReactExperience(Page, { slug: ${JSON.stringify(slug)}, React, createRoot });
    `;

    try {
      const built = await esbuild.build({
        stdin: {
          contents: entrySource,
          resolveDir: process.cwd(),
          loader: "tsx",
        },
        bundle: true,
        format: "esm",
        target: "es2020",
        minify: true,
        platform: "browser",
        write: false,
        jsx: "automatic",
        define: {
          "process.env.NODE_ENV": '"production"',
          "process.env.NEXT_PUBLIC_SHOPIFY_RUNTIME": '"1"',
        },
        plugins: [shopifyNextAdapters(slug), vendorResolverPlugin(usedVendors)],
      });

      const rawCode = built.outputFiles[0]?.text ?? "";
      const finalCode = rewriteStaticAssetPaths(rawCode, slug);
      fs.writeFileSync(outFile, finalCode, "utf8");

      // Also include transitive vendors (e.g. r3f requires react + three, gsap/lenis require host)
      if (usedVendors.has(VENDOR_CHUNKS.r3f)) {
        usedVendors.add(VENDOR_CHUNKS.three);
        usedVendors.add(VENDOR_CHUNKS.react);
      }

      const vendors = [...usedVendors];
      const vendorBytes: Record<string, number> = {};
      for (const v of vendors) {
        const key = Object.entries(VENDOR_CHUNKS).find(([, f]) => f === v)?.[0];
        if (key && vendorMeta[key]) vendorBytes[v] = vendorMeta[key].bytes;
      }

      return {
        slug,
        kind: "react-esm",
        entryFile: `ol-${slug}.js`,
        vendors,
        entryBytes: Buffer.byteLength(finalCode, "utf8"),
        vendorBytes,
        capabilities: {
          three: usedVendors.has(VENDOR_CHUNKS.three),
          r3f: usedVendors.has(VENDOR_CHUNKS.r3f),
          gsap: usedVendors.has(VENDOR_CHUNKS.gsap),
          scrollTrigger: usedVendors.has(VENDOR_CHUNKS.gsap) && /ScrollTrigger/.test(finalCode),
          motion: usedVendors.has(VENDOR_CHUNKS.motion),
          lenis: usedVendors.has(VENDOR_CHUNKS.lenis),
          canvas: /<canvas|getContext\(|WebGLRenderer/i.test(finalCode),
        },
      };
    } catch (err) {
      console.warn(`[shopify-runtime] Failed to build React runtime for ${slug}:`, (err as Error).message);
      return null;
    }
  }

  // Vanilla HTML template (14 imported-HTML templates in cache or local downloads)
  const htmlPath = [
    path.join(resolveImportedHtmlCacheDir(), `${slug}.html`),
    path.join(resolveLocalDownloadsDir(), `${slug}.html`),
  ].find((candidate) => fs.existsSync(candidate));
  if (!htmlPath) return null;

  const html = fs.readFileSync(htmlPath, "utf8");
  const usesCdnGsap = /cdnjs\.cloudflare\.com\/ajax\/libs\/gsap/i.test(html);
  const inlineScripts = [...html.matchAll(/<script(?![^>]*\b(?:src=|type=["']application\/))[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1].trim())
    .filter((s) => s.length > 20);

  const sanitizedScripts = inlineScripts.map((s) => sanitizeVanillaScript(s, slug)).join("\n;\n");
  const usedVendors = new Set<string>([VENDOR_CHUNKS.host]);
  if (usesCdnGsap) usedVendors.add(VENDOR_CHUNKS.gsap);

  const wrapperSource = `
    import { runShopifyVanillaExperience } from "./${VENDOR_CHUNKS.host}";
    ${usesCdnGsap ? `import gsap, { ScrollTrigger } from "./${VENDOR_CHUNKS.gsap}";` : ""}
    runShopifyVanillaExperience(${JSON.stringify(slug)}, (window, document) => {
      const requestAnimationFrame = window.requestAnimationFrame;
      ${usesCdnGsap ? `window.gsap = gsap; window.ScrollTrigger = ScrollTrigger;` : ""}
      ${sanitizedScripts}
    });
  `;

  try {
    const built = await esbuild.build({
      stdin: {
        contents: wrapperSource,
        resolveDir: process.cwd(),
        loader: "js",
      },
      bundle: false,
      format: "esm",
      target: "es2020",
      minify: true,
      write: false,
    });
    const finalCode = built.outputFiles[0]?.text ?? wrapperSource;
    fs.writeFileSync(outFile, finalCode, "utf8");

    const vendors = [...usedVendors];
    const vendorBytes: Record<string, number> = {};
    for (const v of vendors) {
      const key = Object.entries(VENDOR_CHUNKS).find(([, f]) => f === v)?.[0];
      if (key && vendorMeta[key]) vendorBytes[v] = vendorMeta[key].bytes;
    }

    return {
      slug,
      kind: "vanilla-html",
      entryFile: `ol-${slug}.js`,
      vendors,
      entryBytes: Buffer.byteLength(finalCode, "utf8"),
      vendorBytes,
      capabilities: {
        three: false,
        r3f: false,
        gsap: usesCdnGsap,
        scrollTrigger: usesCdnGsap,
        motion: false,
        lenis: false,
        canvas: /getContext\(|canvas/i.test(finalCode),
      },
    };
  } catch (err) {
    console.warn(`[shopify-runtime] Failed to build vanilla runtime for ${slug}:`, (err as Error).message);
    return null;
  }
}

export async function runBuildShopifyRuntimes(targetSlugs?: string[]): Promise<ShopifyRuntimeManifestFile> {
  fs.mkdirSync(RUNTIME_OUT_DIR, { recursive: true });
  const vendorMeta = await buildShopifyVendorChunks(VENDOR_OUT_DIR);

  const manifestPath = path.join(RUNTIME_OUT_DIR, "manifest.json");
  let existingTemplates: Record<string, ShopifyRuntimeEntry> = {};
  if (fs.existsSync(manifestPath)) {
    try {
      const prev = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as ShopifyRuntimeManifestFile;
      for (const [slug, entry] of Object.entries(prev.templates ?? {})) {
        if (fs.existsSync(path.join(RUNTIME_OUT_DIR, `${slug}.js`))) {
          existingTemplates[slug] = entry;
        }
      }
    } catch {
      existingTemplates = {};
    }
  }

  const slugs = targetSlugs && targetSlugs.length > 0 ? targetSlugs : TEMPLATES.map((t) => t.slug);
  const templates: Record<string, ShopifyRuntimeEntry> = { ...existingTemplates };

  let ok = 0;
  let failed = 0;
  for (const slug of slugs) {
    const entry = await buildTemplateRuntime(slug, vendorMeta);
    if (entry) {
      templates[slug] = entry;
      ok += 1;
    } else {
      failed += 1;
    }
  }

  const manifest: ShopifyRuntimeManifestFile = {
    version: 1,
    vendors: vendorMeta,
    templates,
  };
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.log(`[shopify-runtime] Built ${ok}/${slugs.length} runtimes (${failed} skipped/failed).`);
  return manifest;
}

if (require.main === module || process.argv[1]?.endsWith("build-shopify-runtimes.ts")) {
  const slugIdx = process.argv.indexOf("--slug");
  const targetSlugs = slugIdx !== -1 && process.argv[slugIdx + 1] ? [process.argv[slugIdx + 1]] : undefined;
  runBuildShopifyRuntimes(targetSlugs).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
