"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { glideTo } from "../motion/glide";
import { getElementScrollTop, getHostViewportHeight } from "../motion/hostScroll";
import { useReducedMotion } from "../motion/useReducedMotion";
import { useScrollFrame } from "../motion/useScrollFrame";

const BASE = "/templates/metal-tv";
const TOOLS = [
  { id: "find", name: "Find", line: "Search by game, tag or note.", alt: "The Metal TV library: clips from made-up games, the newest one as a large picture, with albums and favorites" },
  { id: "cut", name: "Cut", line: "Trim it, split it, turn yourself down.", alt: "The editor: a clip cut into three parts, with separate sound for game, voice chat and microphone" },
  { id: "hide", name: "Hide", line: "Blur what nobody should see.", alt: "The clip player with a blurred box over part of the picture" },
  { id: "send", name: "Send", line: "Shrunk to fit wherever it's going.", alt: "The Share panel: size limits for Discord, TikTok, X, Facebook and YouTube" },
] as const;

const never = () => () => {};

export function Tools() {
  // Without JavaScript all four screens are shown, so none of them may be inert.
  const live = useSyncExternalStore(never, () => true, () => false);
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const syncPin = () => el.toggleAttribute("data-pin", !reduced && getHostViewportHeight() >= 520);
    syncPin();
    window.addEventListener("resize", syncPin);
    return () => {
      window.removeEventListener("resize", syncPin);
      el.removeAttribute("data-pin");
    };
  }, [reduced]);

  useScrollFrame(section, (box, screen) => {
    if (!section.current?.hasAttribute("data-pin")) return;
    const progress = -box.top / Math.max(box.height - screen, 1);
    setActive(Math.min(Math.max(Math.floor(progress * TOOLS.length), 0), TOOLS.length - 1));
  });

  const go = (index: number) => {
    const el = section.current;
    if (!el?.hasAttribute("data-pin")) {
      setActive(index);
      return;
    }
    const top = getElementScrollTop(el);
    const travel = el.offsetHeight - getHostViewportHeight();
    glideTo(top + (travel * (index + 0.5)) / TOOLS.length, 0.7);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    const targetTab = (event.target as HTMLElement | null)?.closest("button") ?? null;
    const focused = tabs.current.indexOf(targetTab);
    const current = focused !== -1 ? focused : active;
    const next = event.key === "Home" ? 0 : event.key === "End" ? TOOLS.length - 1 : step ? (current + step + TOOLS.length) % TOOLS.length : null;
    if (next === null) return;
    event.preventDefault();
    go(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <section ref={section} id="tools" className="mt-tools" aria-label="What you can do with a clip">
      <div className="mt-tools-pin">
        <div className="mt-tabs" role="tablist" aria-label="Tools" onKeyDown={onKeyDown}>
          {TOOLS.map((tool, i) => (
            <button
              key={tool.id}
              ref={(element) => {
                tabs.current[i] = element;
              }}
              type="button"
              role="tab"
              id={`tab-${tool.id}`}
              aria-selected={i === active}
              aria-controls={`panel-${tool.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => go(i)}
            >
              {tool.name}
            </button>
          ))}
        </div>
        <div className="mt-screens">
          {TOOLS.map((tool, i) => (
            <div key={tool.id} role="tabpanel" id={`panel-${tool.id}`} aria-labelledby={`tab-${tool.id}`} className="mt-screen" data-side={Math.sign(i - active)} inert={live && i !== active}>
              <picture>
                <source media="(max-width: 700px)" srcSet={`${BASE}/${tool.id}-close.webp`} width={1040} height={846} />
                <img src={`${BASE}/${tool.id}.webp`} width={1728} height={960} alt={tool.alt} loading="lazy" decoding="async" draggable={false} />
              </picture>
              <p>{tool.line}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
