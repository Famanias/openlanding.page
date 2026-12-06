import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { detailDescription, detailSocialImagePath, detailTitle, findTemplate } from "../../components/detail/detail-content";
import { templateDetailPath } from "../../../../lib/catalog-routes";
import { PUBLIC_TEMPLATES } from "../../../../lib/seo";
import { absoluteUrl, SITE_NAME } from "../../../../lib/site";
import { CatalogChrome } from "../CatalogChrome";
import { TemplateDetailContent } from "./detail-content";
import "../catalog.css";
import "./template-detail.css";

interface DetailPageProps {
  params: Promise<{ slug: string }>;
}

// Pair ensureStatic="navigation" with instant=false so Next 16 prerenders every known slug inline
// without a Suspense fallback shell and returns HTTP 404 for unknown slugs without build bailout.
export const ensureStatic = "navigation" as const;
export const instant = false;

/** Every public template is prerendered; anything else (archived, unknown, "category") is a 404. */
export function generateStaticParams() {
  return PUBLIC_TEMPLATES.map(t => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const t = findTemplate(PUBLIC_TEMPLATES, slug);
  if (!t) notFound();
  const title = detailTitle(t);
  const description = detailDescription(t);
  const path = templateDetailPath(t.slug);
  const images = [{ url: absoluteUrl(detailSocialImagePath(t)), alt: `${t.title} landing page template preview` }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, type: "website", siteName: SITE_NAME, url: path, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function TemplateDetailPage({ params }: DetailPageProps) {
  return <CatalogChrome>{await TemplateDetailContent({ params })}</CatalogChrome>;
}
