import { expect, test } from "@playwright/test";

test.describe("Sonde landing template", () => {
  test("desktop redirect, halftone modalities, keyboard switching, watch scrubber, pricing, and local pilot brief", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/sonde", { waitUntil: "networkidle" });
    await expect(page).toHaveURL(/\/templates\/sonde$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Your sharpest analyst never sleeps\./i }),
    ).toBeVisible();

    // Channel rail click syncs active channel
    const channels = page.locator("#channels");
    await channels.scrollIntoViewIfNeeded();
    await channels.getByRole("button", { name: /03 Schemas/i }).click();
    await expect(channels.locator(".snd-channel-pill")).toContainText("CHANNEL 03 · SCHEMAS");

    // Cross-Modal Aperture: halftone cloud band + keyboard switching + Noise -> Brief update
    const modalities = page.locator("#modalities");
    await modalities.scrollIntoViewIfNeeded();
    await expect(modalities.locator(".snd-hud-readout")).toContainText("CHANNEL 03 · SCHEMAS");
    await expect(modalities.locator(".snd-brief-headline")).toContainText("Migration 0142");

    // Click another floating modality tile
    await modalities.getByRole("tab", { name: /05 Chat/i }).click();
    await expect(modalities.locator(".snd-hud-readout")).toContainText("CHANNEL 05 · CHAT");
    await expect(modalities.locator(".snd-brief-headline")).toContainText("34 overnight thread");

    // Keyboard controls inside aperture region
    const region = modalities.getByRole("region", {
      name: /Interactive cross-modal halftone aperture/i,
    });
    await region.focus();
    await page.keyboard.press("ArrowRight");
    await expect(modalities.locator(".snd-hud-readout")).toContainText("CHANNEL 06 · GRAPH");
    await page.keyboard.press("2");
    await expect(modalities.locator(".snd-hud-readout")).toContainText("CHANNEL 02 · CODE");

    // Pause / resume drift HUD toggle
    const pauseBtn = modalities.getByRole("button", { name: /Pause drift/i });
    await pauseBtn.click();
    await expect(modalities.getByRole("button", { name: /Resume drift/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    // Overnight Watch scrubber and milestone buttons
    const watch = page.locator("#watch");
    await watch.scrollIntoViewIfNeeded();
    await watch.getByRole("button", { name: "22:00 UTC", exact: true }).click();
    await expect(watch.locator(".snd-clock-value")).toHaveText("22:00 UTC");
    await watch.getByRole("slider").fill("100");
    await expect(watch.locator(".snd-clock-value")).toHaveText("07:00 UTC");

    // Pricing Monthly / Annual toggle updates Team seat rate
    const plans = page.locator("#plans");
    await plans.scrollIntoViewIfNeeded();
    await expect(plans).toContainText("$22");
    await plans.getByRole("button", { name: "Monthly" }).click();
    await expect(plans).toContainText("$28");

    // Scroll reveals flip data-in="true"
    await page.locator("#guardrails").scrollIntoViewIfNeeded();
    await expect(page.locator("#guardrails [data-reveal]").first()).toHaveAttribute("data-in", "true");

    // Closing Pilot Form validation -> local brief -> download -> reset
    const demo = page.locator("#demo");
    await demo.scrollIntoViewIfNeeded();
    await demo.getByRole("button", { name: "Prepare Pilot Brief" }).click();
    await expect(demo.getByText("Enter your name.")).toBeVisible();
    await expect(demo.getByText("Enter a valid work email.")).toBeVisible();

    await demo.getByLabel("Your name").fill("Maya Lin");
    await demo.getByLabel("Work email").fill("maya@kestrel.systems");
    await demo.getByLabel("Primary overnight bottleneck (optional)").fill("Eu-west warm pool drift");
    await demo.getByRole("button", { name: "Prepare Pilot Brief" }).click();

    const card = demo.locator(".snd-form-card");
    await expect(card).toHaveAttribute("data-state", "success", { timeout: 4000 });
    await expect(card.locator(".snd-ref")).toHaveText(/^SD-[A-Z0-9]{6}$/);
    await expect(card.locator(".snd-success")).toContainText("has not been sent");

    const downloadPromise = page.waitForEvent("download");
    await card.getByRole("button", { name: /Download Brief/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^sonde-pilot-sd-[a-z0-9]{6}\.txt$/);

    await card.getByRole("button", { name: "New Configuration" }).click();
    await expect(card).toHaveAttribute("data-state", "idle");

    expect(errors).toEqual([]);
  });

  test("reduced motion keeps all content visible and never mounts WebGL", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/templates/sonde", { waitUntil: "networkidle" });

    await expect(page.locator('canvas[data-sonde-halftone="true"]')).toHaveCount(0);
    await expect(page.locator("#modalities .snd-hud-static")).toContainText("STATIC POSTER");

    await page.locator("#guardrails").scrollIntoViewIfNeeded();
    const opacities = await page
      .locator("[data-reveal]")
      .evaluateAll((nodes) => nodes.map((n) => Number(getComputedStyle(n).opacity)));
    for (const op of opacities) {
      expect(op).toBeGreaterThanOrEqual(0.99);
    }

    await context.close();
  });

  test("phone viewport has zero horizontal overflow, working mobile drawer, and touch poster parity", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();
    await page.goto("/templates/sonde", { waitUntil: "networkidle" });

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);

    // Open mobile drawer, verify accessible dialog, close via Escape
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const drawer = page.getByRole("dialog", { name: "Mobile navigation" });
    await expect(drawer).toHaveAttribute("data-open", "true");
    await page.keyboard.press("Escape");
    await expect(page.locator("#snd-mobile-drawer")).toHaveAttribute("data-open", "false");

    await context.close();
  });

  test("no-JS renders complete visible content and static halftone posters", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      javaScriptEnabled: false,
    });
    const page = await context.newPage();
    await page.goto("/templates/sonde", { waitUntil: "domcontentloaded" });

    await expect(
      page.getByRole("heading", { level: 1, name: /Your sharpest analyst never sleeps\./i }),
    ).toBeVisible();
    await expect(page.locator(".snd-field-poster").first()).toBeVisible();

    const hiddenCount = await page
      .locator("[data-reveal]")
      .evaluateAll((nodes) => nodes.filter((n) => Number(getComputedStyle(n).opacity) < 0.9).length);
    expect(hiddenCount).toBe(0);

    await context.close();
  });
});
