import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "../../../lib/site";
import { CatalogChrome } from "../landing-page-templates/CatalogChrome";
import "../landing-page-templates/catalog.css";

export const metadata: Metadata = {
  title: `Request received | ${SITE_NAME}`,
  description: "Your landing page request has been received by OpenLandingPage.",
  robots: { index: false, follow: false },
};

export default function RequestSentPage() {
  return (
    <CatalogChrome
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Request received", path: "/request-sent" },
      ]}
    >
      <header className="catalog-hero" role="status">
        <p className="catalog-kicker">CONFIRMATION</p>
        <h1 className="catalog-title">Request received.</h1>
        <p className="catalog-intro">
          Thanks for reaching out. I&apos;ll review your website idea and reply to your email soon.
          If you want to add links or details right away, email{" "}
          <a href="mailto:famianas.dev@gmail.com">famianas.dev@gmail.com</a>.
        </p>
        <div
          className="hero-actions"
          style={{ justifyContent: "flex-start", marginTop: "var(--space-xs)" }}
        >
          <Link prefetch={false} href="/" className="primary-action">
            Back to template gallery
          </Link>
          <Link prefetch={false} href="/hire-me" className="secondary-action">
            Compare commission tiers
          </Link>
        </div>
      </header>
    </CatalogChrome>
  );
}
