import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import path from "node:path";

test.describe("ROOTED local index card and standalone document", () => {
  test("local index search, preview, and direct template link work", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("searchbox").fill("ROOTED");
    const card = page.locator("article").filter({ has: page.getByRole("heading", { name: "ROOTED", exact: true }) });
    await expect(card).toBeVisible();
    await expect(card.getByRole("link", { name: "ROOTED", exact: true })).toHaveAttribute("href", "/templates/rooted");
    await expect.poll(() => card.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

    await card.getByRole("link", { name: "ROOTED", exact: true }).click();
    await expect(page).toHaveURL(/\/templates\/rooted$/);
    await expect(page.locator("h1")).toBeVisible();
  });

  test("live route serves imported-html/rooted.html verbatim without errors", async ({ page, request }) => {
    const original = await readFile(path.resolve("imported-html/rooted.html"), "utf8");
    const response = await request.get("/templates/rooted");
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("text/html");
    expect(await response.text()).toBe(original);

    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/templates/rooted");
    await expect(page.locator("h1")).toBeVisible();

    const heroArt = page.locator(".hero__art");
    await expect(heroArt).toBeAttached();

    await page.locator("footer").scrollIntoViewIfNeeded();
    expect(errors).toEqual([]);

    await page.waitForTimeout(1400);

    const titleClearance = await page.evaluate(() => {
      const spans = Array.from(document.querySelectorAll(".hero h1 span"));
      return spans.map((span) => {
        const em = span.querySelector("em")!;
        return span.getBoundingClientRect().bottom - em.getBoundingClientRect().bottom;
      });
    });
    for (const clearance of titleClearance) {
      expect(clearance).toBeGreaterThan(5);
    }

    const tickerCheck = await page.evaluate(() => {
      const ticker = document.querySelector(".ticker");
      const track = document.querySelector(".ticker__track");
      const sets = document.querySelectorAll(".ticker__set");
      return {
        exists: Boolean(ticker && track),
        setCount: sets.length,
        text: ticker?.textContent ?? "",
      };
    });
    expect(tickerCheck.exists).toBe(true);
    expect(tickerCheck.setCount).toBeGreaterThanOrEqual(4);
    expect(tickerCheck.text).toContain("Notice the little things");
    expect(tickerCheck.text).toContain("Make space to grow");
    expect(tickerCheck.text).toContain("Water with intention");
  });

  test("mobile navigation and reduced motion work without overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/templates/rooted");
    await expect(page.locator("h1")).toBeVisible();

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });

  test("section display headings have bottom clearance and are not clipped by reveals", async ({ page }) => {
    await page.goto("/templates/rooted");

    for (const id of ["#introTitle", "#labTitle", "#guidesTitle", "#breathTitle", "#finalTitle"]) {
      const heading = page.locator(id);
      await heading.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);

      const metrics = await heading.evaluate((el) => {
        const parent = el.closest(".reveal");
        return {
          clipPath: parent ? getComputedStyle(parent).clipPath : "none",
          paddingBottom: parseFloat(getComputedStyle(el).paddingBottom),
        };
      });

      expect(metrics.clipPath).toBe("none");
      expect(metrics.paddingBottom).toBeGreaterThan(10);
    }
  });

  test("content is visible without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    try {
      const page = await context.newPage();
      await page.goto("/templates/rooted");
      await expect(page.locator("h1")).toBeVisible();
    } finally {
      await context.close();
    }
  });
});
