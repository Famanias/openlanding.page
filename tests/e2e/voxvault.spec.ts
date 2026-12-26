import { expect, test } from "@playwright/test";

test.describe("VoxVault template", () => {
  test("renders hero and key interactive widgets", async ({ page }) => {
    await page.goto("/templates/voxvault");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Your face, gesture");
    await expect(page.getByRole("button", { name: "Run Live Check" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Run Air-Gap Audit" })).toBeVisible();
  });

  test("toggles cipher strip and regenerates password", async ({ page }) => {
    await page.goto("/templates/voxvault");
    const cipherBox = page.locator(".vv-cipher-box");
    await expect(cipherBox).toContainText("AES-256-GCM");
    await page.locator(".vv-b-card-strip").click();
    await expect(cipherBox).toContainText("STRIPE_SECRET_KEY");

    const forgeSecret = page.locator(".vv-forge-secret");
    const before = await forgeSecret.textContent();
    await page.getByRole("button", { name: "Regenerate password" }).click();
    const after = await forgeSecret.textContent();
    expect(after).not.toBe(before);
  });

  test("runs air-gap audit cleanly", async ({ page }) => {
    await page.goto("/templates/voxvault");
    await page.getByRole("button", { name: "Run Air-Gap Audit" }).click();
    await expect(page.locator(".vv-audit-verdict")).toContainText("AUDITING");
    await expect(page.locator(".vv-audit-verdict")).toContainText("AIR-GAP VERIFIED", {
      timeout: 5000,
    });
  });
});
