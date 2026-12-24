// The browser loads this file, so keep it free of server imports.
export const SIGNED_IN_HINT = "olp_signed_in";
export const VOTED_HINT = "olp_voted";

export function hasHint(name: string): boolean {
  return typeof document !== "undefined" && document.cookie.split("; ").includes(`${name}=1`);
}

const SESSION_CHECKED_KEY = "olp_hint_checked";

/**
 * Static hosting cannot run the header rules below, so someone who signed in before hints existed has none.
 * There, ask the server once per browser; its session reply sets the hint.
 */
export function needsSessionCheck(): boolean {
  if (process.env.NEXT_PUBLIC_STATIC_HOST !== "1") return false;
  try { return localStorage.getItem(SESSION_CHECKED_KEY) !== "1"; } catch { return false; }
}
export function markSessionChecked(): void {
  try { localStorage.setItem(SESSION_CHECKED_KEY, "1"); } catch { /* Private mode may block storage. */ }
}

const cookie = (key: string) => ({ type: "cookie" as const, key });
const hintRule = (has: string, missing: string[], hint: string) => ({
  source: "/((?!_next/|api/|.*\\..*).*)",
  has: [cookie(has)],
  missing: missing.map(cookie),
  headers: [{ key: "Set-Cookie", value: `${hint}=1; Path=/; Max-Age=2592000; SameSite=Lax; Secure` }],
});

/**
 * Tell page scripts that an HttpOnly cookie exists, so visitors without one skip the private API calls.
 * The two rules never match together: how Vercel merges two Set-Cookie header rules is unverified.
 */
export const hintCookieHeaders = [
  hintRule("olp_session", [SIGNED_IN_HINT], SIGNED_IN_HINT),
  hintRule("olp_vid", [VOTED_HINT, "olp_session"], VOTED_HINT),
];
