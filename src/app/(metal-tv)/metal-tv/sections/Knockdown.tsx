"use client";

import { useRef } from "react";
import { useScrollFrame } from "../motion/useScrollFrame";

const WORDS = ["account", "watermark", "telemetry", "injection"];

/** How far a letter has tipped over once the ball is `past` letter widths beyond it. */
export function tipAt(past: number, seed: number): { turn: number; drop: number; slide: number } {
  const k = Math.min(Math.max((past + 0.7) / 1.8, 0), 1);
  const fall = k * k * (3 - 2 * k);
  const side = seed % 2 ? 1 : -1;
  return { turn: fall * (74 + (seed % 5) * 7) * (seed % 3 === 0 ? side : 1), drop: fall * (0.1 + (seed % 4) * 0.02), slide: fall * (0.1 + (seed % 3) * 0.09) };
}

function Row({ word, index }: { word: string; index: number }) {
  const row = useRef<HTMLLIElement>(null);
  const ball = useRef<HTMLImageElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);

  useScrollFrame(row, (box, screen) => {
    // Rolls across while the row climbs from the lower third to the upper third of the screen.
    const k = Math.min(Math.max((screen * 0.76 - (box.top + box.height / 2)) / (screen * 0.5), 0), 1);
    const size = ball.current!.offsetWidth;
    const x = -size * 1.1 + k * (box.width + size * 2.4);
    ball.current!.style.transform = `translate3d(${x}px, 0, 0)`;
    letters.current.forEach((letter, i) => {
      if (!letter) return;
      const { turn, drop, slide } = tipAt((x + size * 0.75 - letter.offsetLeft) / letter.offsetWidth, i * 3 + index * 2 + 1);
      letter.style.transform = `translate3d(${slide}em, ${drop}em, 0) rotate(${turn}deg)`;
    });
  });

  return (
    <li ref={row} className="mt-row">
      <span className="mt-sr">No {word}</span>
      <span className="mt-no" aria-hidden="true">
        No
      </span>
      <span className="mt-word" aria-hidden="true">
        {[...word].map((letter, i) => (
          <span
            key={i}
            ref={(element) => {
              letters.current[i] = element;
            }}
          >
            {letter}
          </span>
        ))}
      </span>
      <img ref={ball} className="mt-ball" src="/templates/metal-tv/ball.webp" width={560} height={560} alt="" loading="lazy" draggable={false} />
    </li>
  );
}

export function Knockdown() {
  return (
    <section className="mt-knock" aria-label="What Metal TV leaves out">
      <ul>
        {WORDS.map((word, i) => (
          <Row key={word} word={word} index={i} />
        ))}
      </ul>
      <p>Nothing goes into your game, and your clips stay on your PC until you send them or switch on Drive or Discord.</p>
    </section>
  );
}
