"use client";

import type { CSSProperties } from "react";
import { SplitLines } from "../motion/SplitLines";
import { CourseCard } from "./CourseCard";
import { FIRE_TRACK_ID, scrollToCourse, useFire } from "./FireContext";
import { COURSES, MAX_HEAT, heatNorm } from "./heat";

const TICKS = [900, 700, 400, 150, 80];

export function FireTrack() {
  const { temp, index, phase } = useFire();
  const course = COURSES[index];

  return (
    <section id={FIRE_TRACK_ID} className="cin-fire" aria-labelledby="fire-title" style={{ "--courses": COURSES.length } as CSSProperties}>
      <div className="cin-fire-stage">
        <div className="cin-fire-glow" aria-hidden="true" />
        <div className="cin-wrap cin-fire-grid">
          <header className="cin-fire-head">
            <p className="cin-eyebrow cin-mono"><span className="cin-rule" />02 — The fire</p>
            <SplitLines id="fire-title" as="h2" className="cin-h2" lines={["Seven courses,", "one burn."]} accentLine={1} />
          </header>

          <div className="cin-gauge" role="meter" aria-label="Hearth temperature" aria-valuemin={80} aria-valuemax={MAX_HEAT} aria-valuenow={temp}>
            <div className="cin-gauge-tube">
              <div className="cin-gauge-fill" style={{ "--level": 0.04 + heatNorm(temp) * 0.96 } as CSSProperties} />
              {TICKS.map((t) => (
                <span key={t} className="cin-gauge-tick cin-mono" style={{ bottom: `${heatNorm(t) * 100}%` }}>{t}</span>
              ))}
            </div>
            <div className="cin-gauge-readout">
              <span className="cin-gauge-temp">{temp}</span>
              <span className="cin-mono">°C · {phase}</span>
            </div>
          </div>

          <div className="cin-fire-card" aria-live="polite">
            <CourseCard key={course.id} course={course} number={index + 1} />
          </div>

          <ol className="cin-rail" aria-label="The seven courses">
            {COURSES.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  className="cin-rail-item"
                  aria-current={i === index ? "step" : undefined}
                  onClick={() => scrollToCourse(i, COURSES.length)}
                >
                  <span className="cin-mono cin-rail-time">{c.time}</span>
                  <span className="cin-rail-name">{c.name}</span>
                  <span className="cin-mono cin-rail-temp">{c.temp}&#8201;°C</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="cin-course-dots" role="group" aria-label="Jump to course">
            {COURSES.map((c, i) => (
              <button
                key={c.id}
                type="button"
                className="cin-course-dot"
                aria-current={i === index ? "step" : undefined}
                aria-label={`Course ${String(i + 1).padStart(2, "0")}: ${c.name}, ${c.temp} degrees`}
                onClick={() => scrollToCourse(i, COURSES.length)}
              >
                <span className="cin-mono">{String(i + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
