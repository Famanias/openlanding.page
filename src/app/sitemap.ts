import type { MetadataRoute } from "next";
import { getCategoryHubSummaries } from "../app/(index)/data/category-copy";
import { COMPARISON_PAGES, GUIDE_PAGES } from "../app/(index)/data/commercial-pages";
import { catalogIndexPath, categoryHubPath } from "../lib/catalog-routes";
import { PUBLIC_TEMPLATES, templateDetailUrl, templateUrl } from "../lib/seo";
import { absoluteUrl } from "../lib/site";
import { galleryCapturePath } from "./(index)/components/detail/detail-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = PUBLIC_TEMPLATES.map(t => t.createdAt).sort().at(-1);
  return [
    { url: absoluteUrl("/"), lastModified: latest, changeFrequency: "daily", priority: 1 },
    ...PUBLIC_TEMPLATES.map(t => ({
      url: templateUrl(t.slug),
      lastModified: t.createdAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: t.previewImage.endsWith(".svg") ? undefined : [absoluteUrl(t.previewImage)],
    })),
    ...detailEntries(),
    { url: absoluteUrl("/community-terms"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/community-privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/about"), lastModified: latest, changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/pricing"), lastModified: latest, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/hire-me"), lastModified: latest, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/mcp"), lastModified: latest, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/skill"), lastModified: latest, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/figma-plugin"), lastModified: latest, changeFrequency: "monthly", priority: 0.6 },
    ...COMPARISON_PAGES.map(page => ({
      url: absoluteUrl(`/vs/${page.slug}`),
      lastModified: page.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...GUIDE_PAGES.map(guide => ({
      url: absoluteUrl(`/guides/${guide.slug}`),
      lastModified: guide.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...hubEntries(latest),
  ];
}

function hubEntries(latest?: string): MetadataRoute.Sitemap {
  const hubs = getCategoryHubSummaries(PUBLIC_TEMPLATES).map(hub => ({
    url: absoluteUrl(categoryHubPath(hub.id)),
    lastModified: hub.latestCreatedAt ?? latest,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));
  return [
    { url: absoluteUrl(catalogIndexPath()), lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    ...hubs,
  ];
}

/** One indexable detail page per public template (/landing-page-templates/<slug>), with the capture it shows and the preview image. */
function detailEntries(): MetadataRoute.Sitemap {
  return PUBLIC_TEMPLATES.map(t => ({
    url: templateDetailUrl(t.slug),
    lastModified: t.createdAt,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    images: [galleryCapturePath(t.slug), ...(t.previewImage.endsWith(".svg") ? [] : [t.previewImage])].map(path => absoluteUrl(path)),
  }));
}
