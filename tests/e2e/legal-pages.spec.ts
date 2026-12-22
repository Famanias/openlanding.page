import { mkdirSync } from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

const SCREENSHOT_DIR = path.resolve(process.cwd(), ".openlanding-page/legal-qa");

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.route("**/_vercel/insights/script.js", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" }),
  );
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  return errors;
}

test.describe("Legal pages, footer, AuthModal, and discovery surfaces", () => {
  test.beforeAll(() => {
    mkdirSync(SCREENSHOT_DIR, { recursive: true });
  });

  test("/privacy renders cleanly with canonical URL, disclosures, and desktop/mobile screenshots", async ({
    page,
  }) => {
    const errors = trackErrors(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    const res = await page.goto("/privacy");
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: "Privacy policy" })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.openlanding.page/privacy",
    );

    const bodyText = await page.locator("main").innerText();
    for (const token of [
      "Neon Serverless Postgres",
      "Cloudflare R2",
      "Upstash Redis",
      "olp_session",
      "olp_utm",
      "whop-roas-tracker",
      "famianas.dev@gmail.com",
    ]) {
      expect(bodyText, `missing ${token}`).toContain(token);
    }

    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(desktopOverflow).toBe(true);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "privacy-desktop.png"),
      fullPage: true,
    });

    await page.setViewportSize({ width: 375, height: 812 });
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(mobileOverflow).toBe(true);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "privacy-mobile.png"),
      fullPage: true,
    });

    expect(errors).toEqual([]);
  });

  test("/terms renders cleanly with canonical URL, license/limits, and desktop/mobile screenshots", async ({
    page,
  }) => {
    const errors = trackErrors(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    const res = await page.goto("/terms");
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: "Terms of use" })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.openlanding.page/terms",
    );

    const bodyText = await page.locator("main").innerText();
    for (const token of ["MIT License", "/api/downloads/[slug]", "30 requests per minute"]) {
      expect(bodyText, `missing ${token}`).toContain(token);
    }
    await expect(page.locator('main a[href="/community-terms"]')).toBeVisible();

    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(desktopOverflow).toBe(true);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "terms-desktop.png"),
      fullPage: true,
    });

    await page.setViewportSize({ width: 375, height: 812 });
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(mobileOverflow).toBe(true);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "terms-mobile.png"),
      fullPage: true,
    });

    expect(errors).toEqual([]);
  });

  test("Homepage Hero copy and Footer legal links render cleanly", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(
      page.getByText("Not Just A Hero Section. 100% Free, No Paywalls — Sign In to Download."),
    ).toBeVisible();

    const footer = page.locator("footer");
    await footer.scrollIntoViewIfNeeded();
    for (const href of ["/terms", "/privacy", "/community-terms", "/community-privacy"]) {
      await expect(footer.locator(`a[href="${href}"]`)).toBeVisible();
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(overflow).toBe(true);
    await footer.screenshot({
      path: path.join(SCREENSHOT_DIR, "footer-desktop.png"),
    });
  });

  test("AuthModal links to /privacy and /terms and navigates cleanly on click", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/landing-page-templates/calder");
    await page.getByRole("link", { name: /Download HTML/i }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    const privacyLink = dialog.locator('a[href="/privacy"]');
    const termsLink = dialog.locator('a[href="/terms"]');
    await expect(privacyLink).toBeVisible();
    await expect(termsLink).toBeVisible();
    await expect(dialog.locator('a[href^="/community-"]')).toHaveCount(0);

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "auth-modal-desktop.png"),
    });

    await privacyLink.click();
    await expect(page).toHaveURL(/\/privacy$/);
    await expect(page.getByRole("heading", { level: 1, name: "Privacy policy" })).toBeVisible();
  });

  test("/sitemap.xml, /llms.txt, /mcp.md, and /about.md reflect legal pages and OAuth auth", async ({
    request,
  }) => {
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("https://www.openlanding.page/privacy");
    expect(sitemapXml).toContain("https://www.openlanding.page/terms");

    const llmsRes = await request.get("/llms.txt");
    expect(llmsRes.status()).toBe(200);
    const llmsTxt = await llmsRes.text();
    expect(llmsTxt).toContain("https://www.openlanding.page/privacy");
    expect(llmsTxt).toContain("https://www.openlanding.page/terms");
    expect(llmsTxt).toContain("/api/downloads/<slug>");
    expect(llmsTxt).toContain("olp_session");

    const mcpRes = await request.get("/mcp.md");
    expect(mcpRes.status()).toBe(200);
    const mcpMd = await mcpRes.text();
    expect(mcpMd).toContain("/api/downloads/<slug>");
    expect(mcpMd).toContain("olp_session");

    const aboutRes = await request.get("/about.md");
    expect(aboutRes.status()).toBe(200);
    const aboutMd = await aboutRes.text();
    expect(aboutMd).not.toContain("with no login");
    expect(aboutMd).toContain("free Google or GitHub sign-in");
  });
});
