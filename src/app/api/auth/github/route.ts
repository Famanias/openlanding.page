import { NextResponse } from "next/server";
import { TEMPLATES } from "../../../(index)/data/templates";
import { extractAttributionForOAuthStart } from "../../../../lib/analytics/utm-attribution";
import {
  buildGitHubAuthorizeUrl,
  generateOAuthState,
  generatePkcePair,
  getAuthBaseUrl,
  getCanonicalAuthRedirectUrl,
  getProviderCredentials,
} from "../../../../lib/auth/oauth";
import {
  parseDownloadAction,
  sanitizeNextPath,
  serializeDownloadAction,
} from "../../../../lib/auth/redirect";
import {
  buildOAuthStateCookieOptions,
  getAuthSessionSecret,
  OAUTH_STATE_COOKIE_NAME,
  OAUTH_STATE_TTL_SECONDS,
  PRIVATE_AUTH_HEADERS,
  signOAuthStateToken,
} from "../../../../lib/auth/session";

const KNOWN_SLUGS = new Set(TEMPLATES.map((t) => t.slug));

export async function GET(request: Request) {
  const canonicalStartUrl = getCanonicalAuthRedirectUrl(request);
  if (canonicalStartUrl) {
    return NextResponse.redirect(canonicalStartUrl, {
      status: 302,
      headers: PRIVATE_AUTH_HEADERS,
    });
  }

  const url = new URL(request.url);
  const next = sanitizeNextPath(url.searchParams.get("next"), "/");
  const parsedDl = parseDownloadAction(url.searchParams.get("dl"), KNOWN_SLUGS);
  const dl = parsedDl ? serializeDownloadAction(parsedDl) : null;

  const creds = getProviderCredentials("github");
  if (!creds) {
    const loginUrl = new URL("/login", url.origin);
    loginUrl.searchParams.set("error", "provider_unconfigured");
    loginUrl.searchParams.set("next", next);
    if (dl) loginUrl.searchParams.set("dl", dl);
    return NextResponse.redirect(loginUrl, {
      status: 302,
      headers: PRIVATE_AUTH_HEADERS,
    });
  }

  const state = generateOAuthState();
  const { codeVerifier, codeChallenge } = await generatePkcePair();
  const now = Math.floor(Date.now() / 1000);
  const token = await signOAuthStateToken(
    {
      v: 1,
      provider: "github",
      state,
      codeVerifier,
      next,
      dl,
      attr: extractAttributionForOAuthStart(request, next),
      iat: now,
      exp: now + OAUTH_STATE_TTL_SECONDS,
    },
    getAuthSessionSecret(),
  );

  const redirectUri = `${getAuthBaseUrl(request)}/api/auth/github/callback`;
  const authorizeUrl = buildGitHubAuthorizeUrl({
    clientId: creds.clientId,
    redirectUri,
    state,
    codeChallenge,
  });

  const response = NextResponse.redirect(authorizeUrl, {
    status: 302,
    headers: PRIVATE_AUTH_HEADERS,
  });
  response.cookies.set(
    OAUTH_STATE_COOKIE_NAME,
    token,
    buildOAuthStateCookieOptions(request),
  );
  return response;
}
