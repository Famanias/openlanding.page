"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Copy, DownloadSimple, Check, ThumbsUp, ThumbsDown, Info } from "@phosphor-icons/react/dist/ssr";
import type { GalleryTemplate } from "../data/categories";
import { AuthRequiredError, downloadStandalone, isLocalDownloadClient } from "../lib/download";
import { useAuth } from "./auth/AuthProvider";
import { templatePath } from "../../../lib/template-routing";
import { templateDetailPath } from "../../../lib/catalog-routes";
import { McpSetupDialog, type PromptCopyKind } from "./McpSetupDialog";

import type { VoteCounts, VoteDirection } from "../../../lib/votes/types";

const PROMPT_COPY_LABELS: Record<Exclude<PromptCopyKind, "mcp">, string> = {
  prompt: "Copied prompt",
  webflow: "Copied Webflow prompt",
  wordpress: "Copied WordPress prompt",
  elementor: "Copied Elementor prompt",
  shopify: "Copied Shopify prompt",
};

export interface TemplateCardProps {
  template: GalleryTemplate; isEager?: boolean; instantMotion?: boolean;
  counts?: VoteCounts; myVote?: VoteDirection; votesReady?: boolean; votesUnavailable?: boolean; votePending?: boolean;
  voteError?: string; onVote?: (dir: VoteDirection) => void; onRetryVotes?: () => void;
  downloadCount?: number; onDownloaded?: () => void;
}
export function TemplateCard({ template, isEager = false, instantMotion = false,
  counts, myVote, votesReady = false, votesUnavailable = false, votePending = false, voteError, onVote, onRetryVotes,
  downloadCount, onDownloaded }: TemplateCardProps) {
  const [copiedAction, setCopiedAction] = useState<PromptCopyKind | "template" | null>(null);
  const [copyError, setCopyError] = useState("");
  const [busy, setBusy] = useState(false);
  const [promptDialogOpen, setPromptDialogOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const attachPreviewImage = useCallback((img: HTMLImageElement | null) => {
    // A missing capture can fail before hydration attaches onError.
    if (img?.complete && img.naturalWidth === 0) setImageFailed(true);
  }, []);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!copiedAction) return;
    timerRef.current = setTimeout(() => setCopiedAction(null), 2000);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [copiedAction]);

  const { requireAuth, handleSessionExpired } = useAuth();

  const handleDownloadTemplate = async () => {
    const ok = await requireAuth({ kind: "html", id: template.slug, title: template.title });
    if (!ok) return;
    setCopyError("");
    setCopiedAction(null);
    setBusy(true);
    try {
      await downloadStandalone(template.slug);
      setCopiedAction("template");
      if (!isLocalDownloadClient()) onDownloaded?.();
    } catch (err) {
      if (err instanceof AuthRequiredError) {
        handleSessionExpired({ kind: "html", id: template.slug, title: template.title });
      } else {
        setCopyError("Couldn't download. Please try again.");
      }
    }
    finally { setBusy(false); }
  };

  const copiedPromptLabel =
    copiedAction && copiedAction !== "mcp" && copiedAction !== "template"
      ? PROMPT_COPY_LABELS[copiedAction]
      : null;
  const isPromptCopied = copiedPromptLabel !== null;
  const copyButtonLabel = copiedPromptLabel ?? "Copy prompt";

  return (
    <>
      <motion.article layout={reducedMotion || instantMotion ? false : "position"} initial={false}
        transition={{ type: "spring", stiffness: 350, damping: 32 }} className="template-card">
        <div className="template-preview aspect-video" data-kind="product">
          <a href={templatePath(template.slug)} target="_blank" rel="noopener noreferrer" tabIndex={0}
            aria-label={`Open live ${template.title} template in new tab`}>
            {/* Gallery captures show the top of each template. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={attachPreviewImage} src={imageFailed ? template.previewImage : `/gallery/${template.slug}.webp`}
              width={1600} height={900}
              onError={() => setImageFailed(true)} alt={`${template.title} preview`}
              loading={isEager ? "eager" : "lazy"} fetchPriority={isEager ? "high" : undefined}
              className="template-image" />

          </a>
          {template.model && <div className="model-tag"><span data-testid="model-tag">{template.model}</span></div>}
        </div>
        <div className="card-body">
          <div className="card-title-row">
            <h3><a href={templatePath(template.slug)} target="_blank" rel="noopener noreferrer">{template.title}</a></h3>
            <a href={templateDetailPath(template.slug)} className="card-details-link" aria-label={`Details: ${template.title} landing page template`} title="Details">
              <Info size={16} aria-hidden="true" />
            </a>
            <div className="card-copy-menu-wrap" style={{ display: "inline-flex", flexShrink: 0 }}>
              <button type="button" onClick={() => setPromptDialogOpen(true)} aria-live="polite"
                aria-label={copyButtonLabel} aria-haspopup="dialog" aria-expanded={promptDialogOpen}
                title="Copy prompt" data-copied={isPromptCopied} className="card-action-btn">
                <span className="copy-icon-stack" aria-hidden="true">
                  <Copy className="copy-icon-default" size={16} />
                  <Check className="copy-icon-success" size={16} />
                </span>
              </button>
            </div>
            <button type="button" onClick={handleDownloadTemplate} aria-live="polite" aria-label={copiedAction === "template" ? "Downloaded HTML" : "Download HTML"}
              aria-description={template.hasDownload ? undefined : "The standalone HTML export is coming soon."}
              title={!template.hasDownload ? "HTML coming soon" : copiedAction === "template" ? "Downloaded HTML" : downloadCount ? `Download HTML (${downloadCount})` : "Download HTML"}
              disabled={busy || !template.hasDownload} aria-busy={busy} data-copied={copiedAction === "template"} className="card-action-btn">
              <span className="copy-icon-stack" aria-hidden="true">
                <DownloadSimple className="copy-icon-default" size={16} />
                <Check className="copy-icon-success" size={16} />
                <span className="copy-spinner" />
              </span>
              {template.hasDownload && typeof downloadCount === "number" && downloadCount > 0 && (
                <span className="download-count-badge" data-has-downloads="true" aria-hidden="true">
                  {downloadCount}
                </span>
              )}
            </button>
          </div>
          <div className="card-votes" role="group" aria-label={`Rate ${template.title}`} aria-busy={votePending}>
            {(["up", "down"] as const).map((dir) => {
              const selected = myVote === dir;
              const Icon = dir === "up" ? ThumbsUp : ThumbsDown;
              const action = dir === "up" ? "Like" : "Dislike";
              // Unknown is not zero: show a dash until the counts have loaded.
              const total = counts ? ` (${counts[dir]})` : "";
              const disabled = Boolean(myVote && !selected) || votePending || (!votesReady && !votesUnavailable);
              return <button key={dir} type="button" className="card-vote-btn"
                disabled={disabled} aria-disabled={disabled}
                aria-pressed={selected} onClick={() => (votesUnavailable && !votesReady ? onRetryVotes?.() : onVote?.(dir))}
                aria-label={votesUnavailable && !votesReady ? `Retry loading votes to ${action.toLowerCase()} ${template.title}` : selected ? `Remove your ${dir === "up" ? "like" : "dislike"} for ${template.title}${total}` : `${action} ${template.title}${total}`}
                title={votesUnavailable && !votesReady ? "Voting unavailable — click to retry" : selected ? `Remove your ${dir === "up" ? "like" : "dislike"}` : myVote ? "Remove your current vote to choose again" : `${action} this template`}>
                <Icon size={16} weight={selected ? "fill" : "regular"} aria-hidden="true" />
                {counts && counts[dir] > 0 && <span aria-live="polite" aria-atomic="true">{counts[dir]}</span>}
              </button>;
            })}
            {myVote && <span className="vote-final">Click again to remove</span>}
          </div>
          {voteError && <p className="copy-error" role="alert">{voteError}</p>}
          {copyError && <p className="copy-error" role="alert">{copyError}</p>}
        </div>
      </motion.article>
      {promptDialogOpen && (
        <McpSetupDialog
          open={promptDialogOpen}
          onClose={() => setPromptDialogOpen(false)}
          template={template}
          onCopied={(kind) => setCopiedAction(kind)}
        />
      )}
    </>
  );
}
