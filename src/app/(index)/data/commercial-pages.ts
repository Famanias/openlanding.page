import { MCP_TOOLS } from "../../../lib/mcp/mcp-metadata";
import { SITE_NAME, SITE_URL } from "../../../lib/site";
import type { FaqEntry } from "./faq";
import { getTemplateCategories, TEMPLATES } from "./templates";

export const COMMERCIAL_TITLE_MAX = 65;
export const COMMERCIAL_DESCRIPTION_MAX = 160;

const LAST_CHECKED = "Checked December 2026";
const PUBLISHED_AT = "2026-12-03";
const UPDATED_AT = "2026-12-03";
const AUTHOR_NAME = "Famanias";

const TEMPLATE_COUNT = TEMPLATES.length;
const DOWNLOAD_COUNT = TEMPLATES.filter((t) => t.hasDownload).length;
const CATEGORY_COUNT = new Set(TEMPLATES.flatMap((t) => getTemplateCategories(t))).size;
const THREEJS_COUNT = TEMPLATES.filter((t) => getTemplateCategories(t).includes("threejs")).length;
const GSAP_COUNT = TEMPLATES.filter((t) => getTemplateCategories(t).includes("gsap")).length;
const SHADERS_COUNT = TEMPLATES.filter((t) => getTemplateCategories(t).includes("shaders")).length;
const MOTION_COUNT = TEMPLATES.filter((t) => getTemplateCategories(t).includes("motion")).length;
const NEXTJS_COUNT = TEMPLATES.filter((t) => t.stack.includes("Next.js")).length;
const STANDALONE_HTML_COUNT = TEMPLATE_COUNT - NEXTJS_COUNT;
const MCP_TOOL_COUNT = MCP_TOOLS.length;
const REGISTRY_TABLE_SOURCE = "Source: OpenLandingPage live template registry, verified December 2026.";

export interface PricingTier {
  name: string;
  price: string;
  license: string;
  included: string;
  bestFor: string;
}

export interface CompetitorPriceRow {
  product: string;
  freeTier: string;
  paidPricing: string;
  license: string;
  notes: string;
}

export interface PricingPageData {
  path: "/pricing";
  title: string;
  h1: string;
  kicker: string;
  description: string;
  directAnswer: string;
  lastChecked: string;
  publishedAt: string;
  updatedAt: string;
  authorName: string;
  tiers: readonly PricingTier[];
  competitorRows: readonly CompetitorPriceRow[];
  faq: readonly FaqEntry[];
}

export interface ComparisonRow {
  criteria: string;
  openLanding: string;
  competitor: string;
}

export interface ComparisonPageData {
  slug: string;
  competitorName: string;
  competitorDomain: string;
  title: string;
  h1: string;
  kicker: string;
  description: string;
  directAnswer: string;
  chooseSummary: string;
  ogImage: string;
  lastChecked: string;
  publishedAt: string;
  updatedAt: string;
  authorName: string;
  rows: readonly ComparisonRow[];
  whenCompetitorWins: readonly string[];
  whenOpenLandingWins: readonly string[];
  alternativeHeading: string;
  alternativeBody: string;
  faq: readonly FaqEntry[];
}

export interface GuideTable {
  caption: string;
  source: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
}

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  codeLabel?: string;
  code?: string;
  links?: readonly { label: string; href: string }[];
  table?: GuideTable;
}

export interface GuidePageData {
  slug: string;
  title: string;
  h1: string;
  kicker: string;
  description: string;
  directAnswer: string;
  ogImage: string;
  lastChecked: string;
  publishedAt: string;
  updatedAt: string;
  authorName: string;
  sections: readonly GuideSection[];
  relatedLinks: readonly { label: string; href: string }[];
  faq: readonly FaqEntry[];
}

export function buildPricingPageData(templateCount: number = TEMPLATE_COUNT): PricingPageData {
  return {
    path: "/pricing",
    title: `${SITE_NAME} Pricing: $0 MIT Templates & Commissions`,
    h1: `${SITE_NAME} pricing`,
    kicker: "PRICING · $0 MIT LICENSE",
    description: `All ${templateCount} ${SITE_NAME} templates, HTML downloads, AI prompts, MCP server, and Figma plugin are $0 under MIT. Optional paid private commissions.`,
    directAnswer: `Every template, standalone HTML download, AI rebuild prompt, MCP server call, agent skill, and HTML-to-Figma plugin on ${SITE_NAME} costs $0 under the MIT License across all ${templateCount} templates. There is no pro tier, no paywall, no credit limit, and free Google or GitHub sign-in only for file downloads; paid private commissions are optional if you want an exclusive design kept out of the public gallery.`,
    lastChecked: LAST_CHECKED,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    authorName: AUTHOR_NAME,
    tiers: [
      {
        name: "Gallery Templates & Source",
        price: "$0",
        license: "MIT License (personal & commercial use)",
        included: `All ${templateCount} complete header-to-footer templates, Next.js 16 / React 19 / Tailwind v4 source, live demos, standalone HTML downloads, and on-demand WordPress Block Theme (.zip) / Elementor (.json) exports (free Google/GitHub sign-in for file downloads)`,
        bestFor: "Developers, startups, and agencies customizing open-source designs",
      },
      {
        name: "AI Agent & Design Tools",
        price: "$0",
        license: "MIT License / open stateless access",
        included:
          `/copy/<slug>-prompt.md rebuild prompts, /llms.txt, stateless /api/mcp (${MCP_TOOL_COUNT} tools, no API key), create-landing-template skill, and the local HTML-to-Figma plugin`,
        bestFor: "Teams adapting templates with Claude Code, Cursor, Codex, Antigravity, Webflow, WordPress, Shopify, or Figma",
      },
      {
        name: "Community Template Request",
        price: "$0",
        license: "MIT License (published to public gallery)",
        included:
          "Custom landing page designed for your brief and released publicly as an official gallery template",
        bestFor: "Builders happy to share the finished template under MIT",
      },
      {
        name: "Paid private commission",
        price: "$50 USD–$100 USD (2 days max)",
        license: "Exclusive ownership (stays out of public gallery)",
        included:
          "Bespoke landing page designed, engineered, and deployed live for your brand ($50 USD focused page or $100 USD signature interactive page; see /hire-me)",
        bestFor: "Founders and teams needing private code ownership and a 2-day turnaround",
      },
    ],
    competitorRows: [
      {
        product: SITE_NAME,
        freeTier: `$0 for all ${templateCount} complete templates`,
        paidPricing: "$0 (no pro pass; optional $50 USD–$100 USD private commission)",
        license: "MIT License",
        notes: `Includes AI rebuild prompts, ${MCP_TOOL_COUNT}-tool MCP server, Webflow/WordPress/Elementor/Shopify exports, and HTML-to-Figma plugin.`,
      },
      {
        product: "Magic UI Pro",
        freeTier: "$0 MIT core animated components",
        paidPricing: "$199 lifetime pass ($49 single template)",
        license: "MIT core / commercial Pro",
        notes: "Polished React + Tailwind + Framer Motion component library and startup Pro templates.",
      },
      {
        product: "Aceternity UI",
        freeTier: "$0 core animated components",
        paidPricing: "$169/year or $199 lifetime ($1,590 team)",
        license: "Commercial Pro license",
        notes: "High-impact animated UI sections and Next.js Pro template packs.",
      },
      {
        product: "Tailark",
        freeTier: "$0 free marketing sample blocks",
        paidPricing: "$249 Essentials, $299 Complete, $499 Team",
        license: "Commercial license",
        notes: "Modular shadcn/ui marketing blocks (heroes, pricing tables, feature grids) for assembling pages.",
      },
      {
        product: "Tailwind Plus (Tailwind UI)",
        freeTier: "$0 preview snippets",
        paidPricing: "$299 personal / $979 team (historical; new purchases closed)",
        license: "Commercial license",
        notes: "Official Tailwind Labs UI blocks, application UI, and multi-page templates (closed to new sign-ups after joining Shopify; existing customers keep lifetime access).",
      },
      {
        product: "Shadcnblocks",
        freeTier: "$0 starter blocks",
        paidPricing: "$149–$379+ all-access bundles",
        license: "Commercial license",
        notes: "Large catalog of modular shadcn/ui sections and page blocks for Next.js and Astro.",
      },
      {
        product: "Cruip",
        freeTier: "$0 open-source starters (Open React, Simple Light)",
        paidPricing: "$49–$149+ individual Pro templates / bundles",
        license: "MIT starters / proprietary Pro",
        notes: "Classic conversion-oriented multi-page B2B SaaS kits across Next.js, React, Vue, and HTML.",
      },
    ],
    faq: [
      {
        question: `How much does ${SITE_NAME} cost?`,
        answer: `Every gallery template, standalone HTML file, AI rebuild prompt, MCP server tool, WordPress/Elementor export, agent skill, and Figma plugin costs $0 under the MIT License (free Google or GitHub sign-in is required for file downloads). Only optional private custom commissions are paid.`,
      },
      {
        question: "Can I use OpenLandingPage templates in commercial or client projects for $0?",
        answer:
          "Yes. Every OpenLandingPage template and standalone HTML export uses the MIT License, which permits unlimited personal, commercial, SaaS, and client work with no royalties or per-seat fees.",
      },
      {
        question: "Does the /api/mcp server require an API key, subscription, or login?",
        answer:
          `No. https://www.openlanding.page/api/mcp is a stateless, read-only Streamable HTTP MCP server with ${MCP_TOOL_COUNT} tools and zero API keys, OAuth flows, or credit limits.`,
      },
      {
        question: "How does a Paid private commission work?",
        answer:
          "Email famianas.dev@gmail.com, submit the request form at the bottom of any page, or review tiers at /hire-me. Flat pricing is $50 USD for a focused landing page (1–2 days max) or $100 USD for a signature interactive page (2 days max), from design to live deployment with full private code ownership.",
      },
    ],
  };
}

export function buildPricingMarkdown(templateCount: number = TEMPLATE_COUNT): string {
  const data = buildPricingPageData(templateCount);
  const tierTable = [
    "| Option | Price | License & Ownership | Included | Best For |",
    "|---|---|---|---|---|",
    ...data.tiers.map(
      (t) => `| **${t.name}** | ${t.price} | ${t.license} | ${t.included} | ${t.bestFor} |`,
    ),
  ];
  const compTable = [
    "| Product | Free Tier | Paid Pricing | License | Notes |",
    "|---|---|---|---|---|",
    ...data.competitorRows.map(
      (r) => `| **${r.product}** | ${r.freeTier} | ${r.paidPricing} | ${r.license} | ${r.notes} |`,
    ),
  ];
  const faqLines = data.faq.flatMap((entry) => [`### ${entry.question}`, "", entry.answer, ""]);

  return [
    `# Pricing — ${SITE_NAME}`,
    "",
    `> ${data.directAnswer}`,
    "",
    `- Canonical HTML page: ${SITE_URL}/pricing`,
    `- Status: ${data.lastChecked} (updated ${data.updatedAt})`,
    `- Template count: ${templateCount} free MIT templates`,
    "",
    "## Plans & licensing",
    "",
    ...tierTable,
    "",
    `## Price comparison vs paid Tailwind & Next.js kits (${data.lastChecked})`,
    "",
    ...compTable,
    "",
    "## Frequently asked questions",
    "",
    ...faqLines,
    "## Related comparisons",
    "",
    ...COMPARISON_PAGES.map((p) => `- [${p.h1}](${SITE_URL}/vs/${p.slug})`),
    "",
  ].join("\n");
}

export const COMPARISON_PAGES: readonly ComparisonPageData[] = [
  {
    slug: "cruip",
    competitorName: "Cruip",
    competitorDomain: "cruip.com",
    title: `${SITE_NAME} vs Cruip: Free MIT vs SaaS Kits`,
    h1: `${SITE_NAME} vs Cruip`,
    kicker: "COMPARISON · NEXT.JS & TAILWIND TEMPLATES",
    description: `Compare ${SITE_NAME} ($0 MIT, ${TEMPLATE_COUNT} templates, AI prompts & MCP) vs Cruip (classic multi-page SaaS kits for Next.js, React, Vue & HTML).`,
    directAnswer: `Choose ${SITE_NAME} if you want $0 MIT-licensed, art-directed landing pages with AI rebuild prompts, an MCP server, and Three.js/GSAP motion you can adapt with Claude Code or Cursor. Choose Cruip if you want classic, conversion-tested multi-page B2B SaaS kits (pricing, blog, changelog, auth) ready out of the box across Next.js, React, Vue, and HTML.`,
    chooseSummary: `Pick ${SITE_NAME} for $0 MIT single-page landing templates with AI rebuild prompts, MCP tooling, and bespoke motion; pick Cruip when you want paid multi-page SaaS kits with pre-built auth, blog, and pricing routes or Vue support.`,
    ogImage: "/gallery/forum.webp",
    lastChecked: LAST_CHECKED,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    authorName: AUTHOR_NAME,
    rows: [
      {
        criteria: "Price & license",
        openLanding: `$0 for all ${TEMPLATE_COUNT} templates (MIT License; personal & commercial use, no paywall)`,
        competitor: "Free open-source starters (Open React, Simple Light); paid Pro templates typically $49–$149+ under proprietary license",
      },
      {
        criteria: "Catalog scope",
        openLanding: `${TEMPLATE_COUNT} complete header-to-footer landing pages across ${CATEGORY_COUNT} categories (3D, SaaS, Editorial, Portfolio, Commerce, Brutalist, AI)`,
        competitor: "Focused library of SaaS, startup, waitlist, and dashboard multi-page templates",
      },
      {
        criteria: "Multi-page sub-routes",
        openLanding: "Primarily complete single-page landing sites (header to footer) designed to be adapted by your team or AI agent",
        competitor: "Pro kits include inner pages (about, pricing, blog, sign-in, sign-up, docs/changelog)",
      },
      {
        criteria: "Tech stack",
        openLanding: `Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion, GSAP, Lenis, Three.js, plus ${DOWNLOAD_COUNT} standalone HTML downloads`,
        competitor: "Tailwind CSS across HTML, React, Next.js, and Vue",
      },
      {
        criteria: "AI coding agent workflow",
        openLanding: `Built-in /copy/<slug>-prompt.md briefs, /llms.txt, ${MCP_TOOL_COUNT}-tool Streamable HTTP MCP (/api/mcp), and create-landing-template skill`,
        competitor: "Standard source downloads adapted manually or by pointing an agent at local files",
      },
      {
        criteria: "Design & motion craft",
        openLanding: `Editorial typography, ${THREEJS_COUNT} Three.js templates, ${GSAP_COUNT} GSAP templates, and ${SHADERS_COUNT} shader templates`,
        competitor: "Clean, conventional B2B SaaS marketing layouts built for rapid startup launches",
      },
      {
        criteria: "Platform & design exports",
        openLanding: "Local-first MIT HTML-to-Figma plugin (/figma-plugin), Webflow MCP manifests, and on-demand WordPress Block Theme / Elementor exports",
        competitor: "Code packages with Figma files on select Pro bundles",
      },
    ],
    whenCompetitorWins: [
      "You need a multi-page B2B SaaS site today with pre-built /pricing, /blog, /changelog, /signin, and /signup pages without prompting an agent to add inner routes.",
      "Your frontend stack is Vue rather than React/Next.js or standalone HTML.",
      "You prefer conservative, familiar SaaS conversion layouts over custom 3D WebGL or editorial art direction.",
    ],
    whenOpenLandingWins: [
      `You want zero paywalls ($0 MIT) for all ${TEMPLATE_COUNT} full-page designs, source code, and standalone HTML downloads.`,
      "You work in Claude Code, Cursor, Codex, or Antigravity and want structured /copy/<slug>-prompt.md briefs or the live /api/mcp server.",
      "You want distinctive motion, Three.js 3D scenes, or direct exports to Figma, Webflow, WordPress Block Themes, or Elementor.",
    ],
    alternativeHeading: "Looking for a free MIT alternative to Cruip?",
    alternativeBody: `${SITE_NAME} gives you ${TEMPLATE_COUNT} complete MIT-licensed landing pages at $0—covering SaaS, AI, developer tools, editorial, and 3D brands—without locking full pages behind a Pro license. If you only need a single high-craft landing page (or are happy letting Claude Code / Cursor generate inner pages from the same design system), ${SITE_NAME} replaces paid starter kits immediately.`,
    faq: [
      {
        question: "Is OpenLandingPage a free alternative to Cruip?",
        answer: `Yes for full landing pages in Next.js 16, Tailwind v4, standalone HTML, Webflow, or WordPress. All ${TEMPLATE_COUNT} OpenLandingPage templates are $0 under MIT, whereas Cruip reserves most of its catalog for paid Pro templates ($49–$149+).`,
      },
      {
        question: "Does OpenLandingPage support Vue like Cruip?",
        answer:
          "No. OpenLandingPage source templates target Next.js 16 / React 19 / Tailwind CSS v4 plus standalone HTML, Webflow, WordPress, and Elementor. If you need native Vue components out of the box, Cruip is the better fit.",
      },
      {
        question: "Which has better AI coding agent support?",
        answer:
          `OpenLandingPage ships a plain-Markdown rebuild prompt for every template (/copy/<slug>-prompt.md), an /llms.txt index, and a public ${MCP_TOOL_COUNT}-tool MCP server at /api/mcp so agents can inspect and adapt templates directly.`,
      },
    ],
  },
  {
    slug: "magic-ui",
    competitorName: "Magic UI",
    competitorDomain: "magicui.design",
    title: `${SITE_NAME} vs Magic UI: Free MIT vs Pro Kits`,
    h1: `${SITE_NAME} vs Magic UI`,
    kicker: "COMPARISON · ANIMATED REACT & NEXT.JS TEMPLATES",
    description: `Compare ${SITE_NAME} ($0 MIT full landing pages + AI prompts + MCP) vs Magic UI (animated React components + $199 Magic UI Pro templates).`,
    directAnswer: `Choose ${SITE_NAME} if you want ${TEMPLATE_COUNT} complete, cohesive header-to-footer landing pages ($0 MIT) with bespoke art direction, Three.js/GSAP scenes, and AI rebuild prompts. Choose Magic UI if you want a reusable library of plug-and-play animated React/shadcn micro-components (marquees, sparkles, beams, bento grids) or Magic UI Pro's ready-made startup templates ($199 lifetime).`,
    chooseSummary: `Pick ${SITE_NAME} when you want a complete $0 MIT landing page with unified art direction, 3D/GSAP choreography, and AI prompts; pick Magic UI when you want individual animated shadcn/ui primitives or Magic UI Pro startup kits.`,
    ogImage: "/gallery/orrery.webp",
    lastChecked: LAST_CHECKED,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    authorName: AUTHOR_NAME,
    rows: [
      {
        criteria: "Price & license",
        openLanding: `$0 for all ${TEMPLATE_COUNT} complete templates (MIT License)`,
        competitor: "$0 MIT core components; Magic UI Pro is $199 lifetime pass or $49 per single template",
      },
      {
        criteria: "Primary unit",
        openLanding: "Complete header-to-footer fictional brand landing pages with unified palette, typography, and signature interaction",
        competitor: "150+ individual animated React/Tailwind/Framer Motion components plus Pro landing page templates",
      },
      {
        criteria: "Tech stack",
        openLanding: `Next.js 16, React 19, Tailwind v4, Motion, GSAP, Lenis, Three.js, and ${DOWNLOAD_COUNT} standalone HTML exports`,
        competitor: "React, Next.js, TypeScript, Tailwind CSS, Framer Motion / Motion, shadcn CLI",
      },
      {
        criteria: "Animation & 3D depth",
        openLanding: `${THREEJS_COUNT} Three.js 3D templates, ${GSAP_COUNT} GSAP timelines, and ${SHADERS_COUNT} shader scenes with reduced-motion fallbacks`,
        competitor: "Sleek 2D SaaS UI micro-animations (border beams, dock, globes, animated lists, marquees)",
      },
      {
        criteria: "AI agent & MCP tooling",
        openLanding: `Public ${MCP_TOOL_COUNT}-tool MCP server (/api/mcp), /copy/<slug>-prompt.md briefs, /llms.txt, and create-landing-template skill`,
        competitor: "shadcn CLI registry installs plus standard React component docs",
      },
      {
        criteria: "Non-React exports",
        openLanding: "Standalone HTML downloads, local MIT HTML-to-Figma plugin, Webflow MCP, WordPress Block Theme .zip, and Elementor JSON",
        competitor: "React / Tailwind focused",
      },
    ],
    whenCompetitorWins: [
      "You already have a Next.js + shadcn/ui site and just want drop-in animated primitives (marquees, border beams, animated lists, bento cards) via the shadcn CLI.",
      "You want Magic UI's clean, dark-SaaS developer aesthetic shared consistently across dozens of small UI widgets.",
      "You want Pro startup templates already structured around shadcn/ui conventions and don't mind the $199 lifetime pass.",
    ],
    whenOpenLandingWins: [
      `You want a full landing page with original art direction and layout hierarchy for $0 under MIT rather than assembling pieces yourself or paying $199.`,
      "You want Three.js WebGPU, custom GLSL/TSL shaders, or choreographed GSAP ScrollTrigger pages.",
      "You build with AI agents via MCP or need standalone HTML, Figma, Webflow, or WordPress/Elementor exports.",
    ],
    alternativeHeading: "Looking for a free MIT alternative to Magic UI Pro?",
    alternativeBody: `Magic UI's open-source components are great building blocks, while its full-page Pro templates sit behind a $199 pass. ${SITE_NAME} pairs naturally alongside Magic UI's free components—or replaces Magic UI Pro completely when you want ${TEMPLATE_COUNT} complete MIT landing pages, rebuild prompts, and MCP tooling at $0.`,
    faq: [
      {
        question: "Is OpenLandingPage a free alternative to Magic UI Pro templates?",
        answer: `Yes for full landing pages. All ${TEMPLATE_COUNT} OpenLandingPage templates are $0 under the MIT License, whereas Magic UI Pro templates cost $49 individually or $199 for a lifetime pass.`,
      },
      {
        question: "Can I use Magic UI components inside an OpenLandingPage template?",
        answer:
          "Yes. Both projects use React, TypeScript, Tailwind CSS, and Motion, so you can drop free MIT Magic UI primitives directly into an OpenLandingPage template.",
      },
      {
        question: "How is OpenLandingPage different from a component library?",
        answer:
          "Instead of isolated cards or buttons, every OpenLandingPage entry is a finished header-to-footer page with a unified typography scale, color system, signature interaction, standalone HTML export, and AI rebuild prompt.",
      },
    ],
  },
  {
    slug: "tailark",
    competitorName: "Tailark",
    competitorDomain: "tailark.com",
    title: `${SITE_NAME} vs Tailark: Full Pages vs Blocks`,
    h1: `${SITE_NAME} vs Tailark`,
    kicker: "COMPARISON · SHADCN BLOCKS VS FULL TEMPLATES",
    description: `Compare ${SITE_NAME} ($0 MIT, ${TEMPLATE_COUNT} full landing pages + AI MCP) vs Tailark ($0 free blocks, $249–$499 Pro shadcn/ui marketing blocks).`,
    directAnswer: `Choose ${SITE_NAME} if you want ${TEMPLATE_COUNT} complete, art-directed landing pages at $0 MIT with standalone HTML, AI rebuild prompts, and MCP/Figma/WordPress workflows. Choose Tailark if you want modular shadcn/ui marketing blocks (heroes, logos, pricing, testimonials, footers) you can mix and match in minutes across multiple client projects ($249–$499 Pro).`,
    chooseSummary: `Pick ${SITE_NAME} for complete $0 MIT landing pages with distinctive visual identities and multi-platform exports; pick Tailark when your workflow centers on assembling standardized shadcn/ui marketing blocks across client SaaS sites.`,
    ogImage: "/gallery/weft.webp",
    lastChecked: LAST_CHECKED,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    authorName: AUTHOR_NAME,
    rows: [
      {
        criteria: "Price & license",
        openLanding: `$0 for all ${TEMPLATE_COUNT} complete templates (MIT License)`,
        competitor: "$0 free sample blocks; $249 Essentials, $299 Complete, $499 Team",
      },
      {
        criteria: "Architecture model",
        openLanding: "Complete, self-contained landing pages from header to footer with bespoke visual identity per template",
        competitor: "Composable shadcn/ui marketing section blocks (hero, features, integrations, pricing, FAQs, footers)",
      },
      {
        criteria: "Visual range",
        openLanding: `${CATEGORY_COUNT} distinct directions including 3D, Brutalist, Editorial, SaaS, Commerce, and Portfolio`,
        competitor: "Cohesive, clean Linear/Vercel-inspired SaaS aesthetic built on shadcn/ui tokens",
      },
      {
        criteria: "3D & advanced motion",
        openLanding: `${THREEJS_COUNT} Three.js templates, ${GSAP_COUNT} GSAP timelines, and ${SHADERS_COUNT} shader scenes`,
        competitor: "Lightweight CSS/Motion transitions tailored for fast SaaS marketing pages",
      },
      {
        criteria: "AI agent workflow",
        openLanding: `Per-template /copy/<slug>-prompt.md briefs, /llms.txt, ${MCP_TOOL_COUNT}-tool /api/mcp server, and create-landing-template skill`,
        competitor: "Copy-paste or shadcn CLI block installation",
      },
      {
        criteria: "Design & CMS exports",
        openLanding: "Standalone HTML downloads, local MIT HTML-to-Figma plugin, Webflow MCP, WordPress Block Theme .zip, Elementor JSON",
        competitor: "React / Next.js / shadcn/ui code blocks",
      },
    ],
    whenCompetitorWins: [
      "Your agency builds many similar B2B SaaS marketing sites on shadcn/ui and wants a uniform kit of mix-and-match hero, pricing, and feature sections.",
      "You want strict shadcn/ui CSS variables and theme tokens so marketing sections automatically match your app dashboard.",
      "You prefer assembling pages section-by-section from a single consistent visual system rather than picking a bespoke page concept.",
    ],
    whenOpenLandingWins: [
      `You want $0 MIT licensing with zero $249–$499 paywalls across all ${TEMPLATE_COUNT} designs.`,
      "You want memorable, non-generic art direction (editorial typography, 3D WebGL, GSAP choreography) that doesn't look like every other shadcn SaaS template.",
      "You want AI rebuild prompts, an open MCP server, standalone HTML downloads, or Figma/Webflow/WordPress exports.",
    ],
    alternativeHeading: "Looking for a free MIT alternative to Tailark?",
    alternativeBody: `Tailark's paid tiers ($249–$499) shine when you need dozens of interchangeable shadcn/ui SaaS blocks. If you want a complete, distinctive landing page without paying for a block bundle, ${SITE_NAME} offers ${TEMPLATE_COUNT} full MIT-licensed templates plus AI rebuild prompts and MCP integration for $0.`,
    faq: [
      {
        question: "Is OpenLandingPage a free alternative to Tailark?",
        answer: `Yes if you want complete, MIT-licensed landing pages at $0 instead of paying $249–$499 for Tailark's full shadcn/ui block tiers.`,
      },
      {
        question: "Does OpenLandingPage use shadcn/ui like Tailark?",
        answer:
          "OpenLandingPage templates use Next.js 16, React 19, TypeScript, and Tailwind CSS v4 with bespoke per-template styling rather than locking every page to shadcn/ui primitives. You can still install shadcn/ui components alongside any template.",
      },
      {
        question: "When should I buy Tailark instead?",
        answer:
          "Pick Tailark when your workflow depends on quickly swapping standardized shadcn/ui pricing, feature, and bento blocks that match an existing shadcn dashboard theme.",
      },
    ],
  },
  {
    slug: "shadcnblocks",
    competitorName: "Shadcnblocks",
    competitorDomain: "shadcnblocks.com",
    title: `${SITE_NAME} vs Shadcnblocks: Full Pages vs UI`,
    h1: `${SITE_NAME} vs Shadcnblocks`,
    kicker: "COMPARISON · BLOCK LIBRARIES VS FULL TEMPLATES",
    description: `Compare ${SITE_NAME} ($0 MIT, ${TEMPLATE_COUNT} full pages + AI MCP) vs Shadcnblocks ($0 starter blocks, $149–$379+ shadcn/ui block bundles).`,
    directAnswer: `Choose ${SITE_NAME} if you want ${TEMPLATE_COUNT} complete, art-directed landing pages at $0 MIT with standalone HTML, AI rebuild prompts, MCP tools, and Figma/Webflow/WordPress workflows. Choose Shadcnblocks if you want a massive catalog of modular shadcn/ui sections (hundreds of block variants for Next.js and Astro) behind a $149–$379+ commercial bundle.`,
    chooseSummary: `Pick ${SITE_NAME} if you want finished $0 MIT landing pages with bespoke typography, 3D/GSAP motion, and AI rebuild prompts; pick Shadcnblocks if you need hundreds of composable shadcn/ui section variants for Next.js or Astro.`,
    ogImage: "/gallery/flyleaf.webp",
    lastChecked: LAST_CHECKED,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    authorName: AUTHOR_NAME,
    rows: [
      {
        criteria: "Price & license",
        openLanding: `$0 for all ${TEMPLATE_COUNT} complete templates (MIT License)`,
        competitor: "$0 free starter blocks; $149–$379+ paid all-access bundles (commercial license)",
      },
      {
        criteria: "Catalog structure",
        openLanding: `${TEMPLATE_COUNT} finished header-to-footer landing pages with bespoke branding, copy structure, and motion`,
        competitor: "Hundreds of individual shadcn/ui marketing, e-commerce, and dashboard blocks plus templates",
      },
      {
        criteria: "Frameworks & exports",
        openLanding: `Next.js 16, React 19, Tailwind v4, ${DOWNLOAD_COUNT} standalone HTML files, Figma plugin, Webflow MCP, WordPress/Elementor exports`,
        competitor: "Next.js, React, Astro, Tailwind CSS, shadcn/ui CLI registry",
      },
      {
        criteria: "3D, shaders & motion",
        openLanding: `${THREEJS_COUNT} Three.js templates, ${GSAP_COUNT} GSAP templates, and ${SHADERS_COUNT} shader scenes`,
        competitor: "Standard UI transitions focused on clean shadcn/ui layouts",
      },
      {
        criteria: "AI coding agent workflow",
        openLanding: `Per-template /copy/<slug>-prompt.md specs, /llms.txt, ${MCP_TOOL_COUNT}-tool /api/mcp server, and create-landing-template skill`,
        competitor: "shadcn CLI registry installs and standard React block code",
      },
      {
        criteria: "Design uniqueness",
        openLanding: "Every template has its own typography, color system, and signature interaction",
        competitor: "Consistent shadcn/ui design language so blocks combine seamlessly",
      },
    ],
    whenCompetitorWins: [
      "You want hundreds of ready-made shadcn/ui section variants (pricing, hero, comparison, blog, footer) installable via the shadcn CLI for Next.js or Astro.",
      "You prioritize fast assembly of consistent shadcn-styled pages across many client projects over bespoke 3D/editorial craft.",
      "You need Astro support alongside Next.js out of the box.",
    ],
    whenOpenLandingWins: [
      `You want $0 MIT full-page source code without a $149–$379+ bundle license.`,
      "You want distinctive visual storytelling, 3D WebGL, GSAP scroll choreography, or editorial layouts.",
      "You want AI rebuild prompts, an open MCP server, standalone HTML downloads, or Figma/Webflow/WordPress exports.",
    ],
    alternativeHeading: "Looking for a free MIT alternative to Shadcnblocks?",
    alternativeBody: `If you don't need hundreds of modular shadcn/ui sections and would rather start from a complete, distinctive landing page with zero license cost, ${SITE_NAME} gives you ${TEMPLATE_COUNT} MIT-licensed pages, AI rebuild prompts, and a public MCP server at $0.`,
    faq: [
      {
        question: "Is OpenLandingPage a free alternative to Shadcnblocks?",
        answer: `Yes for full landing pages. OpenLandingPage provides ${TEMPLATE_COUNT} complete MIT templates for $0, while Shadcnblocks charges $149–$379+ for its full commercial block bundles.`,
      },
      {
        question: "Which is better for Astro projects?",
        answer:
          "Shadcnblocks explicitly targets Astro alongside Next.js. OpenLandingPage ships Next.js 16 / React 19 source plus standalone HTML exports and Markdown rebuild prompts you can ask an AI agent to port to Astro.",
      },
      {
        question: "Why choose full landing pages over UI blocks?",
        answer:
          "Full pages solve visual rhythm, typography contrast, color hierarchy, and section-to-section motion handoffs upfront, whereas mixing blocks still requires art direction to feel cohesive.",
      },
    ],
  },
];

export const GUIDE_PAGES: readonly GuidePageData[] = [
  {
    slug: "claude-code-landing-page-prompts",
    title: "Claude Code & Cursor Landing Page Prompts (Free MIT)",
    h1: "How to build landing pages with Claude Code, Cursor & Codex",
    kicker: "GUIDE · AI CODING AGENT WORKFLOW",
    description: `Use ${SITE_NAME}'s /copy/<slug>-prompt.md briefs, ${MCP_TOOL_COUNT}-tool MCP server, and sparse-cloned agent skill to ship landing pages in Claude Code or Cursor.`,
    directAnswer: `The fastest way to avoid generic AI-slop landing pages in Claude Code, Cursor, Codex, or Antigravity is to feed your agent a complete design brief instead of a one-line prompt. ${SITE_NAME} gives you three $0 MIT workflows: copy any template's /copy/<slug>-prompt.md, connect our stateless ${MCP_TOOL_COUNT}-tool MCP server (/api/mcp), or install the create-landing-template agent skill via sparse checkout.`,
    ogImage: "/gallery/meridian.webp",
    lastChecked: LAST_CHECKED,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    authorName: AUTHOR_NAME,
    sections: [
      {
        id: "option-1-prompt",
        heading: "1. Copy a structured Markdown rebuild prompt (/copy/<slug>-prompt.md)",
        paragraphs: [
          `Every one of our ${TEMPLATE_COUNT} templates ships with a plain-Markdown brief at /copy/<slug>-prompt.md covering brand story, exact hex palette, font pairings, section order, signature interactions, and reduced-motion fallbacks.`,
          "Pick a template whose composition matches your product, click Copy prompt on its detail page, and ask Claude Code or Cursor to adapt the copy, brand name, and accent color to your repo.",
        ],
        links: [
          { label: "Browse all templates & prompts", href: "/landing-page-templates" },
          { label: "Inspect llms.txt index", href: "/llms.txt" },
        ],
      },
      {
        id: "option-2-mcp",
        heading: `2. Connect the ${MCP_TOOL_COUNT}-tool OpenLanding MCP server (/api/mcp)`,
        paragraphs: [
          "Instead of manually copying prompts, connect our stateless Streamable HTTP MCP server so your agent can search templates, fetch rebuild prompts, and pull Webflow, WordPress Block Theme, Elementor, or Shopify OS 2.0 manifests on demand—with zero API keys.",
        ],
        codeLabel: "Claude Code quickstart",
        code: `claude mcp add --transport http openlanding ${SITE_URL}/api/mcp`,
        links: [
          { label: "Full MCP setup (all 5 clients)", href: "/mcp" },
          { label: "Read MCP docs as Markdown (.md)", href: "/mcp.md" },
        ],
      },
      {
        id: "option-3-skill",
        heading: "3. Install the create-landing-template skill with fast sparse checkout",
        paragraphs: [
          "Want your agent to invent an original landing page from scratch with a mandatory local brand-board approval gate before writing code? Sparse-clone just skills/create-landing-template (~3.7s, skipping the ~2.88 GiB gallery media pack) into .claude/skills/ or .agents/skills/.",
        ],
        codeLabel: "Sparse checkout install",
        code: `git clone --depth 1 --filter=blob:none --sparse https://github.com/Famanias/openlanding.page.git openlanding-skill
cd openlanding-skill
git sparse-checkout set skills/create-landing-template
cp -R skills/create-landing-template /path/to/your-project/.claude/skills/create-landing-template`,
        links: [
          { label: "Agent skill documentation", href: "/skill" },
          { label: "Read skill docs as Markdown (.md)", href: "/skill.md" },
        ],
      },
      {
        id: "catalog-metrics",
        heading: "4. Live OpenLandingPage catalog & AI workflow metrics",
        paragraphs: [
          "Every figure below is computed directly from the live OpenLandingPage template registry and MCP server manifest at build time.",
        ],
        table: {
          caption: "OpenLandingPage live catalog & AI agent metrics",
          source: REGISTRY_TABLE_SOURCE,
          columns: ["Metric", "Live count / value", "Agent & export coverage"],
          rows: [
            ["Complete templates", `${TEMPLATE_COUNT}`, `Header-to-footer pages across ${CATEGORY_COUNT} categories`],
            ["Standalone HTML downloads", `${DOWNLOAD_COUNT}`, "Downloadable .html bundles plus local MIT HTML-to-Figma plugin"],
            ["Next.js vs standalone HTML source", `${NEXTJS_COUNT} Next.js / ${STANDALONE_HTML_COUNT} HTML`, "Next.js 16 / React 19 / Tailwind v4 source or zero-build HTML"],
            ["3D, GSAP, shader & Motion hubs", `${THREEJS_COUNT} Three.js · ${GSAP_COUNT} GSAP · ${SHADERS_COUNT} Shaders · ${MOTION_COUNT} Motion`, "Tagged and filterable via /landing-page-templates and MCP"],
            ["Stateless MCP server tools", `${MCP_TOOL_COUNT} tools`, "Streamable HTTP at /api/mcp (prompts, Webflow, WordPress, Elementor, Shopify)"],
            ["License & cost", "$0 (MIT License)", "No pro tier, no API key, no credit limits"],
          ],
        },
      },
    ],
    relatedLinks: [
      { label: "OpenLanding MCP Server", href: "/mcp" },
      { label: "create-landing-template Skill", href: "/skill" },
      { label: "Pricing ($0 MIT)", href: "/pricing" },
      { label: "OpenLandingPage vs Cruip", href: "/vs/cruip" },
    ],
    faq: [
      {
        question: "Which AI coding agents work with OpenLandingPage?",
        answer:
          "Claude, Claude Code, Cursor, Codex, Antigravity, Windsurf, and any agent that reads Markdown or speaks Streamable HTTP MCP (JSON-RPC 2.0).",
      },
      {
        question: "Why use a sparse checkout for the agent skill?",
        answer:
          "The full OpenLandingPage repository contains ~2.88 GiB of template preview videos and media assets. Git sparse checkout downloads only the 9 lightweight skill files in a few seconds.",
      },
    ],
  },
  {
    slug: "free-html-to-figma",
    title: "Free HTML to Figma Workflow (Open Source, MIT)",
    h1: "Free HTML to Figma workflow: import standalone pages locally",
    kicker: "GUIDE · OPEN-SOURCE FIGMA PLUGIN",
    description: `Convert ${DOWNLOAD_COUNT} standalone HTML templates or pasted HTML into editable Figma frames with Auto Layout and Local Styles—free, local-first, MIT.`,
    directAnswer: `You do not need a paid SaaS subscription to turn HTML landing pages into editable Figma designs. ${SITE_NAME} ships a free, local-first, MIT-licensed HTML to Figma plugin that converts any of our ${DOWNLOAD_COUNT} standalone HTML downloads (or your own HTML) into native Figma Auto Layout frames and Local Styles across 1920px, 1440px, and 390px viewports.`,
    ogImage: "/gallery/elevate.webp",
    lastChecked: LAST_CHECKED,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    authorName: AUTHOR_NAME,
    sections: [
      {
        id: "sparse-build",
        heading: "1. Sparse-clone and build the plugin bundle locally",
        paragraphs: [
          "Pull only figma-plugin/, package.json, and bun.lock so you skip the gallery's ~2.88 GiB template media pack, install esbuild, and compile dist/code.js and dist/ui.html locally.",
        ],
        codeLabel: "Sparse checkout & build",
        code: `git clone --depth 1 --filter=blob:none --sparse https://github.com/Famanias/openlanding.page.git
cd openlanding.page
git sparse-checkout set figma-plugin package.json bun.lock
bun install
node figma-plugin/build.mjs`,
        links: [
          { label: "HTML to Figma Plugin docs", href: "/figma-plugin" },
          { label: "Read plugin docs as Markdown (.md)", href: "/figma-plugin.md" },
        ],
      },
      {
        id: "load-manifest",
        heading: "2. Import figma-plugin/manifest.json in Figma Desktop",
        paragraphs: [
          "Open any design file in Figma Desktop, choose Plugins -> Development -> Import plugin from manifest..., and pick figma-plugin/manifest.json. Everything executes locally inside Figma Desktop with no account, server upload, or credit cap.",
        ],
      },
      {
        id: "batch-convert",
        heading: "3. Queue standalone .html downloads and pick viewports",
        paragraphs: [
          `Sign in free with Google or GitHub to click Download HTML on any of our ${DOWNLOAD_COUNT} templates (or paste raw HTML directly), select 1920px, 1440px, 390px, or custom widths (200–4096px), and click Convert. Flex and grid containers map to Figma Auto Layout frames, colors and text become Local Styles, and embedded WebP/SVG assets transcode to PNG locally.`,
        ],
        links: [
          { label: "Browse all templates", href: "/landing-page-templates" },
          { label: "Pricing ($0 MIT)", href: "/pricing" },
        ],
      },
    ],
    relatedLinks: [
      { label: "HTML to Figma Plugin", href: "/figma-plugin" },
      { label: "Pricing ($0 MIT)", href: "/pricing" },
      { label: "OpenLandingPage vs Magic UI", href: "/vs/magic-ui" },
    ],
    faq: [
      {
        question: "Is the OpenLandingPage HTML to Figma plugin really $0 with no frame limits?",
        answer:
          "Yes. The plugin is MIT-licensed and runs completely locally inside Figma Desktop—there are no conversion credits, watermarks, or monthly plans.",
      },
      {
        question: "Can I import my own HTML files, not just OpenLandingPage templates?",
        answer:
          "Yes. Drop any local .html/.htm files into the batch queue or switch to Paste HTML mode for raw markup.",
      },
    ],
  },
  {
    slug: "threejs-gsap-nextjs-landing-pages",
    title: "Free Three.js & GSAP Next.js Landing Page Templates",
    h1: "Free Three.js & GSAP landing page templates for Next.js 16",
    kicker: "GUIDE · 3D WEBGL, SHADERS & MOTION",
    description: `Explore ${THREEJS_COUNT} Three.js, ${GSAP_COUNT} GSAP, and ${SHADERS_COUNT} shader Next.js 16 landing page templates—free, MIT-licensed, with AI prompts.`,
    directAnswer: `${SITE_NAME} includes ${THREEJS_COUNT} Three.js templates, ${GSAP_COUNT} GSAP templates, and ${SHADERS_COUNT} custom shader templates built on Next.js 16, React 19, TypeScript, and Tailwind CSS v4—all $0 under the MIT License. Each template isolates its 3D scene and motion primitives, ships static SSR fallbacks for reduced-motion and no-JS visitors, and includes a plain-Markdown rebuild prompt.`,
    ogImage: "/gallery/kinetic.webp",
    lastChecked: LAST_CHECKED,
    publishedAt: PUBLISHED_AT,
    updatedAt: UPDATED_AT,
    authorName: AUTHOR_NAME,
    sections: [
      {
        id: "curated-hubs",
        heading: "1. Browse by 3D, shader, and GSAP motion hubs",
        paragraphs: [
          "Rather than hunting through single-component CodePens, start from a complete page where the WebGL stage, typography, scroll pacing, and footer already fit together.",
        ],
        bullets: [
          `Three.js hub (${THREEJS_COUNT} templates): interactive 3D hero stages, procedural models, WebGPU/WebGL shaders, and camera choreography.`,
          `GSAP hub (${GSAP_COUNT} templates): pinned ScrollTrigger sequences, split-text reveals, and scrub-linked editorial layouts.`,
          `Shaders hub (${SHADERS_COUNT} templates): custom GLSL/TSL surfaces with DPR capping and visibility-based pause loops.`,
        ],
        links: [
          { label: `Three.js templates (${THREEJS_COUNT})`, href: "/landing-page-templates/category/threejs" },
          { label: `GSAP templates (${GSAP_COUNT})`, href: "/landing-page-templates/category/gsap" },
          { label: `Shader templates (${SHADERS_COUNT})`, href: "/landing-page-templates/category/shaders" },
        ],
        table: {
          caption: "OpenLandingPage 3D, shader & motion catalog metrics",
          source: REGISTRY_TABLE_SOURCE,
          columns: ["Metric", "Live count / value", "Notes"],
          rows: [
            ["Total catalog templates", `${TEMPLATE_COUNT}`, `Complete header-to-footer pages across ${CATEGORY_COUNT} categories`],
            ["Three.js templates", `${THREEJS_COUNT}`, "Interactive WebGL / WebGPU 3D scenes with DPR caps and reduced-motion fallbacks"],
            ["GSAP templates", `${GSAP_COUNT}`, "ScrollTrigger & Observer timelines; GSAP is 100% free for commercial & SaaS sites"],
            ["Custom shader templates", `${SHADERS_COUNT}`, "GLSL / TSL procedural surfaces with offscreen pause loops"],
            ["Motion / Framer Motion templates", `${MOTION_COUNT}`, "React spring physics and declarative layout choreography"],
            ["Next.js vs standalone HTML source", `${NEXTJS_COUNT} Next.js / ${STANDALONE_HTML_COUNT} HTML`, `All ${DOWNLOAD_COUNT} templates also offer standalone HTML downloads`],
            ["License & MCP tooling", `$0 (MIT License) · ${MCP_TOOL_COUNT} MCP tools`, "Zero paywalls, zero API keys, and per-template Markdown rebuild prompts"],
          ],
        },
      },
      {
        id: "production-guardrails",
        heading: "2. Production performance & accessibility guardrails built in",
        paragraphs: [
          "Every motion-heavy template is engineered to keep Core Web Vitals healthy: capped device pixel ratios, offscreen canvas pausing, full geometry/texture disposal on unmount, prefers-reduced-motion still compositions, and server-rendered markup readable without JavaScript.",
        ],
      },
      {
        id: "adapt-with-ai",
        heading: "3. Adapt a 3D or GSAP template to your brand via MCP or prompt",
        paragraphs: [
          "Copy any template's /copy/<slug>-prompt.md brief—or pull it directly through /api/mcp—to swap the brand palette, typography, copy, and interactive subject while preserving the underlying Three.js or GSAP lifecycle architecture.",
        ],
        links: [
          { label: "Connect OpenLanding MCP", href: "/mcp" },
          { label: "Claude Code & Cursor guide", href: "/guides/claude-code-landing-page-prompts" },
        ],
      },
    ],
    relatedLinks: [
      { label: "Three.js category hub", href: "/landing-page-templates/category/threejs" },
      { label: "GSAP category hub", href: "/landing-page-templates/category/gsap" },
      { label: "Pricing ($0 MIT)", href: "/pricing" },
      { label: "OpenLandingPage vs Magic UI", href: "/vs/magic-ui" },
    ],
    faq: [
      {
        question: "Do the Three.js and GSAP templates work on mobile and reduced-motion devices?",
        answer:
          "Yes. Templates cap DPR, pause WebGL loops offscreen or in hidden tabs, and degrade cleanly under prefers-reduced-motion: reduce and when JavaScript is disabled.",
      },
      {
        question: "Are the Three.js and GSAP templates free for commercial client sites?",
        answer:
          "Yes. Every template in the catalog is licensed under the MIT License at $0 with no paywall or attribution lock-in beyond the standard MIT notice, and GSAP (including all former Club plugins) is 100% free for commercial websites, client projects, and SaaS applications under the GSAP Standard License (excluding competing visual no-code animation tools or website builders).",
      },
    ],
  },
];

export function findComparisonPage(slug: string): ComparisonPageData | undefined {
  return COMPARISON_PAGES.find((page) => page.slug === slug);
}

export function findGuidePage(slug: string): GuidePageData | undefined {
  return GUIDE_PAGES.find((page) => page.slug === slug);
}
