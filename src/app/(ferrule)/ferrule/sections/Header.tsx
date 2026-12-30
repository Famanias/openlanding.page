"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Logo } from "../brand/Logo";
import { INSTRUMENTS, type InkSpec } from "../instruments/catalog";
import { subscribeStageHud, type StageHudSnapshot } from "../instruments/bus";
import { chapterAnchorProgress } from "../instruments/choreography";
import {
  addHostScrollListener,
  getElementScrollTop,
  getHostScrollY,
  getHostViewportHeight,
  scrollToHostY,
} from "../motion/hostScroll";

interface HeaderProps {
  activeInk: InkSpec;
  trayCount: number;
  trayPulseTick: number;
  onOpenTray: () => void;
  onSelectChapter: (index: number) => void;
}

const BEAT_LABELS = {
  sealed: "SEALED",
  uncap: "UNCAP",
  inked: "INKING",
  settled: "POISED",
} as const;

export function Header({
  activeInk,
  trayCount,
  trayPulseTick,
  onOpenTray,
  onSelectChapter,
}: HeaderProps) {
  const [hud, setHud] = useState<StageHudSnapshot>({
    chapterIndex: 0,
    beat: "sealed",
    inStage: true,
  });
  const [scrolled, setScrolled] = useState(false);

  const tabBarRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const underlineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => subscribeStageHud(setHud), []);

  useEffect(() => {
    const onScroll = () => setScrolled(getHostScrollY() > 36);
    onScroll();
    return addHostScrollListener(onScroll, { passive: true });
  }, []);

  useLayoutEffect(() => {
    const place = () => {
      const btn = tabRefs.current[hud.chapterIndex];
      const bar = tabBarRef.current;
      const line = underlineRef.current;
      if (!btn || !bar || !line) return;
      const bRect = btn.getBoundingClientRect();
      const pRect = bar.getBoundingClientRect();
      line.style.width = `${bRect.width}px`;
      line.style.transform = `translateX(${bRect.left - pRect.left}px)`;
    };
    place();
    const onResize = () => place();
    window.addEventListener("resize", onResize);
    void document.fonts?.ready?.then(place);
    return () => window.removeEventListener("resize", onResize);
  }, [hud.chapterIndex]);

  const jumpChapter = (index: number) => {
    onSelectChapter(index);
    const track = document.querySelector<HTMLElement>("[data-fr-track]");
    if (!track) return;
    const isPinned = getComputedStyle(track.querySelector(".fr-stage") ?? track).position === "sticky";
    if (!isPinned) {
      const plate = document.querySelector<HTMLElement>(`[data-fr-chapter="${index}"]`);
      plate?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const top = getElementScrollTop(track);
    const span = Math.max(0, track.offsetHeight - getHostViewportHeight());
    const targetY = top + span * chapterAnchorProgress(index);
    scrollToHostY(targetY, "smooth");
  };

  return (
    <header
      className={`fr-header${scrolled ? " is-scrolled" : ""}${hud.inStage ? "" : " is-compact"}`}
      data-chapter={hud.chapterIndex}
      data-beat={hud.beat}
    >
      <div className="fr-header-bar">
        <a href="#instruments" className="fr-logo-link" aria-label="FERRULE Home">
          <Logo inkHex={activeInk.hex} />
        </a>

        <nav className="fr-nav" aria-label="Primary">
          <a href="#instruments" className={hud.inStage ? "is-active" : undefined}>
            Instruments
          </a>
          <a href="#inks">Inks</a>
          <a href="#atelier">Atelier</a>
        </nav>

        <div className="fr-header-actions">
          <a href="#inks" className="fr-ink-chip" aria-label={`Active ink: ${activeInk.name}`}>
            <span
              className="fr-ink-dot"
              style={{ backgroundColor: activeInk.hex }}
              key={activeInk.id}
            />
            <span className="fr-ink-chip-name">{activeInk.name}</span>
          </a>

          <button
            type="button"
            className="fr-tray-btn"
            onClick={onOpenTray}
            aria-label={`Open order tray, ${trayCount} items`}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M4 8.5h16l-1.3 11.5H5.3L4 8.5Z" strokeLinejoin="round" />
              <path d="M8.5 9V6.5a3.5 3.5 0 0 1 7 0V9" strokeLinecap="round" />
            </svg>
            <span className="fr-tray-label">Tray</span>
            <span
              className="fr-tray-count"
              key={trayPulseTick}
              data-nonzero={trayCount > 0 ? "true" : "false"}
            >
              {String(trayCount).padStart(2, "0")}
            </span>
          </button>
        </div>
      </div>

      <div className="fr-tab-rail" ref={tabBarRef} role="tablist" aria-label="Fountain pen collection">
        {INSTRUMENTS.map((item, i) => (
          <div className="fr-tab-group" key={item.id}>
            {i > 0 && <span className="fr-tab-sep" aria-hidden="true" />}
            <button
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={hud.chapterIndex === i}
              className={`fr-tab-btn${hud.chapterIndex === i ? " is-active" : ""}`}
              onClick={() => jumpChapter(i)}
            >
              <span className="fr-tab-num">{item.index}</span>
              <span>{item.tab}</span>
            </button>
          </div>
        ))}
        <span className="fr-beat-pill" aria-live="polite">
          <span className="fr-beat-dot" style={{ backgroundColor: activeInk.hex }} />
          {BEAT_LABELS[hud.beat]}
        </span>
        <span
          ref={underlineRef}
          className="fr-tab-underline"
          style={{ backgroundColor: activeInk.hex }}
          aria-hidden="true"
        />
      </div>
    </header>
  );
}
