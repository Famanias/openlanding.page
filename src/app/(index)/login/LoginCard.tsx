"use client";

import Link from "next/link";
import { DownloadSimple } from "@phosphor-icons/react";
import {
  resolveDownloadTarget,
  serializeDownloadAction,
} from "../../../lib/auth/redirect";
import type { DownloadAction } from "../../../lib/auth/types";
import { OAuthButtons } from "../components/auth/OAuthButtons";
import { useAuth } from "../components/auth/AuthProvider";

const ERROR_MESSAGES: Record<string, string> = {
  access_denied: "Sign-in was cancelled. Choose a provider below to continue.",
  invalid_state: "Your sign-in session expired or did not match. Please try again.",
  oauth_failed: "We couldn't complete sign-in with that provider. Please try again.",
  unavailable: "Sign-in and downloads are temporarily unavailable. Templates and prompts still work.",
  provider_unconfigured: "This sign-in provider is not configured in this environment.",
};

export interface LoginCardProps {
  next: string;
  action: DownloadAction | null;
  error: string | null;
}

export function LoginCard({ next, action, error }: LoginCardProps) {
  const { status, user, providers, logout } = useAuth();
  const dl = action ? serializeDownloadAction(action) : null;
  const target = action
    ? resolveDownloadTarget(action, process.env.NEXT_PUBLIC_COMMUNITY_API_URL)
    : null;
  const errorMessage = error ? ERROR_MESSAGES[error] ?? ERROR_MESSAGES.oauth_failed : null;

  return (
    <div className="auth-modal-card">
      <div className="auth-modal-header">
        <div className="auth-modal-title-group">
          <span className="auth-modal-icon" aria-hidden="true">
            <DownloadSimple size={16} weight="bold" />
          </span>
          <h1 className="auth-modal-title">
            {action?.title
              ? `Sign in to download ${action.title}`
              : "Sign in to openlandingpage"}
          </h1>
        </div>
      </div>

      <p className="auth-modal-subtitle">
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

      {errorMessage && (
        <div className="auth-alert-error" role="alert">
          {errorMessage}
        </div>
      )}

      {status === "authenticated" && user ? (
        <div className="auth-oauth-stack">
          <div className="auth-file-chip">
            <span className="auth-file-dot" aria-hidden="true" />
            <span className="auth-file-name">Signed in as {user.name}</span>
          </div>
          {target ? (
            <a
              href={target.href}
              download={target.filename}
              className="auth-oauth-btn auth-oauth-btn--google"
            >
              Download {target.filename}
            </a>
          ) : (
            <Link href={next} className="auth-oauth-btn auth-oauth-btn--google">
              Continue to gallery
            </Link>
          )}
          <button
            type="button"
            onClick={() => void logout()}
            className="auth-oauth-btn auth-oauth-btn--github"
          >
            Sign out
          </button>
        </div>
      ) : (
        <OAuthButtons next={next} dl={dl} providers={providers} />
      )}

      <p className="auth-modal-footer">
        No spam, no paywalls. Signing in stores your basic profile and download
        history to keep templates free. <Link href="/privacy">Privacy</Link> ·{" "}
        <Link href="/terms">Terms</Link>
      </p>
    </div>
  );
}
