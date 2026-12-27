import { expect, test, type Page } from "@playwright/test";

const PATH = "/templates/metal-tv";

/** Scrolls to a point of the story, in screens. */
const stageTo = (page: Page, screens: number) =>
  page.evaluate((n) => window.scrollTo({ top: document.querySelector<HTMLElement>(".mt-stage")!.offsetHeight * n, behavior: "instant" }), screens);
const screensDown = (page: Page) => page.evaluate(() => window.scrollY / window.innerHeight);
const live = async (page: Page) => {
  await page.goto(PATH);
  await expect(page.locator(".mt-track")).toHaveAttribute("data-mode", "live", { timeout: 30_000 });
};

test.describe("Metal TV on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("has one headline, a way to the project and a clean console", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(e.message));
    await live(page);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("You had to be there.");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const downloads = page.getByRole("link", { name: "Download" });
    await expect(downloads).toHaveCount(2);
    for (const link of await downloads.all()) await expect(link).toHaveAttribute("href", "https://github.com/Famanias/metal-tv/releases/latest/download/MetalTV-App-win-Setup.exe");
    await expect(page.getByRole("link", { name: "code is on GitHub" })).toHaveAttribute("href", "https://github.com/Famanias/metal-tv");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(problems).toEqual([]);
  });

  test("scrolling ends in the app, with the picture inside its player", async ({ page }) => {
    await live(page);
    await expect(page.locator(".mt-app")).toBeHidden();
    await stageTo(page, 6.4);
    await expect(page.getByText("It was already recording.")).toBeVisible();
    const window_ = page.locator(".mt-app");
    await expect(window_).toBeVisible();
    await expect(page.getByRole("button", { name: "Rewind" })).toBeHidden();
    await expect.poll(async () => Math.round((await window_.boundingBox())!.width)).toBeLessThan(1440);
    // The last of the ten captures of the timeline.
    await expect.poll(() => page.locator(".mt-strip img").evaluate((el) => el.style.transform)).toContain("-90%");
  });

  test("Rewind scrolls to the standing tower and stops for the visitor", async ({ page }) => {
    await live(page);
    await page.getByRole("button", { name: "Rewind" }).click();
    await expect.poll(() => screensDown(page), { timeout: 15_000 }).toBeGreaterThan(0.4);
    await page.keyboard.press("Shift");
    const stopped = await screensDown(page);
    await page.waitForTimeout(600);
    expect(Math.abs((await screensDown(page)) - stopped)).toBeLessThan(0.05);
  });

  test("the real F8 key saves the clip and plays it", async ({ page }) => {
    await live(page);
    await page.keyboard.press("F8");
    await page.waitForTimeout(400);
    expect(await screensDown(page)).toBe(0);
    await stageTo(page, 3.15);
    await expect(page.locator(".mt-press")).toBeVisible();
    await page.keyboard.press("F8");
    await expect(page.getByAltText("Clip saved")).toBeVisible({ timeout: 10_000 });
    await expect.poll(() => screensDown(page), { timeout: 20_000 }).toBeGreaterThan(6);
  });

  test("tools work with the mouse and the arrow keys", async ({ page }) => {
    await page.goto(`${PATH}#tools`);
    await page.getByRole("tab", { name: "Cut" }).click();
    await expect(page.getByRole("tabpanel", { name: "Cut" })).toContainText("Trim it");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab", { name: "Hide" })).toBeFocused();
    await page.keyboard.press("End");
    await expect(page.getByRole("tab", { name: "Send" })).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
    await expect(page.getByRole("tabpanel", { name: "Find" })).toBeVisible();
  });

  test("the ball knocks a word over and scrolling back picks it up", async ({ page }) => {
    await page.goto(PATH);
    const row = page.locator(".mt-row").first();
    const letter = row.locator(".mt-word > span").first();
    const place = (at: number) => row.evaluate((el, k) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - window.innerHeight * k, behavior: "instant" }), at);
    await place(0.1);
    await expect.poll(() => letter.evaluate((el) => el.style.transform)).toMatch(/rotate\(-?[5-9]\d|rotate\(1\d\d/);
    await place(0.9);
    await expect.poll(() => letter.evaluate((el) => el.style.transform)).toContain("rotate(0deg)");
  });
});

test.describe("Metal TV on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("never scrolls sideways and the robot jumps", async ({ page }) => {
    await live(page);
    await stageTo(page, 6.4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
    const key = page.locator(".mt-finale").getByRole("button", { name: "Save the clip (F8)" });
    await key.scrollIntoViewIfNeeded();
    await key.tap();
    await expect(page.locator(".mt-robot")).toHaveAttribute("data-jump", "true");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  });
});

test.describe("Metal TV without motion or scripts", () => {
  for (const mode of [{ name: "reduced motion", options: { reducedMotion: "reduce" as const } }, { name: "no JavaScript", options: { javaScriptEnabled: false } }]) {
    test(`${mode.name} shows the story as two stills`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ ...mode.options, viewport: { width: 1440, height: 900 }, baseURL });
      await page.goto(PATH);
      const rubble = page.getByAltText(/sits dizzy in the rubble/);
      await expect(rubble).toBeVisible();
      expect((await rubble.boundingBox())!.height).toBe(900);
      await expect(page.locator(".mt-canvas")).toBeHidden();
      await expect(page.locator(".mt-press")).toBeHidden();
      const app = (await page.locator(".mt-app").boundingBox())!;
      expect(app.y).toBeGreaterThan(900);
      expect(app.x).toBeGreaterThan(0);
      expect((await page.locator("#tools").boundingBox())!.y).toBeGreaterThan(app.y + app.height);
      await expect(page.locator(".mt-screen:visible")).toHaveCount(mode.name === "no JavaScript" ? 4 : 1);
      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
      await page.close();
    });
  }
});
