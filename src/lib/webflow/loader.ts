import fs from "node:fs";
import path from "node:path";
import { TEMPLATES } from "../../app/(index)/data/templates";
import { findTemplate } from "../../app/(index)/components/detail/detail-content";
import {
  buildWebflowManifest,
  type WebflowTemplateManifest,
} from "./manifest";

/**
 * Load a prebuilt Webflow template manifest from disk or build it on demand
 * for a validated, allowlisted template slug.
 */
export function loadOrBuildWebflowManifest(slug: string): WebflowTemplateManifest | null {
  const normalized = slug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(normalized)) return null;

  const template = findTemplate(TEMPLATES, normalized);
  if (!template) return null;

  const jsonPath = path.join(process.cwd(), "public", "copy", `${normalized}-webflow.json`);
  if (fs.existsSync(jsonPath)) {
    try {
      return JSON.parse(fs.readFileSync(jsonPath, "utf8")) as WebflowTemplateManifest;
    } catch {
      // Fall through to in-memory build if JSON on disk is unreadable
    }
  }

  return buildWebflowManifest({ template });
}
