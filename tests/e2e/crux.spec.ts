import { expect, test } from "@playwright/test";

const PATH = "/templates/crux";

test.describe("CRUX on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("renders one headline, clean console, and zero horizontal overflow", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto(PATH, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Find your crux.");
    await expect(page.getByRole("link", { name: "Book first climb" })).toHaveAttribute("href", "#book");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });

  test("scroll climbs Problem 14 to TOP and marks the route SENT", async ({ page }) => {
    await page.goto(PATH, { waitUntil: "networkidle" });
    const stage = page.locator(".cx-stage");
    await expect(stage).toHaveAttribute("data-sent", "false");

    await page.evaluate(() => {
      const track = document.querySelector<HTMLElement>(".cx-track")!;
      const top = track.getBoundingClientRect().top + window.scrollY;
      const span = track.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + span * 0.96, behavior: "instant" });
    });

    await expect(stage).toHaveAttribute("data-sent", "true");
    await expect(page.locator(".cx-header")).toHaveAttribute("data-sent", "true");
  });

  test("switches problem board circuits and updates pass totals", async ({ page }) => {
    await page.goto(`${PATH}#problems`, { waitUntil: "networkidle" });
    await page.getByRole("tab", { name: "V6–V7" }).click();
    await expect(page.locator(".cx-beta-title")).toHaveText("Redline Dyno");

    await page.locator("#passes").scrollIntoViewIfNeeded();
    await expect(page.locator(".cx-price-num")).toHaveText("$30");
    await page.getByRole("tab", { name: "Monthly" }).click();
    await expect(page.locator(".cx-price-num")).toHaveText("$104");
  });

  test("validates booking form locally with zero network requests", async ({ page }) => {
    const posts: string[] = [];
    page.on("request", (req) => {
      if (req.method() === "POST" && req.postData()?.includes("climber@crux.example")) posts.push(req.url());
    });

    await page.goto(`${PATH}#book`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Hold my pass" }).click();
    await expect(page.getByRole("alert")).toHaveText("Enter an email for your wall pass.");
    await page.getByLabel("Email address").fill("climber@crux.example");
    await page.getByRole("button", { name: "Hold my pass" }).click();
    await expect(page.getByRole("status")).toContainText("WALL PASS");
    await expect(page.getByRole("status")).toContainText("nothing was sent");
    expect(posts).toEqual([]);
  });
});

test.describe("CRUX on mobile", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test("fits cleanly at 375px with zero sideways scroll", async ({ page }) => {
    await page.goto(PATH, { waitUntil: "networkidle" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});

test.describe("CRUX under reduced motion and no JavaScript", () => {
  for (const mode of [
    { name: "reduced motion", options: { reducedMotion: "reduce" as const } },
    { name: "no JavaScript", options: { javaScriptEnabled: false } },
  ]) {
    test(`${mode.name} renders unpinned and readable`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ ...mode.options, viewport: { width: 1440, height: 900 }, baseURL });
      await page.goto(PATH);
      expect(await page.locator(".cx-stage").evaluate((el) => getComputedStyle(el).position)).toBe("static");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await page.close();
    });
  }
});
