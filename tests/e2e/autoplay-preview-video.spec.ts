import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { toGalleryTemplate } from "../../src/app/(index)/data/categories";
import { sortTemplates } from "../../src/app/(index)/data/filters";
import { PREVIEW_VIDEOS } from "../../src/app/(index)/data/preview-videos";
import { TEMPLATES } from "../../src/app/(index)/data/templates";

const LIVE_R2 = process.env.LIVE_R2_E2E === "1";
const FIXTURE_MP4 = readFileSync(
  path.resolve(process.cwd(), "tests/e2e/fixtures/preview-sample.mp4"),
);
const R2_VIDEO_GLOB = "https://previews.openlanding.page/videos/*.mp4";

async function installOfflineFixture(page: Page): Promise<void> {
  if (LIVE_R2) return;
  await page.route(R2_VIDEO_GLOB, (route) =>
    route.fulfill({
      status: 200,
      contentType: "video/mp4",
      headers: {
        "cache-control": "public, max-age=31536000, immutable",
        "accept-ranges": "bytes",
      },
      body: FIXTURE_MP4,
    }),
  );
}

function trackVideoRequests(page: Page): string[] {
  const urls: string[] = [];
  page.on("request", (req) => {
    const url = req.url();
    if (url.includes("previews.openlanding.page") || /\.mp4(?:[?#]|$)/i.test(url)) {
      urls.push(url);
    }
  });
  return urls;
}

const homeCard = (page: Page, slug: string) =>
  page.locator(`article.template-card:has(a[href="/templates/${slug}"])`).first();

const hubCard = (page: Page, slug: string) =>
  page.locator(`article.hub-card:has(a[href="/landing-page-templates/${slug}"])`).first();

async function scrollToY(page: Page, top: number): Promise<void> {
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
}

async function expectPlaying(video: Locator): Promise<void> {
  await expect(video).toHaveAttribute("data-ready", "true", { timeout: 10_000 });
  await expect(video).toHaveJSProperty("muted", true);
}

/** The still image is showing, no video is mounted, and nothing was requested. */
async function expectStillOnly(page: Page, card: Locator, videoRequests: string[]): Promise<void> {
  await card.scrollIntoViewIfNeeded();
  await card.hover();
  await page.waitForTimeout(600);
  const img = card.locator("img").first();
  await expect(img).toBeVisible();
  expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator("video")).toHaveCount(0);
  expect(videoRequests).toEqual([]);
}

test.describe("Autoplaying R2 preview videos", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  for (const [name, route, findCard] of [
    ["home gallery", "/", homeCard],
    ["category hub", "/landing-page-templates/category/3d", hubCard],
  ] as const) {
    test(`1. ${name}: requests nothing off screen, plays without hover, pauses off screen and resumes`, async ({
      page,
    }) => {
      // Too short for the first pilot card to be on screen at load.
      await page.setViewportSize({ width: 1440, height: 120 });
      await installOfflineFixture(page);
      const videoRequests = trackVideoRequests(page);
      await page.goto(route, { waitUntil: "load" });
      const card = findCard(page, "kivver");
      const video = card.locator("video");
      await page.waitForTimeout(600);
      await expect(page.locator("video")).toHaveCount(0);
      expect(videoRequests).toEqual([]);

      await page.setViewportSize({ width: 1440, height: 900 });
      await card.scrollIntoViewIfNeeded();
      await expectPlaying(video);
      expect(videoRequests).toContain(
        `https://previews.openlanding.page/videos/kivver.${PREVIEW_VIDEOS.kivver}.mp4`,
      );

      const layers = await card.evaluate((el) => {
        const v = el.querySelector("video")!.getBoundingClientRect();
        const img = el.querySelector("img")!.parentElement!.getBoundingClientRect();
        return { sameWidth: v.width === img.width, sameTop: v.top === img.top };
      });
      expect(layers).toEqual({ sameWidth: true, sameTop: true });

      const visibleY = await page.evaluate(() => window.scrollY);
      await scrollToY(page, 200_000);
      await expect(video).toHaveJSProperty("paused", true);
      const pausedAt = await video.evaluate((el: HTMLVideoElement) => el.currentTime);
      await page.waitForTimeout(400);
      expect(await video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBe(pausedAt);

      await scrollToY(page, visibleY);
      await expect(video).toHaveJSProperty("paused", false);
      await expectPlaying(video);
    });
  }

  test("2. hover neither restarts nor stops the video, and the model tag stays above it", async ({ page }) => {
    await installOfflineFixture(page);
    await page.goto("/", { waitUntil: "load" });
    const card = homeCard(page, "kivver");
    const video = card.locator("video");
    await card.scrollIntoViewIfNeeded();
    await expectPlaying(video);

    await video.evaluate((el: HTMLVideoElement) => {
      const events: string[] = [];
      (window as unknown as { hoverEvents: string[] }).hoverEvents = events;
      // `ended` pauses and seeks on its own, so only count what happens mid-clip.
      for (const type of ["pause", "seeking", "emptied"]) {
        el.addEventListener(type, () => {
          if (!el.ended && el.currentTime > 0) events.push(type);
        });
      }
    });
    for (let i = 0; i < 3; i += 1) {
      await card.hover();
      await page.waitForTimeout(250);
      await page.mouse.move(5, 5);
      await page.waitForTimeout(100);
    }
    await expect(video).toHaveCount(1);
    expect(await page.evaluate(() => (window as unknown as { hoverEvents: string[] }).hoverEvents)).toEqual([]);

    const zIndexes = await card.evaluate((el) => ({
      video: Number(getComputedStyle(el.querySelector("video")!).zIndex),
      tag: Number(getComputedStyle(el.querySelector(".model-tag")!).zIndex),
    }));
    expect(zIndexes.tag).toBeGreaterThan(zIndexes.video);
  });

  test("3. when the clip ends it fades to the still image, then replays from the start", async ({ page }) => {
    await installOfflineFixture(page);
    await page.goto("/", { waitUntil: "load" });
    const video = homeCard(page, "kivver").locator("video");
    await homeCard(page, "kivver").scrollIntoViewIfNeeded();
    await expectPlaying(video);

    const steps = await video.evaluate(
      (el: HTMLVideoElement) =>
        new Promise<string[]>((resolve) => {
          const log: string[] = [];
          el.addEventListener("ended", () => log.push("ended"));
          el.addEventListener("transitionend", () => log.push(`opacity ${getComputedStyle(el).opacity}`));
          el.addEventListener("playing", () => {
            log.push(el.currentTime < 0.5 ? "replayed from start" : `resumed at ${el.currentTime}`);
          });
          const poll = setInterval(() => {
            if (log.length < 4) return;
            clearInterval(poll);
            resolve(log.slice(0, 4));
          }, 50);
          el.currentTime = Math.max(0, el.duration - 0.2);
        }),
    );
    // Seeking near the end can fire one extra `playing` first.
    expect(steps.slice(steps.indexOf("ended"))).toEqual(
      ["ended", "opacity 0", "replayed from start", "opacity 1"].slice(0, 4 - steps.indexOf("ended")),
    );
    await expectPlaying(video);
  });

  test("4. keeps the still image when the video errors", async ({ page }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));
    let requests = 0;
    await page.route(R2_VIDEO_GLOB, (route) => {
      requests += 1;
      return route.fulfill({ status: 500, contentType: "text/plain", body: "upstream error" });
    });

    await page.goto("/", { waitUntil: "load" });
    const card = homeCard(page, "kivver");
    await card.scrollIntoViewIfNeeded();
    await expect.poll(() => requests).toBeGreaterThan(0);
    await expect(card.locator("video")).toHaveCount(0);
    const img = card.locator("img.template-image");
    await expect(img).toBeVisible();
    expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    expect(pageErrors).toEqual([]);
    await expect(card.getByRole("alert")).toHaveCount(0);
  });

  test("5. keeps the still image when the browser blocks autoplay", async ({ page }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));
    await page.addInitScript(() => {
      HTMLMediaElement.prototype.play = function play() {
        (window as unknown as { playCalls: number }).playCalls =
          ((window as unknown as { playCalls?: number }).playCalls ?? 0) + 1;
        return Promise.reject(new DOMException("blocked", "NotAllowedError"));
      };
    });
    await installOfflineFixture(page);
    await page.goto("/", { waitUntil: "load" });
    const card = homeCard(page, "kivver");
    await card.scrollIntoViewIfNeeded();
    await expect
      .poll(() => page.evaluate(() => (window as unknown as { playCalls?: number }).playCalls ?? 0))
      .toBeGreaterThan(0);
    await page.waitForTimeout(400);
    await expect(card.locator("video")).toHaveCSS("opacity", "0");
    await expect(card.locator("img.template-image")).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test("6. non-pilot cards request nothing and mount no video", async ({ page }) => {
    const unmapped = sortTemplates(TEMPLATES.map(toGalleryTemplate), "date", "desc")
      .slice(0, 24)
      .find((t) => !Object.hasOwn(PREVIEW_VIDEOS, t.slug));
    test.skip(!unmapped, "All initial visible templates already have preview videos.");

    await installOfflineFixture(page);
    const videoRequests = trackVideoRequests(page);
    await page.goto("/", { waitUntil: "load" });
    await homeCard(page, "kivver").scrollIntoViewIfNeeded();
    await expectPlaying(homeCard(page, "kivver").locator("video"));

    const card = homeCard(page, unmapped!.slug);
    await card.scrollIntoViewIfNeeded();
    await card.hover();
    await page.waitForTimeout(600);
    await expect(card.locator("video")).toHaveCount(0);
    expect(videoRequests.filter((url) => url.includes(`/${unmapped!.slug}.`))).toEqual([]);
  });

  test("7. filtering cards away removes their videos without errors", async ({ page }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));
    await installOfflineFixture(page);
    await page.goto("/", { waitUntil: "load" });
    const card = homeCard(page, "kivver");
    await card.scrollIntoViewIfNeeded();
    await expectPlaying(card.locator("video"));
    const removed = await card.locator("video").elementHandle();

    await page.getByRole("searchbox").first().fill("clearwater");
    await expect(card).toHaveCount(0);
    expect(await removed!.evaluate((el) => (el as HTMLVideoElement).paused && !el.hasAttribute("src"))).toBe(true);
    await homeCard(page, "clearwater").scrollIntoViewIfNeeded();
    await expectPlaying(homeCard(page, "clearwater").locator("video"));
    expect(pageErrors).toEqual([]);
  });

  test("8. data saver keeps the still image with zero video requests", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "connection", { configurable: true, value: { saveData: true } });
    });
    await installOfflineFixture(page);
    const videoRequests = trackVideoRequests(page);
    await page.goto("/", { waitUntil: "load" });
    await expectStillOnly(page, homeCard(page, "kivver"), videoRequests);
  });

  test("10. template detail pages stay a still image", async ({ page }) => {
    await installOfflineFixture(page);
    const videoRequests = trackVideoRequests(page);
    await page.goto("/landing-page-templates/kivver", { waitUntil: "load" });
    const previewImg = page.locator('img[src*="/gallery/kivver.webp"]').first();
    await previewImg.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await expect(previewImg).toBeVisible();
    await expect(page.locator("video")).toHaveCount(0);
    expect(videoRequests).toEqual([]);
  });
});

test.describe("Reduced motion", () => {
  test.use({ viewport: { width: 1440, height: 900 }, contextOptions: { reducedMotion: "reduce" } });

  test("9. keeps the still image with zero video requests", async ({ page }) => {
    await installOfflineFixture(page);
    const videoRequests = trackVideoRequests(page);
    await page.goto("/", { waitUntil: "load" });
    await expectStillOnly(page, homeCard(page, "kivver"), videoRequests);
  });
});

test.describe("Mobile touch viewport", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test("11. keeps the still image with zero video requests", async ({ page }) => {
    await installOfflineFixture(page);
    const videoRequests = trackVideoRequests(page);
    await page.goto("/", { waitUntil: "load" });
    await expectStillOnly(page, homeCard(page, "kivver"), videoRequests);
  });
});
