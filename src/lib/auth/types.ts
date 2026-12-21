import type { CompactAttributionSnapshot } from "../analytics/utm-attribution";

export type AuthProviderId = "google" | "github";

export interface AuthUser {
  id: string;
  provider: AuthProviderId;
  name: string;
  email: string | null;
  avatarUrl: string | null;
}

export interface SessionPayload {
  v: 1;
  sub: string;
  provider: AuthProviderId;
  name: string;
  email: string | null;
  avatarUrl: string | null;
  iat: number;
  exp: number;
}

export interface OAuthStatePayload {
  v: 1;
  provider: AuthProviderId;
  state: string;
  codeVerifier: string;
  next: string;
  dl: string | null;
  attr?: CompactAttributionSnapshot | null;
  iat: number;
  exp: number;
}

export type DownloadActionKind =
  | "html"
  | "wp-theme"
  | "elementor"
  | "shopify"
  | "community";

export interface DownloadAction {
  kind: DownloadActionKind;
  id: string;
  title?: string;
}

export interface SessionResponse {
  authenticated: boolean;
  user: AuthUser | null;
  providers: {
    google: boolean;
    github: boolean;
  };
}
