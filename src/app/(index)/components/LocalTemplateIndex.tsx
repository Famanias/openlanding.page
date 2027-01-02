"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, type CategoryId, type GalleryTemplate } from "../data/categories";
import { filterTemplates } from "../data/filters";
import { templatePath } from "../../../lib/template-routing";

type SourceFilter = "all" | "react" | "html";

interface LocalTemplateIndexProps {
  templates: readonly GalleryTemplate[];
  importedSlugs: readonly string[];
}

export function LocalTemplateIndex({ templates, importedSlugs }: LocalTemplateIndexProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId>("all");
  const [source, setSource] = useState<SourceFilter>("all");

  const importedSet = useMemo(() => new Set(importedSlugs), [importedSlugs]);
  const reactCount = templates.length - importedSlugs.length;
  const htmlCount = importedSlugs.length;

  const filtered = useMemo(() => {
    const byTextAndCategory = filterTemplates(templates, {
      category,
      model: "all",
      query,
    });
    if (source === "all") return byTextAndCategory;
    return byTextAndCategory.filter((t) =>
      source === "html" ? importedSet.has(t.slug) : !importedSet.has(t.slug),
    );
  }, [templates, category, query, source, importedSet]);

  return (
    <div className="local-shell">
      <header className="local-header">
        <div className="local-container local-header-inner">
          <div className="local-brand">
            <a href="#top" className="local-wordmark">
              openlandingpage
            </a>
            <span className="local-count">{templates.length} MIT Templates</span>
          </div>

          <label className="local-search" aria-label="Search templates">
            <input
              type="search"
              role="searchbox"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${templates.length} templates...`}
              aria-label="Search templates"
            />
            {query && (
              <button
                type="button"
                className="local-clear-btn"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </label>

          <nav className="local-links" aria-label="External links">
            <a
              href="https://www.openlanding.page"
              target="_blank"
              rel="noreferrer"
              className="local-link"
            >
              Live Gallery
            </a>
            <a
              href="https://github.com/Famanias/openlanding.page"
              target="_blank"
              rel="noreferrer"
              className="local-link local-link-accent"
            >
              Star on GitHub
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="local-container local-main">
        <section className="local-controls" aria-label="Filter templates">
          <div className="local-source-bar">
            <div className="local-source-pills" role="group" aria-label="Source format">
              {(
                [
                  ["all", `All (${templates.length})`],
                  ["react", `React (${reactCount})`],
                  ["html", `HTML (${htmlCount})`],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className="local-pill"
                  data-active={source === id ? "true" : "false"}
                  aria-pressed={source === id}
                  onClick={() => setSource(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="local-summary">
              Showing {filtered.length} of {templates.length} templates
            </p>
          </div>

          <div className="local-categories" role="tablist" aria-label="Template categories">
            {CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={category === item.id}
                className="local-pill"
                data-active={category === item.id ? "true" : "false"}
                onClick={() => setCategory(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </section>

        {filtered.length === 0 ? (
          <div className="local-empty">
            <p>No templates match the current filter.</p>
            <button
              type="button"
              className="local-pill"
              data-active="true"
              onClick={() => {
                setQuery("");
                setCategory("all");
                setSource("all");
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <section className="local-grid" aria-label="Templates">
            {filtered.map((template, index) => {
              const isImported = importedSet.has(template.slug);
              const href = templatePath(template.slug);
              return (
                <article key={template.slug} className="local-card">
                  <a href={href} className="local-thumb-link" aria-label={`Open ${template.title}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/gallery/${template.slug}.webp`}
                      alt={`${template.title} preview`}
                      width={880}
                      height={495}
                      loading={index < 8 ? "eager" : "lazy"}
                      className="local-thumb"
                    />
                  </a>
                  <div className="local-card-body">
                    <div className="local-card-top">
                      <h3 className="local-card-title">
                        <a href={href}>{template.title}</a>
                      </h3>
                      <span className="local-badge" data-kind={isImported ? "html" : "react"}>
                        {isImported ? "HTML" : "React"}
                      </span>
                    </div>
                    <p className="local-card-meta">
                      {template.category} · {template.stack}
                    </p>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}
