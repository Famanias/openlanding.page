"use client";

import { useEffect, useId, useRef } from "react";
import { DownloadSimple, X } from "@phosphor-icons/react";
import Link from "next/link";
import {
  resolveDownloadTarget,
  serializeDownloadAction,
} from "../../../../lib/auth/redirect";
import type { DownloadAction } from "../../../../lib/auth/types";
import { OAuthButtons } from "./OAuthButtons";

export interface AuthModalProps {
  open: boolean;
  action?: DownloadAction | null;
  reason?: "download" | "expired" | "manual";
  next: string;
  providers: { google: boolean; github: boolean };
  onClose: () => void;
}

export function AuthModal({
  open,
  action = null,
  reason = "manual",
  next,
  providers,
  onClose,
}: AuthModalProps) {
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    if (dialog) {
      const firstFocusable = dialog.querySelector<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      firstFocusable?.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "Tab" && dialog) {
        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const dl = action ? serializeDownloadAction(action) : null;
  const target = action
    ? resolveDownloadTarget(
        action,
        process.env.NEXT_PUBLIC_COMMUNITY_API_URL,
      )
    : null;

  const heading = action?.title
    ? `Sign in to download ${action.title}`
    : "Sign in to openlandingpage";

  return (
    <div
      className="auth-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="auth-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
      >
        <div className="auth-modal-header">
          <div className="auth-modal-title-group">
            <span className="auth-modal-icon" aria-hidden="true">
              <DownloadSimple size={16} weight="bold" />
            </span>
            <h2 id={titleId} className="auth-modal-title">
              {heading}
            </h2>
          </div>
          <button
            type="button"
            className="auth-modal-close"
            onClick={onClose}
            aria-label="Close sign-in dialog"
          >
            <X size={16} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <p id={descId} className="auth-modal-subtitle">
          100% free, MIT-licensed. One-click sign-in unlocks standalone HTML,
          WordPress, Elementor, and Shopify downloads.
        </p>

        {target && (
          <div className="auth-file-chip">
            <span className="auth-file-dot" aria-hidden="true" />
            <span className="auth-file-name">{target.filename}</span>
            <span className="auth-file-license">MIT License</span>
          </div>
        )}

        {reason === "expired" && (
          <div className="auth-alert-error" role="alert">
            Your session expired. Sign in again to continue downloading.
          </div>
        )}

        <OAuthButtons next={next} dl={dl} providers={providers} />

        <p className="auth-modal-footer">
          No spam, no paywalls. Signing in stores your basic profile and
          download history to keep templates free.{" "}
          <Link href="/community-privacy" onClick={onClose}>
            Privacy
          </Link>{" "}
          ·{" "}
          <Link href="/community-terms" onClick={onClose}>
            Terms
          </Link>
        </p>
      </div>
    </div>
  );
}
