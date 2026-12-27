"use client";

import { useEffect, useRef, useState } from "react";
import { Picture } from "../assets";

const SPLAT_DELAY = 1500;

export function Finale() {
  const footer = useRef<HTMLElement>(null);
  const [hit, setHit] = useState(false);

  // The pigeon on the roof has been waiting for this.
  useEffect(() => {
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (entry.isIntersecting) timer = window.setTimeout(() => setHit(true), SPLAT_DELAY);
        else if (entry.boundingClientRect.top > window.innerHeight) setHit(false);
      },
      { threshold: [0, 0.8] },
    );
    const only = new IntersectionObserver(([entry]) => entry.intersectionRatio < 0.8 && window.clearTimeout(timer), { threshold: 0.8 });
    io.observe(footer.current!);
    only.observe(footer.current!);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      only.disconnect();
    };
  }, []);

  return (
    <footer ref={footer} className="mv-finale" data-hit={hit}>
      <div className="mv-dusk">
        <Picture asset="dusk" widths={[1440, 2560]} sizes="max(100vw, 178svh)" ratio={16 / 9} tall={{ asset: "dusk-tall", width: 1100 }} alt="The car wash at dusk with its zigzag roof lit in pink neon, the clean yellow coupe outside and one pigeon on the roof" />
      </div>
      <img className="mv-drip" src="/templates/marvo/drip-2400.webp" width={2400} height={600} alt="" loading="lazy" draggable={false} />
      <div className="mv-last">
        <h2>
          <span aria-hidden={hit}>Enjoy it while it lasts.</span>
          <span aria-hidden={!hit}>That was quick.</span>
        </h2>
        <a href="#top" className="mv-btn">
          <span>Go again</span>
        </a>
      </div>
      <img className="mv-splat" src="/templates/marvo/splat-800.webp" width={800} height={800} alt="" loading="lazy" draggable={false} />
      <p className="mv-small">
        <span>Route 9, Dry Wells. Sunup to sundown.</span>
        <a href="tel:+17605550119">760 555 0119</a>
        <span>A fictional car wash. AI photographs.</span>
      </p>
    </footer>
  );
}
