import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { catalogIndexPath } from "../../lib/catalog-routes";

export const metadata: Metadata = {
  title: "Page not found | OpenLandingPage",
  description: "The requested OpenLandingPage page could not be found.",
};

// Keep this a lightweight Server Component without CatalogChrome so Next.js does not bundle
// client Header/FooterScene code into every (index) route via the segment not-found boundary.
export default function NotFound() {
  return (
    <main id="main-content" className="community-legal-page">
      <div className="page-container community-legal-container">
        <header className="community-legal-header">
          <p className="eyebrow">404 · Not found</p>
          <h1 className="community-legal-title">Page not found</h1>
          <p className="community-legal-lead">
            That template, category, or page does not exist on OpenLandingPage. Browse the full
            catalog or return to the gallery home.
          </p>
        </header>
        <div className="hero-actions" style={{ justifyContent: "flex-start" }}>
          <Link href={catalogIndexPath()} className="primary-action">
            Browse all templates
          </Link>
          <Link href="/" className="community-credit-link">
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
