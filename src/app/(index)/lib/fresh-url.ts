type FreshKind = "votes" | "downloads";

const key = (kind: FreshKind) => `olp-fresh-${kind}`;
// Longer than the ~6 minutes a cached count can lag (see publicCountsHeaders).
const FRESH_MS = 20 * 60_000;

/** Call only once the server confirms the change: this visitor's next load then skips the shared cached copy. */
export function markFresh(kind: FreshKind): void {
  try { localStorage.setItem(key(kind), String(Date.now())); } catch { /* Private mode may block storage. */ }
}

/** The shared URL, or a `?v=` variant the CDN caches separately for someone who just voted or downloaded. */
export function freshUrl(path: string, kind: FreshKind): string {
  try {
    const mark = Number(localStorage.getItem(key(kind)));
    const age = Date.now() - mark;
    if (age >= 0 && age < FRESH_MS) return `${path}?v=${mark}`;
  } catch { /* Private mode may block storage. */ }
  return path;
}
