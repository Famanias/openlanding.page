"use client";

import { useEffect, useRef, useState } from "react";
import { Picture } from "../assets";
import { useReducedMotion } from "../motion/useReducedMotion";
import { brushAt, dirtyWidth, isClean, keypadCode, LEVELS } from "./menu";

const PHOTO = { widths: [1440, 2560], sizes: "max(100vw, 178svh)", ratio: 16 / 9 };
const WASH_MS = 2100;

export function WashBay() {
  const reduced = useReducedMotion();
  const bay = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const raf = useRef(0);
  const rest = useRef(0);
  const [level, setLevel] = useState(LEVELS[1]);
  const [code, setCode] = useState<string | null>(null);
  const [spinning, setSpinning] = useState(false);
  const washed = useRef(0);

  const show = (value: number, washing = true) => {
    washed.current = value;
    bay.current?.style.setProperty("--brush", `${brushAt(value).toFixed(2)}%`);
    bay.current?.style.setProperty("--dirty", `${dirtyWidth(value).toFixed(2)}%`);
    if (range.current) range.current.value = String(value);
    // Rolling back passes through "clean" too, and that must not print another ticket.
    if (!isClean(value)) setCode(null);
    else if (washing) setCode((now) => now ?? keypadCode(Math.random()));
  };

  const spin = () => {
    setSpinning(true);
    window.clearTimeout(rest.current);
    rest.current = window.setTimeout(() => setSpinning(false), 220);
  };

  const roll = (to: number, ms: number) => {
    cancelAnimationFrame(raf.current);
    const from = washed.current;
    const washing = to > from;
    if (reduced) return show(to, washing);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      show(from + (to - from) * (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2), washing);
      spin();
      if (t < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      window.clearTimeout(rest.current);
    },
    [],
  );

  const dirtyAgain = () => {
    setCode(null);
    roll(0, 650);
  };

  return (
    <section id="washes" className="mv-bay" aria-labelledby="mv-bay-title">
      <div ref={bay} className="mv-bay-photo" data-spinning={spinning}>
        <Picture asset="car-clean" tall={{ asset: "car-clean-tall", width: 1100 }} alt="The yellow coupe, spotless, in front of a turquoise tiled wall" {...PHOTO} />
        <div className="mv-dirt">
          {LEVELS.map((l) => (
            <Picture key={l.id} className={l.id === level.id ? "mv-level mv-level--on" : "mv-level"} asset={l.asset} tall={{ asset: `${l.asset}-tall`, width: 1100 }} alt={l.id === level.id ? l.alt : ""} {...PHOTO} />
          ))}
        </div>
        <div className="mv-roller" aria-hidden="true">
          <img src="/templates/marvo/ride/brush-a.webp" width={810} height={1440} alt="" loading="lazy" draggable={false} />
          <img src="/templates/marvo/ride/brush-b.webp" width={810} height={1440} alt="" loading="lazy" draggable={false} />
        </div>
        <input
          ref={range}
          type="range"
          min={0}
          max={100}
          step={0.5}
          defaultValue={0}
          className="mv-drag"
          aria-label="Drag the brush across the car"
          onInput={(event) => {
            cancelAnimationFrame(raf.current);
            show(Number(event.currentTarget.value));
            spin();
          }}
        />
      </div>

      <div className="mv-menu">
        <h2 id="mv-bay-title">How bad is it?</h2>
        <fieldset>
          <legend className="mv-sr">How dirty is the car?</legend>
          {LEVELS.map((l) => (
            <label key={l.id} className="mv-pick">
              <input
                type="radio"
                name="dirt"
                value={l.id}
                checked={level.id === l.id}
                onChange={() => {
                  setLevel(l);
                  dirtyAgain();
                }}
              />
              <span>{l.name}</span>
            </label>
          ))}
        </fieldset>
        <button type="button" className="mv-btn" onClick={() => (code ? dirtyAgain() : roll(100, WASH_MS))}>
          <span>{code ? "Get it dirty again" : `Wash it for $${level.price}`}</span>
        </button>
      </div>

      <div className="mv-ticket" data-printed={code !== null} role="status">
        {code && (
          <div className="mv-paper">
            <b>Marvo</b>
            <span>
              {level.name} <em>${level.price}</em>
            </span>
            <span>{level.receipt}</span>
            <strong>{code}</strong>
            <small>Type this at the gate. It&rsquo;s a demo, so nothing was charged.</small>
          </div>
        )}
      </div>
    </section>
  );
}
