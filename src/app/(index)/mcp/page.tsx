import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowSquareOut } from "@phosphor-icons/react/dist/ssr";
import { catalogIndexPath } from "../../../lib/catalog-routes";
import { hubBreadcrumbJsonLd, type HubBreadcrumbItem } from "../../../lib/hub-json-ld";
import { serializeJsonLd } from "../../../lib/json-ld";
import { MCP_PROTOCOL_VERSION, MCP_TOOLS } from "../../../lib/mcp/openlanding-mcp";
import { PUBLIC_TEMPLATES } from "../../../lib/seo";
import { absoluteUrl, SITE_NAME, SITE_URL } from "../../../lib/site";
import { CatalogChrome } from "../landing-page-templates/CatalogChrome";
import { McpToolPicker } from "./McpToolPicker";
import "../landing-page-templates/catalog.css";
import "../components/tool-pages.css";

const PATH = "/mcp";
const H1 = "OpenLanding MCP server";
const TITLE = `OpenLanding MCP Server — Connect ${SITE_NAME} to Claude, Cursor & Codex`;

function buildDescription(count: number): string {
  return `Connect Claude, Claude Code, Cursor, Codex, or Antigravity to ${count} free MIT landing page templates over Streamable HTTP MCP (/api/mcp). No API key or sign-in required.`;
}

export async function generateMetadata(): Promise<Metadata> {
  const description = buildDescription(PUBLIC_TEMPLATES.length);
  return {
    title: TITLE,
    description,
    alternates: { canonical: PATH },
    openGraph: {
      title: TITLE,
      description,
      type: "website",
      siteName: SITE_NAME,
      url: PATH,
    },
  };
}

export default async function McpPage() {
  "use cache";

  const templateCount = PUBLIC_TEMPLATES.length;
  const description = buildDescription(templateCount);
  const breadcrumbs: HubBreadcrumbItem[] = [
    { name: "Home", path: "/" },
    { name: "MCP server", path: PATH },
  ];
  const jsonLd = serializeJsonLd([
    {
      "@type": "WebPage",
      "@id": `${absoluteUrl(PATH)}#webpage`,
      url: absoluteUrl(PATH),
      name: H1,
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${absoluteUrl(PATH)}#breadcrumb` },
      inLanguage: "en",
    },
    hubBreadcrumbJsonLd(breadcrumbs, PATH),
  ]);

  return (
    <CatalogChrome breadcrumbs={breadcrumbs} currentNav="mcp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <header className="catalog-hero">
        <p className="catalog-kicker">MODEL CONTEXT PROTOCOL</p>
        <h1 className="catalog-title">{H1}</h1>
        <p className="catalog-intro">
          Connect Claude, Claude Code, Cursor, Codex, or Antigravity directly to all {templateCount}{" "}
          free, MIT-licensed OpenLandingPage templates over stateless Streamable HTTP JSON-RPC 2.0.
          Pull Next.js code prompts, structured Webflow tokens, WordPress Block Themes, and Elementor
          templates on demand with zero API keys and zero paywalls.
        </p>
        <ul className="catalog-stats" aria-label="MCP server facts">
          <li>Endpoint: /api/mcp</li>
          <li>Protocol {MCP_PROTOCOL_VERSION}</li>
          <li>{MCP_TOOLS.length} tools</li>
          <li>No API key or login</li>
        </ul>
        <div className="tool-hero-actions">
          <a href="#setup" className="primary-action">
            <span>Set up in 30 seconds</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a href="/api/mcp" className="detail-action" target="_blank" rel="noopener noreferrer">
            <span>Inspect /api/mcp JSON</span>
            <ArrowSquareOut size={16} aria-hidden="true" />
          </a>
        </div>
      </header>

      <section id="setup" className="catalog-section" aria-labelledby="mcp-setup-heading">
        <div className="catalog-section-head">
          <h2 id="mcp-setup-heading">Set up in under a minute</h2>
          <p className="catalog-section-note">Free to connect · stateless HTTP · MIT licensed</p>
        </div>
        <McpToolPicker />
      </section>

      <section className="catalog-section" aria-labelledby="mcp-tools-heading">
        <div className="catalog-section-head">
          <h2 id="mcp-tools-heading">Available MCP tools</h2>
          <p className="catalog-section-note">
            Served live from <code>POST /api/mcp</code>
          </p>
        </div>
        <div className="tool-grid">
          {MCP_TOOLS.map((tool) => {
            const props = Object.keys(tool.inputSchema.properties);
            const required = new Set<string>("required" in tool.inputSchema ? tool.inputSchema.required : []);
            return (
              <article key={tool.name} className="tool-card">
                <div className="tool-card-head">
                  <h3 className="tool-card-mono">{tool.name}</h3>
                  <span className="tool-card-badge">read-only</span>
                </div>
                <p>{tool.description}</p>
                <ul className="tool-param-list" aria-label={`${tool.name} parameters`}>
                  {props.map((prop) => (
                    <li key={prop} className="tool-param-chip">
                      {prop}
                      {required.has(prop) ? "*" : "?"}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="mcp-more-heading">
        <div className="catalog-section-head">
          <h2 id="mcp-more-heading">More OpenLandingPage tools</h2>
          <Link href={catalogIndexPath()} className="category-links-all">
            Browse all {templateCount} templates
          </Link>
        </div>
        <div className="tool-cross-links">
          <Link href="/skill" className="category-link-pill">
            <span>create-landing-template Agent Skill</span>
          </Link>
          <Link href="/figma-plugin" className="category-link-pill">
            <span>HTML to Figma Plugin</span>
          </Link>
          <a href="/llms.txt" className="category-link-pill">
            <span>llms.txt index</span>
          </a>
        </div>
      </section>
    </CatalogChrome>
  );
}
