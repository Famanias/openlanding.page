import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LoginCard } from "./LoginCard";
import { metadata } from "./page";

describe("/login page", () => {
  it("sets noindex, nofollow robots metadata", () => {
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });

  it("renders Google and GitHub OAuth links, file preview, and error alerts", () => {
    const html = renderToStaticMarkup(
      <LoginCard
        next="/landing-page-templates/calder"
        action={{ kind: "html", id: "calder", title: "Calder" }}
        error="access_denied"
      />,
    );

    expect(html).toContain("Sign in to download Calder");
    expect(html).toContain("calder.html");
    expect(html).toContain(
      "Sign-in was cancelled. Choose a provider below to continue.",
    );
    expect(html).toContain(
      "/api/auth/google?next=%2Flanding-page-templates%2Fcalder&amp;dl=html%3Acalder",
    );
    expect(html).toContain(
      "/api/auth/github?next=%2Flanding-page-templates%2Fcalder&amp;dl=html%3Acalder",
    );
    expect(html).toContain('href="/privacy"');
    expect(html).toContain('href="/terms"');
    expect(html).not.toContain("/community-privacy");
    expect(html).not.toContain("/community-terms");
  });
});
