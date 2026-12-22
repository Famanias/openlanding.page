import { getCategoryHubSummaries } from "../app/(index)/data/category-copy";
import { COMPARISON_PAGES, GUIDE_PAGES } from "../app/(index)/data/commercial-pages";
import { TEMPLATES, type TemplateItem } from "../app/(index)/data/templates";
import { categoryHubPath, templateDetailPath } from "./catalog-routes";
import { absoluteUrl, SITE_ALTERNATE_NAMES, SITE_NAME, SITE_NAME_SPACED, SITE_URL } from "./site";
import { templatePath } from "./template-routing";

/** Templates that are publicly listed (archived ones are excluded from discovery surfaces). */
export const PUBLIC_TEMPLATES: readonly TemplateItem[] = TEMPLATES;

export const SITE_DESCRIPTION =
  `${SITE_NAME} (${SITE_NAME_SPACED}) is a free, MIT-licensed gallery of complete landing page templates, from header to footer. Every template ships with its source and an AI rebuild prompt.`;

export function templateUrl(slug: string): string {
  return absoluteUrl(templatePath(slug));
}

/** Indexable detail page describing a template (the search and answer-engine target, unlike the fictional live page). */
export function templateDetailUrl(slug: string): string {
  return absoluteUrl(templateDetailPath(slug));
}

export function templatePromptUrl(slug: string): string {
  return absoluteUrl(`/copy/${slug}-prompt.md`);
}

/** Canonical Link header per template page; template layouts are isolated and cannot import shared metadata. */
export function templateCanonicalHeaders(slugs: readonly string[]) {
  return [...new Set(slugs)].map(slug => ({
    source: templatePath(slug),
    headers: [{ key: "Link", value: `<${templateUrl(slug)}>; rel="canonical"` }],
  }));
}

function templateLine(t: TemplateItem): string {
  return `- [${t.title}](${templateUrl(t.slug)}): ${t.description} Industry: ${t.industry}. Stack: ${t.stack}. Rebuild prompt: ${templatePromptUrl(t.slug)} Details: ${templateDetailUrl(t.slug)}`;
}

const HEADER = [
  `# ${SITE_NAME}`,
  "",
  `> ${SITE_DESCRIPTION}`,
  "",
  `- Site: ${SITE_URL}`,
  `- Also written as: ${SITE_ALTERNATE_NAMES.join(", ")}`,
  `- About: ${absoluteUrl("/about")}`,
  `- Pricing: ${absoluteUrl("/pricing")} (Markdown: ${absoluteUrl("/pricing.md")})`,
  `- MCP server: ${absoluteUrl("/api/mcp")} (setup: ${absoluteUrl("/mcp")})`,
  `- Agent skill: ${absoluteUrl("/skill")}`,
  `- Figma plugin: ${absoluteUrl("/figma-plugin")}`,
  `- Privacy: ${absoluteUrl("/privacy")}`,
  `- Terms: ${absoluteUrl("/terms")}`,
  "- Markdown docs: /about.md, /pricing.md, /mcp.md, /skill.md, /figma-plugin.md",
  "- License: MIT for templates and contributed HTML; linked community websites keep their own terms.",
  "- Template pages live at their public routes; each rebuild prompt is plain Markdown at /copy/<slug>-prompt.md.",
  "- Each template is described (stack, license, how to use it with an AI coding agent, FAQ) at /landing-page-templates/<slug>.",
  "- Standalone HTML downloads: /api/downloads/<slug> (requires free Google/GitHub OAuth sign-in via olp_session cookie; returns 302 to a presigned private R2 URL).",
  "- On-demand WordPress exports: Block Theme (.zip) at /api/wordpress/<slug>/theme and Elementor (.json) at /api/wordpress/<slug>/elementor (require OAuth olp_session cookie); public Markdown playbooks at /api/wordpress/<slug>/prompt (?format=block-theme|elementor).",
  "- On-demand Shopify Online Store 2.0 exports: Scoped Overlay (.zip) at /api/shopify/<slug>/bundle (requires OAuth olp_session cookie); public Markdown playbooks at /api/shopify/<slug>/prompt.",
  "- Source: https://github.com/Famanias/openlanding.page",
  "",
];

export function buildLlmsTxt(templates: readonly TemplateItem[] = PUBLIC_TEMPLATES): string {
  const categoryLines = getCategoryHubSummaries(templates).map(
    ({ id, label, count, copy }) => `- [${label} (${count})](${absoluteUrl(categoryHubPath(id))}): ${copy.blurb}`,
  );
  const comparisonLines = COMPARISON_PAGES.map(
    (page) => `- [${page.h1}](${absoluteUrl(`/vs/${page.slug}`)}): ${page.description}`,
  );
  const guideLines = GUIDE_PAGES.map(
    (guide) => `- [${guide.title}](${absoluteUrl(`/guides/${guide.slug}`)}): ${guide.description}`,
  );
  return [
    ...HEADER,
    "## Comparisons & Guides",
    "",
    `- [Pricing ($0 MIT & commissions)](${absoluteUrl("/pricing")})`,
    ...comparisonLines,
    ...guideLines,
    "",
    "## Categories",
    "",
    ...categoryLines,
    "",
    "## Templates",
    "",
    ...templates.map(templateLine),
    "",
    "## Optional",
    "",
    `- [Full index with prompts](${absoluteUrl("/llms-full.txt")})`,
    "",
  ].join("\n");
}

export function buildLlmsFullTxt(templates: readonly TemplateItem[] = PUBLIC_TEMPLATES): string {
  const sections = templates.map(t =>
    [`## ${t.title}`, "", `- URL: ${templateUrl(t.slug)}`, `- Details: ${templateDetailUrl(t.slug)}`, `- Prompt: ${templatePromptUrl(t.slug)}`, `- Industry: ${t.industry}`, `- Stack: ${t.stack}`, `- Categories: ${t.categories.join(", ")}`, "", t.description, "", t.promptMarkdown.trim(), ""].join("\n"),
  );
  return [...HEADER, ...sections].join("\n");
}
