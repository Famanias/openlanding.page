import { NextResponse, type NextRequest } from "next/server";
import { buildDownloadGateResponse } from "./lib/auth/guard";
import { getRequestSession, PRIVATE_AUTH_HEADERS } from "./lib/auth/session";

export async function proxy(request: NextRequest) {
  const user = await getRequestSession(request);
  if (!user) {
    return buildDownloadGateResponse(request);
  }

  const response = NextResponse.next();
  response.headers.set("cache-control", PRIVATE_AUTH_HEADERS["cache-control"]);
  response.headers.set("vary", PRIVATE_AUTH_HEADERS.vary);
  response.headers.set(
    "x-content-type-options",
    PRIVATE_AUTH_HEADERS["x-content-type-options"],
  );

  if (request.method === "GET") {
    const match = /^\/downloads\/([a-z0-9-]+)\.html$/.exec(
      request.nextUrl.pathname,
    );
    if (match) {
      response.headers.set(
        "content-disposition",
        `attachment; filename="${match[1]}.html"`,
      );
    }
  }

  return response;
}

export const config = {
  matcher: ["/downloads/:path*"],
};
