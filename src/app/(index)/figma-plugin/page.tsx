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

const PATH = "/figma-plugin";
const H1 = "HTML to Figma Plugin";
const TITLE = `HTML to Figma Plugin (Open Source, MIT) | ${SITE_NAME}`;
const DESCRIPTION =
  "Convert OpenLandingPage standalone HTML downloads or pasted HTML into editable Figma frames with Auto Layout, Local Styles, and multi-viewport capture. Free, local-first, MIT-licensed.";
const PLUGIN_REPO_URL = `${REPO_URL}/tree/master/figma-plugin`;

const BUILD_COMMANDS = `git clone --depth 1 --filter=blob:none --sparse ${REPO_URL}.git
cd openlanding.page
git sparse-checkout set figma-plugin package.json bun.lock
bun install
node figma-plugin/build.mjs`;

const WATCH_COMMAND = `node figma-plugin/build.mjs --watch`;

const CAPABILITIES = [
  {
    title: "Single & batch HTML import",
    badge: ".html / .htm",
    summary:
      "Drop one or dozens of downloaded OpenLandingPage .html files into the queue (with live per-file progress and Stop controls), or toggle Paste HTML mode for raw markup.",
  },
  {
    title: "Multi-viewport capture",
    badge: "200–4096px",
    summary:
      "Toggle built-in 1920px, 1440px, and 390px viewport chips or add any custom width between 200px and 4096px to generate responsive frames side by side.",
  },
  {
    title: "Auto Layout & Local Styles",
    badge: "Native Figma",
    summary:
      "Reconstructs flex/grid containers as Figma Auto Layout frames, optionally creates Local Styles for colors and typography, and skips frames already on the current page.",
  },
  {
    title: "Local-first & sandboxed",
    badge: "No server",
    summary:
      "Captures DOM layout inside a sandboxed iframe (sandbox='allow-scripts'), transcodes embedded WebP/SVG assets to PNG, and builds frames locally inside Figma Desktop — zero SaaS paywalls.",
  },
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const images = [{ url: absoluteUrl("/gallery/holloway.webp"), alt: H1 }];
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

export default async function FigmaPluginPage() {
  "use cache";

  const downloadCount = PUBLIC_TEMPLATES.filter((t) => t.hasDownload).length;
  const breadcrumbs: HubBreadcrumbItem[] = [
    { name: "Home", path: "/" },
    { name: "Figma plugin", path: PATH },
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
    <CatalogChrome breadcrumbs={breadcrumbs} currentNav="figma-plugin">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <header className="catalog-hero">
        <p className="catalog-kicker">FIGMA PLUGIN · FIGMA-PLUGIN/</p>
        <h1 className="catalog-title">{H1}</h1>
        <p className="catalog-intro">
          Import any of OpenLandingPage&apos;s {downloadCount} standalone HTML downloads — or your
          own local `.html` files — straight into editable Figma frames. Runs locally inside Figma
          Desktop with Auto Layout, Local Styles, multi-viewport capture, and batch queueing under
          the MIT License.
        </p>
        <ul className="catalog-stats" aria-label="Plugin facts">
          <li>{downloadCount} ready-to-import HTML templates</li>
          <li>1920px · 1440px · 390px · custom widths</li>
          <li>Auto Layout &amp; Local Styles</li>
          <li>MIT License · local-first</li>
        </ul>
        <div className="tool-hero-actions">
          <a href="#install" className="primary-action">
            <span>Install in Figma Desktop</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a href={PLUGIN_REPO_URL} className="detail-action" target="_blank" rel="noopener noreferrer">
            <span>View source on GitHub</span>
            <ArrowSquareOut size={16} aria-hidden="true" />
          </a>
          <a href="/figma-plugin.md" className="detail-action">
            <span>Read as Markdown (.md)</span>
          </a>
        </div>
      </header>

      <section id="install" className="catalog-section" aria-labelledby="figma-install-heading">
        <div className="catalog-section-head">
          <h2 id="figma-install-heading">Build &amp; load in Figma Desktop</h2>
          <p className="catalog-section-note">No account or external API required</p>
        </div>
        <ol className="tool-steps">
          <li className="tool-step-card">
            <span className="tool-step-num" aria-hidden="true">01</span>
            <div className="tool-step-body">
              <h3>Sparse-clone the plugin &amp; build the bundle</h3>
              <p>
                A partial sparse checkout pulls only <code>figma-plugin/</code>,{" "}
                <code>package.json</code>, and <code>bun.lock</code> (skipping the ~2.88 GiB
                template media pack). Then <code>figma-plugin/build.mjs</code> compiles the
                sandboxed capture bridge, plugin UI (<code>dist/ui.html</code>), and Figma worker (
                <code>dist/code.js</code>):
              </p>
              <CopySnippet value={BUILD_COMMANDS} label="Terminal" />
            </div>
          </li>

          <li className="tool-step-card">
            <span className="tool-step-num" aria-hidden="true">02</span>
            <div className="tool-step-body">
              <h3>Import the manifest in Figma Desktop</h3>
              <p>
                Open any file in <strong>Figma Desktop</strong>, then go to{" "}
                <code>Plugins → Development → Import plugin from manifest…</code> and select{" "}
                <code>figma-plugin/manifest.json</code>.
              </p>
            </div>
          </li>

          <li className="tool-step-card">
            <span className="tool-step-num" aria-hidden="true">03</span>
            <div className="tool-step-body">
              <h3>Download HTML templates &amp; convert</h3>
              <p>
                Sign in free with Google or GitHub and click Download HTML on any card in the{" "}
                <Link href="/#gallery">OpenLandingPage gallery</Link> (or paste raw HTML
                directly), drop the file into the <strong>HTML to Figma</strong>{" "}
                plugin, select your viewport widths (<code>1920px</code>, <code>1440px</code>,{" "}
                <code>390px</code>, or custom), and click <strong>Convert</strong>.
              </p>
            </div>
          </li>

          <li className="tool-step-card">
            <span className="tool-step-num" aria-hidden="true">04</span>
            <div className="tool-step-body">
              <h3>Optional: watch mode for plugin development</h3>
              <p>
                Hacking on the serializer or layout builder? Run watch mode to rebuild{" "}
                <code>dist/code.js</code> and <code>dist/ui.html</code> automatically on file saves:
              </p>
              <CopySnippet value={WATCH_COMMAND} label="Watch mode" compact />
            </div>
          </li>
        </ol>
      </section>

      <section className="catalog-section" aria-labelledby="figma-features-heading">
        <div className="catalog-section-head">
          <h2 id="figma-features-heading">What the plugin supports</h2>
          <p className="catalog-section-note">Built for real multi-section standalone exports</p>
        </div>
        <div className="tool-grid">
          {CAPABILITIES.map((cap) => (
            <article key={cap.title} className="tool-card">
              <div className="tool-card-head">
                <h3>{cap.title}</h3>
                <span className="tool-card-badge">{cap.badge}</span>
              </div>
              <p>{cap.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="figma-more-heading">
        <div className="catalog-section-head">
          <h2 id="figma-more-heading">More OpenLandingPage tools</h2>
          <Link href={catalogIndexPath()} className="category-links-all">
            Browse all {PUBLIC_TEMPLATES.length} templates
          </Link>
        </div>
        <div className="tool-cross-links">
          <Link href="/mcp" className="category-link-pill">
            <span>OpenLanding MCP Server</span>
          </Link>
          <Link href="/skill" className="category-link-pill">
            <span>create-landing-template Agent Skill</span>
          </Link>
          <Link href="/guides/free-html-to-figma" className="category-link-pill">
            <span>Free HTML to Figma Guide</span>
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
