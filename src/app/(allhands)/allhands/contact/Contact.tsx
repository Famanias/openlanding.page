"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";
import { ARM_RATIO, Picture } from "../assets";
import { Shutter } from "../motion/Shutter";
import { useProgress } from "../motion/useProgress";
import { PROFILE } from "../profile";
import { RollLink } from "../RollLink";
import { timeIn } from "./clock";

/** Where each handshake comes from: a point on the edge of the screen (%), and the direction it reaches. */
const HANDS = [
  { x: 0, y: 26, r: 12, late: 0, reach: 1 },
  { x: 0, y: 80, r: -16, late: 0.05, reach: 1 },
  { x: 100, y: 26, r: 168, late: 0.1, reach: 1 },
  { x: 100, y: 80, r: 196, late: 0.02, reach: 1 },
  // From the ceiling: these wait until the top of the section is on screen.
  { x: 33, y: 0, r: 84, late: 0.62, reach: 0.72 },
  { x: 67, y: 0, r: 96, late: 0.68, reach: 0.72 },
];

const everyTenSeconds = (notify: () => void) => {
  const timer = window.setInterval(notify, 10_000);
  return () => window.clearInterval(timer);
};

export function Contact() {
  const section = useRef<HTMLElement>(null);
  const time = useSyncExternalStore(everyTenSeconds, () => timeIn(PROFILE.timeZone, new Date()), () => "");
  const draw = useCallback((p: number, reduced: boolean) => section.current?.style.setProperty("--p", reduced ? "1" : p.toFixed(3)), []);
  useProgress(section, { from: 0.75, to: 0 }, draw);

  return (
    <footer ref={section} className="ah-contact" id="contact">
      <Shutter />
      <div className="ah-hands" aria-hidden="true">
        {HANDS.map((hand, i) => (
          <div key={i} className="ah-hand" style={{ left: `${hand.x}%`, top: `${hand.y}%`, rotate: `${hand.r}deg`, ["--n" as string]: i, ["--late" as string]: hand.late, ["--reach" as string]: hand.reach }}>
            <div>
              <Picture asset="arm-shake" widths={[800, 1500]} sizes="(max-width: 899px) 70vw, 40vw" alt="" ratio={ARM_RATIO} className={hand.r > 90 && hand.r < 270 ? "ah-upright" : undefined} />
            </div>
          </div>
        ))}
      </div>
      <div className="ah-ask">
        <h2>
          <span>Hire one.</span> <span>Get six.</span>
        </h2>
        <RollLink href={`mailto:${PROFILE.email}`} label={PROFILE.email} truth={`${PROFILE.short} will reply`} tone="lilac" />
      </div>
      <p className="ah-foot">
        <a href={PROFILE.code.url} target="_blank" rel="noreferrer">
          {PROFILE.code.label}
        </a>
        <span>{PROFILE.place}. {time && `It's ${time} here.`}</span>
        <span>{PROFILE.short} is fictional. The photos are AI.</span>
      </p>
    </footer>
  );
}
