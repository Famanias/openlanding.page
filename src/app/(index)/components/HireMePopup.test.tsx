import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

const navState = vi.hoisted(() => ({ pathname: "/" }));
vi.mock("next/navigation", () => ({
  usePathname: () => navState.pathname,
}));

import { HireMePopup } from "./HireMePopup";
import HireMePage from "../hire-me/page";

describe("HireMePopup and /hire-me page", () => {
  afterEach(() => {
    navState.pathname = "/";
  });

  it("stays hidden until triggered and renders the refined Option B card without Available or info icon", () => {
    expect(renderToStaticMarkup(<HireMePopup />)).toBe("");

    const html = renderToStaticMarkup(<HireMePopup initialOpen />);
    expect(html).toContain("Hire me!");
    expect(html).toContain("$50–$100 USD");
    expect(html).toContain("from design to deployment (2 days max).");
    expect(html).toContain('href="/hire-me"');
    expect(html).toContain("Why so cheap?");
    expect(html).toContain('aria-label="Dismiss hire me pop-up"');
    expect(html).not.toContain("Available");
    expect(html).not.toContain("More details");
  });

  it("never renders the pop-up when already on /hire-me", () => {
    navState.pathname = "/hire-me";
    expect(renderToStaticMarkup(<HireMePopup initialOpen />)).toBe("");
  });

  it("renders /hire-me with pricing tiers, Philippines FAQ, and Paid private commission pre-selected", () => {
    const html = renderToStaticMarkup(<HireMePage />);
    expect(html).toContain("$50 USD–$100 USD");
    expect(html).toContain("2 days max");
    expect(html).toContain("$50 USD · Focused Landing Page");
    expect(html).toContain("$100 USD · Signature Interactive Page");
    expect(html).toContain("Philippines");
    expect(html).toContain("3 days worth of a regular 9–5 job");
    expect(html).toContain('<input type="radio" name="project_type" checked="" value="Paid private commission"/>');
  });
});
