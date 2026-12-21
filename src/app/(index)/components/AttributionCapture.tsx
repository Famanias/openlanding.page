"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { persistSessionAiSource } from "../../../lib/analytics/ai-attribution";
import { captureBrowserAttribution } from "../../../lib/analytics/utm-attribution";

export function AttributionCapture() {
  const pathname = usePathname();

  useEffect(() => {
    const capture = () => {
      persistSessionAiSource();
      captureBrowserAttribution();
    };

    capture();
    window.addEventListener("popstate", capture);
    return () => {
      window.removeEventListener("popstate", capture);
    };
  }, [pathname]);

  return null;
}
