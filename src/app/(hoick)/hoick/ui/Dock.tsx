"use client";

import { useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { CLADDING_STYLES, CLADDINGS, type CladdingStyle } from "../house/cladding";
import { clock } from "../house/light";
import { COVERS, points, ROOFS, roofState, STYLES, type RoofStyle } from "../house/roof";
import { COVERING_STYLES, COVERINGS, type CoveringStyle } from "../house/roofing";

export type Choices = { roof: RoofStyle; height: number; covering: CoveringStyle; cladding: CladdingStyle };

/** The icons are the real cross-sections of the roofs, drawn from the same numbers as the house. */
function RoofIcon({ style }: { style: RoofStyle }) {
  const p = points(roofState(style), COVERS[0]);
  const line = p.map((q) => `${(24 - q.z * 4.4).toFixed(1)} ${(24 - q.y * 4.2).toFixed(1)}`).join("L");
  return (
    <svg viewBox="0 0 48 32" aria-hidden="true">
      <path className="hk-icon-wall" d="M8 24.500V31h32v-6.500" />
      <path d={`M${line}${style === "hip" ? "Z" : ""}`} />
      {style === "hip" && <path d="M24 12.700 16 24M24 12.700 32 24" />}
    </svg>
  );
}

const TABS = ["Roof", "Cover", "Walls", "Time"] as const;
type Tab = (typeof TABS)[number];

function Group({ name, tab, children }: { name: Tab; tab: Tab; children: ReactNode }) {
  return (
    <fieldset className="hk-group" data-group={name} data-open={tab === name}>
      <legend>{name}</legend>
      <div className="hk-options">{children}</div>
    </fieldset>
  );
}

export function Dock({ choices, onChoose, hour, onHour, onTurn, price, live = true }: { choices: Choices; onChoose: (c: Partial<Choices>) => void; hour: number; onHour: (h: number) => void; onTurn: (degrees: number) => void; price: RefObject<HTMLOutputElement | null>; live?: boolean }) {
  const [tab, setTab] = useState<Tab>("Roof");
  const day = (hour - 5) / 17;
  return (
    <div className="hk-dock-bar" role="group" aria-label="Change the house">
      <div className="hk-tabs">
        {TABS.map((t) => (
          <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <Group name="Roof" tab={tab}>
        {STYLES.map((s) => (
          <label key={s} className="hk-shape" title={ROOFS[s].name}>
            <input type="radio" name="hk-roof" value={s} checked={choices.roof === s} onChange={() => onChoose({ roof: s, height: ROOFS[s].height })} />
            <RoofIcon style={s} />
            <span>{ROOFS[s].name}</span>
          </label>
        ))}
      </Group>
      <Group name="Cover" tab={tab}>
        {COVERING_STYLES.map((s) => (
          <label key={s} className="hk-swatch" title={COVERINGS[s].name} style={{ "--swatch": COVERINGS[s].swatch } as CSSProperties} data-kind={s}>
            <input type="radio" name="hk-cover" value={s} checked={choices.covering === s} onChange={() => onChoose({ covering: s })} />
            <i />
            <span>{COVERINGS[s].name}</span>
          </label>
        ))}
      </Group>
      <Group name="Walls" tab={tab}>
        {CLADDING_STYLES.map((s) => (
          <label key={s} className="hk-swatch" title={CLADDINGS[s].name} style={{ "--swatch": CLADDINGS[s].swatch } as CSSProperties} data-kind={s}>
            <input type="radio" name="hk-walls" value={s} checked={choices.cladding === s} onChange={() => onChoose({ cladding: s })} />
            <i />
            <span>{CLADDINGS[s].name}</span>
          </label>
        ))}
      </Group>
      <Group name="Time" tab={tab}>
        <label className="hk-time" style={{ "--day": day } as CSSProperties}>
          <input type="range" min={5} max={22} step={0.25} value={Math.min(22, Math.max(5, hour))} aria-label="Time of day" aria-valuetext={clock(hour)} onChange={(e) => onHour(Number(e.target.value))} />
          <span>{clock(hour)}</span>
        </label>
      </Group>
      {live && (
        <div className="hk-turn">
          <button type="button" aria-label="Turn the house left" onClick={() => onTurn(-24)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12a8 5 0 0 0 16 0M4 12l-2.500 3.500M4 12l4 2" />
            </svg>
          </button>
          <button type="button" aria-label="Turn the house right" onClick={() => onTurn(24)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 12a8 5 0 0 1-16 0M20 12l2.500 3.500M20 12l-4 2" />
            </svg>
          </button>
        </div>
      )}
      <p className="hk-price">
        <span>Demo price</span>
        <output ref={price} aria-live="polite" />
      </p>
    </div>
  );
}
