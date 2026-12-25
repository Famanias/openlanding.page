"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GithubLogo, MagnifyingGlass, X, BracketsAngle, Star } from "@phosphor-icons/react/dist/ssr";
import { catalogIndexPath } from "../../../lib/catalog-routes";
import {
  COMMUNITY_SUBMISSION_OPEN_EVENT,
  requestOpenCommunitySubmission,
  SubmissionDialog,
} from "./community/SubmissionDialog";
import { updateGalleryFilters, useGalleryFilters } from "./useGalleryFilters";
import { AuthMenu } from "./auth/AuthMenu";

export type SiteNavSection = "index" | "category" | "about" | "mcp" | "skill" | "figma-plugin";

export interface HeaderProps {
  /** On "/" the search box controls live gallery filters; on subpages it navigates to "/?q=...#gallery". */
  isHome?: boolean;
  currentNav?: SiteNavSection;
}

export function Header({ isHome = true, currentNav }: HeaderProps = {}) {
  const { query: urlQuery } = useGalleryFilters();
  const [subpageQuery, setSubpageQuery] = useState("");
  const query = isHome ? urlQuery : subpageQuery;
  const searchRef = useRef<HTMLInputElement>(null);
  const [stars, setStars] = useState<number | null>(null);
  const [starsUnavailable, setStarsUnavailable] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function loadStars() {
      try {
        const response = await fetch("/api/github-stars", { signal: controller.signal });
        if (!response.ok) throw new Error("Star count unavailable");
        const data = await response.json();
        if (!Number.isSafeInteger(data.stars) || data.stars < 0) throw new Error("Invalid star count");
        if (!controller.signal.aborted) setStars(data.stars);
      } catch {
        if (!controller.signal.aborted) setStarsUnavailable(true);
      }
    }
    void loadStars();
    return () => controller.abort();
  }, []);

  const starCount = stars === null ? null : new Intl.NumberFormat("en", {
    notation: "compact", maximumFractionDigits: 1,
  }).format(stars);
  const starDescription = stars === null
    ? (starsUnavailable ? "Star count unavailable" : "Loading star count")
    : `${stars.toLocaleString("en-US")} ${stars === 1 ? "star" : "stars"}`;

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  const setQuery = (next: string) => {
    if (isHome) updateGalleryFilters({ query: next });
    else setSubpageQuery(next);
  };

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isHome) {
      document.getElementById("gallery")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
      return;
    }
    const trimmed = subpageQuery.trim();
    const target = trimmed ? `/?q=${encodeURIComponent(trimmed)}#gallery` : "/#gallery";
    window.location.assign(target);
  };

  return (
    <>
      <header className="site-header">
        <div className="scroll-progress" aria-hidden="true" />
        <a href={isHome ? "#gallery" : "#main-content"} className="skip-link">
          {isHome ? "Skip to templates" : "Skip to content"}
        </a>
        <div className="page-container header-inner">
          <Link
            prefetch={false}
            href="/"
            className="wordmark"
            aria-label="openlandingpage home"
          >
            <BracketsAngle size={24} weight="bold" aria-hidden="true" />
            <span>openlandingpage</span>
          </Link>

          <form role="search" className="header-search" action="/#gallery" method="get" onSubmit={handleSearchSubmit}>
            <MagnifyingGlass size={20} aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              name="q"
              aria-label="Search templates"
              placeholder="Find your next starting point…"
              value={query}
              maxLength={160}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setQuery("");
                  searchRef.current?.blur();
                }
              }}
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  searchRef.current?.focus();
                }}
              >
                <X size={16} />
              </button>
            ) : (
              <kbd aria-hidden="true">Ctrl K</kbd>
            )}
          </form>

          <nav className="header-nav" aria-label="Main Navigation">
            <a href={isHome ? "#gallery" : "/#gallery"} className="nav-link">
              Gallery
            </a>
            <Link
              prefetch={false}
              href={catalogIndexPath()}
              aria-current={currentNav === "index" ? "page" : undefined}
              className="nav-link"
            >
              All templates
            </Link>
            <Link
              prefetch={false}
              href="/mcp"
              aria-current={currentNav === "mcp" ? "page" : undefined}
              className="nav-link"
            >
              MCP
            </Link>
            <a href={isHome ? "#faq" : "/#faq"} className="nav-link">
              FAQ
            </a>
            <Link
              prefetch={false}
              href="/about"
              aria-current={currentNav === "about" ? "page" : undefined}
              className="nav-link"
            >
              About
            </Link>
            <button
              type="button"
              onClick={requestOpenCommunitySubmission}
              className="nav-link nav-button-link"
            >
              Add your website
            </button>
            <a href="#contact" className="nav-link">
              Request a template
            </a>
            <a
              href="https://github.com/Famanias/openlanding.page"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-github"
              aria-label={`GitHub repository, ${starDescription}`}
              title={starDescription}
            >
              <GithubLogo className="size-4" weight="bold" aria-hidden="true" />
              <span className="nav-github-label">GitHub</span>
              <span className="nav-github-stars" aria-hidden="true" aria-busy={stars === null && !starsUnavailable}>
                <Star size={12} weight="fill" />
                <span>{starCount ?? (starsUnavailable ? "—" : "…")}</span>
              </span>
            </a>
            <AuthMenu />
          </nav>
        </div>
      </header>
      <SubmissionDialog openEventName={COMMUNITY_SUBMISSION_OPEN_EVENT} />
    </>
  );
}
