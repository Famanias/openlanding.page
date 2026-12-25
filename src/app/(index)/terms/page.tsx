import type { Metadata } from "next";
import Link from "next/link";

const DESCRIPTION =
  "Terms for OpenLandingPage OAuth accounts, free MIT-licensed template downloads, download rate limits, acceptable use, and community submissions.";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of use | OpenLandingPage",
  description: DESCRIPTION,
  openGraph: {
    title: "Terms of use | OpenLandingPage",
    description: DESCRIPTION,
    type: "website",
    siteName: "OpenLandingPage",
    url: "/terms",
  },
};

export default function TermsPage() {
  return (
    <main className="community-legal-page">
      <div className="page-container community-legal-container">
        <nav aria-label="Breadcrumb" className="community-legal-nav">
          <Link href="/" className="community-credit-link">
            ← Back to gallery
          </Link>
        </nav>

        <header className="community-legal-header">
          <h1 className="community-legal-title">Terms of use</h1>
          <p className="community-legal-lead">
            These terms govern your use of OpenLandingPage, including optional Google or GitHub
            OAuth accounts, free MIT-licensed template downloads, and acceptable use of our download
            endpoints.
          </p>
          <p className="community-snapshot-meta">Last updated: December 2026</p>
        </header>

        <section className="community-legal-section" aria-labelledby="terms-accounts-heading">
          <h2 id="terms-accounts-heading">1. Accounts and OAuth sign-in</h2>
          <p>
            Browsing live templates, copying AI rebuild prompts, and calling{" "}
            <code>/api/mcp</code> require no account. Downloading standalone HTML, WordPress Block
            Theme <code>.zip</code>, Elementor <code>.json</code>, or Shopify Online Store 2.0{" "}
            <code>.zip</code> files requires free sign-in via Google or GitHub OAuth. You are
            responsible for safeguarding access to your OAuth provider credentials.
          </p>
        </section>

        <section className="community-legal-section" aria-labelledby="terms-license-heading">
          <h2 id="terms-license-heading">2. Free template license and attribution</h2>
          <p>
            Official gallery templates and contributed HTML downloads are released under the{" "}
            <a
              href="https://opensource.org/license/mit"
              target="_blank"
              rel="noopener noreferrer"
              className="community-credit-link"
            >
              MIT License
            </a>{" "}
            for personal, commercial, and client use, provided you keep the MIT copyright and
            permission notice in substantial portions of the software. Visible footer credit (
            <code>data-olp-credit</code>) in standalone HTML exports is optional and may be removed.
            Replace fictional template brands, copy, and placeholder assets with your own before
            publishing. Linked external community websites keep their own terms.
          </p>
        </section>

        <section className="community-legal-section" aria-labelledby="terms-limits-heading">
          <h2 id="terms-limits-heading">3. Download rate limits and acceptable use</h2>
          <p>
            Authenticated downloads on <code>/api/downloads/[slug]</code> enforce per-user burst
            rate limits (<strong>30 requests per minute</strong> on non-local traffic; separate
            minute and daily limits apply to aggregate tracking and voting endpoints). You must not
            bypass authentication gates, share authenticated session cookies or temporary download
            links, bulk-scrape download endpoints, or interfere with service availability.
          </p>
        </section>

        <section className="community-legal-section" aria-labelledby="terms-suspension-heading">
          <h2 id="terms-suspension-heading">4. Account suspension and deletion</h2>
          <p>
            We may apply suspension or revoke access for accounts that violate these terms, abuse
            rate limits, or attempt automated scraping. You may sign out at any time and request
            permanent deletion of your account and download history via{" "}
            <a href="mailto:famianas.dev@gmail.com" className="community-credit-link">
              famianas.dev@gmail.com
            </a>{" "}
            as described in our{" "}
            <Link href="/privacy" className="community-credit-link">
              Privacy policy
            </Link>
            .
          </p>
        </section>

        <section className="community-legal-section" aria-labelledby="terms-community-heading">
          <h2 id="terms-community-heading">5. Community submissions</h2>
          <p>
            Submitting live website listings or optional MIT-licensed HTML templates is governed
            separately by the{" "}
            <Link href="/community-terms" className="community-credit-link">
              Community submission terms
            </Link>{" "}
            and{" "}
            <Link href="/community-privacy" className="community-credit-link">
              Community privacy notice
            </Link>
            .
          </p>
        </section>

        <section className="community-legal-section" aria-labelledby="terms-disclaimer-heading">
          <h2 id="terms-disclaimer-heading">6. Disclaimer and updates</h2>
          <p>
            Templates, exports, and tools are provided &ldquo;AS IS&rdquo; without warranty,
            consistent with the MIT License. We may update these terms as the platform evolves.
            Questions can be sent to{" "}
            <a href="mailto:famianas.dev@gmail.com" className="community-credit-link">
              famianas.dev@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
