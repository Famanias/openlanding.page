import { expect, test, type Page } from "@playwright/test";

const PATH = "/templates/allhands";

/** Scrolls to a fraction of a pinned track. */
async function scrub(page: Page, track: string, fraction: number) {
  await page.evaluate(
    ([selector, f]) => {
      const el = document.querySelector<HTMLElement>(selector as string)!;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * (f as number), behavior: "instant" });
    },
    [track, fraction] as const,
  );
}
const staff = (page: Page) => page.locator('.ah-reel i[aria-hidden="false"]');

test.describe("All Hands on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("six colleagues become one man with six arms, and back", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Meet\s+the team\.\s+It.s one\s+guy\./);
    await expect(staff(page)).toHaveText("6");
    await expect(page.locator(".ah-man--front")).toBeHidden();

    await scrub(page, ".ah-track", 1);
    await expect(staff(page)).toHaveText("1");
    await expect(page.locator(".ah-man--front")).toBeVisible();
    await expect(page.locator(".ah-arm-label").filter({ visible: true })).toHaveCount(6);
    for (const label of await page.locator(".ah-arm-label").all()) {
      const box = (await label.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(1440);
    }

    await scrub(page, ".ah-track", 0);
    await expect(staff(page)).toHaveText("6");
  });

  test("each project gets its turn, and private work has no button", async ({ page }) => {
    await page.goto(PATH);
    const names = ["Tidewright", "Plotwise", "Loose Sorts", "Hushnote", "Paychaser", "Fernlens"];
    for (const [i, name] of names.entries()) {
      await scrub(page, ".ah-work-track", (i + 0.5) / names.length);
      await expect(page.locator('.ah-project[data-on="true"] h3')).toHaveText(name);
    }
    await expect(page.locator(".ah-project").filter({ hasText: "Plotwise" }).getByRole("link")).toHaveCount(0);
    for (const link of await page.locator('.ah-work a[target="_blank"]').all()) await expect(link).toHaveAttribute("href", /^https:\/\//);
  });

  test("the org chart opens one department at a time from the keyboard", async ({ page }) => {
    await page.goto(PATH);
    const search = page.locator('[aria-controls="ah-tools-search"]');
    await search.focus();
    await page.keyboard.press("Enter");
    await expect(search).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator('.ah-reports [aria-expanded="true"]')).toHaveCount(1);
    await expect(page.locator("#ah-tools-search")).toContainText("SEO, AEO, GEO");
  });

  test("contact details and structured data are right, with a clean console", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(e.message));
    await page.goto(PATH);
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expect(page.locator('#contact a[href="mailto:hello@samavila.example"]')).toHaveCount(1);
    await expect(page.getByText(/It's \d\d:\d\d here\./)).toBeVisible();
    await expect(page.getByText("Sam is fictional. The photos are AI.")).toBeVisible();
    const person = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
    expect(person).toMatchObject({ "@type": "Person", name: "Sam Avila" });
    expect(problems).toEqual([]);
  });
});

test.describe("All Hands at other sizes", () => {
  for (const [width, height] of [[375, 812], [768, 1024], [812, 375], [1024, 768]]) {
    test(`never scrolls sideways at ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(PATH);
      const widest = await page.evaluate(async () => {
        let max = 0;
        for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.8) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((done) => setTimeout(done, 50));
          max = Math.max(max, document.documentElement.scrollWidth);
        }
        return max;
      });
      expect(widest).toBeLessThanOrEqual(width);
    });
  }
});

test.describe("All Hands without motion or scripts", () => {
  test("reduced motion cuts straight from the team to one man", async ({ browser, baseURL }) => {
    const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 }, baseURL });
    await page.goto(PATH);
    await expect(staff(page)).toHaveText("6");
    await scrub(page, ".ah-track", 0.3);
    const still = await page.locator(".ah-man").first().evaluate((el) => (el as HTMLElement).style.transform);
    await scrub(page, ".ah-track", 0.1);
    expect(await page.locator(".ah-man").first().evaluate((el) => (el as HTMLElement).style.transform)).toBe(still);
    await scrub(page, ".ah-track", 1);
    await expect(page.locator(".ah-man--front")).toBeVisible();
    await page.close();
  });

  test("without JavaScript the photo and every project are readable", async ({ browser, baseURL }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 }, baseURL });
    await page.goto(PATH);
    for (const name of ["Tidewright", "Hushnote", "Fernlens"]) await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
    await expect(page.locator(".ah-board").nth(5)).toBeVisible();
    const tops = await page.locator(".ah-project").evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
    expect(new Set(tops).size).toBe(6);
    await page.close();
  });
});
