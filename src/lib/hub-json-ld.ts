import type { FaqEntry } from "../app/(index)/data/faq";
import type { TemplateItem } from "../app/(index)/data/templates";
import { templateDetailPath } from "./catalog-routes";
import { faqJsonLd, organizationJsonLd, REPO_URL, serializeJsonLd } from "./json-ld";
import { absoluteUrl, SITE_URL } from "./site";

const MIT_LICENSE = "https://opensource.org/licenses/MIT";
const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const AUTHOR_ID = `${SITE_URL}/#author-famanias`;
const DEFAULT_ARTICLE_IMAGE = "/gallery/orrery.webp";

export interface HubBreadcrumbItem {
  name: string;
  path: string;
}

export function hubBreadcrumbJsonLd(
  items: readonly HubBreadcrumbItem[],
  pagePath: string,
): Record<string, unknown> {
  const pageUrl = absoluteUrl(pagePath);
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: absoluteUrl(entry.path),
    })),
  };
}

export function hubCollectionPageJsonLd(options: {
  path: string;
  name: string;
  description: string;
  templates: readonly TemplateItem[];
}): Record<string, unknown> {
  const pageUrl = absoluteUrl(options.path);
  return {
    "@type": "CollectionPage",
    "@id": `${pageUrl}#collection`,
    url: pageUrl,
    name: options.name,
    description: options.description,
    isPartOf: { "@id": SITE_ID },
    license: MIT_LICENSE,
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: options.templates.length,
      itemListElement: options.templates.map((t, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: t.title,
        url: absoluteUrl(templateDetailPath(t.slug)),
      })),
    },
  };
}

export function buildHubJsonLd(options: {
  path: string;
  name: string;
  description: string;
  templates: readonly TemplateItem[];
  breadcrumbs: readonly HubBreadcrumbItem[];
}): string {
  return serializeJsonLd([
    hubCollectionPageJsonLd({
      path: options.path,
      name: options.name,
      description: options.description,
      templates: options.templates,
    }),
    hubBreadcrumbJsonLd(options.breadcrumbs, options.path),
  ]);
}

export function commercialPageJsonLd(options: {
  path: string;
  type: "WebPage" | "Article";
  name: string;
  description: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  breadcrumbs: readonly HubBreadcrumbItem[];
  faq: readonly FaqEntry[];
}): string {
  const pageUrl = absoluteUrl(options.path);
  const pageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const articleId = `${pageUrl}#article`;

  const webPage: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": pageId,
    url: pageUrl,
    name: options.name,
    description: options.description,
    isPartOf: { "@id": SITE_ID },
    breadcrumb: { "@id": breadcrumbId },
    inLanguage: "en",
  };

  if (options.type === "WebPage") {
    if (options.datePublished) webPage.datePublished = options.datePublished;
    if (options.dateModified) webPage.dateModified = options.dateModified;
  } else {
    webPage.mainEntity = { "@id": articleId };
  }

  const nodes: Record<string, unknown>[] = [webPage];

  if (options.type === "Article") {
    const article: Record<string, unknown> = {
      "@type": "Article",
      "@id": articleId,
      headline: options.name,
      description: options.description,
      image: absoluteUrl(options.image ?? DEFAULT_ARTICLE_IMAGE),
      mainEntityOfPage: { "@id": pageId },
      author: options.authorName
        ? {
            "@type": "Person",
            "@id": AUTHOR_ID,
            name: options.authorName,
            url: absoluteUrl("/about"),
            sameAs: [REPO_URL],
          }
        : { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    };
    if (options.datePublished) article.datePublished = options.datePublished;
    if (options.dateModified) article.dateModified = options.dateModified;
    nodes.push(article, organizationJsonLd());
  }

  nodes.push(
    hubBreadcrumbJsonLd(options.breadcrumbs, options.path),
    faqJsonLd(options.faq, `${pageUrl}#faq`),
  );

  return serializeJsonLd(nodes);
}
