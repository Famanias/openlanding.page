import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowSquareOut } from "@phosphor-icons/react/dist/ssr";
import { catalogIndexPath } from "../../../lib/catalog-routes";
import { hubBreadcrumbJsonLd, type HubBreadcrumbItem } from "../../../lib/hub-json-ld";
import { REPO_URL, serializeJsonLd } from "../../../lib/json-ld";
import { PUBLIC_TEMPLATES } from "../../../lib/seo";
import { absoluteUrl, SITE_NAME, SITE_URL } from "../../../lib/site";
import { CopySnippet } from "../components/CopySnippet";
import { CatalogChrome } from "../landing-page-templates/CatalogChrome";
import "../landing-page-templates/catalog.css";
import "../components/tool-pages.css";

const PATH = "/skill";
const H1 = "create-landing-template Agent Skill";
const TITLE = `create-landing-template Agent Skill | ${SITE_NAME}`;
const DESCRIPTION =
  "Install the MIT-licensed create-landing-template agent skill to design, brand-board, animate, and verify complete landing pages from header to footer with Claude Code, Cursor, Codex, or Antigravity.";
const SKILL_REPO_URL = `${REPO_URL}/tree/master/skills/create-landing-template`;

const SPARSE_INSTALL_COMMANDS = `git clone --depth 1 --filter=blob:none --sparse ${REPO_URL}.git openlanding-skill
cd openlanding-skill
git sparse-checkout set skills/create-landing-template
cp -R skills/create-landing-template /path/to/your-project/.claude/skills/create-landing-template
# Or for Codex / Antigravity / Cursor:
cp -R skills/create-landing-template /path/to/your-project/.agents/skills/create-landing-template`;

const AGENTS_INSTALL_COMMANDS = `npx skills add Famanias/openlanding.page --skill create-landing-template -y`;

const WORKFLOW_PHASES = [
  {
    num: "01",
    title: "Recon (silent)",
    summary:
      "Surveys existing templates and DESIGN.md specs so your new page never repeats a palette, font pairing, or signature mechanic, and checks which image/video API keys are configured via media/detect-keys.mjs.",
  },
  {
    num: "02",
    title: "Ask",
    summary:
      "Runs at most two focused discovery rounds from questions.md — one topic at a time, each with a 'you decide' escape hatch.",
  },
  {
    num: "03",
    title: "Concept",
    summary:
      "Locks in the brand name, one-line story, central idea -> signature mechanic ('X, so the page does Y'), section map, 5-word mood, and motion identity before touching code.",
  },
  {
    num: "04",
    title: "Brand board (hard gate)",
    summary:
      "Fills brand-board/board.html with inline SVG logo marks, contrast-checked tokens, live Google Fonts scale, sketched mechanic, and interactive motion curve demos served locally via brand-board/serve.mjs. No template code until approved.",
  },
  {
    num: "05",
    title: "Write design docs",
    summary:
      "Authors DESIGN.md (including a complete motion map with zero empty cells), image/video prompts, and the copyable PROMPT.md rebuild brief.",
  },
  {
    num: "06",
    title: "Build & media in parallel",
    summary:
      "Scaffolds isolated route modules following repo-wiring.md, writes pure TDD logic tests first, ships motion primitives before sections, registers all six gallery points, and builds a standalone HTML download.",
  },
  {
    num: "07",
    title: "Verify",
    summary:
      "Runs bun run check (isolation, palette, media), unit tests, TypeScript, Playwright E2E, desktop/phone screenshots, prefers-reduced-motion & no-JS checks, and mobile Lighthouse (Perf >= 90, A11y >= 95, Best Practices 100).",
  },
  {
    num: "08",
    title: "Hand off",
    summary:
      "Summarizes what was built, key design decisions, and remaining media status cleanly without unrequested commits or deploys.",
  },
] as const;

const SKILL_FILES = [
  {
    file: "SKILL.md",
    role: "Core workflow",
    summary: "8-phase end-to-end procedure, hard approval gates, scratch folder contract, and red-flag stop rules.",
  },
  {
    file: "quality-bar.md",
    role: "Standards",
    summary: "Enforces one central idea, fictional brand completeness, 3–8 token palettes, modular folder structure, and AA accessibility.",
  },
  {
    file: "motion-system.md",
    role: "Choreography",
    summary: "Motion identity, easing/duration tokens, varied reveals, scroll scenes, interactive states, and reduced-motion/no-JS guarantees.",
  },
  {
    file: "brand-board/board.html & serve.mjs",
    role: "Approval gate",
    summary: "Interactive local brand-board template with live contrast checks, typography scale, and live easing/hover demos.",
  },
  {
    file: "repo-wiring.md",
    role: "Architecture",
    summary: "Isolated route-group folder layout, build order, six gallery registration points, and standalone HTML download contract.",
  },
  {
    file: "questions.md, media.md & detect-keys.mjs",
    role: "Discovery & media",
    summary: "Structured client brief questions, safe API key name detection, and image/video prompt & processing workflows.",
  },
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const images = [{ url: absoluteUrl("/gallery/weft.webp"), alt: H1 }];
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PATH, types: { "text/markdown": `${PATH}.md` } },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      type: "website",
      siteName: SITE_NAME,
      url: PATH,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images,
    },
  };
}

export default async function SkillPage() {
  "use cache";

  const templateCount = PUBLIC_TEMPLATES.length;
  const breadcrumbs: HubBreadcrumbItem[] = [
    { name: "Home", path: "/" },
    { name: "Agent skill", path: PATH },
  ];
  const jsonLd = serializeJsonLd([
    {
      "@type": "WebPage",
      "@id": `${absoluteUrl(PATH)}#webpage`,
      url: absoluteUrl(PATH),
      name: H1,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${absoluteUrl(PATH)}#breadcrumb` },
      inLanguage: "en",
    },
    hubBreadcrumbJsonLd(breadcrumbs, PATH),
  ]);

  return (
    <CatalogChrome breadcrumbs={breadcrumbs} currentNav="skill">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <header className="catalog-hero">
        <p className="catalog-kicker">AGENT SKILL · SKILLS/CREATE-LANDING-TEMPLATE</p>
        <h1 className="catalog-title">{H1}</h1>
        <p className="catalog-intro">
          The open-source agent skill used to design and build templates for OpenLandingPage. It
          enforces one central brand idea, a local HTML brand-board approval gate before code is
          written, a complete motion system, isolated route architecture, and automated verification.
        </p>
        <ul className="catalog-stats" aria-label="Skill facts">
          <li>8-phase workflow</li>
          <li>9 skill files</li>
          <li>Local brand-board gate</li>
          <li>MIT License</li>
        </ul>
        <div className="tool-hero-actions">
          <a href="#install" className="primary-action">
            <span>Install the skill</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a href={SKILL_REPO_URL} className="detail-action" target="_blank" rel="noopener noreferrer">
            <span>Browse source on GitHub</span>
            <ArrowSquareOut size={16} aria-hidden="true" />
          </a>
          <a href="/skill.md" className="detail-action">
            <span>Read as Markdown (.md)</span>
          </a>
        </div>
      </header>

      <section id="install" className="catalog-section" aria-labelledby="skill-install-heading">
        <div className="catalog-section-head">
          <h2 id="skill-install-heading">Install &amp; use</h2>
          <p className="catalog-section-note">Works with Claude Code, Cursor, Codex, and Antigravity</p>
        </div>
        <ol className="tool-steps">
          <li className="tool-step-card">
            <span className="tool-step-num" aria-hidden="true">01</span>
            <div className="tool-step-body">
              <h3>Sparse-clone just the skill (~3.7 seconds)</h3>
              <p>
                Pull only <code>skills/create-landing-template/</code> without downloading the
                gallery&apos;s ~2.88 GiB template media pack, then copy it into{" "}
                <code>.claude/skills/</code> or <code>.agents/skills/</code>:
              </p>
              <CopySnippet value={SPARSE_INSTALL_COMMANDS} label="Sparse checkout (recommended)" />
            </div>
          </li>

          <li className="tool-step-card">
            <span className="tool-step-num" aria-hidden="true">02</span>
            <div className="tool-step-body">
              <h3>Or install via the skills CLI</h3>
              <p>
                Install <code>create-landing-template</code> via <code>npx skills add</code>.{" "}
                <strong>Note:</strong> the skills CLI currently clones the full{" "}
                <code>Famanias/openlanding.page</code> repository (~2.88 GiB of template videos and
                images), so prefer Step 01 for fast installs in external projects:
              </p>
              <CopySnippet value={AGENTS_INSTALL_COMMANDS} label="Skills CLI" />
            </div>
          </li>

          <li className="tool-step-card">
            <span className="tool-step-num" aria-hidden="true">03</span>
            <div className="tool-step-body">
              <h3>Invoke it in your prompt</h3>
              <p>
                Ask your coding agent to design a new template — it will run recon, confirm the
                concept, and serve an interactive brand board for approval before writing page code:
              </p>
              <CopySnippet
                value="Use the create-landing-template skill to design and build a new landing page template for an alpine observatory."
                label="Example prompt"
                copyLabel="Copy prompt"
              />
            </div>
          </li>
        </ol>
      </section>

      <section className="catalog-section" aria-labelledby="skill-workflow-heading">
        <div className="catalog-section-head">
          <h2 id="skill-workflow-heading">The 8-phase workflow</h2>
          <p className="catalog-section-note">Hard approval gates prevent generic AI slop</p>
        </div>
        <div className="tool-grid">
          {WORKFLOW_PHASES.map((phase) => (
            <article key={phase.num} className="tool-card">
              <div className="tool-card-head">
                <h3>{phase.title}</h3>
                <span className="tool-card-badge">Phase {phase.num}</span>
              </div>
              <p>{phase.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="skill-files-heading">
        <div className="catalog-section-head">
          <h2 id="skill-files-heading">What&apos;s inside skills/create-landing-template</h2>
          <a href={SKILL_REPO_URL} className="category-links-all" target="_blank" rel="noopener noreferrer">
            View all 9 files on GitHub
          </a>
        </div>
        <div className="tool-grid">
          {SKILL_FILES.map((item) => (
            <article key={item.file} className="tool-card">
              <div className="tool-card-head">
                <h3 className="tool-card-mono">{item.file}</h3>
                <span className="tool-card-badge">{item.role}</span>
              </div>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="skill-more-heading">
        <div className="catalog-section-head">
          <h2 id="skill-more-heading">More OpenLandingPage tools</h2>
          <Link href={catalogIndexPath()} className="category-links-all">
            Browse all {templateCount} templates
          </Link>
        </div>
        <div className="tool-cross-links">
          <Link href="/mcp" className="category-link-pill">
            <span>OpenLanding MCP Server</span>
          </Link>
          <Link href="/figma-plugin" className="category-link-pill">
            <span>HTML to Figma Plugin</span>
          </Link>
          <Link href="/guides/claude-code-landing-page-prompts" className="category-link-pill">
            <span>Claude Code &amp; Cursor Prompts Guide</span>
          </Link>
          <Link href="/pricing" className="category-link-pill">
            <span>Pricing ($0 MIT)</span>
          </Link>
          <Link href="/about" className="category-link-pill">
            <span>About OpenLandingPage</span>
          </Link>
        </div>
      </section>
    </CatalogChrome>
  );
}
