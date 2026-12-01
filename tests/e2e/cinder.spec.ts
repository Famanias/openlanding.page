import { expect, test } from "@playwright/test";

test.describe("Cinder", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("renders hero, scrubs fire heat and courses on scroll, and turns course cards", async ({ page }) => {
    await page.goto("/templates/cinder");
    await expect(page.getByRole("heading", { level: 1, name: /Lit at six/i })).toBeVisible();
    await expect(page.locator(".cin-heat-chip")).toContainText("900");

    // Scroll into the middle of the fire track and verify temperature drops & course advances
    const trackBox = await page.locator("#the-fire").boundingBox();
    expect(trackBox).not.toBeNull();
    if (trackBox) {
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(trackBox.y + trackBox.height * 0.52));
      await page.waitForTimeout(250);
      const midTemp = Number(await page.locator(".cin-gauge-temp").textContent());
      expect(midTemp).toBeLessThan(700);
      expect(midTemp).toBeGreaterThan(150);

      // Jump directly to the last course via the rail button
      const lastRailBtn = page.locator(".cin-rail-item").last();
      await lastRailBtn.click();
      await page.waitForTimeout(700);
      await expect(page.locator(".cin-course-name")).toContainText("Milk, smoked custard");
      await expect(page.locator(".cin-course-media [data-asset]")).toHaveAttribute("data-asset", "course-custard");
    }

    // Turn the course card over and back
    const turnBtn = page.locator(".cin-turn");
    await expect(turnBtn).toHaveAttribute("aria-pressed", "false");
    await turnBtn.click();
    await expect(turnBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".cin-course")).toHaveAttribute("data-turned", "true");
    await turnBtn.click();
    await expect(turnBtn).toHaveAttribute("aria-pressed", "false");
  });

  test("reveals sections on scroll, validates form, picks seats, and reaches warm success state", async ({ page }) => {
    await page.goto("/templates/cinder");

    // Scroll through Wood, Cooks, Reserve so reveals flip data-in="true"
    for (const id of ["#the-wood", "#the-cooks", "#reserve"]) {
      await page.locator(id).scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
    }
    const revealedCount = await page.locator('[data-reveal][data-in="true"]').count();
    expect(revealedCount).toBeGreaterThan(4);

    // Submitting empty form shows validation errors and focuses name input
    await page.getByRole("button", { name: /Hold my seats/i }).click();
    await expect(page.locator("#cin-name-err")).toBeVisible();
    await expect(page.locator("#cin-name")).toBeFocused();

    // Fill valid reservation and select two open seats
    await page.fill("#cin-name", "Ada Okafor");
    await page.fill("#cin-email", "ada@example.com");
    await page.fill("#cin-date", "2027-06-15");

    const openSeats = page.locator('.cin-seat[data-state="open"]');
    const openCount = await openSeats.count();
    expect(openCount).toBeGreaterThanOrEqual(6);
    await openSeats.nth(0).click();
    await openSeats.nth(1).click();
    await expect(page.locator('.cin-seat[data-state="selected"]')).toHaveCount(2);

    await page.getByRole("button", { name: /Hold my seats/i }).click();
    await expect(page.getByText("Your seat is warm.")).toBeVisible({ timeout: 3000 });
  });

  test("full tasting menu previews dishes on hover/click, jumps back to the fire, and expands inline on mobile", async ({ page }) => {
    await page.goto("/templates/cinder");
    await page.locator("#the-menu").scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);

    const rows = page.locator(".cin-menu-row");
    await expect(rows).toHaveCount(7);
    await expect(page.locator(".cin-menu-plate-name")).toContainText("Sardine, vine flame");

    // Hover previews course 05 in the sticky plate
    await rows.nth(4).hover();
    await expect(page.locator(".cin-menu-plate-name")).toContainText("Hake, slow grate");
    await expect(page.locator('.cin-menu-plate-layer[data-active="true"] [data-asset]')).toHaveAttribute("data-asset", "course-hake");

    // Click locks course 04 (Duck heart) even after pointer leaves the list
    await rows.nth(3).click();
    await page.mouse.move(10, 10);
    await expect(rows.nth(3)).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".cin-menu-plate-name")).toContainText("Duck heart, skewered");

    // "See it on the fire" scrolls back up to course 04 inside #the-fire
    await page.locator(".cin-menu-plate .cin-menu-jump").click();
    await page.waitForTimeout(700);
    await expect(page.locator(".cin-course-name")).toContainText("Duck heart, skewered");

    // Mobile inline accordion expands tapped row with zero horizontal overflow
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator("#the-menu").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await rows.nth(5).click();
    await expect(page.locator(".cin-menu-item").nth(5)).toHaveAttribute("data-open", "true");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("wood carousel continuously loops in real time and responds to controls and pause toggle", async ({ page }) => {
    await page.goto("/templates/cinder");
    await page.locator("#the-wood").scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);

    const track = page.locator(".cin-wood-track");
    const readX = () =>
      track.evaluate((el) => {
        const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
        return m.m41;
      });

    const x0 = await readX();
    await page.waitForTimeout(550);
    const x1 = await readX();
    // Continuously gliding leftward without any user click
    expect(Math.abs(x1 - x0)).toBeGreaterThan(10);

    // Pause toggle stops motion
    await page.getByRole("button", { name: /Pause timber rotation/i }).click();
    await expect(page.getByRole("button", { name: /Play timber rotation/i })).toHaveAttribute("aria-pressed", "true");
    await page.waitForTimeout(600);
    const p0 = await readX();
    await page.waitForTimeout(350);
    const p1 = await readX();
    expect(Math.abs(p1 - p0)).toBeLessThan(2);

    // Next button glides the track even while paused
    await page.getByRole("button", { name: "Next timber" }).click();
    await page.waitForTimeout(450);
    const afterNext = await readX();
    expect(Math.abs(afterNext - p1)).toBeGreaterThan(40);
  });

  test("mobile viewport has no horizontal overflow, opens menu with Escape close, and offers course dots", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/templates/cinder");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);

    const menuBtn = page.locator(".cin-menu-btn");
    await menuBtn.click();
    await expect(menuBtn).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(menuBtn).toHaveAttribute("aria-expanded", "false");

    await page.locator("#the-fire").scrollIntoViewIfNeeded();
    await expect(page.locator(".cin-course-dot")).toHaveCount(7);
  });

  test("reduced motion keeps all revealed elements visible", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/templates/cinder");
    const opacities = await page.locator("[data-reveal]").evaluateAll((els) =>
      els.map((el) => Number(getComputedStyle(el).opacity)),
    );
    expect(opacities.length).toBeGreaterThan(0);
    for (const o of opacities) expect(o).toBeGreaterThanOrEqual(0.8);
  });

  test("javascript disabled keeps all content visible via noscript override", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto("/templates/cinder");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const opacities = await page.locator("[data-reveal]").evaluateAll((els) =>
      els.map((el) => Number(getComputedStyle(el).opacity)),
    );
    for (const o of opacities) expect(o).toBe(1);
    await context.close();
  });
});
