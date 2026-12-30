"use client";

import { useEffect, useState } from "react";
import {
  addHostScrollListener,
  getHostScrollerElement,
  getHostScrollY,
  getHostViewportHeight,
} from "../motion/hostScroll";

export function Header() {
  const [past, setPast] = useState(false);
  const [redundant, setRedundant] = useState(false);
  const [closing, setClosing] = useState(false);
  useEffect(() => {
    const update = () => {
      const vh = getHostViewportHeight();
      const hostEl = getHostScrollerElement();
      const hostTop = hostEl ? hostEl.getBoundingClientRect().top : 0;
      const top = (selector: string) => {
        const el = document.querySelector(selector);
        return el ? el.getBoundingClientRect().top - hostTop : Infinity;
      };
      const quote = top("#price");
      const keys = top("#lifts");
      const end = top(".lg-finale");
      // Outside, the tempo plate stands in for the logo: at rest it reads "Largo". Inside, the logo takes over.
      const stage = document.querySelector<HTMLElement>(".lg-stage");
      setPast(
        stage && getComputedStyle(stage).position === "sticky"
          ? stage.dataset.indoors === "true"
          : getHostScrollY() > vh * 0.5
      );
      // The price is already on screen, or the closing sign is: wind the button up out of the way.
      setRedundant((quote < vh * 0.6 && keys > vh * 0.25) || end < vh * 0.4);
      setClosing(end < vh * 0.4);
    };
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      // One frame late, so the hoist has already moved to the new scroll position.
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
      });
    };
    onScroll();
    const removeScroll = addHostScrollListener(onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeScroll();
    };
  }, []);
  return (
    <header className="lg-header" data-past={past && !closing} data-wound={redundant}>
      <a href="#top" className="lg-plate" aria-label="Largo, back to the pavement">
        LARGO
      </a>
      <a href="#price" className="lg-btn lg-btn--hang">
        <span>Get a price</span>
      </a>
    </header>
  );
}
