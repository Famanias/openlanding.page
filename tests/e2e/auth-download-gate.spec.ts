import { expect, test } from "@playwright/test";
import { SESSION_COOKIE_NAME, signSessionToken } from "../../src/lib/auth/session";

const TEST_SECRET =
  process.env.AUTH_SESSION_SECRET ??
  "playwright-local-test-secret-32-bytes-min";

async function createSessionCookie() {
  const token = await signSessionToken(
    {
      id: "google:e2e-user",
      provider: "google",
      name: "E2E Tester",
      email: "e2e@example.com",
      avatarUrl: null,
    },
    TEST_SECRET,
  );
  return {
    name: SESSION_COOKIE_NAME,
    value: token,
    domain: "127.0.0.1",
    path: "/",
    httpOnly: true,
    sameSite: "Lax" as const,
  };
}

test.describe("Auth download gate", () => {
  test("public browsing and prompt endpoints remain accessible", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    await expect(page.locator("header")).toBeVisible();

    const downloadsRes = await request.get("/api/downloads");
    expect(downloadsRes.status()).toBe(200);

    const promptRes = await request.get("/api/shopify/calder/prompt");
    expect(promptRes.status()).toBe(200);
  });

  test("server-side enforcement blocks anonymous downloads and exports", async ({
    page,
    request,
  }) => {
    const headRes = await request.fetch("/downloads/calder.html", {
      method: "HEAD",
    });
    expect(headRes.status()).toBe(401);
    expect(headRes.headers()["cache-control"]).toBe("private, no-store");
    expect(headRes.headers()["vary"]).toBe("Cookie");

    const curlRes = await request.fetch("/downloads/calder.html", {
      headers: { accept: "*/*" },
    });
    expect(curlRes.status()).toBe(401);

    expect((await request.fetch("/api/wordpress/calder/theme")).status()).toBe(
      401,
    );
    expect(
      (await request.fetch("/api/wordpress/calder/elementor")).status(),
    ).toBe(401);
    expect(
      (
        await request.fetch("/api/wordpress/calder/elementor?download=1")
      ).status(),
    ).toBe(401);
    expect((await request.fetch("/api/shopify/calder/bundle")).status()).toBe(
      401,
    );
    expect((await request.post("/api/downloads/calder")).status()).toBe(401);

    await page.goto("/downloads/calder.html");
    await expect(page).toHaveURL(
      /\/login\?next=%2Flanding-page-templates%2Fcalder&dl=html%3Acalder/,
    );
  });

  test("gated UI opens AuthModal for anonymous users and resumes download after sign-in", async ({
    page,
    context,
    request,
  }) => {
    await page.goto("/landing-page-templates/calder");
    await page.getByRole("link", { name: /Download HTML/i }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.locator('a[href*="/api/auth/google"][href*="dl=html%3Acalder"]'),
    ).toBeVisible();
    await expect(
      dialog.locator('a[href*="/api/auth/github"][href*="dl=html%3Acalder"]'),
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    // Sign in with real HMAC-signed cookie
    await context.addCookies([await createSessionCookie()]);
    const downloadPromise = page.waitForEvent("download");
    await page.goto("/landing-page-templates/calder?olp_dl=html:calder");
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("calder.html");
    await expect(page).toHaveURL(/\/landing-page-templates\/calder$/);
    await expect(page.getByText("Download again")).toBeVisible();

    // Authenticated export routes return 200 with private, no-store
    const themeRes = await context.request.get("/api/wordpress/calder/theme");
    expect(themeRes.status()).toBe(200);
    expect(themeRes.headers()["cache-control"]).toBe("private, no-store");
    expect(themeRes.headers()["vary"]).toBe("Cookie");

    const shopifyRes = await context.request.get("/api/shopify/calder/bundle");
    expect(shopifyRes.status()).toBe(200);
    expect(shopifyRes.headers()["cache-control"]).toBe("private, no-store");
  });
});
