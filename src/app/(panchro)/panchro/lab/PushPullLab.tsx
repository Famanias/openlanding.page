"use client";

import { useRef, useState } from "react";
import { Picture } from "../assets";
import { useReducedMotion } from "../motion/useReducedMotion";
import { FILM_STOCKS, getExposureAsset, STOP_ORDER, type FilmStockId, type StopShift } from "./exposures";

type PushPullLabProps = {
  onSelectRecipe: (stock: FilmStockId, stop: StopShift) => void;
};

export function PushPullLab({ onSelectRecipe }: PushPullLabProps) {
  const reduced = useReducedMotion();
  const [stockId, setStockId] = useState<FilmStockId>("c41");
  const [stop, setStop] = useState<StopShift>(0);
  const [flashKey, setFlashKey] = useState(0);
  const [loupe, setLoupe] = useState<{ active: boolean; x: number; y: number; px: number; py: number }>({
    active: false,
    x: 0,
    y: 0,
    px: 50,
    py: 50,
  });
  const frameBoxRef = useRef<HTMLDivElement | null>(null);

  const stockIndex = FILM_STOCKS.findIndex((s) => s.id === stockId);
  const stock = FILM_STOCKS[stockIndex];
  const activeStop = stock.stops[stop];
  const assetKey = getExposureAsset(stockId, stop);
  const loupeUrl = `/templates/panchro/${assetKey}-1600.webp`;

  const handleStockChange = (next: FilmStockId) => {
    setStockId(next);
    setFlashKey((k) => k + 1);
  };

  const handleStopChange = (next: StopShift) => {
    setStop(next);
    setFlashKey((k) => k + 1);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse" || !frameBoxRef.current) return;
    const rect = frameBoxRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const py = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setLoupe({ active: true, x, y, px, py });
  };

  const onPointerLeave = () => {
    setLoupe((prev) => ({ ...prev, active: false }));
  };

  return (
    <section id="lab" className="pn-section pn-lab" aria-labelledby="lab-heading">
      <div className="pn-container">
        <div className="pn-section-head pn-reveal">
          <div>
            <p className="pn-kicker">01 · Exposure Bench</p>
            <h2 id="lab-heading" className="pn-section-title">
              Push it two stops. See the grain.
            </h2>
          </div>
          <div className="pn-lab-props" aria-hidden="true">
            <Picture
              asset="cutout-canister"
              widths={[320, 640]}
              sizes="88px"
              alt=""
              ratio={1}
              imgClassName="pn-prop-img"
            />
            <Picture
              asset="cutout-reel"
              widths={[320, 640]}
              sizes="88px"
              alt=""
              ratio={1}
              imgClassName="pn-prop-img"
            />
            <Picture
              asset="cutout-thermometer"
              widths={[320, 640]}
              sizes="84px"
              alt=""
              ratio={4 / 3}
              imgClassName="pn-prop-img"
            />
            <Picture
              asset="cutout-loupe"
              widths={[320, 640]}
              sizes="92px"
              alt=""
              ratio={1}
              imgClassName="pn-prop-img"
            />
          </div>
        </div>

        {/* Stock selector with sliding hairline underline */}
        <div className="pn-stock-tabs" role="tablist" aria-label="Film chemistry stock">
          {FILM_STOCKS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={stockId === s.id}
              className="pn-stock-tab"
              data-active={stockId === s.id ? "true" : "false"}
              onClick={() => handleStockChange(s.id)}
            >
              <span>{s.name}</span>
              <span className="pn-mono-xs">{s.process}</span>
            </button>
          ))}
          <span
            className="pn-stock-indicator"
            style={{ transform: `translateX(${stockIndex * 100}%)` }}
            aria-hidden="true"
          />
        </div>

        <div className="pn-lab-grid">
          {/* Left: Real matched exposure plate + interactive 8x magnifying loupe */}
          <div className="pn-lab-viewer">
            <div
              ref={frameBoxRef}
              className="pn-exposure-frame"
              onPointerMove={onPointerMove}
              onPointerLeave={onPointerLeave}
            >
              <Picture
                key={assetKey}
                asset={assetKey}
                widths={[800, 1600]}
                sizes="(max-width: 960px) 100vw, 60vw"
                alt={`${stock.sceneLabel} developed at ${activeStop.label} (ISO ${activeStop.ratedIso})`}
                ratio={1.5}
                imgClassName="pn-exposure-img"
              />
              {!reduced && <div key={flashKey} className="pn-expose-shutter" aria-hidden="true" />}

              {!reduced && loupe.active && (
                <div
                  className="pn-loupe-lens"
                  aria-hidden="true"
                  style={{
                    transform: `translate3d(${loupe.x - 84}px, ${loupe.y - 84}px, 0)`,
                    backgroundImage: `url("${loupeUrl}")`,
                    backgroundPosition: `${loupe.px}% ${loupe.py}%`,
                  }}
                >
                  <span className="pn-loupe-cross" />
                </div>
              )}

              <div className="pn-frame-edge-bar" aria-hidden="true">
                <span>PANCHRO · {stock.id.toUpperCase()}</span>
                <span>{stock.sceneLabel.toUpperCase()}</span>
                <span>ISO {activeStop.ratedIso}</span>
              </div>
            </div>

            {!reduced && (
              <p className="pn-loupe-hint">Move cursor over print to inspect grain with 8× loupe.</p>
            )}
          </div>

          {/* Right: Stop detent rail + minimal chemistry ledger */}
          <div className="pn-lab-controls">
            <div className="pn-stop-rail" role="group" aria-label="Push or pull development stops">
              {STOP_ORDER.map((val) => {
                const info = stock.stops[val];
                const isActive = stop === val;
                return (
                  <button
                    key={val}
                    type="button"
                    className="pn-stop-btn"
                    data-active={isActive ? "true" : "false"}
                    aria-pressed={isActive}
                    onClick={() => handleStopChange(val)}
                  >
                    <strong>{info.label}</strong>
                    <span>ISO {info.ratedIso}</span>
                  </button>
                );
              })}
            </div>

            <dl className="pn-recipe-ledger">
              <div>
                <dt>Dev Time</dt>
                <dd>{activeStop.devTime}</dd>
              </div>
              <div>
                <dt>Bath Temp</dt>
                <dd>{stock.temp}</dd>
              </div>
              <div>
                <dt>Grain</dt>
                <dd>{activeStop.grain}</dd>
              </div>
              <div>
                <dt>Contrast</dt>
                <dd>{activeStop.contrast}</dd>
              </div>
            </dl>

            <p className="pn-recipe-note">{activeStop.note}</p>

            <div className="pn-recipe-action">
              <div className="pn-recipe-price">
                <span>${stock.devFeeUsd + activeStop.surchargeUsd}</span>
                <small>per 35mm roll · {stock.turnaroundDays} days</small>
              </div>
              <button
                type="button"
                className="pn-btn pn-btn-ink"
                onClick={() => onSelectRecipe(stockId, stop)}
              >
                <span>Use this recipe</span>
                <span className="pn-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
