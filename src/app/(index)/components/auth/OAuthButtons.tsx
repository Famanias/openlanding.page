"use client";

import { useState } from "react";
import { GithubLogo } from "@phosphor-icons/react";
import type { AuthProviderId } from "../../../../lib/auth/types";

export interface OAuthButtonsProps {
  next: string;
  dl: string | null;
  providers: { google: boolean; github: boolean };
}

function buildProviderHref(
  provider: AuthProviderId,
  next: string,
  dl: string | null,
): string {
  const params = new URLSearchParams();
  params.set("next", next);
  if (dl) {
    params.set("dl", dl);
  }
  return `/api/auth/${provider}?${params.toString()}`;
}

export function OAuthButtons({ next, dl, providers }: OAuthButtonsProps) {
  const [pendingProvider, setPendingProvider] = useState<AuthProviderId | null>(
    null,
  );

  const googleHref = buildProviderHref("google", next, dl);
  const githubHref = buildProviderHref("github", next, dl);

  return (
    <div className="auth-oauth-stack">
      {providers.google ? (
        <a
          href={googleHref}
          className="auth-oauth-btn auth-oauth-btn--google"
          aria-disabled={pendingProvider !== null ? "true" : undefined}
          onClick={(e) => {
            if (pendingProvider !== null) {
              e.preventDefault();
              return;
            }
            setPendingProvider("google");
          }}
        >
          {pendingProvider === "google" ? (
            <span className="auth-spinner" aria-hidden="true" />
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              aria-hidden="true"
              className="auth-google-icon"
            >
              <path
                fill="#4285F4"
                d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
              />
              <path
                fill="#34A853"
                d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
              />
              <path
                fill="#FBBC05"
                d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
              />
              <path
                fill="#EA4335"
                d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
              />
            </svg>
          )}
          <span>
            {pendingProvider === "google"
              ? "Redirecting to Google…"
              : "Continue with Google"}
          </span>
        </a>
      ) : (
        <button
          type="button"
          disabled
          title="Not configured in this environment"
          className="auth-oauth-btn auth-oauth-btn--google auth-oauth-btn--disabled"
        >
          <span>Continue with Google</span>
          <span className="auth-oauth-hint">Not configured</span>
        </button>
      )}

      {providers.github ? (
        <a
          href={githubHref}
          className="auth-oauth-btn auth-oauth-btn--github"
          aria-disabled={pendingProvider !== null ? "true" : undefined}
          onClick={(e) => {
            if (pendingProvider !== null) {
              e.preventDefault();
              return;
            }
            setPendingProvider("github");
          }}
        >
          {pendingProvider === "github" ? (
            <span className="auth-spinner" aria-hidden="true" />
          ) : (
            <GithubLogo size={18} weight="bold" aria-hidden="true" />
          )}
          <span>
            {pendingProvider === "github"
              ? "Redirecting to GitHub…"
              : "Continue with GitHub"}
          </span>
        </a>
      ) : (
        <button
          type="button"
          disabled
          title="Not configured in this environment"
          className="auth-oauth-btn auth-oauth-btn--github auth-oauth-btn--disabled"
        >
          <GithubLogo size={18} weight="bold" aria-hidden="true" />
          <span>Continue with GitHub</span>
          <span className="auth-oauth-hint">Not configured</span>
        </button>
      )}
    </div>
  );
}
