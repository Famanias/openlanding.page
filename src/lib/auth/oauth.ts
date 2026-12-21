import type { AuthProviderId, AuthUser } from "./types";

function encodeBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function encodeHex(bytes: Uint8Array): string {
  let hex = "";
  for (let i = 0; i < bytes.length; i += 1) {
    hex += bytes[i].toString(16).padStart(2, "0");
  }
  return hex;
}

export function getRequestOrigin(request: Request): string {
  const requestUrl = new URL(request.url);
  const forwardedHost = request.headers
    .get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim();
  const forwardedProto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();

  if (forwardedHost) {
    const proto = forwardedProto || requestUrl.protocol.replace(/:$/, "");
    try {
      return new URL(`${proto}://${forwardedHost}`).origin;
    } catch {
      return requestUrl.origin;
    }
  }

  return requestUrl.origin;
}

export function getAuthBaseUrl(request: Request): string {
  const configured = process.env.AUTH_URL?.trim().replace(/\/+$/, "");
  if (configured) {
    return configured;
  }
  return getRequestOrigin(request);
}

export function getCanonicalAuthRedirectUrl(request: Request): string | null {
  let authBaseUrl: URL;
  try {
    authBaseUrl = new URL(getAuthBaseUrl(request));
  } catch {
    return null;
  }

  if (authBaseUrl.protocol !== "http:" && authBaseUrl.protocol !== "https:") {
    return null;
  }

  if (authBaseUrl.origin === getRequestOrigin(request)) {
    return null;
  }

  const requestUrl = new URL(request.url);
  return `${authBaseUrl.origin}${requestUrl.pathname}${requestUrl.search}`;
}

export function getConfiguredProviders(): { google: boolean; github: boolean } {
  return {
    google: Boolean(
      process.env.GOOGLE_CLIENT_ID?.trim() &&
        process.env.GOOGLE_CLIENT_SECRET?.trim(),
    ),
    github: Boolean(
      process.env.GITHUB_CLIENT_ID?.trim() &&
        process.env.GITHUB_CLIENT_SECRET?.trim(),
    ),
  };
}

export function getProviderCredentials(provider: AuthProviderId): {
  clientId: string;
  clientSecret: string;
} | null {
  if (provider === "google") {
    const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
    return clientId && clientSecret ? { clientId, clientSecret } : null;
  }
  const clientId = process.env.GITHUB_CLIENT_ID?.trim();
  const clientSecret = process.env.GITHUB_CLIENT_SECRET?.trim();
  return clientId && clientSecret ? { clientId, clientSecret } : null;
}

export async function generatePkcePair(): Promise<{
  codeVerifier: string;
  codeChallenge: string;
}> {
  const randomBytes = new Uint8Array(32);
  globalThis.crypto.getRandomValues(randomBytes);
  const codeVerifier = encodeBase64Url(randomBytes);
  const digest = await globalThis.crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(codeVerifier),
  );
  const codeChallenge = encodeBase64Url(new Uint8Array(digest));
  return { codeVerifier, codeChallenge };
}

export function generateOAuthState(): string {
  const randomBytes = new Uint8Array(32);
  globalThis.crypto.getRandomValues(randomBytes);
  return encodeHex(randomBytes);
}

export function buildGoogleAuthorizeUrl({
  clientId,
  redirectUri,
  state,
  codeChallenge,
}: {
  clientId: string;
  redirectUri: string;
  state: string;
  codeChallenge: string;
}): string {
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "openid email profile");
  url.searchParams.set("state", state);
  url.searchParams.set("code_challenge", codeChallenge);
  url.searchParams.set("code_challenge_method", "S256");
  url.searchParams.set("prompt", "select_account");
  return url.toString();
}

export function buildGitHubAuthorizeUrl({
  clientId,
  redirectUri,
  state,
  codeChallenge,
}: {
  clientId: string;
  redirectUri: string;
  state: string;
  codeChallenge: string;
}): string {
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("scope", "read:user user:email");
  url.searchParams.set("state", state);
  url.searchParams.set("code_challenge", codeChallenge);
  url.searchParams.set("code_challenge_method", "S256");
  return url.toString();
}

function sanitizeAvatarUrl(
  raw: unknown,
  allowedHostSuffix: string,
): string | null {
  if (typeof raw !== "string" || !raw) {
    return null;
  }
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === allowedHostSuffix ||
      host.endsWith(`.${allowedHostSuffix}`)
    ) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export async function exchangeGoogleCode({
  code,
  codeVerifier,
  redirectUri,
  fetchImpl = fetch,
}: {
  code: string;
  codeVerifier: string;
  redirectUri: string;
  fetchImpl?: typeof fetch;
}): Promise<AuthUser> {
  const creds = getProviderCredentials("google");
  if (!creds) {
    throw new Error("Google OAuth credentials are not configured.");
  }

  const tokenRes = await fetchImpl("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: creds.clientId,
      client_secret: creds.clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
      code_verifier: codeVerifier,
    }).toString(),
  });

  if (!tokenRes.ok) {
    throw new Error(`Google token exchange failed (${tokenRes.status}).`);
  }

  const tokenData = (await tokenRes.json()) as { access_token?: string };
  if (!tokenData.access_token) {
    throw new Error("Google token response missing access_token.");
  }

  const profileRes = await fetchImpl(
    "https://openidconnect.googleapis.com/v1/userinfo",
    {
      headers: {
        authorization: `Bearer ${tokenData.access_token}`,
      },
    },
  );
  if (!profileRes.ok) {
    throw new Error(`Google userinfo request failed (${profileRes.status}).`);
  }

  const profile = (await profileRes.json()) as {
    sub?: unknown;
    name?: unknown;
    email?: unknown;
    email_verified?: unknown;
    picture?: unknown;
  };
  if (typeof profile.sub !== "string" || !profile.sub) {
    throw new Error("Google userinfo missing sub.");
  }

  const email =
    profile.email_verified !== false &&
    typeof profile.email === "string" &&
    profile.email
      ? profile.email
      : null;
  const name =
    typeof profile.name === "string" && profile.name.trim()
      ? profile.name.trim()
      : email ?? "Member";

  return {
    id: `google:${profile.sub}`,
    provider: "google",
    name,
    email,
    avatarUrl: sanitizeAvatarUrl(profile.picture, "googleusercontent.com"),
  };
}

export async function exchangeGitHubCode({
  code,
  codeVerifier,
  redirectUri,
  fetchImpl = fetch,
}: {
  code: string;
  codeVerifier: string;
  redirectUri: string;
  fetchImpl?: typeof fetch;
}): Promise<AuthUser> {
  const creds = getProviderCredentials("github");
  if (!creds) {
    throw new Error("GitHub OAuth credentials are not configured.");
  }

  const tokenRes = await fetchImpl(
    "https://github.com/login/oauth/access_token",
    {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: creds.clientId,
        client_secret: creds.clientSecret,
        code,
        redirect_uri: redirectUri,
        code_verifier: codeVerifier,
      }).toString(),
    },
  );

  if (!tokenRes.ok) {
    throw new Error(`GitHub token exchange failed (${tokenRes.status}).`);
  }

  const tokenData = (await tokenRes.json()) as { access_token?: string };
  if (!tokenData.access_token) {
    throw new Error("GitHub token response missing access_token.");
  }

  const ghHeaders = {
    authorization: `Bearer ${tokenData.access_token}`,
    accept: "application/vnd.github+json",
    "user-agent": "openlanding.page",
  };

  const userRes = await fetchImpl("https://api.github.com/user", {
    headers: ghHeaders,
  });
  if (!userRes.ok) {
    throw new Error(`GitHub user request failed (${userRes.status}).`);
  }

  const user = (await userRes.json()) as {
    id?: unknown;
    login?: unknown;
    name?: unknown;
    email?: unknown;
    avatar_url?: unknown;
  };
  if (typeof user.id !== "number" && typeof user.id !== "string") {
    throw new Error("GitHub user response missing id.");
  }

  const rawUserEmail =
    typeof user.email === "string" && user.email ? user.email : null;
  let email: string | null = null;

  const emailsRes = await fetchImpl("https://api.github.com/user/emails", {
    headers: ghHeaders,
  });
  if (emailsRes.ok) {
    const emails = (await emailsRes.json()) as Array<{
      email?: unknown;
      primary?: unknown;
      verified?: unknown;
    }>;
    if (Array.isArray(emails)) {
      const primaryVerified = emails.find(
        (item) =>
          item.primary === true &&
          item.verified === true &&
          typeof item.email === "string",
      );
      const firstVerified = emails.find(
        (item) => item.verified === true && typeof item.email === "string",
      );
      const picked = primaryVerified ?? firstVerified;
      email = typeof picked?.email === "string" ? picked.email : null;
    }
  } else {
    email = rawUserEmail;
  }

  const login =
    typeof user.login === "string" && user.login.trim()
      ? user.login.trim()
      : "Member";
  const name =
    typeof user.name === "string" && user.name.trim()
      ? user.name.trim()
      : login;

  return {
    id: `github:${String(user.id)}`,
    provider: "github",
    name,
    email,
    avatarUrl: sanitizeAvatarUrl(user.avatar_url, "avatars.githubusercontent.com"),
  };
}
