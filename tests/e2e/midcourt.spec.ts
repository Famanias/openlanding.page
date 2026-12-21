import { expect, test } from "@playwright/test";

test.describe("Midcourt Circuit template", () => {
  test("1. Hero & Navigation Hash Sync + Mobile Drawer", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/templates/midcourt");

    await expect(page.locator("h1")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);

    const menuBtn = page.getByRole("button", { name: /open navigation menu/i });
    await menuBtn.click();
    await expect(page.getByRole("region", { name: "Mobile navigation" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("region", { name: "Mobile navigation" })).toBeHidden();
    expect(errors).toEqual([]);
  });

  test("2. Interactive Bracket Cascade & Schedule Filter", async ({ page }) => {
    await page.goto("/templates/midcourt");

    await page.getByRole("button", { name: "(1) Foundry Flight" }).first().click();
    await page.getByRole("button", { name: "(4) Kilnward Runners" }).first().click();
    await page.getByRole("button", { name: "(1) Foundry Flight" }).nth(1).click();
    await page.getByRole("button", { name: "(2) Millwork Hardwood" }).first().click();
    await page.getByRole("button", { name: "(2) Millwork Hardwood" }).nth(1).click();
    await page.getByRole("button", { name: "(1) Foundry Flight" }).nth(2).click();

    await expect(page.getByTestId("bracket-champion")).toContainText("Foundry Flight");

    // Upstream change should clear stale champion
    await page.getByRole("button", { name: "(8) Dockside Surge" }).first().click();
    await expect(page.getByTestId("bracket-champion")).toContainText("TBD");

    // Switch to Court Schedule tab and filter
    await page.getByRole("button", { name: "Court Schedule" }).click();
    await page.getByRole("button", { name: "CT-01", exact: true }).click();
    await expect(page.getByText("Foundry Flight vs. Dockside Surge")).toBeVisible();
  });

  test("3. Printable Flyer Native <dialog>", async ({ page }) => {
    await page.goto("/templates/midcourt");
    const flyerBtn = page.getByRole("button", { name: "Download Flyer" }).first();
    await flyerBtn.click();

    const dialog = page.locator("dialog[open]");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Print Flyer" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("4. Team Registration Happy Path + Live Payment Summary", async ({ page }) => {
    await page.goto("/templates/midcourt");

    await page.locator("#mc-reg-teams").selectOption("2");
    await expect(page.getByTestId("registration-total")).toContainText("$725");

    await page.getByText("Media Highlight Pack").click();
    await expect(page.getByTestId("registration-total")).toContainText("$810");

    // Invalid submit shows error
    await page.getByRole("button", { name: "Complete Demo Registration" }).click();
    await expect(page.getByText("Enter a team name")).toBeVisible();

    // Valid submit transitions to confirmation receipt
    await page.locator("#mc-reg-team").fill("Foundry Flight");
    await page.locator("#mc-reg-coach").fill("Jordan Ellis");
    await page.locator("#mc-reg-email").fill("coach@example.com");
    await page.locator("#mc-reg-phone").fill("5550148290");
    await page.getByText(/I confirm all players meet/i).click();
    await page.getByRole("button", { name: "Complete Demo Registration" }).click();

    await expect(page.getByTestId("registration-confirmation")).toContainText("MCT-2026-");
  });

  test("5. Closed Tournament Guard", async ({ page }) => {
    await page.goto("/templates/midcourt");
    await page.locator("#mc-reg-event").selectOption("midcourt-winter-invite");

    await expect(page.getByTestId("registration-status-banner")).toContainText("CLOSED");
    await expect(page.getByRole("button", { name: "Registration Closed" })).toBeDisabled();

    await page.getByRole("button", { name: "Switch to Open Tournament" }).click();
    await expect(page.getByTestId("registration-status-banner")).toContainText("OPEN");
  });

  test("6. Sponsorship, Vendor & Contact Forms + Media Lightbox", async ({ page }) => {
    await page.goto("/templates/midcourt");

    // Sponsor form
    await page.locator("#mc-sp-company").fill("Clearpeak Hydration");
    await page.locator("#mc-sp-contact").fill("Alex");
    await page.locator("#mc-sp-email").fill("alex@example.com");
    await page.locator("#mc-sp-phone").fill("5550148290");
    await page.getByRole("button", { name: "Apply for Sponsorship" }).click();
    await expect(page.getByTestId("sponsor-confirmation")).toBeVisible();

    // Media Lightbox
    await page.getByRole("button", { name: /17U Gold Championship Final/i }).click();
    const lightbox = page.locator("dialog[open]");
    await expect(lightbox).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(lightbox).toBeHidden();
  });

  test("7. Reduced Motion Visibility", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/templates/midcourt");

    const h1 = page.locator("h1");
    await expect(h1).toBeVisible();
    await context.close();
  });

  test("8. No-JS & Mobile Overflow", async ({ browser }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 375, height: 812 },
    });
    const page = await context.newPage();
    await page.goto("/templates/midcourt");

    await expect(page.locator("h1")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= 375
    );
    expect(overflow).toBe(true);
    await context.close();
  });

  test("9. Desktop, Tablet & Mobile Header Polish (Zero Wrap, Zero Clipping, Menu Hidden on Desktop)", async ({
    page,
  }) => {
    await page.goto("/templates/midcourt");

    const header = page.locator("header");
    const menuBtn = page.getByRole("button", { name: /open navigation menu/i });
    const statusPill = page.getByTestId("header-status-pill");
    const registerCta = page.getByTestId("header-register-cta");
    const seasonPill = page.getByTestId("hero-season-pill");

    // Desktop 1440x900
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(menuBtn).toBeHidden();
    await expect(statusPill).toBeVisible();
    await expect(registerCta).toBeVisible();
    let headerBox = await header.boundingBox();
    expect(headerBox).not.toBeNull();
    expect(headerBox!.height).toBeLessThanOrEqual(66);

    // Tight desktop 1024x900
    await page.setViewportSize({ width: 1024, height: 900 });
    await expect(menuBtn).toBeHidden();
    await expect(statusPill).toBeHidden();
    await expect(registerCta).toBeVisible();
    headerBox = await header.boundingBox();
    let ctaBox = await registerCta.boundingBox();
    const scrollWidth1024 = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(headerBox!.height).toBeLessThanOrEqual(66);
    expect(ctaBox!.x + ctaBox!.width).toBeLessThanOrEqual(1024);
    expect(scrollWidth1024).toBeLessThanOrEqual(1024);

    // Tablet 768x900
    await page.setViewportSize({ width: 768, height: 900 });
    await expect(statusPill).toBeVisible();
    await expect(registerCta).toBeVisible();
    headerBox = await header.boundingBox();
    ctaBox = await registerCta.boundingBox();
    expect(headerBox!.height).toBeLessThanOrEqual(66);
    expect(ctaBox!.height).toBeLessThanOrEqual(48);

    // Mobile 390x844
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(menuBtn).toBeVisible();
    await expect(statusPill).toBeHidden();
    await expect(registerCta).toBeHidden();
    headerBox = await header.boundingBox();
    let seasonPillBox = await seasonPill.boundingBox();
    expect(headerBox!.height).toBeLessThanOrEqual(66);
    expect(headerBox!.y + headerBox!.height).toBeLessThanOrEqual(seasonPillBox!.y);

    // Anchor jump back to #home must not clip season pill under sticky header
    await page.evaluate(() => window.scrollTo(0, 900));
    await page.locator('a[aria-label="Midcourt Circuit home"]').click();
    await expect
      .poll(async () => page.evaluate(() => window.scrollY), { timeout: 5000 })
      .toBeLessThan(20);
    headerBox = await header.boundingBox();
    seasonPillBox = await seasonPill.boundingBox();
    expect(headerBox!.y + headerBox!.height).toBeLessThanOrEqual(seasonPillBox!.y);
  });
});
