"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

export type DownloadCountsBySlug = Record<string, number>;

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

export function useGalleryDownloads(slugs: readonly string[]) {
  const knownSlugs = useMemo(() => new Set<string>(slugs), [slugs]);
  const [counts, setCounts] = useState<DownloadCountsBySlug | undefined>(undefined);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/downloads", { signal: controller.signal, cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Download counts unavailable");
        return response.json();
      })
      .then((data: unknown) => {
        if (!controller.signal.aborted) {
          setCounts(sanitizeDownloadCounts(data, knownSlugs));
        }
      })
      .catch(() => {
        // Leave counts undefined if unavailable; cards fall back to 0 and sort falls back to latest.
      });
    return () => controller.abort();
  }, [knownSlugs]);

  const increment = useCallback((slug: string) => {
    if (!knownSlugs.has(slug)) return;
    setCounts((prev) => ({
      ...prev,
      [slug]: (prev?.[slug] ?? 0) + 1,
    }));
  }, [knownSlugs]);

  return { counts, increment };
}
