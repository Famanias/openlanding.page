import { describe, expect, it } from "vitest";
import { TEMPLATES } from "../src/app/(index)/data/templates";
import { PILOT_PREVIEW_SLUGS } from "./lib/preview-pilot";
import {
  buildFfmpegArgs,
  CANDIDATE_VIEWPORTS,
  chooseViewport,
  computeAmbientSleepMs,
  computeCapturePlan,
  parseCaptureCliArgs,
  scrollYAtFrame,
} from "./capture-preview-videos";

const ALL_SLUGS = TEMPLATES.map((t) => t.slug);

describe("capture-preview-videos", () => {
  it("defines the exact 9 pilot slugs and every pilot slug exists in TEMPLATES", () => {
    expect([...PILOT_PREVIEW_SLUGS]).toEqual([
      "kivver",
      "hoick",
      "marvo",
      "aldercrumb",
      "voxvault",
      "ferrule",
      "clearwater",
      "herbanium",
      "axios",
    ]);
    const valid = new Set(ALL_SLUGS);
    for (const slug of PILOT_PREVIEW_SLUGS) {
      expect(valid.has(slug), `missing pilot slug ${slug}`).toBe(true);
    }
  });

  it("computes ambient capture plan for single-viewport pages (maxScrollPx <= 100)", () => {
    for (const maxScrollPx of [0, 80, 100]) {
      expect(computeCapturePlan(maxScrollPx)).toEqual({
        mode: "ambient",
        fps: 24,
        heroHoldFrames: 0,
        scrollFrames: 0,
        footerHoldFrames: 0,
        totalFrames: 120,
        durationSeconds: 5,
      });
    }
  });

  it("computes scroll capture plan for a 5-screen page (2480px)", () => {
    expect(computeCapturePlan(2480)).toEqual({
      mode: "scroll",
      fps: 24,
      heroHoldFrames: 14,
      scrollFrames: 90,
      footerHoldFrames: 19,
      totalFrames: 123,
      durationSeconds: 5.125,
    });
  });

  it("clamps ultra-tall pages (12000px) to 206 scroll frames and <= 10.0s total duration", () => {
    const plan = computeCapturePlan(12000);
    expect(plan.mode).toBe("scroll");
    expect(plan.heroHoldFrames).toBe(14);
    expect(plan.scrollFrames).toBe(206);
    expect(plan.footerHoldFrames).toBe(19);
    expect(plan.totalFrames).toBe(239);
    expect(plan.durationSeconds).toBeLessThanOrEqual(10);
  });

  it("produces 0 during hero hold, monotonically non-decreasing cosine ease during scroll, and exact maxScrollPx during footer hold", () => {
    const maxScrollPx = 2480;
    const plan = computeCapturePlan(maxScrollPx);

    for (let i = 0; i < plan.heroHoldFrames; i += 1) {
      expect(scrollYAtFrame(i, maxScrollPx, plan)).toBe(0);
    }

    let prev = 0;
    for (let i = plan.heroHoldFrames; i < plan.heroHoldFrames + plan.scrollFrames; i += 1) {
      const y = scrollYAtFrame(i, maxScrollPx, plan);
      expect(y).toBeGreaterThanOrEqual(prev);
      expect(y).toBeLessThanOrEqual(maxScrollPx);
      prev = y;
    }
    expect(prev).toBe(maxScrollPx);

    for (let i = plan.totalFrames - plan.footerHoldFrames; i < plan.totalFrames; i += 1) {
      expect(scrollYAtFrame(i, maxScrollPx, plan)).toBe(maxScrollPx);
    }

    const ambientPlan = computeCapturePlan(0);
    expect(scrollYAtFrame(50, 0, ambientPlan)).toBe(0);
  });

  it("computes monotonic ambient sleep and clamps overrun deadlines to 0", () => {
    expect(computeAmbientSleepMs(1041.67, 1020)).toBeCloseTo(21.67, 2);
    expect(computeAmbientSleepMs(1041.67, 1100)).toBe(0);
  });

  it("builds Windows-safe H.264 880x496 yuv420p faststart ffmpeg arguments", () => {
    const args = buildFfmpegArgs("out.mp4");
    const joined = args.join(" ");
    expect(joined).toContain("-loglevel error");
    expect(args).toContain("-nostats");
    expect(joined).toContain("crop=880:496:");
    expect(joined).toContain("-c:v libx264");
    expect(joined).toContain("-pix_fmt yuv420p");
    expect(joined).toContain("-movflags +faststart");
    expect(joined).toContain("-crf 27");
    expect(joined).toContain("-maxrate 850k");
    expect(args).toContain("-an");
    expect(args[args.length - 1]).toBe("out.mp4");
  });

  it("covers and crops from the top center instead of stretching, like the card's object-fit", () => {
    const args = buildFfmpegArgs("out.mp4");
    expect(args[args.indexOf("-vf") + 1]).toBe(
      "scale=880:496:force_original_aspect_ratio=increase:flags=lanczos,crop=880:496:(iw-ow)/2:0,setsar=1",
    );
  });

  it("records at the candidate viewport whose render best matches the poster", () => {
    const scores = CANDIDATE_VIEWPORTS.map((viewport) => ({
      viewport,
      score: viewport.width === 1600 ? 0.92 : 0.75,
    }));
    expect(chooseViewport("ferrule", scores)).toEqual({ width: 1600, height: 900 });
    expect(chooseViewport("herbanium", scores)).toEqual({ width: 1376, height: 768 });
    expect(() => chooseViewport("ferrule", [])).toThrow(/ferrule/);
  });

  it("parses valid CLI options and rejects unknown flags, --concurrency, unknown slugs, missing mode, and non-HTTP origins", () => {
    expect(parseCaptureCliArgs(["--pilot"], ALL_SLUGS)).toEqual({
      origin: "http://localhost:3100",
      slugs: [...PILOT_PREVIEW_SLUGS],
      outDir: ".openlanding-page/preview-videos",
      force: false,
    });

    expect(parseCaptureCliArgs(["https://example.com", "--all", "--force", "--out-dir", "tmp/vids"], ALL_SLUGS)).toEqual({
      origin: "https://example.com",
      slugs: [...ALL_SLUGS],
      outDir: "tmp/vids",
      force: true,
    });

    expect(parseCaptureCliArgs(["--slugs", "kivver,hoick", "--slugs", "marvo"], ALL_SLUGS).slugs).toEqual([
      "kivver",
      "hoick",
      "marvo",
    ]);

    expect(() => parseCaptureCliArgs([], ALL_SLUGS)).toThrow(/target/i);
    expect(() => parseCaptureCliArgs(["--pilot", "--all"], ALL_SLUGS)).toThrow(/one/i);
    expect(() => parseCaptureCliArgs(["--pilot", "--concurrency", "4"], ALL_SLUGS)).toThrow(/unknown/i);
    expect(() => parseCaptureCliArgs(["--pilot", "--bogus"], ALL_SLUGS)).toThrow(/unknown/i);
    expect(() => parseCaptureCliArgs(["--slugs", "does-not-exist"], ALL_SLUGS)).toThrow(/unknown slug/i);
    expect(() => parseCaptureCliArgs(["ftp://localhost:3100", "--pilot"], ALL_SLUGS)).toThrow(/http/i);
  });
});
