import { test, expect } from "@playwright/test";
import { TEMPLATES } from "../../src/app/(index)/data/templates";

test("missing gallery captures recover to the registered preview after hydration", async ({ page }) => {
  await page.route("**/gallery/cullet.webp", (route) => route.fulfill({ status: 404, body: "Missing" }));
  await page.goto("/");
  const image = page.locator('article:has(h3 a[href="/templates/cullet"]) img');
  await image.scrollIntoViewIfNeeded();
  await expect(image).toHaveAttribute("src", "/templates/cullet/preview-1600.webp");
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
});

test("sort choices hydrate from URLs, preserve filter resets and omit defaults", async ({ page }) => {
  await page.goto("/");
  const sort = page.getByRole("combobox", { name: "Sort by" });
  await expect(sort).toHaveValue("date-desc");
  await expect(page.locator("article h3").first()).toHaveText(TEMPLATES[0].title);
  await sort.selectOption("date-asc");
  await expect(page).toHaveURL(/dir=asc/);
  await expect(page.locator("article h3").first()).toHaveText("Orrery");
  await page.reload();
  await expect(sort).toHaveValue("date-asc");
  await page.getByRole("searchbox").fill("missing template");
  await page.getByRole("button", { name: "Reset filters", exact: true }).click();
  await expect(sort).toHaveValue("date-asc");
  await sort.selectOption("date-desc");
  expect(new URL(page.url()).search).toBe("");
});

test("likes sort reconciles late counts with latest-date ties", async ({ page }) => {
  let release!: () => void;
  const pending = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/api/votes", async (route) => {
    await pending;
    await route.fulfill({ json: { orrery: { up: 25, down: 2 }, koji: { up: 5, down: 0 } } });
  });
  await page.goto("/?sort=likes");
  await expect(page.locator("article h3").first()).toHaveText(TEMPLATES[0].title);
  release();
  await expect(page.locator("article h3").first()).toHaveText("Orrery");
  await page.getByRole("combobox", { name: "Sort by" }).selectOption("likes-asc");
  await expect(page.locator("article h3").first()).toHaveText(TEMPLATES[0].title);
});

test("most downloads sort orders by download counts and shows count badges on cards", async ({ page }) => {
  await page.route("**/api/downloads", (route) =>
    route.fulfill({ json: { orrery: 14, koji: 3 } }),
  );
  await page.goto("/");
  const orreryCard = page.locator('article:has(h3 a[href="/templates/orrery"])');
  await expect(orreryCard.locator(".download-count-badge")).toHaveText("14");
  const sort = page.getByRole("combobox", { name: "Sort by" });
  await sort.selectOption("downloads-desc");
  await expect(page).toHaveURL(/sort=downloads/);
  await expect(page.locator("article h3").first()).toHaveText("Orrery");
  await expect(page.locator("article h3").nth(1)).toHaveText("KŌJI");
});

test("votes can be restored, revoked with the keyboard and cast again", async ({ page, context }) => {
  await page.goto("/?q=orrery");
  const card = page.locator("article");
  const like = card.getByRole("button", { name: /^Like Orrery/ });
  await expect(like).toBeEnabled();
  await like.click();
  await expect(card.getByRole("button", { name: /^Remove your like for Orrery/ })).toBeEnabled();
  await expect(card.getByRole("button", { name: /^Dislike Orrery/ })).toBeDisabled();
  const cookie = (await context.cookies()).find((cookie) => cookie.name === "olp_vid");
  expect(cookie?.httpOnly).toBe(true);
  expect(cookie?.secure).toBe(true);
  const replay = await context.request.post("/api/votes/orrery", {
    headers: { Origin: new URL(page.url()).origin }, data: { dir: "down" },
  });
  expect(await replay.json()).toMatchObject({ accepted: false, myVote: "up" });
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(card.getByRole("button", { name: /^Remove your like for Orrery/ })).toBeEnabled();
  await expect(card.getByRole("button", { name: /^Dislike Orrery/ })).toBeDisabled();
  await card.getByRole("button", { name: /^Remove your like for Orrery/ }).focus();
  await page.keyboard.press("Enter");
  await expect(card.getByRole("button", { name: /^Like Orrery/ })).toBeEnabled();
  await expect(card.getByRole("button", { name: /^Dislike Orrery/ })).toBeEnabled();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("olp-votes-v1")!))).toEqual({});
  const duplicateRemoval = await context.request.delete("/api/votes/orrery", {
    headers: { Origin: new URL(page.url()).origin }, data: { dir: "up" },
  });
  expect(await duplicateRemoval.json()).toMatchObject({ accepted: false, myVote: null });
  // An old hint cannot restore a vote the server has already removed.
  await page.evaluate(() => localStorage.setItem("olp-votes-v1", JSON.stringify({ orrery: "up" })));
  await page.reload();
  await expect(card.getByRole("button", { name: /^Dislike Orrery/ })).toBeEnabled();
  await card.getByRole("button", { name: /^Dislike Orrery/ }).click();
  await expect(card.getByRole("button", { name: /^Remove your dislike for Orrery/ })).toBeEnabled();
  await card.getByRole("button", { name: /^Remove your dislike for Orrery/ }).click();
  await expect(card.getByRole("button", { name: /^Like Orrery/ })).toBeEnabled();
});

test("failed optimistic votes roll back and can be retried", async ({ page }) => {
  await page.route("**/api/votes", (route) => route.fulfill({ json: { koji: { up: 7, down: 3 } } }));
  await page.route("**/api/votes/me", (route) => route.fulfill({ json: {} }));
  let release!: () => void;
  const pending = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/api/votes/koji", async (route) => {
    await pending;
    await route.fulfill({ status: 429, json: { error: "Too many votes. Please try again later." } });
  });
  await page.goto("/?q=K%C5%8CJI");
  const card = page.locator("article");
  await card.getByRole("button", { name: /^Like .*\(7\)/ }).click();
  await expect(card.getByRole("button", { name: /^Like .*\(8\)/ })).toBeDisabled();
  release();
  await expect(card.getByRole("alert")).toContainText("Too many votes");
  await expect(card.getByRole("button", { name: /^Like .*\(7\)/ })).toBeEnabled();
  await expect(card.getByRole("button", { name: /^Dislike .*\(3\)/ })).toBeEnabled();
});

test("a server replay reconciles a locally attempted switch", async ({ page }) => {
  await page.route("**/api/votes", (route) => route.fulfill({ json: { orrery: { up: 12, down: 3 } } }));
  await page.route("**/api/votes/me", (route) => route.fulfill({ json: {} }));
  await page.route("**/api/votes/orrery", (route) => route.fulfill({ json: { up: 12, down: 3, myVote: "down", accepted: false } }));
  await page.goto("/?q=orrery");
  await page.getByRole("button", { name: "Like Orrery (12)", exact: true }).click();
  await expect(page.getByRole("button", { name: "Remove your dislike for Orrery (3)", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Like Orrery (12)", exact: true })).toBeDisabled();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("olp-votes-v1")!))).toEqual({ orrery: "down" });
});

test("failed revocation restores the count and keeps the selected thumb available", async ({ page, context }) => {
  // Every voter has this cookie; without it the page does not ask for its own votes.
  await context.addCookies([{ name: "olp_vid", value: "a".repeat(32), domain: "localhost", path: "/", httpOnly: true, sameSite: "Lax" }]);
  await page.route("**/api/votes", (route) => route.fulfill({ json: { orrery: { up: 7, down: 3 } } }));
  await page.route("**/api/votes/me", (route) => route.fulfill({ json: { orrery: "up" } }));
  let release!: () => void;
  const pending = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/api/votes/orrery", async (route) => {
    expect(route.request().method()).toBe("DELETE");
    await pending;
    await route.fulfill({ status: 503, json: { error: "Couldn't remove your vote. Please try again." } });
  });
  await page.goto("/?q=orrery");
  await page.getByRole("button", { name: "Remove your like for Orrery (7)", exact: true }).click();
  await expect(page.getByRole("button", { name: "Remove your like for Orrery (6)", exact: true })).toBeDisabled();
  release();
  await expect(page.locator("article").getByRole("alert")).toContainText("Couldn't remove your vote");
  await expect(page.getByRole("button", { name: "Remove your like for Orrery (7)", exact: true })).toBeEnabled();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("olp-votes-v1")!))).toEqual({ orrery: "up" });
});

test("vote removal synchronizes across tabs sharing the visitor cookie", async ({ page, context }) => {
  await page.goto("/?q=keytu");
  await expect(page.getByRole("button", { name: /^Like KEYTU/ })).toBeEnabled();
  const second = await context.newPage();
  await second.goto("/?q=keytu");
  await expect(second.getByRole("button", { name: /^Like KEYTU/ })).toBeEnabled();
  await page.getByRole("button", { name: /^Like KEYTU/ }).click();
  await expect(second.getByRole("button", { name: /^Remove your like for KEYTU/ })).toBeEnabled();
  await second.getByRole("button", { name: /^Remove your like for KEYTU/ }).click();
  await expect(page.getByRole("button", { name: /^Like KEYTU/ })).toBeEnabled();
  await expect(second.getByRole("button", { name: /^Like KEYTU/ })).toBeEnabled();
  await second.close();
});

test("recently downloaded sort lazy-fetches timestamps, orders newest downloads first, round-trips URL, and survives filter reset", async ({ page }) => {
  let recentRequests = 0;
  await page.route("**/api/downloads/recent", (route) => {
    recentRequests += 1;
    return route.fulfill({
      json: {
        orrery: "2026-12-22T10:00:00.000Z",
        koji: "2026-12-22T12:00:00.000Z",
      },
    });
  });

  await page.goto("/");
  expect(recentRequests).toBe(0);

  const sort = page.getByRole("combobox", { name: "Sort by" });
  await sort.selectOption("recent-desc");
  await expect(page).toHaveURL(/sort=recent/);
  expect(new URL(page.url()).searchParams.has("dir")).toBe(false);
  await expect.poll(() => recentRequests).toBe(1);
  await expect(page.locator("article h3").nth(0)).toHaveText("KŌJI");
  await expect(page.locator("article h3").nth(1)).toHaveText("Orrery");
  await expect(page.locator("article h3").nth(2)).toHaveText(TEMPLATES[0].title);

  await page.reload();
  await expect(sort).toHaveValue("recent-desc");
  await expect(page.locator("article h3").nth(0)).toHaveText("KŌJI");
  await expect(page.locator("article h3").nth(1)).toHaveText("Orrery");

  await page.getByRole("searchbox").fill("missing template");
  await page.getByRole("button", { name: "Reset filters", exact: true }).click();
  await expect(sort).toHaveValue("recent-desc");
  await expect(page.locator("article h3").nth(0)).toHaveText("KŌJI");
});

test("recently downloaded degrades gracefully when timestamps are empty or endpoint returns 503", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.route("**/api/downloads/recent", (route) =>
    route.fulfill({
      status: 503,
      json: { error: "Recent download times are temporarily unavailable." },
    }),
  );
  await page.goto("/?sort=recent");
  const sort = page.getByRole("combobox", { name: "Sort by" });
  await expect(sort).toHaveValue("recent-desc");
  await expect(page.locator("article h3").first()).toHaveText(TEMPLATES[0].title);
  expect(pageErrors).toEqual([]);

  await page.unroute("**/api/downloads/recent");
  await page.route("**/api/downloads/recent", (route) => route.fulfill({ json: {} }));
  await page.goto("/?sort=recent");
  await expect(sort).toHaveValue("recent-desc");
  await expect(page.locator("article h3").first()).toHaveText(TEMPLATES[0].title);
  expect(pageErrors).toEqual([]);
});
