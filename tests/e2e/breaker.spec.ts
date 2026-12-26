import { expect, test } from "@playwright/test";

const PATH = "/templates/breaker";

test.describe("Breaker on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("renders one headline, clean console, and zero sideways scroll", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto(PATH, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sleep through the incident.");
    await expect(page.getByRole("link", { name: "Connect a repo" })).toHaveAttribute("href", "#connect");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });

  test("scroll opens the steel door, traces the fault, and restores CKT-03 BILLING", async ({ page }) => {
    await page.goto(PATH, { waitUntil: "networkidle" });
    const stage = page.locator(".bk-stage");
    await expect(stage).toHaveAttribute("data-restored", "false");

    await page.evaluate(() => {
      const track = document.querySelector<HTMLElement>(".bk-track")!;
      const top = track.getBoundingClientRect().top + window.scrollY;
      const span = track.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + span * 0.94, behavior: "instant" });
    });

    await expect(stage).toHaveAttribute("data-restored", "true");
    await expect(stage).toHaveAttribute("data-phase", "restored");
    await expect(page.locator(".bk-header")).toHaveAttribute("data-restored", "true");
  });

  test("interactive trip lab flips circuits, runs patch trace, and restores cleanly", async ({ page }) => {
    await page.goto(`${PATH}#lab`, { waitUntil: "networkidle" });
    const poolSwitch = page.getByRole("button", { name: /Pool Leak/ });
    await expect(poolSwitch).toHaveAttribute("aria-pressed", "false");
    await poolSwitch.click();
    await expect(poolSwitch).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText(/PoolExhaustedError/)).toBeVisible();

    const throwOn = page.getByRole("button", { name: "Throw breaker ON" });
    await expect(throwOn).toBeEnabled({ timeout: 5000 });
    await throwOn.click();
    await expect(poolSwitch).toHaveAttribute("aria-pressed", "false");
  });

  test("hardware DIP switches update posture and connect form validates without sending network requests", async ({ page }) => {
    const posts: string[] = [];
    page.on("request", (req) => {
      if (req.method() === "POST" && req.postData()?.includes("ops@acme.example")) posts.push(req.url());
    });

    await page.goto(`${PATH}#guardrails`, { waitUntil: "networkidle" });
    const draftSwitch = page.getByRole("switch", { name: /Draft PR Only/ });
    await expect(draftSwitch).toHaveAttribute("aria-checked", "false");
    await draftSwitch.click();
    await expect(draftSwitch).toHaveAttribute("aria-checked", "true");
    await expect(page.locator(".bk-posture-code")).toContainText("DIP-1111");

    await page.getByRole("button", { name: "Arm panel" }).click();
    await expect(page.getByRole("alert")).toHaveText("Enter a work email.");
    await page.getByLabel("Work email").fill("ops@acme.example");
    await page.getByRole("button", { name: "Arm panel" }).click();
    await expect(page.getByRole("status")).toContainText("PANEL ARMED");
    await expect(page.getByRole("status")).toContainText("nothing was transmitted");
    expect(posts).toEqual([]);
  });
});

test.describe("Breaker on mobile", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });

  test("fits cleanly at 375px with zero horizontal overflow", async ({ page }) => {
    await page.goto(PATH, { waitUntil: "networkidle" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});

test.describe("Breaker under reduced motion and no JavaScript", () => {
  for (const mode of [
    { name: "reduced motion", options: { reducedMotion: "reduce" as const } },
    { name: "no JavaScript", options: { javaScriptEnabled: false } },
  ]) {
    test(`${mode.name} renders unpinned and readable`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ ...mode.options, viewport: { width: 1440, height: 900 }, baseURL });
      await page.goto(PATH);
      expect(await page.locator(".bk-stage").evaluate((el) => getComputedStyle(el).position)).toBe("static");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await page.close();
    });
  }
});
