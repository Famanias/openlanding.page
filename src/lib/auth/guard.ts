import { NextResponse } from "next/server";
import { mapDownloadPathToAction } from "./redirect";
import { PRIVATE_AUTH_HEADERS } from "./session";

export function isBrowserDocumentNavigation(request: Request): boolean {
  if (request.method !== "GET") {
    return false;
  }
  const fetchMode = request.headers.get("sec-fetch-mode");
  if (fetchMode === "cors" || fetchMode === "same-origin") {
    return false;
  }
  if (request.headers.get("x-olp-auth-check") === "1") {
    return false;
  }
  const accept = request.headers.get("accept") ?? "";
  if (accept.includes("application/json")) {
    return false;
  }
  return fetchMode === "navigate" || accept.includes("text/html");
}

export function buildDownloadGateResponse(request: Request): NextResponse {
  const pathname = new URL(request.url).pathname;
  const mapped = mapDownloadPathToAction(pathname);

  const loginUrl = mapped
    ? `/login?next=${encodeURIComponent(mapped.fallbackNext)}&dl=${encodeURIComponent(mapped.dl)}`
    : "/login";

  if (isBrowserDocumentNavigation(request)) {
    return NextResponse.redirect(new URL(loginUrl, request.url), {
      status: 302,
      headers: PRIVATE_AUTH_HEADERS,
    });
  }

  return NextResponse.json(
    {
      error: "Sign in with Google or GitHub to download templates.",
      code: "AUTH_REQUIRED",
      loginUrl,
    },
    {
      status: 401,
      headers: PRIVATE_AUTH_HEADERS,
    },
  );
}
