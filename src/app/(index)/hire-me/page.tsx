import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { catalogIndexPath, templateDetailPath } from "../../../lib/catalog-routes";
import { commercialPageJsonLd, type HubBreadcrumbItem } from "../../../lib/hub-json-ld";
import { PUBLIC_TEMPLATES } from "../../../lib/seo";
import { absoluteUrl, SITE_NAME } from "../../../lib/site";
import { templatePath } from "../../../lib/template-routing";
import { CatalogChrome } from "../landing-page-templates/CatalogChrome";
import "../landing-page-templates/catalog.css";

const PATH = "/hire-me";
const TITLE = `Hire me — $50 USD–$100 USD Custom Landing Page in 2 Days | ${SITE_NAME}`;
const DESCRIPTION =
  "I'll design, build, and deploy a custom landing page for your website for $50 USD–$100 USD in 2 days max. Full private code ownership.";

const SOCIAL_IMAGES = [{ url: absoluteUrl("/gallery/elevate.webp"), alt: `Hire me — Custom Landing Page | ${SITE_NAME}` }];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    siteName: SITE_NAME,
    url: PATH,
    images: SOCIAL_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: SOCIAL_IMAGES,
  },
};

const TIERS = [
  {
    scope: "$50 USD · Focused Landing Page",
    turnaround: "1–2 days max",
    included: "Custom hero, value prop, feature/social proof sections, responsive mobile layout, deployed live.",
    bestFor: "Founders, indie products, waitlists, and launches needing a clean page fast.",
  },
  {
    scope: "$100 USD · Signature Interactive Page",
    turnaround: "2 days max",
    included: "Bespoke art direction, custom motion/3D or interactive sections, lead form wiring, SEO metadata, and live deployment.",
    bestFor: "Startups and agencies wanting a standout, tailor-made page with custom interactions.",
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "Why is it only $50 USD–$100 USD?",
    answer:
      "I live in the Philippines, and $50 USD–$100 USD is already about 3 days worth of a regular 9–5 job here. You get high-craft custom work at a fraction of typical agency rates, and I get fair pay doing work I genuinely enjoy.",
  },
  {
    question: "What does \"from design to deployment\" include?",
    answer:
      "Everything from layout and visual direction to writing clean responsive code (Next.js/React/Tailwind or standalone HTML) and deploying it to Vercel, Cloudflare, or your preferred host. You own 100% of the code, and it stays private.",
  },
  {
    question: "How does the 2-day turnaround work?",
    answer:
      "Send your product link or brief using the form below or email famianas.dev@gmail.com. Once we agree on scope ($50 USD or $100 USD), I ship your live preview within 48 hours and deploy straight to your repo or domain.",
  },
] as const;

const SHOWCASE_SLUGS = ["hoick", "calder", "orrery", "koji"] as const;

export default function HireMePage() {
  const showcase = SHOWCASE_SLUGS
    .map((slug) => PUBLIC_TEMPLATES.find((t) => t.slug === slug))
    .filter((t): t is (typeof PUBLIC_TEMPLATES)[number] => Boolean(t));
  const breadcrumbs: HubBreadcrumbItem[] = [
    { name: "Home", path: "/" },
    { name: "Hire me", path: PATH },
  ];
  const jsonLd = commercialPageJsonLd({
    path: PATH,
    type: "WebPage",
    name: "Hire me — Custom Landing Page ($50 USD–$100 USD)",
    description: DESCRIPTION,
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    breadcrumbs,
    faq: FAQ_ITEMS.map((item) => ({ question: item.question, answer: item.answer })),
  });

  return (
    <CatalogChrome breadcrumbs={breadcrumbs} defaultProjectType="private">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <header className="catalog-hero">
        <p className="catalog-kicker">CUSTOM LANDING PAGE SERVICE</p>
        <h1 className="catalog-title">
          I&apos;ll build your landing page for only $50 USD–$100 USD.
        </h1>
        <p className="catalog-intro">
          From design to deployment, finished in 2 days max. Your code stays private and 100% yours,
          built by the maker behind OpenLandingPage.
        </p>
        <ul className="catalog-stats" aria-label="Service highlights">
          <li>$50 USD–$100 USD</li>
          <li>2 days max</li>
          <li>Design → Deployment</li>
          <li>Private ownership</li>
        </ul>
        <div className="hero-actions" style={{ justifyContent: "flex-start", marginTop: "var(--space-xs)" }}>
          <a href="#contact" className="primary-action">
            Start your 2-day build ↓
          </a>
          <a href="mailto:famianas.dev@gmail.com" className="secondary-action">
            Email famianas.dev@gmail.com
          </a>
        </div>
      </header>

      <section className="catalog-section" aria-labelledby="hire-tiers-heading">
        <div className="catalog-section-head">
          <h2 id="hire-tiers-heading">Simple flat pricing</h2>
          <p className="catalog-section-note">No retainers, no hidden fees, max 2-day turnaround</p>
        </div>
        <div className="editorial-table-wrap">
          <table className="editorial-table">
            <thead>
              <tr>
                <th scope="col">Tier</th>
                <th scope="col">Turnaround</th>
                <th scope="col">What you get</th>
                <th scope="col">Best for</th>
              </tr>
            </thead>
            <tbody>
              {TIERS.map((tier) => (
                <tr key={tier.scope}>
                  <th scope="row">{tier.scope}</th>
                  <td>{tier.turnaround}</td>
                  <td>{tier.included}</td>
                  <td>{tier.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="editorial-table-source">
            Source: OpenLandingPage private commission schedule, verified December 2026.
          </p>
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="hire-proof-heading">
        <div className="catalog-section-head">
          <h2 id="hire-proof-heading">Live craft examples ({PUBLIC_TEMPLATES.length} shipped templates)</h2>
          <Link href={catalogIndexPath()} className="category-links-all">
            Inspect all {PUBLIC_TEMPLATES.length} live demos
          </Link>
        </div>
        <div className="editorial-table-wrap">
          <table className="editorial-table">
            <thead>
              <tr>
                <th scope="col">Template</th>
                <th scope="col">Industry</th>
                <th scope="col">Stack</th>
                <th scope="col">Links</th>
              </tr>
            </thead>
            <tbody>
              {showcase.map((item) => (
                <tr key={item.slug}>
                  <th scope="row">{item.title}</th>
                  <td>{item.industry}</td>
                  <td>{item.stack}</td>
                  <td>
                    <a href={templatePath(item.slug)} target="_blank" rel="noopener noreferrer">
                      Live demo
                    </a>
                    {" · "}
                    <Link href={templateDetailPath(item.slug)}>Specs</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="hire-faq-heading">
        <div className="catalog-section-head">
          <h2 id="hire-faq-heading">Questions &amp; honest answers</h2>
          <Link href={catalogIndexPath()} className="category-links-all">
            Browse free templates first
          </Link>
        </div>
        <div className="faq-list">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="faq-item">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </CatalogChrome>
  );
}
