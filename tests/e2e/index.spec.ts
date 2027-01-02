import { test, expect } from "@playwright/test";
import { TEMPLATES } from "../../src/app/(index)/data/templates";

test.describe("openlandingpage local template index", () => {
  test("lists all 156 templates with direct links and filters via search", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("article")).toHaveCount(TEMPLATES.length);

    for (const href of [
      "/templates/orrery",
      "/templates/velora",
      "/loyly-and-alder",
      "/mega-city",
    ]) {
      await expect(page.locator(`article h3 a[href="${href}"]`)).toBeAttached();
    }

    const search = page.getByRole("searchbox");
    await search.fill("Orrery");
    await expect(page.locator("article")).toHaveCount(1);
    await expect(page.locator('article h3 a[href="/templates/orrery"]')).toBeVisible();

    await search.fill("Velora");
    await expect(page.locator("article")).toHaveCount(1);
    await expect(page.locator('article h3 a[href="/templates/velora"]')).toBeVisible();
  });

  test("mobile viewport at 375px has zero horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));

    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
    expect(scrollWidth).toBeLessThanOrEqual(375);
  });
});
