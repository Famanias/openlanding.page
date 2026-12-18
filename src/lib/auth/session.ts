import type {
  AuthProviderId,
  AuthUser,
  OAuthStatePayload,
  SessionPayload,
} from "./types";

export const SESSION_COOKIE_NAME = "olp_session";
export const OAUTH_STATE_COOKIE_NAME = "olp_oauth_state";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days
export const OAUTH_STATE_TTL_SECONDS = 60 * 10; // 10 minutes

export const PRIVATE_AUTH_HEADERS = {
  "cache-control": "private, no-store",
  vary: "Cookie",
  "x-content-type-options": "nosniff",
  "x-robots-tag": "noindex, nofollow",
} as const;

const DEV_FALLBACK_SECRET = "openlanding-dev-auth-session-secret-32-bytes";
let warnedDevFallback = false;

function encodeBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodeBase64Url(value: string): Uint8Array | null {
  if (!value || !/^[A-Za-z0-9_-]+$/.test(value)) {
    return null;
  }
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (value.length % 4)) % 4);
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  const keyBytes = new TextEncoder().encode(secret);
  return globalThis.crypto.subtle.importKey(
    "raw",
    keyBytes,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

export function getAuthSessionSecret(): string {
  const configured = process.env.AUTH_SESSION_SECRET?.trim();
  if (configured) {
    if (new TextEncoder().encode(configured).length < 32) {
      throw new Error("AUTH_SESSION_SECRET must be at least 32 UTF-8 bytes.");
    }
    return configured;
  }

  const isProdRuntime =
    Boolean(process.env.VERCEL) ||
    (process.env.NODE_ENV === "production" &&
      process.env.AUTH_ALLOW_DEV_SECRET !== "1");

  if (isProdRuntime) {
    throw new Error(
      "AUTH_SESSION_SECRET is required in production and must be at least 32 UTF-8 bytes.",
    );
  }

  const votesSecret = process.env.VOTES_HMAC_SECRET?.trim();
  if (votesSecret && new TextEncoder().encode(votesSecret).length >= 32) {
    return votesSecret;
  }

  if (!warnedDevFallback) {
    warnedDevFallback = true;
    console.warn(
      "[auth] AUTH_SESSION_SECRET is not set; using local development fallback secret.",
    );
  }
  return DEV_FALLBACK_SECRET;
}

export async function signSignedToken<T extends object>(
  payload: T,
  secret: string,
): Promise<string> {
  const encodedPayload = encodeBase64Url(
    new TextEncoder().encode(JSON.stringify(payload)),
  );
  const signingInput = `v1.${encodedPayload}`;
  const key = await importHmacKey(secret);
  const signature = await globalThis.crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(signingInput),
  );
  return `${signingInput}.${encodeBase64Url(new Uint8Array(signature))}`;
}

export async function verifySignedToken<
  T extends { v?: number; exp?: number },
>(
  token: string | undefined,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): Promise<T | null> {
  if (!token || typeof token !== "string") {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") {
    return null;
  }

  const [, encodedPayload, encodedSignature] = parts;
  const signatureBytes = decodeBase64Url(encodedSignature);
  const payloadBytes = decodeBase64Url(encodedPayload);
  if (!signatureBytes || !payloadBytes) {
    return null;
  }

  const key = await importHmacKey(secret);
  const signingInput = `v1.${encodedPayload}`;
  const valid = await globalThis.crypto.subtle.verify(
    "HMAC",
    key,
    signatureBytes.buffer.slice(
      signatureBytes.byteOffset,
      signatureBytes.byteOffset + signatureBytes.byteLength,
    ) as ArrayBuffer,
    new TextEncoder().encode(signingInput),
  );
  if (!valid) {
    return null;
  }

  try {
    const parsed = JSON.parse(new TextDecoder().decode(payloadBytes)) as T;
    if (!parsed || typeof parsed !== "object" || parsed.v !== 1) {
      return null;
    }
    if (typeof parsed.exp !== "number" || parsed.exp <= nowSeconds) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function signSessionToken(
  user: AuthUser,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): Promise<string> {
  const payload: SessionPayload = {
    v: 1,
    sub: user.id,
    provider: user.provider,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl,
    iat: nowSeconds,
    exp: nowSeconds + SESSION_TTL_SECONDS,
  };
  return signSignedToken(payload, secret);
}

function isValidProvider(value: unknown): value is AuthProviderId {
  return value === "google" || value === "github";
}

export async function verifySessionToken(
  token: string | undefined,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): Promise<AuthUser | null> {
  const payload = await verifySignedToken<SessionPayload>(
    token,
    secret,
    nowSeconds,
  );
  if (!payload) {
    return null;
  }
  if (
    typeof payload.sub !== "string" ||
    !payload.sub ||
    !isValidProvider(payload.provider) ||
    typeof payload.name !== "string" ||
    !payload.name
  ) {
    return null;
  }
  return {
    id: payload.sub,
    provider: payload.provider,
    name: payload.name,
    email: typeof payload.email === "string" ? payload.email : null,
    avatarUrl: typeof payload.avatarUrl === "string" ? payload.avatarUrl : null,
  };
}

export async function signOAuthStateToken(
  payload: OAuthStatePayload,
  secret: string,
): Promise<string> {
  return signSignedToken(payload, secret);
}

export async function verifyOAuthStateToken(
  token: string | undefined,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): Promise<OAuthStatePayload | null> {
  const payload = await verifySignedToken<OAuthStatePayload>(
    token,
    secret,
    nowSeconds,
  );
  if (!payload) {
    return null;
  }
  if (
    !isValidProvider(payload.provider) ||
    typeof payload.state !== "string" ||
    !payload.state ||
    typeof payload.codeVerifier !== "string" ||
    !payload.codeVerifier ||
    typeof payload.next !== "string"
  ) {
    return null;
  }
  return payload;
}

export function readCookieFromHeader(
  cookieHeader: string | null,
  name: string,
): string | undefined {
  if (!cookieHeader) {
    return undefined;
  }
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const eqIndex = pair.indexOf("=");
    if (eqIndex === -1) {
      continue;
    }
    const key = pair.slice(0, eqIndex).trim();
    if (key === name) {
      const rawValue = pair.slice(eqIndex + 1).trim();
      try {
        return decodeURIComponent(rawValue);
      } catch {
        return rawValue;
      }
    }
  }
  return undefined;
}

export async function getRequestSession(
  request: Request,
): Promise<AuthUser | null> {
  const secret = getAuthSessionSecret();
  const token = readCookieFromHeader(
    request.headers.get("cookie"),
    SESSION_COOKIE_NAME,
  );
  if (!token) {
    return null;
  }
  return verifySessionToken(token, secret);
}

export function isSecureCookieRequest(request: Request): boolean {
  if (process.env.VERCEL === "1") {
    return true;
  }
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedProto?.split(",")[0]?.trim() === "https") {
    return true;
  }
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

export function buildSessionCookieOptions(request: Request) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isSecureCookieRequest(request),
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

export function buildOAuthStateCookieOptions(request: Request) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isSecureCookieRequest(request),
    path: "/api/auth",
    maxAge: OAUTH_STATE_TTL_SECONDS,
  };
}
