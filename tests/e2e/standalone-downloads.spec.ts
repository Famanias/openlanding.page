import { test, expect } from "@playwright/test";
import { createReadStream, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { STANDALONE_SLUGS } from "../../scripts/standalone/config";
import { TEMPLATES } from "../../src/app/(index)/data/templates";
import { SESSION_COOKIE_NAME, signSessionToken } from "../../src/lib/auth/session";
import { resolveLocalDownloadsDir } from "../../src/lib/downloads/storage";

const TEST_SECRET =
  process.env.AUTH_SESSION_SECRET ??
  "playwright-local-test-secret-32-bytes-min";

async function sha256(file: string) {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  return hash.digest("hex");
}

async function createSessionCookie() {
  const token = await signSessionToken(
    {
      id: "google:e2e-standalone",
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

const localDownloadsDir = resolveLocalDownloadsDir();

// Export eligibility does not publish a gallery download. Test only enabled buttons.
for (const slug of STANDALONE_SLUGS.filter(slug => TEMPLATES.some(template => template.slug === slug && template.hasDownload))) {
  test(`${slug}: gallery downloads the verified standalone document`, async ({ page, context }) => {
    const localFile = path.join(localDownloadsDir, `${slug}.html`);
    test.skip(!existsSync(localFile), `Local export ${localFile} not present in this environment`);

    // Embedded video exports approach 90 MB; allow their native download to finish.
    test.setTimeout(120_000);
    await context.addCookies([await createSessionCookie()]);
    const template = TEMPLATES.find(item => item.slug === slug)!;
    await page.goto("/");
    await page.getByRole("searchbox").fill(template.title);
    const card = page.locator("article").filter({ has: page.locator(`h3 a[href="/templates/${slug}"]`) });
    const button = card.getByRole("button", { name: "Download HTML", exact: true });
    await expect(button).toBeEnabled();
    const event = page.waitForEvent("download");
    await button.click();
    const download = await event;
    expect(download.suggestedFilename()).toBe(`${slug}.html`);
    const [downloadHash, localHash] = await Promise.all([
      sha256((await download.path())!),
      sha256(localFile),
    ]);
    expect(downloadHash).toBe(localHash);
  });
}
