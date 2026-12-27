"use client";

import { useEffect, useState } from "react";

export function Header() {
  const [button, setButton] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const bay = document.querySelector("#washes")!.getBoundingClientRect();
      const end = document.querySelector(".mv-finale")!.getBoundingClientRect();
      const squeaky = document.querySelector<HTMLElement>(".mv-stage")!.dataset.caption === "squeaky";
      // Out of the way whenever another button on screen already does the job.
      setButton(window.scrollY > vh * 0.6 && !(squeaky && bay.top > 0) && !(bay.top < vh * 0.8 && bay.bottom > vh * 0.3) && end.top > vh * 0.5);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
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
