import { expect, test, type Page } from "@playwright/test";

const PATH = "/templates/hoick";
test.describe.configure({ timeout: 120_000 });

/** Scrolls to a point of the story, in screens. */
const stageTo = (page: Page, screens: number) =>
  page.evaluate((n) => window.scrollTo({ top: document.querySelector<HTMLElement>(".hk-stage")!.offsetHeight * n, behavior: "instant" }), screens);
/** The live house needs a graphics chip. Without one the page shows pictures, which has its own tests. */
async function live(page: Page) {
  await page.goto(PATH);
  const track = page.locator(".hk-track");
  await expect(track).toHaveAttribute("data-mode", /live|still/, { timeout: 90_000 });
  const why = await track.getAttribute("data-why");
  expect(why, "the live house broke while it started").not.toBe("error");
  test.skip(why !== null, "This machine can't draw the live house fast enough.");
}
const sideways = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test.describe("Hoick on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("has one headline, a way to book and a clean console", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(e.message));
    await live(page);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Pull the roof");
    expect(await sideways(page)).toBeLessThanOrEqual(0);
    await page.getByRole("banner").getByRole("link", { name: "Book a demo" }).click();
    await expect(page.getByRole("heading", { name: "Sold before it’s built" })).toBeVisible();
    await expect(page.getByRole("main").getByRole("link", { name: "Book a demo" })).toHaveAttribute("href", /^mailto:/);
    expect(problems).toEqual([]);
  });

  test("the roof can be pulled with the mouse and with the keyboard", async ({ page }) => {
    await live(page);
    const handle = page.getByRole("slider", { name: "Roof height" });
    const height = async () => Number(await handle.getAttribute("aria-valuenow"));
    const before = await height();
    const box = (await handle.boundingBox())!;
    await page.mouse.move(box.x + 32, box.y + 32);
    await page.mouse.down();
    await page.mouse.move(box.x + 32, box.y - 10, { steps: 6 });
    await page.mouse.up();
    const pulled = await height();
    expect(pulled).toBeGreaterThan(before);
    await handle.focus();
    await page.keyboard.press("ArrowDown");
    expect(await height()).toBeLessThan(pulled);
    await page.keyboard.press("Home");
    await expect(handle).toHaveAttribute("aria-valuetext", "7 degrees");
  });

  test("price and quantities follow every choice", async ({ page }) => {
    await live(page);
    await stageTo(page, 7.9);
    const price = page.locator(".hk-price output");
    await expect(price).toHaveText(/^\$\d{3},\d{3}$/);
    const first = await price.textContent();
    await page.getByRole("radio", { name: "Barn" }).check({ force: true });
    await page.getByRole("radio", { name: "Clay tile" }).check({ force: true });
    await page.getByRole("radio", { name: "Brick" }).check({ force: true });
    await expect(price).not.toHaveText(first!);
    await expect(page.locator(".hk-line--choose p")).toContainText("bricks");
    await expect(page.locator(".hk-line--choose p")).toContainText("clay tiles");
    await page.getByRole("slider", { name: "Time of day" }).fill("21");
    await expect(page.locator(".hk-stage")).toHaveAttribute("data-dark", "true");
    await stageTo(page, 17.8);
    await expect(page.locator(".hk-actions .hk-sheet")).toContainText("Barn roof");
  });

  test("the build counts, and the walk names the rooms", async ({ page }) => {
    await live(page);
    await stageTo(page, 5.6);
    await expect(page.locator(".hk-ledger li").filter({ hasText: "studs" })).toBeVisible();
    await stageTo(page, 11.4);
    await expect(page.locator(".hk-room")).toContainText("Living room");
    await stageTo(page, 13.6);
    await expect(page.locator(".hk-room")).toContainText("Kitchen");
  });

  test("scrolling for the visitor stops at their first input", async ({ page }) => {
    await live(page);
    await page.getByRole("button", { name: "Watch it get built" }).click();
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 15_000 }).toBeGreaterThan(300);
    await page.keyboard.press("Shift");
    const stopped = await page.evaluate(() => window.scrollY);
    await page.waitForTimeout(600);
    expect(Math.abs((await page.evaluate(() => window.scrollY)) - stopped)).toBeLessThan(40);
  });
});

test.describe("Hoick on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("fits, folds the dock into tabs and leaves vertical swipes to the page", async ({ page }) => {
    await live(page);
    expect(await sideways(page)).toBeLessThanOrEqual(0);
    expect(await page.locator(".hk-stage").evaluate((el) => getComputedStyle(el).touchAction)).toBe("pan-y");
    await stageTo(page, 7.9);
    await page.getByRole("button", { name: "Walls" }).tap();
    await expect(page.locator(".hk-group[data-group='Walls']")).toBeVisible();
    await expect(page.locator(".hk-group[data-group='Roof']")).toBeHidden();
    await page.locator(".hk-swatch[data-kind='cedar']").tap();
    await expect(page.locator(".hk-line--choose p")).toContainText("cedar");
    expect(await sideways(page)).toBeLessThanOrEqual(0);
    await expect(page.getByRole("group", { name: "Walls" }).getByRole("radio", { name: "Cedar" })).toBeChecked();
  });
});

test.describe("Hoick without motion or scripts", () => {
  for (const mode of [{ name: "reduced motion", options: { reducedMotion: "reduce" as const } }, { name: "no JavaScript", options: { javaScriptEnabled: false } }]) {
    test(`${mode.name} tells the story in pictures`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ ...mode.options, viewport: { width: 1440, height: 900 }, baseURL });
      await page.goto(PATH);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      for (const name of ["Draw it once.", "They stay for dinner.", "Sold before it’s built"]) await expect(page.locator(".hk-stills").getByRole("heading", { name })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollHeight / window.innerHeight)).toBeLessThan(8);
      if (mode.name === "no JavaScript") {
        await expect(page.locator(".hk-pull")).toBeHidden();
        await expect(page.locator(".hk-dock")).toBeHidden();
      }
      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
      await page.close();
    });
  }
});
