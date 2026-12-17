"use client";

import React from "react";
import { DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { trackAiEvent } from "../../../../lib/analytics/ai-attribution";

export interface TrackedExportLinkProps {
  slug: string;
  href: string;
  download: string;
  label: string;
  eventName: "wordpress_theme_download" | "elementor_json_download" | "shopify_bundle_download";
  className?: string;
}

export function TrackedExportLink({
  slug,
  href,
  download,
  label,
  eventName,
  className = "",
}: TrackedExportLinkProps) {
  return (
    <a
      href={href}
      download={download}
      onClick={() => trackAiEvent(eventName, { slug })}
      className={className}
    >
      <DownloadSimple size={18} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
