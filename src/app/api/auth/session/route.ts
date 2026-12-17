import { NextResponse } from "next/server";
import { getConfiguredProviders } from "../../../../lib/auth/oauth";
import { getRequestSession, PRIVATE_AUTH_HEADERS } from "../../../../lib/auth/session";
import type { SessionResponse } from "../../../../lib/auth/types";

export async function GET(request: Request) {
  let user = null;
  try {
    user = await getRequestSession(request);
  } catch {
    user = null;
  }

  const body: SessionResponse = {
    authenticated: Boolean(user),
    user,
    providers: getConfiguredProviders(),
  };

  return NextResponse.json(body, {
    status: 200,
    headers: PRIVATE_AUTH_HEADERS,
  });
}
