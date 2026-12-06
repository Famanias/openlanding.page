"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "@phosphor-icons/react/dist/ssr";

export const HIRE_POPUP_TRIGGER_EVENT = "olp:hire-trigger";
export const HIRE_POPUP_DISMISSED_KEY = "olp:hire-popup-dismissed";
const BROWSE_DELAY_MS = 15_000;

export function isHirePopupDismissed(): boolean {
  if (typeof sessionStorage === "undefined") return false;
  try {
    return sessionStorage.getItem(HIRE_POPUP_DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

export function HireMePopup({ initialOpen = false }: { initialOpen?: boolean }) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(initialOpen);
  const [whyOpen, setWhyOpen] = useState(false);

  const isHirePage = pathname === "/hire-me";

  useEffect(() => {
    if (isHirePage || isHirePopupDismissed()) return;

    const show = () => {
      if (!isHirePopupDismissed()) setVisible(true);
    };

    const timer = window.setTimeout(show, BROWSE_DELAY_MS);
    window.addEventListener(HIRE_POPUP_TRIGGER_EVENT, show);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(HIRE_POPUP_TRIGGER_EVENT, show);
    };
  }, [isHirePage]);

  if (isHirePage || !visible) return null;

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(HIRE_POPUP_DISMISSED_KEY, "1");
    } catch {
      // Storage may be blocked in private browsing.
    }
  };

  return (
    <aside className="hire-popup" role="region" aria-label="Hire me for a custom landing page">
      <button
        type="button"
        className="hire-popup-close"
        onClick={dismiss}
        aria-label="Dismiss hire me pop-up"
      >
        <X size={15} aria-hidden="true" />
      </button>
      <p className="hire-popup-title">Hire me!</p>
      <p className="hire-popup-copy">
        I&apos;ll build your landing page for only{" "}
        <strong className="hire-popup-price">$50–$100 USD</strong>, from design to deployment (2 days max).
      </p>
      <div className="hire-popup-actions">
        <Link href="/hire-me" className="hire-popup-cta">
          Hire me!
        </Link>
        <button
          type="button"
          className="hire-popup-why-btn"
          aria-expanded={whyOpen}
          onClick={() => setWhyOpen((open) => !open)}
        >
          Why so cheap? {whyOpen ? "▴" : "▾"}
        </button>
      </div>
      {whyOpen && (
        <p className="hire-popup-why-body">
          I live in the Philippines — $50–$100 USD is already about 3 days of a 9–5 job here, so we both win.
        </p>
      )}
    </aside>
  );
}
