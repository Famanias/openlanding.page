import { aboutFacts } from "../app/(index)/about/about-facts";
import { getCategoryHubSummaries } from "../app/(index)/data/category-copy";
import {
  EXAMPLE_PROMPTS,
  MCP_CLIENT_GUIDES,
  MCP_CURL_CHECK,
  MCP_PAIRING_GUIDES,
  MCP_URL,
} from "../app/(index)/mcp/mcp-guides";
import { REPO_URL } from "./json-ld";
import { MCP_PROTOCOL_VERSION, MCP_TOOLS } from "./mcp/mcp-metadata";
import { PUBLIC_TEMPLATES } from "./seo";
import { absoluteUrl, SITE_ALTERNATE_NAMES, SITE_NAME, SITE_NAME_SPACED, SITE_URL } from "./site";

export const MARKDOWN_HEADERS: HeadersInit = {
  "Content-Type": "text/markdown; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
};

export function markdownResponse(body: string): Response {
  return new Response(body, { headers: MARKDOWN_HEADERS });
}

export function buildMcpMarkdown(): string {
  const clientBlocks = MCP_CLIENT_GUIDES.map((guide) =>
    [
      `### ${guide.label} — ${guide.stepTitle}`,
      "",
      guide.summary,
      "",
      "```",
      guide.snippet,
      "```",
      ...(guide.note ? ["", guide.note] : []),
    ].join("\n"),
  );

  const pairingBlocks = MCP_PAIRING_GUIDES.map((pairing) =>
    [
      `### ${pairing.label}`,
      "",
      pairing.summary,
      "",
      "```json",
      pairing.snippet,
      "```",
      ...(pairing.note ? ["", pairing.note] : []),
    ].join("\n"),
  );

  const toolBlocks = MCP_TOOLS.map((tool) => {
    const props = Object.keys(tool.inputSchema.properties);
    const required = new Set<string>(
      "required" in tool.inputSchema ? tool.inputSchema.required : [],
    );
    const params = props.map((prop) => `\`${prop}${required.has(prop) ? "*" : "?"}\``).join(", ");
    return `- **\`${tool.name}\`** (${params || "no parameters"}): ${tool.description}`;
  });

  const promptBlocks = EXAMPLE_PROMPTS.map((item) => `- **${item.label}:** ${item.prompt}`);

  return [
    `# ${SITE_NAME} MCP Server`,
    "",
    `> Stateless Streamable HTTP MCP server exposing all ${PUBLIC_TEMPLATES.length} free, MIT-licensed ${SITE_NAME} landing page templates for Next.js, Webflow, WordPress Block Themes, Elementor, and Shopify Online Store 2.0.`,
    "",
    `- Endpoint: ${MCP_URL}`,
    `- Protocol version: ${MCP_PROTOCOL_VERSION}`,
    `- Transport: Streamable HTTP (JSON-RPC 2.0, read-only, no API key or OAuth)`,
    `- Tools: ${MCP_TOOLS.length}`,
    `- HTML page: ${absoluteUrl("/mcp")}`,
    "",
    "## Verify endpoint with curl",
    "",
    "```bash",
    MCP_CURL_CHECK,
    "```",
    "",
    "## Client setup (all 5 clients)",
    "",
    ...clientBlocks.flatMap((block) => [block, ""]),
    `## Platform MCP pairings (all ${MCP_PAIRING_GUIDES.length} options)`,
    "",
    ...pairingBlocks.flatMap((block) => [block, ""]),
    `## Available MCP tools (${MCP_TOOLS.length})`,
    "",
    ...toolBlocks,
    "",
    "## Direct download, WordPress, Elementor & Shopify HTTP endpoints",
    "",
    "File download endpoints (`/api/downloads/<slug>`, `/api/wordpress/<slug>/theme`, `/api/wordpress/<slug>/elementor`, `/api/shopify/<slug>/bundle`) require a free OAuth session cookie (`olp_session` via Google or GitHub sign-in at `/login`). Read-only Markdown prompt endpoints (`/prompt`, `/copy/<slug>-prompt.md`) and `/api/mcp` are public and require no login or API key.",
    "",
    `- \`GET ${SITE_URL}/api/downloads/<slug>\`: Auth-gated standalone HTML download (\`olp_session\`; returns \`302 Found\` to a 60-second presigned private R2 URL).`,
    `- \`GET ${SITE_URL}/api/wordpress/<slug>/theme\`: Auth-gated on-demand WordPress 6.6+ Block Theme \`.zip\` (style.css, theme.json v3, functions.php, Gutenberg patterns, CSS/JS, bundled Elementor JSON, screenshot.webp).`,
    `- \`GET ${SITE_URL}/api/wordpress/<slug>/elementor?download=1\`: Auth-gated Elementor v0.4 Flexbox Container page JSON built from free core widgets.`,
    `- \`GET ${SITE_URL}/api/wordpress/<slug>/prompt\`: Public Markdown import playbook (\`?format=block-theme\` default or \`?format=elementor\`).`,
    `- \`GET ${SITE_URL}/api/shopify/<slug>/bundle\`: Auth-gated on-demand Shopify Online Store 2.0 overlay \`.zip\` (scoped \`ol-<slug>.css\`, optional \`ol-<slug>.js\`, editable Liquid sections, and \`templates/page.<slug>.json\`).`,
    `- \`GET ${SITE_URL}/api/shopify/<slug>/prompt\`: Public Markdown Shopify OS 2.0 & Admin MCP playbook.`,
    "",
    "## Example prompts",
    "",
    ...promptBlocks,
    "",
  ].join("\n");
}

export function buildSkillMarkdown(): string {
  return [
    "# create-landing-template Agent Skill",
    "",
    `> Open-source MIT-licensed agent skill for Claude Code, Cursor, Codex, and Antigravity. Enforces one central brand idea, a local HTML brand-board approval gate before code is written, a complete motion system, and automated verification.`,
    "",
    `- HTML page: ${absoluteUrl("/skill")}`,
    `- Source directory: ${REPO_URL}/tree/master/skills/create-landing-template`,
    "- License: MIT",
    "- Workflow: 8 phases, 9 skill files",
    "",
    "## Step 01: Fast sparse checkout (recommended, ~3.7s)",
    "",
    "Clone only `skills/create-landing-template` without downloading the gallery's ~2.88 GiB template media pack:",
    "",
    "```bash",
    `git clone --depth 1 --filter=blob:none --sparse ${REPO_URL}.git openlanding-skill`,
    "cd openlanding-skill",
    "git sparse-checkout set skills/create-landing-template",
    "cp -R skills/create-landing-template /path/to/your-project/.claude/skills/create-landing-template",
    "# Or for Codex / Antigravity / Cursor agent directories:",
    "cp -R skills/create-landing-template /path/to/your-project/.agents/skills/create-landing-template",
    "```",
    "",
    "## Step 02: Alternative — skills CLI",
    "",
    "```bash",
    "npx skills add Famanias/openlanding.page --skill create-landing-template -y",
    "```",
    "",
    "> Note: `npx skills add` currently clones the full `Famanias/openlanding.page` repository (~2.88 GiB of template videos and imagery). Prefer Step 01's sparse checkout for fast installs in external projects.",
    "",
    "## Standalone / external project mode",
    "",
    "When used outside `Famanias/openlanding.page`, the skill keeps the brand concept, local brand board (`<skill-dir>/brand-board/serve.mjs`), media key detection (`<skill-dir>/media/detect-keys.mjs`), motion map, and verification workflow, while skipping OpenLandingPage's gallery registration files (`scripts/templates.config.ts`, `src/app/(index)/data/templates.ts`, and `repo-wiring.md`'s 6 gallery registration points).",
    "",
    "## 8-phase workflow",
    "",
    "1. **Recon (silent):** Inspect existing designs and check configured media API keys via `<skill-dir>/media/detect-keys.mjs`.",
    "2. **Ask:** At most two focused discovery rounds from `questions.md`, each with a 'you decide' option.",
    "3. **Concept:** Lock in brand name, story, central idea -> signature mechanic, section map, 5-word mood, and motion identity.",
    "4. **Brand board (hard gate):** Serve `.openlanding-page/<slug>/board/index.html` via `<skill-dir>/brand-board/serve.mjs` and wait for approval before writing page code.",
    "5. **Write design docs:** Author `DESIGN.md` (with complete motion map), media prompts, and `PROMPT.md`.",
    "6. **Build & media in parallel:** Build motion primitives first, write pure logic tests first, scaffold sections, and generate or place media.",
    "7. **Verify:** TypeScript, unit tests, Playwright E2E, desktop/mobile screenshots, `prefers-reduced-motion`, no-JS fallback, and mobile Lighthouse (Perf >= 90, A11y >= 95, Best Practices 100).",
    "8. **Hand off:** Summarize deliverables, design decisions, and remaining media status.",
    "",
  ].join("\n");
}

export function buildFigmaPluginMarkdown(): string {
  const downloadCount = PUBLIC_TEMPLATES.filter((t) => t.hasDownload).length;

  return [
    `# ${SITE_NAME} HTML to Figma Plugin`,
    "",
    `> Free, local-first, MIT-licensed Figma Desktop plugin that converts OpenLandingPage's ${downloadCount} standalone HTML downloads or pasted HTML into editable Figma frames with Auto Layout, Local Styles, and multi-viewport capture.`,
    "",
    `- HTML page: ${absoluteUrl("/figma-plugin")}`,
    `- Source directory: ${REPO_URL}/tree/master/figma-plugin`,
    `- Ready-to-import standalone HTML templates: ${downloadCount}`,
    "- License: MIT (no server, no SaaS paywall, no API key)",
    "",
    "## Build with fast sparse checkout",
    "",
    "Pull only `figma-plugin/`, `package.json`, and `bun.lock` (skipping the ~2.88 GiB template media pack):",
    "",
    "```bash",
    `git clone --depth 1 --filter=blob:none --sparse ${REPO_URL}.git`,
    "cd openlanding.page",
    "git sparse-checkout set figma-plugin package.json bun.lock",
    "bun install",
    "node figma-plugin/build.mjs",
    "```",
    "",
    "## Load in Figma Desktop",
    "",
    "1. Open any file in **Figma Desktop**.",
    "2. Run `Plugins -> Development -> Import plugin from manifest...` and select `figma-plugin/manifest.json`.",
    "3. Drop any downloaded `.html` template into the queue (or switch to Paste HTML mode), choose viewports (`1920px`, `1440px`, `390px`, or any custom width from `200px` to `4096px`), and click **Convert**.",
    "",
    "## Capabilities",
    "",
    "- **Single & batch HTML import:** Queue one or dozens of `.html`/`.htm` files with progress and Stop controls, or paste raw HTML.",
    "- **Multi-viewport capture:** Capture `1920px`, `1440px`, `390px`, or custom `200-4096px` viewports side by side.",
    "- **Auto Layout & Local Styles:** Maps CSS flex/grid containers into native Figma Auto Layout frames and creates color/typography Local Styles.",
    "- **Local-first & sandboxed:** Renders DOM layout in a sandboxed iframe (`sandbox='allow-scripts'`) and transcodes embedded WebP/SVG assets to PNG locally.",
    "",
  ].join("\n");
}

export function buildAboutMarkdown(): string {
  const facts = aboutFacts(PUBLIC_TEMPLATES);
  const categories = getCategoryHubSummaries(PUBLIC_TEMPLATES);

  return [
    `# About ${SITE_NAME_SPACED} (${SITE_NAME})`,
    "",
    `> ${SITE_NAME_SPACED} (${SITE_NAME}) is a free, open-source gallery of ${facts.templateCount} complete, MIT-licensed landing page templates with live demos, full source code, standalone HTML downloads, WordPress/Elementor exports, and AI rebuild prompts.`,
    "",
    `- Canonical URL: ${absoluteUrl("/about")}`,
    `- Also written as: ${SITE_ALTERNATE_NAMES.join(", ")}`,
    `- Templates: ${facts.templateCount} across ${categories.length} categories`,
    `- Standalone HTML downloads (free Google/GitHub sign-in): ${facts.downloadCount}`,
    "- License: MIT for templates and contributed HTML; linked community websites keep their own terms",
    `- Built with: ${facts.modelFamilies} (first published ${facts.firstPublished})`,
    `- Maintainer & source: Famanias (${REPO_URL})`,
    "",
    "## What you get",
    "",
    "- **Complete pages:** Header-to-footer landing pages built for fictional brands across industries, not isolated hero snippets.",
    "- **MIT-licensed source:** Free for personal, client, and commercial projects with no paywall or attribution requirement beyond the MIT notice. Browsing live demos, copying AI prompts, and using `/api/mcp` require no login; file downloads require a free Google or GitHub sign-in.",
    "- **AI rebuild prompts:** Every template ships with a plain Markdown prompt at `/copy/<slug>-prompt.md`.",
    "- **Multi-platform exports:** Next.js 16 / React 19 / Tailwind v4 source, standalone `.html` files, Webflow MCP manifests, WordPress 6.6+ Block Theme `.zip`, Elementor v0.4 `.json`, Shopify OS 2.0 `.zip` overlays, and a local HTML to Figma plugin.",
    "",
    "## Machine-readable docs & indexes",
    "",
    `- Full template catalog: ${absoluteUrl("/landing-page-templates")}`,
    `- MCP server docs: ${absoluteUrl("/mcp.md")}`,
    `- Agent skill docs: ${absoluteUrl("/skill.md")}`,
    `- Figma plugin docs: ${absoluteUrl("/figma-plugin.md")}`,
    `- llms.txt index: ${absoluteUrl("/llms.txt")}`,
    `- llms-full.txt (all prompts): ${absoluteUrl("/llms-full.txt")}`,
    `- Privacy policy: ${absoluteUrl("/privacy")}`,
    `- Terms of use: ${absoluteUrl("/terms")}`,
    "",
  ].join("\n");
}
