import { describe, expect, it } from "vitest";
import { isVotesStorageEvent, VOTE_RETRY_DELAYS_MS } from "./useGalleryVotes";

describe("isVotesStorageEvent", () => {
  it("matches the votes key and full storage clears", () => {
    expect(isVotesStorageEvent({ key: "olp-votes-v1" })).toBe(true);
    expect(isVotesStorageEvent({ key: null })).toBe(true);
  });

  it("ignores unrelated localStorage keys", () => {
    expect(isVotesStorageEvent({ key: "theme" })).toBe(false);
    expect(isVotesStorageEvent({ key: "olp-other" })).toBe(false);
  });

  it("defines bounded automatic retry delays for recovery after vote outages", () => {
    expect(VOTE_RETRY_DELAYS_MS.length).toBeGreaterThanOrEqual(2);
    expect(VOTE_RETRY_DELAYS_MS.every((ms) => ms > 0)).toBe(true);
  });
});
