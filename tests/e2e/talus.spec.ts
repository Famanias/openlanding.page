import { expect, test } from "@playwright/test";

test.describe("talus", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("loads landing page successfully", async ({ page }) => {
    await page.goto("/templates/talus");
    await expect(page.locator("body")).toBeVisible();
    await expect(page.locator("h1, h2").first()).toBeVisible();
  });

  test("responsive layout has no horizontal overflow on mobile viewports", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/templates/talus");
    await expect(page.locator("body")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });

  test("renders animated hardcoded blue wave canvas behind hero command box", async ({ page }) => {
    await page.goto("/templates/talus");
    const canvas = page.getByTestId("hero-wave-canvas");
    await expect(canvas).toBeVisible();
    await expect(canvas).toHaveAttribute("data-renderer", /^(webgl|canvas2d)$/);

    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThan(400);
    expect(box!.height).toBeGreaterThan(300);

    // Wait for initial hero entrance to settle, then verify live wave pixels move over time
    await page.waitForTimeout(950);
    const frameA = await canvas.screenshot();
    await page.waitForTimeout(650);
    const frameB = await canvas.screenshot();
    expect(Buffer.compare(frameA, frameB)).not.toBe(0);
  });

  test("reduced motion keeps all sections visible and freezes hero wave canvas", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/templates/talus");
    await expect(page.locator("body")).toBeVisible();

    const canvas = page.getByTestId("hero-wave-canvas");
    await expect(canvas).toBeVisible();
    await expect(canvas).toHaveAttribute("data-renderer", /^(webgl|canvas2d)$/);
    await page.waitForTimeout(400);
    const frameA = await canvas.screenshot();
    await page.waitForTimeout(500);
    const frameB = await canvas.screenshot();
    expect(Buffer.compare(frameA, frameB)).toBe(0);
  });
});
