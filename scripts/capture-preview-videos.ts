/**
 * Sequential Playwright + ffmpeg hover preview video capture pipeline.
 *
 * Run against a production server (`next start`):
 *   tsx scripts/capture-preview-videos.ts [origin] [--pilot | --all | --slugs a,b,c] [--out-dir <dir>] [--force]
 */
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { mkdirSync, renameSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "node:url";
import { chromium, type Browser, type Page, type ViewportSize } from "@playwright/test";
import { TEMPLATES } from "../src/app/(index)/data/templates";
import { TEMPLATE_BAR_STORAGE_KEY } from "../src/lib/template-bar";
import { templatePath } from "../src/lib/template-routing";
import { PILOT_PREVIEW_SLUGS } from "./lib/preview-pilot";

export const OUTPUT_WIDTH = 880;
export const OUTPUT_HEIGHT = 496;
export const DEFAULT_FPS = 24;
export const DEFAULT_OUT_DIR = ".openlanding-page/preview-videos";

/** Posters were rendered at different desktop sizes and then scaled down, so their pixel size does not say which. */
export const CANDIDATE_VIEWPORTS: readonly ViewportSize[] = [
  { width: 880, height: 496 },
  { width: 1200, height: 675 },
  { width: 1280, height: 720 },
  { width: 1376, height: 768 },
  { width: 1440, height: 810 },
  { width: 1440, height: 900 },
  { width: 1600, height: 900 },
  { width: 1680, height: 1080 },
  { width: 1920, height: 1080 },
];

const VIEWPORT_OVERRIDES: Readonly<Record<string, ViewportSize>> = {
  // The poster is separate artwork, not a page render, so every candidate scores the same. Use the poster's own size.
  herbanium: { width: 1376, height: 768 },
};

// Same framing as the card's `object-fit: cover; object-position: top center`.
const COVER_FILTER = `scale=${OUTPUT_WIDTH}:${OUTPUT_HEIGHT}:force_original_aspect_ratio=increase:flags=lanczos,crop=${OUTPUT_WIDTH}:${OUTPUT_HEIGHT}:(iw-ow)/2:0,setsar=1`;

const AMBIENT_SCROLL_THRESHOLD_PX = 100;
const AMBIENT_DURATION_SECONDS = 5;
const HERO_HOLD_FRAMES = 14;
const FOOTER_HOLD_FRAMES = 19;
const MIN_SCROLL_SECONDS = 3.6;
const MAX_SCROLL_SECONDS = 8.6;
const SECONDS_PER_SCREEN = 0.75;
const STAGE_READY_TIMEOUT_MS = 15_000;
const STAGE_LIVE_FADE_MS = 1_000;
const XIBALBA_SETTLE_MS = 8_000;
const DEFAULT_SETTLE_MS = 600;
const HERO_ENTRANCE_MS = 1_500;
const MAX_STDERR_CHARS = 4_000;

export interface CapturePlan {
  mode: "ambient" | "scroll";
  fps: number;
  heroHoldFrames: number;
  scrollFrames: number;
  footerHoldFrames: number;
  totalFrames: number;
  durationSeconds: number;
}

export interface CaptureCliOptions {
  origin: string;
  slugs: string[];
  outDir: string;
  force: boolean;
}

type ScrollTargetKind = "window" | "page-wrapper";

interface ScrollTargetMeasurement {
  target: ScrollTargetKind;
  maxScrollPx: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function computeCapturePlan(
  maxScrollPx: number,
  viewportHeight: number = OUTPUT_HEIGHT,
): CapturePlan {
  const fps = DEFAULT_FPS;
  if (maxScrollPx <= AMBIENT_SCROLL_THRESHOLD_PX) {
    const totalFrames = AMBIENT_DURATION_SECONDS * fps;
    return {
      mode: "ambient",
      fps,
      heroHoldFrames: 0,
      scrollFrames: 0,
      footerHoldFrames: 0,
      totalFrames,
      durationSeconds: totalFrames / fps,
    };
  }

  const screens = maxScrollPx / viewportHeight;
  const scrollSeconds = clamp(screens * SECONDS_PER_SCREEN, MIN_SCROLL_SECONDS, MAX_SCROLL_SECONDS);
  const scrollFrames = Math.round(scrollSeconds * fps);
  const totalFrames = HERO_HOLD_FRAMES + scrollFrames + FOOTER_HOLD_FRAMES;
  return {
    mode: "scroll",
    fps,
    heroHoldFrames: HERO_HOLD_FRAMES,
    scrollFrames,
    footerHoldFrames: FOOTER_HOLD_FRAMES,
    totalFrames,
    durationSeconds: totalFrames / fps,
  };
}

export function scrollYAtFrame(
  frameIndex: number,
  maxScrollPx: number,
  plan: CapturePlan,
): number {
  if (plan.mode === "ambient" || maxScrollPx <= 0) return 0;
  if (frameIndex < plan.heroHoldFrames) return 0;
  if (frameIndex >= plan.heroHoldFrames + plan.scrollFrames) return maxScrollPx;
  const t = (frameIndex - plan.heroHoldFrames) / Math.max(1, plan.scrollFrames - 1);
  return Math.round((0.5 - 0.5 * Math.cos(Math.PI * t)) * maxScrollPx);
}

export function computeAmbientSleepMs(nextFrameDeadlineMs: number, nowMs: number): number {
  return Math.max(0, nextFrameDeadlineMs - nowMs);
}

export function buildFfmpegArgs(outputPath: string, fps: number = DEFAULT_FPS): string[] {
  const gop = String(fps * 2);
  return [
    "-hide_banner",
    "-loglevel",
    "error",
    "-nostats",
    "-nostdin",
    "-y",
    "-f",
    "image2pipe",
    "-vcodec",
    "png",
    "-framerate",
    String(fps),
    "-i",
    "pipe:0",
    "-vf",
    COVER_FILTER,
    "-c:v",
    "libx264",
    "-profile:v",
    "main",
    "-level:v",
    "3.1",
    "-preset",
    "slow",
    "-crf",
    "27",
    "-maxrate",
    "850k",
    "-bufsize",
    "1700k",
    "-pix_fmt",
    "yuv420p",
    "-g",
    gop,
    "-keyint_min",
    gop,
    "-sc_threshold",
    "0",
    "-an",
    "-map_metadata",
    "-1",
    "-movflags",
    "+faststart",
    outputPath,
  ];
}

interface ViewportScore {
  viewport: ViewportSize;
  score: number;
}

export function chooseViewport(slug: string, scores: readonly ViewportScore[]): ViewportSize {
  const override = VIEWPORT_OVERRIDES[slug];
  if (override) return override;
  if (scores.length === 0) throw new Error(`No viewport scores for "${slug}".`);
  return scores.reduce((best, next) => (next.score > best.score ? next : best)).viewport;
}

/** SSIM (0..1) between a page screenshot and the gallery poster, both framed like the card. */
function scoreAgainstPoster(png: Buffer, slug: string): number {
  const res = spawnSync(
    "ffmpeg",
    [
      "-hide_banner", "-nostats",
      "-f", "image2pipe", "-vcodec", "png", "-i", "pipe:0",
      "-i", path.resolve("public/gallery", `${slug}.webp`),
      "-lavfi", `[0]${COVER_FILTER},format=gray[a];[1]${COVER_FILTER},format=gray[b];[a][b]ssim`,
      "-f", "null", "-",
    ],
    { input: png, encoding: "utf8", windowsHide: true },
  );
  const match = /All:([\d.]+)/.exec(res.stderr ?? "");
  if (res.status !== 0 || !match) {
    throw new Error(
      `Could not compare "${slug}" with its poster: ${res.error?.message ?? res.stderr.slice(-MAX_STDERR_CHARS)}`,
    );
  }
  return Number(match[1]);
}

export function parseCaptureCliArgs(
  argv: string[],
  validSlugs: readonly string[],
): CaptureCliOptions {
  let origin = "http://localhost:3100";
  let originSet = false;
  let outDir = DEFAULT_OUT_DIR;
  let force = false;
  let mode: "pilot" | "all" | "slugs" | null = null;
  const requestedSlugs: string[] = [];

  const setMode = (next: "pilot" | "all" | "slugs") => {
    if (mode !== null && mode !== next) {
      throw new Error("Specify exactly one target mode: --pilot, --all, or --slugs.");
    }
    mode = next;
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--pilot") {
      setMode("pilot");
    } else if (arg === "--all") {
      setMode("all");
    } else if (arg === "--force") {
      force = true;
    } else if (arg === "--slugs") {
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        throw new Error("--slugs requires a comma-separated list of template slugs.");
      }
      i += 1;
      setMode("slugs");
      for (const raw of next.split(",")) {
        const trimmed = raw.trim();
        if (trimmed) requestedSlugs.push(trimmed);
      }
    } else if (arg === "--out-dir") {
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        throw new Error("--out-dir requires a directory path.");
      }
      i += 1;
      outDir = next;
    } else if (arg.startsWith("-")) {
      throw new Error(`Unknown flag: ${arg}`);
    } else {
      if (originSet) {
        throw new Error(`Unexpected positional argument: ${arg}`);
      }
      let parsed: URL;
      try {
        parsed = new URL(arg);
      } catch {
        throw new Error(`Invalid origin URL: ${arg}. Use an http:// or https:// origin.`);
      }
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        throw new Error(`Invalid origin protocol "${parsed.protocol}". Use http:// or https://.`);
      }
      origin = parsed.origin;
      originSet = true;
    }
  }

  if (mode === null) {
    throw new Error(
      "Missing target mode. Usage: tsx scripts/capture-preview-videos.ts [origin] [--pilot | --all | --slugs a,b,c] [--out-dir <dir>] [--force]",
    );
  }

  const validSet = new Set(validSlugs);
  let slugs: string[];
  if (mode === "pilot") {
    slugs = [...PILOT_PREVIEW_SLUGS];
  } else if (mode === "all") {
    slugs = [...validSlugs];
  } else {
    if (requestedSlugs.length === 0) {
      throw new Error("--slugs must contain at least one slug.");
    }
    const deduped: string[] = [];
    const seen = new Set<string>();
    for (const slug of requestedSlugs) {
      if (!validSet.has(slug)) {
        throw new Error(`Unknown slug: "${slug}".`);
      }
      if (!seen.has(slug)) {
        seen.add(slug);
        deduped.push(slug);
      }
    }
    slugs = deduped;
  }

  return { origin, slugs, outDir, force };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function measureScrollTarget(page: Page): Promise<ScrollTargetMeasurement> {
  return page.evaluate(() => {
    const docHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body?.scrollHeight ?? 0,
    );
    const windowMax = Math.max(0, Math.round(docHeight - window.innerHeight));
    if (windowMax > 0) {
      return { target: "window" as const, maxScrollPx: windowMax };
    }
    const wrapper = document.querySelector<HTMLElement>(".page-wrapper");
    if (wrapper) {
      const wrapperMax = Math.max(0, Math.round(wrapper.scrollHeight - wrapper.clientHeight));
      if (wrapperMax > 0) {
        return { target: "page-wrapper" as const, maxScrollPx: wrapperMax };
      }
    }
    return { target: "window" as const, maxScrollPx: 0 };
  });
}

async function scrollTargetTo(page: Page, target: ScrollTargetKind, y: number): Promise<void> {
  await page.evaluate(
    ({ kind, top }) => {
      if (kind === "page-wrapper") {
        const wrapper = document.querySelector<HTMLElement>(".page-wrapper");
        if (wrapper) {
          wrapper.scrollTo({ top, behavior: "instant" });
          return;
        }
      }
      window.scrollTo({ top, behavior: "instant" });
    },
    { kind: target, top: y },
  );
}

async function waitTwoRafs(page: Page): Promise<void> {
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      }),
  );
}

async function waitForPageReadiness(page: Page, slug: string): Promise<void> {
  await page.evaluate(() => document.fonts.ready);

  const stageCount = await page.locator("[data-mode]").count();
  if (stageCount > 0) {
    await page.waitForFunction(
      () => {
        const stages = Array.from(document.querySelectorAll("[data-mode]"));
        return (
          stages.length > 0 &&
          stages.every((el) => {
            const mode = el.getAttribute("data-mode");
            return mode !== "poster" && mode !== "waiting";
          })
        );
      },
      { timeout: STAGE_READY_TIMEOUT_MS },
    );

    const stageStates = await page.evaluate(() =>
      Array.from(document.querySelectorAll("[data-mode]")).map((el) => ({
        mode: el.getAttribute("data-mode"),
        why: el.getAttribute("data-why"),
      })),
    );

    for (const state of stageStates) {
      if (state.mode === "still" || state.why === "slow") {
        throw new Error(
          `3D stage fell back to still mode (data-mode=${state.mode}, data-why=${state.why ?? "none"}) — verify hardware WebGL`,
        );
      }
    }

    if (stageStates.some((state) => state.mode === "live")) {
      await page.waitForTimeout(STAGE_LIVE_FADE_MS);
    }
    return;
  }

  await page.waitForTimeout(slug === "xibalba" ? XIBALBA_SETTLE_MS : DEFAULT_SETTLE_MS);
}

async function prewarmScrollablePage(
  page: Page,
  initial: ScrollTargetMeasurement,
  viewportHeight: number,
): Promise<ScrollTargetMeasurement> {
  if (initial.maxScrollPx <= AMBIENT_SCROLL_THRESHOLD_PX) return initial;

  for (let y = viewportHeight; y <= initial.maxScrollPx; y += viewportHeight) {
    await scrollTargetTo(page, initial.target, Math.min(y, initial.maxScrollPx));
    await page.waitForTimeout(60);
  }
  await scrollTargetTo(page, initial.target, initial.maxScrollPx);
  await page.waitForTimeout(60);

  await page.evaluate(async () => {
    const decodeAll = Promise.allSettled(
      Array.from(document.images)
        .filter((img) => img.complete && img.naturalWidth > 0 && typeof img.decode === "function")
        .map((img) => img.decode()),
    );
    await Promise.race([
      decodeAll,
      new Promise<void>((resolve) => setTimeout(resolve, 3_000)),
    ]);
  });

  await page.waitForLoadState("networkidle", { timeout: 2_500 }).catch(() => {});
  await scrollTargetTo(page, initial.target, 0);
  await page.waitForTimeout(500);
  return measureScrollTarget(page);
}

async function runFfmpegPipe(
  tmpOutputPath: string,
  fps: number,
  writeFrames: (writePng: (png: Buffer) => Promise<void>) => Promise<void>,
): Promise<void> {
  const args = buildFfmpegArgs(tmpOutputPath, fps);
  const child = spawn("ffmpeg", args, {
    stdio: ["pipe", "ignore", "pipe"],
    windowsHide: true,
  });

  let stderrBuf = "";
  child.stderr.on("data", (chunk: Buffer | string) => {
    stderrBuf = (stderrBuf + chunk.toString()).slice(-MAX_STDERR_CHARS);
  });

  const procState: {
    exited: boolean;
    exitCode: number | null;
    exitSignal: NodeJS.Signals | null;
    spawnError: Error | null;
    stdinError: Error | null;
  } = {
    exited: false,
    exitCode: null,
    exitSignal: null,
    spawnError: null,
    stdinError: null,
  };

  child.stdin.on("error", (err: Error) => {
    procState.stdinError = err;
  });

  const exitPromise = new Promise<void>((resolve) => {
    child.once("error", (err) => {
      procState.spawnError = err;
      procState.exited = true;
      resolve();
    });
    child.once("close", (code, signal) => {
      procState.exitCode = code;
      procState.exitSignal = signal;
      procState.exited = true;
      resolve();
    });
  });

  const earlyReason = (): string =>
    procState.spawnError?.message ??
    procState.stdinError?.message ??
    `code=${procState.exitCode}`;

  const writePng = async (png: Buffer): Promise<void> => {
    if (procState.exited || procState.spawnError || procState.stdinError) {
      throw new Error(
        `ffmpeg terminated early while encoding (${earlyReason()}). ${stderrBuf}`.trim(),
      );
    }
    const ok = child.stdin.write(png);
    if (!ok) {
      await Promise.race([once(child.stdin, "drain").catch(() => {}), exitPromise]);
      if (procState.exited || procState.spawnError || procState.stdinError) {
        throw new Error(
          `ffmpeg terminated early on backpressure (${earlyReason()}). ${stderrBuf}`.trim(),
        );
      }
    }
  };

  let producerError: unknown = null;
  try {
    await writeFrames(writePng);
  } catch (err) {
    producerError = err;
  } finally {
    if (!child.stdin.destroyed && !child.stdin.writableEnded) {
      child.stdin.end();
    }
  }

  await exitPromise;

  if (producerError) {
    throw producerError;
  }
  if (procState.spawnError) {
    throw new Error(`Failed to spawn ffmpeg: ${procState.spawnError.message}`);
  }
  if (procState.stdinError) {
    throw new Error(`ffmpeg stdin error: ${procState.stdinError.message}. ${stderrBuf}`.trim());
  }
  if (procState.exitCode !== 0) {
    throw new Error(
      `ffmpeg exited with code ${procState.exitCode} (signal=${procState.exitSignal ?? "none"}). ${stderrBuf}`.trim(),
    );
  }
}

interface CaptureMetrics {
  slug: string;
  viewport?: ViewportSize;
  mode: CapturePlan["mode"] | "skipped";
  maxScrollPx: number;
  durationSeconds: number;
  sizeBytes: number;
  status: "captured" | "skipped" | "failed";
  error?: string;
}

async function openTemplatePage(
  browser: Browser,
  origin: string,
  slug: string,
  viewport: ViewportSize,
): Promise<Page> {
  const page = await browser.newPage({
    viewport,
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
  });

  try {
    await page.addInitScript((key: string) => {
      try {
        localStorage.setItem(key, "1");
      } catch {
        // Ignore storage restrictions in opaque contexts.
      }
    }, TEMPLATE_BAR_STORAGE_KEY);
    await page.route("**/olp-template-bar.js", (route) => route.abort());

    const targetUrl = new URL(templatePath(slug), origin).href;
    const response = await page.goto(targetUrl, { waitUntil: "load", timeout: 45_000 });
    if (!response?.ok()) {
      throw new Error(`HTTP ${response?.status() ?? "no response"} for ${targetUrl}`);
    }
    await page.waitForLoadState("networkidle", { timeout: 5_000 }).catch(() => {});

    if ((await page.locator("nextjs-portal").count()) > 0) {
      throw new Error("Detected <nextjs-portal>. Use next start instead of next dev.");
    }

    const bodyText = await page.evaluate(() => document.body?.innerText ?? "");
    if (bodyText.includes("Offline CI fixture")) {
      throw new Error(
        `Template "${slug}" rendered "Offline CI fixture". Run "bun run downloads:fetch-imported" before building and capturing.`,
      );
    }

    await page.evaluate(() => {
      document.querySelectorAll("olp-template-bar").forEach((el) => el.remove());
    });

    await waitForPageReadiness(page, slug);
    return page;
  } catch (err) {
    await page.close();
    throw err;
  }
}

async function findPosterViewport(
  browser: Browser,
  origin: string,
  slug: string,
): Promise<ViewportSize> {
  const scores: ViewportScore[] = [];
  for (const viewport of CANDIDATE_VIEWPORTS) {
    const page = await openTemplatePage(browser, origin, slug, viewport);
    try {
      await page.waitForTimeout(HERO_ENTRANCE_MS);
      scores.push({ viewport, score: scoreAgainstPoster(await page.screenshot(), slug) });
    } finally {
      await page.close();
    }
  }
  const chosen = chooseViewport(slug, scores);
  console.log(
    `[viewport] ${slug} -> ${chosen.width}x${chosen.height}${slug in VIEWPORT_OVERRIDES ? " (override)" : ""} | ${scores
      .map(({ viewport, score }) => `${viewport.width}x${viewport.height}=${score.toFixed(3)}`)
      .join(" ")}`,
  );
  return chosen;
}

async function captureTemplateVideo(
  browser: Browser,
  origin: string,
  slug: string,
  outPath: string,
): Promise<CaptureMetrics> {
  const tmpPath = outPath.replace(/\.mp4$/, ".tmp.mp4");
  rmSync(tmpPath, { force: true });

  const viewport = await findPosterViewport(browser, origin, slug);
  const page = await openTemplatePage(browser, origin, slug, viewport);

  try {
    const initialScroll = await measureScrollTarget(page);
    const settledScroll = await prewarmScrollablePage(page, initialScroll, viewport.height);
    const plan = computeCapturePlan(settledScroll.maxScrollPx, viewport.height);

    const cdp = await page.context().newCDPSession(page);

    await runFfmpegPipe(tmpPath, plan.fps, async (writePng) => {
      if (plan.mode === "ambient") {
        let nextFrameMs = performance.now();
        const frameIntervalMs = 1_000 / plan.fps;
        for (let i = 0; i < plan.totalFrames; i += 1) {
          const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
          await writePng(Buffer.from(data, "base64"));
          nextFrameMs += frameIntervalMs;
          const waitMs = computeAmbientSleepMs(nextFrameMs, performance.now());
          if (waitMs > 0) {
            await sleep(waitMs);
          }
        }
        return;
      }

      for (let i = 0; i < plan.totalFrames; i += 1) {
        const y = scrollYAtFrame(i, settledScroll.maxScrollPx, plan);
        await scrollTargetTo(page, settledScroll.target, y);
        await waitTwoRafs(page);
        const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
        await writePng(Buffer.from(data, "base64"));
      }
    });

    const stat = statSync(tmpPath);
    if (stat.size <= 0) {
      throw new Error(`Captured MP4 for "${slug}" is empty (0 bytes).`);
    }
    renameSync(tmpPath, outPath);

    return {
      slug,
      viewport,
      mode: plan.mode,
      maxScrollPx: settledScroll.maxScrollPx,
      durationSeconds: plan.durationSeconds,
      sizeBytes: stat.size,
      status: "captured",
    };
  } catch (err) {
    rmSync(tmpPath, { force: true });
    throw err;
  } finally {
    await page.close();
  }
}

function formatKB(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function main(): Promise<void> {
  const validSlugs = TEMPLATES.map((t) => t.slug);
  const options = parseCaptureCliArgs(process.argv.slice(2), validSlugs);
  const outDirAbs = path.resolve(options.outDir);
  mkdirSync(outDirAbs, { recursive: true });

  const browser = await chromium.launch({
    args: [
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
      "--use-gl=angle",
      "--enable-webgl",
      "--ignore-gpu-blocklist",
    ],
  });

  const results: CaptureMetrics[] = [];
  let failedCount = 0;

  try {
    for (const slug of options.slugs) {
      const outPath = path.join(outDirAbs, `${slug}.mp4`);
      if (!options.force) {
        try {
          const existing = statSync(outPath);
          if (existing.size > 0) {
            const metric: CaptureMetrics = {
              slug,
              mode: "skipped",
              maxScrollPx: 0,
              durationSeconds: 0,
              sizeBytes: existing.size,
              status: "skipped",
            };
            results.push(metric);
            console.log(
              `[skip] ${slug} (${formatKB(existing.size)}) — exists (pass --force to re-capture)`,
            );
            continue;
          }
        } catch {
          // File does not exist yet.
        }
      }

      try {
        const metric = await captureTemplateVideo(browser, options.origin, slug, outPath);
        results.push(metric);
        console.log(
          `[ok] ${metric.slug} | viewport=${metric.viewport?.width}x${metric.viewport?.height} | mode=${metric.mode} | maxScroll=${metric.maxScrollPx}px | duration=${metric.durationSeconds.toFixed(2)}s | size=${formatKB(metric.sizeBytes)}`,
        );
      } catch (err) {
        failedCount += 1;
        const message = err instanceof Error ? err.message : String(err);
        results.push({
          slug,
          mode: "skipped",
          maxScrollPx: 0,
          durationSeconds: 0,
          sizeBytes: 0,
          status: "failed",
          error: message,
        });
        console.error(`[fail] ${slug}: ${message}`);
      }
    }
  } finally {
    await browser.close();
  }

  const okSizes = results
    .filter((r) => r.status !== "failed" && r.sizeBytes > 0)
    .map((r) => r.sizeBytes)
    .sort((a, b) => a - b);

  if (okSizes.length > 0) {
    const total = okSizes.reduce((acc, n) => acc + n, 0);
    const min = okSizes[0];
    const max = okSizes[okSizes.length - 1];
    const mid = Math.floor(okSizes.length / 2);
    const median =
      okSizes.length % 2 === 1 ? okSizes[mid] : Math.round((okSizes[mid - 1] + okSizes[mid]) / 2);
    console.log(
      `Summary: ${okSizes.length}/${results.length} ready | min=${formatKB(min)} | median=${formatKB(median)} | max=${formatKB(max)} | total=${formatKB(total)}`,
    );
  }

  if (failedCount > 0) {
    process.exitCode = 1;
  }
}

const isDirectRun =
  typeof process.argv[1] === "string" &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  void main().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
}
