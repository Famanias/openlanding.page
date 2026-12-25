import { expect, test, type Page } from "@playwright/test";

const PATH = "/templates/fleck";

/** Scrolls to a point in a section: 0 is its start, 1 its end. */
async function at(page: Page, scene: string, progress: number) {
  await page.evaluate(
    ([name, p]) => {
      const el = document.querySelector<HTMLElement>(`[data-scene="${name}"]`)!;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * Number(p), behavior: "instant" });
    },
    [scene, progress] as const,
  );
}

const live = (page: Page) => expect(page.locator("html")).toHaveAttribute("data-print", "live");
const stage = (page: Page) => page.locator(".fk-stage");

test.describe("Fleck on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("has one headline, a way in, no sideways scroll and a clean console", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(e.message));
    await page.goto(PATH);
    await live(page);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Small change, big picture.");
    await expect(page.locator(".fk-pitch").getByRole("link", { name: "Start saving" })).toHaveAttribute("href", "#start");
    expect(await page.locator(".fk-print canvas").boundingBox()).toEqual({ x: 0, y: 0, width: 1440, height: 900 });
    for (const scene of ["goals", "dots", "terms", "close"]) {
      await at(page, scene, 0.5);
      await page.waitForTimeout(150);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(problems).toEqual([]);
  });

  test("scrolling goes from the picture to one dot, then pays for the boat", async ({ page }) => {
    await page.goto(PATH);
    await live(page);
    await expect(stage(page)).toHaveAttribute("data-beat", "hero");
    await at(page, "story", 0.3);
    await expect(stage(page)).toHaveAttribute("data-beat", "sum");
    await expect(page.locator(".fk-sum")).toHaveCSS("opacity", "1");
    await at(page, "story", 0.6);
    await expect(stage(page)).toHaveAttribute("data-beat", "count");
    const amount = async () => Number((await page.locator(".fk-count .fk-display").textContent())!.replace(/[$,]/g, ""));
    await expect.poll(amount).toBeGreaterThan(300);
    const before = await amount();
    await at(page, "story", 0.8);
    await expect.poll(amount).toBeGreaterThan(before);
    expect(await amount()).toBeLessThan(1240);
    await at(page, "story", 1);
    await expect(page.getByRole("heading", { name: "Paid for." })).toBeVisible();
    await expect(page.getByText("One boat, 2,480 dots, 27 months.")).toBeVisible();
  });

  test("plans a goal with the mouse and the keyboard", async ({ page }) => {
    await page.goto(PATH);
    await live(page);
    await at(page, "goals", 0.4);
    const result = page.getByRole("status").filter({ hasText: "Yours in" });
    await expect(result).toContainText("2 years, 3 months.");
    await page.getByRole("radio", { name: /Greenhouse/ }).check({ force: true });
    await expect(result).toContainText("1 year, 8 months.");
    await expect(page.getByRole("link", { name: "Start saving for a greenhouse" })).toBeVisible();
    await page.getByRole("slider", { name: "Round up to the nearest" }).focus();
    await page.keyboard.press("End");
    await expect(page.getByRole("slider")).toHaveAttribute("aria-valuetext", "$10");
    await expect(result).toContainText("2 months.");
    await expect(result).toContainText("178 dots");
  });

  test("every dot can say what it was", async ({ page }) => {
    await page.goto(PATH);
    await live(page);
    await at(page, "dots", 0.4);
    const tag = page.locator(".fk-picked");
    await expect(tag).toHaveAttribute("data-shown", "true");
    await expect(tag).toHaveText(/^\d+¢, .+/);
    const place = () => tag.evaluate((el) => el.style.getPropertyValue("--x") + el.style.getPropertyValue("--y"));
    // Clicking while the words still drop in makes Playwright scroll the section away.
    await expect(page.locator(".fk-dots-copy")).toHaveCSS("transform", "none");
    const first = await place();
    await page.getByRole("button", { name: "Pick a dot" }).click();
    await expect.poll(place).not.toBe(first);
    await expect(page.locator(".fk-dots-copy [aria-live]")).toHaveText(/¢/);
  });

  test("prints the section on screen after a reload partway down", async ({ page }) => {
    // The share of the sheet that carries orange ink. Bare paper is yellow, and a canvas not printed on yet is black.
    const ink = () =>
      page.locator(".fk-print canvas").evaluate((canvas: HTMLCanvasElement) => {
        const copy = document.createElement("canvas");
        copy.width = 360;
        copy.height = 225;
        const ctx = copy.getContext("2d")!;
        ctx.drawImage(canvas, 0, 0, 360, 225);
        const { data } = ctx.getImageData(0, 0, 360, 225);
        let inked = 0;
        for (let i = 0; i < data.length; i += 4) if (data[i] > 200 && data[i + 1] < 200) inked++;
        return inked / (data.length / 4);
      });
    await page.goto(PATH);
    for (const scene of ["goals", "dots", "terms", "close"]) {
      await live(page);
      await at(page, scene, 0.5);
      const y = await page.evaluate(() => window.scrollY);
      await page.reload();
      await live(page);
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(y, -1);
      await expect.poll(ink, { message: `${scene} has its picture` }).toBeGreaterThan(0.03);
    }
  });

  test("the form explains what is wrong, then drops the first dot without sending anything", async ({ page }) => {
    const posts: string[] = [];
    page.on("request", (r) => r.postData()?.includes("sam@example.com") && posts.push(r.url()));
    await page.goto(PATH);
    await live(page);
    await at(page, "close", 1);
    const button = page.locator(".fk-form").getByRole("button");
    await button.click();
    await expect(page.locator("#fk-email-problem")).toHaveText("Add your email first.");
    await expect(page.getByLabel("Email")).toBeFocused();
    await page.getByLabel("Email").fill("sam@");
    await expect(page.locator("#fk-email-problem")).toHaveCount(0);
    await button.click();
    await expect(page.locator("#fk-email-problem")).toContainText("missing something");
    await page.getByLabel("Email").fill("sam@example.com");
    await button.click();
    await expect(page.getByText("It’s down.")).toBeVisible();
    await expect(page.getByText("nothing was sent")).toBeVisible();
    expect(posts).toEqual([]);
  });
});

test.describe("Fleck on a phone", () => {
  test.use({ viewport: { width: 375, height: 667 }, hasTouch: true, isMobile: true });

  test("fits every section on a small screen", async ({ page }) => {
    await page.goto(PATH);
    await live(page);
    await at(page, "goals", 0.5);
    const planner = (await page.locator(".fk-planner").boundingBox())!;
    expect(planner.y).toBeGreaterThanOrEqual(0);
    expect(planner.y + planner.height).toBeLessThanOrEqual(667);
    await at(page, "terms", 0.6);
    for (const row of await page.locator(".fk-terms li").all()) {
      await expect(row).toHaveAttribute("data-in", "true");
      const box = (await row.boundingBox())!;
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.y + box.height).toBeLessThanOrEqual(667);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  });
});

test.describe("Fleck on an upright tablet", () => {
  test.use({ viewport: { width: 820, height: 1180 } });

  test("shows the whole planner once it is pinned", async ({ page }) => {
    await page.goto(PATH);
    await live(page);
    await at(page, "goals", 0.4);
    await expect(page.locator(".fk-planner [data-reveal]").last()).toHaveCSS("opacity", "1");
    await expect(page.getByRole("link", { name: "Start saving for a boat" })).toBeInViewport();
  });
});

test.describe("Fleck when the browser is missing something", () => {
  const settled = (page: Page) => page.locator("html").evaluate((el) => (el as HTMLElement).dataset.print);

  test("prints on the page when workers can't draw", async ({ page }) => {
    await page.addInitScript(() => Reflect.deleteProperty(HTMLCanvasElement.prototype, "transferControlToOffscreen"));
    await page.goto(PATH);
    await expect(page.locator(".fk-print canvas")).toBeVisible();
    await at(page, "dots", 0.4);
    await expect(page.locator(".fk-picked")).toHaveAttribute("data-shown", "true", { timeout: 15_000 });
    expect(await settled(page)).toBe("live");
  });

  test("falls back to the still version without WebGL2", async ({ page }) => {
    await page.addInitScript(() => {
      Reflect.deleteProperty(HTMLCanvasElement.prototype, "transferControlToOffscreen");
      HTMLCanvasElement.prototype.getContext = () => null;
    });
    await page.goto(PATH);
    await expect.poll(() => settled(page)).toBe("still");
    await expect(page.locator(".fk-still--sea img")).toBeVisible();
    await expect(page.getByText("Paid for.")).toBeVisible();
  });
});

test.describe("Fleck without motion or scripts", () => {
  for (const mode of [{ name: "reduced motion", options: { reducedMotion: "reduce" as const } }, { name: "no JavaScript", options: { javaScriptEnabled: false } }]) {
    test(`${mode.name} shows the finished still version`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ ...mode.options, viewport: { width: 1440, height: 900 }, baseURL });
      await page.goto(PATH);
      await expect(page.locator(".fk-print")).toBeHidden();
      expect(await stage(page).evaluate((el) => getComputedStyle(el).position)).toBe("relative");
      const picture = page.locator(".fk-still--sea img");
      await expect.poll(() => picture.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
      for (const text of ["35¢ saved", "Paid for.", "Free.", "Apart.", "Put down your first dot."]) await expect(page.getByText(text).first()).toBeVisible();
      await expect(page.locator(".fk-terms li").last()).toHaveCSS("opacity", "1");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1440);
      await page.close();
    });
  }
});
