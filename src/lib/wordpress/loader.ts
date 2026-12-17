import fs from "node:fs";
import path from "node:path";
import { TEMPLATES } from "../../app/(index)/data/templates";
import { findTemplate } from "../../app/(index)/components/detail/detail-content";
import { loadOrBuildWebflowManifest } from "../webflow/loader";
import { buildWordPressManifest, type WordPressTemplateManifest } from "./manifest";

export const WORDPRESS_RESPONSE_HEADERS = {
  "cache-control": "public, max-age=3600, s-maxage=86400",
  "x-content-type-options": "nosniff",
} as const;

export const WORDPRESS_PRIVATE_EXPORT_HEADERS = {
  "cache-control": "private, no-store",
  vary: "Cookie",
  "x-content-type-options": "nosniff",
} as const;

/**
 * Load or build the WordPress template manifest for an allowlisted slug.
 */
export function loadWordPressManifest(slug: string): WordPressTemplateManifest | null {
  const webflow = loadOrBuildWebflowManifest(slug);
  if (!webflow) return null;
  return buildWordPressManifest(webflow);
}

/**
 * Load the template gallery screenshot from public/gallery/<slug>.webp when present.
 */
export function loadGalleryScreenshotBytes(slug: string): Uint8Array | undefined {
  const normalized = slug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(normalized)) return undefined;
  if (!findTemplate(TEMPLATES, normalized)) return undefined;

  const screenshotPath = path.join(process.cwd(), "public", "gallery", `${normalized}.webp`);
  if (!fs.existsSync(screenshotPath)) return undefined;

  try {
    return new Uint8Array(fs.readFileSync(screenshotPath));
  } catch {
    return undefined;
  }
}
