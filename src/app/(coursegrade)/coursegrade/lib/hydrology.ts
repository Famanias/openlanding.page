export type BaseAssemblyId = 'clay-sod' | 'open-57-bluestone' | 'permeable-french-drain';

export interface BaseAssemblySpec {
  id: BaseAssemblyId;
  label: string;
  shortLabel: string;
  maxPercolationInHr: number;
  voidRatio: number;
  underdrainCapacityInHr: number;
  description: string;
  baseDepthLabel: string;
}

export const BASE_ASSEMBLIES: Record<BaseAssemblyId, BaseAssemblySpec> = {
  'clay-sod': {
    id: 'clay-sod',
    label: 'Compacted Clay & Sod',
    shortLabel: 'Clay & Sod',
    maxPercolationInHr: 0.35,
    voidRatio: 0.06,
    underdrainCapacityInHr: 0,
    description:
      'Unamended Piedmont red clay sealed beneath turf or stone dust traps stormwater at the surface and pushes hydrostatic load against foundation walls.',
    baseDepthLabel: '0" Open Base · Sealed Clay',
  },
  'open-57-bluestone': {
    id: 'open-57-bluestone',
    label: 'Bluestone on #57 Open Base',
    shortLabel: '#57 Open Base',
    maxPercolationInHr: 14.8,
    voidRatio: 0.4,
    underdrainCapacityInHr: 3.2,
    description:
      '8" compacted washed #57 angular granite over non-woven geotextile with #89 chip joints creates 40% subsurface reservoir void space.',
    baseDepthLabel: '8" Washed #57 Granite',
  },
  'permeable-french-drain': {
    id: 'permeable-french-drain',
    label: 'Permeable Pavers + French Drain',
    shortLabel: 'Permeable + Drain',
    maxPercolationInHr: 22.4,
    voidRatio: 0.44,
    underdrainCapacityInHr: 6.5,
    description:
      'Full open-graded stone reservoir paired with a 4" perforated SDR-35 perimeter French drain and cast-iron catch basins pitched to daylight.',
    baseDepthLabel: '10" #57 + 4" SDR-35 Pipe',
  },
};

export interface RunoffMetrics {
  assembly: BaseAssemblyId;
  rainfallInHr: number;
  gradePitchPct: number;
  effectivePercolationInHr: number;
  standingWaterIn: number;
  surfaceRunoffGpm: number;
  hydrostaticPsi: number;
  waterTablePct: number;
  status: 'ponding' | 'draining' | 'verified';
  statusLabel: string;
}

/**
 * Pure hydrological model for a representative 600 sq ft terrace & foundation perimeter zone.
 * 1 in/hr rain over 600 sq ft ≈ 6.23 gal/min gross inflow.
 */
export function calculateRunoffMetrics(
  assembly: BaseAssemblyId,
  rainfallInHr: number,
  gradePitchPct: number
): RunoffMetrics {
  const rain = Math.max(0.5, Math.min(4.5, rainfallInHr));
  const pitch = Math.max(0.5, Math.min(3.5, gradePitchPct));
  const spec = BASE_ASSEMBLIES[assembly];

  // Pitch improves surface shedding away from foundations; low pitch (<1.5%) traps pooling on tight soils.
  const pitchDrainBonus = (pitch - 0.5) * 0.18;
  const effectivePercolationInHr = Number(
    (spec.maxPercolationInHr + spec.underdrainCapacityInHr * 0.25).toFixed(1)
  );

  // Gross inflow across 600 sq ft catchment: (sq ft * in/hr * 0.6233) / 60
  const grossInflowGpm = (600 * rain * 0.6233) / 60;

  if (assembly === 'clay-sod') {
    const excessInHr = Math.max(0, rain - spec.maxPercolationInHr);
    // Flat clay pools deeply; steeper slope sheds more as uncontrolled sheet runoff
    const poolingFactor = Math.max(0.28, 1.38 - pitch * 0.28);
    const standingWaterIn = Number(Math.min(3.8, excessInHr * 0.62 * poolingFactor).toFixed(2));
    const surfaceRunoffGpm = Number(
      Math.max(0.4, (excessInHr / Math.max(0.1, rain)) * grossInflowGpm * (0.62 + pitch * 0.11)).toFixed(1)
    );
    const waterTablePct = Math.round(Math.min(98, 42 + excessInHr * 13.5 - pitch * 3));
    const hydrostaticPsi = Number(
      Math.min(14.8, 2.4 + excessInHr * 2.35 * (1.22 - pitch * 0.14)).toFixed(2)
    );

    return {
      assembly,
      rainfallInHr: rain,
      gradePitchPct: pitch,
      effectivePercolationInHr,
      standingWaterIn,
      surfaceRunoffGpm,
      hydrostaticPsi,
      waterTablePct,
      status: standingWaterIn >= 0.45 ? 'ponding' : 'draining',
      statusLabel: standingWaterIn >= 0.45 ? 'Ponding & Wall Load' : 'Slow Surface Shed',
    };
  }

  if (assembly === 'open-57-bluestone') {
    const subStorageRelief = spec.voidRatio * 9.5 + pitchDrainBonus * 2.2;
    const netLoad = Math.max(0, rain - subStorageRelief * 0.85);
    const standingWaterIn = Number(Math.max(0, netLoad * 0.12 * (pitch < 1.2 ? 1.4 : 0)).toFixed(2));
    const surfaceRunoffGpm = Number(
      Math.max(0, grossInflowGpm * (0.04 + Math.max(0, 1.8 - pitch) * 0.03) * (rain / 4.5)).toFixed(1)
    );
    const waterTablePct = Math.round(Math.min(64, 14 + rain * 8.2 - pitch * 2.6));
    const hydrostaticPsi = Number(Math.max(0.18, 0.32 + rain * 0.18 - pitch * 0.08).toFixed(2));

    return {
      assembly,
      rainfallInHr: rain,
      gradePitchPct: pitch,
      effectivePercolationInHr,
      standingWaterIn,
      surfaceRunoffGpm,
      hydrostaticPsi,
      waterTablePct,
      status: standingWaterIn === 0 ? 'verified' : 'draining',
      statusLabel: standingWaterIn === 0 ? '0.0 in Standing Water' : 'Active Base Percolation',
    };
  }

  // permeable-french-drain
  const standingWaterIn = 0;
  const surfaceRunoffGpm = Number(Math.max(0, (rain - 3.6) * 0.25).toFixed(1));
  const waterTablePct = Math.round(Math.max(8, Math.min(34, 9 + rain * 4.4 - pitch * 1.8)));
  const hydrostaticPsi = Number(Math.max(0.08, 0.14 + rain * 0.06 - pitch * 0.03).toFixed(2));

  return {
    assembly,
    rainfallInHr: rain,
    gradePitchPct: pitch,
    effectivePercolationInHr,
    standingWaterIn,
    surfaceRunoffGpm,
    hydrostaticPsi,
    waterTablePct,
    status: 'verified',
    statusLabel: 'Zero Hydrostatic Load',
  };
}

export interface ScrollTelemetryPhase {
  index: number;
  primaryText: string;
  elevationFt: string;
  gradePct: string;
  percolationText: string;
}

export function getScrollTelemetryPhase(scrollProgress: number): ScrollTelemetryPhase {
  const p = Math.max(0, Math.min(1, scrollProgress));
  if (p < 0.34) {
    return {
      index: 0,
      primaryText: 'ELEV +4.2 FT · 2.4% GRADE',
      elevationFt: '+4.2 FT',
      gradePct: '2.4%',
      percolationText: '2.4% GRADE · 14.8 IN/HR',
    };
  }
  if (p < 0.72) {
    return {
      index: 1,
      primaryText: '#57 OPEN BASE · 14.8 IN/HR',
      elevationFt: '+1.8 FT',
      gradePct: '2.4%',
      percolationText: '#57 OPEN BASE · 14.8 IN/HR',
    };
  }
  return {
    index: 2,
    primaryText: '0.0 IN STANDING WATER',
    elevationFt: '+0.0 FT',
    gradePct: '2.4%',
    percolationText: '0.0 IN STANDING WATER',
  };
}
