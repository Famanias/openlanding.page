import { expect, test, type Page } from "@playwright/test";

const PATH = "/templates/marvo";
const RIDE_LENGTH = 7.6;

/** Scrolls to a point in the ride, in screens. */
const rideTo = (page: Page, screens: number) =>
  page.evaluate((n) => window.scrollTo({ top: document.querySelector<HTMLElement>(".mv-stage")!.offsetHeight * n, behavior: "instant" }), screens);

const live = async (page: Page) => {
  await page.goto(PATH);
  await expect(page.locator(".mv-track")).toHaveAttribute("data-mode", "live", { timeout: 20_000 });
};

test.describe("Marvo on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("has one headline, a way in and a clean console", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(e.message));
    await live(page);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Wash me. Marvo car wash.");
    await expect(page.getByRole("link", { name: "Start the wash" })).toHaveAttribute("href", "#washes");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(page.getByRole("link", { name: "Go again" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(problems).toEqual([]);
  });

  test("the ride shows its signs in order and ends squeaky", async ({ page }) => {
    await live(page);
    const stage = page.locator(".mv-stage");
    for (const [screens, caption] of [[1.3, "windows"], [3.1, "neutral"], [4.4, "none"], [5.4, "breathe"], [RIDE_LENGTH, "squeaky"]] as const) {
      await rideTo(page, screens);
      await expect(stage).toHaveAttribute("data-caption", caption);
    }
    await expect(page.getByRole("link", { name: "Pick your wash" })).toBeVisible();
  });

  test("the conveyor pulls the page along until the visitor takes over", async ({ page }) => {
    await live(page);
    await page.getByRole("link", { name: "Start the wash" }).click();
    await expect.poll(() => page.evaluate(() => window.scrollY / window.innerHeight), { timeout: 10_000 }).toBeGreaterThan(0.6);
    await page.keyboard.press("Shift");
    const stopped = await page.evaluate(() => window.scrollY);
    await page.waitForTimeout(500);
    expect(Math.abs((await page.evaluate(() => window.scrollY)) - stopped)).toBeLessThan(40);
  });

  test("prices follow the dirt, the brush washes the car and a ticket prints", async ({ page }) => {
    await page.goto(`${PATH}#washes`);
    const ticket = page.getByRole("status");
    await expect(page.getByRole("button", { name: "Wash it for $16" })).toBeVisible();
    await page.getByRole("radio", { name: "Don’t ask" }).check({ force: true });
    await expect(page.getByAltText(/bird’s nest on the roof/)).toBeAttached();
    await page.getByRole("button", { name: "Wash it for $24" }).click();
    await expect(ticket).toContainText("$24", { timeout: 8000 });
    await expect(ticket.locator("strong")).toHaveText(/^[1-9]\d{3}$/);
    await expect(ticket).toContainText("nothing was charged");
    await page.getByRole("button", { name: "Get it dirty again" }).click();
    // The brush rolls all the way back, and no second ticket prints on the way.
    await expect(page.getByRole("slider", { name: "Drag the brush across the car" })).toHaveValue("0");
    await expect(ticket).toBeEmpty();
    await expect(page.getByRole("button", { name: "Wash it for $24" })).toBeVisible();
  });

  test("the brush works from the keyboard", async ({ page }) => {
    await page.goto(`${PATH}#washes`);
    const brush = page.getByRole("slider", { name: "Drag the brush across the car" });
    await brush.focus();
    await page.keyboard.press("End");
    await expect(page.getByRole("status")).toContainText("Muddy");
  });

  test("close-ups are wiped on hover and from the keyboard", async ({ page }) => {
    await page.goto(PATH);
    const lamp = page.getByRole("button", { name: "Wipe the headlight" });
    await lamp.scrollIntoViewIfNeeded();
    await lamp.focus();
    await page.keyboard.press("Enter");
    await expect(lamp).toHaveAttribute("aria-pressed", "true");
    await page.keyboard.press("Enter");
    await expect(lamp).toHaveAttribute("aria-pressed", "false");
    await lamp.hover();
    await expect(lamp).toHaveAttribute("aria-pressed", "true");
  });

  test("the pigeon does what pigeons do", async ({ page }) => {
    await page.goto(PATH);
    const finale = page.locator(".mv-finale");
    await expect(finale).toHaveAttribute("data-hit", "false");
    await finale.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" }));
    await expect(finale).toHaveAttribute("data-hit", "true", { timeout: 6000 });
    await expect(page.getByRole("heading", { name: "That was quick." })).toBeVisible();
  });
});

test.describe("Marvo on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("never scrolls sideways, and the ticket leaves the button alone", async ({ page }) => {
    await live(page);
    await page.getByRole("button", { name: "Wash it for $16" }).tap();
    const paper = page.locator(".mv-paper");
    await expect(paper).toBeVisible({ timeout: 8000 });
    const button = (await page.getByRole("button", { name: "Get it dirty again" }).boundingBox())!;
    const ticket = (await page.locator(".mv-ticket").boundingBox())!;
    expect(ticket.y).toBeGreaterThanOrEqual(button.y + button.height);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  });
});

test.describe("Marvo without motion or scripts", () => {
  for (const mode of [{ name: "reduced motion", options: { reducedMotion: "reduce" as const } }, { name: "no JavaScript", options: { javaScriptEnabled: false } }]) {
    test(`${mode.name} shows both ends of the ride as stills`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ ...mode.options, viewport: { width: 1440, height: 900 }, baseURL });
      await page.goto(PATH);
      const dirty = page.getByAltText(/WASH ME written in the dust/);
      await expect(dirty).toBeVisible();
      expect((await dirty.boundingBox())!.height).toBe(900);
      await expect(page.locator(".mv-glass")).toBeHidden();
      const clean = page.getByAltText(/spotless, looking down an empty desert road/);
      expect((await clean.boundingBox())!.y).toBe(900);
      await expect(page.getByRole("link", { name: "Pick your wash" })).toBeVisible();
      const bay = (await page.locator("#washes").boundingBox())!;
      expect(bay.y).toBe(1800);
      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
      await page.close();
    });
  }
});
