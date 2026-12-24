"use client";

import { useEffect, useRef, useState } from "react";
import { Still } from "../assets";
import { Reveal } from "../motion/Reveal";
import { cents } from "../print/purchases";
import { stage } from "../print/stage";

export function Dots() {
  const tag = useRef<HTMLParagraphElement>(null);
  const [asked, setAsked] = useState("");

  useEffect(() => {
    let last = "";
    let wanted = stage.pickAnother;
    stage.onPicked = ({ x, y, what, cents: amount, shown }) => {
      const el = tag.current;
      if (!el) return;
      const text = `${cents(amount)}, ${what}`;
      const key = `${x.toFixed(0)},${y.toFixed(0)},${shown},${text}`;
      if (key === last) return;
      last = key;
      el.dataset.shown = String(shown);
      el.dataset.side = x > window.innerWidth * (window.innerWidth < 700 ? 0.5 : 0.62) ? "left" : "right";
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
      el.textContent = text;
      // Only read a dot aloud when it was asked for with the button.
      if (wanted !== stage.pickAnother) {
        wanted = stage.pickAnother;
        setAsked(text);
      }
    };
    return () => {
      stage.onPicked = null;
    };
  }, []);

  return (
    <section id="dots" className="fk-dots" data-scene="dots" aria-labelledby="fk-dots-title">
      <div className="fk-pin">
        <Still asset="shop-wide" tall="shop-tall" width={1600} height={900} alt="A halftone print of a coffee, a loaf of bread and some oranges" className="fk-still--shop" />
        <Reveal kind="drop" className="fk-dots-copy" clear>
          <h2 id="fk-dots-title" className="fk-title">
            Every dot is something you bought.
          </h2>
          <button type="button" className="fk-btn fk-live-only" onClick={() => (stage.pickAnother += 1)}>
            <span>Pick a dot</span>
          </button>
          <p className="fk-hidden" aria-live="polite">
            {asked}
          </p>
        </Reveal>
        <p ref={tag} className="fk-picked fk-live-only" data-shown="false" aria-hidden="true" />
      </div>
    </section>
  );
}
