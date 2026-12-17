import { NextResponse, type NextRequest } from "next/server";
import {
  isSecureCookieRequest,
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

  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureCookieRequest(request),
    path: "/",
    maxAge: 0,
  });

  return response;
}
