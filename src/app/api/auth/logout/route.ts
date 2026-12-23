import { NextResponse, type NextRequest } from "next/server";
import { SIGNED_IN_HINT } from "../../../../lib/auth/hint-cookies";
import {
  buildSessionCookieOptions,
  PRIVATE_AUTH_HEADERS,
  SESSION_COOKIE_NAME,
} from "../../../../lib/auth/session";
import { isSameOrigin } from "../../../../lib/upstash-runtime";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403, headers: PRIVATE_AUTH_HEADERS },
    );
  }

  const response = NextResponse.json(
    { authenticated: false, user: null },
    { status: 200, headers: PRIVATE_AUTH_HEADERS },
  );

  for (const name of [SESSION_COOKIE_NAME, SIGNED_IN_HINT]) {
    response.cookies.set(name, "", { ...buildSessionCookieOptions(request), maxAge: 0 });
  }

  return response;
}
