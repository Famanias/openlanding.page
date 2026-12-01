import type { CSSProperties } from "react";
import { Picture } from "../assets";
import { EmberMark } from "../brand/Logo";
import { AmbientStage } from "../motion/AmbientStage";
import { Magnetic } from "../motion/Magnetic";

const LINES = ["Lit at six.", "Ash by ten."];

/** Server component: the load sequence is pure CSS keyframes so nothing waits on hydration. */
export function Hero() {
  return (
    <section id="top" className="cin-hero" aria-labelledby="hero-title">
      <AmbientStage className="cin-hero-glow" />
      <div className="cin-wrap cin-hero-grid">
        <div className="cin-hero-copy">
          <p className="cin-eyebrow cin-mono cin-hero-item" style={{ "--d": "0ms" } as CSSProperties}>
            <EmberMark size={16} className="cin-flicker" /> 01 — A twelve-seat fire counter
          </p>
          <h1 id="hero-title" className="cin-h1" aria-label={LINES.join(" ")}>
            {LINES.map((line, i) => (
              <span
                key={line}
                className="cin-line cin-line-load"
                aria-hidden="true"
                data-accent={i === 1 || undefined}
                style={{ "--d": `${60 + i * 90}ms` } as CSSProperties}
              >
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <p className="cin-lead cin-hero-item" style={{ "--d": "220ms" } as CSSProperties}>
            We light one fire at 18:00 and cook seven courses as it burns down, from roaring vine flame to the last warm ash. Nothing on the line runs on gas.
          </p>
          <div className="cin-hero-ctas cin-hero-item" style={{ "--d": "320ms" } as CSSProperties}>
            <Magnetic>
              <a href="#reserve" className="cin-btn cin-btn-ember"><span>Reserve a seat</span></a>
            </Magnetic>
            <a href="#the-fire" className="cin-btn cin-btn-ghost cin-btn-arrow">
              <span>Follow the fire</span>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M7 1v12M2 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </div>
        </div>
        <div className="cin-hero-media cin-hero-wipe" style={{ "--d": "100ms" } as CSSProperties}>
          <Picture
            assetKey="hero-hearth"
            alt="The open hearth at night, oak burning down to coals under a grate"
            priority
            sizes="(min-width: 900px) 45vw, 100vw"
            className="cin-hero-pic"
          />
          <p className="cin-hero-stamp cin-mono">18:00 · 900&#8201;°C · vine &amp; oak</p>
        </div>
      </div>
    </section>
  );
}
