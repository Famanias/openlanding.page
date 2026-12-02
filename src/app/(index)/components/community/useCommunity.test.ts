import { describe, expect, it } from "vitest";
import { COMMUNITY_SEARCH_DEBOUNCE_MS, getCommunitySearchDelay } from "./useCommunity";

describe("getCommunitySearchDelay", () => {
  it("debounces non-empty query changes", () => {
    expect(getCommunitySearchDelay("", "p")).toBe(COMMUNITY_SEARCH_DEBOUNCE_MS);
    expect(getCommunitySearchDelay("p", "po")).toBe(COMMUNITY_SEARCH_DEBOUNCE_MS);
  });

  it("fetches immediately on initial load, non-query updates, and clearing the search", () => {
    expect(getCommunitySearchDelay("", "")).toBe(0);
    expect(getCommunitySearchDelay("port", "port")).toBe(0);
    expect(getCommunitySearchDelay("port", "")).toBe(0);
    expect(getCommunitySearchDelay("port", "   ")).toBe(0);
  });
});
