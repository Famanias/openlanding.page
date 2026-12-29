"use client";

import { useEffect, useRef } from "react";
import { Mark } from "../brand/Logo";
import { addHostScrollListener, getHostScrollY } from "../motion/hostScroll";

export function Header() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight * 0.5;
      const box = (id: string) => document.getElementById(id)?.getBoundingClientRect();
      const at = ["goals", "dots", "terms", "start"].find((id) => {
        const r = box(id);
        return r && r.top < middle && r.bottom > middle;
      });
      el.dataset.at = at ?? "";
      // The button waits until the first screen's own button is gone, and leaves when the form arrives.
      el.dataset.cta = String(getHostScrollY() > window.innerHeight * 0.4 && at !== "start" && at !== "goals");
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    onScroll(); // On the next frame, so starting up never forces a layout.
    const removeScroll = addHostScrollListener(onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeScroll();
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <header ref={ref} className="fk-header" data-cta="false">
      <a href="#top" className="fk-logo" data-clear="brand" aria-label="Fleck, back to the top">
        <Mark className="fk-mark" />
        Fleck
      </a>
      <nav aria-label="Main" data-clear="brand">
        <a href="#goals" className="fk-link" data-for="goals">
          Goals
        </a>
        <a href="#dots" className="fk-link" data-for="dots">
          How it works
        </a>
        <a href="#start" className="fk-btn fk-btn--small">
          <span>Start saving</span>
        </a>
      </nav>
    </header>
  );
}
