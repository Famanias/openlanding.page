import { describe, expect, it } from "vitest";
import { aperture, leanAt, phasesAt, wallTravel, WINDOW } from "./stage";
import { isStill, MAX_ANGLE, stepSwing, type Swing } from "./swing";
import { bpmFor, broadness, MAX_BPM, REST_BPM, tempoName } from "./tempo";

describe("tempo", () => {
  it("rests at Largo and tops out at Presto, in either direction", () => {
    expect(bpmFor(0)).toBe(REST_BPM);
    expect(tempoName(bpmFor(0))).toBe("Largo");
    expect(bpmFor(-99999)).toBe(MAX_BPM);
    expect(tempoName(MAX_BPM)).toBe("Presto");
  });
  it("narrows the lettering as the tempo rises", () => {
    expect(broadness(REST_BPM)).toBe(1);
    expect(broadness(120)).toBeCloseTo(0.5);
    expect(broadness(MAX_BPM)).toBe(0);
  });
});

describe("swing", () => {
  const run = (state: Swing, frames: number, dt: number) => {
    for (let i = 0; i < frames; i++) state = stepSwing(state, dt);
    return state;
  };
  it("settles after a push and never passes its limit", () => {
    let state = stepSwing({ angle: 0, velocity: 0 }, 1 / 60, 400);
    let peak = 0;
    for (let i = 0; i < 900; i++) {
      state = stepSwing(state, 1 / 60);
      peak = Math.max(peak, Math.abs(state.angle));
    }
    expect(peak).toBeLessThanOrEqual(MAX_ANGLE);
    expect(isStill(state)).toBe(true);
  });
  it("swings the same at 60 and 120 frames a second", () => {
    const start = { angle: 3, velocity: 0 };
    expect(run(start, 60, 1 / 60).angle).toBeCloseTo(run(start, 120, 1 / 120).angle, 5);
  });
});

describe("stage", () => {
  const stage = { width: 1440, height: 900 };
  it("brings the open window to its resting height at the end of the rise", () => {
    const travel = wallTravel(1440, 900);
    const wallTop = 900 - 1440 * 4 + travel;
    const centre = wallTop + ((WINDOW.top + WINDOW.bottom) / 2) * 1440 * 4;
    expect(centre).toBeCloseTo(405);
  });
  it("runs rise, open, lower and release in order", () => {
    expect(phasesAt(0, 4000, 900)).toEqual({ rise: 0, open: 0, lower: 0, release: 0 });
    expect(phasesAt(4000, 4000, 900)).toMatchObject({ rise: 1, open: 0 });
    expect(phasesAt(4000 + 900 * 2, 4000, 900)).toEqual({ rise: 1, open: 1, lower: 1, release: 1 });
  });
  it("opens from the window to the full stage", () => {
    const wall = { left: 0, top: 900 - 5760 + wallTravel(1440, 900), width: 1440 };
    const shut = aperture(0, wall, stage);
    expect(shut.left).toBeCloseTo(0.393 * 1440);
    expect(shut.top + shut.bottom).toBeLessThan(900);
    expect(aperture(1, wall, stage)).toEqual({ top: 0, right: 0, bottom: 0, left: 0 });
  });
  it("leans towards each neighbour and straightens for the window", () => {
    expect(leanAt(0.95)).toBe(0);
    expect(leanAt(0.64)).toBeCloseTo(-1);
    expect(leanAt(0.52)).toBeCloseTo(1);
    expect(leanAt(0.1)).toBe(0);
  });
});
