import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LoginCard } from "./LoginCard";
import { loginPropsFromSearch } from "./LoginFromUrl";
import { metadata } from "./page";

describe("/login page", () => {
  it("sets noindex, nofollow robots metadata", () => {
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });

  it("reads the address safely in the browser", () => {
    const read = (search: string) => loginPropsFromSearch(search, { calder: "Calder" });
    expect(read("")).toEqual({ next: "/", action: null, error: null });
    expect(read("?next=//evil.com&error=access_denied")).toEqual({ next: "/", action: null, error: "access_denied" });
    expect(read("?next=/pricing&dl=html:calder")).toEqual({
      next: "/pricing",
      action: { kind: "html", id: "calder", title: "Calder" },
      error: null,
    });
    expect(read("?dl=html:unknown").action).toBeNull();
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
