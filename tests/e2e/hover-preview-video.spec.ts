import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { toGalleryTemplate } from "../../src/app/(index)/data/categories";
import { sortTemplates } from "../../src/app/(index)/data/filters";
import { PREVIEW_VIDEOS } from "../../src/app/(index)/data/preview-videos";
import { TEMPLATES } from "../../src/app/(index)/data/templates";

const LIVE_R2 = process.env.LIVE_R2_E2E === "1";
const FIXTURE_MP4 = readFileSync(
  path.resolve(process.cwd(), "tests/e2e/fixtures/preview-sample.mp4"),
);
const R2_VIDEO_GLOB = "https://previews.openlanding.page/videos/*.mp4*";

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

test.describe("Hover-loaded R2 preview videos", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("1. fires zero video requests on initial load and scroll on / and /landing-page-templates/category/3d", async ({
    page,
  }) => {
    await installOfflineFixture(page);
    const videoRequests = trackVideoRequests(page);

    for (const routePath of ["/", "/landing-page-templates/category/3d"]) {
      await page.goto(routePath, { waitUntil: "networkidle" });
      await expect(page.locator("video")).toHaveCount(0);
      await page.evaluate(() => window.scrollTo({ top: 1200, behavior: "instant" }));
      await page.waitForTimeout(300);
      await expect(page.locator("video")).toHaveCount(0);
    }

    expect(videoRequests).toEqual([]);
  });

  test("2. rapid cursor sweep (<180ms) across pilot cards fires zero video requests", async ({
    page,
  }) => {
    await installOfflineFixture(page);
    const videoRequests = trackVideoRequests(page);
    await page.goto("/", { waitUntil: "networkidle" });

    for (const slug of ["kivver", "hoick", "marvo"]) {
      const media = homeCard(page, slug).locator(".hover-preview-media");
      await media.scrollIntoViewIfNeeded();
      await media.hover();
      await page.waitForTimeout(60);
      await page.mouse.move(5, 5);
      await page.waitForTimeout(40);
    }

    await page.waitForTimeout(300);
    await expect(page.locator("video")).toHaveCount(0);
    expect(videoRequests).toEqual([]);
  });

  test("3. desktop hover (>180ms) plays preview video smoothly on / and category hub, keeps model tag above, and unmounts on leave", async ({
    page,
  }) => {
    await installOfflineFixture(page);

    // Homepage gallery card
    await page.goto("/", { waitUntil: "networkidle" });
    const card = homeCard(page, "kivver");
    const media = card.locator(".hover-preview-media");
    await media.scrollIntoViewIfNeeded();

    const homeResponse = page.waitForResponse(
      (res) =>
        res.url().includes("previews.openlanding.page/videos/kivver.mp4?v=") &&
        res.request().method() === "GET",
    );
    await media.hover();
    const res1 = await homeResponse;
    expect([200, 206]).toContain(res1.status());

    const video = card.locator("video.hover-preview-video");
    await expect(video).toHaveAttribute("data-ready", "true", { timeout: 10_000 });
    expect(await video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(false);

    const modelTag = card.locator(".model-tag");
    await expect(modelTag).toBeVisible();
    const zIndexes = await card.evaluate((el) => {
      const v = el.querySelector("video.hover-preview-video");
      const tag = el.querySelector(".model-tag");
      return {
        videoZ: v ? Number(getComputedStyle(v).zIndex) : -1,
        tagZ: tag ? Number(getComputedStyle(tag).zIndex) : -1,
      };
    });
    expect(zIndexes.tagZ).toBeGreaterThan(zIndexes.videoZ);

    await page.mouse.move(5, 5);
    await expect(card.locator("video")).toHaveCount(0);

    // Category hub card
    await page.goto("/landing-page-templates/category/3d", { waitUntil: "networkidle" });
    const hub = hubCard(page, "kivver");
    const hubMedia = hub.locator(".hover-preview-media");
    await hubMedia.scrollIntoViewIfNeeded();

    const hubResponse = page.waitForResponse(
      (res) =>
        res.url().includes("previews.openlanding.page/videos/kivver.mp4?v=") &&
        res.request().method() === "GET",
    );
    await hubMedia.hover();
    const res2 = await hubResponse;
    expect([200, 206]).toContain(res2.status());

    const hubVideo = hub.locator("video.hover-preview-video");
    await expect(hubVideo).toHaveAttribute("data-ready", "true", { timeout: 10_000 });
    expect(await hubVideo.evaluate((el: HTMLVideoElement) => el.paused)).toBe(false);

    await page.mouse.move(5, 5);
    await expect(hub.locator("video")).toHaveCount(0);
  });

  test("4. fast leave right after mount does NOT poison the card on subsequent re-hover", async ({
    page,
  }) => {
    await installOfflineFixture(page);
    await page.goto("/", { waitUntil: "networkidle" });

    const card = homeCard(page, "kivver");
    const media = card.locator(".hover-preview-media");
    await media.scrollIntoViewIfNeeded();

    await media.hover();
    await page.waitForTimeout(210);
    await page.mouse.move(5, 5);
    await expect(card.locator("video")).toHaveCount(0);

    await page.waitForTimeout(150);
    await media.hover();

    const video = card.locator("video.hover-preview-video");
    await expect(video).toHaveAttribute("data-ready", "true", { timeout: 10_000 });
    expect(await video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(false);
  });

  test("5. hovering a non-pilot card fires zero R2 requests and mounts zero video nodes", async ({
    page,
  }) => {
    const initialVisible = sortTemplates(TEMPLATES.map(toGalleryTemplate), "date", "desc").slice(
      0,
      24,
    );
    const unmapped = initialVisible.find((t) => !Object.hasOwn(PREVIEW_VIDEOS, t.slug));
    test.skip(!unmapped, "All initial visible templates already have preview videos.");

    await installOfflineFixture(page);
    const videoRequests = trackVideoRequests(page);
    await page.goto("/", { waitUntil: "networkidle" });

    const card = homeCard(page, unmapped!.slug);
    const media = card.locator(".hover-preview-media");
    await media.scrollIntoViewIfNeeded();
    await media.hover();
    await page.waitForTimeout(400);

    await expect(card.locator("video")).toHaveCount(0);
    expect(videoRequests).toEqual([]);
  });

  test("6. network/decode HTTP 500 silently falls back to static WebP with zero page errors", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.route("https://previews.openlanding.page/videos/kivver.mp4*", (route) =>
      route.fulfill({ status: 500, contentType: "text/plain", body: "upstream error" }),
    );

    await page.goto("/", { waitUntil: "networkidle" });
    const card = homeCard(page, "kivver");
    const media = card.locator(".hover-preview-media");
    await media.scrollIntoViewIfNeeded();

    await media.hover();
    await page.waitForTimeout(450);

    await expect(card.locator("video")).toHaveCount(0);
    const img = card.locator("img.template-image");
    await expect(img).toBeVisible();
    expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    expect(pageErrors).toEqual([]);
    await expect(card.getByRole("alert")).toHaveCount(0);
  });

  test("8. hybrid desktop touch (pointerType: touch) fires zero requests and mounts zero videos", async ({
    page,
  }) => {
    await installOfflineFixture(page);
    const videoRequests = trackVideoRequests(page);
    await page.goto("/", { waitUntil: "networkidle" });

    const card = homeCard(page, "kivver");
    const media = card.locator(".hover-preview-media");
    await media.scrollIntoViewIfNeeded();

    await media.evaluate((el) => {
      el.dispatchEvent(
        new PointerEvent("pointerenter", {
          pointerType: "touch",
          bubbles: true,
        }),
      );
    });
    await page.waitForTimeout(350);

    await expect(card.locator("video")).toHaveCount(0);
    expect(videoRequests).toEqual([]);
  });

  test("9. prefers-reduced-motion: reduce and template detail page stay static WebP", async ({
    browser,
    baseURL,
  }) => {
    // Reduced motion on /
    const reducedContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
      baseURL,
    });
    try {
      const page = await reducedContext.newPage();
      await installOfflineFixture(page);
      const videoRequests = trackVideoRequests(page);
      await page.goto("/", { waitUntil: "networkidle" });

      const media = homeCard(page, "kivver").locator(".hover-preview-media");
      await media.scrollIntoViewIfNeeded();
      await media.hover();
      await page.waitForTimeout(400);

      await expect(page.locator("video")).toHaveCount(0);
      expect(videoRequests).toEqual([]);
    } finally {
      await reducedContext.close();
    }

    // Template detail page (/landing-page-templates/kivver)
    const detailContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      baseURL,
    });
    try {
      const page = await detailContext.newPage();
      await installOfflineFixture(page);
      const videoRequests = trackVideoRequests(page);
      await page.goto("/landing-page-templates/kivver", { waitUntil: "networkidle" });

      const previewImg = page.locator('img[src*="/gallery/kivver.webp"]').first();
      await expect(previewImg).toBeVisible();
      await previewImg.hover();
      await page.waitForTimeout(400);

      await expect(page.locator("video")).toHaveCount(0);
      expect(videoRequests).toEqual([]);
    } finally {
      await detailContext.close();
    }
  });
});

test.describe("Mobile touch viewport", () => {
  test.use({
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
  });

  test("7. stays static WebP on mobile touch viewport with zero R2 requests", async ({ page }) => {
    await installOfflineFixture(page);
    const videoRequests = trackVideoRequests(page);
    await page.goto("/", { waitUntil: "networkidle" });

    const card = homeCard(page, "kivver");
    const media = card.locator(".hover-preview-media");
    await media.scrollIntoViewIfNeeded();
    await media.dispatchEvent("pointerenter", { pointerType: "touch" });
    await page.waitForTimeout(400);

    await expect(card.locator("video")).toHaveCount(0);
    expect(videoRequests).toEqual([]);
  });
});
