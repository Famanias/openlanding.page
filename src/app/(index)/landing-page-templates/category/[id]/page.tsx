import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categoryHubPath } from "../../../../../lib/catalog-routes";
import { PUBLIC_TEMPLATES } from "../../../../../lib/seo";
import { SITE_NAME } from "../../../../../lib/site";
import { getCategoryHubById, getCategoryHubSummaries } from "../../../data/category-copy";
import { CatalogChrome } from "../../CatalogChrome";
import { CategoryHubContent } from "./hub-content";

type CategoryHubParams = Promise<{ id: string }>;

// Pair ensureStatic="navigation" with instant=false to prerender every hub inline without a Suspense shell.
export const ensureStatic = "navigation" as const;
export const instant = false;

export async function generateStaticParams() {
  return getCategoryHubSummaries(PUBLIC_TEMPLATES).map((hub) => ({ id: hub.id }));
}

export async function generateMetadata({
  params,
}: {
  params: CategoryHubParams;
}): Promise<Metadata> {
  const { id } = await params;
  const hub = getCategoryHubById(id, PUBLIC_TEMPLATES);
  if (!hub) notFound();

  const title = `${hub.copy.h1} (free, MIT) | ${SITE_NAME}`;
  const description = hub.copy.metaDescription;
  const canonical = categoryHubPath(hub.id);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: SITE_NAME,
      url: canonical,
    },
  };
}

export default async function CategoryHubPage({ params }: { params: CategoryHubParams }) {
  return (
    <CatalogChrome currentNav="category">
      {await CategoryHubContent({ params })}
    </CatalogChrome>
  );
}
