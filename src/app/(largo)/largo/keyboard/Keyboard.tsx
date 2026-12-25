"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { Picture } from "../assets";
import { useScrub } from "../motion/useScrub";
import { KEYS, nextKey } from "./keys";
import { playNote } from "./playNote";

export function Keyboard() {
  const [active, setActive] = useState(5);
  const [sound, setSound] = useState(true);
  const section = useRef<HTMLElement>(null);
  const keys = useRef<(HTMLButtonElement | null)[]>([]);

  const draw = useCallback((p: number) => section.current?.style.setProperty("--lid", p.toFixed(3)), []);
  useScrub(section, 0.72, 0.02, draw);

  const press = (i: number) => {
    setActive(i);
    if (sound) playNote(KEYS[i].hz);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const next = nextKey(active, event.key);
    if (next === null) return;
    event.preventDefault();
    keys.current[next]?.focus();
    press(next);
  };

  return (
    <section ref={section} className="lg-keyboard" id="lifts" aria-labelledby="lifts-title">
      <div className="lg-keyboard-head">
        <h2 id="lifts-title">Play us.</h2>
      </div>
      <div className="lg-bed">
        <div className="lg-keys" role="tablist" aria-label="Photos from recent lifts" onKeyDown={onKeyDown}>
          {KEYS.map((key, i) => (
            <button
              key={key.note}
              ref={(el) => {
                keys.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`${key.note}. ${key.line}`}
              tabIndex={i === active ? 0 : -1}
              className="lg-key"
              data-on={i === active}
              data-sharp={key.sharp}
              onClick={() => press(i)}
            >
              <span className="lg-key-photo" style={{ ["--focus" as string]: key.focus }}>
                <Picture asset={`${key.asset}-wide`} widths={[800, 1500]} sizes="48vw" alt={key.alt} ratio={4 / 3} tall={{ asset: key.asset, width: 1100 }} />
              </span>
              <span className="lg-key-lip">
                <span className="lg-key-note">{key.note}</span>
                <span className="lg-key-line">{key.line}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="lg-lid" aria-hidden="true">
          <span>LARGO</span>
        </div>
      </div>
      <button type="button" className="lg-sound" aria-pressed={sound} onClick={() => setSound((s) => !s)}>
        Sound {sound ? "on" : "off"}
      </button>
    </section>
  );
}
