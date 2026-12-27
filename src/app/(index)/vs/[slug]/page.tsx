import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalogIndexPath } from "../../../../lib/catalog-routes";
import { commercialPageJsonLd, type HubBreadcrumbItem } from "../../../../lib/hub-json-ld";
import { absoluteUrl, SITE_NAME } from "../../../../lib/site";
import { formatCreatedDate } from "../../components/detail/detail-content";
import { COMPARISON_PAGES, findComparisonPage } from "../../data/commercial-pages";
import { CatalogChrome } from "../../landing-page-templates/CatalogChrome";
import "../../landing-page-templates/catalog.css";

type ComparisonParams = Promise<{ slug: string }>;

// Pair ensureStatic="navigation" with instant=false to prerender every comparison inline without a Suspense shell.
export const ensureStatic = "navigation" as const;
export const instant = false;

export async function generateStaticParams() {
  return COMPARISON_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: ComparisonParams;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = findComparisonPage(slug);
  if (!page) notFound();

  const path = `/vs/${page.slug}`;
  const images = [{ url: absoluteUrl(page.ogImage), alt: page.h1 }];
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      title: page.title,
      description: page.description,
      type: "article",
      siteName: SITE_NAME,
      url: path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images,
    },
  };
}

export default async function ComparisonPage({ params }: { params: ComparisonParams }) {
  const { slug } = await params;
  const page = findComparisonPage(slug);
  if (!page) notFound();

  const path = `/vs/${page.slug}`;
  const siblingComparisons = COMPARISON_PAGES.filter((other) => other.slug !== page.slug);
  const breadcrumbs: HubBreadcrumbItem[] = [
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing" },
    { name: page.h1, path },
  ];
  const jsonLd = commercialPageJsonLd({
    path,
    type: "Article",
    name: page.h1,
    description: page.description,
    image: page.ogImage,
    datePublished: page.publishedAt,
    dateModified: page.updatedAt,
    authorName: page.authorName,
    breadcrumbs,
    faq: page.faq,
  });

  return (
    <CatalogChrome breadcrumbs={breadcrumbs}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <header className="catalog-hero">
        <p className="catalog-kicker">{page.kicker}</p>
        <h1 className="catalog-title">{page.h1}</h1>
        <p className="catalog-intro">{page.directAnswer}</p>
        <p className="editorial-meta">
          <span>By {page.authorName}</span>
          <span>
            Updated <time dateTime={page.updatedAt}>{formatCreatedDate(page.updatedAt)}</time> ({page.lastChecked})
          </span>
          <Link href="/pricing">See $0 MIT pricing breakdown</Link>
        </p>
      </header>

      <section className="catalog-section" aria-labelledby="vs-table-heading">
        <div className="catalog-section-head">
          <h2 id="vs-table-heading">Side-by-side comparison</h2>
          <p className="catalog-section-note">
            {SITE_NAME} vs {page.competitorName} ({page.competitorDomain})
          </p>
        </div>
        <div className="editorial-table-wrap">
          <table className="editorial-table">
            <thead>
              <tr>
                <th scope="col">Criteria</th>
                <th scope="col">{SITE_NAME} (openlanding.page)</th>
                <th scope="col">
                  {page.competitorName} ({page.competitorDomain})
                </th>
              </tr>
            </thead>
            <tbody>
              {page.rows.map((row) => (
                <tr key={row.criteria}>
                  <th scope="row">{row.criteria}</th>
                  <td>{row.openLanding}</td>
                  <td>{row.competitor}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="editorial-table-source">
            Source: OpenLandingPage catalog &amp; {page.competitorName} ({page.competitorDomain}) official pricing and docs, verified December 2026.
          </p>
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="vs-when-heading">
        <div className="catalog-section-head">
          <h2 id="vs-when-heading">Which should you choose?</h2>
        </div>
        <p className="catalog-intro">{page.chooseSummary}</p>
        <div className="editorial-split">
          <article className="editorial-split-card">
            <h3>When {page.competitorName} is the better choice</h3>
            <ul>
              {page.whenCompetitorWins.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="editorial-split-card">
            <h3>When {SITE_NAME} is the better choice</h3>
            <ul>
              {page.whenOpenLandingWins.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="vs-alternative-heading">
        <div className="catalog-section-head">
          <h2 id="vs-alternative-heading">{page.alternativeHeading}</h2>
        </div>
        <div className="editorial-prose">
          <p>{page.alternativeBody}</p>
        </div>
        <ul className="category-links-list">
          <li>
            <Link href={catalogIndexPath()} className="category-link-pill">
              <span>Browse all free MIT templates</span>
            </Link>
          </li>
          <li>
            <Link href="/pricing" className="category-link-pill">
              <span>Compare $0 MIT pricing</span>
            </Link>
          </li>
          <li>
            <Link href="/mcp" className="category-link-pill">
              <span>Connect OpenLanding MCP</span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="catalog-section" aria-labelledby="vs-more-heading">
        <div className="catalog-section-head">
          <h2 id="vs-more-heading">More comparisons</h2>
          <Link href="/pricing" className="category-links-all">
            View full price table
          </Link>
        </div>
        <ul className="category-links-list">
          {siblingComparisons.map((other) => (
            <li key={other.slug}>
              <Link href={`/vs/${other.slug}`} className="category-link-pill">
                <span>{other.h1}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="catalog-section" aria-labelledby="vs-faq-heading">
        <div className="catalog-section-head">
          <h2 id="vs-faq-heading">Frequently asked questions</h2>
        </div>
        <div className="faq-list">
          {page.faq.map((entry) => (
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
