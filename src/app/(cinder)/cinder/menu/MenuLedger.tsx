"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import { Picture } from "../assets";
import { scrollToCourse } from "../fire/FireContext";
import { COURSES, heatNorm, phaseOf, type Course } from "../fire/heat";
import { activeMenuIndex, toggleAccordionIndex } from "./selection";

const WOOD_LABEL: Record<Course["wood"], string> = {
  vine: "Grapevine",
  oak: "Sessile oak",
  cherry: "Wild cherry",
};

export function MenuLedger() {
  const [selected, setSelected] = useState(0);
  const [mobileOpen, setMobileOpen] = useState<number | null>(0);
  const [hovered, setHovered] = useState<number | null>(null);

  const previewIndex = activeMenuIndex(hovered, selected, COURSES.length);
  const preview = COURSES[previewIndex];
  const previewNorm = heatNorm(preview.temp);

  const onRowEnter = (index: number, e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "mouse") setHovered(index);
  };

  const onRowClick = (index: number) => {
    setSelected(index);
    setMobileOpen((curr) => toggleAccordionIndex(curr, index));
  };

  return (
    <div className="cin-menu-grid">
      <div className="cin-menu-sheet">
        <div className="cin-menu-sheet-head cin-mono">
          <span>Evening tasting · 18:00 sitting</span>
          <span>900&#8201;°C → 80&#8201;°C</span>
        </div>

        <ol
          className="cin-menu-list"
          aria-label="Seven-course tasting menu"
          onPointerLeave={() => setHovered(null)}
        >
          {COURSES.map((course, i) => {
            const isPreviewed = i === previewIndex;
            const isSelected = i === selected;
            const isExpanded = mobileOpen === i;
            const phase = phaseOf(course.temp);
            return (
              <li
                key={course.id}
                className="cin-menu-item"
                data-active={isPreviewed || undefined}
                data-selected={isSelected || undefined}
                data-open={isExpanded || undefined}
              >
                <button
                  type="button"
                  className="cin-menu-row"
                  aria-pressed={isSelected}
                  onPointerEnter={(e) => onRowEnter(i, e)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered((h) => (h === i ? null : h))}
                  onClick={() => onRowClick(i)}
                >
                  <span className="cin-menu-time cin-mono">
                    <span className="cin-menu-num">{String(i + 1).padStart(2, "0")}</span>
                    <span>{course.time}</span>
                  </span>
                  <span className="cin-menu-title-wrap">
                    <span className="cin-menu-name">{course.name}</span>
                    <span className="cin-menu-sub cin-mono">
                      {WOOD_LABEL[course.wood]} · {phase}
                    </span>
                  </span>
                  <span className="cin-menu-temp cin-mono">{course.temp}&#8201;°C</span>
                  <svg className="cin-menu-chev" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                    <path d="M3 5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <div className="cin-menu-accordion" aria-hidden={!isExpanded}>
                  <div className="cin-menu-accordion-inner">
                    <div className="cin-menu-mobile-media">
                      <Picture
                        assetKey={course.imageKey}
                        alt={course.imageAlt}
                        sizes="88vw"
                        className="cin-menu-pic"
                      />
                    </div>
                    <p className="cin-menu-mobile-detail">{course.detail}</p>
                    <div className="cin-menu-mobile-foot">
                      <span className="cin-mono">
                        {WOOD_LABEL[course.wood]} · {course.minutes}&#8201;min on fire
                      </span>
                      <button
                        type="button"
                        className="cin-menu-jump cin-mono"
                        tabIndex={isExpanded ? 0 : -1}
                        onClick={() => scrollToCourse(i, COURSES.length)}
                      >
                        See it on the fire ↑
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="cin-menu-sheet-foot">
          <p className="cin-mono cin-menu-price">7 courses · €145 per guest · One sitting at 18:00</p>
          <a href="#reserve" className="cin-menu-cta cin-link">
            <span>Reserve a seat</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <aside className="cin-menu-plate" aria-label="Selected course preview">
        <div className="cin-menu-plate-media">
          {COURSES.map((course, i) => (
            <div
              key={course.id}
              className="cin-menu-plate-layer"
              data-active={i === previewIndex || undefined}
              aria-hidden={i !== previewIndex}
            >
              <Picture
                assetKey={course.imageKey}
                alt={i === previewIndex ? course.imageAlt : ""}
                sizes="(min-width: 900px) 42vw, 1vw"
                className="cin-menu-pic"
              />
            </div>
          ))}
        </div>

        <div className="cin-menu-plate-body">
          <p className="cin-mono cin-menu-plate-meta">
            <span>Course {String(previewIndex + 1).padStart(2, "0")} / 07</span>
            <span>{preview.time} · {phaseOf(preview.temp)}</span>
          </p>
          <h3 className="cin-h3 cin-menu-plate-name">{preview.name}</h3>
          <p className="cin-menu-plate-detail">{preview.detail}</p>

          <dl className="cin-menu-specs">
            <div>
              <dt className="cin-mono">Wood</dt>
              <dd>{WOOD_LABEL[preview.wood]}</dd>
            </div>
            <div>
              <dt className="cin-mono">Heat</dt>
              <dd>{preview.temp}&#8201;°C</dd>
            </div>
            <div>
              <dt className="cin-mono">On the fire</dt>
              <dd>{preview.minutes}&#8201;min</dd>
            </div>
          </dl>

          <div className="cin-menu-plate-foot">
            <span className="cin-menu-bar" aria-hidden="true">
              <span className="cin-menu-bar-fill" style={{ "--bar": Math.max(0.08, previewNorm) } as CSSProperties} />
            </span>
            <button
              type="button"
              className="cin-menu-jump cin-mono"
              onClick={() => scrollToCourse(previewIndex, COURSES.length)}
            >
              See it on the fire ↑
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
