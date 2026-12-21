import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { SESSION_COOKIE_NAME, signSessionToken } from "../../src/lib/auth/session";
import { resolveLocalDownloadsDir } from "../../src/lib/downloads/storage";

const TEST_SECRET =
  process.env.AUTH_SESSION_SECRET ??
  "playwright-local-test-secret-32-bytes-min";

const SEED_HTML =
  '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="generator" content="openlanding.page"><title>CALDER &amp; ROWE</title></head><body><h1>CALDER &amp; ROWE</h1><p>Playwright local fixture download.</p></body></html>';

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
    domain: "localhost",
    path: "/",
    httpOnly: true,
    sameSite: "Lax" as const,
  };
}

test.describe("Auth download gate", () => {
  test.describe.configure({ mode: "serial" });
  const localDir = resolveLocalDownloadsDir();
  const calderFile = path.join(localDir, "calder.html");
  let createdFixture = false;
  let expectedBytes = "";

  test.beforeAll(() => {
    mkdirSync(localDir, { recursive: true });
    if (!existsSync(calderFile)) {
      writeFileSync(calderFile, SEED_HTML, "utf8");
      createdFixture = true;
    }
    expectedBytes = readFileSync(calderFile, "utf8");
  });

  test.afterAll(() => {
    if (createdFixture && existsSync(calderFile)) {
      unlinkSync(calderFile);
    }
  });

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

  test("server-side enforcement blocks anonymous downloads, 404s legacy /downloads/*, and sets noindex headers", async ({
    page,
    request,
  }) => {
    const headRes = await request.fetch("/api/downloads/calder", {
      method: "HEAD",
    });
    expect(headRes.status()).toBe(401);
    expect(headRes.headers()["cache-control"]).toBe("private, no-store");
    expect(headRes.headers()["vary"]).toContain("Cookie");
    expect(headRes.headers()["x-robots-tag"]).toBe("noindex, nofollow");

    const curlRes = await request.fetch("/api/downloads/calder", {
      headers: { accept: "*/*" },
    });
    expect(curlRes.status()).toBe(401);
    expect(curlRes.headers()["x-robots-tag"]).toBe("noindex, nofollow");

    const legacyGet = await request.fetch("/downloads/calder.html");
    expect(legacyGet.status()).toBe(404);
    expect(legacyGet.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    expect(legacyGet.headers()["cache-control"]).toBe("private, no-store");

    const legacyHead = await request.fetch("/downloads/calder.html", {
      method: "HEAD",
    });
    expect(legacyHead.status()).toBe(404);
    expect(legacyHead.headers()["x-robots-tag"]).toBe("noindex, nofollow");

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

    await page.goto("/api/downloads/calder");
    await expect(page).toHaveURL(
      /\/login\?next=%2Flanding-page-templates%2Fcalder&dl=html%3Acalder/,
    );
  });

  test("gated UI opens AuthModal for anonymous users and resumes authenticated download with strict headers", async ({
    page,
    context,
  }) => {
    await page.goto("/landing-page-templates/calder");
    const downloadLink = page.getByRole("link", { name: /Download HTML/i });
    await expect(downloadLink).toHaveAttribute("href", "/api/downloads/calder");
    await expect(downloadLink).toHaveAttribute("rel", "nofollow");
    await expect(page.locator('a[href="/downloads/calder.html"]')).toHaveCount(0);

    await downloadLink.click();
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
    const downloadedPath = await download.path();
    expect(readFileSync(downloadedPath!, "utf8")).toBe(expectedBytes);
    await expect(page).toHaveURL(/\/landing-page-templates\/calder$/);
    await expect(page.getByText("Download again")).toBeVisible();

    // Authenticated direct GET returns 200 with required attachment & noindex headers
    const directRes = await context.request.get("/api/downloads/calder");
    expect(directRes.status()).toBe(200);
    expect(directRes.headers()["content-disposition"]).toBe(
      'attachment; filename="calder.html"',
    );
    expect(directRes.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    expect(directRes.headers()["cache-control"]).toBe("private, no-store");
    expect(await directRes.text()).toBe(expectedBytes);

    // Traversal & malformed slugs return 404 with noindex headers
    for (const badPath of ["/api/downloads/..%2Fpackage.json", "/api/downloads/calder.html"]) {
      const badRes = await context.request.get(badPath);
      expect(badRes.status()).toBe(404);
      expect(badRes.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    }

    // Authenticated export routes return 200 with private, no-store
    const themeRes = await context.request.get("/api/wordpress/calder/theme");
    expect(themeRes.status()).toBe(200);
    expect(themeRes.headers()["cache-control"]).toBe("private, no-store");
    expect(themeRes.headers()["vary"]).toContain("Cookie");

    const shopifyRes = await context.request.get("/api/shopify/calder/bundle");
    expect(shopifyRes.status()).toBe(200);
    expect(shopifyRes.headers()["cache-control"]).toBe("private, no-store");
  });
});
