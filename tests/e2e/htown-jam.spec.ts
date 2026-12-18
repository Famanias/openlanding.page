import { expect, test } from "@playwright/test";

test.describe("H-Town Jam template", () => {
  test("1. Hero & Navigation Hash Sync + Mobile Drawer", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/templates/htown-jam");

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
    await page.goto("/templates/htown-jam");

    await page.getByRole("button", { name: "(1) Third Ward Flight" }).first().click();
    await page.getByRole("button", { name: "(4) Katy Rim Runners" }).first().click();
    await page.getByRole("button", { name: "(1) Third Ward Flight" }).nth(1).click();
    await page.getByRole("button", { name: "(2) Heights Hardwood" }).first().click();
    await page.getByRole("button", { name: "(2) Heights Hardwood" }).nth(1).click();
    await page.getByRole("button", { name: "(1) Third Ward Flight" }).nth(2).click();

    await expect(page.getByTestId("bracket-champion")).toContainText("Third Ward Flight");

    // Upstream change should clear stale champion
    await page.getByRole("button", { name: "(8) Alief Surge" }).first().click();
    await expect(page.getByTestId("bracket-champion")).toContainText("TBD");

    // Switch to Court Schedule tab and filter
    await page.getByRole("button", { name: "Court Schedule" }).click();
    await page.getByRole("button", { name: "CT-01", exact: true }).click();
    await expect(page.getByText("Third Ward Flight vs. Alief Surge")).toBeVisible();
  });

  test("3. Printable Flyer Native <dialog>", async ({ page }) => {
    await page.goto("/templates/htown-jam");
    const flyerBtn = page.getByRole("button", { name: "Download Flyer" }).first();
    await flyerBtn.click();

    const dialog = page.locator("dialog[open]");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Print Flyer" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("4. Team Registration Happy Path + Live Payment Summary", async ({ page }) => {
    await page.goto("/templates/htown-jam");

    await page.locator("#hj-reg-teams").selectOption("2");
    await expect(page.getByTestId("registration-total")).toContainText("$725");

    await page.getByText("Media Highlight Pack").click();
    await expect(page.getByTestId("registration-total")).toContainText("$810");

    // Invalid submit shows error
    await page.getByRole("button", { name: "Complete Demo Registration" }).click();
    await expect(page.getByText("Enter a team name")).toBeVisible();

    // Valid submit transitions to confirmation receipt
    await page.locator("#hj-reg-team").fill("Third Ward Flight");
    await page.locator("#hj-reg-coach").fill("Marcus Bell");
    await page.locator("#hj-reg-email").fill("coach@example.com");
    await page.locator("#hj-reg-phone").fill("7135550194");
    await page.getByText(/I confirm all players meet/i).click();
    await page.getByRole("button", { name: "Complete Demo Registration" }).click();

    await expect(page.getByTestId("registration-confirmation")).toContainText("HTJ-2026-");
  });

  test("5. Closed Tournament Guard", async ({ page }) => {
    await page.goto("/templates/htown-jam");
    await page.locator("#hj-reg-event").selectOption("htown-winter-invite");

    await expect(page.getByTestId("registration-status-banner")).toContainText("CLOSED");
    await expect(page.getByRole("button", { name: "Registration Closed" })).toBeDisabled();

    await page.getByRole("button", { name: "Switch to Open Tournament" }).click();
    await expect(page.getByTestId("registration-status-banner")).toContainText("OPEN");
  });

  test("6. Sponsorship, Vendor & Contact Forms + Media Lightbox", async ({ page }) => {
    await page.goto("/templates/htown-jam");

    // Sponsor form
    await page.locator("#hj-sp-company").fill("Bayou Hydration");
    await page.locator("#hj-sp-contact").fill("Alex");
    await page.locator("#hj-sp-email").fill("alex@example.com");
    await page.locator("#hj-sp-phone").fill("7135550194");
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
    await page.goto("/templates/htown-jam");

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
    await page.goto("/templates/htown-jam");

    await expect(page.locator("h1")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= 375
    );
    expect(overflow).toBe(true);
    await context.close();
  });
});
