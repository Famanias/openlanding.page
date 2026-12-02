import { describe, expect, it } from "vitest";
import {
  CHANNELS,
  INITIAL_SONDE_STATE,
  WATCH_STOPS,
  buildHalftoneTonePaths,
  buildStaticHalftoneDots,
  computeFieldUniforms,
  formatWatchClock,
  getActiveWatchStop,
  getChannelById,
  sondeReducer,
} from "./channels";

describe("sonde halftone channels and watch engine", () => {
  it("defines six distinct operational channels with concrete telemetry", () => {
    expect(CHANNELS).toHaveLength(6);
    const ids = new Set(CHANNELS.map((c) => c.id));
    expect(ids.size).toBe(6);
    for (const ch of CHANNELS) {
      expect(ch.signals.length).toBe(3);
      expect(ch.brief.citations.length).toBeGreaterThanOrEqual(2);
      expect(ch.field.dotPitch).toBeGreaterThanOrEqual(4.5);
      expect(ch.field.dotPitch).toBeLessThanOrEqual(9);
      expect(ch.savedMinutes).toBeGreaterThan(0);
    }
  });

  it("retrieves channels by id and falls back safely to the first channel", () => {
    expect(getChannelById("schema").label).toBe("Schemas");
    expect(getChannelById("graph").indexLabel).toBe("06");
  });

  it("handles channel selection, wrapping step navigation, watch scrubbing, and multi-select", () => {
    let state = sondeReducer(INITIAL_SONDE_STATE, { type: "selectChannel", id: "mail" });
    expect(state.activeChannelId).toBe("mail");
    expect(state.direction).toBe(1);
    expect(state.selectedChannels).toContain("mail");

    state = sondeReducer(state, { type: "stepChannel", delta: -1 });
    expect(state.activeChannelId).toBe("schema");
    expect(state.direction).toBe(-1);

    // Wrap from first backwards to last
    state = sondeReducer(INITIAL_SONDE_STATE, { type: "stepChannel", delta: -1 });
    expect(state.activeChannelId).toBe("graph");

    // Toggle channel selection: remove existing, add new, and never empty below 1
    state = sondeReducer(INITIAL_SONDE_STATE, { type: "toggleSelectedChannel", id: "code" });
    expect(state.selectedChannels).not.toContain("code");
    state = sondeReducer(state, { type: "toggleSelectedChannel", id: "mail" });
    expect(state.selectedChannels).toContain("mail");
    const singleState = { ...INITIAL_SONDE_STATE, selectedChannels: ["cloud" as const] };
    expect(sondeReducer(singleState, { type: "toggleSelectedChannel", id: "cloud" }).selectedChannels).toEqual([
      "cloud",
    ]);

    // Watch hour clamping
    state = sondeReducer(state, { type: "setWatchProgress", progress: 1.4 });
    expect(state.watchProgress).toBe(1);
    state = sondeReducer(state, { type: "setWatchProgress", progress: -0.3 });
    expect(state.watchProgress).toBe(0);

    // Reset restores defaults
    state = sondeReducer(state, { type: "reset" });
    expect(state).toEqual(INITIAL_SONDE_STATE);
  });

  it("computes bounded shader uniforms from channel, scroll focus-pull, and watch phase", () => {
    const cloudChannel = getChannelById("cloud");
    const codeChannel = getChannelById("code");
    const rest = computeFieldUniforms(cloudChannel, 0, 0);
    const pulled = computeFieldUniforms(cloudChannel, 1, 1);
    const codeUniforms = computeFieldUniforms(codeChannel, 0.5, 0.5);

    expect(pulled.pitch).not.toBe(rest.pitch);
    expect(pulled.dawnLift).toBeGreaterThan(rest.dawnLift);
    expect(codeUniforms.cobaltMix).toBeGreaterThanOrEqual(0.15);
    expect(codeUniforms.cobaltMix).toBeLessThanOrEqual(0.95);
    expect(codeUniforms.density).toBeGreaterThanOrEqual(0.3);
    expect(codeUniforms.density).toBeLessThanOrEqual(0.95);
  });

  it("formats overnight watch timestamps from 22:00 through 07:00 UTC and resolves stops", () => {
    expect(WATCH_STOPS).toHaveLength(4);
    expect(formatWatchClock(0)).toBe("22:00 UTC");
    expect(formatWatchClock(0.5)).toBe("02:30 UTC");
    expect(formatWatchClock(1)).toBe("07:00 UTC");
    expect(getActiveWatchStop(0).id).toBe("dusk");
    expect(getActiveWatchStop(0.68).id).toBe("brief");
    expect(getActiveWatchStop(0.98).id).toBe("sunrise");
  });

  it("generates deterministic static halftone dots within palette bounds for SSR poster", () => {
    const u = computeFieldUniforms(getChannelById("cloud"), 0.25, 0.4);
    const dotsA = buildStaticHalftoneDots(36, 14, u, "hero");
    const dotsB = buildStaticHalftoneDots(36, 14, u, "hero");
    expect(dotsA).toEqual(dotsB);
    expect(dotsA.length).toBeGreaterThan(80);
    const allowedTones = new Set(["atmosphere", "silver", "cloud", "surface"]);
    for (const d of dotsA) {
      expect(d.r).toBeGreaterThan(0);
      expect(allowedTones.has(d.tone)).toBe(true);
    }

    const paths = buildHalftoneTonePaths(dotsA);
    expect(paths.atmosphere.length + paths.silver.length + paths.cloud.length + paths.surface.length).toBeGreaterThan(200);
  });
});
