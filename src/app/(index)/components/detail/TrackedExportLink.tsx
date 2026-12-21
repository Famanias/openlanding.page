"use client";

import React from "react";
import { DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { trackAiEvent } from "../../../../lib/analytics/ai-attribution";
import type { DownloadActionKind } from "../../../../lib/auth/types";
import { useAuth } from "../auth/AuthProvider";

const EVENT_TO_KIND: Record<TrackedExportLinkProps["eventName"], DownloadActionKind> = {
  wordpress_theme_download: "wp-theme",
  elementor_json_download: "elementor",
  shopify_bundle_download: "shopify",
};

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
  const { status, requireAuth } = useAuth();
  return (
    <a
      href={href}
      download={download}
      rel="nofollow"
      onClick={(e) => {
        if (status !== "authenticated") {
          e.preventDefault();
          void requireAuth({ kind: EVENT_TO_KIND[eventName], id: slug });
          return;
        }
        trackAiEvent(eventName, { slug });
      }}
      className={className}
    >
      <DownloadSimple size={18} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
