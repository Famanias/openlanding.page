/**
 * Copy for the per-template detail pages (/landing-page-templates/<slug>).
 * Pure functions of the template registry, so the visible page, its metadata and its JSON-LD
 * (FAQPage, HowTo) are built from the same strings and can never drift apart.
 * Relative imports only: src/lib and Vitest import this file.
 */
import { CATEGORIES, type TemplateCategory, type TemplateItem } from "../../data/categories";
import type { FaqEntry } from "../../data/faq";

export const DETAIL_TITLE_MAX = 65;
export const DETAIL_DESCRIPTION_MAX = 160;
export const AI_AGENTS = "Claude Code, Cursor, Codex or Antigravity";

export interface HowToStep {
  name: string;
  text: string;
}

/** Find a publicly listed template by slug (archived and unknown slugs return undefined). */
export function findTemplate(templates: readonly TemplateItem[], slug: string): TemplateItem | undefined {
  return templates.find(t => t.slug === slug);
}

/** "Next.js 16 · Tailwind v4 · React 19" → "Next.js 16, Tailwind v4 and React 19". */
export function formatStack(stack: string): string {
  const parts = stack.split("·").map(part => part.trim()).filter(Boolean);
  if (parts.length <= 1) return parts.join("");
  return `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
}

/** The platform keyword used in titles: Next.js for app templates, HTML for the static-HTML ones. */
export function templatePlatform(t: Pick<TemplateItem, "stack">): "Next.js" | "HTML" {
  return t.stack.includes("Next.js") ? "Next.js" : "HTML";
}

export function categoryLabel(id: TemplateCategory): string {
  return CATEGORIES.find(c => c.id === id)?.label ?? id;
}

/**
 * Search-intent <title>: "Free <industry> landing page template — <Title> (<Platform>, MIT)",
 * falling back cleanly within DETAIL_TITLE_MAX characters:
 * drop (<Platform>, MIT) -> category fallback with title -> drop — <Title> -> minimal fallback.
 */
export function detailTitle(t: Pick<TemplateItem, "title" | "industry" | "category" | "stack">): string {
  const note = `(${templatePlatform(t)}, MIT)`;
  const cat = categoryLabel(t.category);
  const candidates = [
    `Free ${t.industry} landing page template — ${t.title} ${note}`,
    `Free ${t.industry} landing page template — ${t.title}`,
    `Free ${cat} landing page template — ${t.title} ${note}`,
    `Free ${cat} landing page template — ${t.title}`,
    `Free ${t.industry} landing page template`,
    `Free landing page template — ${t.title}`,
  ];
  return candidates.find(c => c.length <= DETAIL_TITLE_MAX) ?? candidates.at(-1)!;
}

/** Visible H1 aligned with the search-intent <title> framing. */
export function detailHeading(t: Pick<TemplateItem, "title" | "industry">): string {
  return `Free ${t.industry} landing page template — ${t.title}`;
}

/** Answer-first one-sentence definition, quoted by answer engines. */
export function detailSummary(t: Pick<TemplateItem, "title" | "industry" | "stack">): string {
  return `${t.title} is a free, MIT-licensed ${t.industry} landing page template built with ${formatStack(t.stack)}.`;
}

function firstSentence(text: string): string {
  const match = text.match(/^.*?[.!?](?=\s|$)/);
  return (match ? match[0] : text).trim();
}

/** Meta description: the summary first, then whole sentences only while they fit (never cut mid-word). */
export function detailDescription(t: Pick<TemplateItem, "title" | "industry" | "stack" | "description" | "hasDownload">): string {
  const summary = detailSummary(t);
  if (summary.length > DETAIL_DESCRIPTION_MAX) {
    const cut = summary.slice(0, DETAIL_DESCRIPTION_MAX - 1);
    return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
  }
  const extras = [firstSentence(t.description), t.hasDownload ? "Live demo, AI rebuild prompt and HTML download." : "Live demo and AI rebuild prompt."];
  let out = summary;
  for (const extra of extras) {
    if (`${out} ${extra}`.length <= DETAIL_DESCRIPTION_MAX) out = `${out} ${extra}`;
  }
  return out;
}

/** Numbered "use it with an AI coding agent" steps, rendered visibly and as HowTo JSON-LD. */
export function buildHowToSteps(t: Pick<TemplateItem, "title" | "slug" | "stack" | "hasDownload">): HowToStep[] {
  const platform = templatePlatform(t);
  return [
    {
      name: "Copy the rebuild prompt",
      text: `Click Copy prompt or open ${promptPath(t.slug)} for the plain-Markdown spec of ${t.title}'s layout, palette, typography, and interactions.`,
    },
    {
      name: "Paste into your AI coding agent",
      text: `Paste the prompt into ${AI_AGENTS} in a ${platform === "Next.js" ? "Next.js project" : "project folder"} to scaffold ${t.title} with ${formatStack(t.stack)}.`,
    },
    {
      name: "Customize brand, copy, and colors",
      text: `Ask the agent to replace the fictional ${t.title} brand, copy, imagery, and colors with your own while keeping the sections and interactions you need.`,
    },
    {
      name: "Deploy",
      text: platform === "Next.js"
        ? `Deploy like any Next.js app on Vercel, Cloudflare, or Netlify.${t.hasDownload ? " Prefer no build step? Sign in free with Google or GitHub to download standalone HTML." : ""}`
        : "Upload the standalone HTML file to Cloudflare Pages, Vercel, Netlify, or GitHub Pages—no build step required.",
    },
  ];
}

/** One-sentence answer that opens the how-to section. */
export function howToSummary(t: Pick<TemplateItem, "title">): string {
  return `To use ${t.title} with an AI coding agent, copy its rebuild prompt, paste it into ${AI_AGENTS}, customize the brand and colors, then deploy.`;
}

/** Per-template FAQ (3 concise template-specific Q&As), rendered visibly and mirrored as FAQPage JSON-LD. */
export function buildTemplateFaq(t: Pick<TemplateItem, "title" | "industry" | "stack" | "model" | "hasDownload">): FaqEntry[] {
  const platform = templatePlatform(t);
  return [
    {
      question: `Is ${t.title} free for commercial use?`,
      answer: `Yes. ${t.title} is $0 under the MIT License for personal, SaaS, and client projects with no paywall (see /pricing for full license terms). Open the live demo or copy the AI rebuild prompt immediately${t.hasDownload ? ", or sign in free with Google or GitHub to download the standalone HTML" : ""}.`,
    },
    {
      question: `What is ${t.title} built with?`,
      answer: `${t.title} is a ${t.industry} landing page template built with ${formatStack(t.stack)}. ${t.model ? `It was built with ${t.model} from the plain-Markdown rebuild prompt published alongside it.` : "Its plain-Markdown rebuild prompt is published alongside it."}`,
    },
    {
      question: `How do I customize ${t.title} for my ${t.industry} site?`,
      answer: `Copy the rebuild prompt, paste it into ${AI_AGENTS}, and ask the agent to swap in your brand, copy, and colors in your ${platform === "Next.js" ? "Next.js" : "HTML"} project. For Webflow, WordPress, Elementor, or Shopify export workflows, use the export buttons above or see /mcp.`,
    },
  ];
}

/**
 * Other templates sharing the most categories with `t`, most overlap first, then same industry,
 * then registry order (newest first). Topped up with the newest templates so there are at least `min`.
 */
export function relatedTemplates(t: TemplateItem, templates: readonly TemplateItem[], limit = 6, min = 4): TemplateItem[] {
  const own = new Set(t.categories);
  const scored = templates
    .map((other, index) => ({ other, index, shared: other.categories.filter(c => own.has(c)).length, sameIndustry: other.industry === t.industry ? 1 : 0 }))
    .filter(entry => entry.other.slug !== t.slug);
  const sharing = scored
    .filter(entry => entry.shared > 0)
    .sort((a, b) => b.shared - a.shared || b.sameIndustry - a.sameIndustry || a.index - b.index)
    .slice(0, limit)
    .map(entry => entry.other);
  if (sharing.length >= min) return sharing;
  const fill = scored.map(entry => entry.other).filter(other => !sharing.includes(other));
  return [...sharing, ...fill.slice(0, min - sharing.length)];
}

/** Top-of-page capture shown on gallery cards (exists for every template; dimensions vary, shown 16:9 cropped from the top). */
export function galleryCapturePath(slug: string): string {
  return `/gallery/${slug}.webp`;
}

/** Social card image: the template's preview image, or its gallery capture when the preview is an SVG (unsupported by social cards). */
export function detailSocialImagePath(t: Pick<TemplateItem, "slug" | "previewImage">): string {
  return t.previewImage.toLowerCase().endsWith(".svg") ? galleryCapturePath(t.slug) : t.previewImage;
}

export function promptPath(slug: string): string {
  return `/copy/${slug}-prompt.md`;
}

export function webflowPromptPath(slug: string): string {
  return `/copy/${slug}-webflow-prompt.md`;
}

export function webflowManifestPath(slug: string): string {
  return `/copy/${slug}-webflow.json`;
}

export function wordpressPromptPath(slug: string, format?: "block-theme" | "elementor"): string {
  return format === "elementor"
    ? `/api/wordpress/${slug}/prompt?format=elementor`
    : `/api/wordpress/${slug}/prompt`;
}

export function wordpressThemeZipPath(slug: string): string {
  return `/api/wordpress/${slug}/theme`;
}

export function elementorTemplatePath(slug: string, download = false): string {
  return download
    ? `/api/wordpress/${slug}/elementor?download=1`
    : `/api/wordpress/${slug}/elementor`;
}

export function shopifyPromptPath(slug: string): string {
  return `/api/shopify/${slug}/prompt`;
}

export function shopifyBundlePath(slug: string): string {
  return `/api/shopify/${slug}/bundle`;
}

export function downloadPath(slug: string): string {
  return `/api/downloads/${slug}`;
}

/** "2026-10-21" → "October 21, 2026", independent of the server's timezone. */
export function formatCreatedDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" });
}
