import { clamp, lerp } from './math';

export type AtmospherePresetId = 'morning' | 'noon' | 'dusk';

export interface WindwardPalette {
  paperBase: string;
  inkPrimary: string;
  inkDistant: string;
  inkCloudFar: string;
  skyZenith: string;
  skyMid: string;
  skyHaze: string;
  skyHorizon: string;
  skyStreak: string;
  cloudCrown: string;
  cloudRim: string;
  cloudMidShade: string;
  cloudDeepShadow: string;
  cloudFarFill: string;
  cloudFarShade: string;
  spireLitBright: string;
  spireLitMid: string;
  spireWarmMid: string;
  spireShadowMid: string;
  spireShadowDeep: string;
  farSpireLit: string;
  farSpireShadow: string;
  roofLit: string;
  roofShadow: string;
  timberLit: string;
  timberDark: string;
  wallPlaster: string;
  wallShadow: string;
  sailLit: string;
  sailShadow: string;
  pennantLit: string;
  pennantShadow: string;
  windowGlow: string;
  windowGlowStrength: number;
  fgRockBevel: string;
  fgRockFace: string;
  fgRockCrevice: string;
  mossLit: string;
  mossShadow: string;
  grassMid: string;
  grassDark: string;
  windWisp: string;
  dustMote: string;
}

export const PRESET_META: Record<
  AtmospherePresetId,
  { label: string; shortLabel: string; swatch: string }
> = {
  morning: {
    label: 'Golden Morning',
    shortLabel: 'Morning',
    swatch: '#FDE1B8',
  },
  noon: {
    label: 'High Noon',
    shortLabel: 'Noon',
    swatch: '#9ECBE8',
  },
  dusk: {
    label: 'Alpenglow Dusk',
    shortLabel: 'Dusk',
    swatch: '#DF7A5E',
  },
};

export const PALETTES: Record<AtmospherePresetId, WindwardPalette> = {
  morning: {
    paperBase: '#FAF4E8',
    inkPrimary: '#241E20',
    inkDistant: '#584E52',
    inkCloudFar: '#6B6268',
    skyZenith: '#9CC2DA',
    skyMid: '#C5DCE8',
    skyHaze: '#EFE5D1',
    skyHorizon: '#FDE1B8',
    skyStreak: '#FFF6E6',
    cloudCrown: '#FDF8EE',
    cloudRim: '#FDECD1',
    cloudMidShade: '#E9DFD6',
    cloudDeepShadow: '#CBBEC2',
    cloudFarFill: '#FCF4E6',
    cloudFarShade: '#E7D8CD',
    spireLitBright: '#ECC493',
    spireLitMid: '#E0AF78',
    spireWarmMid: '#CE9C6B',
    spireShadowMid: '#AC8E7F',
    spireShadowDeep: '#8E7877',
    farSpireLit: '#DEC2A2',
    farSpireShadow: '#AE9993',
    roofLit: '#CA5A38',
    roofShadow: '#9B3F28',
    timberLit: '#7A563E',
    timberDark: '#5B3E2E',
    wallPlaster: '#F0DFC2',
    wallShadow: '#C6B098',
    sailLit: '#F4E9D4',
    sailShadow: '#D7C7AE',
    pennantLit: '#DF673C',
    pennantShadow: '#B84927',
    windowGlow: '#FFE49E',
    windowGlowStrength: 0.25,
    fgRockBevel: '#766E68',
    fgRockFace: '#5A5451',
    fgRockCrevice: '#3F3B3A',
    mossLit: '#8B8E5C',
    mossShadow: '#697047',
    grassMid: '#4E5637',
    grassDark: '#241E20',
    windWisp: '#FFFDF7',
    dustMote: '#FFE8BA',
  },
  noon: {
    paperBase: '#F8F7F2',
    inkPrimary: '#1E1D22',
    inkDistant: '#565A68',
    inkCloudFar: '#666E7C',
    skyZenith: '#6BA7D6',
    skyMid: '#9CCBE8',
    skyHaze: '#D4E9F4',
    skyHorizon: '#F4F3EA',
    skyStreak: '#FFFFFF',
    cloudCrown: '#FFFFFF',
    cloudRim: '#F4F7FA',
    cloudMidShade: '#DCE3EC',
    cloudDeepShadow: '#B2C0D0',
    cloudFarFill: '#F7FAFC',
    cloudFarShade: '#D3DEEA',
    spireLitBright: '#F4D9B2',
    spireLitMid: '#E5BE8A',
    spireWarmMid: '#CF9E6D',
    spireShadowMid: '#8F8A94',
    spireShadowDeep: '#6E6B7A',
    farSpireLit: '#E0D4C4',
    farSpireShadow: '#9CA1AF',
    roofLit: '#D65B36',
    roofShadow: '#9C3A22',
    timberLit: '#7D583F',
    timberDark: '#543A2A',
    wallPlaster: '#F6ECE0',
    wallShadow: '#C2B9B2',
    sailLit: '#FCF8F0',
    sailShadow: '#D3D0C8',
    pennantLit: '#E85E33',
    pennantShadow: '#B83F1D',
    windowGlow: '#FFF2C6',
    windowGlowStrength: 0.08,
    fgRockBevel: '#6E7072',
    fgRockFace: '#505358',
    fgRockCrevice: '#35383E',
    mossLit: '#7E9656',
    mossShadow: '#58703B',
    grassMid: '#41592E',
    grassDark: '#1E1D22',
    windWisp: '#FFFFFF',
    dustMote: '#FFF9E6',
  },
  dusk: {
    paperBase: '#F2E7DF',
    inkPrimary: '#201824',
    inkDistant: '#53445B',
    inkCloudFar: '#65516D',
    skyZenith: '#46547C',
    skyMid: '#8C6C8B',
    skyHaze: '#DE927A',
    skyHorizon: '#FBC28E',
    skyStreak: '#FFD7B3',
    cloudCrown: '#FDE6D4',
    cloudRim: '#FBC69C',
    cloudMidShade: '#C6A3B2',
    cloudDeepShadow: '#876F8B',
    cloudFarFill: '#F4CEB8',
    cloudFarShade: '#B68FA4',
    spireLitBright: '#E59F75',
    spireLitMid: '#CF7E5D',
    spireWarmMid: '#AD6959',
    spireShadowMid: '#6E556B',
    spireShadowDeep: '#4B3A52',
    farSpireLit: '#C48A78',
    farSpireShadow: '#745B74',
    roofLit: '#B84634',
    roofShadow: '#732928',
    timberLit: '#613E36',
    timberDark: '#3E2726',
    wallPlaster: '#E8BFA2',
    wallShadow: '#8E6D76',
    sailLit: '#F5D6BC',
    sailShadow: '#B99491',
    pennantLit: '#E5603E',
    pennantShadow: '#9F3526',
    windowGlow: '#FFD97A',
    windowGlowStrength: 0.95,
    fgRockBevel: '#584B57',
    fgRockFace: '#3E3542',
    fgRockCrevice: '#28212C',
    mossLit: '#6A654A',
    mossShadow: '#49493A',
    grassMid: '#373A2C',
    grassDark: '#201824',
    windWisp: '#FFE6CE',
    dustMote: '#FFD496',
  },
};

interface RGB {
  r: number;
  g: number;
  b: number;
}

function parseHex(hex: string): RGB {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function toHex(r: number, g: number, b: number): string {
  const hr = clamp(Math.round(r), 0, 255).toString(16).padStart(2, '0');
  const hg = clamp(Math.round(g), 0, 255).toString(16).padStart(2, '0');
  const hb = clamp(Math.round(b), 0, 255).toString(16).padStart(2, '0');
  return `#${hr}${hg}${hb}`;
}

export function lerpColor(hexA: string, hexB: string, t: number): string {
  const u = clamp(t, 0, 1);
  if (u <= 0) return hexA;
  if (u >= 1) return hexB;
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  return toHex(lerp(a.r, b.r, u), lerp(a.g, b.g, u), lerp(a.b, b.b, u));
}

export function hexToRgba(hex: string, alpha: number): string {
  const { r, g, b } = parseHex(hex);
  return `rgba(${r}, ${g}, ${b}, ${clamp(alpha, 0, 1).toFixed(3)})`;
}

export function lerpPalette(
  a: WindwardPalette,
  b: WindwardPalette,
  t: number
): WindwardPalette {
  const u = clamp(t, 0, 1);
  if (u <= 0) return a;
  if (u >= 1) return b;
  return {
    paperBase: lerpColor(a.paperBase, b.paperBase, u),
    inkPrimary: lerpColor(a.inkPrimary, b.inkPrimary, u),
    inkDistant: lerpColor(a.inkDistant, b.inkDistant, u),
    inkCloudFar: lerpColor(a.inkCloudFar, b.inkCloudFar, u),
    skyZenith: lerpColor(a.skyZenith, b.skyZenith, u),
    skyMid: lerpColor(a.skyMid, b.skyMid, u),
    skyHaze: lerpColor(a.skyHaze, b.skyHaze, u),
    skyHorizon: lerpColor(a.skyHorizon, b.skyHorizon, u),
    skyStreak: lerpColor(a.skyStreak, b.skyStreak, u),
    cloudCrown: lerpColor(a.cloudCrown, b.cloudCrown, u),
    cloudRim: lerpColor(a.cloudRim, b.cloudRim, u),
    cloudMidShade: lerpColor(a.cloudMidShade, b.cloudMidShade, u),
    cloudDeepShadow: lerpColor(a.cloudDeepShadow, b.cloudDeepShadow, u),
    cloudFarFill: lerpColor(a.cloudFarFill, b.cloudFarFill, u),
    cloudFarShade: lerpColor(a.cloudFarShade, b.cloudFarShade, u),
    spireLitBright: lerpColor(a.spireLitBright, b.spireLitBright, u),
    spireLitMid: lerpColor(a.spireLitMid, b.spireLitMid, u),
    spireWarmMid: lerpColor(a.spireWarmMid, b.spireWarmMid, u),
    spireShadowMid: lerpColor(a.spireShadowMid, b.spireShadowMid, u),
    spireShadowDeep: lerpColor(a.spireShadowDeep, b.spireShadowDeep, u),
    farSpireLit: lerpColor(a.farSpireLit, b.farSpireLit, u),
    farSpireShadow: lerpColor(a.farSpireShadow, b.farSpireShadow, u),
    roofLit: lerpColor(a.roofLit, b.roofLit, u),
    roofShadow: lerpColor(a.roofShadow, b.roofShadow, u),
    timberLit: lerpColor(a.timberLit, b.timberLit, u),
    timberDark: lerpColor(a.timberDark, b.timberDark, u),
    wallPlaster: lerpColor(a.wallPlaster, b.wallPlaster, u),
    wallShadow: lerpColor(a.wallShadow, b.wallShadow, u),
    sailLit: lerpColor(a.sailLit, b.sailLit, u),
    sailShadow: lerpColor(a.sailShadow, b.sailShadow, u),
    pennantLit: lerpColor(a.pennantLit, b.pennantLit, u),
    pennantShadow: lerpColor(a.pennantShadow, b.pennantShadow, u),
    windowGlow: lerpColor(a.windowGlow, b.windowGlow, u),
    windowGlowStrength: lerp(a.windowGlowStrength, b.windowGlowStrength, u),
    fgRockBevel: lerpColor(a.fgRockBevel, b.fgRockBevel, u),
    fgRockFace: lerpColor(a.fgRockFace, b.fgRockFace, u),
    fgRockCrevice: lerpColor(a.fgRockCrevice, b.fgRockCrevice, u),
    mossLit: lerpColor(a.mossLit, b.mossLit, u),
    mossShadow: lerpColor(a.mossShadow, b.mossShadow, u),
    grassMid: lerpColor(a.grassMid, b.grassMid, u),
    grassDark: lerpColor(a.grassDark, b.grassDark, u),
    windWisp: lerpColor(a.windWisp, b.windWisp, u),
    dustMote: lerpColor(a.dustMote, b.dustMote, u),
  };
}
