import { expect, test, type BrowserContext, type Page } from "@playwright/test";
import { createSessionCookie } from "./auth.helpers";
import { startSharedCache } from "./shared-cache.helpers";

test.use({
  viewport: { width: 1440, height: 900 },
  // A name other than localhost, because the app does not count downloads there.
  launchOptions: { args: ["--host-resolver-rules=MAP gallery.test 127.0.0.1"] },
});

const cookie = (name: string, value: string) => ({ name, value, domain: "localhost", path: "/", sameSite: "Lax" as const });
const signInButton = (page: Page) => page.getByRole("button", { name: "Sign in", exact: true });
const userName = (page: Page) => page.locator(".nav-auth-name");

/** Live list of API calls (path and query) made by the page from now on. */
function trackApi(page: Page) {
  const calls: string[] = [];
  page.on("request", (request) => {
    const { pathname, search } = new URL(request.url());
    if (pathname.startsWith("/api/")) calls.push(pathname + search);
  });
  return calls;
}
const openHome = (page: Page) => page.goto("/", { waitUntil: "networkidle" });
const focusWindow = (page: Page) => page.evaluate(() => { window.dispatchEvent(new Event("focus")); });
const cookieNames = async (context: BrowserContext) => (await context.cookies()).map((item) => item.name);

async function expectFocusMakesNoCalls(page: Page, calls: string[]) {
  calls.length = 0;
  await focusWindow(page);
  await page.waitForTimeout(1000);
  expect(calls).toEqual([]);
}

async function scrollToEnd(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  });
  await page.waitForLoadState("networkidle");
}

test("a cold anonymous visit makes no private call, on load or on focus", async ({ page }) => {
  const calls = trackApi(page);
  await openHome(page);
  await expect(signInButton(page)).toBeVisible();
  expect(calls).toContain("/api/votes");
  expect(calls).not.toContain("/api/auth/session");
  expect(calls).not.toContain("/api/votes/me");
  await expectFocusMakesNoCalls(page, calls);
});

test("someone signed in before the hint existed shows as signed in on the first load", async ({ page, context }) => {
  await context.addCookies([await createSessionCookie()]);
  const calls = trackApi(page);
  await openHome(page);
  await expect(userName(page)).toHaveText("E2E Tester");
  expect(calls.filter((call) => call === "/api/auth/session")).toHaveLength(1);
  await expectFocusMakesNoCalls(page, calls);
});

test("a hint left by an expired session clears itself", async ({ page, context }) => {
  await context.addCookies([cookie("olp_session", "invalid"), cookie("olp_signed_in", "1")]);
  const calls = trackApi(page);
  await openHome(page);
  await expect(signInButton(page)).toBeVisible();
  expect(calls).toContain("/api/auth/session");
  const names = await cookieNames(context);
  expect(names).not.toContain("olp_session");
  expect(names).not.toContain("olp_signed_in");
  calls.length = 0;
  await page.reload({ waitUntil: "networkidle" });
  await expect(signInButton(page)).toBeVisible();
  expect(calls).not.toContain("/api/auth/session");
});

test("focus retries after a failed session call", async ({ page, context }) => {
  await context.addCookies([await createSessionCookie()]);
  await page.route("**/api/auth/session", (route) => route.fulfill({ status: 500, body: "" }), { times: 1 });
  await openHome(page);
  await expect(signInButton(page)).toBeVisible();
  await focusWindow(page);
  await expect(userName(page)).toHaveText("E2E Tester");
});

test("focus catches up with a sign-in, then a sign-out, from another tab", async ({ page, context }) => {
  await openHome(page);
  await expect(signInButton(page)).toBeVisible();
  await context.addCookies([await createSessionCookie(), cookie("olp_signed_in", "1")]);
  await focusWindow(page);
  await expect(userName(page)).toHaveText("E2E Tester");
  await context.clearCookies();
  await focusWindow(page);
  await expect(signInButton(page)).toBeVisible();
});

test("an anonymous voter from before the hint existed still gets their votes looked up", async ({ page, context }) => {
  await context.addCookies([{ ...cookie("olp_vid", "a".repeat(32)), httpOnly: true }]);
  const calls = trackApi(page);
  await openHome(page);
  expect(calls).toContain("/api/votes/me");
  expect(calls).not.toContain("/api/auth/session");
});

test("a person's own vote is still counted after a reload", async ({ page }) => {
  await page.goto("/?q=calder");
  const card = page.locator('article:has(h3 a[href="/templates/calder"])');
  const like = card.getByRole("button", { name: /^Like / });
  await expect(like).toBeEnabled();
  const before = Number(/\((\d+)\)$/.exec((await like.getAttribute("aria-label")) ?? "")?.[1]);
  await like.click();
  const mine = card.getByRole("button", { name: new RegExp(`^Remove your like .*\\(${before + 1}\\)$`) });
  await expect(mine).toBeEnabled();
  const calls = trackApi(page);
  await page.reload();
  await expect(mine).toBeEnabled();
  await expect(mine).toHaveAttribute("aria-pressed", "true");
  expect(calls.some((call) => call.startsWith("/api/votes?v="))).toBe(true);
});

// 0 ms finishes before the reload, 300 ms around it, 2000 ms well after it.
for (const delay of [0, 300, 2000]) {
  test.describe(`reloading straight after acting, with a ${delay} ms answer`, () => {
    test("keeps the person's own download counted", async ({ page, context, baseURL }) => {
      const edge = await startSharedCache(baseURL!, "calder");
      try {
        const home = `http://gallery.test:${edge.port}/?q=calder`;
        await context.addCookies([await createSessionCookie(), cookie("olp_signed_in", "1")].map((item) => ({ ...item, domain: "gallery.test" })));
        const card = page.locator('article:has(h3 a[href="/templates/calder"])');
        const count = card.locator(".download-count-badge");
        await page.goto(home, { waitUntil: "networkidle" });
        await expect(count).toHaveText("0");
        await edge.downloads.increment("calder"); // Someone else downloads; the shared copy still says 0.

        edge.state.delay = delay;
        await card.getByRole("button", { name: /^Download/ }).click();
        await expect(count).toHaveText("1");
        await page.reload();
        await expect(count).toHaveText(/^[12]$/);
        await expect(count).toHaveText("2");
        await page.reload({ waitUntil: "networkidle" });
        await expect(count).toHaveText("2");
        expect(edge.freshCopies()).toEqual([{ calder: 2 }]);
      } finally { edge.close(); }
    });

    test("keeps the person's own vote counted", async ({ page, baseURL }) => {
      const edge = await startSharedCache(baseURL!, "calder");
      try {
        const slug = { 0: "koji", 300: "orbitbeyond", 2000: "larkmoor" }[delay]!;
        const card = page.locator(`article:has(h3 a[href="/templates/${slug}"])`);
        const mine = card.getByRole("button", { name: /^Remove your like .*\(1\)$/ });
        await page.goto(`http://localhost:${edge.port}/`, { waitUntil: "networkidle" });

        edge.state.delay = delay;
        await card.getByRole("button", { name: /^Like .*\(0\)$/ }).click();
        await page.reload();
        await expect(mine).toBeVisible();
        await expect(mine).toBeEnabled();
        await page.reload({ waitUntil: "networkidle" });
        await expect(mine).toBeEnabled();
        const copies = edge.freshCopies();
        expect(copies).toHaveLength(1);
        expect(copies[0][slug]).toEqual({ up: 1, down: 0 });
      } finally { edge.close(); }
    });
  });
}

test("a second visit takes every gallery thumbnail from the browser cache", async ({ page, context }) => {
  const loaded = new Set<string>();
  page.on("requestfinished", (request) => {
    if (new URL(request.url()).pathname.startsWith("/gallery/")) loaded.add(request.url());
  });
  await openHome(page);
  await scrollToEnd(page);
  expect(loaded.size).toBeGreaterThan(60);

  const second = await context.newPage();
  const cdp = await context.newCDPSession(second);
  const requested = new Map<string, string>();
  const cached = new Set<string>();
  cdp.on("Network.requestWillBeSent", ({ requestId, request }) => {
    if (loaded.has(request.url)) requested.set(requestId, request.url);
  });
  // Memory-cache hits send the first event; disk-cache hits only set the flag (a 304 leaves it false).
  cdp.on("Network.requestServedFromCache", ({ requestId }) => { cached.add(requestId); });
  cdp.on("Network.responseReceived", ({ requestId, response }) => { if (response.fromDiskCache) cached.add(requestId); });
  await cdp.send("Network.enable");
  await openHome(second);
  await scrollToEnd(second);
  expect(new Set(requested.values()).size).toBe(loaded.size);
  expect([...requested].filter(([id]) => !cached.has(id)).map(([, url]) => url)).toEqual([]);
});

test("scrolling the whole page prefetches nothing but the hire-me popup's link", async ({ page }) => {
  const prefetches: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    const isPrefetch = url.searchParams.has("_rsc") || "next-router-prefetch" in request.headers();
    if (isPrefetch && url.pathname !== "/hire-me") prefetches.push(url.pathname);
  });
  await openHome(page);
  await scrollToEnd(page);
  expect(prefetches).toEqual([]);
});
