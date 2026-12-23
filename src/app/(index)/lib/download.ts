import { getSessionAiSource } from "../../../lib/analytics/ai-attribution";
import type { TemplateSlug } from "../data/templates";
import { setPending } from "./fresh-url";

export class AuthRequiredError extends Error {
  constructor(message = "Sign in required to download.") {
    super(message);
    this.name = "AuthRequiredError";
  }
}

export function isLocalDownloadClient(): boolean {
  if (process.env.NODE_ENV === "development") return true;
  if (typeof window === "undefined") return false;
  return /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location?.hostname ?? "");
}

// shortcut: client-side beacon only counts clicks from gallery/detail pages; direct URL fetches to /api/downloads/<slug> aren't counted unless tracked server-side.
export function trackDownload(slug: TemplateSlug): void {
  if (isLocalDownloadClient()) return;
  // 0: no expected count known here. The gallery adds it, because only the gallery shows counts.
  setPending("downloads", slug, 0);
  const aiSource = getSessionAiSource();
  const url = aiSource
    ? `/api/downloads/${slug}?ai_source=${encodeURIComponent(aiSource)}`
    : `/api/downloads/${slug}`;
  try {
    if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
      window.dispatchEvent(new Event("olp:hire-trigger"));
    }
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.sendBeacon === "function" &&
      navigator.sendBeacon(url)
    ) {
      return;
    }
    void fetch(url, { method: "POST", keepalive: true }).catch(() => {});
  } catch {
    // Tracking must never block or fail a file download.
  }
}

/** Let the browser stream large media exports to disk instead of buffering them in the app. */
export async function downloadStandalone(slug: TemplateSlug): Promise<void> {
  const url = `/api/downloads/${slug}`;
  const response = await fetch(url, { method: "HEAD" });
  if (response.status === 401) throw new AuthRequiredError();
  if (!response.ok) throw new Error("HTML unavailable");
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${slug}.html`;
  document.body.appendChild(anchor);
  try {
    anchor.click();
  } finally {
    anchor.remove();
  }
  trackDownload(slug);
}
