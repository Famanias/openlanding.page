"use client";

import React from "react";
import { DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import type { TemplateSlug } from "../../data/templates";
import { trackDownload } from "../../lib/download";
import { useAuth } from "../auth/AuthProvider";

/** Small client island so the download link stays server-rendered while counting clicks and keeping bots out with nofollow. */
export function DownloadHtmlLink({ slug, href, className = "" }: { slug: TemplateSlug; href: string; className?: string }) {
  const { status, requireAuth } = useAuth();
  return (
    <a
      href={href}
      download={`${slug}.html`}
      rel="nofollow"
      onClick={(e) => {
        if (status !== "authenticated") {
          e.preventDefault();
          void requireAuth({ kind: "html", id: slug });
          return;
        }
        trackDownload(slug);
      }}
      className={className}
    >
      <DownloadSimple size={18} aria-hidden="true" />
      <span>Download HTML</span>
    </a>
  );
}
