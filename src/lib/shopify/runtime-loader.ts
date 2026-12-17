import fs from "node:fs";
import path from "node:path";

export interface ShopifyRuntimeCapabilities {
  three: boolean;
  r3f: boolean;
  gsap: boolean;
  scrollTrigger: boolean;
  motion: boolean;
  lenis: boolean;
  canvas: boolean;
}

export interface ShopifyRuntimeEntry {
  slug: string;
  kind: "react-esm" | "vanilla-html";
  entryFile: string;
  vendors: string[];
  entryBytes: number;
  vendorBytes: Record<string, number>;
  capabilities: ShopifyRuntimeCapabilities;
}

interface ShopifyRuntimeManifestFile {
  version: 1;
  templates: Record<string, ShopifyRuntimeEntry>;
}

const RUNTIME_DIR = path.join(process.cwd(), "public", "copy", "shopify-runtime");
let cachedManifest: ShopifyRuntimeManifestFile | null | undefined;

function readManifestFile(): ShopifyRuntimeManifestFile | null {
  if (cachedManifest !== undefined) return cachedManifest;
  const manifestPath = path.join(RUNTIME_DIR, "manifest.json");
  if (!fs.existsSync(manifestPath)) {
    cachedManifest = null;
    return null;
  }
  try {
    cachedManifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as ShopifyRuntimeManifestFile;
    return cachedManifest;
  } catch {
    cachedManifest = null;
    return null;
  }
}

export function loadShopifyRuntimeMeta(slug: string): ShopifyRuntimeEntry | null {
  const normalized = slug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(normalized)) return null;
  const manifest = readManifestFile();
  return manifest?.templates?.[normalized] ?? null;
}

/**
 * Read the compiled per-template ESM runtime (`ol-<slug>.js`) and all required sibling
 * shared vendor ESM chunks (`ol-vendor-*.js`) for bundling into `assets/`.
 */
export function readShopifyRuntimeAssets(slug: string): Record<string, string> | null {
  const meta = loadShopifyRuntimeMeta(slug);
  if (!meta) return null;

  const entryPath = path.join(RUNTIME_DIR, `${meta.slug}.js`);
  if (!fs.existsSync(entryPath)) return null;

  const assets: Record<string, string> = {};
  try {
    assets[meta.entryFile] = fs.readFileSync(entryPath, "utf8");
    for (const vendorFile of meta.vendors) {
      const vendorPath = path.join(RUNTIME_DIR, "vendor", vendorFile);
      if (!fs.existsSync(vendorPath)) return null;
      assets[vendorFile] = fs.readFileSync(vendorPath, "utf8");
    }
    return assets;
  } catch {
    return null;
  }
}
