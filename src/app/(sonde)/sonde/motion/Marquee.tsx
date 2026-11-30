"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

type MarqueeProps = {
  items: readonly string[];
  label: string;
  className?: string;
};

export function Marquee({ items, label, className }: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => setVisible(entries[0]?.isIntersecting ?? false),
      { threshold: 0 },
    );
    obs.observe(el);

    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      obs.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const paused = reduced || !visible || tabHidden;

  return (
    <div
      ref={containerRef}
      className={`snd-marquee ${className ?? ""}`}
      aria-label={label}
      data-paused={paused ? "true" : "false"}
    >
      <div className="snd-marquee-track">
        {[0, 1].map((dup) => (
          <ul
            className="snd-marquee-list"
            key={dup}
            aria-hidden={dup === 1 ? "true" : undefined}
          >
            {items.map((item) => (
              <li className="snd-marquee-item" key={`${dup}-${item}`}>
                <span className="snd-marquee-dot" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
