import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { catalogIndexPath } from "../../../lib/catalog-routes";
import { commercialPageJsonLd, type HubBreadcrumbItem } from "../../../lib/hub-json-ld";
import { PUBLIC_TEMPLATES } from "../../../lib/seo";
import { absoluteUrl, SITE_NAME } from "../../../lib/site";
import { buildPricingPageData, COMPARISON_PAGES } from "../data/commercial-pages";
import { CatalogChrome } from "../landing-page-templates/CatalogChrome";
import "../landing-page-templates/catalog.css";

export const ensureStatic = "navigation" as const;

export async function generateMetadata(): Promise<Metadata> {
  const data = buildPricingPageData(PUBLIC_TEMPLATES.length);
  const images = [{ url: absoluteUrl("/gallery/calder.webp"), alt: data.h1 }];
  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: data.path,
      types: { "text/markdown": "/pricing.md" },
    },
    openGraph: {
      title: data.title,
      description: data.description,
      type: "website",
      siteName: SITE_NAME,
      url: data.path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description,
      images,
    },
  };
}

export default async function PricingPage() {
  const templateCount = PUBLIC_TEMPLATES.length;
  const data = buildPricingPageData(templateCount);
  const breadcrumbs: HubBreadcrumbItem[] = [
    { name: "Home", path: "/" },
    { name: "Pricing", path: data.path },
  ];
  const jsonLd = commercialPageJsonLd({
    path: data.path,
    type: "WebPage",
    name: data.h1,
    description: data.description,
    datePublished: data.publishedAt,
    dateModified: data.updatedAt,
    breadcrumbs,
    faq: data.faq,
  });

  return (
    <CatalogChrome breadcrumbs={breadcrumbs}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <header className="catalog-hero">
        <p className="catalog-kicker">{data.kicker}</p>
        <h1 className="catalog-title">{data.h1}</h1>
        <p className="catalog-intro">{data.directAnswer}</p>
        <p className="editorial-meta">
          <span>{data.lastChecked}</span>
          <span>All {templateCount} gallery templates: $0 MIT</span>
          <a href="/pricing.md">Read as Markdown (.md)</a>
        </p>
      </header>

      <section className="catalog-section" aria-labelledby="pricing-tiers-heading">
        <div className="catalog-section-head">
          <h2 id="pricing-tiers-heading">Plans &amp; licensing</h2>
          <p className="catalog-section-note">Zero paywalls on gallery templates, downloads, and AI tools</p>
        </div>
        <div className="editorial-table-wrap">
          <table className="editorial-table">
            <thead>
              <tr>
                <th scope="col">Option</th>
                <th scope="col">Price</th>
                <th scope="col">License &amp; ownership</th>
                <th scope="col">What is included</th>
                <th scope="col">Best for</th>
              </tr>
            </thead>
            <tbody>
              {data.tiers.map((tier) => (
                <tr key={tier.name}>
                  <th scope="row">{tier.name}</th>
                  <td>{tier.price}</td>
                  <td>{tier.license}</td>
                  <td>{tier.included}</td>
                  <td>{tier.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="editorial-table-source">
            Source: OpenLandingPage live template registry &amp; MIT license terms, verified December 2026.
          </p>
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="pricing-compare-heading">
        <div className="catalog-section-head">
          <h2 id="pricing-compare-heading">Price comparison vs paid Tailwind &amp; Next.js kits</h2>
          <p className="catalog-section-note">{data.lastChecked}</p>
        </div>
        <div className="editorial-table-wrap">
          <table className="editorial-table">
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">Free tier</th>
                <th scope="col">Paid pricing</th>
                <th scope="col">License</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {data.competitorRows.map((row) => (
                <tr key={row.product}>
                  <th scope="row">{row.product}</th>
                  <td>{row.freeTier}</td>
                  <td>{row.paidPricing}</td>
                  <td>{row.license}</td>
                  <td>{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="editorial-table-source">
            Source: OpenLandingPage catalog &amp; official vendor pricing pages, verified December 2026.
          </p>
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="pricing-vs-heading">
        <div className="catalog-section-head">
          <h2 id="pricing-vs-heading">Detailed comparisons &amp; guides</h2>
          <Link href={catalogIndexPath()} className="category-links-all">
            Browse all {templateCount} free templates
          </Link>
        </div>
        <ul className="category-links-list">
          {COMPARISON_PAGES.map((page) => (
            <li key={page.slug}>
              <Link href={`/vs/${page.slug}`} className="category-link-pill">
                <span>{page.h1}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/guides/free-html-to-figma" className="category-link-pill">
              <span>Free HTML to Figma workflow</span>
            </Link>
          </li>
          <li>
            <Link href="/guides/claude-code-landing-page-prompts" className="category-link-pill">
              <span>Claude Code &amp; Cursor prompts guide</span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="catalog-section" aria-labelledby="pricing-faq-heading">
        <div className="catalog-section-head">
          <h2 id="pricing-faq-heading">Pricing FAQ</h2>
        </div>
        <div className="faq-list">
          {data.faq.map((entry) => (
            <details key={entry.question} className="faq-item">
              <summary>{entry.question}</summary>
              <p>{entry.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </CatalogChrome>
  );
}
