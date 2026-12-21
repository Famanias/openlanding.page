// Architectural illustration layers (B: Distant Skyline, C1/C2: Midground Architecture & Bridges,
// E: Foreground Dark Industrial Framing Structures & Curved Ducts) rendered in vintage screen-printed
// pen-and-ink style matching the exact composition, lighting direction, and architectural richness.

import { IntroProgress } from './introTimeline';
import { clamp, createRng, lerpColor, PALETTE, rgba, SCENE_HEIGHT, SCENE_WIDTH } from './palette';
import {
  drawHorizontalTruss,
  drawIndustrialPipe,
  drawInkedPolygon,
  drawVerticalLatticeTower,
  PrintPatterns,
} from './textures';

/** Helper to draw a stepped skyscraper with sunlit face (toward upper-center sun), shadow flank, antennas, and optional crosshatch */
function drawArchitecturalTower(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  options: {
    baseColor: string;
    litColor: string;
    shadowColor: string;
    inkColor: string;
    inkWidth: number;
    sunOnRight: boolean;
    setbackTop?: boolean;
    spireHeight?: number;
    twinAntenna?: boolean;
    floors?: number;
    hatch?: CanvasPattern | null;
    drawProgress: number;
    fillProgress: number;
  }
): void {
  const {
    baseColor,
    litColor,
    shadowColor,
    inkColor,
    inkWidth,
    sunOnRight,
    setbackTop,
    spireHeight = 0,
    twinAntenna = false,
    floors = 0,
    hatch = null,
    drawProgress,
    fillProgress,
  } = options;

  if (drawProgress <= 0.01) return;

  // Progressive rise from ground during intro construction
  const curH = h * drawProgress;
  const curY = y + (h - curH);
  const sideW = Math.max(4, w * 0.24);

  ctx.save();

  // Fill pass (progressive ink saturation)
  if (fillProgress > 0.01) {
    ctx.save();
    ctx.globalAlpha = fillProgress;

    // Main facade
    ctx.fillStyle = baseColor;
    ctx.fillRect(x, curY, w, curH);

    // Sun-facing bevel strip (edges facing x=960 sun)
    ctx.fillStyle = litColor;
    if (sunOnRight) {
      ctx.fillRect(x + w - sideW, curY, sideW, curH);
    } else {
      ctx.fillRect(x, curY, sideW, curH);
    }

    // Shadow-facing flank + crosshatching
    ctx.fillStyle = shadowColor;
    const shX = sunOnRight ? x : x + w - sideW * 1.15;
    const shW = sideW * 1.15;
    ctx.fillRect(shX, curY, shW, curH);
    if (hatch) {
      ctx.fillStyle = hatch;
      ctx.fillRect(shX, curY, shW, curH);
    }

    // Setback mechanical crown
    if (setbackTop && drawProgress > 0.72) {
      const crownScale = clamp((drawProgress - 0.72) / 0.28, 0, 1);
      const cw = w * 0.62;
      const ch = Math.min(46, h * 0.14) * crownScale;
      const cx = x + (w - cw) * 0.5;
      ctx.fillStyle = baseColor;
      ctx.fillRect(cx, curY - ch, cw, ch);
      ctx.fillStyle = litColor;
      ctx.fillRect(sunOnRight ? cx + cw - cw * 0.28 : cx, curY - ch, cw * 0.28, ch);
    }

    // Horizontal architectural floor grooves
    if (floors > 0 && curH > 30) {
      ctx.strokeStyle = rgba(inkColor, 0.36);
      ctx.lineWidth = Math.max(0.7, inkWidth * 0.55);
      const step = h / floors;
      ctx.beginPath();
      for (let f = 1; f < floors; f++) {
        const fy = curY + f * step;
        if (fy > curY + curH - 4) break;
        ctx.moveTo(x + 2, fy);
        ctx.lineTo(x + w - 2, fy);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // Ink architectural outline pass (drawn first in Phase 2/3)
  if (inkWidth > 0) {
    ctx.strokeStyle = rgba(inkColor, clamp(drawProgress * 1.4, 0, 1));
    ctx.lineWidth = inkWidth;
    ctx.strokeRect(x, curY, w, curH);

    // Internal structural corner rib
    const seamX = sunOnRight ? x + w - sideW : x + sideW;
    ctx.beginPath();
    ctx.moveTo(seamX, curY);
    ctx.lineTo(seamX, curY + curH);
    ctx.stroke();

    if (setbackTop && drawProgress > 0.72) {
      const crownScale = clamp((drawProgress - 0.72) / 0.28, 0, 1);
      const cw = w * 0.62;
      const ch = Math.min(46, h * 0.14) * crownScale;
      const cx = x + (w - cw) * 0.5;
      ctx.strokeRect(cx, curY - ch, cw, ch);
    }
  }

  // Communication spires / antennas extending upward once body completes
  if (spireHeight > 0 && drawProgress > 0.65) {
    const spProg = clamp((drawProgress - 0.65) / 0.35, 0, 1);
    const baseTopY = setbackTop ? curY - Math.min(46, h * 0.14) : curY;
    const tipY = baseTopY - spireHeight * spProg;
    const midX = x + w * 0.5;

    ctx.strokeStyle = inkColor;
    ctx.lineWidth = Math.max(1.2, inkWidth * 1.15);
    ctx.beginPath();
    ctx.moveTo(midX, baseTopY);
    ctx.lineTo(midX, tipY);
    if (twinAntenna) {
      ctx.moveTo(midX + w * 0.18, baseTopY + 6);
      ctx.lineTo(midX + w * 0.18, baseTopY - spireHeight * 0.65 * spProg);
    }
    ctx.stroke();

    // Small crossbar dish elements along mast
    if (spProg > 0.6) {
      ctx.lineWidth = Math.max(1, inkWidth * 0.8);
      ctx.beginPath();
      ctx.moveTo(midX - 6, baseTopY - spireHeight * 0.35);
      ctx.lineTo(midX + 6, baseTopY - spireHeight * 0.35);
      ctx.moveTo(midX - 4, baseTopY - spireHeight * 0.62);
      ctx.lineTo(midX + 4, baseTopY - spireHeight * 0.62);
      ctx.stroke();
    }
  }

  ctx.restore();
}

// ---------- LAYER B: DISTANT SKYLINE & MID-DISTANT MEGASTRUCTURES ----------

export function drawDistantSkylineLayer(
  ctx: CanvasRenderingContext2D,
  patterns: PrintPatterns,
  intro: IntroProgress
): void {
  const drawP = intro.distantSkylineDraw;
  const fillP = intro.distantSkylineFill;
  if (drawP <= 0.01) return;

  // B1: Very distant hazy amber-peach megacity silhouettes fading into horizon mist
  const farRng = createRng(10421);
  const farTowers: Array<[number, number, number, number, number]> = [
    // [x, topY, w, bottomY, spireH]
    [220, 290, 44, 580, 32],
    [272, 240, 38, 580, 48],
    [340, 215, 58, 580, 62],
    [405, 310, 46, 580, 25],
    [568, 305, 52, 580, 56],
    [625, 365, 42, 580, 30],
    [678, 340, 54, 580, 38],
    [740, 380, 44, 580, 24],
    [872, 392, 36, 580, 40],
    [912, 345, 46, 580, 44],
    [966, 378, 38, 580, 26],
    [1012, 395, 52, 580, 36],
    [1068, 355, 44, 580, 52],
    [1116, 250, 58, 580, 74],
    [1548, 310, 56, 580, 42],
    [1608, 285, 62, 580, 55],
    [1680, 325, 54, 580, 38],
  ];

  for (let i = 0; i < farTowers.length; i++) {
    const [tx, ty, tw, tb, sp] = farTowers[i];
    const stagger = clamp(drawP * 1.35 - (i % 7) * 0.05, 0, 1);
    const hazeMix = 0.25 + farRng() * 0.3;
    const base = lerpColor(PALETTE.atmosphericAmber, PALETTE.burntOrange, hazeMix);
    const lit = lerpColor(PALETTE.horizonPeach, PALETTE.atmosphericAmber, 0.35);
    const sh = lerpColor(PALETTE.burntOrange, PALETTE.rustRed, 0.3);

    drawArchitecturalTower(ctx, tx, ty, tw, tb - ty, {
      baseColor: base,
      litColor: lit,
      shadowColor: sh,
      inkColor: rgba(PALETTE.rustRed, 0.45),
      inkWidth: 0.9,
      sunOnRight: tx < 960,
      setbackTop: i % 3 === 0,
      spireHeight: sp,
      twinAntenna: i % 4 === 0,
      floors: 0,
      drawProgress: stagger,
      fillProgress: fillP * 0.85,
    });
  }

  // Soft horizon mist wash separating B1 (far) from B2 (mid-distant iconic towers)
  if (intro.distantHaze > 0.01) {
    const mist = ctx.createLinearGradient(0, 370, 0, 575);
    mist.addColorStop(0, rgba(PALETTE.horizonPeach, 0));
    mist.addColorStop(0.55, rgba(PALETTE.horizonPeach, 0.42 * intro.distantHaze));
    mist.addColorStop(1, rgba(PALETTE.atmosphericAmber, 0.52 * intro.distantHaze));
    ctx.fillStyle = mist;
    ctx.fillRect(0, 370, SCENE_WIDTH, 205);
  }

  // B2: Hero Mid-Distant Rust-Red Megastructures (exact landmarks from the reference image)

  // 1. Left-mid tall industrial skyscraper with slender antenna spire & side balconies (x ~ 472..558)
  drawArchitecturalTower(ctx, 474, 175, 76, 410, {
    baseColor: PALETTE.rustRed,
    litColor: PALETTE.burntOrange,
    shadowColor: PALETTE.midRust,
    inkColor: PALETTE.deepBrown,
    inkWidth: 1.4,
    sunOnRight: true,
    setbackTop: true,
    spireHeight: 95,
    twinAntenna: true,
    floors: 18,
    hatch: patterns.halftoneWarm,
    drawProgress: clamp(drawP * 1.25 - 0.12, 0, 1),
    fillProgress: fillP,
  });
  // Side mechanical attachments on left-mid skyscraper
  if (fillP > 0.35) {
    ctx.save();
    ctx.globalAlpha = fillP;
    ctx.fillStyle = PALETTE.midRust;
    ctx.fillRect(462, 245, 14, 72);
    ctx.fillRect(548, 212, 14, 58);
    ctx.fillRect(548, 305, 16, 44);
    ctx.restore();
  }

  // 2. Central monolithic tower silhouetted squarely against the lower-left edge of the vermilion sun (x ~ 786..856)
  drawArchitecturalTower(ctx, 790, 255, 64, 330, {
    baseColor: '#A94927',
    litColor: PALETTE.burntOrange,
    shadowColor: PALETTE.rustRed,
    inkColor: PALETTE.midRust,
    inkWidth: 1.2,
    sunOnRight: true,
    setbackTop: true,
    spireHeight: 72,
    twinAntenna: true,
    floors: 14,
    drawProgress: clamp(drawP * 1.25 - 0.16, 0, 1),
    fillProgress: fillP * 0.92,
  });

  // 3. Secondary sharp stepped spire to the left of the massive right skyscraper (x ~ 1185..1248)
  drawArchitecturalTower(ctx, 1188, 138, 56, 442, {
    baseColor: PALETTE.rustRed,
    litColor: PALETTE.sunlitCopper,
    shadowColor: PALETTE.midRust,
    inkColor: PALETTE.deepBrown,
    inkWidth: 1.4,
    sunOnRight: false,
    setbackTop: true,
    spireHeight: 74,
    twinAntenna: false,
    floors: 16,
    drawProgress: clamp(drawP * 1.25 - 0.14, 0, 1),
    fillProgress: fillP,
  });

  // 4. ICONIC MONUMENTAL RIGHT-CENTER TWIN-TIER SKYSCRAPER extending past the top frame (x ~ 1255..1366)
  drawArchitecturalTower(ctx, 1256, -15, 108, 600, {
    baseColor: '#8F3624',
    litColor: PALETTE.burntOrange,
    shadowColor: PALETTE.deepBrown,
    inkColor: PALETTE.nearBlack,
    inkWidth: 1.8,
    sunOnRight: false,
    setbackTop: false,
    spireHeight: 0,
    floors: 26,
    hatch: patterns.hatchDiag,
    drawProgress: clamp(drawP * 1.22 - 0.08, 0, 1),
    fillProgress: fillP,
  });
  // Angled lower structural buttress shoulder on left side of the giant skyscraper
  if (drawP > 0.5) {
    const p = clamp((drawP - 0.5) / 0.5, 0, 1);
    drawInkedPolygon(
      ctx,
      [
        [1190, 565],
        [1256, 360 + (1 - p) * 180],
        [1256, 565],
      ],
      rgba(PALETTE.rustRed, fillP),
      PALETTE.deepBrown,
      1.4
    );
  }

  // 5. Horizontal connecting skybridge between monumental skyscraper and right industrial block
  if (drawP > 0.62) {
    const bp = clamp((drawP - 0.62) / 0.38, 0, 1);
    const bx2 = 1364 + 44 * bp;
    drawHorizontalTruss(
      ctx,
      1364,
      bx2,
      238,
      22,
      4,
      PALETTE.deepBrown,
      PALETTE.burntOrange,
      1.3
    );
  }

  // 6. Right-far brutalist industrial megablock with rooftop gantry lattice tower (x ~ 1404..1555)
  drawArchitecturalTower(ctx, 1404, 198, 148, 395, {
    baseColor: '#8B3523',
    litColor: PALETTE.burntOrange,
    shadowColor: '#4A2019',
    inkColor: PALETTE.deepBrown,
    inkWidth: 1.6,
    sunOnRight: false,
    setbackTop: true,
    spireHeight: 0,
    floors: 12,
    hatch: patterns.ribVertical,
    drawProgress: clamp(drawP * 1.22 - 0.14, 0, 1),
    fillProgress: fillP,
  });
  // Rooftop gantry mast on right-far industrial block
  if (drawP > 0.72) {
    const mp = clamp((drawP - 0.72) / 0.28, 0, 1);
    drawVerticalLatticeTower(
      ctx,
      1425,
      198 - 88 * mp,
      198,
      10,
      24,
      6,
      PALETTE.deepBrown,
      PALETTE.burntOrange,
      1.3
    );
  }
}

// ---------- LAYER C1: MIDGROUND ARCHITECTURE & TRUSS BRIDGES (BEHIND RAILWAY) ----------

export function drawMidgroundBackLayer(
  ctx: CanvasRenderingContext2D,
  patterns: PrintPatterns,
  intro: IntroProgress
): void {
  const drawP = intro.midgroundDraw;
  const fillP = intro.midgroundFill;
  if (drawP <= 0.01) return;

  // 1. Mid-left brutalist megablock & iconic tall lattice radio/radar tower (x ~ 510..815, y ~ 455..735)
  const blockProg = clamp(drawP * 1.25, 0, 1);
  const blockH = 265 * blockProg;
  const blockY = 720 - blockH;

  if (fillP > 0.01) {
    ctx.save();
    ctx.globalAlpha = fillP;
    // Main silhouette
    drawInkedPolygon(
      ctx,
      [
        [515, 720],
        [528, blockY + 26],
        [558, blockY],
        [784, blockY + 6],
        [818, blockY + 58],
        [818, 720],
      ],
      PALETTE.midRust,
      PALETTE.inkBlack,
      1.8,
      patterns.halftoneDark
    );
    // Warm sunlit upper ridge facing sun
    ctx.fillStyle = PALETTE.burntOrange;
    ctx.fillRect(558, blockY, 224, 9);
    // Deep recessed exhaust bays
    ctx.fillStyle = PALETTE.deepBrown;
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(556 + i * 36, blockY + 26, 22, 16);
    }
    ctx.restore();
  } else {
    ctx.strokeStyle = PALETTE.deepBrown;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(525, blockY, 285, blockH);
  }

  // Tall steel lattice radio tower atop left brutalist block with circular microwave dishes (x ~ 654)
  if (drawP > 0.35) {
    const mp = clamp((drawP - 0.35) / 0.55, 0, 1);
    const mastTop = 455 - 245 * mp;
    drawVerticalLatticeTower(
      ctx,
      654,
      mastTop,
      462,
      10,
      46,
      10,
      PALETTE.deepBrown,
      PALETTE.burntOrange,
      1.6
    );
    // Circular microwave relay dishes mounted on lattice mast
    if (mp > 0.65) {
      const dishes: Array<[number, number, number]> = [
        [640, 298, 12],
        [664, 326, 15],
        [644, 362, 11],
      ];
      for (const [dx, dy, dr] of dishes) {
        ctx.fillStyle = PALETTE.burntOrange;
        ctx.strokeStyle = PALETTE.inkBlack;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(dx, dy, dr, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.deepBrown;
        ctx.beginPath();
        ctx.arc(dx + 2.5, dy + 1.5, dr * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // 2. Distant upper horizontal connector bridge behind upper railway curve (y ~ 578)
  if (drawP > 0.4) {
    const p = clamp((drawP - 0.4) / 0.45, 0, 1);
    drawHorizontalTruss(
      ctx,
      810,
      810 + 215 * p,
      578,
      16,
      11,
      PALETTE.midRust,
      PALETTE.burntOrange,
      1.2
    );
  }

  // 3. CENTRAL STEEL LATTICE TRUSS VIADUCT BRIDGES spanning canyon behind the railway!
  // Upper-mid truss bridge (y ~ 694, spanning x=685..1210) with vertical lattice trestle pier at x=910
  if (drawP > 0.42) {
    const p = clamp((drawP - 0.42) / 0.5, 0, 1);
    const xEnd = 685 + 520 * p;
    drawVerticalLatticeTower(
      ctx,
      910,
      722,
      722 + 245 * p,
      20,
      26,
      8,
      PALETTE.nearBlack,
      PALETTE.burntOrange,
      1.6
    );
    drawHorizontalTruss(
      ctx,
      685,
      xEnd,
      694,
      30,
      18,
      PALETTE.nearBlack,
      PALETTE.burntOrange,
      1.8
    );
  }

  // Lower-mid heavy utility pipe / pedestrian truss bridge (y ~ 828, spanning x=680..1120)
  if (drawP > 0.5) {
    const p = clamp((drawP - 0.5) / 0.48, 0, 1);
    const xEnd = 680 + 445 * p;
    drawHorizontalTruss(
      ctx,
      680,
      xEnd,
      826,
      38,
      14,
      PALETTE.nearBlack,
      PALETTE.sunlitCopper,
      2.0
    );
    // Heavy industrial conduit cylinder suspended underneath bridge
    ctx.fillStyle = PALETTE.deepBrown;
    ctx.strokeStyle = PALETTE.inkBlack;
    ctx.lineWidth = 1.6;
    ctx.fillRect(680, 846, xEnd - 680, 14);
    ctx.fillStyle = PALETTE.burntOrange;
    ctx.fillRect(680, 847, xEnd - 680, 4);
    ctx.strokeRect(680, 846, xEnd - 680, 14);
  }

  // 4. Right-midground terraced industrial machinery building nestled right behind the railway bend (x ~ 1335..1505)
  if (drawP > 0.25) {
    const rp = clamp((drawP - 0.25) / 0.65, 0, 1);
    const h = 340 * rp;
    const y = 890 - h;
    drawInkedPolygon(
      ctx,
      [
        [1336, 890],
        [1336, y + 36],
        [1366, y],
        [1495, y + 18],
        [1495, 890],
      ],
      rgba(PALETTE.deepBrown, fillP),
      PALETTE.inkBlack,
      2.0,
      patterns.hatchDiag
    );
    if (fillP > 0.35) {
      ctx.save();
      ctx.globalAlpha = fillP;
      // Sunlit left chamfer facing sun
      drawInkedPolygon(
        ctx,
        [
          [1336, y + 36],
          [1366, y],
          [1366, 890],
          [1336, 890],
        ],
        PALETTE.burntOrange,
        PALETTE.inkBlack,
        1.6
      );
      // Horizontal concrete ledges
      ctx.strokeStyle = PALETTE.inkBlack;
      ctx.lineWidth = 1.4;
      for (let row = 0; row < 6; row++) {
        const ly = y + 54 + row * 44;
        if (ly > 875) break;
        ctx.beginPath();
        ctx.moveTo(1338, ly);
        ctx.lineTo(1492, ly + 8);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
}

// ---------- LAYER C2: RIGHT MODULAR TOWER (OCCLUDES FAR RAILWAY) & LEFT STEPPED BLOCK ----------

export function drawMidgroundFrontLayer(
  ctx: CanvasRenderingContext2D,
  patterns: PrintPatterns,
  intro: IntroProgress
): void {
  const drawP = intro.midgroundDraw;
  const fillP = intro.midgroundFill;
  if (drawP <= 0.05) return;

  // 1. ICONIC RIGHT BRUTALIST MODULAR APARTMENT / REACTOR TOWER (x ~ 1475..1825, y ~ 430..850)
  // Drawn AFTER the railway so the far-right viaduct cleanly disappears behind this monumental structure!
  const rtProg = clamp((drawP - 0.15) / 0.78, 0, 1);
  if (rtProg > 0.01) {
    const towerTop = 445;
    const towerBottom = 860;
    const curH = (towerBottom - towerTop) * rtProg;
    const curY = towerBottom - curH;

    ctx.save();
    if (fillP > 0.01) {
      ctx.save();
      ctx.globalAlpha = fillP;

      // Shadowed core mass
      drawInkedPolygon(
        ctx,
        [
          [1478, towerBottom],
          [1478, curY + 18],
          [1518, curY],
          [1818, curY + 12],
          [1818, towerBottom],
        ],
        PALETTE.nearBlack,
        PALETTE.inkBlack,
        2.4
      );

      // Sunlit left-facing vertical concrete facade (catching direct vermilion sun glow!)
      drawInkedPolygon(
        ctx,
        [
          [1478, curY + 18],
          [1520, curY],
          [1520, towerBottom],
          [1478, towerBottom],
        ],
        PALETTE.burntOrange,
        PALETTE.inkBlack,
        2.0,
        patterns.hatchDiag
      );

      // Iconic modular precast concrete bay grid (5 columns × 7 floors of deep sunlit frames + black recesses)
      const cols = 5;
      const rows = 7;
      const gridX = 1524;
      const gridY = curY + 26;
      const gridW = 282;
      const gridH = Math.max(0, curH - 50);
      const cellW = gridW / cols;
      const cellH = (towerBottom - towerTop - 50) / rows;

      for (let r = 0; r < rows; r++) {
        const cy = gridY + r * cellH;
        if (cy + cellH > towerBottom - 8) break;
        for (let c = 0; c < cols; c++) {
          const cx = gridX + c * cellW;
          const isSunlitBay = (c + r) % 2 === 0 || c === 0;
          // Recessed bay housing
          ctx.fillStyle = isSunlitBay ? PALETTE.burntOrange : PALETTE.deepBrown;
          ctx.fillRect(cx + 3, cy + 3, cellW - 6, cellH - 7);
          // Warm top bevel highlight
          ctx.fillStyle = PALETTE.sunlitCopper;
          ctx.fillRect(cx + 3, cy + 3, cellW - 6, 4);
          // Deep black interior window slit
          ctx.fillStyle = PALETTE.nearBlack;
          ctx.fillRect(cx + 8, cy + 11, cellW - 16, cellH - 21);
          // Crisp black outline
          ctx.strokeStyle = PALETTE.inkBlack;
          ctx.lineWidth = 1.7;
          ctx.strokeRect(cx + 3, cy + 3, cellW - 6, cellH - 7);
        }
      }

      // Rooftop mechanical penthouse & steel railing
      ctx.fillStyle = PALETTE.deepBrown;
      ctx.fillRect(1522, curY - 18, 238, 22);
      ctx.fillStyle = PALETTE.burntOrange;
      ctx.fillRect(1522, curY - 18, 238, 5);
      ctx.strokeStyle = PALETTE.inkBlack;
      ctx.lineWidth = 1.8;
      ctx.strokeRect(1522, curY - 18, 238, 22);

      // Tall cylindrical industrial smokestack / reactor exhaust chimney (x ~ 1684..1720, y ~ 172..442)
      if (rtProg > 0.65) {
        const sp = clamp((rtProg - 0.65) / 0.35, 0, 1);
        const stH = 266 * sp;
        const stTop = curY - 12 - stH;
        ctx.fillStyle = PALETTE.deepBrown;
        ctx.fillRect(1686, stTop, 32, stH);
        // Sunlit left cylindrical gradient highlight
        ctx.fillStyle = PALETTE.burntOrange;
        ctx.fillRect(1687, stTop, 13, stH);
        ctx.fillStyle = PALETTE.sunlitCopper;
        ctx.fillRect(1689, stTop, 4.5, stH);
        // Collar rings along chimney
        ctx.strokeStyle = PALETTE.inkBlack;
        ctx.lineWidth = 2.2;
        ctx.strokeRect(1686, stTop, 32, stH);
        for (let band = 0; band < 5; band++) {
          const by = stTop + 14 + band * 48;
          if (by < curY - 14) {
            ctx.fillStyle = PALETTE.inkBlack;
            ctx.fillRect(1683, by, 38, 5);
          }
        }
      }

      // Rooftop steel lattice radio tower next to smokestack (x ~ 1632)
      if (rtProg > 0.58) {
        const mp = clamp((rtProg - 0.58) / 0.42, 0, 1);
        drawVerticalLatticeTower(
          ctx,
          1632,
          curY - 16 - 190 * mp,
          curY - 14,
          12,
          36,
          7,
          PALETTE.nearBlack,
          PALETTE.burntOrange,
          1.7
        );
      }

      ctx.restore();
    } else {
      ctx.strokeStyle = PALETTE.deepBrown;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(1480, curY, 336, curH);
    }
    ctx.restore();
  }

  // 2. LEFT MIDGROUND STEPPED INDUSTRIAL BLOCK & CANTILEVERED TRUSS WALKWAY (x ~ 240..710, y ~ 340..1080)
  const ltProg = clamp((drawP - 0.08) / 0.8, 0, 1);
  if (ltProg > 0.01) {
    // Cantilevered steel truss walkway jutting out at y ~ 354 with radar tower above it
    if (ltProg > 0.55) {
      const cp = clamp((ltProg - 0.55) / 0.45, 0, 1);
      drawHorizontalTruss(
        ctx,
        232,
        232 + 245 * cp,
        354,
        22,
        10,
        PALETTE.nearBlack,
        PALETTE.burntOrange,
        1.9
      );
      // Radar mast atop cantilevered walkway (x ~ 365)
      drawVerticalLatticeTower(
        ctx,
        365,
        354 - 126 * cp,
        354,
        8,
        34,
        6,
        PALETTE.nearBlack,
        PALETTE.burntOrange,
        1.6
      );
      if (cp > 0.7) {
        ctx.fillStyle = PALETTE.burntOrange;
        ctx.strokeStyle = PALETTE.inkBlack;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(356, 278, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(374, 294, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Main left-midground stepped brutalist apartment/factory block (x ~ 255..695, y ~ 555..1080)
    const blockH = 525 * ltProg;
    const topY = 1080 - blockH;
    if (fillP > 0.01) {
      ctx.save();
      ctx.globalAlpha = fillP;

      // Back stepped wing
      drawInkedPolygon(
        ctx,
        [
          [448, 1080],
          [448, topY + 12],
          [535, topY - 10],
          [560, topY + 26],
          [692, topY + 86],
          [692, 1080],
        ],
        PALETTE.darkUmber,
        PALETTE.inkBlack,
        2.2,
        patterns.hatchDiag
      );

      // Sunlit right-facing concrete bevel strip facing center canyon
      drawInkedPolygon(
        ctx,
        [
          [535, topY - 10],
          [560, topY + 26],
          [560, 1080],
          [535, 1080],
        ],
        PALETTE.burntOrange,
        PALETTE.inkBlack,
        1.8
      );

      // Closer stepped left industrial housing (x ~ 255..540, y ~ 655..1080)
      const frontY = Math.max(660, topY + 95);
      drawInkedPolygon(
        ctx,
        [
          [252, 1080],
          [252, frontY + 24],
          [485, frontY],
          [545, frontY + 38],
          [545, 1080],
        ],
        PALETTE.nearBlack,
        PALETTE.inkBlack,
        2.4
      );
      // Warm orange right flank catchlight
      drawInkedPolygon(
        ctx,
        [
          [485, frontY],
          [545, frontY + 38],
          [545, 1080],
          [485, 1080],
        ],
        PALETTE.deepBrown,
        PALETTE.inkBlack,
        2.0,
        patterns.ribVertical
      );
      // Sunlit roof parapet highlight
      ctx.fillStyle = PALETTE.burntOrange;
      ctx.fillRect(256, frontY + 18, 228, 7);

      // Rooftop ventilation housings & communication rod
      ctx.fillStyle = PALETTE.deepBrown;
      ctx.strokeStyle = PALETTE.inkBlack;
      ctx.lineWidth = 1.8;
      ctx.fillRect(398, frontY - 22, 62, 26);
      ctx.strokeRect(398, frontY - 22, 62, 26);

      // Small industrial signal antenna at left roof (x=310, y=614)
      ctx.strokeStyle = PALETTE.inkBlack;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(310, frontY + 24);
      ctx.lineTo(310, 614);
      ctx.stroke();

      ctx.restore();
    }
  }
}

// ---------- LAYER E: FOREGROUND DARK INDUSTRIAL FRAMING STRUCTURES ----------

export function drawForegroundLayer(
  ctx: CanvasRenderingContext2D,
  patterns: PrintPatterns,
  intro: IntroProgress
): void {
  const rev = intro.foregroundReveal;
  if (rev <= 0.01) return;

  ctx.save();
  // Smooth subtle slide-in from viewport flanks during Phase 4 (settles to exact 0 offset at rev=1)
  const slideOffset = (1 - rev) * 75;
  ctx.globalAlpha = clamp(rev * 1.25, 0, 1);

  // ===== LEFT FOREGROUND COLOSSAL WALL, BUTTRESS & TWIN CURVED VENTILATION PIPES =====
  ctx.save();
  ctx.translate(-slideOffset, 0);

  // Main dark skyscraper edge extending beyond top & left viewport edges
  drawInkedPolygon(
    ctx,
    [
      [-40, -30],
      [240, -30],
      [240, 440],
      [268, 520],
      [268, 695],
      [182, 745],
      [182, 1110],
      [-40, 1110],
    ],
    PALETTE.nearBlack,
    PALETTE.inkBlack,
    2.8
  );

  // Sunlit vertical copper-orange inner facade facing the sun (x ~ 132..236)
  drawInkedPolygon(
    ctx,
    [
      [134, -30],
      [236, -30],
      [236, 442],
      [134, 425],
    ],
    PALETTE.burntOrange,
    PALETTE.inkBlack,
    2.4,
    patterns.ribVertical
  );
  // Crisp highlight strip on right corner edge
  ctx.fillStyle = PALETTE.sunlitCopper;
  ctx.fillRect(222, -20, 12, 460);

  // Angled heavy industrial steel buttress housing (x ~ 134..268, y ~ 435..695)
  drawInkedPolygon(
    ctx,
    [
      [134, 425],
      [236, 442],
      [268, 525],
      [268, 680],
      [185, 725],
      [134, 695],
    ],
    PALETTE.burntOrange,
    PALETTE.inkBlack,
    2.5,
    patterns.hatchDiag
  );
  // Recessed louver vent panel on angled buttress
  ctx.fillStyle = PALETTE.nearBlack;
  ctx.fillRect(184, 560, 46, 56);
  ctx.strokeStyle = PALETTE.sunlitCopper;
  ctx.lineWidth = 1.6;
  for (let l = 0; l < 6; l++) {
    ctx.beginPath();
    ctx.moveTo(188, 568 + l * 8);
    ctx.lineTo(226, 568 + l * 8);
    ctx.stroke();
  }

  // Hanging side sensor pod on upper-left wall edge (x ~ 236..268, y ~ 142..282)
  drawInkedPolygon(
    ctx,
    [
      [236, 152],
      [266, 165],
      [266, 272],
      [236, 285],
    ],
    PALETTE.deepBrown,
    PALETTE.inkBlack,
    2.2
  );
  ctx.strokeStyle = PALETTE.inkBlack;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(256, 156);
  ctx.lineTo(256, -15);
  ctx.stroke();

  // TWIN OVERSIZED CURVED INDUSTRIAL VENTILATION DUCTS on left edge!
  drawIndustrialPipe(
    ctx,
    [
      [-35, 360],
      [56, 365],
      [104, 412],
      [108, 515],
      [108, 865],
    ],
    22,
    true,
    [2, 3, 4]
  );
  drawIndustrialPipe(
    ctx,
    [
      [-35, 425],
      [28, 434],
      [62, 476],
      [64, 575],
      [64, 905],
    ],
    24,
    true,
    [2, 3, 4]
  );

  // Lower-left foreground rooftop parapet, heavy diagonal steam conduit & machinery block
  drawInkedPolygon(
    ctx,
    [
      [-30, 880],
      [165, 800],
      [352, 855],
      [485, 1020],
      [485, 1110],
      [-30, 1110],
    ],
    PALETTE.nearBlack,
    PALETTE.inkBlack,
    3.0
  );
  // Warm burnt-orange sunlit rooftop face & concrete rim
  drawInkedPolygon(
    ctx,
    [
      [165, 800],
      [352, 855],
      [338, 888],
      [152, 832],
    ],
    PALETTE.burntOrange,
    PALETTE.inkBlack,
    2.2
  );
  drawInkedPolygon(
    ctx,
    [
      [255, 885],
      [365, 922],
      [365, 1090],
      [255, 1090],
    ],
    PALETTE.deepBrown,
    PALETTE.inkBlack,
    2.2,
    patterns.hatchCross
  );
  // Heavy diagonal overhead utility pipe crossing lower-left terrace
  drawIndustrialPipe(
    ctx,
    [
      [220, 845],
      [340, 795],
      [435, 765],
    ],
    13,
    false,
    [1]
  );

  ctx.restore();

  // ===== RIGHT FOREGROUND: OVERHEAD TRUSS BRIDGE, WALL, TWIN CURVED PIPES & TERRACE =====
  ctx.save();
  ctx.translate(slideOffset, 0);

  // 1. UPPER-RIGHT OVERHEAD DIAGONAL MONORAIL / STEEL TRUSS BRIDGE slicing across top-right corner!
  // Tall vertical lattice steel support tower descending from overhead bridge (x ~ 1744)
  drawVerticalLatticeTower(
    ctx,
    1744,
    112,
    462,
    36,
    40,
    10,
    PALETTE.nearBlack,
    PALETTE.burntOrange,
    2.4
  );

  // Overhead diagonal box-truss girder (top-right corner: (1295,-15) -> (1960,178))
  drawInkedPolygon(
    ctx,
    [
      [1295, -24],
      [1965, 152],
      [1965, 196],
      [1295, 12],
    ],
    PALETTE.nearBlack,
    PALETTE.inkBlack,
    2.6
  );
  // Sunlit lower-left flange edge of overhead bridge
  drawInkedPolygon(
    ctx,
    [
      [1295, 4],
      [1965, 184],
      [1965, 196],
      [1295, 14],
    ],
    PALETTE.burntOrange,
    PALETTE.inkBlack,
    1.6
  );
  // Truss ribbing inside overhead beam
  ctx.strokeStyle = PALETTE.deepBrown;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const t = i / 16;
    const bx = 1315 + t * 620;
    const by = -14 + t * 170;
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + 18, by + 22);
    ctx.moveTo(bx + 20, by + 5);
    ctx.lineTo(bx, by + 18);
  }
  ctx.stroke();

  // 2. Right edge massive dark vertical industrial facade (x ~ 1815..1965, y ~ 205..670)
  drawInkedPolygon(
    ctx,
    [
      [1818, 225],
      [1965, 195],
      [1965, 675],
      [1818, 675],
    ],
    PALETTE.nearBlack,
    PALETTE.inkBlack,
    2.8
  );
  // Warm sunlit inner chamfer facing left toward sun
  drawInkedPolygon(
    ctx,
    [
      [1818, 225],
      [1846, 232],
      [1846, 655],
      [1818, 655],
    ],
    PALETTE.burntOrange,
    PALETTE.inkBlack,
    2.0
  );

  // 3. Lower-right foreground industrial rooftop machinery terrace & concrete housings (x ~ 1345..1965, y ~ 695..1110)
  drawInkedPolygon(
    ctx,
    [
      [1365, 1110],
      [1365, 920],
      [1485, 868],
      [1642, 742],
      [1965, 688],
      [1965, 1110],
    ],
    PALETTE.nearBlack,
    PALETTE.inkBlack,
    3.0
  );
  // Sunlit angular concrete slope & equipment deck
  drawInkedPolygon(
    ctx,
    [
      [1485, 868],
      [1642, 742],
      [1775, 792],
      [1628, 922],
    ],
    PALETTE.burntOrange,
    PALETTE.inkBlack,
    2.2,
    patterns.hatchDiag
  );
  drawInkedPolygon(
    ctx,
    [
      [1365, 920],
      [1485, 868],
      [1585, 938],
      [1585, 1110],
      [1365, 1110],
    ],
    PALETTE.deepBrown,
    PALETTE.inkBlack,
    2.4,
    patterns.hatchCross
  );

  // Secondary horizontal conduit running into lower-right terrace from railway deck
  drawIndustrialPipe(
    ctx,
    [
      [1418, 725],
      [1560, 795],
      [1710, 862],
    ],
    14,
    false,
    [1]
  );

  // 4. ICONIC LOWER-RIGHT TWIN OVERSIZED CURVED VENTILATION PIPES!
  drawIndustrialPipe(
    ctx,
    [
      [1975, 622],
      [1785, 628],
      [1728, 668],
      [1724, 755],
      [1724, 1085],
    ],
    26,
    false,
    [2, 3, 4]
  );
  drawIndustrialPipe(
    ctx,
    [
      [1975, 700],
      [1838, 706],
      [1788, 744],
      [1786, 825],
      [1786, 1105],
    ],
    28,
    false,
    [2, 3, 4]
  );

  ctx.restore();
  ctx.restore();
}

// ---------- PHASE 1 ARCHITECTURAL CONSTRUCTION BLUEPRINT OVERLAY ----------

export function drawBlueprintGrid(
  ctx: CanvasRenderingContext2D,
  alpha: number
): void {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha * 0.42;

  // Fine sepia architectural drafting grid & perspective horizon construction rays
  ctx.strokeStyle = PALETTE.rustRed;
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  for (let x = 120; x < SCENE_WIDTH; x += 120) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, SCENE_HEIGHT);
  }
  for (let y = 108; y < SCENE_HEIGHT; y += 108) {
    ctx.moveTo(0, y);
    ctx.lineTo(SCENE_WIDTH, y);
  }
  ctx.stroke();

  // Perspective vanishing construction rays radiating from upper-center horizon (960, 468)
  ctx.strokeStyle = rgba(PALETTE.deepBrown, 0.48);
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  const vx = 960;
  const vy = 468;
  for (let a = 0; a < 16; a++) {
    const angle = (a / 16) * Math.PI * 2;
    ctx.moveTo(vx, vy);
    ctx.lineTo(vx + Math.cos(angle) * 1400, vy + Math.sin(angle) * 1400);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Compass drafting arcs around the vermilion sun center
  ctx.strokeStyle = rgba(PALETTE.rustRed, 0.55);
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(960, 336, 268, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(960, 48);
  ctx.lineTo(960, 624);
  ctx.moveTo(672, 336);
  ctx.lineTo(1248, 336);
  ctx.stroke();

  ctx.restore();
}
