"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import { hasHint, SIGNED_IN_HINT, VOTED_HINT } from "../../../lib/auth/hint-cookies";
import type { CountsBySlug, VoteCounts, VoteDirection, VoteResult, VotesBySlug } from "../../../lib/votes/types";
import { clearPending, freshUrl, readPending, setPending, whenConfirmed } from "../lib/fresh-url";

const storageKey = "olp-votes-v1";
export function isVotesStorageEvent(event: Pick<StorageEvent, "key">): boolean {
  return event.key === storageKey || event.key === null;
}
function validVotes(value: unknown, knownSlugs: ReadonlySet<string>): VotesBySlug {
  if (!value || typeof value !== "object") return {};
  return Object.fromEntries(Object.entries(value).filter(([slug, dir]) => knownSlugs.has(slug) && (dir === "up" || dir === "down")));
}
function readLocalVotes(knownSlugs: ReadonlySet<string>) {
  try { return validVotes(JSON.parse(localStorage.getItem(storageKey) ?? "{}"), knownSlugs); } catch { return {}; }
}
function saveVotes(mine: VotesBySlug) {
  try { localStorage.setItem(storageKey, JSON.stringify(mine)); } catch { /* Private mode may block storage. */ }
}
function saveVote(slug: string, dir: VoteDirection | null, knownSlugs: ReadonlySet<string>) {
  const mine = readLocalVotes(knownSlugs);
  if (dir) mine[slug] = dir;
  else delete mine[slug];
  saveVotes(mine);
}
type State = { counts?: CountsBySlug; mine: VotesBySlug; pending?: string; errors: Record<string, string>; ready: boolean; unavailable: boolean };
type Action =
  | { type: "load"; counts: CountsBySlug; mine: VotesBySlug; pending?: string }
  | { type: "local"; mine: VotesBySlug }
  | { type: "unavailable" }
  | { type: "start"; slug: string; dir: VoteDirection; revoking: boolean }
  | { type: "finish"; slug: string; result: VoteResult }
  | { type: "error"; slug: string; previous: VoteCounts; message: string };
function reducer(state: State, action: Action): State {
  if (action.type === "load") return { ...state, counts: action.counts, mine: action.mine, pending: action.pending, ready: true, unavailable: false };
  if (action.type === "local") return { ...state, mine: action.mine, ready: false };
  if (action.type === "unavailable") return { ...state, ready: false, unavailable: true };
  const counts = { ...state.counts };
  const value = { ...(counts[action.slug] ?? { up: 0, down: 0 }) };
  if (action.type === "start") {
    value[action.dir] = Math.max(0, value[action.dir] + (action.revoking ? -1 : 1));
    counts[action.slug] = value;
    return { ...state, counts, pending: action.slug, errors: { ...state.errors, [action.slug]: "" } };
  }
  if (action.type === "finish") {
    counts[action.slug] = { up: action.result.up, down: action.result.down };
    const mine = { ...state.mine };
    if (action.result.myVote) mine[action.slug] = action.result.myVote;
    else delete mine[action.slug];
    return { ...state, counts, pending: undefined, mine };
  }
  counts[action.slug] = action.previous;
  return { ...state, counts, pending: undefined, errors: { ...state.errors, [action.slug]: action.message } };
}

export function useGalleryVotes(slugs: readonly string[]) {
  const knownSlugs = useMemo(() => new Set<string>(slugs), [slugs]);
  const [state, dispatch] = useReducer(reducer, { mine: {}, errors: {}, ready: false, unavailable: false });
  const inFlight = useRef(false);
  const [reload, retry] = useReducer((n: number) => n + 1, 0);
  useEffect(() => {
    const controller = new AbortController();
    const local = readLocalVotes(knownSlugs);
    dispatch({ type: "local", mine: local });
    const syncStorage = (event: StorageEvent) => {
      if (!inFlight.current && isVotesStorageEvent(event)) retry();
    };
    window.addEventListener("storage", syncStorage);
    const get = async (url: string, cache?: RequestCache) => {
      const response = await fetch(url, { signal: controller.signal, cache });
      if (!response.ok) throw new Error("Voting unavailable");
      return response.json();
    };
    // A vote sent just before a reload: show it as still in progress until the server confirms it.
    const sent = Object.entries(readPending("votes") as Record<string, Omit<VoteResult, "accepted">>);
    const stop = whenConfirmed("votes", retry);
    const countsUrl = freshUrl("/api/votes", "votes");
    // The local check still finds a voter's own votes if the hint header rule ever fails.
    // A first vote has no hint until the next page load, but it does have a fresh URL.
    const mayHaveVoted = hasHint(VOTED_HINT) || hasHint(SIGNED_IN_HINT) || Object.keys(local).length > 0 || countsUrl !== "/api/votes";
    Promise.all([
      get(countsUrl),
      mayHaveVoted ? get("/api/votes/me", "no-store") : {},
    ]).then(([counts, mine]) => {
      if (!controller.signal.aborted) {
        const restored = validVotes(mine, knownSlugs);
        for (const [slug, { up, down, myVote }] of sent) {
          counts[slug] = { up, down };
          if (myVote) restored[slug] = myVote;
          else delete restored[slug];
        }
        saveVotes(restored);
        dispatch({ type: "load", counts, mine: restored, pending: sent[0]?.[0] });
      }
    }).catch(() => { if (!controller.signal.aborted) dispatch({ type: "unavailable" }); });
    return () => { controller.abort(); stop(); window.removeEventListener("storage", syncStorage); };
  }, [reload, knownSlugs]);

  const vote = useCallback(async (slug: string, dir: VoteDirection) => {
    if (!state.ready || inFlight.current || state.mine[slug] && state.mine[slug] !== dir) return;
    const revoking = state.mine[slug] === dir;
    const previous = state.counts?.[slug] ?? { up: 0, down: 0 };
    inFlight.current = true;
    dispatch({ type: "start", slug, dir, revoking });
    setPending("votes", slug, { ...previous, [dir]: Math.max(0, previous[dir] + (revoking ? -1 : 1)), myVote: revoking ? null : dir });
    try {
      // keepalive: a reload must not drop the answer, which carries the voter's cookies.
      const response = await fetch(`/api/votes/${slug}`, { keepalive: true, method: revoking ? "DELETE" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ dir }) });
      // Only once answered: a reload also makes fetch throw, and the next page needs the entry.
      clearPending("votes", slug);
      const result = await response.json();
      if (!response.ok) throw new Error(typeof result.error === "string" ? result.error : "Couldn't vote. Please try again.");
      if ((result.myVote !== "up" && result.myVote !== "down" && result.myVote !== null) || !Number.isSafeInteger(result.up) || !Number.isSafeInteger(result.down) || result.up < 0 || result.down < 0) throw new Error("Couldn't confirm your vote. Please try again.");
      saveVote(slug, result.myVote, knownSlugs);
      dispatch({ type: "finish", slug, result });
    } catch (error) {
      dispatch({ type: "error", slug, previous, message: error instanceof Error ? error.message : "Couldn't vote. Please try again." });
    } finally { inFlight.current = false; }
  }, [state.ready, state.mine, state.counts, knownSlugs]);
  return { ...state, vote, retry };
}
