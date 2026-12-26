'use client';

import { useEffect, useRef } from 'react';
import {
  BOOT_BUILDS,
  LEATHERS,
  LIFECYCLE_STAGES,
  type BuildId,
  type LastId,
} from '../../data/latahData';

interface StitchdownCanvasProps {
  buildId: BuildId;
  lastId: LastId;
  lifecycleIndex: number;
}

interface PaletteTokens {
  dark: string;
  dark2: string;
  darkInk: string;
  darkInkSecondary: string;
  darkInkMuted: string;
  ruleDark: string;
  accentOnDark: string;
  insole: string;
  midsole: string;
  shank: string;
  brass: string;
  honey: string;
  errorDark: string;
  upperHide: string;
  bodyFont: string;
  monoFont: string;
}

function readPaletteTokens(hideTokenVar: string): PaletteTokens {
  const styles = getComputedStyle(document.documentElement);
  const read = (name: string) => styles.getPropertyValue(name).trim();
  return {
    dark: read('--color-dark'),
    dark2: read('--color-dark-2'),
    darkInk: read('--color-dark-ink'),
    darkInkSecondary: read('--color-dark-ink-secondary'),
    darkInkMuted: read('--color-dark-ink-muted'),
    ruleDark: read('--color-rule-dark'),
    accentOnDark: read('--color-accent-on-dark'),
    insole: read('--color-stack-insole'),
    midsole: read('--color-stack-midsole'),
    shank: read('--color-stack-shank'),
    brass: read('--color-stack-brass'),
    honey: read('--color-stack-honey'),
    errorDark: read('--color-error-dark'),
    upperHide: read(hideTokenVar),
    bodyFont: read('--font-body'),
    monoFont: read('--font-mono'),
  };
}

function drawStitchdownStack(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  buildId: BuildId,
  lastId: LastId,
  lifecycleIndex: number,
  tokens: PaletteTokens,
) {
  const stage = LIFECYCLE_STAGES[lifecycleIndex] ?? LIFECYCLE_STAGES[0];
  const build = BOOT_BUILDS.find((b) => b.id === buildId) ?? BOOT_BUILDS[0];
  const isHighArch = lastId === '55';

  ctx.clearRect(0, 0, width, height);

  // Dark cobbler bench backdrop
  ctx.fillStyle = tokens.dark2;
  ctx.fillRect(0, 0, width, height);

  // Subtle vertical drafting guide lines
  ctx.strokeStyle = tokens.ruleDark;
  ctx.lineWidth = 1;
  const cols = [0.1, 0.3, 0.5, 0.7, 0.9];
  for (const frac of cols) {
    const gx = Math.round(width * frac) + 0.5;
    ctx.beginPath();
    ctx.moveTo(gx, height * 0.08);
    ctx.lineTo(gx, height * 0.88);
    ctx.stroke();
  }

  // Ground datum line
  const groundY = height * 0.82;
  ctx.strokeStyle = tokens.darkInkMuted;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width * 0.06, groundY);
  ctx.lineTo(width * 0.94, groundY);
  ctx.stroke();

  // Geometry coordinates
  const heelX = width * 0.14;
  const heelEndX = width * 0.33;
  const archPeakX = width * 0.45;
  const ballX = width * 0.68;
  const toeX = width * 0.85;

  const archLift = isHighArch ? height * 0.095 : height * 0.045;
  const heelHeight = isHighArch ? height * 0.135 : height * 0.082;
  const shaftTopY =
    build.shaftHeight === '12″'
      ? height * 0.1
      : build.shaftHeight === '10″'
        ? height * 0.13
        : build.shaftHeight === '8″'
          ? height * 0.2
          : height * 0.28;

  const baseMidsoleY = groundY - heelHeight;
  const forefootMidsoleY = groundY - height * 0.055;
  const archMidsoleY = baseMidsoleY - archLift * 0.35;

  // 1. 7 to 8 oz Upper Hide cutaway
  ctx.fillStyle = tokens.upperHide;
  ctx.strokeStyle = tokens.darkInk;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(heelX + width * 0.015, shaftTopY);
  ctx.lineTo(heelEndX + width * 0.05, shaftTopY + height * 0.02);
  ctx.lineTo(archPeakX + width * 0.02, height * 0.44);
  ctx.bezierCurveTo(
    width * 0.58,
    height * 0.49,
    width * 0.74,
    height * 0.52,
    toeX - width * 0.01,
    forefootMidsoleY - height * 0.12,
  );
  ctx.quadraticCurveTo(toeX + width * 0.02, forefootMidsoleY - height * 0.05, toeX, forefootMidsoleY - height * 0.035);
  ctx.lineTo(ballX, forefootMidsoleY - height * 0.035);
  ctx.quadraticCurveTo(archPeakX, archMidsoleY - height * 0.04, heelX, baseMidsoleY - height * 0.035);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Solid-brass #9 speed hooks on quarter (or twin roller buckles for 12" pull-on engineer)
  if (build.id === 'station') {
    ctx.fillStyle = tokens.brass;
    ctx.fillRect(heelEndX - width * 0.02, shaftTopY + height * 0.06, width * 0.055, height * 0.028);
    ctx.fillRect(heelEndX - width * 0.01, height * 0.48, width * 0.06, height * 0.028);
  } else {
    const hookCount = build.shaftHeight === '10″' ? 5 : build.shaftHeight === '8″' ? 4 : 3;
    ctx.fillStyle = tokens.brass;
    for (let i = 0; i < hookCount; i += 1) {
      const hx = heelEndX + width * 0.02 + i * (width * 0.008);
      const hy = shaftTopY + height * 0.065 + i * (height * 0.06);
      ctx.beginPath();
      ctx.arc(hx, hy, Math.max(2.5, width * 0.0055), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. 5 mm Oak-Bark Vegetable-Tanned Insole (molds downward into custom footprint pocket over 100 hours)
  const insoleThickness = height * 0.034;
  const pocketDip = stage.insoleDepthRatio * height * 0.022;

  ctx.fillStyle = tokens.insole;
  ctx.strokeStyle = tokens.darkInk;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(heelX, baseMidsoleY - insoleThickness);
  ctx.quadraticCurveTo(
    archPeakX,
    archMidsoleY - insoleThickness + pocketDip * 0.4,
    ballX,
    forefootMidsoleY - insoleThickness + pocketDip,
  );
  ctx.lineTo(toeX, forefootMidsoleY - insoleThickness);
  ctx.lineTo(toeX, forefootMidsoleY);
  ctx.lineTo(ballX, forefootMidsoleY);
  ctx.quadraticCurveTo(archPeakX, archMidsoleY, heelX, baseMidsoleY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Custom molded pocket highlight when broken in
  if (stage.insoleDepthRatio > 0.25) {
    ctx.strokeStyle = tokens.accentOnDark;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(heelX + width * 0.04, baseMidsoleY - insoleThickness + pocketDip * 0.4);
    ctx.quadraticCurveTo(
      archPeakX,
      archMidsoleY - insoleThickness + pocketDip * 0.8,
      ballX + width * 0.04,
      forefootMidsoleY - insoleThickness + pocketDip,
    );
    ctx.stroke();
  }

  // 3. 11-Iron Leather Midsole
  const midsoleThickness = height * 0.038;
  ctx.fillStyle = tokens.midsole;
  ctx.strokeStyle = tokens.darkInk;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(heelX, baseMidsoleY);
  ctx.quadraticCurveTo(archPeakX, archMidsoleY, ballX, forefootMidsoleY);
  ctx.lineTo(toeX, forefootMidsoleY);
  ctx.lineTo(toeX, forefootMidsoleY + midsoleThickness);
  ctx.lineTo(ballX, forefootMidsoleY + midsoleThickness);
  ctx.quadraticCurveTo(archPeakX, archMidsoleY + midsoleThickness, heelX, baseMidsoleY + midsoleThickness);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 4. Tempered Steel Shank nestled under arch waist
  ctx.fillStyle = tokens.shank;
  ctx.strokeStyle = tokens.darkInk;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(heelEndX - width * 0.03, baseMidsoleY + midsoleThickness * 0.9);
  ctx.quadraticCurveTo(
    archPeakX,
    archMidsoleY + midsoleThickness * 0.95,
    ballX - width * 0.07,
    forefootMidsoleY + midsoleThickness * 0.85,
  );
  ctx.lineTo(ballX - width * 0.07, forefootMidsoleY + midsoleThickness * 1.45);
  ctx.quadraticCurveTo(
    archPeakX,
    archMidsoleY + midsoleThickness * 1.55,
    heelEndX - width * 0.03,
    baseMidsoleY + midsoleThickness * 1.5,
  );
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 5. Stacked Leather Heel + Vibram Lug Outsole
  ctx.fillStyle = tokens.midsole;
  ctx.strokeStyle = tokens.darkInk;
  ctx.lineWidth = 1.2;
  const heelTopY = baseMidsoleY + midsoleThickness;
  const heelBottomY = groundY - height * 0.022;
  const heelTaper = isHighArch ? width * 0.026 : width * 0.004;
  ctx.beginPath();
  ctx.moveTo(heelX, heelTopY);
  ctx.lineTo(heelEndX, heelTopY);
  ctx.lineTo(heelEndX - heelTaper, heelBottomY);
  ctx.lineTo(heelX + heelTaper * 0.4, heelBottomY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Horizontal stacked leather lift lines
  const liftRows = isHighArch ? 4 : 2;
  ctx.strokeStyle = tokens.dark;
  ctx.lineWidth = 1;
  for (let r = 1; r < liftRows; r += 1) {
    const ly = heelTopY + ((heelBottomY - heelTopY) * r) / liftRows;
    ctx.beginPath();
    ctx.moveTo(heelX + heelTaper * 0.2, ly);
    ctx.lineTo(heelEndX - (heelTaper * r) / liftRows, ly);
    ctx.stroke();
  }

  // Vibram outsole + heel cap (wearing down slightly at Year 01, crisp on resole/rebuild)
  const outsoleColor =
    build.id === 'hotshot'
      ? tokens.errorDark
      : build.defaultOutsole === '2021-wedge'
        ? tokens.insole
        : build.defaultOutsole === 'v100-honey' || stage.isResoled || stage.isRebuilt
          ? tokens.honey
          : tokens.dark;
  ctx.fillStyle = outsoleColor;
  ctx.strokeStyle = tokens.darkInk;
  ctx.lineWidth = 1.1;

  // Heel top lift
  ctx.fillRect(heelX + heelTaper * 0.4, heelBottomY, heelEndX - heelX - heelTaper * 1.4, groundY - heelBottomY);
  ctx.strokeRect(heelX + heelTaper * 0.4, heelBottomY, heelEndX - heelX - heelTaper * 1.4, groundY - heelBottomY);

  // Forefoot Vibram lugs
  const lugCount = build.id === 'falcon' ? 8 : 6;
  const lugStartX = ballX - width * 0.14;
  const lugSpan = toeX - lugStartX;
  const lugDepth = height * 0.024 * (1 - stage.lugWearRatio * 0.65);
  const soleBaseY = forefootMidsoleY + midsoleThickness;

  ctx.beginPath();
  ctx.moveTo(heelEndX - width * 0.01, heelTopY);
  ctx.quadraticCurveTo(archPeakX, archMidsoleY + midsoleThickness + height * 0.015, lugStartX, soleBaseY);
  ctx.lineTo(toeX, soleBaseY);
  ctx.lineTo(toeX, soleBaseY + height * 0.016);
  for (let i = lugCount - 1; i >= 0; i -= 1) {
    const lx2 = lugStartX + ((i + 0.85) * lugSpan) / lugCount;
    const lx1 = lugStartX + ((i + 0.15) * lugSpan) / lugCount;
    ctx.lineTo(lx2, soleBaseY + height * 0.016);
    ctx.lineTo(lx2, soleBaseY + height * 0.016 + lugDepth);
    ctx.lineTo(lx1, soleBaseY + height * 0.016 + lugDepth);
    ctx.lineTo(lx1, soleBaseY + height * 0.016);
  }
  ctx.lineTo(heelEndX - width * 0.01, heelTopY + height * 0.022);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 270-degree 6 SPI lock-stitch welt dashed highlight
  ctx.save();
  ctx.strokeStyle = tokens.accentOnDark;
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 3]);
  ctx.beginPath();
  ctx.moveTo(heelX, baseMidsoleY + 1);
  ctx.quadraticCurveTo(archPeakX, archMidsoleY + 1, ballX, forefootMidsoleY + 1);
  ctx.lineTo(toeX, forefootMidsoleY + 1);
  ctx.stroke();
  ctx.restore();

  // Crisp technical callout labels
  const labelSize = Math.max(10, Math.round(width * 0.0185));
  ctx.font = `500 ${labelSize}px ${tokens.bodyFont}`;
  ctx.fillStyle = tokens.darkInk;
  ctx.textAlign = 'left';
  ctx.fillText(`${build.name} (${isHighArch ? '55 High-Arch 12°' : 'HNW Moderate-Arch'})`, width * 0.06, height * 0.085);

  ctx.fillStyle = tokens.accentOnDark;
  ctx.textAlign = 'right';
  ctx.fillText(stage.fullLabel, width * 0.94, height * 0.085);

  // Layer legend along bottom datum (measured dynamically so items never collide)
  const legendItems = [
    { label: '7 to 8 oz upper', color: tokens.upperHide },
    { label: '5 mm insole', color: tokens.insole },
    { label: '11-iron midsole', color: tokens.midsole },
    { label: 'Steel shank', color: tokens.shank },
    { label: '270° welt', color: tokens.accentOnDark },
  ];

  const legendFont = Math.max(9.5, Math.min(12, Math.round(width * 0.0165)));
  ctx.font = `400 ${legendFont}px ${tokens.bodyFont}`;
  ctx.textAlign = 'left';
  const swatchSize = 9;
  const swatchGap = 5;
  const itemWidths = legendItems.map((item) => swatchSize + swatchGap + ctx.measureText(item.label).width);
  const totalContentWidth = itemWidths.reduce((sum, w) => sum + w, 0);
  const availableWidth = width * 0.88;
  const betweenGap =
    legendItems.length > 1
      ? Math.max(8, (availableWidth - totalContentWidth) / (legendItems.length - 1))
      : 0;
  const legendY = height * 0.925;

  let cursorX = width * 0.06;
  legendItems.forEach((item, idx) => {
    ctx.fillStyle = item.color;
    ctx.fillRect(cursorX, legendY - 8, swatchSize, swatchSize);
    ctx.fillStyle = tokens.darkInkSecondary;
    ctx.fillText(item.label, cursorX + swatchSize + swatchGap, legendY);
    cursorX += itemWidths[idx] + betweenGap;
  });
}

export function StitchdownCanvas({
  buildId,
  lastId,
  lifecycleIndex,
}: StitchdownCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const build = BOOT_BUILDS.find((b) => b.id === buildId) ?? BOOT_BUILDS[0];
  const stage = LIFECYCLE_STAGES[lifecycleIndex] ?? LIFECYCLE_STAGES[0];
  const leather = LEATHERS[build.defaultLeather];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const tokens = readPaletteTokens(leather.tokenVar);
      drawStitchdownStack(ctx, rect.width, rect.height, buildId, lastId, lifecycleIndex, tokens);
    };

    render();

    const ro = new ResizeObserver(() => {
      render();
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [buildId, lastId, lifecycleIndex, leather.tokenVar]);

  const ariaDesc = `${build.name} five-layer stitchdown cross-section on the ${
    lastId === '55' ? '55 High-Arch 12-degree logger heel' : 'HNW Moderate-Arch block heel'
  } last at ${stage.fullLabel}: ${stage.footbedMold}, ${stage.weltSpec}, ${stage.serviceNote}`;

  return (
    <div className="canvas-frame">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={ariaDesc}
        data-testid="stitchdown-canvas"
        data-build={buildId}
        data-last={lastId}
        data-lifecycle={lifecycleIndex}
        className="stitchdown-canvas"
      />
    </div>
  );
}
