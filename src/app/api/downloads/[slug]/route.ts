import { NextResponse, type NextRequest } from "next/server";
import { TEMPLATES } from "../../../(index)/data/templates";
import { isAiSourceId } from "../../../../lib/analytics/ai-attribution";
import { extractDownloadRequestAttribution } from "../../../../lib/analytics/utm-attribution";
import { getAnalyticsRuntime } from "../../../../lib/analytics/store";
import { buildDownloadGateResponse } from "../../../../lib/auth/guard";
import { getRequestSession, PRIVATE_AUTH_HEADERS } from "../../../../lib/auth/session";
import { persistDownloadAndSyncSafe } from "../../../../lib/db/users-downloads";
import { getDownloadRuntime, handleDownloadTrack, isLocalDownloadRequest } from "../../../../lib/downloads";
import {
  DOWNLOAD_SLUG_RE,
  headTemplateDownload,
  resolveTemplateDownloadResponse,
} from "../../../../lib/downloads/storage";
import { retryAfterHeader } from "../../../../lib/upstash-runtime";

const downloadableSlugs = new Set<string>(
  TEMPLATES.filter((item) => item.hasDownload).map((item) => item.slug),
);

function isValidDownloadableSlug(slug: string): boolean {
  return DOWNLOAD_SLUG_RE.test(slug) && downloadableSlugs.has(slug);
}

function applyPrivateAuthHeaders(response: NextResponse): NextResponse {
  for (const [key, value] of Object.entries(PRIVATE_AUTH_HEADERS)) {
    response.headers.set(key, value);
  }
  return response;
}

export async function HEAD(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  try {
    const user = await getRequestSession(request);
    if (!user) {
      return new NextResponse(null, { status: 401, headers: PRIVATE_AUTH_HEADERS });
    }

    const { slug } = await context.params;
    if (!isValidDownloadableSlug(slug)) {
      return new NextResponse(null, { status: 404, headers: PRIVATE_AUTH_HEADERS });
    }

    const head = await headTemplateDownload(slug);
    if (!head.exists) {
      return new NextResponse(null, { status: 404, headers: PRIVATE_AUTH_HEADERS });
    }

    const headers: Record<string, string> = {
      ...PRIVATE_AUTH_HEADERS,
      "content-type": "text/html; charset=utf-8",
      "content-disposition": `attachment; filename="${slug}.html"`,
    };
    if (head.contentLength !== null) {
      headers["content-length"] = String(head.contentLength);
    }

    return new NextResponse(null, { status: 200, headers });
  } catch {
    return new NextResponse(null, { status: 503, headers: PRIVATE_AUTH_HEADERS });
  }
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  try {
    const user = await getRequestSession(request);
    if (!user) {
      return buildDownloadGateResponse(request);
    }

    const { slug } = await context.params;
    if (!isValidDownloadableSlug(slug)) {
      return NextResponse.json(
        { error: "Template download not found." },
        { status: 404, headers: PRIVATE_AUTH_HEADERS },
      );
    }

    if (!isLocalDownloadRequest(request)) {
      const minute = await getDownloadRuntime().store.limit(`dl-get:${user.id}`, "minute");
      if (!minute.success) {
        return NextResponse.json(
          { error: "Too many download requests. Please try again shortly." },
          {
            status: 429,
            headers: {
              ...PRIVATE_AUTH_HEADERS,
              ...retryAfterHeader(minute.reset),
            },
          },
        );
      }
    }

    const resolved = await resolveTemplateDownloadResponse(slug);
    if (resolved.kind === "not_found") {
      return NextResponse.json(
        { error: "Template download not found." },
        { status: 404, headers: PRIVATE_AUTH_HEADERS },
      );
    }

    await persistDownloadAndSyncSafe({
      user,
      templateSlug: slug,
      kind: "html",
      attribution: extractDownloadRequestAttribution(request),
    });

    if (resolved.kind === "redirect") {
      return new NextResponse(null, {
        status: 302,
        headers: {
          ...PRIVATE_AUTH_HEADERS,
          location: resolved.url,
          "content-disposition": `attachment; filename="${slug}.html"`,
          "referrer-policy": "no-referrer",
        },
      });
    }

    return new NextResponse(resolved.stream, {
      status: 200,
      headers: {
        ...PRIVATE_AUTH_HEADERS,
        "content-type": "text/html; charset=utf-8",
        "content-disposition": `attachment; filename="${slug}.html"`,
        "content-length": String(resolved.contentLength),
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Template downloads are temporarily unavailable." },
      { status: 503, headers: PRIVATE_AUTH_HEADERS },
    );
  }
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  try {
    const user = await getRequestSession(request);
    if (!user) {
      return NextResponse.json(
        { error: "Sign in with Google or GitHub to download templates.", code: "AUTH_REQUIRED" },
        { status: 401, headers: PRIVATE_AUTH_HEADERS },
      );
    }

    const { slug } = await context.params;
    const { store, secret } = getDownloadRuntime();
    const response = await handleDownloadTrack(request, slug, downloadableSlugs, store, secret);

    if (response.status === 200 && !isLocalDownloadRequest(request)) {
      try {
        const rawSource = request.nextUrl.searchParams.get("ai_source");
        const ai_source = isAiSourceId(rawSource) ? rawSource : undefined;
        await getAnalyticsRuntime().store.record({ event: "html_download", slug, ai_source });
      } catch {
        // Analytics counter failure must never turn a counted download into an error.
      }
    }

    return applyPrivateAuthHeaders(response);
  } catch {
    return NextResponse.json(
      { error: "Download tracking is temporarily unavailable." },
      { status: 503, headers: PRIVATE_AUTH_HEADERS },
    );
  }
}
