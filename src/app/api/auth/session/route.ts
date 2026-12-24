import { NextResponse } from "next/server";
import { SIGNED_IN_HINT } from "../../../../lib/auth/hint-cookies";
import { getConfiguredProviders } from "../../../../lib/auth/oauth";
import {
  buildSessionCookieOptions,
  getRequestSession,
  PRIVATE_AUTH_HEADERS,
  readCookieFromHeader,
  SESSION_COOKIE_NAME,
} from "../../../../lib/auth/session";
import type { SessionResponse } from "../../../../lib/auth/types";

export async function GET(request: Request) {
  let user = null;
  let stale: string[] = [];
  try {
    user = await getRequestSession(request);
    if (!user) {
      stale = [SESSION_COOKIE_NAME, SIGNED_IN_HINT].filter(
        (name) => readCookieFromHeader(request.headers.get("cookie"), name) !== undefined,
      );
    }
  } catch {
    // The session was never checked (e.g. missing secret), so keep the cookies: a server fault must not sign people out.
  }

  const body: SessionResponse = {
    authenticated: Boolean(user),
    user,
    providers: getConfiguredProviders(),
  };

  const response = NextResponse.json(body, {
    status: 200,
    headers: PRIVATE_AUTH_HEADERS,
  });
  if (user && readCookieFromHeader(request.headers.get("cookie"), SIGNED_IN_HINT) === undefined) {
    response.cookies.set(SIGNED_IN_HINT, "1", { ...buildSessionCookieOptions(request), httpOnly: false });
  }
  for (const name of stale) {
    response.cookies.set(name, "", { ...buildSessionCookieOptions(request), maxAge: 0 });
  }
  return response;
}
