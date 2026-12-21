import {
  evaluateLeafFlutter,
  interpolateSpine,
  sampleDeformedSpine,
} from './animation';
import {
  DEFAULT_DUAL_THEME,
  deriveHerbariumPalette,
  TonePalette,
} from './palette';
import { createRng, rngRange } from './prng';
import {
  BotanicalSpecimen,
  CyanotypeTone,
  EucalyptusLeafOverride,
  EucalyptusSpecimen,
  FernSpecimen,
  GrassSpecimen,
  SpineSample,
  SprigSpecimen,
  UmbelSpecimen,
  WildflowerHeadStyle,
  WildflowerSpecimen,
} from './types';

const DEFAULT_TONES: Record<CyanotypeTone, TonePalette> =
  deriveHerbariumPalette(DEFAULT_DUAL_THEME).tones;

function rgba(rgb: [number, number, number], alpha: number): string {
  const a = Math.max(0, Math.min(1, alpha));
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a.toFixed(3)})`;
}

/**
 * Draws a tapered organic stem along the deformed spine samples.
 */
function drawTaperedStem(
  ctx: CanvasRenderingContext2D,
  samples: SpineSample[],
  baseWidth: number,
  tipWidth: number,
  color: string
): void {
  if (samples.length < 2) return;

  const leftPts: Array<{ x: number; y: number }> = [];
  const rightPts: Array<{ x: number; y: number }> = [];

  for (let i = 0; i < samples.length; i++) {
    const p = samples[i];
    const halfW = (baseWidth + (tipWidth - baseWidth) * p.s) * 0.5;
    const nx = -Math.sin(p.angle) * halfW;
    const ny = Math.cos(p.angle) * halfW;
    leftPts.push({ x: p.x + nx, y: p.y + ny });
    rightPts.push({ x: p.x - nx, y: p.y - ny });
  }

  ctx.beginPath();
  ctx.moveTo(leftPts[0].x, leftPts[0].y);
  for (let i = 1; i < leftPts.length; i++) {
    ctx.lineTo(leftPts[i].x, leftPts[i].y);
  }
  for (let i = rightPts.length - 1; i >= 0; i--) {
    ctx.lineTo(rightPts[i].x, rightPts[i].y);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

/**
 * Renders a single detailed feathery fern pinna (leaflet) with crisp forward-sweeping
 * botanical pinnule teeth and clean dark-blue sinuses.
 */
function drawFernPinna(
  ctx: CanvasRenderingContext2D,
  length: number,
  baseWidth: number,
  lobeCount: number,
  lobeDepth: number,
  curveBias: number,
  fillStyle: string | CanvasGradient,
  veinColor: string
): void {
  if (length < 2.2) return;

  // Fast crisp tapered leaflet for tiny apical pinnae
  if (length < 13) {
    const tipCurve = curveBias * length * 0.14;
    ctx.beginPath();
    ctx.moveTo(0, -baseWidth * 0.36);
    ctx.quadraticCurveTo(length * 0.48, -baseWidth * 0.56 + tipCurve * 0.4, length, tipCurve);
    ctx.quadraticCurveTo(length * 0.48, baseWidth * 0.52 + tipCurve * 0.4, 0, baseWidth * 0.34);
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
    return;
  }

  const steps = Math.max(4, lobeCount);
  const tipCurve = curveBias * length * 0.14;

  ctx.beginPath();
  ctx.moveTo(0, -baseWidth * 0.24);

  // Upper margin: crisp forward-angled feathery pinnule teeth with clean V-notches
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps;
    const tPeak = (i + 0.68) / steps; // Swept forward toward pinna apex
    const tNotch = (i + 0.96) / steps;

    const taperPeak = Math.pow(1 - tPeak * 0.86, 0.88);
    const taperNotch = Math.pow(1 - tNotch * 0.92, 0.92);

    const curvePeak = curveBias * tPeak * tPeak * length * 0.14;
    const curveNotch = curveBias * tNotch * tNotch * length * 0.14;

    const peakY = -baseWidth * taperPeak * (0.62 + 0.26 * lobeDepth);
    const notchY = -baseWidth * taperNotch * Math.max(0.11, 0.32 - 0.24 * lobeDepth);

    ctx.quadraticCurveTo(
      (t0 + tPeak * 0.85) * 0.54 * length,
      peakY * 0.98 + curvePeak,
      tPeak * length,
      peakY + curvePeak
    );
    ctx.lineTo(
      tNotch * length,
      i === steps - 1 ? tipCurve : notchY + curveNotch
    );
  }

  // Sharp fine botanical tip
  ctx.lineTo(length * 1.04, tipCurve);

  // Lower margin returning to rachis with matching forward-angled teeth
  for (let i = steps - 1; i >= 0; i--) {
    const tNotch = (i + 0.96) / steps;
    const tPeak = (i + 0.68) / steps;
    const t0 = i / steps;

    const taperPeak = Math.pow(1 - tPeak * 0.86, 0.88);
    const taperStart = Math.pow(1 - t0 * 0.9, 0.92);

    const curvePeak = curveBias * tPeak * tPeak * length * 0.14;
    const curveStart = curveBias * t0 * t0 * length * 0.14;

    const peakY = baseWidth * taperPeak * (0.6 + 0.24 * lobeDepth);
    const notchY = baseWidth * taperStart * Math.max(0.11, 0.3 - 0.22 * lobeDepth);

    ctx.lineTo(tPeak * length, peakY + curvePeak);
    ctx.quadraticCurveTo(
      (t0 + tPeak * 0.85) * 0.54 * length,
      peakY * 0.95 + curvePeak,
      t0 * length,
      i === 0 ? baseWidth * 0.24 : notchY + curveStart
    );
  }

  ctx.closePath();
  ctx.fillStyle = fillStyle;
  ctx.fill();

  // Subtle dark-cyanotype pinna midrib
  if (length > 22) {
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.quadraticCurveTo(length * 0.52, tipCurve * 0.3, length * 0.88, tipCurve * 0.9);
    ctx.strokeStyle = veinColor;
    ctx.lineWidth = Math.max(0.45, baseWidth * 0.05);
    ctx.stroke();
  }
}

/**
 * Renders a complete fern frond with curved rachis and undulating serrated pinnae.
 */
function renderFern(
  ctx: CanvasRenderingContext2D,
  spec: FernSpecimen,
  timeSeconds: number,
  reducedMotion: boolean,
  tones: Record<CyanotypeTone, TonePalette>
): void {
  const palette = tones[spec.tone];
  const samples = sampleDeformedSpine(spec.spine, timeSeconds, spec.motion, 28, reducedMotion);
  const rng = createRng(spec.seed);

  ctx.save();

  // Lightweight localized photographic exposure halo (zero radial-gradient allocation)
  if (spec.haloStrength > 0.14) {
    const midPt = interpolateSpine(samples, 0.42);
    ctx.fillStyle = rgba(palette.halo, spec.haloStrength * 0.055);
    ctx.beginPath();
    ctx.arc(midPt.x, midPt.y, spec.maxHalfWidth * 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Central rachis stem
  drawTaperedStem(
    ctx,
    samples,
    spec.spine.baseWidth,
    spec.spine.tipWidth,
    rgba(palette.stem, spec.opacity * 0.96)
  );

  const pairs = spec.pinnaePairs;
  const leftScale = spec.leftScale ?? 1;
  const rightScale = spec.rightScale ?? 1;

  for (let i = 0; i < pairs; i++) {
    const frac = i / Math.max(1, pairs - 1);
    const s = spec.startS + frac * (spec.endS - spec.startS);

    // Classic fern silhouette envelope: slightly shorter at very base, widest around 20-35%, tapering to sharp apex
    const baseRise = Math.min(1, 0.52 + frac * 2.4);
    const tipTaper = Math.pow(Math.max(0.02, 1 - Math.pow(frac, 1.15)), spec.taperPower);
    const basePinnaLen = spec.maxHalfWidth * baseRise * tipTaper;

    for (const side of [-1, 1] as const) {
      // Slight alternating offset between left and right pinnae for natural botanical asymmetry
      const sideS = Math.min(0.995, s + (side === 1 ? 0.008 : 0));
      const pt = interpolateSpine(samples, sideS);
      const flutter = evaluateLeafFlutter(sideS, i * 2 + (side === 1 ? 1 : 0), timeSeconds, spec.motion, reducedMotion);

      const jitterLen = rngRange(rng, 0.91, 1.09);
      const jitterAng = rngRange(rng, -0.055, 0.055);
      const pinnaLen = basePinnaLen * jitterLen * (side === -1 ? leftScale : rightScale);
      const pinnaWidth = Math.max(2.4, Math.min(18, pinnaLen * (0.175 + 0.035 * (1 - frac))));
      const lobeCount = Math.max(4, Math.round(pinnaLen / 10.5));

      const attachAngle =
        pt.angle +
        side * (Math.PI * 0.5 - spec.pinnaSweepAngle * (0.65 + 0.55 * frac)) +
        jitterAng +
        flutter.angleDelta * 0.85;

      const pinnaAlpha = spec.opacity * (0.86 + 0.14 * (1 - frac * 0.25));
      const fillCol =
        frac > 0.65
          ? rgba(palette.rim, pinnaAlpha)
          : rgba(
              [
                Math.round(palette.core[0] * 0.3 + palette.rim[0] * 0.7),
                Math.round(palette.core[1] * 0.3 + palette.rim[1] * 0.7),
                Math.round(palette.core[2] * 0.3 + palette.rim[2] * 0.7),
              ],
              pinnaAlpha
            );

      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(attachAngle);
      ctx.scale(1, Math.max(0.75, flutter.twistScale));

      drawFernPinna(
        ctx,
        pinnaLen,
        pinnaWidth,
        lobeCount,
        spec.lobeDepth * (0.65 + 0.35 * (1 - frac)),
        side * -0.45,
        fillCol,
        rgba(palette.vein, 0.24 * pinnaAlpha)
      );
      ctx.restore();
    }
  }

  // Tiny pointed apical pinna at the very tip
  const tip = samples[samples.length - 1];
  const tipFlutter = evaluateLeafFlutter(1, pairs * 2 + 1, timeSeconds, spec.motion, reducedMotion);
  ctx.save();
  ctx.translate(tip.x, tip.y);
  ctx.rotate(tip.angle + tipFlutter.angleDelta);
  drawFernPinna(
    ctx,
    Math.max(8, spec.maxHalfWidth * 0.11),
    3.5,
    3,
    0.4,
    0,
    rgba(palette.rim, spec.opacity * 0.95),
    rgba(palette.vein, 0.16)
  );
  ctx.restore();

  ctx.restore();
}

/**
 * Draws an authentic cyanotype-exposed botanical leaf (round eucalyptus, oval, teardrop, or lanceolate willow)
 * with translucent interior, brighter rim highlight, and delicate central/lateral veins.
 */
function drawCyanotypeLeaf(
  ctx: CanvasRenderingContext2D,
  shape: 'round' | 'oval' | 'teardrop' | 'lanceolate',
  sizeX: number,
  sizeY: number,
  palette: TonePalette,
  alpha: number,
  translucency: number,
  veinStrength: number,
  asym: number
): void {
  ctx.beginPath();

  if (shape === 'round') {
    // True plump silver-dollar eucalyptus coin/disc leaf: broad rounded blunted apex, slight organic lobe asymmetry
    const rX = sizeX * 0.5;
    const rY = sizeY * 0.52;
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(
      rX * 0.06,
      -rY * (1.02 + asym * 0.14),
      sizeX * 0.98,
      -rY * (1.12 - asym * 0.1),
      sizeX,
      asym * 2.2
    );
    ctx.bezierCurveTo(
      sizeX * 0.98,
      rY * (1.12 + asym * 0.1),
      rX * 0.06,
      rY * (1.0 - asym * 0.14),
      0,
      0
    );
  } else if (shape === 'oval' || shape === 'teardrop') {
    // Broad softly rounded obovate botanical leaf (bluntly rounded apex, never sharp almond)
    const rY = sizeY * 0.54;
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(
      sizeX * 0.18,
      -rY * (0.98 + asym * 0.12),
      sizeX * 0.94,
      -rY * (1.02 - asym * 0.08),
      sizeX,
      asym * 2.0
    );
    ctx.bezierCurveTo(
      sizeX * 0.94,
      rY * (1.02 + asym * 0.08),
      sizeX * 0.18,
      rY * (0.98 - asym * 0.12),
      0,
      0
    );
  } else {
    // Graceful slender pointed willow / lanceolate eucalyptus leaf with organic arch
    const curveY = asym * sizeY * 0.65;
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(
      sizeX * 0.28,
      -sizeY * 0.72 + curveY * 0.35,
      sizeX * 0.68,
      -sizeY * 0.46 + curveY * 0.8,
      sizeX,
      curveY
    );
    ctx.bezierCurveTo(
      sizeX * 0.68,
      sizeY * 0.38 + curveY * 0.8,
      sizeX * 0.28,
      sizeY * 0.62 + curveY * 0.35,
      0,
      0
    );
  }
  ctx.closePath();

  // Fast photographic cyanotype exposure fill (zero per-leaf radial gradient allocations)
  const coreAlpha = alpha * (1 - translucency * 0.34);
  const blendRGB: [number, number, number] = [
    Math.round(palette.core[0] * translucency + palette.rim[0] * (1 - translucency)),
    Math.round(palette.core[1] * translucency + palette.rim[1] * (1 - translucency)),
    Math.round(palette.core[2] * translucency + palette.rim[2] * (1 - translucency)),
  ];
  ctx.fillStyle = rgba(blendRGB, coreAlpha);
  ctx.fill();

  // Subtle luminous photographic rim exposure highlight
  ctx.strokeStyle = rgba(palette.rim, Math.min(1, alpha * 0.62));
  ctx.lineWidth = shape === 'lanceolate' ? 0.85 : 1.15;
  ctx.stroke();

  // Delicate internal central vein & lateral venation
  if (veinStrength > 0.05 && sizeX > 22) {
    const curveY = shape === 'lanceolate' ? asym * sizeY * 0.65 : asym * 1.5;
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.quadraticCurveTo(sizeX * 0.5, curveY * 0.45, sizeX * 0.85, curveY * 0.88);
    ctx.strokeStyle = rgba(palette.vein, veinStrength * alpha * 0.56);
    ctx.lineWidth = Math.max(0.6, sizeY * 0.022);
    ctx.stroke();

    if (shape !== 'lanceolate' && sizeX > 36) {
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = rgba(palette.vein, veinStrength * alpha * 0.28);
      for (let v = 1; v <= 3; v++) {
        const vx = sizeX * (0.2 + v * 0.18);
        const vy = sizeY * 0.32 * (1 - Math.abs(v - 2) * 0.22);
        ctx.beginPath();
        ctx.moveTo(vx, 0);
        ctx.quadraticCurveTo(vx + sizeX * 0.08, -vy * 0.55, vx + sizeX * 0.14, -vy);
        ctx.moveTo(vx, 0);
        ctx.quadraticCurveTo(vx + sizeX * 0.08, vy * 0.55, vx + sizeX * 0.14, vy);
        ctx.stroke();
      }
    }
  }
}

/**
 * Renders eucalyptus or willow foliage branches with overlapping translucent leaves & independent leaf flutter.
 */
function renderEucalyptus(
  ctx: CanvasRenderingContext2D,
  spec: EucalyptusSpecimen,
  timeSeconds: number,
  reducedMotion: boolean,
  tones: Record<CyanotypeTone, TonePalette>
): void {
  const palette = tones[spec.tone];
  const samples = sampleDeformedSpine(spec.spine, timeSeconds, spec.motion, 28, reducedMotion);
  const rng = createRng(spec.seed);

  ctx.save();

  // Main woody stem
  drawTaperedStem(
    ctx,
    samples,
    spec.spine.baseWidth,
    spec.spine.tipWidth,
    rgba(palette.stem, spec.opacity * 0.92)
  );

  // Build leaf descriptor list
  const leaves: EucalyptusLeafOverride[] = spec.leavesOverride
    ? spec.leavesOverride
    : (() => {
        const list: EucalyptusLeafOverride[] = [];
        for (let i = 0; i < spec.leafCount; i++) {
          const frac = i / Math.max(1, spec.leafCount - 1);
          const s = spec.startS + frac * (spec.endS - spec.startS);
          const sizeBase =
            spec.leafSizeMax - (spec.leafSizeMax - spec.leafSizeMin) * Math.pow(frac, 0.8);
          const sides: Array<-1 | 1> = spec.paired ? [-1, 1] : [i % 2 === 0 ? -1 : 1];
          for (const side of sides) {
            list.push({
              s: Math.min(0.98, s + (side === 1 && spec.paired ? 0.015 : 0)),
              side,
              sizeX: sizeBase * rngRange(rng, 0.88, 1.12),
              sizeY:
                spec.leafShape === 'lanceolate'
                  ? sizeBase * rngRange(rng, 0.2, 0.27)
                  : sizeBase * rngRange(rng, 0.72, 0.92),
              angleOffset: side * rngRange(rng, 0.55, 1.05),
              petioleLen: rngRange(rng, 4, 8),
              opacityScale: rngRange(rng, 0.84, 1.0),
              shape: spec.leafShape,
            });
          }
        }
        return list;
      })();

  // Draw optional branching side stems
  if (spec.subBranches) {
    spec.subBranches.forEach((branch, bIdx) => {
      const attach = interpolateSpine(samples, branch.attachS);
      const branchFlutter = evaluateLeafFlutter(
        branch.attachS,
        100 + bIdx * 13,
        timeSeconds,
        spec.motion,
        reducedMotion
      );
      const startAngle = attach.angle + branch.angleOffset + branchFlutter.angleDelta * 0.7;

      // Sample mini curved sub-spine
      const subSegs = 12;
      const subSamples: SpineSample[] = [];
      let bx = attach.x;
      let by = attach.y;
      let bAng = startAngle;
      const stepLen = branch.length / subSegs;

      subSamples.push({ x: bx, y: by, angle: bAng, s: 0 });
      for (let k = 1; k <= subSegs; k++) {
        const ss = k / subSegs;
        bAng = startAngle + branch.curve * ss + branchFlutter.angleDelta * ss * 0.9;
        bx += Math.cos(bAng) * stepLen;
        by += Math.sin(bAng) * stepLen;
        subSamples.push({ x: bx, y: by, angle: bAng, s: ss });
      }

      drawTaperedStem(
        ctx,
        subSamples,
        spec.spine.baseWidth * 0.62,
        spec.spine.tipWidth * 0.75,
        rgba(palette.stem, spec.opacity * 0.9)
      );

      for (let li = 0; li < branch.leafCount; li++) {
        const lf = (li + 0.5) / branch.leafCount;
        const lpt = interpolateSpine(subSamples, 0.2 + lf * 0.78);
        const lSide: -1 | 1 = li % 2 === 0 ? -1 : 1;
        const lfState = evaluateLeafFlutter(
          branch.attachS + lf * 0.25,
          140 + bIdx * 20 + li,
          timeSeconds,
          spec.motion,
          reducedMotion
        );
        const lx = rngRange(rng, 38, 56) * branch.leafScale * (1 - lf * 0.22);
        const ly = lx * rngRange(rng, 0.78, 0.94);

        ctx.save();
        ctx.translate(lpt.x, lpt.y);
        ctx.rotate(lpt.angle + lSide * 0.75 + lfState.angleDelta);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(5, 0);
        ctx.strokeStyle = rgba(palette.stem, spec.opacity * 0.85);
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.translate(5, 0);
        ctx.scale(1, Math.max(0.72, lfState.twistScale));
        drawCyanotypeLeaf(
          ctx,
          'round',
          lx,
          ly,
          palette,
          spec.opacity * 0.94,
          spec.translucency,
          spec.veinStrength,
          rngRange(rng, -0.5, 0.5)
        );
        ctx.restore();
      }
    });
  }

  // Draw main branch leaves
  leaves.forEach((leaf, idx) => {
    const pt = interpolateSpine(samples, leaf.s);
    const flutter = evaluateLeafFlutter(leaf.s, idx, timeSeconds, spec.motion, reducedMotion);
    const asym = rngRange(rng, -0.65, 0.65);

    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.rotate(pt.angle + leaf.angleOffset + flutter.angleDelta);

    // Delicate petiole stalk
    if (leaf.petioleLen > 0) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(leaf.petioleLen, 0);
      ctx.strokeStyle = rgba(palette.stem, spec.opacity * (leaf.opacityScale ?? 1) * 0.88);
      ctx.lineWidth = Math.max(0.9, spec.spine.baseWidth * 0.42);
      ctx.stroke();
      ctx.translate(leaf.petioleLen, 0);
    }

    ctx.scale(1, Math.max(0.72, flutter.twistScale));
    drawCyanotypeLeaf(
      ctx,
      leaf.shape ?? spec.leafShape,
      leaf.sizeX,
      leaf.sizeY,
      palette,
      spec.opacity * (leaf.opacityScale ?? 1),
      spec.translucency,
      spec.veinStrength,
      asym
    );
    ctx.restore();
  });

  // Optional terminal apical leaf
  if (spec.terminalLeaf) {
    const tip = samples[samples.length - 1];
    const tipFlut = evaluateLeafFlutter(1, leaves.length + 3, timeSeconds, spec.motion, reducedMotion);
    ctx.save();
    ctx.translate(tip.x, tip.y);
    ctx.rotate(tip.angle + tipFlut.angleDelta);
    ctx.scale(1, Math.max(0.78, tipFlut.twistScale));
    drawCyanotypeLeaf(
      ctx,
      spec.leafShape,
      spec.leafSizeMin * 1.05,
      spec.leafShape === 'lanceolate' ? spec.leafSizeMin * 0.24 : spec.leafSizeMin * 0.72,
      palette,
      spec.opacity * 0.9,
      spec.translucency,
      spec.veinStrength,
      0.1
    );
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Draws finely divided feathery wild-carrot / lace leaf along Queen Anne's Lace lower stem.
 */
function drawFeatheryCarrotLeaf(
  ctx: CanvasRenderingContext2D,
  length: number,
  color: string,
  rng: () => number
): void {
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(length, 0);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.25;
  ctx.stroke();

  const segments = Math.max(4, Math.round(length / 13));
  for (let i = 1; i <= segments; i++) {
    const frac = i / segments;
    const x = frac * length;
    const branchLen = length * 0.38 * (1 - frac * 0.65) * rngRange(rng, 0.85, 1.15);

    for (const side of [-1, 1] as const) {
      const ang = side * rngRange(rng, 0.55, 0.95);
      const bx = x + Math.cos(ang) * branchLen;
      const by = Math.sin(ang) * branchLen;

      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(bx, by);
      ctx.lineWidth = 0.85;
      ctx.stroke();

      // Tiny lacy secondary forks
      const subLen = branchLen * 0.42;
      for (const subSide of [-1, 1] as const) {
        const subAng = ang + subSide * 0.55;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(ang) * branchLen * 0.55, Math.sin(ang) * branchLen * 0.55);
        ctx.lineTo(
          x + Math.cos(ang) * branchLen * 0.55 + Math.cos(subAng) * subLen,
          Math.sin(ang) * branchLen * 0.55 + Math.sin(subAng) * subLen
        );
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }
    }
  }
}

/**
 * Renders Queen Anne's Lace / wild carrot compound umbel with intricate lacy filigree florets.
 */
function renderUmbel(
  ctx: CanvasRenderingContext2D,
  spec: UmbelSpecimen,
  timeSeconds: number,
  reducedMotion: boolean,
  tones: Record<CyanotypeTone, TonePalette>
): void {
  const palette = tones[spec.tone];
  const samples = sampleDeformedSpine(spec.spine, timeSeconds, spec.motion, 28, reducedMotion);
  const rng = createRng(spec.seed);

  ctx.save();

  // Slender woody stem
  drawTaperedStem(
    ctx,
    samples,
    spec.spine.baseWidth,
    spec.spine.tipWidth,
    rgba(palette.stem, spec.opacity * 0.94)
  );

  // Feathery basal carrot foliage
  spec.basalFoliage.forEach((leaf, idx) => {
    const pt = interpolateSpine(samples, leaf.s);
    const flut = evaluateLeafFlutter(leaf.s, idx, timeSeconds, spec.motion, reducedMotion);
    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.rotate(pt.angle + leaf.angleOffset + flut.angleDelta);
    drawFeatheryCarrotLeaf(ctx, leaf.length, rgba(palette.stem, spec.opacity * 0.88), rng);
    ctx.restore();
  });

  // Umbel center at deformed stem tip
  const tip = samples[samples.length - 1];
  const headFlutter = evaluateLeafFlutter(1, 33, timeSeconds, spec.motion, reducedMotion);

  ctx.save();
  ctx.translate(tip.x, tip.y);
  ctx.rotate(tip.angle + Math.PI * 0.5 + headFlutter.angleDelta * 0.65);

  // Subtle translucent dome glow beneath the filigree spokes (zero radial gradient cost)
  ctx.fillStyle = rgba(palette.halo, spec.opacity * 0.07);
  ctx.beginPath();
  ctx.ellipse(0, -spec.radiusY * 0.1, spec.radiusX * 0.92, spec.radiusY * 0.92, 0, 0, Math.PI * 2);
  ctx.fill();

  // Radiating fine filigree rays (spokes)
  ctx.strokeStyle = rgba(palette.stem, spec.opacity * 0.72);
  ctx.lineWidth = 0.75;
  for (let r = 0; r < spec.rayCount; r++) {
    const ang = (r / spec.rayCount) * Math.PI * 2 + rngRange(rng, -0.05, 0.05);
    const distScale = rngRange(rng, 0.42, 1.02);
    const rx = Math.cos(ang) * spec.radiusX * distScale;
    const ry = Math.sin(ang) * spec.radiusY * distScale - spec.radiusY * 0.08;

    ctx.beginPath();
    ctx.moveTo(0, spec.radiusY * 0.12);
    ctx.quadraticCurveTo(rx * 0.45, ry * 0.35, rx, ry);
    ctx.stroke();
  }

  // Compound umbellets (clustered tiny 5-petal lace blossoms across the dome)
  // Golden-angle spiral distribution creates authentic natural umbel packing with open blue pinholes!
  const goldenAngle = 2.399963229728653;
  for (let u = 0; u < spec.umbelletCount; u++) {
    const radialNorm = Math.sqrt((u + 0.5) / spec.umbelletCount);
    const theta = u * goldenAngle + rngRange(rng, -0.14, 0.14);
    const ux = Math.cos(theta) * spec.radiusX * radialNorm * rngRange(rng, 0.88, 1.08);
    const uy = Math.sin(theta) * spec.radiusY * radialNorm * rngRange(rng, 0.88, 1.08) - spec.radiusY * 0.08;

    // Tiny individual breeze flutter per outer umbellet cluster
    const uFlut = evaluateLeafFlutter(0.95, u, timeSeconds, spec.motion, reducedMotion);
    const jitterX = Math.cos(theta) * uFlut.angleDelta * 14 * radialNorm;
    const jitterY = Math.sin(theta) * uFlut.angleDelta * 14 * radialNorm;

    const clusterSize = (4.8 + 4.4 * (0.4 + radialNorm * 0.6)) * spec.floretScale;
    const floretCount = Math.max(4, Math.round(5 + radialNorm * 4));

    ctx.save();
    ctx.translate(ux + jitterX, uy + jitterY);
    for (let f = 0; f < floretCount; f++) {
      const fAng = (f / floretCount) * Math.PI * 2 + rngRange(rng, -0.3, 0.3);
      const fDist = clusterSize * rngRange(rng, 0.22, 0.92);
      const fx = Math.cos(fAng) * fDist;
      const fy = Math.sin(fAng) * fDist;
      const petalR = (1.35 + rngRange(rng, 0, 1.35)) * spec.floretScale;

      // Miniature 4-petal or circular ivory floret
      ctx.fillStyle = rgba(palette.rim, spec.opacity * rngRange(rng, 0.78, 1.0));
      ctx.beginPath();
      ctx.arc(fx, fy, petalR, 0, Math.PI * 2);
      ctx.fill();

      // Tiny neighboring petal dots to give feathery lace silhouette
      if (petalR > 1.7) {
        ctx.fillStyle = rgba(palette.core, spec.opacity * 0.72);
        ctx.beginPath();
        ctx.arc(fx + petalR * 0.8, fy - petalR * 0.4, petalR * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  ctx.restore();
  ctx.restore();
}

/**
 * Draws an individual wildflower blossom head (daisy, side-profile daisy, thistle, star cluster, or bud).
 */
function drawWildflowerHead(
  ctx: CanvasRenderingContext2D,
  style: WildflowerHeadStyle,
  radius: number,
  petalCount: number,
  petalAspect: number,
  palette: TonePalette,
  alpha: number,
  rng: () => number
): void {
  if (style === 'daisy') {
    // Radiating slender ivory petals around dark cyanotype center disc
    for (let p = 0; p < petalCount; p++) {
      const ang = (p / petalCount) * Math.PI * 2 + rngRange(rng, -0.07, 0.07);
      const pLen = radius * rngRange(rng, 0.84, 1.12);
      const pWid = radius * petalAspect * rngRange(rng, 0.82, 1.15);

      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(radius * 0.24, 0);
      ctx.bezierCurveTo(
        pLen * 0.45,
        -pWid * 0.65,
        pLen * 0.92,
        -pWid * 0.55,
        pLen,
        0
      );
      ctx.bezierCurveTo(
        pLen * 0.92,
        pWid * 0.55,
        pLen * 0.45,
        pWid * 0.65,
        radius * 0.24,
        0
      );
      ctx.closePath();

      ctx.fillStyle = rgba(palette.rim, alpha * rngRange(rng, 0.88, 1.0));
      ctx.fill();
      ctx.restore();
    }

    // Cyanotype flower center: translucent pale rim with rich dark Prussian blue interior disc
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = rgba(palette.core, alpha * 0.72);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.19, 0, Math.PI * 2);
    ctx.fillStyle = rgba(palette.vein, 0.62);
    ctx.fill();
  } else if (style === 'sideDaisy') {
    // Side-viewed daisy with petals fanning upward in a half-arc above a rounded calyx cup
    ctx.beginPath();
    ctx.arc(0, 2, radius * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = rgba(palette.core, alpha * 0.88);
    ctx.fill();

    for (let p = 0; p < petalCount; p++) {
      const frac = p / Math.max(1, petalCount - 1);
      const ang = -Math.PI * 0.92 + frac * Math.PI * 0.84 + rngRange(rng, -0.05, 0.05);
      const pLen = radius * (0.72 + 0.36 * Math.sin(frac * Math.PI)) * rngRange(rng, 0.9, 1.08);
      const pWid = radius * petalAspect;

      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(radius * 0.15, 0);
      ctx.quadraticCurveTo(pLen * 0.55, -pWid * 0.7, pLen, 0);
      ctx.quadraticCurveTo(pLen * 0.55, pWid * 0.7, radius * 0.15, 0);
      ctx.closePath();
      ctx.fillStyle = rgba(palette.rim, alpha * rngRange(rng, 0.85, 1.0));
      ctx.fill();
      ctx.restore();
    }
  } else if (style === 'thistle') {
    // Tufted cornflower/thistle silhouette: plump cyanotype involucre cup + fine radiating feathery bristles
    ctx.beginPath();
    ctx.ellipse(0, radius * 0.15, radius * 0.38, radius * 0.32, 0, 0, Math.PI * 2);
    ctx.fillStyle = rgba(palette.core, alpha * 0.85);
    ctx.fill();

    for (let p = 0; p < petalCount; p++) {
      const frac = p / Math.max(1, petalCount - 1);
      const ang = -Math.PI * 1.02 + frac * Math.PI * 1.04 + rngRange(rng, -0.04, 0.04);
      const len = radius * rngRange(rng, 0.85, 1.15);

      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * radius * 0.2, Math.sin(ang) * radius * 0.2);
      ctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
      ctx.strokeStyle = rgba(palette.rim, alpha * rngRange(rng, 0.78, 1.0));
      ctx.lineWidth = Math.max(1.0, radius * 0.065);
      ctx.lineCap = 'round';
      ctx.stroke();

      // Tiny flared bristle tip
      ctx.beginPath();
      ctx.arc(Math.cos(ang) * len, Math.sin(ang) * len, radius * 0.06, 0, Math.PI * 2);
      ctx.fillStyle = rgba(palette.rim, alpha * 0.9);
      ctx.fill();
    }
  } else if (style === 'starCluster') {
    for (let p = 0; p < petalCount; p++) {
      const ang = (p / petalCount) * Math.PI * 2 + rngRange(rng, -0.08, 0.08);
      const pLen = radius * rngRange(rng, 0.78, 1.12);
      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(pLen * 0.55, 0, pLen * 0.45, radius * 0.16, 0, 0, Math.PI * 2);
      ctx.fillStyle = rgba(palette.rim, alpha * rngRange(rng, 0.82, 1.0));
      ctx.fill();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = rgba(palette.core, alpha * 0.92);
    ctx.fill();
  } else {
    // Delicate unopened bud / mini calyx
    ctx.beginPath();
    ctx.ellipse(0, -radius * 0.2, radius * 0.52, radius * 0.72, 0, 0, Math.PI * 2);
    ctx.fillStyle = rgba(palette.rim, alpha * 0.92);
    ctx.fill();
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.moveTo(0, -radius * 0.2);
      ctx.lineTo(k * radius * 0.22, -radius * 1.05);
      ctx.strokeStyle = rgba(palette.rim, alpha * 0.85);
      ctx.lineWidth = 1.0;
      ctx.stroke();
    }
  }
}

/**
 * Renders daisies, thistles, and delicate flowering wildflower stems.
 */
function renderWildflower(
  ctx: CanvasRenderingContext2D,
  spec: WildflowerSpecimen,
  timeSeconds: number,
  reducedMotion: boolean,
  tones: Record<CyanotypeTone, TonePalette>
): void {
  const palette = tones[spec.tone];
  const samples = sampleDeformedSpine(spec.spine, timeSeconds, spec.motion, 24, reducedMotion);
  const rng = createRng(spec.seed);

  ctx.save();

  drawTaperedStem(
    ctx,
    samples,
    spec.spine.baseWidth,
    spec.spine.tipWidth,
    rgba(palette.stem, spec.opacity * 0.94)
  );

  // Small stem leaves
  if (spec.stemLeaves) {
    spec.stemLeaves.forEach((leaf, idx) => {
      const pt = interpolateSpine(samples, leaf.s);
      const flut = evaluateLeafFlutter(leaf.s, idx, timeSeconds, spec.motion, reducedMotion);
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.angle + leaf.side * 0.62 + flut.angleDelta);
      drawCyanotypeLeaf(
        ctx,
        'lanceolate',
        leaf.length,
        leaf.width,
        palette,
        spec.opacity * 0.88,
        0.32,
        0.22,
        leaf.side * 0.25
      );
      ctx.restore();
    });
  }

  // Secondary branching flower heads
  if (spec.secondaryHeads) {
    spec.secondaryHeads.forEach((sub, idx) => {
      const pt = interpolateSpine(samples, sub.attachS);
      const flut = evaluateLeafFlutter(sub.attachS, 40 + idx, timeSeconds, spec.motion, reducedMotion);
      const ang = pt.angle + sub.branchAngle + flut.angleDelta * 0.8;
      const hx = pt.x + Math.cos(ang) * sub.branchLen;
      const hy = pt.y + Math.sin(ang) * sub.branchLen;

      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.quadraticCurveTo(
        (pt.x + hx) * 0.5,
        (pt.y + hy) * 0.5 - 4,
        hx,
        hy
      );
      ctx.strokeStyle = rgba(palette.stem, spec.opacity * 0.88);
      ctx.lineWidth = Math.max(0.85, spec.spine.tipWidth);
      ctx.stroke();

      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(ang + Math.PI * 0.5 + flut.angleDelta);
      drawWildflowerHead(
        ctx,
        sub.headStyle,
        sub.headRadius,
        sub.petalCount,
        0.26,
        palette,
        spec.opacity * 0.94,
        rng
      );
      ctx.restore();
    });
  }

  // Main flower head at tip
  const tip = samples[samples.length - 1];
  const headFlut = evaluateLeafFlutter(1, 9, timeSeconds, spec.motion, reducedMotion);

  ctx.save();
  ctx.translate(tip.x, tip.y);
  ctx.rotate(tip.angle + Math.PI * 0.5 + spec.headTilt + headFlut.angleDelta * 0.9);
  drawWildflowerHead(
    ctx,
    spec.headStyle,
    spec.headRadius,
    spec.petalCount,
    spec.petalAspect,
    palette,
    spec.opacity,
    rng
  );
  ctx.restore();

  ctx.restore();
}

/**
 * Renders slender bending wild grasses with arching narrow blades and articulated oat/wheat seed spikelets.
 */
function renderGrass(
  ctx: CanvasRenderingContext2D,
  spec: GrassSpecimen,
  timeSeconds: number,
  reducedMotion: boolean,
  tones: Record<CyanotypeTone, TonePalette>
): void {
  const palette = tones[spec.tone];
  const samples = sampleDeformedSpine(spec.spine, timeSeconds, spec.motion, 28, reducedMotion);
  const rng = createRng(spec.seed);

  ctx.save();

  // Slender curving culm
  drawTaperedStem(
    ctx,
    samples,
    spec.spine.baseWidth,
    spec.spine.tipWidth,
    rgba(palette.stem, spec.opacity * 0.92)
  );

  // Arching grass blades from lower-mid stem
  for (let b = 0; b < spec.bladeCount; b++) {
    const bs = 0.18 + (b / Math.max(1, spec.bladeCount)) * 0.42;
    const pt = interpolateSpine(samples, bs);
    const side: -1 | 1 = b % 2 === 0 ? -1 : 1;
    const flut = evaluateLeafFlutter(bs, b, timeSeconds, spec.motion, reducedMotion);
    const bladeLen = spec.bladeLength * rngRange(rng, 0.72, 1.15);
    const ang = pt.angle + side * rngRange(rng, 0.24, 0.56) + flut.angleDelta * 1.1;

    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(0, -1.6);
    ctx.quadraticCurveTo(bladeLen * 0.5, side * bladeLen * 0.14 - 1.2, bladeLen, side * bladeLen * 0.34);
    ctx.quadraticCurveTo(bladeLen * 0.48, side * bladeLen * 0.14 + 1.4, 0, 1.6);
    ctx.closePath();
    ctx.fillStyle = rgba(palette.core, spec.opacity * 0.84);
    ctx.fill();
    ctx.restore();
  }

  // Seed panicle / spikelets along upper stem
  if (spec.style === 'wisp') {
    // Ultra-fine wispy diverging forks (upper-center background)
    for (let k = 0; k < spec.spikeletCount; k++) {
      const ss = spec.panicleStartS + (k / Math.max(1, spec.spikeletCount - 1)) * (1 - spec.panicleStartS);
      const pt = interpolateSpine(samples, ss);
      const flut = evaluateLeafFlutter(ss, 20 + k, timeSeconds, spec.motion, reducedMotion);
      const forkAng = pt.angle + (k % 2 === 0 ? -0.35 : 0.42) + flut.angleDelta;
      const forkLen = spec.spikeletLength * rngRange(rng, 0.85, 1.45);
      const ex = pt.x + Math.cos(forkAng) * forkLen;
      const ey = pt.y + Math.sin(forkAng) * forkLen;

      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = rgba(palette.stem, spec.opacity * 0.78);
      ctx.lineWidth = 0.7;
      ctx.stroke();

      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(forkAng);
      ctx.beginPath();
      ctx.ellipse(5, 0, 6.5, 2.6, 0, 0, Math.PI * 2);
      ctx.fillStyle = rgba(palette.rim, spec.opacity * 0.92);
      ctx.fill();
      ctx.restore();
    }
  } else {
    // Oat or wheat articulated spikelets tapering upward
    for (let k = 0; k < spec.spikeletCount; k++) {
      const frac = k / Math.max(1, spec.spikeletCount - 1);
      const ss = spec.panicleStartS + frac * (0.99 - spec.panicleStartS);
      const pt = interpolateSpine(samples, ss);
      const side: -1 | 1 = k % 2 === 0 ? -1 : 1;
      const flut = evaluateLeafFlutter(ss, 30 + k, timeSeconds, spec.motion, reducedMotion);

      const sLen = spec.spikeletLength * (1.08 - frac * 0.48) * rngRange(rng, 0.84, 1.15);
      const sWid = Math.max(2.1, sLen * (spec.style === 'oat' ? 0.14 : 0.17));
      const ang =
        pt.angle +
        side * (spec.style === 'oat' ? 0.28 : 0.22) * (1 - frac * 0.35) +
        flut.angleDelta * 0.95;

      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(ang);

      // Delicate hair-thin pedicel + tapered grain glume + fine awn bristle
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(sLen * 0.4, -sWid, sLen, 0);
      ctx.quadraticCurveTo(sLen * 0.4, sWid, 0, 0);
      ctx.closePath();
      ctx.fillStyle = rgba(palette.rim, spec.opacity * rngRange(rng, 0.82, 1.0));
      ctx.fill();

      // Delicate awn hair extending past seed tip
      ctx.beginPath();
      ctx.moveTo(sLen * 0.88, 0);
      ctx.lineTo(sLen * 1.48, side * sWid * 0.6);
      ctx.strokeStyle = rgba(palette.rim, spec.opacity * 0.72);
      ctx.lineWidth = 0.55;
      ctx.stroke();

      ctx.restore();
    }
  }

  ctx.restore();
}

/**
 * Renders delicate flowering sprigs (baby's breath, elderflower panicles, bottom-left spikelet arc,
 * and crisp bright foreground oak/parsley leaf clusters).
 */
function renderSprig(
  ctx: CanvasRenderingContext2D,
  spec: SprigSpecimen,
  timeSeconds: number,
  reducedMotion: boolean,
  tones: Record<CyanotypeTone, TonePalette>
): void {
  const palette = tones[spec.tone];
  const samples = sampleDeformedSpine(spec.spine, timeSeconds, spec.motion, 24, reducedMotion);
  const rng = createRng(spec.seed);

  ctx.save();

  drawTaperedStem(
    ctx,
    samples,
    spec.spine.baseWidth,
    spec.spine.tipWidth,
    rgba(palette.stem, spec.opacity * 0.94)
  );

  if (spec.style === 'spikeletArc') {
    // Bottom-left arching flowering spike with dozens of miniature ivory buds & tiny leaves
    for (let i = 0; i < spec.branchCount; i++) {
      const frac = i / Math.max(1, spec.branchCount - 1);
      const s = 0.16 + frac * 0.83;
      const pt = interpolateSpine(samples, s);
      const side: -1 | 1 = i % 2 === 0 ? -1 : 1;
      const flut = evaluateLeafFlutter(s, i, timeSeconds, spec.motion, reducedMotion);

      const twigLen = (14 - frac * 6) * spec.blossomScale * rngRange(rng, 0.8, 1.25);
      const ang = pt.angle + side * rngRange(rng, 0.45, 0.95) + flut.angleDelta;

      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(twigLen, 0);
      ctx.strokeStyle = rgba(palette.stem, spec.opacity * 0.86);
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Tiny cluster of 2-3 ivory buds at twig tip
      for (let b = 0; b < 3; b++) {
        const bx = twigLen + (b - 1) * 2.4;
        const by = (b === 1 ? -2.2 : 1.5) * side;
        ctx.beginPath();
        ctx.ellipse(bx, by, 3.2 * (1 - frac * 0.35), 2.1 * (1 - frac * 0.35), 0.3, 0, Math.PI * 2);
        ctx.fillStyle = rgba(palette.rim, spec.opacity * rngRange(rng, 0.84, 1.0));
        ctx.fill();
      }
      ctx.restore();
    }
  } else if (spec.style === 'babysBreath' || spec.style === 'elderflower') {
    const startFrac = spec.style === 'elderflower' ? 0.56 : 0.38;
    for (let i = 0; i < spec.branchCount; i++) {
      const frac = i / Math.max(1, spec.branchCount - 1);
      const s = startFrac + frac * (0.98 - startFrac);
      const pt = interpolateSpine(samples, s);
      const side: -1 | 1 = i % 2 === 0 ? -1 : 1;
      const flut = evaluateLeafFlutter(s, i, timeSeconds, spec.motion, reducedMotion);

      const twigLen =
        (spec.style === 'elderflower' ? 46 : 52) *
        (1.05 - frac * 0.45) *
        rngRange(rng, 0.75, 1.22);
      const ang = pt.angle + side * spec.spreadAngle * rngRange(rng, 0.45, 1.1) + flut.angleDelta;

      const ex = pt.x + Math.cos(ang) * twigLen;
      const ey = pt.y + Math.sin(ang) * twigLen;

      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.quadraticCurveTo((pt.x + ex) * 0.5, (pt.y + ey) * 0.5 - 3, ex, ey);
      ctx.strokeStyle = rgba(palette.stem, spec.opacity * 0.82);
      ctx.lineWidth = 0.85;
      ctx.stroke();

      // Forked sub-twigs with tiny crisp 4-5 petal flowerets
      const subCount = spec.style === 'elderflower' ? 4 : 3;
      for (let sub = 0; sub < subCount; sub++) {
        const subAng = ang + (sub - (subCount - 1) * 0.5) * 0.55;
        const subLen = twigLen * rngRange(rng, 0.25, 0.48);
        const fx = ex + Math.cos(subAng) * subLen;
        const fy = ey + Math.sin(subAng) * subLen;

        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(fx, fy);
        ctx.strokeStyle = rgba(palette.stem, spec.opacity * 0.72);
        ctx.lineWidth = 0.65;
        ctx.stroke();

        // Tiny multi-petal starlet blossom
        const r = (spec.style === 'elderflower' ? 4.4 : 3.4) * spec.blossomScale * rngRange(rng, 0.8, 1.2);
        ctx.save();
        ctx.translate(fx, fy);
        const petals = 5;
        ctx.fillStyle = rgba(palette.rim, spec.opacity * rngRange(rng, 0.85, 1.0));
        for (let p = 0; p < petals; p++) {
          const pa = (p / petals) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(Math.cos(pa) * r * 0.62, Math.sin(pa) * r * 0.62, r * 0.48, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  } else {
    // foregroundOak: natural organic asymmetrical pressed-herbarium leafy sprigs along bottom-center-right
    for (let i = 0; i < spec.branchCount; i++) {
      const frac = i / Math.max(1, spec.branchCount - 1);
      const s = 0.2 + frac * 0.78;
      const pt = interpolateSpine(samples, s);
      const side: -1 | 1 = i % 2 === 0 ? -1 : 1;
      const flut = evaluateLeafFlutter(s, i, timeSeconds, spec.motion, reducedMotion);

      const leafLen = (44 - frac * 12) * spec.blossomScale * rngRange(rng, 0.78, 1.24);
      const leafWid = leafLen * rngRange(rng, 0.42, 0.68);
      const ang = pt.angle + side * rngRange(rng, 0.38, 1.12) + flut.angleDelta;
      const stemLen = rngRange(rng, 6, 14);

      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(stemLen, 0);
      ctx.strokeStyle = rgba(palette.stem, spec.opacity * 0.9);
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.translate(stemLen, 0);
      ctx.scale(1, Math.max(0.75, flut.twistScale));

      // Sculpted organic asymmetrical toothed herbarium leaflet
      const asym = rngRange(rng, -0.25, 0.25);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(leafLen * 0.22, -leafWid * (0.45 + asym), leafLen * 0.36, -leafWid * 0.22);
      ctx.quadraticCurveTo(leafLen * 0.58, -leafWid * (0.72 - asym), leafLen * 0.76, -leafWid * 0.28);
      ctx.quadraticCurveTo(leafLen * 0.92, -leafWid * 0.16, leafLen, asym * 6);
      ctx.quadraticCurveTo(leafLen * 0.88, leafWid * 0.24, leafLen * 0.68, leafWid * (0.58 + asym));
      ctx.quadraticCurveTo(leafLen * 0.48, leafWid * 0.22, leafLen * 0.32, leafWid * (0.48 - asym));
      ctx.quadraticCurveTo(leafLen * 0.16, leafWid * 0.22, 0, 0);
      ctx.closePath();

      ctx.fillStyle = rgba(palette.rim, spec.opacity * rngRange(rng, 0.9, 1.0));
      ctx.fill();
      ctx.restore();
    }
  }

  ctx.restore();
}

/**
 * Renders any BotanicalSpecimen according to its botanical family.
 */
export function renderSpecimen(
  ctx: CanvasRenderingContext2D,
  specimen: BotanicalSpecimen,
  timeSeconds: number,
  reducedMotion: boolean,
  tones: Record<CyanotypeTone, TonePalette> = DEFAULT_TONES
): void {
  switch (specimen.family) {
    case 'fern':
      renderFern(ctx, specimen, timeSeconds, reducedMotion, tones);
      break;
    case 'eucalyptus':
      renderEucalyptus(ctx, specimen, timeSeconds, reducedMotion, tones);
      break;
    case 'umbel':
      renderUmbel(ctx, specimen, timeSeconds, reducedMotion, tones);
      break;
    case 'wildflower':
      renderWildflower(ctx, specimen, timeSeconds, reducedMotion, tones);
      break;
    case 'grass':
      renderGrass(ctx, specimen, timeSeconds, reducedMotion, tones);
      break;
    case 'sprig':
      renderSprig(ctx, specimen, timeSeconds, reducedMotion, tones);
      break;
  }
}
