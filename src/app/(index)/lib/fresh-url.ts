/**
 * Keeps a person's own vote or download visible while the CDN still holds older counts.
 * - Fresh cookie: set by the server only after it has counted the action, so a `?v=` URL can never hold an older count.
 *   Browsers store it even if the page was reloaded before the answer arrived.
 * - Pending entry: what the page expects, saved before sending, for a reload that happens before that answer.
 */
export type FreshKind = "votes" | "downloads";

export const freshCookie = (kind: FreshKind) => `olp_fresh_${kind}`;
/** 20 minutes: longer than the ~16 a cached count can lag (see publicCountsHeaders). */
export const FRESH_SECONDS = 20 * 60;
const PENDING_MS = 30_000;

type Pending = Record<string, { at: number; mark: string; value: unknown }>;

/** `<slug>.<random>` from the last counted action. */
function readMark(kind: FreshKind): string {
  if (typeof document === "undefined") return "";
  const prefix = `${freshCookie(kind)}=`;
  return document.cookie.split("; ").find((pair) => pair.startsWith(prefix))?.slice(prefix.length) ?? "";
}

/** The shared URL, or a `?v=` variant the CDN caches separately for someone whose action was just counted. */
export function freshUrl(path: string, kind: FreshKind): string {
  const mark = readMark(kind);
  return mark ? `${path}?v=${mark}` : path;
}

function editPending(kind: FreshKind, edit: (all: Pending) => void) {
  const key = `olp-pending-${kind}`;
  try {
    const all: Pending = JSON.parse(localStorage.getItem(key) ?? "{}");
    edit(all);
    localStorage.setItem(key, JSON.stringify(all));
  } catch { /* Private mode may block storage. */ }
}

export function setPending(kind: FreshKind, slug: string, value: unknown): void {
  editPending(kind, (all) => { all[slug] = { at: Date.now(), mark: readMark(kind), value }; });
}

export function clearPending(kind: FreshKind, slug: string): void {
  editPending(kind, (all) => { delete all[slug]; });
}

/** Expected values by slug, for actions of the last 30 seconds that the server has not confirmed. */
export function readPending(kind: FreshKind): Record<string, unknown> {
  try {
    const all: Pending = JSON.parse(localStorage.getItem(`olp-pending-${kind}`) ?? "{}");
    const mark = readMark(kind);
    return Object.fromEntries(Object.entries(all)
      .filter(([slug, sent]) => Date.now() - sent.at < PENDING_MS && !(mark !== sent.mark && mark.startsWith(`${slug}.`)))
      .map(([slug, sent]) => [slug, sent.value]));
  } catch { return {}; }
}

/** With an action still pending, run `refetch` once: when the server confirms one, or when all have expired. Returns a stop function. */
export function whenConfirmed(kind: FreshKind, refetch: () => void): () => void {
  const pending = () => Object.keys(readPending(kind)).length > 0;
  if (!pending()) return () => {};
  const before = readMark(kind);
  const timer = setInterval(() => {
    if (readMark(kind) === before && pending()) return;
    clearInterval(timer);
    refetch();
  }, 250);
  return () => clearInterval(timer);
}
