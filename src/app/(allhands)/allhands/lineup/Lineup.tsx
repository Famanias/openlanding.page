"use client";

import { useCallback, useRef, type CSSProperties } from "react";
import { ARM_RATIO, Man, Picture } from "../assets";
import { useProgress } from "../motion/useProgress";
import { PROFILE } from "../profile";
import { RollLink } from "../RollLink";
import { TEAM, type DepartmentId } from "../team";
import { armAngles, armOut, between, clamp01, easeInOut, easeOutBack, FIGURE_RATIO, fileIn, headcount, lerp, MERGED_AT, slotFor } from "./geometry";

/** Left arms first, top to bottom, then right arms. `at` is the shoulder within each arm photograph. */
const ARMS: { id: DepartmentId; side: -1 | 1; at: [number, number] }[] = [
  { id: "design", side: -1, at: [0.066, 0.56] },
  { id: "auto", side: -1, at: [0.106, 0.65] },
  { id: "dev", side: -1, at: [0.115, 0.7] },
  { id: "search", side: 1, at: [0.088, 0.63] },
  { id: "ai", side: 1, at: [0.095, 0.62] },
  { id: "tv", side: 1, at: [0.107, 0.66] },
];
const MAN_SIZES = "(max-aspect-ratio: 4/5) 34vw, 30vh";

export function Lineup() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const men = useRef<(HTMLDivElement | null)[]>([]);
  const arms = useRef<(HTMLDivElement | null)[]>([]);

  const draw = useCallback((raw: number, reduced: boolean) => {
    const el = stage.current!;
    const width = el.offsetWidth;
    const height = el.offsetHeight;
    const portrait = width / height < 0.8;
    const h = men.current[0]!.offsetHeight;
    const figure = { h, w: h * FIGURE_RATIO };
    // Reduced motion gets the same two pictures with a straight cut between them.
    const p = reduced ? (raw < 0.45 ? 0 : 1) : raw;

    const single = p >= MERGED_AT;
    men.current.forEach((man, i) => {
      if (!man) return;
      const slot = slotFor(i, width, figure, portrait);
      const t = fileIn(i, p);
      const walking = Math.sin(t * Math.PI);
      const step = Math.sin(t * Math.PI * 5);
      man.style.transform = `translate3d(${(slot.x * (1 - t)).toFixed(1)}px,${(slot.y * (1 - t) - Math.abs(step) * walking * h * 0.018).toFixed(1)}px,0) rotate(${(step * walking * 1.6).toFixed(2)}deg) scale(${lerp(slot.scale, 1, t).toFixed(3)})`;
      man.style.zIndex = String(slot.z);
      man.style.visibility = single ? "hidden" : "visible";
    });

    const push = easeInOut(between(p, 0.44, 0.7));
    const close = portrait ? 1.24 : 1.62;
    const zoom = lerp(1, close, push);
    const top = height * (portrait ? 0.295 : 0.185);
    const feet = height - group.current!.offsetTop - group.current!.offsetHeight;
    const drop = lerp(0, top + h * close - (height - feet), push);
    group.current!.style.transform = `translate3d(0,${drop.toFixed(1)}px,0) scale(${zoom.toFixed(4)})`;

    const angles = armAngles(portrait);
    arms.current.forEach((arm, n) => {
      if (!arm) return;
      const { side } = ARMS[n];
      const t = armOut(n, p);
      const swing = easeOutBack(t);
      const angle = lerp(88, angles[n % 3], swing) * side;
      arm.style.visibility = t > 0 ? "visible" : "hidden";
      arm.style.transform = `rotate(${angle.toFixed(2)}deg) scale(${lerp(0.5, 1, clamp01(t * 2.2)).toFixed(3)})`;
      arm.style.setProperty("--level", `${(-angle).toFixed(2)}deg`);
    });

    el.dataset.scene = p < 0.17 ? "team" : p < MERGED_AT ? "filing" : p < 0.74 ? "one" : "hands";
    const count = String(headcount(p));
    if (document.documentElement.dataset.staff !== count) {
      document.documentElement.dataset.staff = count;
      window.dispatchEvent(new CustomEvent("allhands:staff", { detail: count }));
    }
  }, []);
  useProgress(track, "track", draw);

  return (
    <section ref={track} className="ah-track" id="top" aria-label="Introduction">
      <div ref={stage} className="ah-stage" data-scene="team">
        <h1 className="ah-h1">
          <span className="ah-h1-team">
            {["Meet", "the team."].map((words) => (
              <span key={words} className="ah-mask">
                <span>{words}</span>{" "}
              </span>
            ))}
          </span>
          <span className="ah-h1-one">
            <span className="ah-mask">
              <span>It&rsquo;s one</span>{" "}
            </span>
            <span className="ah-mask">
              <span>guy.</span>
            </span>
          </span>
        </h1>

        <div ref={group} className="ah-group">
          {ARMS.map(({ id, side, at }, n) => {
            const department = TEAM.find((d) => d.id === id)!;
            return (
              <div
                key={id}
                ref={(el) => {
                  arms.current[n] = el;
                }}
                className="ah-arm"
                data-side={side < 0 ? "left" : "right"}
                style={{ "--ax": side < 0 ? 1 - at[0] : at[0], "--ay": at[1] } as CSSProperties}
              >
                <div className="ah-arm-wave">
                  <Picture asset={`arm-${id}`} widths={[800, 1500]} sizes="(max-aspect-ratio: 4/5) 60vw, 46vw" alt="" ratio={ARM_RATIO} />
                </div>
                <a href="#staff" className="ah-arm-label">
                  {department.name}
                </a>
              </div>
            );
          })}
          {TEAM.map((d, i) => (
            <div
              key={d.id}
              ref={(el) => {
                men.current[i] = el;
              }}
              className="ah-man"
              style={{ "--i": i } as CSSProperties}
            >
              <div className="ah-man-in">
                <Man as={d.id} sizes={MAN_SIZES} alt={`A man in a grey suit ${d.alt}`} priority />
                <span className="ah-tag" aria-hidden="true">
                  {d.name}
                </span>
              </div>
            </div>
          ))}
          <div className="ah-man ah-man--front">
            <Man as="front" sizes={MAN_SIZES} alt="The same man, alone, holding a white card in front of his face" priority />
            <p className="ah-card">
              <strong>{PROFILE.short}</strong>
              <span>{PROFILE.title}</span>
            </p>
          </div>
        </div>

        <p className="ah-duties">Design, development, automation, search, AI, video.</p>
        <div className="ah-hire">
          <RollLink href="#contact" label="Hire the team" truth={`It's just ${PROFILE.short}`} tone="lilac" />
        </div>
      </div>
    </section>
  );
}
