import { expect, test, type Page } from "@playwright/test";

const PATH = "/templates/credence";

async function answerQuiz(page: Page) {
  await page.getByRole("button", { name: "Finance a car" }).click();
  await expect(page.getByRole("heading", { name: "Roughly, what's your score?" })).toBeFocused();
  await page.getByRole("button", { name: /Under 580/ }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.locator("#crd-items-error")).toContainText("Pick at least one");
  await page.getByText("Medical bills", { exact: true }).first().click();
  await page.getByRole("button", { name: "Continue" }).click();
}

/** Scrolls to a fraction of the pinned overlay scene. */
async function scrubOverlay(page: Page, fraction: number) {
  await page.evaluate((f) => {
    const track = document.querySelector<HTMLElement>(".crd-track")!;
    const top = track.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: top + (track.offsetHeight - window.innerHeight + 72) * f, behavior: "instant" });
  }, fraction);
}

const sheetLefts = (page: Page) =>
  page.locator(".crd-sheet").evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().left)));

test.describe("Credence on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("quiz validates, submits locally and carries its answers down the page", async ({ page }) => {
    const posts: string[] = [];
    page.on("request", (r) => {
      if (r.method() === "POST" && r.postData()?.includes("dana@example.com")) posts.push(r.url());
    });
    await page.goto(PATH);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Stop paying extra\s+interest for credit\s+report errors\./);
    await answerQuiz(page);

    const sms = page.getByRole("checkbox", { name: /Text me updates/ });
    await expect(sms).not.toBeChecked();
    await page.getByRole("button", { name: "Get my free audit" }).click();
    await expect(page.getByLabel("First name")).toBeFocused();
    await expect(page.getByText("Enter your first name.")).toBeVisible();

    await page.getByLabel("First name").fill("Dana");
    await page.getByLabel("Email").fill("dana@example.com");
    await page.getByText("Text me updates about my audit.").click();
    await expect(page.getByText("Add a mobile number, or untick text updates.")).toBeVisible();
    await page.getByLabel(/Mobile number/).fill("5125550142");
    await expect(page.getByLabel(/Mobile number/)).toHaveValue("(512) 555-0142");
    await page.getByRole("button", { name: "Get my free audit" }).click();
    await expect(page.getByText("You're set, Dana.")).toBeVisible();
    await expect(page.getByText("nothing you typed was sent or saved")).toBeVisible();
    expect(posts).toEqual([]);

    await expect(page.getByRole("button", { name: "New car" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#crd-score")).toHaveValue("560");
    await expect(page.getByText("You picked this in your check")).toHaveCount(1);
  });

  test("calculator updates from the keyboard and drops to zero at 720", async ({ page }) => {
    await page.goto(PATH);
    const score = page.locator("#crd-score");
    await score.scrollIntoViewIfNeeded();
    await expect(page.getByTestId("extra-total")).toHaveText("$34,909");
    await score.focus();
    await page.keyboard.press("ArrowLeft");
    await expect(score).toHaveValue("625");
    await score.fill("720");
    await expect(page.getByTestId("extra-total")).toHaveText("$0");
    await expect(page.getByTestId("extra-monthly")).toContainText("same rate band as 720");
  });

  test("the three sheets start apart, lock into register and flag six mismatches", async ({ page }) => {
    await page.goto(PATH);
    await scrubOverlay(page, 0);
    await expect(page.locator(".crd-stage")).toHaveAttribute("data-phase", "0");
    const apart = await sheetLefts(page);
    expect(apart[1] - apart[0]).toBeGreaterThan(300);
    expect(apart[2] - apart[1]).toBeGreaterThan(300);

    await scrubOverlay(page, 0.9);
    await expect(page.locator(".crd-stage")).toHaveAttribute("data-phase", "2");
    const locked = await sheetLefts(page);
    expect(new Set(locked).size).toBe(1);
    await expect(page.locator(".crd-flag")).toHaveCount(6);
  });

  test("portal statuses follow the day slider and the bureau filter", async ({ page }) => {
    await page.goto(PATH);
    const day = page.locator("#crd-day");
    await day.scrollIntoViewIfNeeded();
    await day.fill("0");
    await expect(page.getByTestId("portal-counts")).toHaveText("6 in dispute, 0 deleted, 0 verified");
    await day.fill("30");
    await expect(page.getByTestId("portal-counts")).toHaveText("0 in dispute, 5 deleted, 1 verified");
    const portal = page.getByRole("group", { name: /Client portal preview/ });
    await portal.getByRole("button", { name: "TransUnion" }).click();
    await expect(portal.getByRole("listitem")).toHaveCount(2);
  });

  test("proof stays labelled as samples, letters swap and the FAQ opens one answer at a time", async ({ page }) => {
    await page.goto(PATH);
    await page.locator("#results").scrollIntoViewIfNeeded();
    await expect(page.getByText("Sample timeline", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Refinancing" }).click();
    await expect(page.getByText("Homeowner, rate and term refinance")).toBeVisible();
    await page.getByRole("group", { name: "Choose a letter" }).getByRole("button", { name: "Equifax" }).click();
    await expect(page.locator('.crd-letter[data-pos="0"]')).toContainText("Previous address");
    await expect(page.locator('.crd-letter[data-pos="0"]')).toContainText("Sample letter");

    const first = page.getByRole("button", { name: "Can't I do this myself for free?" });
    const guarantee = page.getByRole("button", { name: "Can you guarantee a higher score?" });
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await guarantee.click();
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByText("No, and nobody honestly can.")).toBeVisible();
    await expect(page.getByText("You have a right to dispute inaccurate information")).toBeVisible();
  });

  test("sections reveal on scroll", async ({ page }) => {
    await page.goto(PATH);
    const grid = page.locator(".crd-item").first();
    await expect(grid).toHaveAttribute("data-in", "false");
    await grid.scrollIntoViewIfNeeded();
    await expect(grid).toHaveAttribute("data-in", "true");
  });
});

test.describe("Credence on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("the action bar appears once the quiz has scrolled away", async ({ page }) => {
    await page.goto(PATH);
    const bar = page.locator(".crd-mobilebar");
    await expect(page.getByText("Zero impact on your score.", { exact: true })).toBeVisible();
    await expect(bar).toHaveAttribute("data-show", "false");
    // Nothing off screen may widen the layout viewport, or fixed elements drift out of view.
    expect(await page.evaluate(() => window.innerWidth)).toBe(390);
    await page.locator("#process").scrollIntoViewIfNeeded();
    await expect(bar).toHaveAttribute("data-show", "true");
    await expect(bar.getByRole("link", { name: "Call" })).toHaveAttribute("href", "tel:+15125550142");
    await expect(bar.getByRole("link", { name: "Text" })).toHaveAttribute("href", "sms:+15125550142");
  });
});

test.describe("Credence without motion or scripts", () => {
  test("reduced motion shows the finished overlay, unpinned, with everything visible", async ({ browser }) => {
    const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
    await page.goto(PATH);
    await expect(page.locator(".crd-stage")).toHaveAttribute("data-phase", "2");
    expect(new Set(await sheetLefts(page)).size).toBe(1);
    expect(await page.locator(".crd-stage").evaluate((el) => getComputedStyle(el).position)).not.toBe("sticky");
    const hidden = await page.locator("[data-reveal]").evaluateAll((els) => els.filter((el) => getComputedStyle(el).opacity !== "1").length);
    expect(hidden).toBe(0);
    await page.close();
  });

  test("without JavaScript the copy is visible and the quiz offers a phone number", async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: false });
    await page.goto(PATH);
    await expect(page.getByRole("heading", { name: "What we challenge" })).toBeVisible();
    // Playwright's text locators skip <noscript>, so address it directly.
    await expect(page.locator("#start noscript p")).toContainText("This check needs JavaScript.");
    const hidden = await page.locator("[data-reveal]").evaluateAll((els) => els.filter((el) => getComputedStyle(el).opacity !== "1").length);
    expect(hidden).toBe(0);
    await page.close();
  });
});
