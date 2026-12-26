"use client";

import { useEffect, useState } from "react";
import { subscribeBathState, type BathBusSnapshot } from "../bath/bus";
import { BATH_BEATS } from "../bath/choreography";
import { LogoMark } from "../brand/Logo";

type HeaderProps = {
  slipCount: number;
  onOpenSlip: () => void;
  onJumpBeat: (beatIndex: 0 | 1 | 2 | 3) => void;
};

export function Header({ slipCount, onOpenSlip, onJumpBeat }: HeaderProps) {
  const [bath, setBath] = useState<BathBusSnapshot>({
    beatIndex: 0,
    beatId: "load",
    beatLabel: "LOAD",
    frameStamp: "00A",
    isLightHeader: false,
    inStage: true,
  });

  useEffect(() => subscribeBathState(setBath), []);

  const lightMode = bath.isLightHeader || !bath.inStage;

  return (
    <header
      className="pn-header"
      data-light={lightMode ? "true" : "false"}
      data-beat={bath.beatIndex}
      data-in-stage={bath.inStage ? "true" : "false"}
    >
      <div className="pn-header-inner">
        <a href="#top" className="pn-brand" aria-label="PANCHRO home">
          <LogoMark size={26} />
          <span className="pn-wordmark">PANCHRO</span>
        </a>

        <nav className="pn-nav" aria-label="Primary">
          <a href="#lab" className="pn-nav-link">
            Push/Pull
          </a>
          <a href="#sheet" className="pn-nav-link">
            Contact Sheet
          </a>
          <a href="#order" className="pn-nav-link">
            Mail a Roll
          </a>
        </nav>

        <div className="pn-header-actions">
          <span className="pn-status-pill" aria-live="polite">
            <span className="pn-status-dot" data-key={bath.beatId} aria-hidden="true" />
            <span className="pn-mono-xs">
              {bath.inStage ? `${bath.frameStamp} · ${bath.beatLabel}` : "LAB OPEN"}
            </span>
          </span>

          <button
            type="button"
            className="pn-slip-btn"
            onClick={onOpenSlip}
            aria-label={`Open mail-in slip (${slipCount} items)`}
          >
            <span>Slip</span>
            <span className="pn-slip-count" data-testid="slip-count">
              {String(slipCount).padStart(2, "0")}
            </span>
          </button>
        </div>
      </div>

      <div className="pn-beat-rail" aria-hidden={!bath.inStage}>
        <div className="pn-beat-rail-inner">
          {BATH_BEATS.map((beat) => (
            <button
              key={beat.id}
              type="button"
              className="pn-beat-tab"
              data-active={bath.beatIndex === beat.index ? "true" : "false"}
              onClick={() => onJumpBeat(beat.index)}
              tabIndex={bath.inStage ? 0 : -1}
            >
              <span className="pn-mono-xs">{beat.code}</span>
              <span>{beat.label}</span>
            </button>
          ))}
          <span
            className="pn-beat-underline"
            style={{ transform: `translateX(${bath.beatIndex * 100}%)` }}
            aria-hidden="true"
          />
        </div>
      </div>
    </header>
  );
}
