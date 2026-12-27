import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import HireMePage from "./page";

describe("/hire-me page", () => {
  it("renders source-attributed flat pricing table and consistent USD currency labels", () => {
    const html = renderToStaticMarkup(<HireMePage />);
    expect(html).toContain('<table class="editorial-table">');
    expect(html).toContain(
      '<p class="editorial-table-source">Source: OpenLandingPage private commission schedule, verified December 2026.</p>',
    );
    expect(html).not.toMatch(/\$(?:50|100)(?!\s+USD\b)/);
  });
});
