import { NextResponse } from "next/server";
import { exchangeGoogleCode, getAuthBaseUrl } from "../../../../../lib/auth/oauth";
import { SIGNED_IN_HINT } from "../../../../../lib/auth/hint-cookies";
import { persistOAuthCallbackSafe } from "../../../../../lib/db/users-downloads";
import { appendDownloadResumeParam } from "../../../../../lib/auth/redirect";
import {
  buildOAuthStateCookieOptions,
  buildSessionCookieOptions,
  getAuthSessionSecret,
  OAUTH_STATE_COOKIE_NAME,
  PRIVATE_AUTH_HEADERS,
  readCookieFromHeader,
  SESSION_COOKIE_NAME,
  signSessionToken,
  verifyOAuthStateToken,
} from "../../../../../lib/auth/session";

function clearOAuthCookie(response: NextResponse, request: Request) {
  response.cookies.set(OAUTH_STATE_COOKIE_NAME, "", {
    ...buildOAuthStateCookieOptions(request),
    maxAge: 0,
  });
}

function redirectToLoginError(
  request: Request,
  error: string,
  next?: string,
  dl?: string | null,
) {
  const loginUrl = new URL("/login", new URL(request.url).origin);
  loginUrl.searchParams.set("error", error);
  if (next) loginUrl.searchParams.set("next", next);
  if (dl) loginUrl.searchParams.set("dl", dl);
  const response = NextResponse.redirect(loginUrl, {
    status: 302,
    headers: PRIVATE_AUTH_HEADERS,
  });
  clearOAuthCookie(response, request);
  return response;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const secret = getAuthSessionSecret();
  const stateCookie = readCookieFromHeader(
    request.headers.get("cookie"),
    OAUTH_STATE_COOKIE_NAME,
  );
  const oauthState = await verifyOAuthStateToken(stateCookie, secret);

  const oauthError = url.searchParams.get("error");
  if (oauthError) {
    const code =
      oauthError === "access_denied" ? "access_denied" : "oauth_failed";
    return redirectToLoginError(
      request,
      code,
      oauthState?.next,
      oauthState?.dl,
    );
  }

  const code = url.searchParams.get("code");
  const stateParam = url.searchParams.get("state");
  if (
    !oauthState ||
    oauthState.provider !== "google" ||
    !code ||
    !stateParam ||
    stateParam !== oauthState.state
  ) {
    return redirectToLoginError(request, "invalid_state");
  }

  try {
    const redirectUri = `${getAuthBaseUrl(request)}/api/auth/google/callback`;
    const user = await exchangeGoogleCode({
      code,
      codeVerifier: oauthState.codeVerifier,
      redirectUri,
    });
    try {
      await persistOAuthCallbackSafe(request, user, oauthState.attr);
    } catch {
      // Defense-in-depth: persistence failures must never block OAuth login.
    }
    const sessionToken = await signSessionToken(user, secret);
    const resumePath = appendDownloadResumeParam(oauthState.next, oauthState.dl);
    const response = NextResponse.redirect(
      new URL(resumePath, url.origin),
      { status: 302, headers: PRIVATE_AUTH_HEADERS },
    );
    clearOAuthCookie(response, request);
    response.cookies.set(
      SESSION_COOKIE_NAME,
      sessionToken,
      buildSessionCookieOptions(request),
    );
    // Also set by a next.config.ts header rule; repeated here so new sign-ins never depend on it.
    response.cookies.set(SIGNED_IN_HINT, "1", {
      ...buildSessionCookieOptions(request),
      httpOnly: false,
    });
    return response;
  } catch {
    return redirectToLoginError(
      request,
      "oauth_failed",
      oauthState.next,
      oauthState.dl,
    );
  }
}
