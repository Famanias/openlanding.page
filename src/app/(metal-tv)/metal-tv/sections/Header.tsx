"use client";

import { useEffect, useRef } from "react";
import { DOWNLOAD } from "../links";
import {
  addHostScrollListener,
  getHostScrollY,
  getHostViewportHeight,
} from "../motion/hostScroll";

export function Header() {
  const header = useRef<HTMLElement>(null);
  // The gear of the logo is turned by the page.
  useEffect(() => {
    let frame = 0;
    const turn = () => {
      frame = 0;
      const y = getHostScrollY();
      header.current?.style.setProperty("--turn", `${(y / 9).toFixed(1)}deg`);
      // The name steps aside once there is something behind it.
      header.current?.toggleAttribute("data-away", y > getHostViewportHeight() * 0.4);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(turn);
    };
    turn();
    const removeScroll = addHostScrollListener(onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeScroll();
    };
  }, []);
  return (
    <header ref={header} className="mt-header">
      <a href="#top" className="mt-logo" aria-label="Metal TV, back to the start">
        <span className="mt-mark" aria-hidden="true">
          <img src="/templates/metal-tv/icon-192.webp" width={192} height={192} alt="" />
          <img src="/templates/metal-tv/icon-192.webp" width={192} height={192} alt="" />
        </span>
        <span className="mt-name">Metal TV</span>
      </a>
      <a href={DOWNLOAD} className="mt-key mt-key--small">
        <span>Download</span>
      </a>
    </header>
  );
}
