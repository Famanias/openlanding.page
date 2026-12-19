// 3D-projected elevated railway network (viaduct piers, box-girder deck, sleepers, twin parallel tracks,
// guardrails, pulsing trackside signals) and articulated multi-carriage futuristic trains.
// Every element projects through the exact same CameraConfig and TrackSpline so trains never detach,
// float, derail, or break depth order around curves.

import { IntroProgress } from './introTimeline';
import { clamp, lerp, lerpColor, PALETTE, rgba } from './palette';
import {
  CameraConfig,
  CarriageState,
  PierPlacement,
  ProjectedPoint,
  projectPoint,
  RAILWAY_SPEC,
  TrackSpline,
  TrainInstance,
  TrainTrafficEngine,
  v3Add,
  v3Scale,
  Vec3,
} from './railwayMath';
import { PrintPatterns } from './textures';

interface TrackSignal {
  trackIndex: 0 | 1;
  distance: number;
  lateral: number;
}

const TRACK_SIGNALS: TrackSignal[] = [
  { trackIndex: 0, distance: 34, lateral: -RAILWAY_SPEC.deckWidth * 0.54 },
  { trackIndex: 1, distance: 78, lateral: RAILWAY_SPEC.deckWidth * 0.54 },
  { trackIndex: 0, distance: 165, lateral: -RAILWAY_SPEC.deckWidth * 0.54 },
  { trackIndex: 1, distance: 242, lateral: RAILWAY_SPEC.deckWidth * 0.54 },
];

function quad(
  ctx: CanvasRenderingContext2D,
  p0: ProjectedPoint,
  p1: ProjectedPoint,
  p2: ProjectedPoint,
  p3: ProjectedPoint,
  fill: string,
  stroke?: string,
  lineWidth = 1.2
): void {
  if (!p0.visible || !p1.visible || !p2.visible || !p3.visible) return;
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.lineTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.lineTo(p3.x, p3.y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke && lineWidth > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

/** Atmospheric depth tint blending dark near-black/copper into warm amber haze in the distance */
function depthTint(baseHex: string, depth: number, strength = 0.72): string {
  const haze = clamp((depth - 90) / 360, 0, 1) * strength;
  return lerpColor(baseHex, PALETTE.atmosphericAmber, haze);
}

/** Renders a single viaduct pier (X-braced steel lattice truss tower or far concrete portal column) */
function drawViaductPier(
  ctx: CanvasRenderingContext2D,
  pier: PierPlacement,
  cam: CameraConfig,
  buildProgress: number
): void {
  if (buildProgress <= 0.01) return;

  const halfSpan = RAILWAY_SPEC.deckWidth * 0.42;
  const topY = -RAILWAY_SPEC.deckHeight + 0.1;
  const fullBottomY = RAILWAY_SPEC.groundY;
  // Piers extend upward from canyon mist during Phase 3
  const currentTopY = lerp(fullBottomY + 12, topY, buildProgress);

  const leftTopW = v3Add(pier.pos, v3Add(v3Scale(pier.right, -halfSpan), { x: 0, y: currentTopY, z: 0 }));
  const rightTopW = v3Add(pier.pos, v3Add(v3Scale(pier.right, halfSpan), { x: 0, y: currentTopY, z: 0 }));
  const leftBotW = v3Add(pier.pos, v3Add(v3Scale(pier.right, -halfSpan * 1.06), { x: 0, y: fullBottomY, z: 0 }));
  const rightBotW = v3Add(pier.pos, v3Add(v3Scale(pier.right, halfSpan * 1.06), { x: 0, y: fullBottomY, z: 0 }));

  const lt = projectPoint(leftTopW, cam);
  const rt = projectPoint(rightTopW, cam);
  const lb = projectPoint(leftBotW, cam);
  const rb = projectPoint(rightBotW, cam);
  if (!lt.visible || !rt.visible) return;

  const depth = (lt.depth + rt.depth) * 0.5;
  const lw = clamp(1.9 * (80 / Math.max(30, depth)), 0.7, 2.8);

  if (pier.style === 'concrete-portal') {
    // Far-distance sleek arched twin-leg concrete/steel viaduct pier (matches far right colonnade!)
    const colW = clamp(lt.scale * 0.92, 2.2, 11);
    const colFill = depthTint(PALETTE.deepBrown, depth, 0.78);
    const colLit = depthTint(PALETTE.burntOrange, depth, 0.65);
    const ink = depthTint(PALETTE.inkBlack, depth, 0.68);

    // Horizontal capital cross-beam under viaduct deck
    ctx.strokeStyle = colFill;
    ctx.lineWidth = Math.max(3, colW * 0.85);
    ctx.beginPath();
    ctx.moveTo(lt.x - colW * 0.3, lt.y);
    ctx.lineTo(rt.x + colW * 0.3, rt.y);
    ctx.stroke();

    // Twin vertical columns
    for (const [topP, botP] of [
      [lt, lb],
      [rt, rb],
    ]) {
      ctx.fillStyle = colFill;
      ctx.fillRect(topP.x - colW * 0.5, topP.y, colW, Math.max(8, botP.y - topP.y));
      ctx.fillStyle = colLit;
      ctx.fillRect(topP.x - colW * 0.5, topP.y, Math.max(1.2, colW * 0.32), Math.max(8, botP.y - topP.y));
      ctx.strokeStyle = ink;
      ctx.lineWidth = lw;
      ctx.strokeRect(topP.x - colW * 0.5, topP.y, colW, Math.max(8, botP.y - topP.y));
    }
    return;
  }

  // Foreground & Midground heavy X-BRACED STEEL LATTICE TRUSS TOWER PIER
  const ink = depthTint(PALETTE.nearBlack, depth, 0.55);
  const steelLit = depthTint(PALETTE.burntOrange, depth, 0.52);
  const strutW = clamp(lt.scale * 0.55, 2.2, 10.5);

  // Dark backing silhouette for the two vertical main legs
  for (const [topP, botP] of [
    [lt, lb],
    [rt, rb],
  ]) {
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.moveTo(topP.x - strutW * 0.5, topP.y);
    ctx.lineTo(topP.x + strutW * 0.5, topP.y);
    ctx.lineTo(botP.x + strutW * 0.55, botP.y);
    ctx.lineTo(botP.x - strutW * 0.55, botP.y);
    ctx.closePath();
    ctx.fill();

    // Sunlit inner steel flange highlight
    ctx.strokeStyle = steelLit;
    ctx.lineWidth = Math.max(1.2, strutW * 0.28);
    ctx.beginPath();
    ctx.moveTo(topP.x - strutW * 0.22, topP.y);
    ctx.lineTo(botP.x - strutW * 0.22, botP.y);
    ctx.stroke();
  }

  // Horizontal & X-diagonal lattice bracing bays between the twin legs
  const bays = 8;
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(1.2, lw * 1.15);
  ctx.beginPath();
  for (let b = 0; b < bays; b++) {
    const t0 = b / bays;
    const t1 = (b + 1) / bays;
    const lx0 = lerp(lt.x, lb.x, t0);
    const ly0 = lerp(lt.y, lb.y, t0);
    const rx0 = lerp(rt.x, rb.x, t0);
    const ry0 = lerp(rt.y, rb.y, t0);
    const lx1 = lerp(lt.x, lb.x, t1);
    const ly1 = lerp(lt.y, lb.y, t1);
    const rx1 = lerp(rt.x, rb.x, t1);
    const ry1 = lerp(rt.y, rb.y, t1);

    // Horizontal tie beam
    ctx.moveTo(lx0, ly0);
    ctx.lineTo(rx0, ry0);
    // Cross diagonals
    ctx.moveTo(lx0, ly0);
    ctx.lineTo(rx1, ry1);
    ctx.moveTo(rx0, ry0);
    ctx.lineTo(lx1, ly1);
  }
  ctx.stroke();

  // Warm rim highlight along cross-bracing
  ctx.strokeStyle = rgba(PALETTE.sunlitCopper, 0.35);
  ctx.lineWidth = Math.max(0.7, lw * 0.55);
  ctx.beginPath();
  for (let b = 0; b < bays; b++) {
    const t0 = b / bays;
    const t1 = (b + 1) / bays;
    ctx.moveTo(lerp(lt.x, lb.x, t0), lerp(lt.y, lb.y, t0) - 1);
    ctx.lineTo(lerp(rt.x, rb.x, t1), lerp(rt.y, rb.y, t1) - 1);
  }
  ctx.stroke();

  // Heavy capital crosshead collar supporting the box girder
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(lt.x - strutW, lt.y - strutW * 0.3);
  ctx.lineTo(rt.x + strutW, rt.y - strutW * 0.3);
  ctx.lineTo(rt.x + strutW * 0.6, lt.y + strutW * 1.15);
  ctx.lineTo(lt.x - strutW * 0.6, lt.y + strutW * 1.15);
  ctx.closePath();
  ctx.fill();
}

/** Projects a local offset from a carriage center using its true articulated body frame */
function projectCarriagePoint(
  car: CarriageState,
  forwardOff: number,
  rightOff: number,
  upOff: number,
  cam: CameraConfig
): ProjectedPoint {
  const base = car.centerFrame.pos;
  const p: Vec3 = {
    x: base.x + car.bodyForward.x * forwardOff + car.bodyRight.x * rightOff,
    y: base.y + upOff,
    z: base.z + car.bodyForward.z * forwardOff + car.bodyRight.z * rightOff,
  };
  return projectPoint(p, cam);
}

/** Draws flexible dark bellows coupler connecting carriage i-1 and carriage i across curves */
function drawBellowsCoupler(
  ctx: CanvasRenderingContext2D,
  frontCar: CarriageState,
  rearCar: CarriageState,
  cam: CameraConfig
): void {
  const hw = frontCar.width * 0.42;
  const hTop = frontCar.height * 0.88;
  const hBot = 0.24;

  // Rear face of front carriage & front face of rear carriage
  const fL = projectCarriagePoint(frontCar, -frontCar.length * 0.5, -hw, hTop, cam);
  const fR = projectCarriagePoint(frontCar, -frontCar.length * 0.5, hw, hTop, cam);
  const fLB = projectCarriagePoint(frontCar, -frontCar.length * 0.5, -hw, hBot, cam);
  const fRB = projectCarriagePoint(frontCar, -frontCar.length * 0.5, hw, hBot, cam);

  const rL = projectCarriagePoint(rearCar, rearCar.length * 0.5, -hw, hTop, cam);
  const rR = projectCarriagePoint(rearCar, rearCar.length * 0.5, hw, hTop, cam);
  const rLB = projectCarriagePoint(rearCar, rearCar.length * 0.5, -hw, hBot, cam);
  const rRB = projectCarriagePoint(rearCar, rearCar.length * 0.5, hw, hBot, cam);

  const depth = (fL.depth + rL.depth) * 0.5;
  const dark = depthTint(PALETTE.nearBlack, depth, 0.55);
  const rib = depthTint(PALETTE.deepBrown, depth, 0.55);

  quad(ctx, fL, fR, rR, rL, rib, dark, 0.9);
  quad(ctx, fL, rL, rLB, fLB, dark, dark, 0.8);
  quad(ctx, fR, rR, rRB, fRB, dark, dark, 0.8);
}

/** Draws a single articulated 3D projected carriage with aerodynamic nose/tail, lit windows, and headlights */
function drawCarriage(
  ctx: CanvasRenderingContext2D,
  train: TrainInstance,
  car: CarriageState,
  cam: CameraConfig,
  lightsAlpha: number
): void {
  const halfL = car.length * 0.5;
  const halfW = car.width * 0.5;
  const roofW = halfW * 0.78;
  const bodyH = car.height;
  const skirtY = 0.16;
  const midY = bodyH * 0.52;

  const depth = projectPoint(car.centerFrame.pos, cam).depth;
  const lw = clamp(1.75 * (75 / Math.max(24, depth)), 0.65, 2.3);

  const ink = depthTint(PALETTE.inkBlack, depth, 0.52);
  const roofCol = depthTint(PALETTE.trainRoof, depth, 0.58);
  const darkSide = depthTint(PALETTE.trainSteel, depth, 0.55);
  const litSide = depthTint(train.def.accentColor, depth, 0.48);
  const stripeCol = depthTint(PALETTE.sunlitCopper, depth, 0.45);
  const bogieCol = depthTint(PALETTE.nearBlack, depth, 0.55);

  // Aerodynamic nose/tail shaping
  const frontTopOff = car.isLead
    ? train.def.variant === 'shinkansen-express'
      ? halfL * 0.42
      : halfL * 0.72
    : halfL;
  const rearTopOff = car.isTail
    ? train.def.variant === 'shinkansen-express'
      ? -halfL * 0.55
      : -halfL * 0.8
    : -halfL;

  // Project 3D carriage hull vertices
  // Bottom bogie plane
  const bFL = projectCarriagePoint(car, halfL, -halfW, skirtY, cam);
  const bFR = projectCarriagePoint(car, halfL, halfW, skirtY, cam);
  const bRL = projectCarriagePoint(car, -halfL, -halfW, skirtY, cam);
  const bRR = projectCarriagePoint(car, -halfL, halfW, skirtY, cam);

  // Mid waist plane (slightly wider metallic bumper crease)
  const mFL = projectCarriagePoint(car, halfL * (car.isLead ? 0.92 : 1), -halfW * 1.03, midY, cam);
  const mFR = projectCarriagePoint(car, halfL * (car.isLead ? 0.92 : 1), halfW * 1.03, midY, cam);
  const mRL = projectCarriagePoint(car, -halfL * (car.isTail ? 0.94 : 1), -halfW * 1.03, midY, cam);
  const mRR = projectCarriagePoint(car, -halfL * (car.isTail ? 0.94 : 1), halfW * 1.03, midY, cam);

  // Sloped upper roof plane
  const tFL = projectCarriagePoint(car, frontTopOff, -roofW, bodyH, cam);
  const tFR = projectCarriagePoint(car, frontTopOff, roofW, bodyH, cam);
  const tRL = projectCarriagePoint(car, rearTopOff, -roofW, bodyH, cam);
  const tRR = projectCarriagePoint(car, rearTopOff, roofW, bodyH, cam);

  if (!bFL.visible || !bFR.visible || !bRL.visible || !bRR.visible) return;

  // 1. Subtle ground contact shadow beneath bogie undercarriage
  const sFL = projectCarriagePoint(car, halfL * 1.04, -halfW * 1.15, 0.04, cam);
  const sFR = projectCarriagePoint(car, halfL * 1.04, halfW * 1.15, 0.04, cam);
  const sRL = projectCarriagePoint(car, -halfL * 1.04, -halfW * 1.15, 0.04, cam);
  const sRR = projectCarriagePoint(car, -halfL * 1.04, halfW * 1.15, 0.04, cam);
  quad(ctx, sFL, sFR, sRR, sRL, rgba(PALETTE.inkBlack, 0.45));

  // 2. Headlight projection cone on track deck ahead of lead carriage
  if (car.isLead && lightsAlpha > 0.1 && depth < 270) {
    const beamLen = 14;
    const hL0 = projectCarriagePoint(car, halfL * 0.95, -halfW * 0.6, 0.45, cam);
    const hR0 = projectCarriagePoint(car, halfL * 0.95, halfW * 0.6, 0.45, cam);
    const hL1 = projectCarriagePoint(car, halfL + beamLen, -halfW * 1.45, 0.08, cam);
    const hR1 = projectCarriagePoint(car, halfL + beamLen, halfW * 1.45, 0.08, cam);
    if (hL0.visible && hL1.visible && hR1.visible) {
      const grad = ctx.createLinearGradient(
        (hL0.x + hR0.x) * 0.5,
        (hL0.y + hR0.y) * 0.5,
        (hL1.x + hR1.x) * 0.5,
        (hL1.y + hR1.y) * 0.5
      );
      grad.addColorStop(0, rgba(PALETTE.windowHot, 0.46 * lightsAlpha));
      grad.addColorStop(1, rgba(PALETTE.windowAmber, 0));
      quad(ctx, hL0, hR0, hR1, hL1, grad as unknown as string);
    }
  }

  // Determine which lateral side faces camera & which faces the sun
  const leftSideVisible = (bRL.x - bFL.x) * (tFL.y - bFL.y) - (bRL.y - bFL.y) * (tFL.x - bFL.x) < 0;
  const rightSideVisible = (bFR.x - bRR.x) * (tRR.y - bRR.y) - (bFR.y - bRR.y) * (tRR.x - bRR.x) < 0;
  const frontFaceVisible = (bFR.x - bFL.x) * (tFL.y - bFL.y) - (bFR.y - bFL.y) * (tFL.x - bFL.x) > 0;
  const rearFaceVisible = (bRL.x - bRR.x) * (tRR.y - bRR.y) - (bRL.y - bRR.y) * (tRR.x - bRR.x) > 0;

  // Draw helper for passenger window band along visible side wall
  const drawSideWindows = (sideSign: -1 | 1, isLitWall: boolean) => {
    const winCount = train.def.variant === 'heavy-freight-liner' ? 3 : 5;
    const startF = car.isLead ? frontTopOff * 0.72 : halfL * 0.82;
    const endF = car.isTail ? rearTopOff * 0.78 : -halfL * 0.82;
    const span = startF - endF;

    for (let w = 0; w < winCount; w++) {
      const f0 = startF - (w + 0.14) * (span / winCount);
      const f1 = startF - (w + 0.84) * (span / winCount);
      const wTop0 = projectCarriagePoint(car, f0, sideSign * (halfW * 0.92), bodyH * 0.84, cam);
      const wTop1 = projectCarriagePoint(car, f1, sideSign * (halfW * 0.92), bodyH * 0.84, cam);
      const wBot1 = projectCarriagePoint(car, f1, sideSign * (halfW * 1.01), bodyH * 0.58, cam);
      const wBot0 = projectCarriagePoint(car, f0, sideSign * (halfW * 1.01), bodyH * 0.58, cam);

      const glowCol =
        lightsAlpha > 0.15
          ? lerpColor(PALETTE.windowAmber, PALETTE.windowHot, isLitWall ? 0.6 : 0.35)
          : PALETTE.nearBlack;
      quad(ctx, wTop0, wTop1, wBot1, wBot0, glowCol, ink, Math.max(0.5, lw * 0.5));
    }
  };

  // 3. Draw visible side walls (lower skirt + burnt orange mid-panel + upper sloped window wall)
  if (leftSideVisible) {
    const isSunFace = car.bodyRight.x < 0;
    const wallCol = isSunFace ? litSide : darkSide;
    // Lower undercarriage bogie skirt
    quad(ctx, bFL, bRL, mRL, mFL, bogieCol, ink, lw);
    // Upper sloped body wall
    quad(ctx, mFL, mRL, tRL, tFL, wallCol, ink, lw);
    // Crisp burnt-orange livery trim band
    const stFL = projectCarriagePoint(car, halfL * 0.88, -halfW * 1.02, midY + 0.16, cam);
    const stRL = projectCarriagePoint(car, -halfL * 0.88, -halfW * 1.02, midY + 0.16, cam);
    const sbFL = projectCarriagePoint(car, halfL * 0.88, -halfW * 1.02, midY - 0.16, cam);
    const sbRL = projectCarriagePoint(car, -halfL * 0.88, -halfW * 1.02, midY - 0.16, cam);
    quad(ctx, stFL, stRL, sbRL, sbFL, stripeCol);
    drawSideWindows(-1, isSunFace);
  }

  if (rightSideVisible) {
    const isSunFace = car.bodyRight.x >= 0;
    const wallCol = isSunFace ? litSide : darkSide;
    quad(ctx, bRR, bFR, mFR, mRR, bogieCol, ink, lw);
    quad(ctx, mRR, mFR, tFR, tRR, wallCol, ink, lw);
    const stFR = projectCarriagePoint(car, halfL * 0.88, halfW * 1.02, midY + 0.16, cam);
    const stRR = projectCarriagePoint(car, -halfL * 0.88, halfW * 1.02, midY + 0.16, cam);
    const sbFR = projectCarriagePoint(car, halfL * 0.88, halfW * 1.02, midY - 0.16, cam);
    const sbRR = projectCarriagePoint(car, -halfL * 0.88, halfW * 1.02, midY - 0.16, cam);
    quad(ctx, stRR, stFR, sbFR, sbRR, stripeCol);
    drawSideWindows(1, isSunFace);
  }

  // 4. Roof panel + rooftop HVAC vents
  quad(ctx, tFL, tFR, tRR, tRL, roofCol, ink, lw);
  // Rooftop center spine strip / HVAC units
  const hvFL = projectCarriagePoint(car, halfL * 0.32, -roofW * 0.42, bodyH + 0.16, cam);
  const hvFR = projectCarriagePoint(car, halfL * 0.32, roofW * 0.42, bodyH + 0.16, cam);
  const hvRL = projectCarriagePoint(car, -halfL * 0.32, -roofW * 0.42, bodyH + 0.16, cam);
  const hvRR = projectCarriagePoint(car, -halfL * 0.32, roofW * 0.42, bodyH + 0.16, cam);
  quad(ctx, hvFL, hvFR, hvRR, hvRL, depthTint(PALETTE.deepBrown, depth, 0.5), ink, lw * 0.65);

  // 5. Rear face (with glowing red rear signal tail lights on tail carriage)
  if (rearFaceVisible) {
    quad(ctx, bRL, bRR, mRR, mRL, bogieCol, ink, lw);
    quad(ctx, mRL, mRR, tRR, tRL, darkSide, ink, lw);
    if (car.isTail && lightsAlpha > 0.1) {
      for (const side of [-0.58, 0.58]) {
        const tl = projectCarriagePoint(car, -halfL * 0.98, side * halfW, midY * 0.92, cam);
        if (tl.visible) {
          const r = clamp(tl.scale * 0.28, 1.4, 5.2);
          ctx.fillStyle = rgba(PALETTE.activeSignal, 0.92 * lightsAlpha);
          ctx.beginPath();
          ctx.arc(tl.x, tl.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  // 6. Aerodynamic angular front nose (windshield, burnt-orange nose fairing, glowing dual headlights)
  if (frontFaceVisible || car.isLead) {
    // Lower cowcatcher / bumper wedge
    quad(ctx, bFL, bFR, mFR, mFL, litSide, ink, lw);
    // Sloped aerodynamic upper nose + wraparound cockpit visor
    quad(ctx, mFL, mFR, tFR, tFL, litSide, ink, lw);

    if (car.isLead) {
      // Dark wraparound cockpit windshield visor
      const wTopL = projectCarriagePoint(car, lerp(halfL * 0.92, frontTopOff, 0.72), -roofW * 0.85, bodyH * 0.88, cam);
      const wTopR = projectCarriagePoint(car, lerp(halfL * 0.92, frontTopOff, 0.72), roofW * 0.85, bodyH * 0.88, cam);
      const wBotL = projectCarriagePoint(car, lerp(halfL * 0.92, frontTopOff, 0.25), -halfW * 0.88, bodyH * 0.62, cam);
      const wBotR = projectCarriagePoint(car, lerp(halfL * 0.92, frontTopOff, 0.25), halfW * 0.88, bodyH * 0.62, cam);
      quad(ctx, wTopL, wTopR, wBotR, wBotL, PALETTE.nearBlack, ink, lw * 0.75);

      // Illuminated cockpit interior slit + dual glowing headlights
      if (lightsAlpha > 0.1) {
        const hlColor = rgba(PALETTE.windowHot, 0.95 * lightsAlpha);
        for (const side of [-0.56, 0.56]) {
          const hl = projectCarriagePoint(car, halfL * 0.97, side * halfW, midY * 0.82, cam);
          if (hl.visible) {
            const r = clamp(hl.scale * 0.3, 1.5, 5.8);
            // Warm glow halo
            const g = ctx.createRadialGradient(hl.x, hl.y, 0.4, hl.x, hl.y, r * 3.4);
            g.addColorStop(0, rgba(PALETTE.windowHot, 0.85 * lightsAlpha));
            g.addColorStop(0.5, rgba(PALETTE.activeSignal, 0.3 * lightsAlpha));
            g.addColorStop(1, rgba(PALETTE.activeSignal, 0));
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(hl.x, hl.y, r * 3.4, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = hlColor;
            ctx.beginPath();
            ctx.arc(hl.x, hl.y, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
  }
}

/** Draws a trackside railway signal gantry post that pulses bright vermilion when a train approaches */
function drawTrackSignal(
  ctx: CanvasRenderingContext2D,
  spline: TrackSpline,
  signal: TrackSignal,
  proximity: number,
  cam: CameraConfig,
  lightsAlpha: number,
  timeSec: number
): void {
  const f = spline.getOffsetFrame(signal.distance, signal.lateral, 0.1);
  const base = projectPoint(f.pos, cam);
  const top = projectPoint({ x: f.pos.x, y: f.pos.y + 4.4, z: f.pos.z }, cam);
  if (!base.visible || !top.visible) return;

  const lw = clamp(base.scale * 0.24, 1.2, 4.2);
  ctx.strokeStyle = depthTint(PALETTE.nearBlack, base.depth, 0.55);
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(base.x, base.y);
  ctx.lineTo(top.x, top.y);
  ctx.stroke();

  // Signal lamp head box
  const bw = clamp(base.scale * 0.65, 3, 11);
  const bh = bw * 1.85;
  ctx.fillStyle = PALETTE.nearBlack;
  ctx.fillRect(top.x - bw * 0.5, top.y - bh * 0.4, bw, bh);

  if (lightsAlpha > 0.1) {
    const pulse = proximity > 0.05 ? 0.55 + 0.45 * Math.sin(timeSec * 12) : 0.35;
    const intensity = clamp((0.4 + proximity * 0.6) * pulse * lightsAlpha, 0, 1);
    const r = Math.max(1.5, bw * 0.34);

    const grad = ctx.createRadialGradient(top.x, top.y, 0.4, top.x, top.y, r * 5.2);
    grad.addColorStop(0, rgba(PALETTE.activeSignal, 0.9 * intensity));
    grad.addColorStop(0.5, rgba(PALETTE.vermilionSun, 0.3 * intensity));
    grad.addColorStop(1, rgba(PALETTE.vermilionSun, 0));
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(top.x, top.y, r * 5.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = rgba(proximity > 0.2 ? PALETTE.signalCore : PALETTE.activeSignal, intensity);
    ctx.beginPath();
    ctx.arc(top.x, top.y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Full 3D-projected elevated railway & articulated trains renderer.
 * Draws back-to-front: viaduct piers -> extruded box-girder deck & sleepers -> 4 parallel steel rails ->
 * guardrails -> depth-sorted articulated trains, bellows couplers, and reactive trackside signals.
 */
export function renderRailwayAndTrains(
  ctx: CanvasRenderingContext2D,
  spline: TrackSpline,
  piers: PierPlacement[],
  traffic: TrainTrafficEngine,
  cam: CameraConfig,
  intro: IntroProgress,
  patterns: PrintPatterns,
  timeSec: number
): void {
  if (intro.railwayPiers <= 0.01 && intro.railwayDeck <= 0.01) return;

  // 1. VIADUCT PIERS (sorted strictly back-to-front by world Z)
  const sortedPiers = [...piers].sort((a, b) => b.pos.z - a.pos.z);
  for (let i = 0; i < sortedPiers.length; i++) {
    const p = sortedPiers[i];
    const tNorm = p.distance / spline.totalLength;
    const pierBuild = clamp(intro.railwayPiers * 1.45 - tNorm * 0.45, 0, 1);
    drawViaductPier(ctx, p, cam, pierBuild);
  }

  // 2. VIADUCT BOX-GIRDER DECK, SLEEPERS, PARAPETS & TWIN PARALLEL RAILS (back-to-front segments)
  if (intro.railwayDeck > 0.01) {
    const totalSegs = 148;
    const maxDist = spline.totalLength * intro.railwayDeck;
    const activeSegs = Math.max(2, Math.floor(totalSegs * intro.railwayDeck));
    const halfW = RAILWAY_SPEC.deckWidth * 0.5;
    const deckH = RAILWAY_SPEC.deckHeight;
    const paraH = RAILWAY_SPEC.parapetHeight;

    // Pre-sample frames along active built spline
    const frames = [];
    for (let i = 0; i <= activeSegs; i++) {
      const d = (i / activeSegs) * maxDist;
      frames.push(spline.getFrameAtDistance(d));
    }

    // Draw segments strictly back-to-front (from distant city index activeSegs-1 down to foreground 0)
    for (let i = activeSegs - 1; i >= 0; i--) {
      const f0 = frames[i];
      const f1 = frames[i + 1];

      const p0L = projectPoint(v3Add(f0.pos, v3Scale(f0.right, -halfW)), cam);
      const p0R = projectPoint(v3Add(f0.pos, v3Scale(f0.right, halfW)), cam);
      const p1L = projectPoint(v3Add(f1.pos, v3Scale(f1.right, -halfW)), cam);
      const p1R = projectPoint(v3Add(f1.pos, v3Scale(f1.right, halfW)), cam);
      if (!p0L.visible || !p1L.visible || !p0R.visible || !p1R.visible) continue;

      const depth = (p0L.depth + p1R.depth) * 0.5;
      const lw = clamp(1.5 * (75 / Math.max(25, depth)), 0.55, 2.0);

      const b0L = projectPoint(v3Add(f0.pos, v3Add(v3Scale(f0.right, -halfW * 0.92), { x: 0, y: -deckH, z: 0 })), cam);
      const b0R = projectPoint(v3Add(f0.pos, v3Add(v3Scale(f0.right, halfW * 0.92), { x: 0, y: -deckH, z: 0 })), cam);
      const b1L = projectPoint(v3Add(f1.pos, v3Add(v3Scale(f1.right, -halfW * 0.92), { x: 0, y: -deckH, z: 0 })), cam);
      const b1R = projectPoint(v3Add(f1.pos, v3Add(v3Scale(f1.right, halfW * 0.92), { x: 0, y: -deckH, z: 0 })), cam);

      const ink = depthTint(PALETTE.inkBlack, depth, 0.55);
      const girderDark = depthTint('#231613', depth, 0.62);
      const girderLit = depthTint(PALETTE.burntOrange, depth, 0.58);
      const deckFill = depthTint('#C66936', depth, 0.54);

      // Box-girder shadowed side fascias (both outer sides so curves always show solid structural thickness)
      quad(ctx, p0L, p1L, b1L, b0L, girderDark, ink, lw * 0.85);
      quad(ctx, p0R, p1R, b1R, b0R, girderDark, ink, lw * 0.85);
      // Warm copper underside lip trim along girder edge
      const lip0R = projectPoint(v3Add(f0.pos, v3Add(v3Scale(f0.right, halfW), { x: 0, y: -deckH * 0.28, z: 0 })), cam);
      const lip1R = projectPoint(v3Add(f1.pos, v3Add(v3Scale(f1.right, halfW), { x: 0, y: -deckH * 0.28, z: 0 })), cam);
      quad(ctx, p0R, p1R, lip1R, lip0R, girderLit);

      // Main sunlit concrete viaduct deck surface
      quad(ctx, p0L, p0R, p1R, p1L, deckFill);

      // Structural halftone/crosshatch depth texture on foreground deck
      if (depth < 140 && patterns.halftoneDark && i % 2 === 0) {
        ctx.save();
        ctx.globalAlpha = 0.28;
        quad(ctx, p0L, p0R, p1R, p1L, patterns.halftoneDark as unknown as string);
        ctx.restore();
      }

      // Cross-ties / railway sleepers across both track beds
      if (intro.railwayRails > 0.1 && (depth < 240 || i % 2 === 0)) {
        const sleeperCol = depthTint(PALETTE.deepBrown, depth, 0.6);
        ctx.strokeStyle = sleeperCol;
        ctx.lineWidth = clamp(p0L.scale * 0.22, 0.6, 2.8);
        for (const tOff of RAILWAY_SPEC.trackOffsets) {
          const sl0 = projectPoint(v3Add(f0.pos, v3Scale(f0.right, tOff - RAILWAY_SPEC.railGauge * 0.72)), cam);
          const sl1 = projectPoint(v3Add(f0.pos, v3Scale(f0.right, tOff + RAILWAY_SPEC.railGauge * 0.72)), cam);
          if (sl0.visible && sl1.visible) {
            ctx.beginPath();
            ctx.moveTo(sl0.x, sl0.y);
            ctx.lineTo(sl1.x, sl1.y);
            ctx.stroke();
          }
        }
      }

      // Central raised safety median divider between Track 0 and Track 1
      const m0L = projectPoint(v3Add(f0.pos, v3Add(v3Scale(f0.right, -0.22), { x: 0, y: 0.28, z: 0 })), cam);
      const m0R = projectPoint(v3Add(f0.pos, v3Add(v3Scale(f0.right, 0.22), { x: 0, y: 0.28, z: 0 })), cam);
      const m1L = projectPoint(v3Add(f1.pos, v3Add(v3Scale(f1.right, -0.22), { x: 0, y: 0.28, z: 0 })), cam);
      const m1R = projectPoint(v3Add(f1.pos, v3Add(v3Scale(f1.right, 0.22), { x: 0, y: 0.28, z: 0 })), cam);
      quad(ctx, m0L, m0R, m1R, m1L, depthTint(PALETTE.deepBrown, depth, 0.58), ink, lw * 0.6);

      // 4 crisp parallel steel rail ribbons (2 tracks × 2 rails)
      if (intro.railwayRails > 0.05) {
        const railInk = depthTint(PALETTE.railDark, depth, 0.56);
        const railGlint = depthTint(PALETTE.railSteel, depth, 0.45);
        const railW = clamp(p0L.scale * 0.14, 0.7, 2.6);

        for (const tOff of RAILWAY_SPEC.trackOffsets) {
          for (const gSign of [-0.5, 0.5]) {
            const off = tOff + gSign * RAILWAY_SPEC.railGauge;
            const r0 = projectPoint(v3Add(f0.pos, v3Add(v3Scale(f0.right, off), { x: 0, y: 0.14, z: 0 })), cam);
            const r1 = projectPoint(v3Add(f1.pos, v3Add(v3Scale(f1.right, off), { x: 0, y: 0.14, z: 0 })), cam);
            if (!r0.visible || !r1.visible) continue;

            ctx.strokeStyle = railInk;
            ctx.lineWidth = railW * 1.55;
            ctx.beginPath();
            ctx.moveTo(r0.x, r0.y);
            ctx.lineTo(r1.x, r1.y);
            ctx.stroke();

            ctx.strokeStyle = railGlint;
            ctx.lineWidth = Math.max(0.5, railW * 0.55);
            ctx.beginPath();
            ctx.moveTo(r0.x, r0.y - 0.6);
            ctx.lineTo(r1.x, r1.y - 0.6);
            ctx.stroke();
          }
        }
      }

      // Outer raised safety guardrails / parapets
      const g0L = projectPoint(v3Add(f0.pos, v3Add(v3Scale(f0.right, -halfW), { x: 0, y: paraH, z: 0 })), cam);
      const g1L = projectPoint(v3Add(f1.pos, v3Add(v3Scale(f1.right, -halfW), { x: 0, y: paraH, z: 0 })), cam);
      const g0R = projectPoint(v3Add(f0.pos, v3Add(v3Scale(f0.right, halfW), { x: 0, y: paraH, z: 0 })), cam);
      const g1R = projectPoint(v3Add(f1.pos, v3Add(v3Scale(f1.right, halfW), { x: 0, y: paraH, z: 0 })), cam);

      const paraFill = depthTint(PALETTE.sunlitCopper, depth, 0.56);
      quad(ctx, p0L, p1L, g1L, g0L, paraFill, ink, lw * 0.85);
      quad(ctx, p0R, p1R, g1R, g0R, paraFill, ink, lw * 0.85);
    }
  }

  // 3. DEPTH-SORTED ARTICULATED TRAINS, BELLOWS COUPLERS & TRACKSIDE SIGNALS
  if (intro.railwayRails > 0.35) {
    type DrawItem =
      | { kind: 'carriage'; depth: number; train: TrainInstance; car: CarriageState }
      | { kind: 'bellows'; depth: number; front: CarriageState; rear: CarriageState }
      | { kind: 'signal'; depth: number; signal: TrackSignal };

    const items: DrawItem[] = [];

    // Register trackside signals
    for (const sig of TRACK_SIGNALS) {
      if (sig.distance <= spline.totalLength * intro.railwayDeck) {
        const pt = projectPoint(spline.getOffsetFrame(sig.distance, sig.lateral, 0).pos, cam);
        if (pt.visible) {
          items.push({ kind: 'signal', depth: pt.depth, signal: sig });
        }
      }
    }

    // Register every articulated carriage and coupler from all active trains
    const trainAlpha = clamp((intro.railwayRails - 0.35) / 0.65, 0, 1);
    if (trainAlpha > 0.02) {
      for (const train of traffic.trains) {
        const carriages = traffic.getCarriages(train);
        for (let i = 0; i < carriages.length; i++) {
          const car = carriages[i];
          if (!car.visible) continue;
          const p = projectPoint(car.centerFrame.pos, cam);
          if (!p.visible || p.depth < 6) continue;
          items.push({ kind: 'carriage', depth: p.depth, train, car });

          if (i > 0 && carriages[i - 1].visible) {
            const pPrev = projectPoint(carriages[i - 1].centerFrame.pos, cam);
            items.push({
              kind: 'bellows',
              depth: (p.depth + pPrev.depth) * 0.5 + 0.15,
              front: carriages[i - 1],
              rear: car,
            });
          }
        }
      }
    }

    // Strict back-to-front painter's sort by 3D camera depth
    items.sort((a, b) => b.depth - a.depth);

    ctx.save();
    for (const item of items) {
      if (item.kind === 'signal') {
        const prox = traffic.getSignalProximity(item.signal.trackIndex, item.signal.distance);
        drawTrackSignal(ctx, spline, item.signal, prox, cam, intro.lightsActivation, timeSec);
      } else if (item.kind === 'bellows') {
        ctx.globalAlpha = trainAlpha;
        drawBellowsCoupler(ctx, item.front, item.rear, cam);
      } else {
        ctx.globalAlpha = trainAlpha;
        drawCarriage(ctx, item.train, item.car, cam, intro.lightsActivation);
      }
    }
    ctx.restore();
  }
}
