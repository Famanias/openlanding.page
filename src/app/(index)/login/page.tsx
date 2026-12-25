import type { Metadata } from "next";
import { CatalogChrome } from "../landing-page-templates/CatalogChrome";
import { TEMPLATES } from "../data/templates";
import { LoginFromUrl } from "./LoginFromUrl";

export const metadata: Metadata = {
  title: "Sign in — openlandingpage",
  robots: { index: false, follow: false },
};

const TITLES: Record<string, string> = Object.fromEntries(TEMPLATES.map((t) => [t.slug, t.title]));

export default function LoginPage() {
  return (
    <CatalogChrome>
      <main className="auth-login-main">
        <div className="auth-login-eyebrow">FREE MIT DOWNLOADS</div>
        <LoginFromUrl titles={TITLES} />
      </main>
    </CatalogChrome>
  );
}
