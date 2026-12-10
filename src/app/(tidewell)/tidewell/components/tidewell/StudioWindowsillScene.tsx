'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  PointerVector,
  TIDEWELL_SPRINGS,
  computeParallaxLayerOffset,
} from '../../lib/tidewell';

interface StudioWindowsillSceneProps {
  pointer: PointerVector;
  lampOn: boolean;
  onToggleLamp: () => void;
  reducedMotion: boolean;
}

/**
 * Generates an organic multi-leaflet Boston fern frond along a quadratic curve.
 * Pure deterministic helper so SSR and client markup match byte-for-byte.
 */
function buildFernFrondElements(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  leafletPairs: number,
  maxLen: number,
  fill: string,
  stroke: string,
  keyPrefix: string
) {
  const stemPath = `M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`;
  const leaflets: React.ReactNode[] = [];

  for (let i = 1; i <= leafletPairs; i++) {
    const t = i / (leafletPairs + 1);
    const inv = 1 - t;
    // Point on quadratic curve
    const px = inv * inv * x0 + 2 * inv * t * cx + t * t * x1;
    const py = inv * inv * y0 + 2 * inv * t * cy + t * t * y1;
    // Tangent vector
    const dx = 2 * inv * (cx - x0) + 2 * t * (x1 - cx);
    const dy = 2 * inv * (cy - y0) + 2 * t * (y1 - cy);
    const mag = Math.hypot(dx, dy) || 1;
    const tx = dx / mag;
    const ty = dy / mag;
    // Perpendicular unit vector
    const nx = -ty;
    const ny = tx;

    // Taper smoothly toward base and tip
    const envelope = Math.sin(t * Math.PI);
    const len = maxLen * (0.28 + 0.72 * envelope);
    const width = Math.max(1.8, len * 0.24);

    // Pair of angled leaflets (left and right of stem)
    for (const side of [-1, 1] as const) {
      const tipX = px + (nx * side * 0.82 + tx * 0.52) * len;
      const tipY = py + (ny * side * 0.82 + ty * 0.52) * len;
      const midX = (px + tipX) / 2;
      const midY = (py + tipY) / 2;
      const c1x = midX + tx * width;
      const c1y = midY + ty * width;
      const c2x = midX - tx * width * 0.65;
      const c2y = midY - ty * width * 0.65;

      const d = `M ${px.toFixed(1)} ${py.toFixed(1)} Q ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)} Q ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)} Z`;
      leaflets.push(
        <path
          key={`${keyPrefix}-${i}-${side}`}
          d={d}
          fill={fill}
          stroke={stroke}
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
      );
    }
  }

  return (
    <g key={keyPrefix}>
      <path
        d={stemPath}
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {leaflets}
    </g>
  );
}

/**
 * Generates a subtle halftone silhouette fern frond (stippled dot fill) for wall shadows.
 */
function buildShadowFrondPaths(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  leafletPairs: number,
  maxLen: number
): string {
  const parts: string[] = [];
  for (let i = 1; i <= leafletPairs; i++) {
    const t = i / (leafletPairs + 1);
    const inv = 1 - t;
    const px = inv * inv * x0 + 2 * inv * t * cx + t * t * x1;
    const py = inv * inv * y0 + 2 * inv * t * cy + t * t * y1;
    const dx = 2 * inv * (cx - x0) + 2 * t * (x1 - cx);
    const dy = 2 * inv * (cy - y0) + 2 * t * (y1 - cy);
    const mag = Math.hypot(dx, dy) || 1;
    const tx = dx / mag;
    const ty = dy / mag;
    const nx = -ty;
    const ny = tx;

    const envelope = Math.sin(t * Math.PI);
    const len = maxLen * (0.3 + 0.7 * envelope);
    const width = Math.max(2.6, len * 0.25);

    for (const side of [-1, 1] as const) {
      const tipX = px + (nx * side * 0.85 + tx * 0.45) * len;
      const tipY = py + (ny * side * 0.85 + ty * 0.45) * len;
      const midX = (px + tipX) / 2;
      const midY = (py + tipY) / 2;
      const c1x = midX + tx * width;
      const c1y = midY + ty * width;
      const c2x = midX - tx * width * 0.7;
      const c2y = midY - ty * width * 0.7;

      parts.push(
        `M ${px.toFixed(1)} ${py.toFixed(1)} Q ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)} Q ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)} Z`
      );
    }
  }
  return parts.join(' ');
}

const LEFT_SHADOW_FROND_MAIN = buildShadowFrondPaths(42, 370, 96, 215, 224, 126, 15, 42);
const LEFT_SHADOW_FROND_LOWER = buildShadowFrondPaths(30, 385, 62, 260, 146, 200, 12, 34);
const RIGHT_SHADOW_FROND_TOP = buildShadowFrondPaths(285, 118, 175, 86, 56, 4, 16, 48);
const RIGHT_SHADOW_FROND_MID = buildShadowFrondPaths(295, 210, 198, 150, 92, 68, 15, 44);
const RIGHT_SHADOW_FROND_LOW = buildShadowFrondPaths(295, 290, 222, 240, 140, 196, 12, 34);

const PAPER_SPECKLES = [
  { x: 14, y: 18, r: 0.9, o: 0.22 },
  { x: 26, y: 42, r: 0.7, o: 0.16 },
  { x: 39, y: 12, r: 0.8, o: 0.18 },
  { x: 52, y: 31, r: 1.0, o: 0.14 },
  { x: 64, y: 22, r: 0.7, o: 0.19 },
  { x: 77, y: 46, r: 0.85, o: 0.17 },
  { x: 88, y: 16, r: 0.75, o: 0.2 },
  { x: 21, y: 68, r: 0.9, o: 0.18 },
  { x: 45, y: 63, r: 0.7, o: 0.15 },
  { x: 71, y: 72, r: 0.8, o: 0.17 },
  { x: 92, y: 58, r: 0.9, o: 0.16 },
];

export function StudioWindowsillScene({
  pointer,
  lampOn,
  onToggleLamp,
  reducedMotion,
}: StudioWindowsillSceneProps) {
  const effectivePointer = reducedMotion ? { x: 0, y: 0 } : pointer;

  const shadowOffset = computeParallaxLayerOffset(effectivePointer, 0.35, { x: 11, y: 4 });
  const sillOffset = computeParallaxLayerOffset(effectivePointer, 0.5, { x: 8, y: 2 });
  const propsOffset = computeParallaxLayerOffset(effectivePointer, 0.85, { x: 11, y: 3.5 });
  const glowOffset = computeParallaxLayerOffset(effectivePointer, 1.0, { x: 12, y: 4 });

  const layerTransition = reducedMotion
    ? 'none'
    : 'transform 260ms cubic-bezier(0.2, 0.8, 0.2, 1)';

  return (
    <div
      data-testid="studio-windowsill-scene"
      data-lamp-state={lampOn ? 'on' : 'off'}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* PLANE 0 (Depth 0.0x): Warm cream plaster wall & archival paper speckles */}
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-colors duration-300"
        style={{
          background: lampOn
            ? 'radial-gradient(ellipse 68% 72% at 84% 72%, rgba(240, 194, 135, 0.14) 0%, rgba(243, 235, 221, 0) 64%), linear-gradient(180deg, #F3EBDD 0%, #F5EEDD 72%, #EFE6D5 100%)'
            : 'linear-gradient(180deg, #EFE7D9 0%, #ECE3D3 72%, #E5DBC9 100%)',
        }}
      >
        {/* Subtle risograph ink speckles */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full opacity-80"
        >
          {PAPER_SPECKLES.map((s, idx) => (
            <circle
              key={idx}
              cx={s.x}
              cy={s.y}
              r={s.r * 0.14}
              fill="#1F3D2B"
              opacity={s.o}
            />
          ))}
        </svg>
      </div>

      {/* PLANE 1A (Depth 0.35x): Full-height left vertical halftone window strip + swaying left fern shadow */}
      <div
        aria-hidden="true"
        className="absolute bottom-[66px] left-[-18px] top-0 w-[180px] opacity-55 sm:bottom-[82px] sm:w-[250px] sm:opacity-90 lg:w-[285px]"
        style={{
          transform: `translate3d(${shadowOffset.tx}px, ${shadowOffset.ty}px, 0)`,
          transition: layerTransition,
        }}
      >
        {/* Full-height vertical halftone window-frame band (stretches cleanly from top edge to timber sill with unstretched circular dots) */}
        <div
          className="absolute inset-y-0 left-0 flex w-[72px] sm:w-[96px]"
          style={{
            maskImage: 'linear-gradient(180deg, transparent 0%, black 14%, black 100%)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 14%, black 100%)',
          }}
        >
          <div
            className="h-full flex-1"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(31, 61, 43, 0.44) 1.1px, transparent 0)',
              backgroundSize: '5px 5px',
            }}
          />
          <div
            className="h-full w-[22px] sm:w-[26px]"
            style={{
              backgroundColor: 'rgba(232, 178, 122, 0.28)',
              backgroundImage:
                'radial-gradient(circle, rgba(232, 178, 122, 0.62) 1.15px, transparent 0)',
              backgroundSize: '5px 5px',
            }}
          />
        </div>

        {/* Swaying botanical fern shadow cast onto lower-left plaster wall */}
        <svg
          viewBox="0 0 280 420"
          preserveAspectRatio="xMinYMax meet"
          className="relative h-full w-full"
        >
          <defs>
            <pattern
              id="riso-dots-fern-shadow"
              width="4.6"
              height="4.6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(14)"
            >
              <circle cx="2.3" cy="2.3" r="1.22" fill="#2A4B37" opacity="0.58" />
            </pattern>
            <pattern
              id="riso-dots-fern-peach"
              width="5.2"
              height="5.2"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-12)"
            >
              <circle cx="2.6" cy="2.6" r="1.1" fill="#E8B27A" opacity="0.54" />
            </pattern>
          </defs>

          <g className="studio-shadow-sway-left">
            <g transform="translate(4, 3)">
              <path d={LEFT_SHADOW_FROND_MAIN} fill="url(#riso-dots-fern-peach)" />
              <path d={LEFT_SHADOW_FROND_LOWER} fill="url(#riso-dots-fern-peach)" />
            </g>
            <path d={LEFT_SHADOW_FROND_MAIN} fill="url(#riso-dots-fern-shadow)" />
            <path d={LEFT_SHADOW_FROND_LOWER} fill="url(#riso-dots-fern-shadow)" />
            <path
              d="M 42 370 Q 96 215 224 126"
              fill="none"
              stroke="#2A4B37"
              strokeWidth="1.2"
              strokeDasharray="2 3"
              opacity="0.5"
            />
          </g>
        </svg>
      </div>

      {/* PLANE 1B (Depth 0.35x): Upper-right overhanging halftone fern fronds */}
      <div
        aria-hidden="true"
        className="absolute right-[-14px] top-[-6px] h-[250px] w-[190px] opacity-55 sm:h-[320px] sm:w-[270px] sm:opacity-90 lg:h-[360px] lg:w-[310px]"
        style={{
          transform: `translate3d(${shadowOffset.tx * 0.9}px, ${shadowOffset.ty * 0.9}px, 0)`,
          transition: layerTransition,
        }}
      >
        <svg
          viewBox="0 0 300 320"
          preserveAspectRatio="xMaxYMin meet"
          className="h-full w-full"
        >
          <defs>
            <pattern
              id="riso-right-fern-green"
              width="4.4"
              height="4.4"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-18)"
            >
              <circle cx="2.2" cy="2.2" r="1.25" fill="#1F3D2B" opacity="0.68" />
            </pattern>
            <pattern
              id="riso-right-fern-gold"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(20)"
            >
              <circle cx="2.5" cy="2.5" r="1.15" fill="#E8B27A" opacity="0.58" />
            </pattern>
          </defs>
          <g className="studio-shadow-sway-right">
            {/* Warm gold risograph misregistration offset */}
            <g transform="translate(-3, 3)">
              <path d={RIGHT_SHADOW_FROND_TOP} fill="url(#riso-right-fern-gold)" />
              <path d={RIGHT_SHADOW_FROND_MID} fill="url(#riso-right-fern-gold)" />
              <path d={RIGHT_SHADOW_FROND_LOW} fill="url(#riso-right-fern-gold)" />
            </g>
            {/* Primary deep forest-green halftone fronds */}
            <path d={RIGHT_SHADOW_FROND_TOP} fill="url(#riso-right-fern-green)" />
            <path d={RIGHT_SHADOW_FROND_MID} fill="url(#riso-right-fern-green)" />
            <path d={RIGHT_SHADOW_FROND_LOW} fill="url(#riso-right-fern-green)" />
          </g>
        </svg>
      </div>

      {/* PLANE 2 (Depth 0.5x): Full-width deep forest-green woodgrain windowsill flush to bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[-24px] bottom-0 h-[82px] sm:h-[102px]"
        style={{
          transform: `translate3d(${sillOffset.tx}px, ${sillOffset.ty}px, 0)`,
          transition: layerTransition,
        }}
      >
        <svg
          viewBox="0 0 1488 106"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <pattern
              id="sill-halftone-grain"
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="3.5" cy="3.5" r="0.85" fill="#122419" opacity="0.4" />
            </pattern>
            <linearGradient id="sill-top-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2F573D" />
              <stop offset="55%" stopColor="#244732" />
              <stop offset="100%" stopColor="#1D3A28" />
            </linearGradient>
            <linearGradient id="sill-apron-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#193424" />
              <stop offset="100%" stopColor="#1F3D2B" />
            </linearGradient>
          </defs>

          {/* Upper wood plank surface */}
          <rect x="0" y="2" width="1488" height="58" fill="url(#sill-top-grad)" />
          <rect x="0" y="2" width="1488" height="58" fill="url(#sill-halftone-grain)" />

          {/* Crisp ink top hairline */}
          <line x1="0" y1="2" x2="1488" y2="2" stroke="#13261B" strokeWidth="2.2" />

          {/* Hand-inked organic woodgrain lines across the timber sill */}
          <g fill="none" stroke="#14291C" strokeLinecap="round" opacity="0.62">
            <path d="M 10 14 Q 180 10 350 15 T 710 13 T 1090 16 T 1475 12" strokeWidth="1.2" />
            <path d="M 42 26 Q 210 30 390 24 T 780 28 T 1180 23 T 1460 27" strokeWidth="1.4" />
            <path d="M 118 39 Q 290 35 470 41 T 860 37 T 1240 42 T 1455 38" strokeWidth="1.1" />
            <path d="M 24 49 Q 240 53 480 48 T 940 52 T 1360 49" strokeWidth="1.3" />
            {/* Subtle wood knots & highlight flecks */}
            <ellipse cx="425" cy="24" rx="18" ry="3.2" strokeWidth="1.1" />
            <ellipse cx="980" cy="36" rx="22" ry="3.5" strokeWidth="1.0" />
            <path d="M 620 18 Q 665 15 705 19" stroke="#3D694D" strokeWidth="1" opacity="0.48" />
            <path d="M 1060 29 Q 1125 26 1180 31" stroke="#3D694D" strokeWidth="1" opacity="0.45" />
          </g>

          {/* Subtle risograph cream dust flecks on the green timber */}
          <g fill="#F3EBDD" opacity="0.28">
            <circle cx="218" cy="22" r="1.2" />
            <circle cx="540" cy="44" r="1.1" />
            <circle cx="835" cy="18" r="1.3" />
            <circle cx="842" cy="34" r="0.9" />
            <circle cx="1140" cy="47" r="1.1" />
            <circle cx="1325" cy="21" r="1.0" />
          </g>

          {/* Front beveled sill lip */}
          <rect x="0" y="60" width="1488" height="12" fill="#234530" />
          <line x1="0" y1="60" x2="1488" y2="60" stroke="#13261B" strokeWidth="2" />
          <line x1="0" y1="63" x2="1488" y2="63" stroke="#3A634A" strokeWidth="1" opacity="0.4" />
          <line x1="0" y1="72" x2="1488" y2="72" stroke="#102016" strokeWidth="2.4" />

          {/* Lower apron anchoring seamlessly into the sticky #1F3D2B status bar */}
          <rect x="0" y="72" width="1488" height="34" fill="url(#sill-apron-grad)" />
          <path
            d="M 20 84 Q 320 80 680 86 T 1460 83"
            fill="none"
            stroke="#102016"
            strokeWidth="1.2"
            opacity="0.5"
          />
        </svg>
      </div>

      {/* PLANE 3A (Depth 0.85x): Left Potted Boston Fern resting on the timber sill */}
      <div
        aria-hidden="true"
        className="absolute bottom-[40px] left-[1%] w-[142px] sm:bottom-[50px] sm:left-[3%] sm:w-[210px] lg:left-[4.5%] lg:w-[248px]"
        style={{
          transform: `translate3d(${propsOffset.tx}px, ${propsOffset.ty}px, 0)`,
          transition: layerTransition,
        }}
      >
        <svg viewBox="0 0 260 220" className="h-auto w-full overflow-visible">
          <defs>
            <pattern
              id="pot-halftone-shade"
              width="4.2"
              height="4.2"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2.1" cy="2.1" r="0.95" fill="#1F3D2B" opacity="0.32" />
            </pattern>
          </defs>

          {/* Cast shadow under terracotta pot on timber sill */}
          <ellipse cx="128" cy="204" rx="54" ry="8.5" fill="#102117" opacity="0.58" />

          {/* Lush Boston fern fronds split into two subtly counter-swaying clusters */}
          <g className="studio-fern-sway-a">
            {buildFernFrondElements(124, 134, 82, 82, 34, 34, 13, 17, '#1F3D2B', '#152B1E', 'f1')}
            {buildFernFrondElements(128, 132, 110, 68, 114, 16, 14, 16, '#2A4E37', '#152B1E', 'f2')}
            {buildFernFrondElements(132, 134, 164, 76, 208, 42, 14, 17, '#1F3D2B', '#152B1E', 'f3')}
            {buildFernFrondElements(120, 136, 72, 108, 18, 92, 12, 15, '#2D523A', '#152B1E', 'f4')}
            {buildFernFrondElements(126, 133, 92, 62, 68, 18, 12, 14, '#244732', '#152B1E', 'f10')}
            {buildFernFrondElements(132, 134, 156, 60, 174, 20, 12, 14, '#244732', '#152B1E', 'f11')}
          </g>
          <g className="studio-fern-sway-b">
            {buildFernFrondElements(136, 136, 182, 104, 240, 88, 13, 16, '#2A4E37', '#152B1E', 'f5')}
            {buildFernFrondElements(124, 136, 92, 92, 62, 54, 11, 14, '#34563D', '#152B1E', 'f6')}
            {buildFernFrondElements(133, 136, 154, 92, 186, 62, 12, 14, '#34563D', '#152B1E', 'f7')}
            {buildFernFrondElements(121, 140, 82, 134, 38, 138, 10, 13, '#1F3D2B', '#152B1E', 'f8')}
            {buildFernFrondElements(138, 140, 174, 132, 222, 132, 10, 13, '#1F3D2B', '#152B1E', 'f9')}
            {buildFernFrondElements(125, 137, 74, 116, 30, 114, 10, 13, '#2D523A', '#152B1E', 'f12')}
            {buildFernFrondElements(135, 137, 178, 114, 228, 108, 10, 13, '#2D523A', '#152B1E', 'f13')}
          </g>

          {/* Terracotta pot body */}
          <path
            d="M 88 144 L 97 198 C 99 205, 157 205, 159 198 L 168 144 Z"
            fill="#D8AA74"
            stroke="#152B1E"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Left-side curved halftone shadow on pot */}
          <path
            d="M 88 144 L 97 198 C 99 202, 116 204, 124 203 L 118 144 Z"
            fill="url(#pot-halftone-shade)"
          />
          {/* Subtle highlight strip on right of pot */}
          <path
            d="M 148 152 L 143 196"
            stroke="#F6EEDB"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Thick collared pot rim */}
          <path
            d="M 81 131 C 81 124, 175 124, 175 131 L 173 145 C 173 151, 83 151, 83 145 Z"
            fill="#E4B882"
            stroke="#152B1E"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Rim shadow underside */}
          <path
            d="M 86 146 C 106 153, 150 153, 170 146"
            fill="none"
            stroke="#152B1E"
            strokeWidth="1.4"
            opacity="0.7"
          />
          {/* Dark potting soil oval */}
          <ellipse
            cx="128"
            cy="132"
            rx="43"
            ry="6"
            fill="#1D3928"
            stroke="#152B1E"
            strokeWidth="1.6"
          />
        </svg>
      </div>

      {/* PLANE 3B + PLANE 4 (Depth 0.85x / 1.0x): Right Studio Ensemble — Notebooks, Steaming Mug, Turned-Brass Lamp, Stippled Light Cone & Interactive Lamp Switch */}
      <div
        className="absolute bottom-[36px] right-[1%] w-[240px] sm:bottom-[44px] sm:right-[3%] sm:w-[370px] lg:right-[4.5%] lg:w-[430px]"
        style={{
          transform: `translate3d(${propsOffset.tx}px, ${propsOffset.ty}px, 0)`,
          transition: layerTransition,
        }}
      >
        <div className="relative w-full">
          <svg
            viewBox="0 0 430 295"
            className="h-auto w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              {/* Stippled peach-gold halftone dot pattern for the diagonal lamp cone */}
              <pattern
                id="lamp-cone-dots"
                width="4.4"
                height="4.4"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(24)"
              >
                <circle cx="2.2" cy="2.2" r="1.28" fill="#E8B27A" />
              </pattern>
              <linearGradient id="lamp-cone-fade" x1="0.78" y1="0.06" x2="0.22" y2="0.98">
                <stop offset="0%" stopColor="#F0C287" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#E8B27A" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#E8B27A" stopOpacity="0.06" />
              </linearGradient>
              <linearGradient id="lamp-cone-mask-grad" x1="0.78" y1="0" x2="0.22" y2="1">
                <stop offset="0%" stopColor="white" stopOpacity="1" />
                <stop offset="72%" stopColor="white" stopOpacity="0.78" />
                <stop offset="100%" stopColor="white" stopOpacity="0.04" />
              </linearGradient>
              <mask id="lamp-cone-mask">
                <polygon points="274,104 316,120 264,254 44,244" fill="url(#lamp-cone-mask-grad)" />
              </mask>

              {/* Brass & ceramic halftone shading patterns */}
              <pattern
                id="brass-halftone"
                width="3.8"
                height="3.8"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="1.9" cy="1.9" r="0.88" fill="#1F3D2B" opacity="0.34" />
              </pattern>
              <pattern
                id="mug-halftone"
                width="4"
                height="4"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="0.95" fill="#102117" opacity="0.45" />
              </pattern>
            </defs>

            {/* PLANE 4: Diagonal Stippled Peach-Gold Light Cone (toggled smoothly by lampOn) */}
            <g
              data-testid="studio-lamp-cone"
              style={{
                opacity: lampOn ? 1 : 0,
                transform: `translate3d(${(glowOffset.tx - propsOffset.tx).toFixed(2)}px, ${(glowOffset.ty - propsOffset.ty).toFixed(2)}px, 0)`,
                transition: reducedMotion
                  ? 'opacity 180ms ease'
                  : 'opacity 240ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 260ms cubic-bezier(0.2, 0.8, 0.2, 1)',
              }}
            >
              <g className={lampOn ? 'studio-lamp-breathe' : ''}>
                {/* Soft peach-gold warm wash inside cone */}
                <polygon
                  points="274,104 316,120 264,254 44,244"
                  fill="url(#lamp-cone-fade)"
                  opacity="0.48"
                />
                {/* Authentic risograph halftone dot texture inside cone */}
                <rect
                  x="30"
                  y="98"
                  width="300"
                  height="168"
                  fill="url(#lamp-cone-dots)"
                  mask="url(#lamp-cone-mask)"
                  opacity="0.92"
                />
                {/* Warm bounce reflection across the timber sill below notebooks & mug */}
                <ellipse
                  cx="166"
                  cy="248"
                  rx="116"
                  ry="16"
                  fill="#F0C287"
                  opacity="0.22"
                />
              </g>
            </g>

            {/* Cast shadows on the green windowsill beneath desk props */}
            <polygon points="48,256 178,246 218,266 96,274" fill="#102117" opacity="0.54" />
            <ellipse cx="264" cy="267" rx="34" ry="8" fill="#102117" opacity="0.55" />
            <ellipse cx="366" cy="252" rx="44" ry="9" fill="#102117" opacity="0.56" />

            {/* STACKED LINEN NOTEBOOKS (two offset hardcover notebooks in isometric perspective) */}
            <g>
              {/* Bottom notebook */}
              <polygon
                points="52,238 148,225 202,248 108,263"
                fill="#EAE0CE"
                stroke="#152B1E"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Bottom notebook spine (left angled face) */}
              <polygon
                points="52,238 108,263 108,274 52,248"
                fill="#D4C7B0"
                stroke="#152B1E"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Bottom notebook page block (right front face) */}
              <polygon
                points="108,263 202,248 202,258 108,274"
                fill="#F6EEDB"
                stroke="#152B1E"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Fine page lines on bottom notebook */}
              <line x1="112" y1="267" x2="198" y2="253" stroke="#1F3D2B" strokeWidth="0.9" opacity="0.55" />
              <line x1="112" y1="270.5" x2="198" y2="256" stroke="#1F3D2B" strokeWidth="0.9" opacity="0.55" />

              {/* Top notebook (slightly rotated/offset) */}
              <polygon
                points="64,218 158,208 212,234 114,246"
                fill={lampOn ? '#FAF3E4' : '#F2E9D7'}
                stroke="#152B1E"
                strokeWidth="2.1"
                strokeLinejoin="round"
                style={{ transition: 'fill 220ms ease' }}
              />
              {/* Subtle warm light tint on top cover when lamp is ON */}
              <polygon
                points="64,218 158,208 212,234 114,246"
                fill="#F0C287"
                opacity={lampOn ? 0.16 : 0}
                style={{ transition: 'opacity 220ms ease' }}
              />
              {/* Top notebook spine (left angled face) */}
              <polygon
                points="64,218 114,246 114,257 64,228"
                fill="#DDD2BC"
                stroke="#152B1E"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Top notebook page block (front right face) */}
              <polygon
                points="114,246 212,234 212,244 114,257"
                fill="#F6EEDB"
                stroke="#152B1E"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Page lines on top notebook */}
              <line x1="118" y1="250" x2="208" y2="238.5" stroke="#1F3D2B" strokeWidth="0.95" opacity="0.6" />
              <line x1="118" y1="253.5" x2="208" y2="241.5" stroke="#1F3D2B" strokeWidth="0.95" opacity="0.6" />
              {/* Embossed blind-deboss spine crease */}
              <line x1="72" y1="217.5" x2="122" y2="245" stroke="#1F3D2B" strokeWidth="0.9" opacity="0.32" />
            </g>

            {/* STEAMING DEEP FOREST-GREEN CERAMIC MUG WITH CREAM RIM */}
            <g>
              {/* Rising stippled halftone steam wisps */}
              <g fill="none" strokeLinecap="round">
                <path
                  d="M 252 204 Q 246 190 254 178 T 250 156"
                  stroke="#546A5B"
                  strokeWidth="1.6"
                  strokeDasharray="2.5 3.5"
                  className="studio-mug-steam"
                  style={{ animationDelay: '0s' }}
                />
                <path
                  d="M 263 202 Q 270 186 261 172 T 266 148"
                  stroke={lampOn ? '#D99E61' : '#546A5B'}
                  strokeWidth="1.7"
                  strokeDasharray="3 3.5"
                  className="studio-mug-steam"
                  style={{ animationDelay: '1.6s', transition: 'stroke 240ms ease' }}
                />
                <path
                  d="M 272 206 Q 278 193 271 180 T 275 162"
                  stroke="#546A5B"
                  strokeWidth="1.35"
                  strokeDasharray="2 3.5"
                  className="studio-mug-steam"
                  style={{ animationDelay: '3.1s' }}
                />
              </g>

              {/* Mug handle */}
              <path
                d="M 284 224 C 304 222, 305 251, 283 253"
                fill="none"
                stroke="#152B1E"
                strokeWidth="7.5"
                strokeLinecap="round"
              />
              <path
                d="M 284 224 C 304 222, 305 251, 283 253"
                fill="none"
                stroke="#294D37"
                strokeWidth="3.8"
                strokeLinecap="round"
              />

              {/* Mug ceramic body */}
              <path
                d="M 239 216 L 239 258 C 239 266, 287 266, 287 258 L 287 216 Z"
                fill="#294D37"
                stroke="#152B1E"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              {/* Right side halftone shading on mug */}
              <path
                d="M 266 216 L 266 264 C 276 264, 287 262, 287 258 L 287 216 Z"
                fill="url(#mug-halftone)"
              />

              {/* Signature dipped warm cream top band */}
              <path
                d="M 239 216 L 239 227 C 253 233, 273 233, 287 227 L 287 216 Z"
                fill="#F6EEDB"
                stroke="#152B1E"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Mug rim ellipse & dark coffee inside */}
              <ellipse
                cx="263"
                cy="216"
                rx="24"
                ry="6.8"
                fill="#F6EEDB"
                stroke="#152B1E"
                strokeWidth="2"
              />
              <ellipse cx="263" cy="216.3" rx="19" ry="4.2" fill="#1A3525" />
            </g>

            {/* TURNED-BRASS DESK LAMP */}
            <g>
              {/* Circular brass base (bottom thickness + top disc) */}
              <path
                d="M 326 238 L 326 247 C 326 254, 404 254, 404 247 L 404 238 Z"
                fill="#C7995B"
                stroke="#152B1E"
                strokeWidth="2.1"
              />
              <ellipse
                cx="365"
                cy="238"
                rx="39"
                ry="8.2"
                fill="#E8B87D"
                stroke="#152B1E"
                strokeWidth="2.1"
              />
              {/* Base halftone right shadow + specular left highlight */}
              <path
                d="M 378 231 C 394 233, 404 236, 404 238 L 404 247 C 404 250, 392 252, 378 252 Z"
                fill="url(#brass-halftone)"
              />
              <path
                d="M 336 237 Q 348 234 362 235"
                fill="none"
                stroke="#FAF3E4"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.7"
              />

              {/* Stem collar socket */}
              <rect
                x="360"
                y="228"
                width="10"
                height="9"
                rx="2"
                fill="#D9A86A"
                stroke="#152B1E"
                strokeWidth="1.8"
              />

              {/* Slender vertical tubular brass stem + 90-deg curved elbow */}
              <path
                d="M 365 229 L 365 95 Q 365 76 346 76 L 318 76"
                fill="none"
                stroke="#152B1E"
                strokeWidth="8.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 365 229 L 365 95 Q 365 76 346 76 L 318 76"
                fill="none"
                stroke="#E4B374"
                strokeWidth="4.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Crisp specular highlight along inner stem edge */}
              <path
                d="M 363.6 226 L 363.6 95 Q 363.6 77.6 346 77.6 L 320 77.6"
                fill="none"
                stroke="#FAF3E4"
                strokeWidth="1.15"
                strokeLinecap="round"
                opacity="0.72"
              />

              {/* Joint bracket connecting elbow to angled lamp head */}
              <rect
                x="312"
                y="72"
                width="10"
                height="8"
                rx="2"
                fill="#C7995B"
                stroke="#152B1E"
                strokeWidth="1.8"
              />

              {/* Angled stepped cylindrical brass lamp head */}
              <g transform="translate(298, 92) rotate(22)">
                {/* Upper narrow cap cylinder */}
                <path
                  d="M -11 -42 C -11 -45, 11 -45, 11 -42 L 11 -16 L -11 -16 Z"
                  fill="#E4B374"
                  stroke="#152B1E"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                {/* Top rotary switch finial */}
                <rect
                  x="-3.5"
                  y="-48"
                  width="7"
                  height="5"
                  rx="1.5"
                  fill={lampOn ? '#F0C287' : '#8C9688'}
                  stroke="#152B1E"
                  strokeWidth="1.6"
                  style={{ transition: 'fill 200ms ease' }}
                />
                {/* Halftone shading on right half of cap */}
                <path d="M 2 -43 L 11 -42 L 11 -16 L 2 -16 Z" fill="url(#brass-halftone)" />

                {/* Main flared shade cylinder */}
                <path
                  d="M -21 -16 C -21 -20, 21 -20, 21 -16 L 23 16 C 23 21, -23 21, -23 16 Z"
                  fill="#E8B87D"
                  stroke="#152B1E"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                {/* Right-side halftone shading on main shade */}
                <path
                  d="M 4 -18 C 14 -18, 21 -17, 21 -16 L 23 16 C 23 19, 14 20, 4 20 Z"
                  fill="url(#brass-halftone)"
                />
                {/* Specular cream highlight on left side of brass shade */}
                <line
                  x1="-13"
                  y1="-14"
                  x2="-14.5"
                  y2="13"
                  stroke="#FAF3E4"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  opacity="0.72"
                />

                {/* Lamp mouth underside & glowing bulb */}
                <ellipse
                  cx="0"
                  cy="17"
                  rx="22"
                  ry="5.8"
                  fill={lampOn ? '#FFF6DD' : '#3A5344'}
                  stroke="#152B1E"
                  strokeWidth="2"
                  style={{ transition: 'fill 220ms ease' }}
                />
                <ellipse
                  cx="0"
                  cy="17.5"
                  rx="11"
                  ry="3.4"
                  fill={lampOn ? '#FFE6AE' : '#263D30'}
                  opacity={lampOn ? 1 : 0.75}
                  style={{ transition: 'fill 220ms ease' }}
                />
              </g>
            </g>
          </svg>

          {/* Accessible interactive hit zone directly over the brass desk lamp */}
          <motion.button
            type="button"
            onClick={onToggleLamp}
            aria-pressed={lampOn}
            aria-label={
              lampOn ? 'Turn studio desk lamp off' : 'Turn studio desk lamp on'
            }
            title={lampOn ? 'Click to switch lamp off' : 'Click to switch lamp on'}
            whileTap={{ scale: 0.94 }}
            transition={TIDEWELL_SPRINGS.snappy}
            className="pointer-events-auto group absolute right-[6%] top-[14%] flex h-[38%] w-[30%] min-h-[48px] min-w-[48px] cursor-pointer items-end justify-center rounded-full border-0 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
          >
            <span className="font-data mb-1 rounded-full bg-[rgba(31,61,43,0.9)] px-2.5 py-0.5 text-[10px] tracking-[0.04em] text-[var(--paper-hero)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              {lampOn ? 'Lamp on' : 'Lamp off'}
            </span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
