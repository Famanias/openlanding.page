import { test, expect } from "@playwright/test";
import { TEMPLATE_PATHS } from "./templates";

test.use({ reducedMotion: "reduce" });

/** Headings of a moving scene that its still version shows again elsewhere. hoick.spec.ts and kivver.spec.ts check those. */
const LIVE_ONLY: Record<string, string> = { "/templates/kivver": ".kv-stage h2", "/templates/hoick": ".hk-stage :is(.hk-title--end, .hk-line, .hk-ledger) h2" };

for (const path of TEMPLATE_PATHS) {
  test(`${path}: every heading is visible with reduced motion`, async ({ page }) => {
    await page.goto(path);
    // Native dialogs intentionally hide their headings until the dialog is opened.
    const all = page.locator("h1:not(dialog:not([open]) *), h2:not(dialog:not([open]) *)");
    const headings = LIVE_ONLY[path] ? all.and(page.locator(`:not(${LIVE_ONLY[path]})`)) : all;
    const count = await headings.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const heading = headings.nth(i);
      await heading.scrollIntoViewIfNeeded();
      await expect(heading).toBeVisible();
      const opacity = await heading.evaluate((el) => {
        let node: Element | null = el;
        let value = 1;
        while (node) {
          value *= Number(getComputedStyle(node).opacity);
          node = node.parentElement;
        }
        return value;
      });
      expect(opacity, `heading ${i} opacity`).toBeGreaterThan(0.5);
    }
  });
}
