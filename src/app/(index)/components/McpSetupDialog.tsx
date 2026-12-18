"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { Check, Copy, DownloadSimple, X } from "@phosphor-icons/react/dist/ssr";
import {
  copyTextAndTrack,
  trackAiEvent,
  type AiConversionEvent,
} from "../../../lib/analytics/ai-attribution";
import { SITE_URL } from "../../../lib/site";
import type { GalleryTemplate } from "../data/categories";
import { fetchPromptText } from "./detail/CopyPromptButton";
import { fetchWebflowPrompt } from "./detail/CopyWebflowPromptButton";
import {
  elementorTemplatePath,
  promptPath,
  shopifyBundlePath,
  shopifyPromptPath,
  wordpressPromptPath,
  wordpressThemeZipPath,
} from "./detail/detail-content";
import { useAuth } from "./auth/AuthProvider";

export type McpDialogTemplate = Pick<GalleryTemplate, "slug" | "title">;
export type PromptCopyKind = "prompt" | "webflow" | "wordpress" | "elementor" | "shopify" | "mcp";

export const PROMPT_COPY_EVENT: Readonly<Record<PromptCopyKind, AiConversionEvent>> = {
  prompt: "prompt_copy",
  webflow: "webflow_prompt_copy",
  wordpress: "wordpress_prompt_copy",
  elementor: "elementor_prompt_copy",
  shopify: "shopify_prompt_copy",
  mcp: "mcp_config_copy",
};

export const OPENLANDING_MCP_CONFIG_JSON = JSON.stringify(
  {
    mcpServers: {
      openlanding: {
        url: `${SITE_URL}/api/mcp`,
      },
      webflow: {
        url: "https://mcp.webflow.com/mcp",
      },
    },
  },
  null,
  2
);

interface PromptOptionConfig {
  kind: Exclude<PromptCopyKind, "mcp">;
  label: string;
  copiedLabel: string;
  errorMessage: string;
  describe: (title: string) => string;
  loadPrompt: (slug: string) => Promise<string>;
}

const PROMPT_OPTIONS: readonly PromptOptionConfig[] = [
  {
    kind: "prompt",
    label: "Copy code prompt",
    copiedLabel: "Copied code prompt",
    errorMessage: "Couldn't copy code prompt. Please try again.",
    describe: (title) =>
      `Full implementation brief for rebuilding ${title} in Next.js 16, React 19, and Tailwind CSS.`,
    loadPrompt: (slug) => fetchPromptText(promptPath(slug)),
  },
  {
    kind: "webflow",
    label: "Copy Webflow prompt",
    copiedLabel: "Copied Webflow prompt",
    errorMessage: "Couldn't copy Webflow prompt. Please try again.",
    describe: (title) =>
      `Step-by-step Webflow MCP playbook mapping ${title}'s variables, fonts, assets, and sections.`,
    loadPrompt: (slug) => fetchWebflowPrompt(slug),
  },
  {
    kind: "wordpress",
    label: "Copy WordPress prompt",
    copiedLabel: "Copied WordPress prompt",
    errorMessage: "Couldn't copy WordPress prompt. Please try again.",
    describe: (title) =>
      `WordPress 6.6+ Block Theme (theme.json v3) & WordPress MCP Adapter playbook for ${title}.`,
    loadPrompt: (slug) => fetchPromptText(wordpressPromptPath(slug)),
  },
  {
    kind: "elementor",
    label: "Copy Elementor prompt",
    copiedLabel: "Copied Elementor prompt",
    errorMessage: "Couldn't copy Elementor prompt. Please try again.",
    describe: (title) =>
      `Elementor Free/Pro Flexbox Container v0.4 import playbook and design tokens for ${title}.`,
    loadPrompt: (slug) => fetchPromptText(wordpressPromptPath(slug, "elementor")),
  },
  {
    kind: "shopify",
    label: "Copy Shopify prompt",
    copiedLabel: "Copied Shopify prompt",
    errorMessage: "Couldn't copy Shopify prompt. Please try again.",
    describe: (title) =>
      `Shopify Online Store 2.0 scoped Liquid sections, page template JSON, and Admin MCP playbook for ${title}.`,
    loadPrompt: (slug) => fetchPromptText(shopifyPromptPath(slug)),
  },
];

export interface McpSetupDialogProps {
  open: boolean;
  onClose: () => void;
  template?: McpDialogTemplate;
  onCopied?: (kind: PromptCopyKind) => void;
}

export function McpSetupDialog({ open, onClose, template, onCopied }: McpSetupDialogProps) {
  const { status, openAuthModal } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [copiedKind, setCopiedKind] = useState<PromptCopyKind | null>(null);
  const [copyError, setCopyError] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!copiedKind) return;
    const timer = setTimeout(() => setCopiedKind(null), 2000);
    return () => clearTimeout(timer);
  }, [copiedKind]);

  if (!open) return null;

  const handleCopyPrompt = async (option: PromptOptionConfig) => {
    if (!template) return;
    setCopyError("");
    try {
      await copyTextAndTrack(
        () => option.loadPrompt(template.slug),
        PROMPT_COPY_EVENT[option.kind],
        { slug: template.slug },
      );
      setCopiedKind(option.kind);
      onCopied?.(option.kind);
    } catch {
      setCopyError(option.errorMessage);
    }
  };

  const handleCopyConfig = async () => {
    setCopyError("");
    try {
      await copyTextAndTrack(
        () => OPENLANDING_MCP_CONFIG_JSON,
        PROMPT_COPY_EVENT.mcp,
        template ? { slug: template.slug } : undefined,
      );
      setCopiedKind("mcp");
      onCopied?.("mcp");
    } catch {
      setCopyError("Couldn't copy to clipboard. Please try again.");
    }
  };

  const dialogNode = (
    <div
      className="community-dialog-backdrop"
      style={{ alignItems: "center" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="community-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mcp-setup-title"
      >
        <div className="community-dialog-header">
          <div>
            <h2 id="mcp-setup-title" className="community-dialog-title">
              {template ? `Copy ${template.title} prompt` : "Import templates to Webflow, WordPress & Shopify via MCP"}
            </h2>
            <p className="community-dialog-subtitle">
              {template
                ? "Choose a prompt for your AI coding agent, download WordPress/Elementor/Shopify exports, or connect the OpenLanding MCP below."
                : "Connect the OpenLanding MCP alongside Webflow MCP, WordPress MCP Adapter, or Shopify Admin MCP in Claude Desktop, Cursor, Claude Code, or Antigravity."}
            </p>
          </div>
          <button
            type="button"
            className="community-dialog-close"
            onClick={onClose}
            aria-label="Close prompt dialog"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {template && (
          <>
            <div className="request-options-grid prompt-modal-options">
              {PROMPT_OPTIONS.map((option) => {
                const isCopied = copiedKind === option.kind;
                return (
                  <button
                    key={option.kind}
                    type="button"
                    className="community-consent-item prompt-modal-option"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: "8px",
                      padding: "14px",
                      textAlign: "left",
                      borderColor: isCopied ? "var(--color-success)" : undefined,
                    }}
                    onClick={() => handleCopyPrompt(option)}
                    data-copied={isCopied}
                  >
                    <div
                      className="prompt-modal-option-head"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        width: "100%",
                        gap: "8px",
                      }}
                    >
                      <strong style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "14px" }}>
                        {isCopied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                        <span>{isCopied ? option.copiedLabel : option.label}</span>
                      </strong>
                    </div>
                    <p className="community-field-hint prompt-modal-option-desc">
                      {option.describe(template.title)}
                    </p>
                  </button>
                );
              })}
            </div>
            <div
              className="prompt-modal-downloads"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span className="community-field-hint" style={{ marginRight: "auto" }}>
                Direct exports:
              </span>
              <a
                href={wordpressThemeZipPath(template.slug)}
                download={`openlanding-${template.slug}-wp-theme.zip`}
                rel="nofollow"
                onClick={(e) => {
                  if (status !== "authenticated") {
                    e.preventDefault();
                    onClose();
                    openAuthModal({ action: { kind: "wp-theme", id: template.slug, title: template.title }, reason: "download" });
                    return;
                  }
                  trackAiEvent("wordpress_theme_download", { slug: template.slug });
                }}
                className="community-secondary-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  minHeight: "34px",
                  padding: "6px 12px",
                  fontSize: "12px",
                  textDecoration: "none",
                }}
              >
                <DownloadSimple size={15} aria-hidden="true" />
                <span>WordPress Theme (.zip)</span>
              </a>
              <a
                href={elementorTemplatePath(template.slug, true)}
                download={`${template.slug}-elementor.json`}
                rel="nofollow"
                onClick={(e) => {
                  if (status !== "authenticated") {
                    e.preventDefault();
                    onClose();
                    openAuthModal({ action: { kind: "elementor", id: template.slug, title: template.title }, reason: "download" });
                    return;
                  }
                  trackAiEvent("elementor_json_download", { slug: template.slug });
                }}
                className="community-secondary-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  minHeight: "34px",
                  padding: "6px 12px",
                  fontSize: "12px",
                  textDecoration: "none",
                }}
              >
                <DownloadSimple size={15} aria-hidden="true" />
                <span>Elementor (.json)</span>
              </a>
              <a
                href={shopifyBundlePath(template.slug)}
                download={`openlanding-${template.slug}-shopify.zip`}
                rel="nofollow"
                onClick={(e) => {
                  if (status !== "authenticated") {
                    e.preventDefault();
                    onClose();
                    openAuthModal({ action: { kind: "shopify", id: template.slug, title: template.title }, reason: "download" });
                    return;
                  }
                  trackAiEvent("shopify_bundle_download", { slug: template.slug });
                }}
                className="community-secondary-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  minHeight: "34px",
                  padding: "6px 12px",
                  fontSize: "12px",
                  textDecoration: "none",
                }}
              >
                <DownloadSimple size={15} aria-hidden="true" />
                <span>Shopify OS 2.0 (.zip)</span>
              </a>
            </div>
          </>
        )}

        <div className="community-field-group prompt-modal-mcp-section">
          <div
            className="prompt-modal-mcp-header"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span className="community-field-label">OpenLanding + Webflow MCP config</span>
            <button
              type="button"
              className="community-secondary-btn prompt-modal-mcp-copy"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                minHeight: "32px",
                padding: "4px 10px",
                fontSize: "12px",
              }}
              onClick={handleCopyConfig}
              data-copied={copiedKind === "mcp"}
            >
              {copiedKind === "mcp" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              <span aria-live="polite">{copiedKind === "mcp" ? "Copied MCP config" : "Copy MCP config"}</span>
            </button>
          </div>
          <pre className="mcp-config-pre">
            <code>{OPENLANDING_MCP_CONFIG_JSON}</code>
          </pre>
        </div>

        {copyError && (
          <p className="copy-error" role="alert">
            {copyError}
          </p>
        )}

        <div className="community-dialog-actions" style={{ justifyContent: "space-between", alignItems: "center" }}>
          <Link href="/mcp" className="community-credit-link" onClick={onClose} style={{ fontSize: "13px" }}>
            Full MCP setup guide →
          </Link>
          <button type="button" className="community-secondary-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );

  if (mounted && typeof document !== "undefined" && document.body) {
    return createPortal(dialogNode, document.body);
  }
  return dialogNode;
}
