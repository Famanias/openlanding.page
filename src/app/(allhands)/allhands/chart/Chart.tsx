"use client";

import { useCallback, useRef, useState } from "react";
import { Man } from "../assets";
import { Shutter } from "../motion/Shutter";
import { useProgress } from "../motion/useProgress";
import { PROFILE } from "../profile";
import { TEAM, type DepartmentId } from "../team";

export function Chart() {
  const [open, setOpen] = useState<DepartmentId | null>("dev");
  const chart = useRef<HTMLDivElement>(null);
  const draw = useCallback((p: number, reduced: boolean) => chart.current?.style.setProperty("--p", reduced ? "1" : p.toFixed(3)), []);
  useProgress(chart, { from: 0.92, to: 0.2 }, draw);

  return (
    <section className="ah-staff" id="staff" aria-labelledby="ah-staff-title">
      <Shutter />
      <div ref={chart} className="ah-chart">
        <div className="ah-boss">
          <h2 id="ah-staff-title">Everyone reports to {PROFILE.short}.</h2>
          <div className="ah-boss-photo">
            <Man as="front" sizes="220px" alt={`${PROFILE.short}, holding up a card with his name on it`} />
            <strong aria-hidden="true">{PROFILE.short}</strong>
          </div>
        </div>
        <div className="ah-lines" aria-hidden="true">
          <i />
          <i />
          {TEAM.map((d) => (
            <b key={d.id} />
          ))}
        </div>
        <ul className="ah-reports">
          {TEAM.map((d, i) => (
            <li key={d.id} style={{ ["--n" as string]: i }}>
              <button type="button" aria-expanded={open === d.id} aria-controls={`ah-tools-${d.id}`} onClick={() => setOpen((now) => (now === d.id ? null : d.id))} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(d.id)}>
                <span className="ah-photo">
                  <Man as={d.id} sizes="(max-width: 899px) 60vw, 24vw" alt={`Head of ${d.name}, ${d.alt}`} />
                </span>
                <span className="ah-role">
                  <strong>{d.name}</strong>
                  <span>{PROFILE.short}</span>
                </span>
              </button>
              <ul id={`ah-tools-${d.id}`} className="ah-tools" data-open={open === d.id}>
                {d.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
