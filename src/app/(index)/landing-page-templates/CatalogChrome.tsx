import React from "react";
import Link from "next/link";
import type { HubBreadcrumbItem } from "../../../lib/hub-json-ld";
import { Header, type SiteNavSection } from "../components/Header";
import { Footer } from "../components/Footer";

export function CatalogBreadcrumb({
  breadcrumbs,
}: {
  breadcrumbs: readonly HubBreadcrumbItem[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="catalog-breadcrumb">
      <ol className="catalog-breadcrumb-list">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          return (
            <React.Fragment key={crumb.path}>
              {index > 0 && (
                <li aria-hidden="true" className="catalog-breadcrumb-sep">
                  ›
                </li>
              )}
              <li>
                {isLast ? (
                  <span aria-current="page">{crumb.name}</span>
                ) : (
                  <Link href={crumb.path}>{crumb.name}</Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

export function CatalogChrome({
  breadcrumbs,
  currentNav,
  defaultProjectType,
  children,
}: {
  breadcrumbs?: readonly HubBreadcrumbItem[];
  currentNav?: SiteNavSection;
  defaultProjectType?: "free" | "private";
  children: React.ReactNode;
}) {
  return (
    <div className="site-shell catalog-shell">
      <Header isHome={false} currentNav={currentNav} />

      <main id="main-content" className="catalog-main">
        <div className="page-container catalog-container">
          {breadcrumbs && <CatalogBreadcrumb breadcrumbs={breadcrumbs} />}
          {children}
        </div>
      </main>

      <Footer defaultProjectType={defaultProjectType} />
    </div>
  );
}
