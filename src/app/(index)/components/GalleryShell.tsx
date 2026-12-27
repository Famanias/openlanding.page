"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { GalleryTemplate } from "../data/categories";
import { setGalleryView } from "../data/gallery-view";
import { CommunityGallery } from "./community/CommunityGallery";
import {
  COMMUNITY_SUBMISSION_OPEN_EVENT,
  requestOpenCommunitySubmission,
} from "./community/SubmissionDialog";
import { GalleryTabs } from "./GalleryTabs";
import { TemplateGallery } from "./TemplateGallery";
import { updateGalleryFilters, useGalleryFilters, useGalleryView } from "./useGalleryFilters";
import { useGalleryDownloads } from "./useGalleryDownloads";
import { useGalleryVotes } from "./useGalleryVotes";

export { COMMUNITY_SUBMISSION_OPEN_EVENT, requestOpenCommunitySubmission };

export interface GalleryShellProps {
  templates: readonly GalleryTemplate[];
}

export function GalleryShell({ templates }: GalleryShellProps) {
  const filters = useGalleryFilters();
  const view = useGalleryView();
  const slugs = useMemo(() => templates.map((template) => template.slug), [templates]);
  const votes = useGalleryVotes(slugs);
  const downloads = useGalleryDownloads(
    slugs,
    view.tab !== "community" && filters.sort === "recent",
  );
  const [keyboardInput, setKeyboardInput] = useState(false);

  useEffect(() => {
    // Include the header search: clearing its last character is still keyboard input.
    const keyboard = () => setKeyboardInput(true);
    const pointer = () => setKeyboardInput(false);
    document.addEventListener("keydown", keyboard, true);
    document.addEventListener("pointerdown", pointer, true);
    return () => {
      document.removeEventListener("keydown", keyboard, true);
      document.removeEventListener("pointerdown", pointer, true);
    };
  }, []);

  const handleResetCommunity = () => {
    updateGalleryFilters({ query: "" });
    setGalleryView({ downloadsOnly: false });
  };

  return (
    <section
      id="gallery"
      className="gallery-section"
      aria-label="Template gallery"
      data-instant-motion={keyboardInput || Boolean(filters.query)}
    >
      <h2 className="sr-only">Landing page template gallery</h2>
      <div className="page-container">
        <GalleryTabs
          activeTab={view.tab}
          onSelect={(tab) => setGalleryView({ tab })}
        />

        {view.tab === "community" ? (
          <CommunityGallery
            query={filters.query}
            downloadsOnly={view.downloadsOnly}
            enabled={view.tab === "community"}
            onToggleDownloadsOnly={(downloadsOnly) => setGalleryView({ downloadsOnly })}
            onResetFilters={handleResetCommunity}
            onOpenSubmit={requestOpenCommunitySubmission}
          />
        ) : (
          <TemplateGallery
            templates={templates}
            filters={filters}
            keyboardInput={keyboardInput}
            votes={votes}
            downloads={downloads}
          />
        )}
      </div>
    </section>
  );
}
