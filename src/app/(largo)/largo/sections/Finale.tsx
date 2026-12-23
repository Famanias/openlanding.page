"use client";

import { useCallback, useRef } from "react";
import { Picture } from "../assets";
import { Sign } from "../hoist/Sign";
import { useScrub } from "../motion/useScrub";

export function Finale() {
  const section = useRef<HTMLElement>(null);
  const sign = useRef<HTMLDivElement>(null);
  const draw = useCallback((p: number) => {
    sign.current?.style.setProperty("--broad", p.toFixed(3));
    section.current?.style.setProperty("--dusk", p.toFixed(3));
  }, []);
  useScrub(section, 0.9, 0, draw);

  return (
    <footer ref={section} className="lg-finale">
      <div className="lg-dusk">
        <Picture asset="dusk-wide" widths={[1400, 2400]} sizes="100vw" alt="The two movers resting on the back of an ivory van at dusk, looking up" ratio={16 / 9} tall={{ asset: "dusk-tall", width: 1100 }} />
      </div>
      <Sign ref={sign} className="lg-sign--dusk" />
      <div className="lg-close">
        <p>Take your time.</p>
        <a className="lg-btn" href="#price">
          <span>Then get a price</span>
        </a>
      </div>
      <p className="lg-small">
        <a href="tel:+442079460144">020 7946 0144</a>
        <a href="mailto:slowly@largo.example">slowly@largo.example</a>
        <span>A fictional firm. AI photographs.</span>
      </p>
    </footer>
  );
}
