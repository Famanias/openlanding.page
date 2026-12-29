import fs from "node:fs";
import path from "node:path";
import { RAW_TEMPLATES } from "../../src/app/(index)/data/templates";
import { resolveLocalDownloadsDir } from "../../src/lib/downloads/storage";
import { resolveRouteDir } from "../template-files";

export type StandaloneSlug = string;
export type TemplateRegistration = {
  slug: string;
  hasDownload?: boolean;
  category?: string;
  categories?: readonly string[];
};
export type StandaloneTemplate = {
  slug: string;
  entry: string;
  hasDownload: boolean;
  categories: readonly string[];
};
const PAGE_FILES = ["page.tsx", "page.ts", "page.jsx", "page.js"];

function validateSlug(slug: string) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Invalid template slug: ${slug}`);
}
function inside(file: string, directory: string) {
  const relative = path.relative(directory, file);
  return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}
function componentTemplate(template: TemplateRegistration, root: string): StandaloneTemplate | undefined {
  validateSlug(template.slug);
  const routeDir = resolveRouteDir(template.slug);
  const directory = path.resolve(root, "src/app", `(${routeDir})`, routeDir);
  const entry = PAGE_FILES.map(file => path.join(directory, file)).find(file => fs.existsSync(file) && fs.statSync(file).isFile());
  if (!entry) return undefined;
  const project = fs.realpathSync(root);
  const app = fs.realpathSync(path.join(root, "src/app"));
  if (!inside(app, project) || !inside(fs.realpathSync(entry), app)) throw new Error(`Template page escapes the project: ${template.slug}`);
  return {
    slug: template.slug, entry, hasDownload: Boolean(template.hasDownload),
    categories: template.categories?.length ? template.categories : template.category ? [template.category] : [],
  };
}

/** The gallery is authoritative; component-backed templates need no separate export registration. */
export function discoverStandaloneTemplates(root = process.cwd(), templates: readonly TemplateRegistration[] = RAW_TEMPLATES): StandaloneTemplate[] {
  return templates.flatMap(template => {
    const discovered = componentTemplate(template, root);
    return discovered ? [discovered] : [];
  });
}
export function resolveStandaloneTemplate(slug: string, root = process.cwd(), templates: readonly TemplateRegistration[] = RAW_TEMPLATES): StandaloneTemplate {
  validateSlug(slug);
  const registration = templates.find(template => template.slug === slug);
  if (!registration) throw new Error(`Unknown template: ${slug}. Register it in the gallery before exporting.`);
  const template = componentTemplate(registration, root);
  if (!template) throw new Error(`Template ${slug} has no component page at src/app/(${slug})/${slug}/page.{tsx,ts,jsx,js}. Imported HTML-only routes keep their canonical HTML bundle in private R2 / .local-downloads/${slug}.html.`);
  return template;
}

// This is a discovered snapshot for test enumeration, not an export allowlist.
export const STANDALONE_SLUGS = discoverStandaloneTemplates().map(template => template.slug);
export const GRAPHICS_SLUGS = discoverStandaloneTemplates().filter(template => template.categories.includes("3d")).map(template => template.slug);
export const HERO_BACKGROUND_SLUGS = discoverStandaloneTemplates().filter(template => template.categories.includes("hero-background")).map(template => template.slug);

export function selectSlugs(args: string[], options: { root?: string; outputDirectory?: string; templates?: readonly TemplateRegistration[] } = {}): string[] {
  const root = options.root ?? process.cwd();
  const outputDirectory = options.outputDirectory ?? resolveLocalDownloadsDir(root);
  const templates = options.templates ?? RAW_TEMPLATES;
  if (!args.length || args[0].startsWith("--")) {
    const selector = args[0] ?? "--all";
    if (!["--all", "--3d", "--remaining", "--missing"].includes(selector)) throw new Error(`Unknown export option: ${selector}`);
    if (args.length > 1) throw new Error("Use one selector by itself, or provide template slugs.");
    return discoverStandaloneTemplates(root, templates)
      .filter(template => {
        if (selector === "--3d") return template.categories.includes("3d");
        if (selector === "--remaining") return !template.hasDownload;
        if (selector === "--missing") return template.hasDownload && !fs.existsSync(path.join(outputDirectory, `${template.slug}.html`));
        return true;
      })
      .map(template => template.slug);
  }
  return [...new Set(args)].map(slug => resolveStandaloneTemplate(slug, root, templates).slug);
}

/** Flip `hasDownload: false` -> `true` for a registered slug in `src/app/(index)/data/templates.ts`. */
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
