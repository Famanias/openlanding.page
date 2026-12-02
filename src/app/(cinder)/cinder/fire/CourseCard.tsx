"use client";

import { useState, type CSSProperties } from "react";
import { Picture } from "../assets";
import type { Course } from "./heat";
import { heatNorm, phaseOf } from "./heat";

const WOOD_LABEL: Record<Course["wood"], string> = { vine: "Grapevine", oak: "Sessile oak", cherry: "Wild cherry" };

/** A course you can turn over: the dish photograph & plate on the front, the fire specs on the back. */
export function CourseCard({ course, number }: { course: Course; number: number }) {
  const [turned, setTurned] = useState(false);
  const norm = heatNorm(course.temp);

  return (
    <article className="cin-course" data-turned={turned}>
      <div className="cin-course-inner" key={course.id}>
        <div className="cin-course-face cin-course-front" aria-hidden={turned}>
          <div className="cin-course-media">
            <Picture
              assetKey={course.imageKey}
              alt={course.imageAlt}
              sizes="(min-width: 900px) 38vw, 92vw"
              className="cin-course-pic"
            />
          </div>
          <div className="cin-course-content">
            <p className="cin-mono cin-course-meta">
              <span>Course {String(number).padStart(2, "0")} / 07</span>
              <span>{course.time} · {phaseOf(course.temp)}</span>
            </p>
            <h3 className="cin-course-name">
              <span className="cin-swap">{course.name}</span>
            </h3>
            <p className="cin-course-detail cin-swap" style={{ animationDelay: "80ms" }}>
              {course.detail}
            </p>
            <div className="cin-course-foot">
              <span className="cin-mono">{WOOD_LABEL[course.wood]} · {course.temp}&#8201;°C</span>
              <span className="cin-course-bar" aria-hidden="true">
                <span className="cin-course-bar-fill" style={{ "--bar": Math.max(0.08, norm) } as CSSProperties} />
              </span>
            </div>
          </div>
        </div>
        <dl className="cin-course-face cin-course-back" aria-hidden={!turned}>
          <div><dt className="cin-mono">Wood</dt><dd>{WOOD_LABEL[course.wood]}</dd></div>
          <div><dt className="cin-mono">Heat</dt><dd>{course.temp}&#8201;°C</dd></div>
          <div><dt className="cin-mono">On the fire</dt><dd>{course.minutes}&#8201;min</dd></div>
          <div><dt className="cin-mono">Served</dt><dd>{course.time}</dd></div>
        </dl>
      </div>
      <button type="button" className="cin-turn" aria-pressed={turned} onClick={() => setTurned((t) => !t)}>
        <span className="cin-mono">{turned ? "Back to the plate" : "Turn it over"}</span>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M2 7a5 5 0 0 1 9-3M12 7a5 5 0 0 1-9 3M11 1v3H8M3 13v-3h3" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
    </article>
  );
}
