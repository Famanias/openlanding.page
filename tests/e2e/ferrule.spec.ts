import { expect, test } from "@playwright/test";

const PATH = "/templates/ferrule";

test.describe("FERRULE on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("renders clean headline, no console errors, and zero horizontal overflow", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto(PATH, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Architect");
    await expect(page.locator(".fr-header")).toHaveAttribute("data-chapter", "0");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });

  test("scroll transitions across all three instruments and updates header tab state", async ({ page }) => {
    await page.goto(PATH, { waitUntil: "networkidle" });

    await page.evaluate(() => {
      const track = document.querySelector<HTMLElement>("[data-fr-track]")!;
      const top = track.getBoundingClientRect().top + window.scrollY;
      const span = track.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + span * 0.56, behavior: "instant" });
    });
    await expect(page.locator(".fr-header")).toHaveAttribute("data-chapter", "1");

    await page.evaluate(() => {
      const track = document.querySelector<HTMLElement>("[data-fr-track]")!;
      const top = track.getBoundingClientRect().top + window.scrollY;
      const span = track.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + span * 0.91, behavior: "instant" });
    });
    await expect(page.locator(".fr-header")).toHaveAttribute("data-chapter", "2");
  });

  test("switches inks, adds items to tray drawer, updates subtotal, and closes on Escape", async ({ page }) => {
    await page.goto(PATH, { waitUntil: "networkidle" });

    await page.locator(".fr-chapter-architect").getByRole("button", { name: "Add to tray" }).click();
    await expect(page.locator(".fr-tray-count")).toHaveText("01");

    await page.locator("#inks").scrollIntoViewIfNeeded();
    await page.locator("#inks").getByRole("tab", { name: "Oxblood" }).click();
    await page.locator("#inks").getByRole("button", { name: /Add bottle to tray/i }).click();
    await expect(page.locator(".fr-tray-count")).toHaveText("02");

    await page.getByRole("button", { name: /Open order tray/i }).click();
    const dialog = page.getByRole("dialog", { name: "Atelier tray" });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator(".fr-drawer-total")).toHaveText("$308");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("validates bench commission form locally with zero network requests", async ({ page }) => {
    const posts: string[] = [];
    page.on("request", (req) => {
      if (req.method() === "POST" && req.postData()?.includes("writer@ferrule.example")) posts.push(req.url());
    });

    await page.goto(`${PATH}#atelier`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Reserve bench slot" }).click();
    await expect(page.locator("#atelier").getByRole("alert")).toHaveText("Enter an email for your bench ticket.");

    await page.getByLabel("Cap initials (max 5)").fill("H.K.");
    await page.getByLabel("Email address").fill("writer@ferrule.example");
    await page.getByRole("button", { name: "Reserve bench slot" }).click();
    await expect(page.locator(".fr-ticket-card")).toContainText("FR-IN-");
    await expect(page.locator(".fr-ticket-card")).toContainText("nothing was sent");
    expect(posts).toEqual([]);
  });
});

test.describe("FERRULE on mobile", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test("fits cleanly at 375px with zero sideways scroll", async ({ page }) => {
    await page.goto(PATH, { waitUntil: "networkidle" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});

test.describe("FERRULE under reduced motion and no JavaScript", () => {
  for (const mode of [
    { name: "reduced motion", options: { reducedMotion: "reduce" as const } },
    { name: "no JavaScript", options: { javaScriptEnabled: false } },
  ]) {
    test(`${mode.name} renders unpinned and readable`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ ...mode.options, viewport: { width: 1440, height: 900 }, baseURL });
      await page.goto(PATH);
      expect(await page.locator(".fr-stage").evaluate((el) => getComputedStyle(el).position)).toBe("static");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await page.close();
    });
  }
});
