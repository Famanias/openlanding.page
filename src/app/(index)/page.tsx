import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { GalleryShell } from "./components/GalleryShell";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { buildFaq } from "./data/faq";
import { CATEGORIES, toGalleryTemplate, type TemplateCategory } from "./data/categories";
import { sortTemplates } from "./data/filters";
import { PREVIEW_VIDEO_BASE_URL } from "./data/preview-videos";
import { catalogIndexPath, categoryHubPath } from "../../lib/catalog-routes";
import { faqJsonLd, galleryJsonLd, organizationJsonLd, serializeJsonLd, websiteJsonLd } from "../../lib/json-ld";
import { PUBLIC_TEMPLATES } from "../../lib/seo";

const CORE_CATEGORY_HUBS: readonly TemplateCategory[] = [
  "saas",
  "portfolio",
  "threejs",
  "gsap",
  "3d",
  "ai",
  "marketing",
  "commerce",
  "editorial",
  "hospitality",
  "minimalistic",
  "motion",
  "brutalist",
];

const CATEGORY_LABELS = new Map(CATEGORIES.map((category) => [category.id, category.label]));

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function IndexPage() {
  "use cache";

  const faq = buildFaq(PUBLIC_TEMPLATES.length);
  const jsonLd = serializeJsonLd([organizationJsonLd(), websiteJsonLd(), galleryJsonLd(PUBLIC_TEMPLATES), faqJsonLd(faq)]);
  const galleryTemplates = PUBLIC_TEMPLATES.map(toGalleryTemplate);
  const firstTemplate = sortTemplates(galleryTemplates, "date", "desc")[0];
  if (firstTemplate) {
    preload(`/gallery/${firstTemplate.slug}.webp`, { as: "image", fetchPriority: "high" });
  }

  return (
    <div className="site-shell">
      <link rel="dns-prefetch" href={PREVIEW_VIDEO_BASE_URL} />
      {firstTemplate && (
        <link
          rel="preload"
          as="image"
          href={`/gallery/${firstTemplate.slug}.webp`}
          fetchPriority="high"
        />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Header />
      <main className="flex-1">
        <Hero />
        <GalleryShell templates={galleryTemplates} />
        <nav className="home-category-hubs" aria-label="Template categories">
          <div className="page-container home-category-hubs-inner">
            <span className="home-category-hubs-label">Category hubs</span>
            <ul className="home-category-hubs-list">
              {CORE_CATEGORY_HUBS.map((id) => (
                <li key={id}>
                  <Link prefetch={false} href={categoryHubPath(id)} className="home-category-hub-link">
                    {CATEGORY_LABELS.get(id) ?? id}
                  </Link>
                </li>
              ))}
              <li>
                <Link prefetch={false} href={catalogIndexPath()} className="home-category-hub-link home-category-hub-all">
                  All {PUBLIC_TEMPLATES.length} templates
                </Link>
              </li>
            </ul>
          </div>
        </nav>
        <Faq entries={faq} />
      </main>
      <Footer />
    </div>
  );
}
