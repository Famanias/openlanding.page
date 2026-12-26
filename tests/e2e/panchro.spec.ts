import { expect, test } from "@playwright/test";

const PATH = "/templates/panchro";

test.describe("PANCHRO on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("renders headline, clean console, and zero horizontal overflow", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto(PATH, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Shoot it.");
    await expect(page.locator(".pn-header")).toHaveAttribute("data-beat", "0");
    await expect(page.locator(".pn-header")).toHaveAttribute("data-light", "false");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });

  test("scroll transitions darkroom ruby header into 5000K lightbox mode", async ({ page }) => {
    await page.goto(PATH, { waitUntil: "networkidle" });

    await page.evaluate(() => {
      const track = document.querySelector<HTMLElement>(".pn-track")!;
      const top = track.getBoundingClientRect().top + window.scrollY;
      const span = track.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + span * 0.36, behavior: "instant" });
    });
    await expect(page.locator(".pn-header")).toHaveAttribute("data-beat", "1");

    await page.evaluate(() => {
      const track = document.querySelector<HTMLElement>(".pn-track")!;
      const top = track.getBoundingClientRect().top + window.scrollY;
      const span = track.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + span * 0.88, behavior: "instant" });
    });
    await expect(page.locator(".pn-header")).toHaveAttribute("data-beat", "3");
    await expect(page.locator(".pn-header")).toHaveAttribute("data-light", "true");
  });

  test("switches push/pull stocks and stops, marks contact sheet print, and manages slip drawer", async ({ page }) => {
    await page.goto(PATH, { waitUntil: "networkidle" });

    await page.locator("#lab").scrollIntoViewIfNeeded();
    await page.locator("#lab").getByRole("tab", { name: /HP5 B&W/i }).click();
    await page.locator("#lab").getByRole("button", { name: /\+2 PUSH/i }).click();
    await expect(page.locator("#lab")).toContainText("13:00");

    await page.locator("#sheet").scrollIntoViewIfNeeded();
    await page.locator("#sheet").getByRole("button", { name: /Mark Loop Underpass/i }).click();
    await expect(page.getByTestId("slip-count")).toHaveText("01");

    await page.locator("#order").scrollIntoViewIfNeeded();
    await page.locator("#order").getByRole("button", { name: /Add to slip/i }).click();
    const dialog = page.getByRole("dialog", { name: "Mail-in slip" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByTestId("slip-total")).not.toHaveText("$0");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("validates demo mailer slip locally with zero network requests", async ({ page }) => {
    const posts: string[] = [];
    page.on("request", (req) => {
      if (req.method() === "POST" && req.postData()?.includes("shooter@panchro.example")) posts.push(req.url());
    });

    await page.goto(`${PATH}#order`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Stamp slip" }).click();
    await expect(page.locator("#order").getByRole("alert")).toHaveText("Enter an email for your demo mailer slip.");

    await page.getByLabel("Generate demo prepaid mailer code").fill("shooter@panchro.example");
    await page.getByRole("button", { name: "Stamp slip" }).click();
    await expect(page.locator(".pn-ticket")).toContainText("PN-");
    await expect(page.locator(".pn-ticket")).toContainText("nothing was sent");
    expect(posts).toEqual([]);
  });
});

test.describe("PANCHRO on mobile", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test("fits cleanly at 375px with zero sideways scroll", async ({ page }) => {
    await page.goto(PATH, { waitUntil: "networkidle" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});

test.describe("PANCHRO under reduced motion and no JavaScript", () => {
  for (const mode of [
    { name: "reduced motion", options: { reducedMotion: "reduce" as const } },
    { name: "no JavaScript", options: { javaScriptEnabled: false } },
  ]) {
    test(`${mode.name} renders unpinned and readable`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ ...mode.options, viewport: { width: 1440, height: 900 }, baseURL });
      await page.goto(PATH);
      expect(await page.locator(".pn-stage").evaluate((el) => getComputedStyle(el).position)).toBe("static");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await page.close();
    });
  }
});
