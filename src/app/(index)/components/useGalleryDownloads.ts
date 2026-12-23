"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { freshUrl, readPending, setPending, whenConfirmed } from "../lib/fresh-url";

export type DownloadCountsBySlug = Record<string, number>;
export type LastDownloadedBySlug = Record<string, string>;

export function sanitizeDownloadCounts(
  value: unknown,
  knownSlugs: ReadonlySet<string>,
): DownloadCountsBySlug {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const result: DownloadCountsBySlug = {};
  for (const [slug, count] of Object.entries(value)) {
    if (knownSlugs.has(slug) && typeof count === "number" && Number.isFinite(count) && count >= 0) {
      result[slug] = Math.floor(count);
    }
  }
  return result;
}

export function sanitizeLastDownloaded(
  value: unknown,
  knownSlugs: ReadonlySet<string>,
): LastDownloadedBySlug {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const result: LastDownloadedBySlug = {};
  for (const [slug, timestamp] of Object.entries(value)) {
    if (!knownSlugs.has(slug) || typeof timestamp !== "string") continue;
    const trimmed = timestamp.trim();
    if (!trimmed) continue;
    const ms = Date.parse(trimmed);
    if (Number.isFinite(ms)) {
      result[slug] = new Date(ms).toISOString();
    }
  }
  return result;
}

export function mergeLastDownloaded(
  server: LastDownloadedBySlug,
  optimistic: LastDownloadedBySlug,
): LastDownloadedBySlug {
  const merged: LastDownloadedBySlug = { ...server };
  for (const [slug, optIso] of Object.entries(optimistic)) {
    const serverIso = merged[slug];
    if (!serverIso) {
      merged[slug] = optIso;
      continue;
    }
    const serverMs = Date.parse(serverIso);
    const optMs = Date.parse(optIso);
    if (Number.isFinite(optMs) && (!Number.isFinite(serverMs) || optMs > serverMs)) {
      merged[slug] = optIso;
    }
  }
  return merged;
}

export function useGalleryDownloads(slugs: readonly string[], fetchRecent = false) {
  const knownSlugs = useMemo(() => new Set<string>(slugs), [slugs]);
  const [counts, setCounts] = useState<DownloadCountsBySlug | undefined>(undefined);
  const [reload, refetch] = useReducer((n: number) => n + 1, 0);
  const countsRef = useRef(counts);
  const [lastDownloadedAt, setLastDownloadedAt] = useState<LastDownloadedBySlug | undefined>(undefined);
  const recentLoadedRef = useRef(false);
  const optimisticRecentRef = useRef<LastDownloadedBySlug>({});

  useEffect(() => { countsRef.current = counts; }, [counts]);

  useEffect(() => {
    const controller = new AbortController();
    const expected = sanitizeDownloadCounts(readPending("downloads"), knownSlugs);
    const stop = whenConfirmed("downloads", refetch);
    fetch(freshUrl("/api/downloads", "downloads"), { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Download counts unavailable");
        return response.json();
      })
      .then((data: unknown) => {
        if (!controller.signal.aborted) {
          const next = sanitizeDownloadCounts(data, knownSlugs);
          for (const [slug, count] of Object.entries(expected)) next[slug] = Math.max(next[slug] ?? 0, count);
          setCounts(next);
        }
      })
      .catch(() => {
        // Leave counts undefined if unavailable; cards fall back to 0 and sort falls back to latest.
      });
    return () => { controller.abort(); stop(); };
  }, [reload, knownSlugs]);

  useEffect(() => {
    if (!fetchRecent || recentLoadedRef.current) return;
    const controller = new AbortController();
    fetch(freshUrl("/api/downloads/recent", "downloads"), { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Recent downloads unavailable");
        return response.json();
      })
      .then((data: unknown) => {
        if (!controller.signal.aborted) {
          recentLoadedRef.current = true;
          setLastDownloadedAt(
            mergeLastDownloaded(
              sanitizeLastDownloaded(data, knownSlugs),
              optimisticRecentRef.current,
            ),
          );
        }
      })
      .catch(() => {
        // Leave recentLoadedRef false and lastDownloadedAt undefined so sort falls back and retries next time.
      });
    return () => controller.abort();
  }, [fetchRecent, knownSlugs]);

  const increment = useCallback((slug: string) => {
    if (!knownSlugs.has(slug)) return;
    setPending("downloads", slug, (countsRef.current?.[slug] ?? 0) + 1);
    setCounts((prev) => ({
      ...prev,
      [slug]: (prev?.[slug] ?? 0) + 1,
    }));
    const now = new Date().toISOString();
    optimisticRecentRef.current[slug] = now;
    setLastDownloadedAt((prev) => (prev ? { ...prev, [slug]: now } : prev));
  }, [knownSlugs]);

  return { counts, lastDownloadedAt, increment };
}
