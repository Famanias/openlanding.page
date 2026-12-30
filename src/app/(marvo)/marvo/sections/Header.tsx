"use client";

import { useEffect, useState } from "react";
import {
  addHostScrollListener,
  getHostScrollerElement,
  getHostScrollY,
  getHostViewportHeight,
} from "../motion/hostScroll";

export function Header() {
  const [button, setButton] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = getHostViewportHeight();
      const hostEl = getHostScrollerElement();
      const hostTop = hostEl ? hostEl.getBoundingClientRect().top : 0;
      const bayEl = document.querySelector("#washes");
      const endEl = document.querySelector(".mv-finale");
      const stageEl = document.querySelector<HTMLElement>(".mv-stage");
      if (!bayEl || !endEl || !stageEl) return;
      const bayRect = bayEl.getBoundingClientRect();
      const endRect = endEl.getBoundingClientRect();
      const bayTop = bayRect.top - hostTop;
      const bayBottom = bayRect.bottom - hostTop;
      const endTop = endRect.top - hostTop;
      const squeaky = stageEl.dataset.caption === "squeaky";
      // Out of the way whenever another button on screen already does the job.
      setButton(
        getHostScrollY() > vh * 0.6 &&
          !(squeaky && bayTop > 0) &&
          !(bayTop < vh * 0.8 && bayBottom > vh * 0.3) &&
          endTop > vh * 0.5
      );
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    onScroll();
    const removeScroll = addHostScrollListener(onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeScroll();
    };
  }, []);
  return (
    <header className="mv-header">
      <a href="#top" className="mv-logo" aria-label="Marvo, back to the start">
        <span>Marvo</span>
      </a>
      <a href="#washes" className="mv-btn mv-btn--small" data-shown={button} tabIndex={button ? undefined : -1}>
        <span>See prices</span>
      </a>
    </header>
  );
}
