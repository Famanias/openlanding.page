import { gunzipSync } from "node:zlib";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { decodeTrack, samplePoses } from "../crash/track";
import { appBox, appTransform, frameAt, pictureIn } from "./frame";
import { clockAt, END, LENGTH, momentAt, PLAYED, STANDING, START } from "./timeline";

const file = gunzipSync(Buffer.from(JSON.parse(readFileSync("public/templates/metal-tv/crash.json", "utf8")).gzip, "base64"));
const track = decodeTrack(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer);

describe("the story", () => {
  it("rewinds, waits, then plays forwards", () => {
    expect(clockAt(0)).toBe(END);
    for (let u = 0.1; u < 2.3; u += 0.05) expect(clockAt(u + 0.05)).toBeLessThanOrEqual(clockAt(u));
    expect(clockAt(STANDING)).toBe(START);
    for (let u = 4.4; u < 6.2; u += 0.05) expect(clockAt(u + 0.05)).toBeGreaterThan(clockAt(u));
    expect(clockAt(PLAYED)).toBe(END);
    expect(clockAt(LENGTH)).toBe(END);
  });

  it("presses the key before the picture moves into the app", () => {
    expect(momentAt(0)).toMatchObject({ headline: 1, inApp: 0, key: 0, line: 0 });
    expect(momentAt(3.4)).toMatchObject({ press: 1, key: 1, inApp: 0 });
    expect(momentAt(LENGTH)).toMatchObject({ inApp: 1, line: 1, key: 0, headline: 0 });
  });
});

describe("the player", () => {
  for (const [vw, vh] of [[1440, 900], [2560, 1300], [820, 1180], [390, 844], [844, 390]])
    it(`frames the picture at ${vw} by ${vh}`, () => {
      expect(frameAt(0, vw, vh)).toEqual({ x: 0, y: 0, w: vw, h: vh });
      const end = pictureIn(appBox(vw, vh));
      expect(end.w / end.h).toBeCloseTo(16 / 9);
      expect(end.x).toBeGreaterThanOrEqual(0);
      expect(end.x + end.w).toBeLessThanOrEqual(vw);
      expect(end.y).toBeGreaterThanOrEqual(0);
      expect(end.y + end.h).toBeLessThanOrEqual(vh);
      const rest = appTransform(frameAt(1, vw, vh), vw, vh);
      expect(rest.scale).toBeCloseTo(1);
      expect(rest.x).toBeCloseTo(appBox(vw, vh).x);
      expect(appTransform(frameAt(0, vw, vh), vw, vh).scale).toBeGreaterThan(1);
    });
});

describe("the recording", () => {
  const at = (t: number, piece: number) => samplePoses(track, t, new Float32Array(track.count * 7)).slice(piece * 7, piece * 7 + 7);
  const robot = track.count - 2;
  const ball = track.count - 1;

  it("has every piece and a time for every moment", () => {
    expect(track.kinds.reduce((a, b) => a + b, 0) + 2).toBe(track.count);
    expect(track.duration).toBe(END);
    expect([...track.times]).toEqual([...track.times].sort((a, b) => a - b));
  });

  it("starts with the robot on top and ends with it in the rubble", () => {
    expect(at(0, robot)[1]).toBeGreaterThan(8);
    expect(at(END, robot)[1]).toBeLessThan(1.5);
    expect(at(0, ball)[2]).toBeLessThan(-10);
    expect(at(END, ball)[2]).toBeGreaterThan(5);
  });

  it("keeps rotations whole and never sinks a piece into the floor", () => {
    for (const t of [0, 1.21, 2.034, 4.4, 9])
      for (let piece = 0; piece < track.count; piece++) {
        const pose = at(t, piece);
        expect(Math.hypot(...pose.slice(3))).toBeCloseTo(1, 4);
        expect(pose[1]).toBeGreaterThan(0);
      }
  });
});
