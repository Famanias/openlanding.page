import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { commercialPageJsonLd, type HubBreadcrumbItem } from "../../../../lib/hub-json-ld";
import { absoluteUrl, SITE_NAME } from "../../../../lib/site";
import { formatCreatedDate } from "../../components/detail/detail-content";
import { findGuidePage, GUIDE_PAGES } from "../../data/commercial-pages";
import { CatalogChrome } from "../../landing-page-templates/CatalogChrome";
import "../../landing-page-templates/catalog.css";

type GuideParams = Promise<{ slug: string }>;

// Pair ensureStatic="navigation" with instant=false to prerender every guide inline without a Suspense shell.
export const ensureStatic = "navigation" as const;
export const instant = false;

export async function generateStaticParams() {
  return GUIDE_PAGES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: GuideParams;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = findGuidePage(slug);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}`;
  const images = [{ url: absoluteUrl(guide.ogImage), alt: guide.h1 }];
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: path },
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: "article",
      siteName: SITE_NAME,
      url: path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
      images,
    },
  };
}

export default async function GuidePage({ params }: { params: GuideParams }) {
  const { slug } = await params;
  const guide = findGuidePage(slug);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}`;
  const siblingGuides = GUIDE_PAGES.filter((other) => other.slug !== guide.slug);
  const breadcrumbs: HubBreadcrumbItem[] = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/landing-page-templates" },
    { name: guide.title, path },
  ];
  const jsonLd = commercialPageJsonLd({
    path,
    type: "Article",
    name: guide.h1,
    description: guide.description,
    image: guide.ogImage,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    authorName: guide.authorName,
    breadcrumbs,
    faq: guide.faq,
  });

  return (
    <CatalogChrome breadcrumbs={breadcrumbs}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <header className="catalog-hero">
        <p className="catalog-kicker">{guide.kicker}</p>
        <h1 className="catalog-title">{guide.h1}</h1>
        <p className="catalog-intro">{guide.directAnswer}</p>
        <p className="editorial-meta">
          <span>By {guide.authorName}</span>
          <span>
            Updated <time dateTime={guide.updatedAt}>{formatCreatedDate(guide.updatedAt)}</time> ({guide.lastChecked})
          </span>
          <Link href="/pricing">$0 MIT pricing</Link>
        </p>
      </header>

      {guide.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="catalog-section"
          aria-labelledby={`guide-sec-${section.id}`}
        >
          <div className="catalog-section-head">
            <h2 id={`guide-sec-${section.id}`}>{section.heading}</h2>
          </div>
          <div className="editorial-prose">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
          {section.code && (
            <pre className="editorial-code" aria-label={section.codeLabel}>
              <code>{section.code}</code>
            </pre>
          )}
          {section.table && (
            <div className="editorial-table-wrap">
              <table className="editorial-table">
                <caption className="editorial-table-caption">{section.table.caption}</caption>
                <thead>
                  <tr>
                    {section.table.columns.map((column) => (
                      <th key={column} scope="col">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row[0]}>
                      <th scope="row">{row[0]}</th>
                      {row.slice(1).map((cell, index) => (
                        <td key={`${row[0]}-${index}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="editorial-table-source">{section.table.source}</p>
            </div>
          )}
          {section.links && section.links.length > 0 && (
            <ul className="category-links-list">
              {section.links.map((item) => (
                <li key={item.href}>
                  {item.href.endsWith(".md") || item.href.endsWith(".txt") ? (
                    <a href={item.href} className="category-link-pill">
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <Link href={item.href} className="category-link-pill">
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="catalog-section" aria-labelledby="guide-more-heading">
        <div className="catalog-section-head">
          <h2 id="guide-more-heading">More guides &amp; resources</h2>
          <Link href="/pricing" className="category-links-all">
            View $0 MIT pricing
          </Link>
        </div>
        <ul className="category-links-list">
          {siblingGuides.map((other) => (
            <li key={other.slug}>
              <Link href={`/guides/${other.slug}`} className="category-link-pill">
                <span>{other.title}</span>
              </Link>
            </li>
          ))}
          {guide.relatedLinks.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="category-link-pill">
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="catalog-section" aria-labelledby="guide-faq-heading">
        <div className="catalog-section-head">
          <h2 id="guide-faq-heading">Frequently asked questions</h2>
        </div>
        <div className="faq-list">
          {guide.faq.map((entry) => (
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
