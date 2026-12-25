"use client";

import { useEffect } from "react";
import { SITE_URL } from "../../../lib/site";

const BEACON_URL = "https://static.cloudflareinsights.com/beacon.min.js";
/** Public: every visitor's browser gets it. */
const TOKEN = "ecb8fe5454ba41d7b59ba3766f3e8265";

/** Test copies serve the same files as the real site, so only the browser knows which one this is. */
export function loadBeacon() {
  if (window.location.origin !== SITE_URL || document.querySelector("script[data-cf-beacon]")) return;
  // Added before the beacon's own listener. Without it, every letter typed in the gallery search counts as a page view.
  const { navigation } = window as unknown as { navigation?: EventTarget };
  navigation?.addEventListener("navigate", event => {
    const { sameDocument, url } = (event as Event & { destination: { sameDocument: boolean; url: string } }).destination;
    if (sameDocument && new URL(url).pathname === window.location.pathname) event.stopImmediatePropagation();
  });
  const script = document.createElement("script");
  script.type = "module";
  script.src = BEACON_URL;
  script.setAttribute("data-cf-beacon", JSON.stringify({ token: TOKEN }));
  document.body.append(script);
}

/** Cloudflare Web Analytics. The beacon counts page changes inside the app by itself, so never report those here. */
export function WebAnalytics() {
  useEffect(loadBeacon, []);
  return null;
}
