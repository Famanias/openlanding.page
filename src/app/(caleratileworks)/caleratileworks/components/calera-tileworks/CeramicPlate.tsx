'use client';

import React from 'react';
import type { PlateId } from '../../data/caleraData';

interface CeramicPlateProps {
  plateId: PlateId;
  ariaLabel: string;
  imagePrompt?: string;
}

function r2(value: number): number {
  return Math.round(value * 100) / 100;
}

function seededOffset(seed: number, amplitude: number): number {
  let h = (Math.imul(seed | 0, 374761393) + 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) | 0;
  h = h ^ (h >>> 16);
  const unit = ((h >>> 0) % 10000) / 5000 - 1;
  return r2(unit * amplitude);
}

function RenderHeroAromasStudio(label: string) {
  const celadonStack = [0, 1, 2, 3].map((i) => {
    const x = r2(128 + i * 2);
    const y = r2(342 - i * 22);
    return (
      <g key={`hc-${i}`}>
        <rect
          x={r2(x + 2)}
          y={r2(y + 14)}
          width={216}
          height={12}
          rx={1.5}
          style={{ fill: 'var(--color-bisque-edge)', stroke: 'var(--color-border-control)', strokeWidth: 0.6 }}
        />
        <rect
          x={x}
          y={y}
          width={216}
          height={15}
          rx={2}
          style={{
            fill: i % 2 === 0 ? 'url(#hero-celadon-a)' : 'url(#hero-celadon-b)',
            stroke: 'var(--color-glaze-celadon-deep)',
            strokeWidth: 0.7,
          }}
        />
        <line
          x1={r2(x + 12)}
          y1={r2(y + 4)}
          x2={r2(x + 188)}
          y2={r2(y + 4)}
          style={{ stroke: 'var(--color-paper)', strokeWidth: 1.2, opacity: 0.3 }}
        />
      </g>
    );
  });

  const terracottaBricks = [0, 1, 2].map((row) =>
    [0, 1].map((col) => {
      const x = r2(416 + col * 116 + (row % 2 === 1 ? -18 : 0));
      const y = r2(344 - row * 28);
      return (
        <g key={`hb-${row}-${col}`}>
          <rect
            x={r2(x + 2)}
            y={r2(y + 18)}
            width={108}
            height={10}
            rx={1.5}
            style={{ fill: 'var(--color-bisque-edge)' }}
          />
          <rect
            x={x}
            y={y}
            width={108}
            height={21}
            rx={1.5}
            style={{
              fill: (row + col) % 2 === 0 ? 'var(--color-glaze-terracotta)' : 'var(--color-glaze-terracotta-light)',
              stroke: 'var(--color-glaze-terracotta-deep)',
              strokeWidth: 0.75,
            }}
          />
          <line
            x1={r2(x + 8)}
            y1={r2(y + 6)}
            x2={r2(x + 92)}
            y2={r2(y + 6)}
            style={{ stroke: 'var(--color-paper)', strokeWidth: 1, opacity: 0.24 }}
          />
        </g>
      );
    })
  );

  const ogeeDrop = (cx: number, cy: number, w: number, h: number) =>
    `M ${r2(cx)} ${r2(cy - h / 2)}
     C ${r2(cx + w * 0.25)} ${r2(cy - h * 0.18)}, ${r2(cx + w / 2)} ${r2(cy - h * 0.18)}, ${r2(cx + w / 2)} ${r2(cy)}
     C ${r2(cx + w / 2)} ${r2(cy + h * 0.26)}, ${r2(cx + w * 0.22)} ${r2(cy + h * 0.42)}, ${r2(cx)} ${r2(cy + h / 2)}
     C ${r2(cx - w * 0.22)} ${r2(cy + h * 0.42)}, ${r2(cx - w / 2)} ${r2(cy + h * 0.26)}, ${r2(cx - w / 2)} ${r2(cy)}
     C ${r2(cx - w / 2)} ${r2(cy - h * 0.18)}, ${r2(cx - w * 0.25)} ${r2(cy - h * 0.18)}, ${r2(cx)} ${r2(cy - h / 2)} Z`;

  return (
    <svg
      viewBox="0 0 960 540"
      className="ceramic-plate"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="hero-wall-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--color-paper)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-paper-2)' }} />
        </linearGradient>
        <linearGradient id="hero-window-sky" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-mist-light)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-paper)' }} />
        </linearGradient>
        <linearGradient id="hero-celadon-a" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-celadon-light)' }} />
          <stop offset="55%" style={{ stopColor: 'var(--color-glaze-celadon)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-glaze-celadon-deep)' }} />
        </linearGradient>
        <linearGradient id="hero-celadon-b" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-celadon)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-accent-hover)' }} />
        </linearGradient>
        <linearGradient id="hero-cobalt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-cobalt-light)' }} />
          <stop offset="60%" style={{ stopColor: 'var(--color-glaze-cobalt)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-glaze-cobalt-deep)' }} />
        </linearGradient>
        <linearGradient id="hero-bench" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-alabaster)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-paper-3)' }} />
        </linearGradient>
      </defs>

      {/* Sunlit plaster studio wall */}
      <rect width="960" height="540" style={{ fill: 'url(#hero-wall-grad)' }} />

      {/* Steel-framed Aromas factory window */}
      <rect
        x="72"
        y="66"
        width="516"
        height="220"
        style={{ fill: 'url(#hero-window-sky)', stroke: 'var(--color-dark-2)', strokeWidth: 5 }}
      />
      <line x1="244" y1="66" x2="244" y2="286" style={{ stroke: 'var(--color-dark-2)', strokeWidth: 3.5 }} />
      <line x1="416" y1="66" x2="416" y2="286" style={{ stroke: 'var(--color-dark-2)', strokeWidth: 3.5 }} />
      <line x1="72" y1="176" x2="588" y2="176" style={{ stroke: 'var(--color-dark-2)', strokeWidth: 3.5 }} />

      {/* Diagonal California morning sunlight wash */}
      <polygon
        points="72,66 588,66 908,420 260,420"
        style={{ fill: 'var(--color-paper)', opacity: 0.24 }}
      />

      {/* Wall glaze sample rack on right */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => {
          const palette = [
            'var(--color-glaze-celadon)',
            'var(--color-glaze-terracotta)',
            'var(--color-glaze-alabaster)',
            'var(--color-glaze-cobalt)',
            'var(--color-glaze-bisque)',
            'var(--color-glaze-carbon)',
          ];
          return (
            <rect
              key={`hrack-${row}-${col}`}
              x={r2(666 + col * 72)}
              y={r2(76 + row * 64)}
              width={56}
              height={46}
              rx={2}
              style={{
                fill: palette[(row * 3 + col) % palette.length],
                stroke: 'var(--color-border-control)',
                strokeOpacity: 0.35,
                strokeWidth: 0.8,
              }}
            />
          );
        })
      )}

      {/* Weathered limestone studio worktable */}
      <polygon
        points="0,336 960,336 960,418 0,418"
        style={{ fill: 'url(#hero-bench)', stroke: 'var(--color-rule-light)', strokeWidth: 1 }}
      />
      <rect x="0" y="418" width="960" height="122" style={{ fill: 'var(--color-paper-3)' }} />
      <line x1="0" y1="418" x2="960" y2="418" style={{ stroke: 'var(--color-border-control)', strokeOpacity: 0.4, strokeWidth: 1 }} />

      {/* Raw bisque granite clay slabs leaning left */}
      <rect x="44" y="294" width="64" height="90" rx={2} style={{ fill: 'var(--color-glaze-bisque-deep)', stroke: 'var(--color-border-control)', strokeWidth: 0.8 }} />
      <rect x="58" y="280" width="64" height="90" rx={2} style={{ fill: 'var(--color-glaze-bisque-light)', stroke: 'var(--color-border-control)', strokeWidth: 0.8 }} />

      {/* Soft table shadows */}
      <ellipse cx="238" cy="378" rx="126" ry="12" style={{ fill: 'var(--color-ink)', opacity: 0.08 }} />
      <ellipse cx="520" cy="378" rx="134" ry="12" style={{ fill: 'var(--color-ink)', opacity: 0.08 }} />
      <ellipse cx="776" cy="382" rx="112" ry="11" style={{ fill: 'var(--color-ink)', opacity: 0.08 }} />

      {/* Monterey Celadon 3x6 stack */}
      {celadonStack}

      {/* Flat celadon swatch tile in foreground */}
      <rect x="190" y="378" width="164" height="72" rx={3} style={{ fill: 'var(--color-bisque-edge)' }} />
      <rect x="188" y="370" width="164" height="72" rx={2.5} style={{ fill: 'url(#hero-celadon-a)', stroke: 'var(--color-glaze-celadon-deep)', strokeWidth: 0.8 }} />
      <line x1="200" y1="382" x2="336" y2="382" style={{ stroke: 'var(--color-paper)', strokeWidth: 1.5, opacity: 0.34 }} />

      {/* Aromas Terracotta thin brick stack */}
      {terracottaBricks}

      {/* Interlocking Salinas Cobalt Ogee Drop pair */}
      <g>
        <path d={ogeeDrop(738, 336, 92, 122)} style={{ fill: 'var(--color-bisque-edge)' }} />
        <path d={ogeeDrop(735, 330, 90, 120)} style={{ fill: 'url(#hero-cobalt)', stroke: 'var(--color-glaze-cobalt-deep)', strokeWidth: 0.9 }} />
        <path d={ogeeDrop(818, 356, 92, 122)} style={{ fill: 'var(--color-bisque-edge)' }} />
        <path d={ogeeDrop(815, 350, 90, 120)} style={{ fill: 'var(--color-glaze-cobalt-light)', stroke: 'var(--color-glaze-cobalt-deep)', strokeWidth: 0.9 }} />
      </g>

      {/* Quiet kiln timber tray edge accent */}
      <rect x="0" y="514" width="960" height="26" style={{ fill: 'var(--color-kiln-timber)', opacity: 0.25 }} />
    </svg>
  );
}

function RenderWarmAlabasterField(label: string) {
  const cols = 4;
  const rows = 5;
  const tileW = 166;
  const tileH = 68;
  const gap = 8;
  const tiles: React.ReactNode[] = [];

  for (let r = 0; r < rows; r++) {
    const stagger = r % 2 === 1 ? -tileW * 0.48 : 0;
    for (let c = 0; c <= cols; c++) {
      const idx = r * 9 + c;
      const x = r2(c * (tileW + gap) + stagger - 12);
      const y = r2(r * (tileH + gap) + 12 + seededOffset(idx + 5, 1.1));
      const fillVar =
        idx % 3 === 0
          ? 'var(--color-glaze-alabaster-light)'
          : idx % 3 === 1
            ? 'var(--color-glaze-alabaster)'
            : 'var(--color-glaze-alabaster-deep)';
      tiles.push(
        <g key={`wa-${r}-${c}`}>
          <rect
            x={r2(x + 1.5)}
            y={r2(y + 3)}
            width={tileW}
            height={tileH}
            rx={2}
            style={{ fill: 'var(--color-bisque-edge)' }}
          />
          <rect
            x={x}
            y={y}
            width={tileW}
            height={tileH}
            rx={2}
            style={{
              fill: fillVar,
              stroke: 'var(--color-border-control)',
              strokeOpacity: 0.35,
              strokeWidth: 0.75,
            }}
          />
          <line
            x1={r2(x + 10)}
            y1={r2(y + 8)}
            x2={r2(x + tileW - 14)}
            y2={r2(y + 8)}
            style={{ stroke: 'var(--color-paper)', strokeWidth: 1.3, opacity: 0.55 }}
          />
        </g>
      );
    }
  }

  return (
    <svg
      viewBox="0 0 640 400"
      className="ceramic-plate"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="640" height="400" style={{ fill: 'var(--color-grout-sand)' }} />
      {tiles}
    </svg>
  );
}

function RenderMontereyCeladonKiln() {
  const cols = 4;
  const rows = 5;
  const tileW = 148;
  const tileH = 74;
  const gap = 8;
  const tiles: React.ReactNode[] = [];

  for (let r = 0; r < rows; r++) {
    const stagger = r % 2 === 1 ? -tileW * 0.48 : 0;
    for (let c = 0; c <= cols; c++) {
      const idx = r * 10 + c;
      const x = r2(c * (tileW + gap) + stagger + 16);
      const y = r2(r * (tileH + gap) + 12 + seededOffset(idx + 3, 1.4));
      const tone = idx % 3 === 0 ? 'url(#celadon-deep)' : idx % 3 === 1 ? 'url(#celadon-mid)' : 'url(#celadon-light)';
      const isRawBisque = r === 3 && c >= 3;
      tiles.push(
        <g key={`mc-${r}-${c}`}>
          <rect
            x={r2(x + 1.5)}
            y={r2(y + 4)}
            width={tileW}
            height={tileH}
            rx={3}
            style={{ fill: 'var(--color-bisque-edge)' }}
          />
          <rect
            x={x}
            y={y}
            width={tileW}
            height={tileH}
            rx={2.5}
            style={{
              fill: isRawBisque ? 'url(#bisque-raw)' : tone,
              stroke: isRawBisque ? 'var(--color-border-control)' : 'var(--color-glaze-celadon-deep)',
              strokeWidth: 0.75,
            }}
          />
          {!isRawBisque && (
            <>
              <rect
                x={r2(x + 4)}
                y={r2(y + 4)}
                width={r2(tileW - 8)}
                height={r2(tileH - 12)}
                rx={1.5}
                style={{ fill: 'var(--color-paper)', opacity: idx % 2 === 0 ? 0.08 : 0.14 }}
              />
              <line
                x1={r2(x + 10)}
                y1={r2(y + 8)}
                x2={r2(x + tileW - 14)}
                y2={r2(y + 8)}
                style={{ stroke: 'var(--color-paper)', strokeWidth: 1.4, opacity: 0.28 }}
              />
            </>
          )}
        </g>
      );
    }
  }

  return (
    <svg
      viewBox="0 0 640 420"
      className="ceramic-plate"
      role="img"
      aria-label="Monterey Celadon 3 by 6 field tile plate showing running-bond glossy celadon ceramic courses beside raw bisque clay edge"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="celadon-mid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-celadon-light)' }} />
          <stop offset="55%" style={{ stopColor: 'var(--color-glaze-celadon)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-glaze-celadon-deep)' }} />
        </linearGradient>
        <linearGradient id="celadon-deep" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-celadon)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-accent-hover)' }} />
        </linearGradient>
        <linearGradient id="celadon-light" x1="0" y1="0" x2="1" y2="0.7">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-celadon-light)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-glaze-celadon)' }} />
        </linearGradient>
        <linearGradient id="bisque-raw" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-bisque-light)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-bisque-edge)' }} />
        </linearGradient>
      </defs>
      <rect width="640" height="420" style={{ fill: 'var(--color-grout-alabaster)' }} />
      {tiles}
    </svg>
  );
}

function RenderOgeeCobalt() {
  const ogeePath = (cx: number, cy: number, w: number, h: number) =>
    `M ${r2(cx)} ${r2(cy - h / 2)}
     C ${r2(cx + w * 0.25)} ${r2(cy - h * 0.18)}, ${r2(cx + w / 2)} ${r2(cy - h * 0.18)}, ${r2(cx + w / 2)} ${r2(cy)}
     C ${r2(cx + w / 2)} ${r2(cy + h * 0.26)}, ${r2(cx + w * 0.22)} ${r2(cy + h * 0.42)}, ${r2(cx)} ${r2(cy + h / 2)}
     C ${r2(cx - w * 0.22)} ${r2(cy + h * 0.42)}, ${r2(cx - w / 2)} ${r2(cy + h * 0.26)}, ${r2(cx - w / 2)} ${r2(cy)}
     C ${r2(cx - w / 2)} ${r2(cy - h * 0.18)}, ${r2(cx - w * 0.25)} ${r2(cy - h * 0.18)}, ${r2(cx)} ${r2(cy - h / 2)} Z`;

  const items: React.ReactNode[] = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 4; c++) {
      const cx = 64 + c * 92 + (r % 2 === 1 ? 46 : 0);
      const cy = 62 + r * 92;
      const idx = r * 7 + c;
      const fillId = idx % 3 === 0 ? 'url(#cobalt-deep)' : idx % 3 === 1 ? 'url(#cobalt-mid)' : 'url(#cobalt-light)';
      items.push(
        <g key={`og-${r}-${c}`}>
          <path
            d={ogeePath(cx + 1.5, cy + 3, 82, 108)}
            style={{ fill: 'var(--color-bisque-edge)' }}
          />
          <path
            d={ogeePath(cx, cy, 80, 106)}
            style={{
              fill: fillId,
              stroke: 'var(--color-glaze-cobalt-deep)',
              strokeWidth: 0.9,
            }}
          />
          <path
            d={ogeePath(cx, cy - 2, 62, 82)}
            style={{ fill: 'var(--color-paper)', opacity: idx % 4 === 0 ? 0.14 : 0.08 }}
          />
        </g>
      );
    }
  }

  return (
    <svg
      viewBox="0 0 360 500"
      className="ceramic-plate"
      role="img"
      aria-label="Salinas Cobalt Ogee Drop tile plate showing interlocking teardrop ceramic geometry with high kiln variation"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="cobalt-mid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-cobalt-light)' }} />
          <stop offset="60%" style={{ stopColor: 'var(--color-glaze-cobalt)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-glaze-cobalt-deep)' }} />
        </linearGradient>
        <linearGradient id="cobalt-deep" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-cobalt)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-glaze-cobalt-deep)' }} />
        </linearGradient>
        <linearGradient id="cobalt-light" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-cobalt-light)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-glaze-cobalt)' }} />
        </linearGradient>
      </defs>
      <rect width="360" height="500" style={{ fill: 'var(--color-grout-sand)' }} />
      {items}
    </svg>
  );
}

function RenderHexCrackle() {
  const hexPoints = (cx: number, cy: number, r: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      return `${r2(cx + r * Math.cos(a))},${r2(cy + r * Math.sin(a))}`;
    }).join(' ');

  const r = 46;
  const dx = 85.67;
  const dy = r2(1.5 * r + 5);
  const cells: React.ReactNode[] = [];

  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const cx = r2(col * dx + (row % 2 === 1 ? dx / 2 : 0) + 12);
      const cy = r2(row * dy + 16);
      const seed = row * 11 + col;
      const jitter = seededOffset(seed, 5);
      cells.push(
        <g key={`hx-${row}-${col}`}>
          <polygon
            points={hexPoints(r2(cx + 1), r2(cy + 2.5), r)}
            style={{ fill: 'var(--color-bisque-edge)' }}
          />
          <polygon
            points={hexPoints(cx, cy, r - 1)}
            style={{
              fill: seed % 2 === 0 ? 'var(--color-glaze-bisque)' : 'var(--color-glaze-bisque-light)',
              stroke: 'var(--color-glaze-bisque-deep)',
              strokeWidth: 1,
            }}
          />
          <path
            d={`M ${r2(cx - 24)} ${r2(cy - 10 + jitter)} L ${r2(cx - 4)} ${r2(cy + 2)} L ${r2(cx + 18)} ${r2(cy - 12)} M ${r2(cx - 4)} ${r2(cy + 2)} L ${r2(cx + 8)} ${r2(cy + 24)}`}
            fill="none"
            style={{ stroke: 'var(--color-ink-muted)', strokeWidth: 0.7, opacity: 0.42 }}
          />
          <path
            d={`M ${r2(cx + 4)} ${r2(cy - 28)} L ${r2(cx + 12)} ${r2(cy - 4)} L ${r2(cx + 26)} ${r2(cy + 6)}`}
            fill="none"
            style={{ stroke: 'var(--color-ink-muted)', strokeWidth: 0.6, opacity: 0.34 }}
          />
        </g>
      );
    }
  }

  return (
    <svg
      viewBox="0 0 360 270"
      className="ceramic-plate"
      role="img"
      aria-label="Dry Bisque Crackle 3 inch hexagon tile plate showing honeycomb bond with fine intentional crackle lines"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="360" height="270" style={{ fill: 'var(--color-grout-charcoal)' }} />
      {cells}
    </svg>
  );
}

function RenderStarTerracotta() {
  const starPath = (cx: number, cy: number, size: number) => {
    const outer = size;
    const inner = size * 0.48;
    const pts: string[] = [];
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI / 4) * i - Math.PI / 8;
      pts.push(`${r2(cx + outer * Math.cos(a))},${r2(cy + outer * Math.sin(a))}`);
      const b = a + Math.PI / 8;
      pts.push(`${r2(cx + inner * Math.cos(b))},${r2(cy + inner * Math.sin(b))}`);
    }
    return `M ${pts.join(' L ')} Z`;
  };

  const elements: React.ReactNode[] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      const cx = c * 92 + 24;
      const cy = r * 92 + 24;
      const idx = r * 5 + c;
      elements.push(
        <g key={`st-${r}-${c}`}>
          <path
            d={starPath(cx, cy, 42)}
            style={{
              fill: idx % 3 === 0 ? 'var(--color-glaze-terracotta-deep)' : idx % 3 === 1 ? 'var(--color-glaze-terracotta)' : 'var(--color-glaze-terracotta-light)',
              stroke: 'var(--color-glaze-terracotta-deep)',
              strokeWidth: 0.7,
            }}
          />
          <rect
            x={cx + 32}
            y={cy + 32}
            width={28}
            height={28}
            rx={2}
            transform={`rotate(45 ${cx + 46} ${cy + 46})`}
            style={{
              fill: 'var(--color-glaze-alabaster)',
              stroke: 'var(--color-bisque-edge)',
              strokeWidth: 0.75,
            }}
          />
        </g>
      );
    }
  }

  return (
    <svg
      viewBox="0 0 360 270"
      className="ceramic-plate"
      role="img"
      aria-label="Aromas Terracotta Star and Cross tile plate showing warm terracotta geometric tessellation"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="360" height="270" style={{ fill: 'var(--color-grout-alabaster)' }} />
      {elements}
    </svg>
  );
}

function RenderBrickMist() {
  const rows = 5;
  const cols = 5;
  const bw = 136;
  const bh = 46;
  const gap = 8;
  const bricks: React.ReactNode[] = [];

  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 1 ? -bw * 0.5 : 0;
    for (let c = 0; c <= cols; c++) {
      const idx = r * 8 + c;
      const x = r2(c * (bw + gap) + offset + 10);
      const y = r2(r * (bh + gap) + 8 + seededOffset(idx, 1.1));
      bricks.push(
        <g key={`br-${r}-${c}`}>
          <rect
            x={r2(x + 1)}
            y={r2(y + 3)}
            width={bw}
            height={bh}
            rx={1.5}
            style={{ fill: 'var(--color-bisque-edge)' }}
          />
          <rect
            x={x}
            y={y}
            width={bw}
            height={bh}
            rx={1.5}
            style={{
              fill: idx % 3 === 0 ? 'var(--color-glaze-mist-deep)' : idx % 3 === 1 ? 'var(--color-glaze-mist)' : 'var(--color-glaze-mist-light)',
              stroke: 'var(--color-border-control)',
              strokeOpacity: 0.35,
              strokeWidth: 0.75,
            }}
          />
          <line
            x1={r2(x + 8)}
            y1={r2(y + bh * 0.35)}
            x2={r2(x + bw - 12)}
            y2={r2(y + bh * 0.35)}
            style={{ stroke: 'var(--color-paper)', strokeWidth: 1, opacity: 0.35 }}
          />
        </g>
      );
    }
  }

  return (
    <svg
      viewBox="0 0 640 280"
      className="ceramic-plate"
      role="img"
      aria-label="Kiln Mist glazed thin brick plate showing wide stretcher-bond architectural brick courses"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="640" height="280" style={{ fill: 'var(--color-grout-sand)' }} />
      {bricks}
    </svg>
  );
}

function RenderChaineCarbon() {
  const path = (cx: number, cy: number) =>
    `M ${cx - 34} ${cy - 30} L ${cx} ${cy - 44} L ${cx + 34} ${cy - 30} L ${cx + 22} ${cy} L ${cx + 34} ${cy + 30} L ${cx} ${cy + 44} L ${cx - 34} ${cy + 30} L ${cx - 22} ${cy} Z`;

  const pieces: React.ReactNode[] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      const cx = c * 74 + (r % 2 === 1 ? 37 : 0) + 12;
      const cy = r * 78 + 20;
      const idx = r * 6 + c;
      pieces.push(
        <g key={`cc-${r}-${c}`}>
          <path
            d={path(cx, cy)}
            style={{
              fill: idx % 2 === 0 ? 'var(--color-glaze-carbon)' : 'var(--color-glaze-carbon-light)',
              stroke: 'var(--color-glaze-carbon-deep)',
              strokeWidth: 1,
            }}
          />
          <line
            x1={cx - 18}
            y1={cy - 22}
            x2={cx + 16}
            y2={cy - 22}
            style={{ stroke: 'var(--color-paper)', strokeWidth: 0.9, opacity: 0.16 }}
          />
        </g>
      );
    }
  }

  return (
    <svg
      viewBox="0 0 360 270"
      className="ceramic-plate"
      role="img"
      aria-label="Kiln Carbon Matte Chaine Homme tile plate showing interlocking faceted dark ceramic geometry"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="360" height="270" style={{ fill: 'var(--color-grout-charcoal)' }} />
      {pieces}
    </svg>
  );
}

function RenderSpecialtyMural() {
  return (
    <svg
      viewBox="0 0 360 270"
      className="ceramic-plate"
      role="img"
      aria-label="Specialty Glazes and Murals plate showing handpainted geometric mineral relief bands"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="360" height="270" style={{ fill: 'var(--color-glaze-alabaster)' }} />
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => {
          const x = col * 90 + 4;
          const y = row * 90 + 4;
          return (
            <g key={`mu-${row}-${col}`}>
              <rect
                x={x}
                y={y}
                width={82}
                height={82}
                rx={2}
                style={{
                  fill: 'var(--color-paper)',
                  stroke: 'var(--color-bisque-edge)',
                  strokeWidth: 1,
                }}
              />
              {(row + col) % 3 === 0 && (
                <path
                  d={`M ${x} ${y + 82} A 82 82 0 0 1 ${x + 82} ${y} L ${x + 82} ${y + 82} Z`}
                  style={{ fill: 'var(--color-glaze-celadon)' }}
                />
              )}
              {(row + col) % 3 === 1 && (
                <path
                  d={`M ${x} ${y} L ${x + 82} ${y} A 82 82 0 0 1 ${x} ${y + 82} Z`}
                  style={{ fill: 'var(--color-glaze-terracotta)' }}
                />
              )}
              {(row + col) % 3 === 2 && (
                <circle
                  cx={x + 41}
                  cy={y + 41}
                  r={28}
                  style={{ fill: 'var(--color-glaze-cobalt)' }}
                />
              )}
            </g>
          );
        })
      )}
    </svg>
  );
}

function RenderKilnPlate(stage: 'clay' | 'extrude' | 'spray' | 'fire', label: string) {
  return (
    <svg
      viewBox="0 0 400 300"
      className="ceramic-plate"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="kiln-spray-mist" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--color-glaze-celadon-light)', stopOpacity: 0.45 }} />
          <stop offset="100%" style={{ stopColor: 'var(--color-glaze-celadon)', stopOpacity: 0.08 }} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" style={{ fill: 'var(--color-paper-2)' }} />
      {stage === 'clay' && (
        <g>
          <rect x="0" y="206" width="400" height="94" style={{ fill: 'var(--color-paper-3)' }} />
          <line x1="0" y1="206" x2="400" y2="206" style={{ stroke: 'var(--color-rule-light)', strokeWidth: 1 }} />
          <path d="M 42 222 L 138 118 L 246 154 L 210 222 Z" style={{ fill: 'var(--color-bisque-edge)' }} />
          <path d="M 158 222 L 266 104 L 358 172 L 328 222 Z" style={{ fill: 'var(--color-ink-muted)', opacity: 0.48 }} />
          <path d="M 138 118 L 194 222 L 210 222 L 246 154 Z" style={{ fill: 'var(--color-paper)', opacity: 0.16 }} />
          <rect x="98" y="188" width="186" height="48" rx="24" style={{ fill: 'var(--color-glaze-bisque-deep)', stroke: 'var(--color-border-control)', strokeWidth: 1 }} />
          <circle cx="284" cy="212" r="24" style={{ fill: 'var(--color-bisque-edge)', stroke: 'var(--color-border-control)', strokeWidth: 1 }} />
          <circle cx="284" cy="212" r="10" style={{ fill: 'var(--color-glaze-bisque)', opacity: 0.55 }} />
          <line x1="112" y1="204" x2="254" y2="204" style={{ stroke: 'var(--color-paper)', strokeWidth: 1.2, opacity: 0.35 }} />
        </g>
      )}
      {stage === 'extrude' && (
        <g>
          <rect x="28" y="22" width="10" height="256" style={{ fill: 'var(--color-kiln-timber)' }} />
          <rect x="362" y="22" width="10" height="256" style={{ fill: 'var(--color-kiln-timber)' }} />
          {[0, 1, 2, 3].map((row) => (
            <g key={`ex-${row}`}>
              <rect x="38" y={62 + row * 56} width="324" height="10" style={{ fill: 'var(--color-kiln-timber)' }} />
              {[0, 1, 2, 3, 4].map((t) => (
                <g key={`t-${t}`}>
                  <rect
                    x={50 + t * 62}
                    y={44 + row * 56}
                    width="54"
                    height="18"
                    rx="2"
                    style={{
                      fill: t % 2 === 0 ? 'var(--color-glaze-bisque)' : 'var(--color-glaze-bisque-light)',
                      stroke: 'var(--color-border-control)',
                      strokeWidth: 0.8,
                    }}
                  />
                  <line
                    x1={56 + t * 62}
                    y1={49 + row * 56}
                    x2={98 + t * 62}
                    y2={49 + row * 56}
                    style={{ stroke: 'var(--color-paper)', strokeWidth: 1, opacity: 0.6 }}
                  />
                </g>
              ))}
            </g>
          ))}
        </g>
      )}
      {stage === 'spray' && (
        <g>
          <rect x="0" y="218" width="400" height="82" style={{ fill: 'var(--color-paper-3)' }} />
          <line x1="0" y1="218" x2="400" y2="218" style={{ stroke: 'var(--color-rule-light)', strokeWidth: 1 }} />
          <path d="M 110 74 L 240 178 L 44 178 Z" style={{ fill: 'url(#kiln-spray-mist)' }} />
          {[0, 1, 2].map((i) => (
            <g key={`sp-${i}`}>
              <rect
                x={56 + i * 98}
                y={180}
                width="86"
                height="40"
                rx="2"
                style={{
                  fill: i === 2 ? 'var(--color-glaze-bisque)' : i === 1 ? 'var(--color-glaze-celadon-light)' : 'var(--color-glaze-celadon)',
                  stroke: 'var(--color-border-control)',
                  strokeWidth: 0.8,
                }}
              />
              <line
                x1={62 + i * 98}
                y1={188}
                x2={134 + i * 98}
                y2={188}
                style={{ stroke: 'var(--color-paper)', strokeWidth: 1.2, opacity: 0.35 }}
              />
            </g>
          ))}
          <rect x="96" y="38" width="28" height="36" rx="3" style={{ fill: 'var(--color-dark)', stroke: 'var(--color-ink)', strokeWidth: 1 }} />
          <rect x="80" y="52" width="16" height="8" rx="1" style={{ fill: 'var(--color-ink-muted)' }} />
          <line x1="110" y1="0" x2="110" y2="38" style={{ stroke: 'var(--color-ink-muted)', strokeWidth: 2 }} />
        </g>
      )}
      {stage === 'fire' && (
        <g>
          <rect x="0" y="0" width="400" height="300" style={{ fill: 'var(--color-dark)' }} />
          <rect x="64" y="52" width="272" height="196" rx="6" style={{ fill: 'var(--color-dark-2)', stroke: 'var(--color-border-control-dark)', strokeWidth: 1.5 }} />
          {[0, 1, 2].map((shelf) => (
            <g key={`kf-${shelf}`}>
              <rect x="84" y={102 + shelf * 50} width="232" height="6" style={{ fill: 'var(--color-border-control-dark)' }} />
              {[0, 1, 2, 3, 4].map((tile) => (
                <rect
                  key={`kt-${tile}`}
                  x={92 + tile * 44}
                  y={78 + shelf * 50}
                  width="36"
                  height="24"
                  rx="2"
                  style={{
                    fill: tile % 2 === 0 ? 'var(--color-kiln-amber)' : 'var(--color-glaze-terracotta)',
                    opacity: r2(0.72 + shelf * 0.1),
                  }}
                />
              ))}
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

function RenderSpecElevation(plateId: PlateId, label: string) {
  if (plateId === 'spec-pac-heights') {
    return (
      <svg
        viewBox="0 0 640 400"
        className="ceramic-plate"
        role="img"
        aria-label={label}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="640" height="400" style={{ fill: 'var(--color-paper-2)' }} />
        {/* Backsplash field */}
        <rect x="0" y="70" width="640" height="175" style={{ fill: 'var(--color-grout-alabaster)' }} />
        {Array.from({ length: 6 }, (_, r) =>
          Array.from({ length: 9 }, (_, c) => {
            const x = c * 78 + (r % 2 === 1 ? -39 : 0);
            const y = 74 + r * 28;
            return (
              <rect
                key={`pk-${r}-${c}`}
                x={x}
                y={y}
                width={73}
                height={24}
                rx={1}
                style={{
                  fill: (r + c) % 3 === 0 ? 'var(--color-glaze-celadon-deep)' : (r + c) % 3 === 1 ? 'var(--color-glaze-celadon)' : 'var(--color-glaze-celadon-light)',
                }}
              />
            );
          })
        )}
        {/* Floating white oak shelf */}
        <rect x="0" y="138" width="460" height="14" style={{ fill: 'var(--color-kiln-timber)' }} />
        {/* Soapstone counter */}
        <rect x="0" y="245" width="640" height="22" style={{ fill: 'var(--color-dark-2)' }} />
        {/* Base cabinets */}
        <rect x="0" y="267" width="640" height="133" style={{ fill: 'var(--color-paper-3)' }} />
        {[160, 320, 480].map((lx) => (
          <line key={lx} x1={lx} y1={267} x2={lx} y2={400} style={{ stroke: 'var(--color-rule-light)', strokeWidth: 1.5 }} />
        ))}
        {/* Quiet vessel */}
        <rect x="110" y="96" width="38" height="42" rx="4" style={{ fill: 'var(--color-glaze-alabaster)', stroke: 'var(--color-border-control)', strokeWidth: 1 }} />
      </svg>
    );
  }

  if (plateId === 'spec-austin-bath') {
    return (
      <svg
        viewBox="0 0 480 400"
        className="ceramic-plate"
        role="img"
        aria-label={label}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="480" height="400" style={{ fill: 'var(--color-grout-sand)' }} />
        {Array.from({ length: 7 }, (_, r) =>
          Array.from({ length: 8 }, (_, c) => {
            const cx = c * 68 + (r % 2 === 1 ? 34 : 0);
            const cy = r * 62;
            const d = `M ${cx} ${cy - 36} C ${cx + 15} ${cy - 12}, ${cx + 30} ${cy - 12}, ${cx + 30} ${cy} C ${cx + 30} ${cy + 18}, ${cx + 12} ${cy + 28}, ${cx} ${cy + 34} C ${cx - 12} ${cy + 28}, ${cx - 30} ${cy + 18}, ${cx - 30} ${cy} C ${cx - 30} ${cy - 12}, ${cx - 15} ${cy - 12}, ${cx} ${cy - 36} Z`;
            return (
              <path
                key={`ab-${r}-${c}`}
                d={d}
                style={{
                  fill: (r * 3 + c) % 3 === 0 ? 'var(--color-glaze-cobalt-deep)' : (r * 3 + c) % 3 === 1 ? 'var(--color-glaze-cobalt)' : 'var(--color-glaze-cobalt-light)',
                  stroke: 'var(--color-glaze-cobalt-deep)',
                  strokeWidth: 0.7,
                }}
              />
            );
          })
        )}
        {/* Brass shower arm */}
        <line x1="240" y1="0" x2="240" y2="96" style={{ stroke: 'var(--color-bisque-edge)', strokeWidth: 7 }} />
        <rect x="206" y="96" width="68" height="10" rx="2" style={{ fill: 'var(--color-bisque-edge)' }} />
        <rect x="0" y="340" width="480" height="60" style={{ fill: 'var(--color-paper-2)' }} />
      </svg>
    );
  }

  if (plateId === 'spec-big-sur-hearth') {
    return (
      <svg
        viewBox="0 0 480 400"
        className="ceramic-plate"
        role="img"
        aria-label={label}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="480" height="400" style={{ fill: 'var(--color-paper)' }} />
        {/* Timber beam */}
        <rect x="0" y="0" width="480" height="36" style={{ fill: 'var(--color-kiln-timber)' }} />
        {/* Brick chimney breast */}
        <rect x="86" y="36" width="308" height="312" style={{ fill: 'var(--color-grout-sand)' }} />
        {Array.from({ length: 12 }, (_, r) =>
          Array.from({ length: 5 }, (_, c) => {
            const x = 92 + c * 62 + (r % 2 === 1 ? -31 : 0);
            const y = 42 + r * 25;
            if (x + 56 < 92 || x > 388) return null;
            return (
              <rect
                key={`bs-${r}-${c}`}
                x={Math.max(92, x)}
                y={y}
                width={Math.min(x + 56, 388) - Math.max(92, x)}
                height={19}
                rx={1}
                style={{
                  fill: (r + c) % 3 === 0 ? 'var(--color-glaze-terracotta-deep)' : (r + c) % 3 === 1 ? 'var(--color-glaze-terracotta)' : 'var(--color-glaze-terracotta-light)',
                }}
              />
            );
          })
        )}
        {/* Firebox */}
        <rect x="150" y="218" width="180" height="130" rx="2" style={{ fill: 'var(--color-dark)' }} />
        {/* Hearth slab */}
        <rect x="46" y="348" width="388" height="22" style={{ fill: 'var(--color-dark-2)' }} />
        <rect x="0" y="370" width="480" height="30" style={{ fill: 'var(--color-paper-3)' }} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 400"
      className="ceramic-plate"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="640" height="400" style={{ fill: 'var(--color-paper-2)' }} />
      {/* Pale oak bar top */}
      <rect x="0" y="102" width="640" height="26" style={{ fill: 'var(--color-kiln-timber)' }} />
      {/* Star and Cross bar apron */}
      <rect x="0" y="128" width="640" height="236" style={{ fill: 'var(--color-grout-alabaster)' }} />
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 9 }, (_, c) => {
          const cx = c * 74 + 34;
          const cy = 160 + r * 66;
          return (
            <g key={`sf-${r}-${c}`}>
              <rect
                x={cx - 22}
                y={cy - 22}
                width={44}
                height={44}
                rx={2}
                transform={`rotate(45 ${cx} ${cy})`}
                style={{
                  fill: (r + c) % 3 === 0 ? 'var(--color-glaze-terracotta-deep)' : (r + c) % 3 === 1 ? 'var(--color-glaze-terracotta)' : 'var(--color-glaze-terracotta-light)',
                }}
              />
              <rect
                x={cx - 10}
                y={cy - 10}
                width={20}
                height={20}
                rx={2}
                style={{ fill: 'var(--color-glaze-alabaster)' }}
              />
            </g>
          );
        })
      )}
      {/* Floor & rail */}
      <rect x="0" y="348" width="640" height="8" style={{ fill: 'var(--color-bisque-edge)' }} />
      <rect x="0" y="364" width="640" height="36" style={{ fill: 'var(--color-paper-3)' }} />
    </svg>
  );
}

function RenderAromasTradeLibrary(label: string) {
  return (
    <svg
      viewBox="0 0 480 360"
      className="ceramic-plate"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="480" height="360" style={{ fill: 'var(--color-paper-2)' }} />
      {/* Wall sample rack */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3, 4, 5].map((col) => {
          const palette = [
            'var(--color-glaze-celadon)',
            'var(--color-glaze-terracotta)',
            'var(--color-glaze-cobalt)',
            'var(--color-glaze-bisque)',
            'var(--color-glaze-carbon)',
            'var(--color-glaze-mist)',
          ];
          return (
            <rect
              key={`wr-${row}-${col}`}
              x={44 + col * 66}
              y={32 + row * 48}
              width={54}
              height={36}
              rx={2}
              style={{
                fill: palette[(row + col) % palette.length],
                stroke: 'var(--color-border-control)',
                strokeOpacity: 0.3,
                strokeWidth: 0.8,
              }}
            />
          );
        })
      )}
      {/* Worktable */}
      <rect x="0" y="218" width="480" height="142" style={{ fill: 'var(--color-paper-3)' }} />
      {/* Elevation sheet */}
      <rect x="52" y="242" width="184" height="94" rx="2" style={{ fill: 'var(--color-paper)', stroke: 'var(--color-border-control)', strokeWidth: 0.9 }} />
      <line x1="72" y1="268" x2="210" y2="268" style={{ stroke: 'var(--color-rule-light)', strokeWidth: 1.5 }} />
      <line x1="72" y1="288" x2="180" y2="288" style={{ stroke: 'var(--color-rule-light)', strokeWidth: 1.5 }} />
      <line x1="72" y1="308" x2="196" y2="308" style={{ stroke: 'var(--color-rule-light)', strokeWidth: 1.5 }} />
      {/* Sample boards */}
      <rect x="272" y="246" width="84" height="84" rx="2" style={{ fill: 'var(--color-glaze-celadon)', stroke: 'var(--color-paper)', strokeWidth: 2 }} />
      <rect x="336" y="256" width="84" height="78" rx="2" style={{ fill: 'var(--color-glaze-terracotta)', stroke: 'var(--color-paper)', strokeWidth: 2 }} />
    </svg>
  );
}

export function CeramicPlate({ plateId, ariaLabel, imagePrompt }: CeramicPlateProps) {
  let content: React.ReactNode;
  switch (plateId) {
    case 'hero-aromas-kiln-studio':
      content = RenderHeroAromasStudio(ariaLabel);
      break;
    case 'spec-glaze-warm-alabaster':
      content = RenderWarmAlabasterField(ariaLabel);
      break;
    case 'tile-monterey-celadon-kiln':
      content = <RenderMontereyCeladonKiln />;
      break;
    case 'tile-ogee-cobalt':
      content = <RenderOgeeCobalt />;
      break;
    case 'tile-hex-crackle':
      content = <RenderHexCrackle />;
      break;
    case 'tile-star-terracotta':
      content = <RenderStarTerracotta />;
      break;
    case 'tile-brick-mist':
      content = <RenderBrickMist />;
      break;
    case 'tile-chaine-carbon':
      content = <RenderChaineCarbon />;
      break;
    case 'tile-specialty-mural':
      content = <RenderSpecialtyMural />;
      break;
    case 'kiln-clay':
      content = RenderKilnPlate('clay', ariaLabel);
      break;
    case 'kiln-extrude':
      content = RenderKilnPlate('extrude', ariaLabel);
      break;
    case 'kiln-spray':
      content = RenderKilnPlate('spray', ariaLabel);
      break;
    case 'kiln-fire':
      content = RenderKilnPlate('fire', ariaLabel);
      break;
    case 'spec-pac-heights':
    case 'spec-austin-bath':
    case 'spec-big-sur-hearth':
    case 'spec-sf-tasting':
      content = RenderSpecElevation(plateId, ariaLabel);
      break;
    case 'studio-aromas-trade':
      content = RenderAromasTradeLibrary(ariaLabel);
      break;
  }

  return (
    <div className="w-full h-full" data-image-prompt={imagePrompt || ''}>
      {content}
    </div>
  );
}
