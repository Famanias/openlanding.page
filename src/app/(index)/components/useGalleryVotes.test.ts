import { describe, expect, it } from "vitest";
import { isVotesStorageEvent } from "./useGalleryVotes";

describe("isVotesStorageEvent", () => {
  it("matches the votes key and full storage clears", () => {
    expect(isVotesStorageEvent({ key: "olp-votes-v1" })).toBe(true);
    expect(isVotesStorageEvent({ key: null })).toBe(true);
  });

  it("ignores unrelated localStorage keys", () => {
    expect(isVotesStorageEvent({ key: "theme" })).toBe(false);
    expect(isVotesStorageEvent({ key: "olp-other" })).toBe(false);
  });
});
