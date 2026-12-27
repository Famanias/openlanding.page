"use client";

import { useEffect, useRef } from "react";
import { REPOSITORY } from "../links";

export function Header() {
  const header = useRef<HTMLElement>(null);
  // The gear of the logo is turned by the page.
  useEffect(() => {
    let frame = 0;
    const turn = () => {
      frame = 0;
      header.current?.style.setProperty("--turn", `${(window.scrollY / 9).toFixed(1)}deg`);
      // The name steps aside once there is something behind it.
      header.current?.toggleAttribute("data-away", window.scrollY > window.innerHeight * 0.4);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(turn);
    };
    turn();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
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
      <a href={REPOSITORY} className="mt-key mt-key--small">
        <span>Get it on GitHub</span>
      </a>
    </header>
  );
}
