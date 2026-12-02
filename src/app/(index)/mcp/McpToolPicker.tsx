"use client";

import React, { useState } from "react";
import { SITE_URL } from "../../../lib/site";
import { CopySnippet } from "../components/CopySnippet";

export type McpClientId = "claude" | "claude-code" | "cursor" | "codex" | "other";

interface McpClientGuide {
  id: McpClientId;
  label: string;
  stepTitle: string;
  summary: string;
  snippetLabel: string;
  snippet: string;
  compact?: boolean;
  note?: string;
}

const MCP_URL = `${SITE_URL}/api/mcp`;

const CURSOR_JSON = JSON.stringify(
  {
    mcpServers: {
      openlanding: {
        url: MCP_URL,
      },
    },
  },
  null,
  2,
);

const UNIVERSAL_PAIR_JSON = JSON.stringify(
  {
    mcpServers: {
      openlanding: {
        url: MCP_URL,
      },
      webflow: {
        url: "https://mcp.webflow.com/mcp",
      },
    },
  },
  null,
  2,
);

export const MCP_CLIENT_GUIDES: readonly McpClientGuide[] = [
  {
    id: "claude",
    label: "Claude",
    stepTitle: "Add OpenLandingPage as a custom connector",
    summary:
      "In Claude on the web or desktop, open Settings → Connectors → Add custom connector. Name it OpenLandingPage and paste the server URL below — no OAuth or API key needed.",
    snippetLabel: "MCP Server URL",
    snippet: MCP_URL,
    compact: true,
    note: "To import templates straight into Webflow, also add the official Webflow connector at https://mcp.webflow.com/mcp.",
  },
  {
    id: "claude-code",
    label: "Claude Code",
    stepTitle: "Register the HTTP MCP server from your terminal",
    summary:
      "Run this command once to connect Claude Code to the stateless Streamable HTTP MCP server:",
    snippetLabel: "Terminal",
    snippet: `claude mcp add --transport http openlanding ${MCP_URL}`,
    note: "Pair with Webflow MCP by also running: claude mcp add --transport http webflow https://mcp.webflow.com/mcp",
  },
  {
    id: "cursor",
    label: "Cursor",
    stepTitle: "Add OpenLandingPage to your MCP configuration",
    summary:
      "Add the server entry to ~/.cursor/mcp.json (global) or .cursor/mcp.json (per project), then reload Cursor:",
    snippetLabel: ".cursor/mcp.json",
    snippet: CURSOR_JSON,
    note: "Need Webflow imports too? Include the webflow entry from the Webflow pairing snippet below.",
  },
  {
    id: "codex",
    label: "Codex",
    stepTitle: "Add the HTTP MCP server in Codex CLI",
    summary:
      "Register the endpoint with Codex so it can list templates and pull prompts or Webflow manifests on demand:",
    snippetLabel: "Terminal",
    snippet: `codex mcp add openlanding --url ${MCP_URL}`,
  },
  {
    id: "other",
    label: "Antigravity / Other",
    stepTitle: "Paste the standard Streamable HTTP MCP config",
    summary:
      "Works with Antigravity, Windsurf, Cline, or any MCP client that supports Streamable HTTP (JSON-RPC 2.0). This snippet includes the optional Webflow MCP pairing:",
    snippetLabel: "mcpServers JSON",
    snippet: UNIVERSAL_PAIR_JSON,
  },
];

export const EXAMPLE_PROMPTS: readonly { label: string; prompt: string }[] = [
  {
    label: "Discover & rebuild in Next.js",
    prompt:
      "Use the openlanding MCP to find 3D or editorial templates, pick one that fits a robotics hardware startup, and rebuild it in Next.js with Tailwind CSS.",
  },
  {
    label: "Import a template into Webflow",
    prompt:
      "Use openlanding get_webflow_manifest('snoot') and get_webflow_section to recreate Snoot in my Webflow site using the Webflow MCP tools, section by section.",
  },
  {
    label: "Build in WordPress or Elementor",
    prompt:
      "Use openlanding get_wordpress_manifest('calder') and get_wordpress_section (or get_elementor_template) to build Calder & Rowe in WordPress via the WordPress MCP Adapter, or download /api/wordpress/calder/theme.",
  },
];

export function McpToolPicker() {
  const [selectedId, setSelectedId] = useState<McpClientId>("claude");
  const active = MCP_CLIENT_GUIDES.find((g) => g.id === selectedId) ?? MCP_CLIENT_GUIDES[0];

  return (
    <ol className="tool-steps">
      <li className="tool-step-card">
        <span className="tool-step-num" aria-hidden="true">01</span>
        <div className="tool-step-body">
          <h3>Pick your AI tool</h3>
          <p>Choose your client to get the exact setup URL, CLI command, or JSON config.</p>
          <div className="tool-picker-tabs" role="tablist" aria-label="AI client setup options">
            {MCP_CLIENT_GUIDES.map((guide) => (
              <button
                key={guide.id}
                type="button"
                role="tab"
                id={`mcp-tab-${guide.id}`}
                aria-selected={guide.id === active.id}
                aria-controls="mcp-setup-panel"
                className="tool-picker-tab"
                onClick={() => setSelectedId(guide.id)}
              >
                {guide.label}
              </button>
            ))}
          </div>
        </div>
      </li>

      <li
        id="mcp-setup-panel"
        role="tabpanel"
        aria-labelledby={`mcp-tab-${active.id}`}
        className="tool-step-card"
      >
        <span className="tool-step-num" aria-hidden="true">02</span>
        <div className="tool-step-body">
          <h3>{active.stepTitle}</h3>
          <p>{active.summary}</p>
          <CopySnippet
            value={active.snippet}
            label={active.snippetLabel}
            compact={active.compact}
          />
          {active.note && <p>{active.note}</p>}
        </div>
      </li>

      <li className="tool-step-card">
        <span className="tool-step-num" aria-hidden="true">03</span>
        <div className="tool-step-body">
          <h3>Optional: pair with Webflow MCP or WordPress MCP Adapter</h3>
          <p>
            OpenLanding MCP is read-only and stateless (no sign-in or API key). Pair it with either
            the official Webflow MCP server to push design tokens, assets, and sections into a
            Webflow project, or the official WordPress MCP Adapter (
            <code>WordPress/mcp-adapter</code> + Abilities API) to assemble WordPress Block Themes
            and Elementor layouts on a live site:
          </p>
          <CopySnippet
            value={UNIVERSAL_PAIR_JSON}
            label="OpenLanding + Webflow MCP JSON"
            copyLabel="Copy config"
          />
        </div>
      </li>

      <li className="tool-step-card">
        <span className="tool-step-num" aria-hidden="true">04</span>
        <div className="tool-step-body">
          <h3>Ask your agent to build</h3>
          <p>
            Once connected, your agent can search all public templates, inspect Webflow or WordPress
            token manifests, and pull section specs, Elementor JSON, or playbooks on demand:
          </p>
          <div className="tool-prompt-list">
            {EXAMPLE_PROMPTS.map((item) => (
              <CopySnippet
                key={item.label}
                value={item.prompt}
                label={item.label}
                copyLabel="Copy prompt"
              />
            ))}
          </div>
        </div>
      </li>
    </ol>
  );
}
