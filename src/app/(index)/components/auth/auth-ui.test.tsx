import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { AuthMenu } from "./AuthMenu";
import { AuthModal } from "./AuthModal";
import { consumeDownloadResumeParam } from "./AuthProvider";

describe("auth UI components", () => {
  it("AuthModal server-renders dialog, OAuth links, file chip, and expiry alert", () => {
    const html = renderToStaticMarkup(
      <AuthModal
        open={true}
        action={{ kind: "html", id: "calder", title: "Calder" }}
        reason="expired"
        next="/landing-page-templates/calder"
        providers={{ google: true, github: true }}
        onClose={() => {}}
      />,
    );

    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain("Sign in to download Calder");
    expect(html).toContain("calder.html");
    expect(html).toContain("MIT License");
    expect(html).toContain(
      "/api/auth/google?next=%2Flanding-page-templates%2Fcalder&amp;dl=html%3Acalder",
    );
    expect(html).toContain(
      "/api/auth/github?next=%2Flanding-page-templates%2Fcalder&amp;dl=html%3Acalder",
    );
    expect(html).toContain(
      "Your session expired. Sign in again to continue downloading.",
    );
    expect(html).toContain('href="/privacy"');
    expect(html).toContain('href="/terms"');
    expect(html).not.toContain("/community-privacy");
    expect(html).not.toContain("/community-terms");
  });

  it("AuthMenu renders Sign in safely outside AuthProvider", () => {
    const html = renderToStaticMarkup(<AuthMenu />);
    expect(html).toContain("Sign in");
  });

  it("consumeDownloadResumeParam parses olp_dl and strips it via replaceState", () => {
    const replaceState = vi.fn();
    vi.stubGlobal("window", {
      location: {
        href: "https://www.openlanding.page/landing-page-templates/calder?olp_dl=html%3Acalder#top",
      },
      history: {
        state: null,
        replaceState,
      },
    });

    const action = consumeDownloadResumeParam();
    expect(action).toEqual({ kind: "html", id: "calder" });
    expect(replaceState).toHaveBeenCalledWith(
      null,
      "",
      "/landing-page-templates/calder#top",
    );

    vi.unstubAllGlobals();
  });
});
