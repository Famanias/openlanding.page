"use client";

import { useEffect, useRef } from "react";
import { Still } from "../assets";
import { Lines } from "../motion/Reveal";
import { change, cents, PURCHASES } from "../print/purchases";
import { stage } from "../print/stage";
import { GOALS, plan } from "../savings/plan";

const BOAT = GOALS[0];
const { dots, months } = plan(BOAT.price, 1);
const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** The opening scroll. The press does the drawing; this only keeps the words in step with it. */
export function Story() {
  const root = useRef<HTMLDivElement>(null);
  const saved = useRef<HTMLSpanElement>(null);
  const month = useRef<HTMLSpanElement>(null);
  const latest = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let last = "";
    stage.onStory = ({ frame: f, dot, centre, radius, portrait }) => {
      const key = [f.hero, f.sum, f.count, f.paid, f.reveal, f.close, dot.x, centre.x, centre.y].map((n) => n.toFixed(4)).join();
      if (key === last) return;
      last = key;
      const set = (name: string, value: string | number) => el.style.setProperty(name, String(value));
      set("--hero", f.hero.toFixed(3));
      set("--sum", f.sum.toFixed(3));
      set("--count", f.count.toFixed(3));
      set("--paid", f.paid.toFixed(3));
      set("--tag", (Math.max(0, 1 - f.close * 6) * (1 - Math.min(1, f.paid * 5))).toFixed(3));
      set("--dx", `${dot.x}px`);
      set("--dy", `${dot.y}px`);
      set("--cy", `${centre.y}px`);
      set("--big", `${radius}px`);
      el.dataset.tag = portrait ? "above" : "left";
      el.dataset.beat = f.hero > 0 ? "hero" : f.paid > 0.2 ? "paid" : f.count > 0 ? "count" : f.sum > 0 ? "sum" : "";
      if (f.count > 0) {
        const n = Math.round(f.reveal * dots);
        const bought = PURCHASES[n % 7 === 0 ? 0 : (n * 5) % PURCHASES.length];
        if (saved.current) saved.current.textContent = money(f.reveal * BOAT.price);
        if (month.current) month.current.textContent = `Month ${Math.max(1, Math.ceil(f.reveal * months))}`;
        if (latest.current) latest.current.textContent = f.reveal >= 1 ? "That's the lot." : `+${cents(change(bought.price))}, ${bought.what}`;
      }
    };
    return () => {
      stage.onStory = null;
    };
  }, []);

  return (
    <section id="top" className="fk-story" data-scene="story">
      <div ref={root} className="fk-stage" data-beat="hero">
        <Still asset="sea-wide" tall="sea-tall" width={1600} height={900} alt="" className="fk-still--sea" />
        <p className="fk-hidden">A halftone print of a small sailing boat in front of a huge orange sun, made of thousands of dots.</p>

        <div className="fk-hero">
          <h1 className="fk-display">
            <Lines lines={["Small change,", "big picture."]} />
          </h1>
          <div className="fk-pitch">
            <p>Fleck rounds up what you spend and saves the difference.</p>
            <a href="#start" className="fk-btn">
              <span>Start saving</span>
            </a>
          </div>
        </div>

        <p className="fk-tag" aria-hidden="true" data-clear="brand">
          35¢, coffee
        </p>

        <div className="fk-sum">
          <p>
            Coffee is <b>$4.65</b>
          </p>
          <p className="fk-sum-dot">
            <b>35¢</b> saved
          </p>
          <p>
            You pay <b>$5</b>
          </p>
        </div>

        <div className="fk-count" aria-hidden="true" data-clear="words">
          <span ref={saved} className="fk-display">
            $0.00
          </span>
          <p>
            <span ref={month}>Month 1</span>
            <span ref={latest}>+35¢, coffee</span>
          </p>
        </div>

        <div className="fk-paid">
          <h2 className="fk-display">
            <Lines lines={["Paid for."]} />
          </h2>
          <p>
            One boat, {dots.toLocaleString("en-US")} dots, {months} months.
          </p>
          <a href="#goals" className="fk-link">
            Pick your picture
          </a>
        </div>
      </div>
    </section>
  );
}
