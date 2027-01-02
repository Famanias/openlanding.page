import Link from "next/link";
import { notFound } from "next/navigation";
import {
  catalogIndexPath,
  categoryHubPath,
  templateDetailPath,
} from "../../../../../lib/catalog-routes";
import { buildHubJsonLd } from "../../../../../lib/hub-json-ld";
import { PUBLIC_TEMPLATES } from "../../../../../lib/seo";
import { templatePath } from "../../../../../lib/template-routing";
import { getCategoryHubById, getCategoryHubSummaries, type CategoryHubSummary } from "../../../data/category-copy";
import { sortTemplates } from "../../../data/filters";
import { getPreviewVideoUrl, PREVIEW_VIDEO_BASE_URL } from "../../../data/preview-videos";
import { AutoplayPreviewMedia } from "../../../components/AutoplayPreviewMedia";
import { CatalogBreadcrumb } from "../../CatalogChrome";
import "../../catalog.css";

function CategoryHubView({ hub }: { hub: CategoryHubSummary }) {
  const allHubs = getCategoryHubSummaries(PUBLIC_TEMPLATES);
  const otherHubs = allHubs.filter((other) => other.id !== hub.id);
  const templates = sortTemplates([...hub.templates], "date", "desc");
  const canonical = categoryHubPath(hub.id);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Landing page templates", path: catalogIndexPath() },
    { name: hub.label, path: canonical },
  ];
  const jsonLd = buildHubJsonLd({
    path: canonical,
    name: hub.copy.h1,
    description: hub.copy.metaDescription,
    templates,
    breadcrumbs,
  });

  return (
    <>
      <link rel="dns-prefetch" href={PREVIEW_VIDEO_BASE_URL} />
      <CatalogBreadcrumb breadcrumbs={breadcrumbs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <header className="catalog-hero">
        <p className="catalog-kicker">CATEGORY HUB · {hub.label.toUpperCase()}</p>
        <h1 className="catalog-title">{hub.copy.h1}</h1>
        <p className="catalog-intro">{hub.copy.intro}</p>
        <ul className="catalog-stats">
          <li>
            {hub.count} {hub.count === 1 ? "template" : "templates"}
          </li>
          <li>MIT License · Full source &amp; AI prompts</li>
        </ul>
      </header>

      <section className="catalog-section" aria-labelledby="hub-templates-heading">
        <div className="catalog-section-head">
          <h2 id="hub-templates-heading">
            {hub.label} templates ({hub.count})
          </h2>
          <p className="catalog-section-note">
            Inspect each template&apos;s source and prompt, or launch its live demo
          </p>
        </div>
        <div className="hub-card-grid">
          {templates.map((template, index) => (
            <article key={template.slug} className="hub-card">
              <Link
                href={templateDetailPath(template.slug)}
                className="hub-card-preview"
                aria-label={`${template.title} template details`}
              >
                <AutoplayPreviewMedia
                  videoUrl={getPreviewVideoUrl(template.slug)}
                  posterSrc={`/gallery/${template.slug}.webp`}
                  alt={`${template.title} — ${template.industry} landing page preview`}
                  width={1600}
                  height={900}
                  loading={index < 6 ? "eager" : "lazy"}
                  imgClassName="hub-card-img"
                />
              </Link>
              <div className="hub-card-body">
                <h3 className="hub-card-title">
                  <Link href={templateDetailPath(template.slug)}>{template.title}</Link>
                </h3>
                <p className="hub-card-desc">{template.description}</p>
                <p className="hub-card-stack">{template.stack}</p>
                <div className="hub-card-actions">
                  <Link href={templateDetailPath(template.slug)} className="hub-btn-primary">
                    Details &amp; prompt
                  </Link>
                  <a href={templatePath(template.slug)} className="hub-btn-secondary">
                    Live demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="hub-other-categories-heading">
        <div className="catalog-section-head">
          <h2 id="hub-other-categories-heading">More template categories</h2>
          <Link href={catalogIndexPath()} className="category-links-all">
            View full catalog ({PUBLIC_TEMPLATES.length})
          </Link>
        </div>
        <ul className="category-links-list">
          {(hub.id === "threejs" || hub.id === "gsap") && (
            <li>
              <Link href="/guides/threejs-gsap-nextjs-landing-pages" className="category-link-pill">
                <span>Three.js &amp; GSAP Next.js guide</span>
              </Link>
            </li>
          )}
          {otherHubs.map((other) => (
            <li key={other.id}>
              <Link href={categoryHubPath(other.id)} className="category-link-pill">
                <span>{other.label}</span>
                <span className="category-link-count">{other.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export async function CategoryHubContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const hub = getCategoryHubById(id, PUBLIC_TEMPLATES);
  if (!hub) notFound();
  return <CategoryHubView hub={hub} />;
}
