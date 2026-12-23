import { expect, test, type Page } from "@playwright/test";

const PATH = "/templates/largo";

/** Scrolls to a distance past the top of the climb, in stage heights, once the wall has finished moving. */
async function pastTheClimb(page: Page, stages: number) {
  await page.evaluate((n) => {
    const wall = document.querySelector<HTMLElement>(".lg-wall")!.offsetWidth;
    const vh = document.querySelector<HTMLElement>(".lg-stage")!.offsetHeight;
    window.scrollTo({ top: wall * 4 * (1 - 0.1761) - vh * 0.55 + vh * n, behavior: "instant" });
  }, stages);
}

const angle = (page: Page) =>
  page.locator(".lg-load").evaluate((el) => Math.abs(Number(/rotate\(([-\d.]+)deg/.exec((el as HTMLElement).style.transform)?.[1] ?? 0)));

test.describe("Largo on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("has one headline, a price link and a clean console", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(e.message));
    await page.goto(PATH);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("We move pianos. Slowly.");
    await expect(page.getByRole("link", { name: "Price my piano" })).toHaveAttribute("href", "#price");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(page.getByText("Take your time.")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(problems).toEqual([]);
  });

  test("lifts the piano through the window, sets it down and lets go of the slings", async ({ page }) => {
    await page.goto(PATH);
    const stage = page.locator(".lg-stage");
    await expect(page.locator(".lg-room")).toBeHidden();
    await pastTheClimb(page, 0.4);
    await expect(page.locator(".lg-room")).toBeVisible();
    await expect(stage).toHaveAttribute("data-landed", "false");
    await pastTheClimb(page, 1.95);
    await expect(stage).toHaveAttribute("data-landed", "true");
    await expect(page.locator(".lg-down span").first()).toHaveCSS("opacity", "1");
    expect(await page.locator(".lg-slings").evaluate((el) => el.getBoundingClientRect().bottom)).toBeLessThan(0);
  });

  test("a poke makes it swing, and it settles again", async ({ page }) => {
    await page.goto(PATH);
    await expect.poll(() => angle(page), { timeout: 10_000 }).toBeLessThan(0.05);
    await page.locator(".lg-load img").first().dispatchEvent("pointerdown");
    await expect(page.locator(".lg-tempo-name")).toHaveText("Hands off.");
    await expect.poll(() => angle(page)).toBeGreaterThan(1);
    await expect.poll(() => angle(page), { timeout: 10_000 }).toBeLessThan(0.05);
    await expect(page.locator(".lg-tempo-name")).toHaveText("Largo");
  });

  test("prices by instrument and floor, then books without sending anything", async ({ page }) => {
    const posts: string[] = [];
    page.on("request", (r) => r.method() === "POST" && r.postData()?.includes("dana@example.com") && posts.push(r.url()));
    await page.goto(`${PATH}#price`);
    const total = page.getByRole("status");
    await expect(total).toContainText("£1300");
    await page.getByRole("radio", { name: /Harp 40/ }).check({ force: true });
    await expect(total).toContainText("£170");
    await expect(total).toContainText("Up the stairs.");
    await page.getByRole("radio", { name: "G", exact: true }).check({ force: true });
    await expect(total).toContainText("Through the door.");

    await page.getByRole("button", { name: "Book this lift" }).click();
    await page.getByRole("button", { name: "Send it" }).click();
    await expect(page.getByText("Pick a day.")).toBeVisible();
    await expect(page.getByLabel("Day")).toBeFocused();
    await page.getByLabel("Day").fill("2999-01-01");
    await page.getByLabel("Email").fill("dana@example.com");
    await page.getByRole("button", { name: "Send it" }).click();
    await expect(page.getByText("Pencilled in.")).toBeVisible();
    await expect(page.getByText("nothing was sent")).toBeVisible();
    expect(posts).toEqual([]);
  });

  test("the keyboard opens one photo at a time and follows the arrow keys", async ({ page }) => {
    await page.goto(PATH);
    const keys = page.getByRole("tab");
    await expect(keys).toHaveCount(7);
    await expect(page.getByRole("tab", { name: /^A\./ })).toHaveAttribute("aria-selected", "true");
    await page.getByRole("tab", { name: /^A\./ }).focus();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab", { name: /^C\./ })).toBeFocused();
    await expect(page.locator('[role="tab"][aria-selected="true"]')).toHaveCount(1);
    const sound = page.getByRole("button", { name: /^Sound/ });
    await sound.click();
    await expect(sound).toHaveText("Sound off");
  });
});

test.describe("Largo on a phone", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test("never scrolls sideways and keeps every painted line on screen", async ({ page }) => {
    await page.goto(PATH);
    expect(await page.evaluate(() => window.innerWidth)).toBe(375);
    for (const line of await page.locator(".lg-storey").all()) {
      const y = await line.evaluate((el) => {
        const wall = document.querySelector<HTMLElement>(".lg-wall")!;
        return Math.max(0, window.innerHeight * 0.6 - (el.getBoundingClientRect().top - wall.getBoundingClientRect().bottom + window.innerHeight));
      });
      await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
      await page.waitForTimeout(400);
      const box = (await line.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(375);
    }
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  });
});

test.describe("Largo without motion or scripts", () => {
  for (const mode of [{ name: "reduced motion", options: { reducedMotion: "reduce" as const } }, { name: "no JavaScript", options: { javaScriptEnabled: false } }]) {
    test(`${mode.name} shows the still version with the piano already down`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ ...mode.options, viewport: { width: 1440, height: 900 }, baseURL });
      await page.goto(PATH);
      expect(await page.locator(".lg-stage").evaluate((el) => getComputedStyle(el).position)).toBe("static");
      await expect(page.getByAltText("A black concert grand piano standing in the room")).toBeVisible();
      await expect(page.locator(".lg-down span").first()).toHaveCSS("opacity", "1");
      await expect(page.locator(".lg-lid")).toBeHidden();
      // The crew belong on the pavement in the first screen, not in the room below it.
      const crew = (await page.getByAltText(/Two movers in ivory overalls/).boundingBox())!;
      expect(crew.y).toBeGreaterThan(0);
      expect(crew.y + crew.height).toBeLessThan(900);
      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
      await page.close();
    });
  }
});
