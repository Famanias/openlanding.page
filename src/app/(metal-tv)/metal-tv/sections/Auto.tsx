"use client";

import { useEffect, useRef } from "react";
import { announceSave } from "../key/save";
import { getHostScrollerElement, getHostViewportHeight } from "../motion/hostScroll";
import { useReducedMotion } from "../motion/useReducedMotion";
import { useScrollFrame } from "../motion/useScrollFrame";
import { smooth } from "../stage/timeline";

const SHOTS = [
  {
    src: "/templates/metal-tv/auto-rivals-1.webp",
    position: "32% 50%",
    game: "Marvel Rivals",
    label: "KO to Unstoppable",
    alt: "Marvel Rivals gameplay: Iron Man firing at an enemy",
  },
  {
    src: "/templates/metal-tv/auto-valorant.webp",
    position: "52% 50%",
    game: "Valorant",
    label: "Kill to Ace",
    alt: "Valorant gameplay: a rifle fired at an enemy in a doorway",
  },
  {
    src: "/templates/metal-tv/auto-league.webp",
    position: "45% 50%",
    game: "League of Legends",
    label: "Pentakills and steals",
    alt: "League of Legends gameplay: a team fight near the river",
  },
  {
    src: "/templates/metal-tv/auto-rivals-2.webp",
    position: "34% 50%",
    game: "Marvel Rivals",
    label: "Even a single KO",
    alt: "Marvel Rivals gameplay: a knockout by Adam Warlock",
  },
] as const;

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

export function Auto() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reel = useRef<HTMLDivElement>(null);
  const slots = useRef<(HTMLLIElement | null)[]>([]);
  const shots = useRef<(HTMLDivElement | null)[]>([]);
  const landedCount = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = section.current;
    const reelEl = reel.current;
    if (!root) return;
    const shotNodes = shots.current;
    const clearShots = () => {
      shotNodes.forEach((shot) => {
        if (!shot) return;
        shot.removeAttribute("style");
        shot.removeAttribute("data-fly");
      });
    };
    const syncPin = () => {
      clearShots();
      const canPin = !reduced && getHostViewportHeight() >= 520;
      root.toggleAttribute("data-pin", canPin);
      if (canPin && reelEl && reelEl.scrollHeight > reelEl.clientHeight + 1) {
        root.removeAttribute("data-pin");
      }
    };
    syncPin();
    window.addEventListener("resize", syncPin);
    return () => {
      window.removeEventListener("resize", syncPin);
      root.removeAttribute("data-pin");
      clearShots();
    };
  }, [reduced]);

  useScrollFrame(section, (_box, screen) => {
    const root = section.current;
    const trackEl = track.current;
    const reelEl = reel.current;
    if (!root || !trackEl || !reelEl) return;
    const pinned = root.hasAttribute("data-pin");
    const reelBox = reelEl.getBoundingClientRect();
    const hostEl = getHostScrollerElement();
    const hostTop = hostEl ? hostEl.getBoundingClientRect().top : 0;
    const progress = -(trackEl.getBoundingClientRect().top - hostTop) / (screen * 0.78);
    let landed = 0;

    slots.current.forEach((slot, i) => {
      const shot = shots.current[i];
      if (!slot || !shot) return;
      const local = progress - 0.3 - i;
      const reveal = smooth(clamp(local / 0.26));
      const settle = smooth(clamp((local - 0.48) / 0.34));
      if (settle >= 0.98) landed = i + 1;
      if (!pinned || settle >= 1) {
        shot.removeAttribute("style");
        shot.removeAttribute("data-fly");
        return;
      }
      shot.setAttribute("data-fly", "");
      const slotBox = slot.getBoundingClientRect();
      const mixPx = (from: number, to: number) => `${(from * (1 - settle) + to * settle).toFixed(1)}px`;
      const style = shot.style;
      style.inset = "auto";
      style.left = mixPx(reelBox.left - slotBox.left, 0);
      style.top = mixPx(reelBox.top - slotBox.top, 0);
      style.width = mixPx(reelBox.width, slotBox.width);
      style.height = mixPx(reelBox.height, slotBox.height);
      style.borderRadius = mixPx(0, Math.min(18, slotBox.width * 0.04));
      style.clipPath = reveal >= 1 ? "none" : `inset(0 ${(100 - reveal * 100).toFixed(2)}% 0 0)`;
      style.visibility = reveal > 0 ? "visible" : "hidden";
      style.setProperty("--big", (1 - settle).toFixed(3));
    });

    if (pinned && landed > landedCount.current && progress < 5.5) {
      announceSave("auto");
    }
    landedCount.current = landed;
  });

  return (
    <section ref={section} id="auto" className="mt-auto" aria-label="Clips that save themselves">
      <div ref={track} className="mt-reel-track">
        <div ref={reel} className="mt-reel">
          <div className="mt-reel-text">
            <h2>Or press nothing.</h2>
            <p>Turn on Auto Clips and your best kills save themselves. A fight becomes one clip, named after its biggest moment.</p>
            <p className="mt-reel-games">Works in Valorant, Marvel Rivals, League of Legends, Counter-Strike 2 and Dota 2. You pick what counts in each.</p>
          </div>
          <ul className="mt-slots">
            {SHOTS.map((shot, i) => (
              <li
                key={shot.src}
                ref={(element) => {
                  slots.current[i] = element;
                }}
              >
                <div
                  ref={(element) => {
                    shots.current[i] = element;
                  }}
                  className="mt-shot"
                >
                  <img
                    src={shot.src}
                    width={1440}
                    height={810}
                    alt={shot.alt}
                    style={{ objectPosition: shot.position }}
                    decoding="async"
                    draggable={false}
                  />
                  <p>
                    <b>{shot.game}</b>
                    <span>{shot.label}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
