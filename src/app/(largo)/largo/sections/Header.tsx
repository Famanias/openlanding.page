"use client";

import { useEffect, useState } from "react";

export function Header() {
  const [past, setPast] = useState(false);
  const [redundant, setRedundant] = useState(false);
  const [closing, setClosing] = useState(false);
  useEffect(() => {
    const update = () => {
      const vh = window.innerHeight;
      const top = (selector: string) => document.querySelector(selector)?.getBoundingClientRect().top ?? Infinity;
      const quote = top("#price");
      const keys = top("#lifts");
      const end = top(".lg-finale");
      // Outside, the tempo plate stands in for the logo: at rest it reads "Largo". Inside, the logo takes over.
      const stage = document.querySelector<HTMLElement>(".lg-stage");
      setPast(stage && getComputedStyle(stage).position === "sticky" ? stage.dataset.indoors === "true" : window.scrollY > vh * 0.5);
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
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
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
