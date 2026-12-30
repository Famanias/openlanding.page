import { expect, test, type Page } from "@playwright/test";

const PATH = "/templates/kivver";
test.describe.configure({ timeout: 120_000 });

/** Scrolls to a point of the story, in screens. */
const stageTo = (page: Page, screens: number) =>
  page.evaluate((n) => window.scrollTo({ top: document.querySelector<HTMLElement>(".kv-stage")!.offsetHeight * n, behavior: "instant" }), screens);
/** The live quilt needs a graphics chip. Without one the page shows pictures, which has its own tests. */
async function live(page: Page) {
  await page.goto(PATH);
  const track = page.locator(".kv-track");
  await expect(track).toHaveAttribute("data-mode", /live|still/, { timeout: 90_000 });
  const why = await track.getAttribute("data-why");
  expect(why, "the live quilt broke while it started").not.toBe("error");
  test.skip((await track.getAttribute("data-mode")) === "still", "This machine draws too slowly for the live quilt.");
}
const sideways = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const scene = (page: Page, name: string) => expect(page.locator(".kv-stage")).toHaveAttribute("data-scene", name, { timeout: 20_000 });

test.describe("Kivver on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("has one headline, a clean console, and a link that flies to the homes", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(e.message));
    await live(page);
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("See both sides");
    expect(await sideways(page)).toBeLessThanOrEqual(0);
    await page.locator(".kv-hero").getByRole("link", { name: "Find a home" }).click();
    await scene(page, "find");
    expect(problems).toEqual([]);
  });

  test("the quilt can be pulled", async ({ page }) => {
    await live(page);
    await page.mouse.move(900, 720);
    await page.mouse.down();
    await page.mouse.move(960, 600, { steps: 8 });
    await page.mouse.up();
    await expect(page.locator(".kv-tug")).toHaveAttribute("data-done", "true");
  });

  test("needs narrow the homes down, and a list names them", async ({ page }) => {
    await live(page);
    await stageTo(page, 2.4);
    await scene(page, "find");
    const count = page.locator(".kv-dock .kv-count span");
    await expect(count).toHaveText("9 homes fit");
    await page.locator(".kv-dock").getByRole("checkbox", { name: "Memory care" }).check();
    await expect(count).toHaveText("5 homes fit");
    await page.getByRole("button", { name: "Show list" }).click();
    await expect(page.locator(".kv-listing li")).toHaveCount(5);
    await page.locator(".kv-listing").getByRole("button", { name: /Paddock Lane/ }).click();
    await expect(page.locator(".kv-card h2")).toHaveText("Paddock Lane");
    await scene(page, "hold");
  });

  test("a patch turns over by button, by drag and by scrolling", async ({ page }) => {
    await live(page);
    await stageTo(page, 4.8);
    await scene(page, "hold");
    const card = page.locator(".kv-card");
    await expect(card).toHaveAttribute("data-back", "false");
    await page.getByRole("button", { name: "The record" }).click();
    await expect(card).toHaveAttribute("data-back", "true");
    await expect(card).toContainText("DEMO-0417");
    await page.getByRole("button", { name: "Their words" }).click();
    await expect(card).toHaveAttribute("data-back", "false");
    await page.mouse.move(380, 420);
    await page.mouse.down();
    await page.mouse.move(760, 420, { steps: 12 });
    await page.mouse.up();
    await expect(card).toHaveAttribute("data-back", "true");
    await page.getByRole("button", { name: "Next home" }).click();
    await expect(card.locator("h2")).not.toHaveText("Redbud House");
    await stageTo(page, 6.4);
    await expect(card).toHaveAttribute("data-back", "true");
  });

  test("the story ends in a room, and its button goes back to the homes", async ({ page }) => {
    await live(page);
    await stageTo(page, 8.4);
    await expect(page.getByRole("link", { name: "Add your home" })).toBeVisible();
    await stageTo(page, 11.2);
    await scene(page, "ready");
    await page.locator(".kv-ready").getByRole("button", { name: "Find a home" }).click();
    await scene(page, "find");
  });
});

test.describe("Kivver on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("fits, and leaves vertical swipes to the page", async ({ page }) => {
    await live(page);
    expect(await sideways(page)).toBeLessThanOrEqual(0);
    expect(await page.locator(".kv-stage").evaluate((el) => getComputedStyle(el).touchAction)).toBe("pan-y");
    await stageTo(page, 4.8);
    await scene(page, "hold");
    await page.getByRole("button", { name: "The record" }).tap();
    await expect(page.locator(".kv-card")).toContainText("Family care home");
    await page.locator(".kv-card").getByRole("button", { name: "Next home" }).tap();
    await expect(page.locator(".kv-card h2")).not.toHaveText("Redbud House");
    expect(await sideways(page)).toBeLessThanOrEqual(0);
  });
});

test.describe("Kivver without motion or scripts", () => {
  for (const mode of [{ name: "reduced motion", options: { reducedMotion: "reduce" as const } }, { name: "no JavaScript", options: { javaScriptEnabled: false } }]) {
    test(`${mode.name} shows pictures and every home`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ ...mode.options, viewport: { width: 1440, height: 900 }, baseURL });
      await page.goto(PATH);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const stills = page.locator(".kv-stills");
      for (const name of ["Find a home", "Run a care home?", "There’s a room ready"]) await expect(stills.getByRole("heading", { name })).toBeVisible();
      if (mode.name === "no JavaScript") {
        await expect(stills.locator(".kv-needs")).toBeHidden();
        await expect(stills.locator(".kv-cards li:visible")).toHaveCount(15);
        await expect(stills.getByText("DEMO-0417")).toBeVisible();
      } else {
        await expect(page.locator(".kv-track")).toHaveAttribute("data-mode", "still");
        await stills.getByRole("checkbox", { name: "Memory care" }).check();
        await expect(stills.locator(".kv-cards li:visible")).toHaveCount(5);
        const card = stills.locator(".kv-cards li:visible").first();
        await expect(card.locator('[data-side="front"]')).toBeVisible();
        await expect(card.locator('[data-side="back"]')).toBeHidden();
        await card.getByRole("button", { name: "Turn it over" }).click();
        await expect(card.locator('[data-side="back"]')).toBeVisible();
        await expect(card.locator('[data-side="back"]')).toContainText("DEMO-");
        await expect(card.locator('[data-side="front"]')).toBeHidden();
      }
      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
      await page.close();
    });
  }
});
