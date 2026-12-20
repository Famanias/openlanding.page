'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, Check, Plus } from 'lucide-react';
import {
  GLAZE_FALLBACK_PLATE_MAP,
  GLAZE_OPTIONS,
  GROUT_OPTIONS,
  SHAPE_OPTIONS,
  type GlazeId,
  type GroutId,
  type SampleSwatch,
  type ShapeId,
  type TileScopeLot,
  type VariationLevel,
} from '../../data/caleraData';
import {
  calculateTileScope,
  formatCurrency,
  isGroutReleaseWarningActive,
} from '../../lib/caleraCalc';
import {
  DigitTick,
  KILN_EASE,
  MaskLineReveal,
} from './KilnMotion';

interface SpecifierBenchProps {
  mediaMap: Record<string, string>;
  shapeId: ShapeId;
  glazeId: GlazeId;
  variation: VariationLevel;
  groutId: GroutId;
  widthFt: string;
  heightFt: string;
  swatches: SampleSwatch[];
  onChangeShape: (id: ShapeId) => void;
  onChangeGlaze: (id: GlazeId) => void;
  onChangeVariation: (level: VariationLevel) => void;
  onChangeGrout: (id: GroutId) => void;
  onChangeWidth: (value: string) => void;
  onChangeHeight: (value: string) => void;
  onAddScope: (lot: TileScopeLot) => void;
  onAddSample: (swatch: SampleSwatch) => void;
  onAddGroutRelease: () => void;
}

const VARIATION_LABELS: Record<VariationLevel, string> = {
  1: 'V1 Uniform',
  2: 'V2 Slight',
  3: 'V3 Moderate',
  4: 'V4 High drift',
};

function pseudoRandom(seed: number): number {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function readToken(styles: CSSStyleDeclaration, name: string): string {
  return styles.getPropertyValue(name).trim();
}

function drawTilePath(
  ctx: CanvasRenderingContext2D,
  shape: ShapeId,
  cx: number,
  cy: number,
  w: number,
  h: number
) {
  ctx.beginPath();
  if (shape === 'field-3x6' || shape === 'field-2x8') {
    const hw = w / 2;
    const hh = h / 2;
    ctx.roundRect(cx - hw, cy - hh, w, h, 2.5);
  } else if (shape === 'hex-3') {
    const r = Math.min(w, h) * 0.52;
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      const px = cx + r * Math.cos(a);
      const py = cy + r * Math.sin(a);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  } else if (shape === 'ogee-drop') {
    const hw = w * 0.48;
    const hh = h * 0.56;
    ctx.moveTo(cx, cy - hh);
    ctx.bezierCurveTo(cx + hw * 0.5, cy - hh * 0.34, cx + hw, cy - hh * 0.34, cx + hw, cy);
    ctx.bezierCurveTo(cx + hw, cy + hh * 0.52, cx + hw * 0.44, cy + hh * 0.84, cx, cy + hh);
    ctx.bezierCurveTo(cx - hw * 0.44, cy + hh * 0.84, cx - hw, cy + hh * 0.52, cx - hw, cy);
    ctx.bezierCurveTo(cx - hw, cy - hh * 0.34, cx - hw * 0.5, cy - hh * 0.34, cx, cy - hh);
    ctx.closePath();
  } else if (shape === 'star-cross') {
    const outer = Math.min(w, h) * 0.49;
    const inner = outer * 0.48;
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI / 4) * i - Math.PI / 8;
      const ox = cx + outer * Math.cos(a);
      const oy = cy + outer * Math.sin(a);
      const b = a + Math.PI / 8;
      const ix = cx + inner * Math.cos(b);
      const iy = cy + inner * Math.sin(b);
      if (i === 0) ctx.moveTo(ox, oy);
      else ctx.lineTo(ox, oy);
      ctx.lineTo(ix, iy);
    }
    ctx.closePath();
  } else {
    const hw = w * 0.44;
    const hh = h * 0.52;
    ctx.moveTo(cx - hw, cy - hh * 0.68);
    ctx.lineTo(cx, cy - hh);
    ctx.lineTo(cx + hw, cy - hh * 0.68);
    ctx.lineTo(cx + hw * 0.66, cy);
    ctx.lineTo(cx + hw, cy + hh * 0.68);
    ctx.lineTo(cx, cy + hh);
    ctx.lineTo(cx - hw, cy + hh * 0.68);
    ctx.lineTo(cx - hw * 0.66, cy);
    ctx.closePath();
  }
}

export function SpecifierBench({
  mediaMap,
  shapeId,
  glazeId,
  variation,
  groutId,
  widthFt,
  heightFt,
  swatches,
  onChangeShape,
  onChangeGlaze,
  onChangeVariation,
  onChangeGrout,
  onChangeWidth,
  onChangeHeight,
  onAddScope,
  onAddSample,
  onAddGroutRelease,
}: SpecifierBenchProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const shape = useMemo(
    () => SHAPE_OPTIONS.find((item) => item.id === shapeId) ?? SHAPE_OPTIONS[0],
    [shapeId]
  );
  const glaze = useMemo(
    () => GLAZE_OPTIONS.find((item) => item.id === glazeId) ?? GLAZE_OPTIONS[0],
    [glazeId]
  );
  const grout = useMemo(
    () => GROUT_OPTIONS.find((item) => item.id === groutId) ?? GROUT_OPTIONS[0],
    [groutId]
  );

  const parsedW = parseFloat(widthFt);
  const parsedH = parseFloat(heightFt);
  const calc = useMemo(
    () => calculateTileScope(shapeId, glazeId, parsedW, parsedH),
    [shapeId, glazeId, parsedW, parsedH]
  );

  const showGroutWarning = isGroutReleaseWarningActive(glazeId, groutId);
  const currentSwatchId = `swatch-${glazeId}-${shapeId}`;
  const isSampleInBox = swatches.some(
    (item) => item.id === currentSwatchId || (item.glazeId === glazeId && item.shapeLabel === shape.label)
  );

  const fallbackPlateId = GLAZE_FALLBACK_PLATE_MAP[glazeId];
  const photoSrc =
    mediaMap[`spec-glaze-${glazeId}`] ||
    (fallbackPlateId ? mediaMap[fallbackPlateId] : undefined);

  useEffect(() => {
    if (photoSrc) return;
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!canvas || !frame) return;

    const paint = () => {
      const rect = frame.getBoundingClientRect();
      const cssWidth = Math.max(260, Math.round(rect.width));
      const cssHeight = Math.round(cssWidth * 0.625);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const styles = getComputedStyle(document.documentElement);
      const groutColor = readToken(styles, grout.cssVar);
      const baseColor = readToken(styles, glaze.cssBaseVar);
      const deepColor = readToken(styles, glaze.cssDeepVar);
      const lightColor = readToken(styles, glaze.cssLightVar);
      const bisqueEdge = readToken(styles, '--color-bisque-edge');
      const paperColor = readToken(styles, '--color-paper');
      const inkMuted = readToken(styles, '--color-ink-muted');
      const alabasterColor = readToken(styles, '--color-glaze-alabaster');

      ctx.fillStyle = groutColor;
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      // Draw deterministic 24-tile bond (6 columns x 4 rows)
      const cols = 6;
      const rows = 4;
      const padX = cssWidth * 0.045;
      const padY = cssHeight * 0.07;
      const usableW = cssWidth - padX * 2;
      const usableH = cssHeight - padY * 2;
      const gap = Math.max(4, Math.min(8, cssWidth * 0.01));

      const cellW = (usableW - gap * (cols - 1)) / cols;
      const cellH = (usableH - gap * (rows - 1)) / rows;
      const driftScale = (variation - 1) / 3;
      const isStaggered =
        shapeId === 'field-3x6' ||
        shapeId === 'field-2x8' ||
        shapeId === 'hex-3' ||
        shapeId === 'ogee-drop';

      ctx.save();
      ctx.beginPath();
      ctx.rect(padX * 0.5, padY * 0.6, cssWidth - padX, cssHeight - padY * 1.2);
      ctx.clip();

      const colStart = isStaggered ? -1 : 0;
      const colEnd = isStaggered ? cols + 1 : cols;

      for (let r = 0; r < rows; r++) {
        const stagger =
          shapeId === 'field-3x6' || shapeId === 'field-2x8'
            ? r % 2 === 1
              ? -cellW * 0.5
              : 0
            : shapeId === 'hex-3' || shapeId === 'ogee-drop'
              ? r % 2 === 1
                ? cellW * 0.5
                : 0
              : 0;

        for (let c = colStart; c < colEnd; c++) {
          const seed = r * 17 + (c + 5) * 31 + variation * 7;
          const jitterX = (pseudoRandom(seed + 1) - 0.5) * (1.1 + driftScale * 2.1);
          const jitterY = (pseudoRandom(seed + 2) - 0.5) * (1.2 + driftScale * 2.4);
          const cx = padX + c * (cellW + gap) + cellW / 2 + stagger + jitterX;
          const cy = padY + r * (cellH + gap) + cellH / 2 + jitterY;
          const w = cellW - (shapeId === 'field-2x8' ? 2 : 0);
          const h = shapeId === 'field-2x8' ? cellH * 0.78 : cellH;

          // Extruded 5/16" clay body chamfer shadow edge
          ctx.save();
          drawTilePath(ctx, shapeId, cx + 1.5, cy + 3, w, h);
          ctx.fillStyle = bisqueEdge;
          ctx.fill();
          ctx.restore();

          // Glaze base face
          ctx.save();
          drawTilePath(ctx, shapeId, cx, cy, w, h);
          const toneRoll = pseudoRandom(seed + 5);
          const fillTone =
            variation === 1
              ? baseColor
              : toneRoll < 0.33 * (0.4 + driftScale)
                ? deepColor
                : toneRoll > 1 - 0.36 * (0.4 + driftScale)
                  ? lightColor
                  : baseColor;
          ctx.fillStyle = fillTone;
          ctx.fill();

          // Clip for directional pooling, V1 to V4 kiln drift, and crazing hairlines
          ctx.clip();

          // Kiln drift translucent wash
          if (variation >= 2) {
            const driftAlpha = pseudoRandom(seed + 9) * (0.08 + driftScale * 0.24);
            ctx.globalAlpha = driftAlpha;
            ctx.fillStyle = pseudoRandom(seed + 11) > 0.5 ? deepColor : lightColor;
            ctx.fillRect(cx - w, cy - h, w * 2, h * 2);
          }

          // Subtle directional mineral glaze highlight near upper chamfer
          ctx.globalAlpha = 0.16;
          ctx.fillStyle = paperColor;
          ctx.fillRect(cx - w * 0.5, cy - h * 0.48, w, Math.max(3, h * 0.14));

          // Intentional crazing / crackle hairlines
          if (glaze.isCrazing) {
            ctx.globalAlpha = 0.42;
            ctx.strokeStyle = grout.isDarkContrasting ? groutColor : inkMuted;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            const startX = cx - w * 0.32 + pseudoRandom(seed + 13) * w * 0.2;
            const startY = cy - h * 0.25;
            ctx.moveTo(startX, startY);
            ctx.lineTo(cx + (pseudoRandom(seed + 14) - 0.5) * 14, cy + 4);
            ctx.lineTo(cx + w * 0.28, cy - h * 0.16);
            ctx.moveTo(cx, cy + 2);
            ctx.lineTo(cx + w * 0.14, cy + h * 0.32);
            ctx.stroke();
          }

          ctx.restore();

          // Star & Cross companion cross accent
          if (shapeId === 'star-cross' && c < cols - 1 && r < rows - 1) {
            const crossX = cx + (cellW + gap) / 2;
            const crossY = cy + (cellH + gap) / 2;
            const size = Math.min(w, h) * 0.22;
            ctx.save();
            ctx.translate(crossX, crossY);
            ctx.rotate(Math.PI / 4);
            ctx.fillStyle = alabasterColor;
            ctx.fillRect(-size / 2, -size / 2, size, size);
            ctx.restore();
          }

          // Crisp tile border edge
          ctx.save();
          drawTilePath(ctx, shapeId, cx, cy, w, h);
          ctx.strokeStyle = deepColor;
          ctx.globalAlpha = 0.55;
          ctx.lineWidth = 0.9;
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.restore();
    };

    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(frame);
    return () => ro.disconnect();
  }, [photoSrc, shapeId, glaze, grout, variation]);

  const handleAddScope = () => {
    if (calc.orderableSqFt <= 0) return;
    onAddScope({
      id: `lot-${shapeId}-${glazeId}-${variation}-${groutId}-${calc.orderableSqFt}`,
      shapeId,
      shapeLabel: shape.label,
      glazeId,
      glazeName: glaze.name,
      colorLevelCode: glaze.colorLevelCode,
      variation,
      groutLabel: grout.label,
      widthFt: parsedW,
      heightFt: parsedH,
      netSqFt: calc.netSqFt,
      orderableSqFt: calc.orderableSqFt,
      unitPrice: calc.unitPrice,
      tileSubtotal: calc.tileSubtotal,
      leadTimeLabel: calc.leadTimeLabel,
      isCrazing: glaze.isCrazing,
    });
  };

  return (
    <section
      id="specifier"
      className="surface-dark specifier-section scroll-band"
      aria-labelledby="specifier-heading"
    >
      <div className="container-calera flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 id="specifier-heading">
            <MaskLineReveal lines={['Glaze specifier and area calculator']} />
          </h2>
          <p
            className="prose-limit"
            style={{ color: 'var(--color-dark-ink-secondary)' }}
          >
            Select a glaze and shape to preview the finish and estimate square footage.
          </p>
        </div>

        <div className="specifier-grid">
          {/* Left: Photo-swapped preview or High-DPI 24-tile canvas fallback + DM Mono strip */}
          <div className="flex flex-col gap-4 min-w-0">
            <div
              ref={frameRef}
              className="canvas-frame"
              data-media-source={photoSrc ? 'photo' : 'canvas-fallback'}
            >
              {photoSrc ? (
                <img
                  key={photoSrc}
                  src={photoSrc}
                  alt={`${glaze.name} (${glaze.colorLevelCode}) glazed ceramic tile preview for ${shape.label}`}
                  referrerPolicy="no-referrer"
                  className="specifier-photo"
                  data-testid="specifier-photo"
                  data-shape={shapeId}
                  data-glaze={glazeId}
                  data-variation={`V${variation}`}
                  data-grout={groutId}
                />
              ) : (
                <canvas
                  ref={canvasRef}
                  data-testid="specifier-canvas"
                  data-shape={shapeId}
                  data-glaze={glazeId}
                  data-variation={`V${variation}`}
                  data-grout={groutId}
                  className="specifier-canvas"
                  role="img"
                  aria-label={`Interactive 24-tile elevation preview showing ${shape.label} in ${glaze.name} (${glaze.colorLevelCode}) at ${VARIATION_LABELS[variation]} with ${grout.label} grout`}
                />
              )}
            </div>

            <div
              className="grid grid-cols-3 gap-4 py-3"
              style={{
                borderTop: '1px solid var(--color-rule-dark)',
                borderBottom: '1px solid var(--color-rule-dark)',
              }}
            >
              <div className="flex flex-col gap-1">
                <span
                  className="text-xs"
                  style={{ color: 'var(--color-dark-ink-muted)' }}
                >
                  Color level
                </span>
                <span className="font-mono-tech text-sm">
                  <DigitTick value={glaze.colorLevelCode} />
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span
                  className="text-xs"
                  style={{ color: 'var(--color-dark-ink-muted)' }}
                >
                  Variation
                </span>
                <span className="font-mono-tech text-sm">
                  <DigitTick value={`V${variation}`} />
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span
                  className="text-xs"
                  style={{ color: 'var(--color-dark-ink-muted)' }}
                >
                  Firing
                </span>
                <span className="font-mono-tech text-sm">
                  2,185 °F Cone 5
                </span>
              </div>
            </div>

            <div role="status" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                {showGroutWarning ? (
                  <motion.div
                    key="grout-warning"
                    className="grout-warning"
                    data-testid="grout-release-warning"
                    initial={{ opacity: 0, y: -6, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.99 }}
                    transition={{ duration: 0.26, ease: KILN_EASE }}
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        style={{ flexShrink: 0, marginTop: '0.2rem' }}
                      />
                      <p className="text-sm leading-relaxed">
                        Crazing glaze paired with dark grout. Use non-contrasting
                        mortar or apply Grout Release Sealer ($42/qt) before
                        grouting to prevent pigment staining.
                      </p>
                    </div>
                    <div>
                      <button
                        type="button"
                        className="btn btn-outline-dark btn-sm"
                        onClick={onAddGroutRelease}
                      >
                        <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
                        <span>Add Grout Release</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.p
                    key={`summary-${glaze.id}`}
                    className="text-sm"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: KILN_EASE }}
                    style={{ color: 'var(--color-dark-ink-muted)' }}
                  >
                    {glaze.summary}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Interactive Controls & Live Sq.-Ft. Calculator */}
          <div className="flex flex-col gap-5 min-w-0">
            <fieldset className="flex flex-col gap-2 border-0 p-0 m-0">
              <legend className="field-label-dark mb-1">Tile shape</legend>
              <div className="flex flex-wrap gap-2">
                {SHAPE_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={shapeId === item.id}
                    className="spec-choice-btn"
                    onClick={() => onChangeShape(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-2 border-0 p-0 m-0">
              <legend className="field-label-dark mb-1">
                Glaze and color level
              </legend>
              <div className="flex flex-wrap gap-2">
                {GLAZE_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={glazeId === item.id}
                    className="spec-choice-btn"
                    onClick={() => onChangeGlaze(item.id)}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: '0.75rem',
                        height: '0.75rem',
                        borderRadius: '0.125rem',
                        backgroundColor: `var(${item.cssBaseVar})`,
                        border: '1px solid var(--color-border-control-dark)',
                        flexShrink: 0,
                      }}
                    />
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="variation-slider" className="field-label-dark">
                  Variation intensity
                </label>
                <span
                  className="font-mono-tech text-xs"
                  style={{ color: 'var(--color-dark-ink-secondary)' }}
                >
                  {VARIATION_LABELS[variation]}
                </span>
              </div>
              <input
                id="variation-slider"
                type="range"
                min={1}
                max={4}
                step={1}
                value={variation}
                onChange={(event) =>
                  onChangeVariation(Number(event.target.value) as VariationLevel)
                }
                className="variation-range"
              />
            </div>

            <fieldset className="flex flex-col gap-2 border-0 p-0 m-0">
              <legend className="field-label-dark mb-1">Grout mortar</legend>
              <div className="flex flex-wrap gap-2">
                {GROUT_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={groutId === item.id}
                    className="spec-choice-btn"
                    onClick={() => onChangeGrout(item.id)}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: '0.75rem',
                        height: '0.75rem',
                        borderRadius: '0.125rem',
                        backgroundColor: `var(${item.cssVar})`,
                        border: '1px solid var(--color-border-control-dark)',
                        flexShrink: 0,
                      }}
                    />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-2 gap-3">
              <div className="field-group">
                <label htmlFor="wall-width-ft" className="field-label-dark">
                  Wall width (ft)
                </label>
                <input
                  id="wall-width-ft"
                  type="number"
                  min={0}
                  step={0.5}
                  value={widthFt}
                  onChange={(event) => onChangeWidth(event.target.value)}
                  className="field-input-dark tabular"
                />
              </div>
              <div className="field-group">
                <label htmlFor="wall-height-ft" className="field-label-dark">
                  Wall height (ft)
                </label>
                <input
                  id="wall-height-ft"
                  type="number"
                  min={0}
                  step={0.5}
                  value={heightFt}
                  onChange={(event) => onChangeHeight(event.target.value)}
                  className="field-input-dark tabular"
                />
              </div>
            </div>

            <div
              className="flex flex-col gap-2 py-4"
              aria-live="polite"
              style={{
                borderTop: '1px solid var(--color-rule-dark)',
                borderBottom: '1px solid var(--color-rule-dark)',
              }}
            >
              <div className="flex items-center justify-between text-sm">
                <span style={{ color: 'var(--color-dark-ink-secondary)' }}>
                  Net area
                </span>
                <span className="tabular">
                  <DigitTick value={`${calc.netSqFt} sq ft`} />
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span style={{ color: 'var(--color-dark-ink-secondary)' }}>
                  +15% handmade overage
                </span>
                <span className="tabular">
                  <DigitTick value={`${calc.overageSqFt} sq ft`} />
                </span>
              </div>
              <div className="flex items-center justify-between text-sm font-medium">
                <span>Orderable sq ft</span>
                <span className="tabular" data-testid="spec-orderable-sqft">
                  <DigitTick value={`${calc.orderableSqFt} sq ft`} />
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span style={{ color: 'var(--color-dark-ink-secondary)' }}>
                  Unit rate ({glaze.colorLevelCode})
                </span>
                <span className="tabular">
                  <DigitTick value={`${formatCurrency(calc.unitPrice)}/sq ft`} />
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span style={{ color: 'var(--color-dark-ink-secondary)' }}>
                  Small-batch setup fee
                </span>
                <span className="tabular" data-testid="spec-setup-fee">
                  <DigitTick
                    value={
                      calc.smallBatchFee > 0
                        ? `+${formatCurrency(calc.smallBatchFee)}`
                        : '$0'
                    }
                  />
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span style={{ color: 'var(--color-dark-ink-secondary)' }}>
                  Lead time
                </span>
                <span>{calc.leadTimeLabel}</span>
              </div>
              <div
                className="flex items-center justify-between pt-2 mt-1 text-base font-medium"
                style={{ borderTop: '1px solid var(--color-rule-dark)' }}
              >
                <span>Estimated tile total</span>
                <span className="tabular" data-testid="spec-estimated-total">
                  <DigitTick value={formatCurrency(calc.estimatedTotal)} />
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="btn btn-primary-dark btn-lg"
                onClick={handleAddScope}
                disabled={calc.orderableSqFt <= 0}
              >
                Add scope to bag
              </button>
              <button
                type="button"
                className="btn btn-outline-dark btn-lg"
                onClick={() =>
                  onAddSample({
                    id: currentSwatchId,
                    glazeId,
                    glazeName: glaze.name,
                    shapeLabel: shape.label,
                    colorLevelCode: glaze.colorLevelCode,
                  })
                }
              >
                {isSampleInBox && (
                  <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                )}
                <span>{isSampleInBox ? 'In box' : 'Add $3 sample'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
