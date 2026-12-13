"use client";

import React, { useState } from "react";
import { CopySnippet } from "../components/CopySnippet";
import {
  EXAMPLE_PROMPTS,
  MCP_CLIENT_GUIDES,
  MCP_CURL_CHECK,
  MCP_PAIRING_GUIDES,
  type McpClientId,
  type McpPairingId,
} from "./mcp-guides";

export {
  EXAMPLE_PROMPTS,
  MCP_CLIENT_GUIDES,
  MCP_CURL_CHECK,
  MCP_PAIRING_GUIDES,
  type McpClientId,
  type McpPairingId,
};

export function McpToolPicker() {
  const [selectedId, setSelectedId] = useState<McpClientId>("claude");
  const [pairingId, setPairingId] = useState<McpPairingId>("webflow");
  const active = MCP_CLIENT_GUIDES.find((g) => g.id === selectedId) ?? MCP_CLIENT_GUIDES[0];
  const activePairing = MCP_PAIRING_GUIDES.find((p) => p.id === pairingId) ?? MCP_PAIRING_GUIDES[0];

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
          <details className="tool-details">
            <summary>All 5 client configs &amp; curl check</summary>
            <div className="tool-details-list">
              {MCP_CLIENT_GUIDES.map((guide) => (
                <div key={guide.id} className="tool-details-item">
                  <h4>{guide.label}: {guide.stepTitle}</h4>
                  <p>{guide.summary}</p>
                  <pre className="tool-code-pre">
                    <code>{guide.snippet}</code>
                  </pre>
                  {guide.note && <p>{guide.note}</p>}
                </div>
              ))}
              <div className="tool-details-item">
                <h4>Verify endpoint with curl (JSON-RPC 2.0 tools/list)</h4>
                <pre className="tool-code-pre">
                  <code>{MCP_CURL_CHECK}</code>
                </pre>
              </div>
            </div>
          </details>
        </div>
      </li>

      <li className="tool-step-card">
        <span className="tool-step-num" aria-hidden="true">03</span>
        <div className="tool-step-body">
          <h3>Optional: pair with Webflow MCP, WordPress MCP Adapter, or Shopify Admin MCP</h3>
          <p>
            OpenLanding MCP is read-only and stateless (no sign-in or API key). Pair it with the
            official Webflow MCP, the official WordPress MCP Adapter (
            <code>WordPress/mcp-adapter</code> + Abilities API), or a Shopify Admin MCP (
            <code>shopify-store-tools</code>) to push tokens and sections into a live site:
          </p>
          <div className="tool-picker-tabs" role="tablist" aria-label="Platform MCP pairing options">
            {MCP_PAIRING_GUIDES.map((pairing) => (
              <button
                key={pairing.id}
                type="button"
                role="tab"
                id={`mcp-pair-tab-${pairing.id}`}
                aria-selected={pairing.id === activePairing.id}
                aria-controls="mcp-pairing-panel"
                className="tool-picker-tab"
                onClick={() => setPairingId(pairing.id)}
              >
                {pairing.label}
              </button>
            ))}
          </div>
          <div id="mcp-pairing-panel" role="tabpanel" aria-labelledby={`mcp-pair-tab-${activePairing.id}`}>
            <p style={{ marginBottom: "var(--space-sm)" }}>{activePairing.summary}</p>
            <CopySnippet
              value={activePairing.snippet}
              label={activePairing.snippetLabel}
              copyLabel="Copy config"
            />
            {activePairing.note && <p style={{ marginTop: "var(--space-sm)" }}>{activePairing.note}</p>}
          </div>
          <details className="tool-details">
            <summary>All {MCP_PAIRING_GUIDES.length} platform pairing configs</summary>
            <div className="tool-details-list">
              {MCP_PAIRING_GUIDES.map((pairing) => (
                <div key={pairing.id} className="tool-details-item">
                  <h4>{pairing.label}</h4>
                  <p>{pairing.summary}</p>
                  <pre className="tool-code-pre">
                    <code>{pairing.snippet}</code>
                  </pre>
                  {pairing.note && <p>{pairing.note}</p>}
                </div>
              ))}
            </div>
          </details>
        </div>
      </li>

      <li className="tool-step-card">
        <span className="tool-step-num" aria-hidden="true">04</span>
        <div className="tool-step-body">
          <h3>Ask your agent to build</h3>
          <p>
            Once connected, your agent can search all public templates, pull Next.js rebuild prompts,
            inspect Webflow, WordPress, or Shopify token manifests, and retrieve Gutenberg patterns,
            Elementor JSON, or OS 2.0 Liquid sections on demand:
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
