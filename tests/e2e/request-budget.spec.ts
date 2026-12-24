import { randomBytes } from "node:crypto";
import { expect, test, type BrowserContext, type Locator, type Page } from "@playwright/test";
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

test.describe("acting while the CDN still holds the old counts", () => {
  type Edge = Awaited<ReturnType<typeof startSharedCache>>;
  let edge: Edge;
  test.beforeEach(async ({ baseURL }) => { edge = await startSharedCache(baseURL!, "calder"); });
  test.afterEach(() => edge.close());

  const cardFor = (page: Page, slug: string) => page.locator(`article:has(h3 a[href="/templates/${slug}"])`);
  const answered = async (page: Page, path: string) => {
    const response = await page.waitForResponse((item) => item.request().method() === "POST" && new URL(item.url()).pathname === path);
    await response.finished();
  };
  /** Six minutes later: neither the CDN nor the browser still holds the old copy. */
  const copiesExpire = async (page: Page) => {
    edge.expire();
    await (await page.context().newCDPSession(page)).send("Network.clearBrowserCache");
  };

  /** Signed in, with two earlier downloads, so that the old count cannot be mistaken for the "0" shown while loading. */
  async function openForDownload(page: Page) {
    await edge.downloads.increment("calder");
    await edge.downloads.increment("calder");
    await page.context().addCookies([await createSessionCookie(), cookie("olp_signed_in", "1")].map((item) => ({ ...item, domain: "gallery.test" })));
    await page.goto(`http://gallery.test:${edge.port}/?q=calder`);
    const count = cardFor(page, "calder").locator(".download-count-badge");
    await expect(count).toHaveText("2");
    return { count, download: () => cardFor(page, "calder").getByRole("button", { name: /^Download/ }).click() };
  }
  /** A returning voter, as every real one has this cookie. */
  async function openForVotes(page: Page) {
    await page.context().addCookies([{ ...cookie("olp_vid", randomBytes(16).toString("hex")), httpOnly: true }]);
    await page.goto(`http://localhost:${edge.port}/`);
  }
  const like = (page: Page, slug: string) => cardFor(page, slug).getByRole("button", { name: /^Like / });
  const myLike = (page: Page, slug: string) => cardFor(page, slug).getByRole("button", { name: /^Remove your like / });
  const total = async (button: Locator) => {
    await expect(button).toBeEnabled();
    return Number(/\((\d+)\)$/.exec((await button.getAttribute("aria-label")) ?? "")?.[1]);
  };

  test("a confirmed download is counted after a reload", async ({ page }) => {
    const { count, download } = await openForDownload(page);
    const answer = answered(page, "/api/downloads/calder");
    await download();
    await answer;
    await page.reload();
    await expect(count).toHaveText("3");
    expect(edge.freshCopies()).toEqual([{ calder: 3 }]);
  });

  test("a confirmed vote is counted after a reload", async ({ page }) => {
    await openForVotes(page);
    const before = await total(like(page, "koji"));
    const answer = answered(page, "/api/votes/koji");
    await like(page, "koji").click();
    await answer;
    await page.reload();
    expect(await total(myLike(page, "koji"))).toBe(before + 1);
  });

  test("a download still unanswered at the reload is right once the old copies expire", async ({ page }) => {
    const { count, download } = await openForDownload(page);
    edge.state.delay = 1500;
    await download();
    await expect(count).toHaveText("3");
    await page.reload();
    await expect(count).toHaveText(/^[23]$/);
    await expect.poll(async () => (await edge.downloads.counts(["calder"])).calder).toBe(3);
    await copiesExpire(page);
    await page.reload();
    await expect(count).toHaveText("3");
  });

  for (const fail of ["refused", "dropped"] as const) {
    test(`a ${fail} download is not shown as counted after a reload`, async ({ page }) => {
      const { count, download } = await openForDownload(page);
      edge.state.fail = fail;
      const sent = page.waitForRequest((item) => item.method() === "POST" && item.url().endsWith("/api/downloads/calder"));
      await download();
      await sent;
      await page.waitForTimeout(500);
      await page.reload();
      await expect(count).toHaveText("2");
    });

    test(`a ${fail} vote is not shown as counted after a reload, and voting stays on`, async ({ page }) => {
      await openForVotes(page);
      const before = await total(like(page, "orbitbeyond"));
      edge.state.fail = fail;
      await like(page, "orbitbeyond").click();
      await expect(cardFor(page, "orbitbeyond").getByRole("alert")).toBeVisible();
      await page.reload();
      expect(await total(like(page, "orbitbeyond"))).toBe(before);
    });
  }

  test("two good votes with an early reload between them leave voting on for every card", async ({ page }) => {
    await openForVotes(page);
    await expect(like(page, "larkmoor")).toBeEnabled();
    edge.state.delay = 2000;
    const first = page.waitForRequest((item) => item.method() === "POST" && item.url().endsWith("/api/votes/larkmoor"));
    await like(page, "larkmoor").click();
    await first;
    await page.reload();
    await page.waitForTimeout(2500); // The first vote has reached the server by now.
    edge.state.delay = 0;
    const answer = answered(page, "/api/votes/keytu");
    await like(page, "keytu").click();
    await answer;
    await page.reload();
    await expect(myLike(page, "keytu")).toBeEnabled();
    await expect(like(page, "calder")).toBeEnabled();
    // Each card keeps its two buttons, and only the opposite of an existing vote is off.
    const off = await page.locator(".card-vote-btn:disabled").count();
    const votes = await page.locator('.card-vote-btn[aria-pressed="true"]').count();
    expect(off).toBe(votes);
  });
});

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
