export type FacilityType =
  | 'Substation'
  | 'Hydro/Dam'
  | 'Industrial Yard'
  | 'Coastal Corridor';

export type TelemetryChartMode = 'acoustic' | 'thermal';

export type TerrainFilter = 'all' | 'substation' | 'hydro';

export type UnitModelId = 'm4' | 'w2' | 'dock';

export interface PatrolCheckpoint {
  id: string;
  code: string;
  name: string;
  shortLabel: string;
  elevationMeters: number;
  xPercent: number;
  yPercent: number;
  unitId: string;
  coordinates: string;
  batteryPercent: number;
  busVoltage: string;
  thermalDelta: string;
  thermalStatus: 'Nominal' | 'Advisory';
  lastVerified: string;
  summaryNote: string;
  acousticPeakDb: string;
  windSpeedMs: string;
  acousticBars: number[];
  thermalBars: number[];
}

export interface CaseStudy {
  id: string;
  terrain: Exclude<TerrainFilter, 'all'>;
  terrainLabel: string;
  title: string;
  location: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition: 'left' | 'right';
  specs: Array<{ label: string; value: string }>;
  fieldBrief: {
    corridorLength: string;
    cadence: string;
    primaryFinding: string;
  };
}

export interface CommissioningStep {
  id: string;
  number: string;
  title: string;
  window: string;
  summary: string;
  deliverable: string;
  safetyGuarantee: string;
  checks: string[];
}

export interface UnitSpecProfile {
  id: UnitModelId;
  name: string;
  category: string;
  tagline: string;
  metrics: Array<{ label: string; value: string }>;
  sensors: string[];
}

export interface TrialSubmissionInput {
  facilityType: FacilityType;
  siteAcreage: string;
  workEmail: string;
  notes?: string;
}

export interface TrialValidationResult {
  valid: boolean;
  errors: {
    siteAcreage?: string;
    workEmail?: string;
  };
}

export const HERO_GAUGES = [
  {
    id: 'mission-completion',
    value: '97.4%',
    label: 'Mission Completion',
    sublabel: 'Rolling 90-day corridor average',
    variant: 'meter' as const,
    ticks: [
      0.86, 0.92, 0.95, 0.91, 0.96, 0.98, 0.94, 0.97, 0.99, 0.95, 0.98, 0.96,
      0.99, 0.97, 0.98, 0.97, 0.99, 0.98, 0.96, 0.99, 0.98, 0.97, 0.99, 0.98,
    ],
  },
  {
    id: 'field-runtime',
    value: '42,800 hrs',
    label: 'Autonomous Field Runtime',
    sublabel: 'Verified unescorted patrols',
    variant: 'pulse' as const,
    ticks: [
      0.32, 0.44, 0.39, 0.56, 0.48, 0.64, 0.58, 0.72, 0.61, 0.78, 0.69, 0.81,
      0.74, 0.85, 0.79, 0.88, 0.84, 0.91, 0.86, 0.94, 0.89, 0.96, 0.93, 0.98,
    ],
  },
  {
    id: 'operating-envelope',
    value: '-30°C to 55°C',
    label: 'Verified Operating Envelope',
    sublabel: 'IP67 sealed chassis · salt-fog rated',
    variant: 'envelope' as const,
    ticks: [
      0.28, 0.36, 0.44, 0.55, 0.65, 0.76, 0.84, 0.92, 0.96, 0.98, 0.99, 1.0,
      1.0, 0.99, 0.98, 0.95, 0.91, 0.84, 0.75, 0.64, 0.53, 0.43, 0.35, 0.28,
    ],
  },
];

export const PARTNER_WORDMARKS = [
  'NORDGRID',
  'CASCADIA HYDRO',
  'SOLIS TRANSMISSION',
  'ALPINE WIND',
  'VERDANT RAIL',
  'KESTREL ENERGY',
] as const;

export const CAPABILITY_LEDGER = [
  {
    id: 'thermal-corona',
    index: '01',
    metric: '±0.4°C Radiometric',
    title: 'Thermal & Corona Diagnostics',
    description:
      'Dual-spectrum radiometric cameras detect transformer hotspots, bushing fractures, and corona discharge weeks before forced outages.',
    ticks: [
      0.24, 0.28, 0.31, 0.29, 0.35, 0.39, 0.46, 0.58, 0.76, 0.94, 0.88, 0.62,
      0.44, 0.36, 0.33, 0.38, 0.42, 0.51, 0.64, 0.55, 0.41, 0.34, 0.31, 0.29,
      0.27, 0.32, 0.37, 0.49, 0.68, 0.82, 0.71, 0.45, 0.35, 0.3, 0.28, 0.26,
    ],
    accentIndices: [8, 9, 10, 28, 29],
  },
  {
    id: 'legged-locomotion',
    index: '02',
    metric: '38° Grade · IP67',
    title: 'All-Terrain Legged Locomotion',
    description:
      'Vision-guided proprioception climbs 38° gravel embankments, grated metal catwalks, and wet limestone steps without pre-mapped rails.',
    ticks: [
      0.3, 0.34, 0.38, 0.43, 0.49, 0.54, 0.6, 0.66, 0.72, 0.78, 0.84, 0.89,
      0.92, 0.9, 0.86, 0.81, 0.77, 0.74, 0.76, 0.8, 0.85, 0.88, 0.91, 0.87,
      0.81, 0.73, 0.66, 0.59, 0.52, 0.46, 0.42, 0.38, 0.36, 0.34, 0.32, 0.3,
    ],
    accentIndices: [10, 11, 12, 21, 22],
  },
  {
    id: 'autonomous-docking',
    index: '03',
    metric: '48V Inductive · SCADA',
    title: 'Autonomous Docking & Handover',
    description:
      'Weatherproof solar-backed docking pads recharge units inductively and hand off anomalies directly to SCADA and maintenance work orders.',
    ticks: [
      0.18, 0.22, 0.28, 0.35, 0.43, 0.51, 0.59, 0.67, 0.74, 0.81, 0.87, 0.92,
      0.95, 0.97, 0.98, 0.99, 0.99, 1.0, 1.0, 0.99, 0.98, 0.96, 0.94, 0.95,
      0.97, 0.98, 0.99, 1.0, 0.98, 0.96, 0.94, 0.92, 0.9, 0.88, 0.87, 0.86,
    ],
    accentIndices: [16, 17, 18, 26, 27],
  },
];

export const UNIT_SPEC_PROFILES: UnitSpecProfile[] = [
  {
    id: 'm4',
    name: 'Cairn M4 Legged Unit',
    category: 'Quadruped Inspection Platform',
    tagline:
      'Primary high-clearance autonomous inspector engineered for substations, grated stairwells, and coastal cliff paths.',
    metrics: [
      { label: 'Ingress & Weather', value: 'IP67 · -30°C to 55°C' },
      { label: 'Max Grade / Step', value: '38° incline · 240 mm step' },
      { label: 'Patrol Endurance', value: '3.5 hrs / 11.2 km per charge' },
      { label: 'Payload Capacity', value: '14 kg hot-swappable rail' },
    ],
    sensors: [
      '640×512 LWIR radiometric thermal imager',
      '128-channel 3D LiDAR + stereo depth array',
      'Ultrasonic partial-discharge acoustic dish',
    ],
  },
  {
    id: 'w2',
    name: 'Cairn W2 Corridor Rover',
    category: 'Long-Range Wheeled Inspector',
    tagline:
      'Six-wheel independent-suspension rover built for long perimeter service roads, dam crests, and rail viaduct spans.',
    metrics: [
      { label: 'Ingress & Weather', value: 'IP67 · Salt-fog MIL-STD-810H' },
      { label: 'Cruising Range', value: '28 km continuous patrol' },
      { label: 'Endurance', value: '7.5 hrs active telemetry' },
      { label: 'Mast Elevation', value: '1.8 m stabilized pan-tilt' },
    ],
    sensors: [
      'Dual-band optical zoom (30×) + thermal core',
      'GNSS RTK centimeter positioning',
      'Sub-millimeter concrete crack photogrammetry',
    ],
  },
  {
    id: 'dock',
    name: 'Cairn Solar Induction Dock',
    category: 'Autonomous Field Recharge Pad',
    tagline:
      'Zero-contact inductive shelter with integrated LiFePO4 buffer and redundant LTE/Starlink SCADA backhaul.',
    metrics: [
      { label: 'Charge Cycle', value: '20% -> 90% in 42 minutes' },
      { label: 'Power Input', value: '48V solar array or 240V AC' },
      { label: 'Enclosure Rating', value: 'NEMA 4X · 140 km/h wind load' },
      { label: 'Telemetry Uplink', value: 'IEC 61850 / DNP3 / REST' },
    ],
    sensors: [
      'Local anemometer & precipitation weather station',
      'Self-deicing landing apron heaters',
      'Tamper-evident perimeter optical relay',
    ],
  },
];

export const PATROL_CHECKPOINTS: PatrolCheckpoint[] = [
  {
    id: 'cp-01',
    code: 'CP-01',
    name: 'Substation Yard A',
    shortLabel: 'Substation Yard A',
    elevationMeters: 148,
    xPercent: 11,
    yPercent: 68,
    unitId: 'CAIRN-M4 #019',
    coordinates: '60.4720° N, 8.4689° E',
    batteryPercent: 86,
    busVoltage: '49.8 V',
    thermalDelta: '+2.1°C Nominal',
    thermalStatus: 'Nominal',
    lastVerified: '14:18 UTC · 4m ago',
    summaryNote:
      '400kV transformer bank B1–B3 scanned. Oil sight-glass levels balanced; zero corona signatures across ceramic insulators.',
    acousticPeakDb: '41.2 dB',
    windSpeedMs: '5.4 m/s',
    acousticBars: [
      0.24, 0.28, 0.31, 0.26, 0.29, 0.34, 0.37, 0.32, 0.28, 0.3, 0.35, 0.42,
      0.48, 0.44, 0.39, 0.33, 0.29, 0.31, 0.36, 0.4, 0.38, 0.34, 0.3, 0.28,
      0.32, 0.35, 0.41, 0.46, 0.43, 0.37, 0.33, 0.29, 0.27, 0.3, 0.34, 0.39,
      0.36, 0.32, 0.29, 0.27, 0.31, 0.34, 0.32, 0.28, 0.26, 0.25, 0.28, 0.24,
    ],
    thermalBars: [
      0.34, 0.36, 0.38, 0.37, 0.39, 0.42, 0.44, 0.43, 0.41, 0.4, 0.45, 0.49,
      0.52, 0.5, 0.47, 0.45, 0.43, 0.41, 0.44, 0.48, 0.51, 0.49, 0.46, 0.43,
      0.42, 0.44, 0.47, 0.5, 0.48, 0.45, 0.42, 0.4, 0.39, 0.41, 0.43, 0.46,
      0.45, 0.43, 0.4, 0.39, 0.38, 0.4, 0.41, 0.39, 0.37, 0.36, 0.35, 0.34,
    ],
  },
  {
    id: 'cp-02',
    code: 'CP-02',
    name: 'Spillway Crest',
    shortLabel: 'Spillway Crest',
    elevationMeters: 284,
    xPercent: 39,
    yPercent: 45,
    unitId: 'CAIRN-W2 #007',
    coordinates: '60.4814° N, 8.4812° E',
    batteryPercent: 79,
    busVoltage: '48.9 V',
    thermalDelta: '+1.4°C Nominal',
    thermalStatus: 'Nominal',
    lastVerified: '14:22 UTC · 1m ago',
    summaryNote:
      'East spillway concrete apron and gate trunnion pins verified via LiDAR pass. Joint displacement delta < 0.2 mm vs baseline.',
    acousticPeakDb: '54.6 dB',
    windSpeedMs: '7.1 m/s',
    acousticBars: [
      0.38, 0.42, 0.46, 0.51, 0.55, 0.58, 0.52, 0.49, 0.53, 0.59, 0.64, 0.68,
      0.62, 0.57, 0.54, 0.58, 0.61, 0.65, 0.6, 0.56, 0.52, 0.49, 0.53, 0.57,
      0.62, 0.66, 0.7, 0.64, 0.59, 0.55, 0.51, 0.48, 0.52, 0.56, 0.6, 0.58,
      0.54, 0.5, 0.47, 0.45, 0.49, 0.52, 0.5, 0.46, 0.43, 0.41, 0.4, 0.38,
    ],
    thermalBars: [
      0.26, 0.28, 0.3, 0.31, 0.33, 0.34, 0.32, 0.31, 0.3, 0.32, 0.35, 0.37,
      0.38, 0.36, 0.35, 0.34, 0.36, 0.38, 0.39, 0.37, 0.35, 0.34, 0.33, 0.32,
      0.34, 0.36, 0.37, 0.36, 0.34, 0.33, 0.31, 0.3, 0.29, 0.31, 0.32, 0.34,
      0.33, 0.31, 0.3, 0.29, 0.28, 0.29, 0.3, 0.29, 0.28, 0.27, 0.26, 0.25,
    ],
  },
  {
    id: 'cp-03',
    code: 'CP-03',
    name: 'North Ridge Tower 14',
    shortLabel: 'North Ridge Tower 14',
    elevationMeters: 462,
    xPercent: 67,
    yPercent: 20,
    unitId: 'CAIRN-M4 #019',
    coordinates: '60.4938° N, 8.4976° E',
    batteryPercent: 64,
    busVoltage: '47.6 V',
    thermalDelta: '+6.8°C Advisory',
    thermalStatus: 'Advisory',
    lastVerified: '14:24 UTC · Live',
    summaryNote:
      'Elevated phase-B splice clamp temperature (+6.8°C above ambient reference). Ultrasonic hiss logged; maintenance ticket #NG-4082 queued.',
    acousticPeakDb: '63.8 dB',
    windSpeedMs: '11.8 m/s',
    acousticBars: [
      0.32, 0.36, 0.4, 0.38, 0.44, 0.48, 0.54, 0.62, 0.71, 0.84, 0.92, 0.86,
      0.74, 0.61, 0.52, 0.48, 0.55, 0.64, 0.78, 0.88, 0.95, 0.9, 0.76, 0.63,
      0.54, 0.49, 0.56, 0.66, 0.79, 0.89, 0.82, 0.69, 0.58, 0.5, 0.46, 0.52,
      0.61, 0.7, 0.64, 0.55, 0.48, 0.44, 0.41, 0.39, 0.37, 0.35, 0.34, 0.32,
    ],
    thermalBars: [
      0.42, 0.45, 0.48, 0.51, 0.56, 0.62, 0.68, 0.75, 0.84, 0.93, 0.98, 0.95,
      0.86, 0.76, 0.68, 0.62, 0.66, 0.74, 0.82, 0.91, 0.96, 0.92, 0.83, 0.72,
      0.65, 0.6, 0.64, 0.72, 0.81, 0.88, 0.84, 0.74, 0.66, 0.59, 0.55, 0.58,
      0.63, 0.68, 0.64, 0.58, 0.53, 0.49, 0.47, 0.45, 0.44, 0.43, 0.42, 0.41,
    ],
  },
  {
    id: 'cp-04',
    code: 'CP-04',
    name: 'Coastal Dock Pad',
    shortLabel: 'Coastal Dock Pad',
    elevationMeters: 42,
    xPercent: 90,
    yPercent: 78,
    unitId: 'CAIRN-M4 #011',
    coordinates: '60.5012° N, 8.5144° E',
    batteryPercent: 98,
    busVoltage: '51.4 V',
    thermalDelta: '+0.6°C Nominal',
    thermalStatus: 'Nominal',
    lastVerified: '14:15 UTC · Docked',
    summaryNote:
      'Inductive recharge complete on Solar Pad S-04. Telemetry archive synced over dual-path LTE; unit staged for 15:00 coastal ridge sweep.',
    acousticPeakDb: '28.4 dB',
    windSpeedMs: '4.2 m/s',
    acousticBars: [
      0.16, 0.18, 0.2, 0.19, 0.21, 0.22, 0.2, 0.18, 0.17, 0.19, 0.21, 0.24,
      0.23, 0.2, 0.18, 0.17, 0.19, 0.22, 0.25, 0.23, 0.2, 0.18, 0.17, 0.18,
      0.2, 0.22, 0.21, 0.19, 0.18, 0.17, 0.19, 0.21, 0.23, 0.21, 0.19, 0.17,
      0.16, 0.18, 0.19, 0.2, 0.19, 0.18, 0.17, 0.16, 0.17, 0.18, 0.17, 0.16,
    ],
    thermalBars: [
      0.22, 0.23, 0.24, 0.25, 0.26, 0.25, 0.24, 0.23, 0.24, 0.25, 0.27, 0.28,
      0.27, 0.26, 0.25, 0.24, 0.25, 0.26, 0.27, 0.26, 0.25, 0.24, 0.23, 0.24,
      0.25, 0.26, 0.26, 0.25, 0.24, 0.23, 0.24, 0.25, 0.26, 0.25, 0.24, 0.23,
      0.22, 0.23, 0.24, 0.24, 0.23, 0.22, 0.22, 0.21, 0.22, 0.22, 0.21, 0.21,
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'nordgrid-400kv',
    terrain: 'substation',
    terrainLabel: 'High-Voltage Ridge',
    title: 'NordGrid 400kV Transmission Corridor',
    location: 'Western Fjord Highlands · 60.4° N',
    summary:
      'Continuous autonomous thermal and acoustic sweeps across alpine transformer yards and ridge-line switching stations, eliminating hazardous winter crew climbs.',
    imageSrc: '/templates/cairn/deployment-substation-ridge.jpg',
    imageAlt:
      'Sunlit 400kV high-voltage electrical transmission substation on a rocky mountain ridge under a deep cobalt blue sky',
    imagePosition: 'left',
    specs: [
      { label: 'Fleet Size', value: '14 Cairn M4 Units' },
      { label: 'Annual Inspections', value: '11,400' },
      { label: 'Unplanned Outage Reduction', value: '-41%' },
    ],
    fieldBrief: {
      corridorLength: '68 km alpine switching corridor',
      cadence: 'Every 4 hours · 24/7 all-season',
      primaryFinding: 'Detected 19 early bushing thermal rises prior to winter icing',
    },
  },
  {
    id: 'cascadia-hydro',
    terrain: 'hydro',
    terrainLabel: 'Hydroelectric & Coastal',
    title: 'Cascadia Hydro Spillway Monitoring',
    location: 'Coastal Limestone Gorge · 47.9° N',
    summary:
      'Legged and wheeled Cairn units traverse steep wet concrete spillway crests and limestone maintenance stairwells to track structural micro-fissures and gate actuator wear.',
    imageSrc: '/templates/cairn/deployment-hydro-spillway.jpg',
    imageAlt:
      'Sunlit white concrete hydroelectric dam crest and spillway set into coastal limestone cliffs under a clear cobalt sky',
    imagePosition: 'right',
    specs: [
      { label: 'Terrain Grade', value: 'Up to 36° Wet Concrete' },
      { label: 'Sensor Payload', value: 'LiDAR + Ultrasonic' },
      { label: 'Crew Exposure Hours Saved', value: '3,200/yr' },
    ],
    fieldBrief: {
      corridorLength: '4.6 km dam crest & seepage galleries',
      cadence: 'Twice-daily structural & acoustic sweeps',
      primaryFinding: 'Sub-millimeter expansion-joint tracking across seasonal head loads',
    },
  },
];

export const COMMISSIONING_STEPS: CommissioningStep[] = [
  {
    id: 'site-survey',
    number: '01',
    title: 'Site Survey',
    window: 'Days 1–3',
    summary:
      'Field engineers map high-voltage clearances, RF dead zones, elevation grades, and docking pad placement.',
    deliverable: '3D LiDAR Site Twin & Hazard Geofence Map',
    safetyGuarantee:
      'Hard-coded exclusion zones keep units outside energized minimum approach distances.',
    checks: [
      'IEC / OSHA clearance envelope verification',
      'Solar exposure & dock wind-load siting',
      'Zero civil trenching required for pad anchor',
    ],
  },
  {
    id: 'route-calibration',
    number: '02',
    title: 'Route Calibration',
    window: 'Days 4–7',
    summary:
      'Supervised walk-throughs calibrate radiometric thermal baselines, acoustic profiles, and stair-climb gaits.',
    deliverable: 'Signed Baseline Telemetry Reference Library',
    safetyGuarantee:
      'Dual-channel hardware E-stop and automatic yield-to-personnel vision lock verified on site.',
    checks: [
      'Component-by-component thermal emissivity tagging',
      'Slip-recovery gait tuning on gravel and wet concrete',
      'Operator sign-off on manual override handoff',
    ],
  },
  {
    id: 'autonomous-patrol',
    number: '03',
    title: 'Autonomous Patrol',
    window: 'Days 8–11',
    summary:
      'Fleets execute scheduled multi-checkpoint corridors day and night, returning automatically to inductive docks.',
    deliverable: '72-Hour Continuous Unescorted Readiness Audit',
    safetyGuarantee:
      'Onboard fault-containment halts motion in <80 ms on unexpected obstacle intrusion or loss of balance.',
    checks: [
      'Automated inductive dock alignment in high wind',
      'Autonomous re-routing around parked service vehicles',
      'Encrypted local storage buffer during uplink dropouts',
    ],
  },
  {
    id: 'scada-integration',
    number: '04',
    title: 'SCADA Integration',
    window: 'Days 12–14',
    summary:
      'Verified anomaly alerts stream directly into existing utility SCADA, Maximo, or SAP maintenance queues.',
    deliverable: 'Production IEC 61850 / DNP3 Webhook Pipeline',
    safetyGuarantee:
      'Read-only telemetry bridge with human-in-the-loop approval before any maintenance work order dispatch.',
    checks: [
      'Zero inbound firewall ports required (outbound TLS 1.3)',
      'Role-based operator audit logs & evidence snapshots',
      'Full crew handover & 24/7 remote telemetry desk',
    ],
  },
];

export const FACILITY_TYPES: FacilityType[] = [
  'Substation',
  'Hydro/Dam',
  'Industrial Yard',
  'Coastal Corridor',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateNewsletterEmail(email: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Enter a work email address.' };
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email address (e.g. ops@utility.com).' };
  }
  return { valid: true };
}

export function validateTrialSubmission(
  input: TrialSubmissionInput
): TrialValidationResult {
  const errors: TrialValidationResult['errors'] = {};
  const trimmedAcreage = input.siteAcreage.trim();
  const trimmedEmail = input.workEmail.trim();

  if (!trimmedAcreage) {
    errors.siteAcreage = 'Specify approximate site acreage or corridor length.';
  } else if (trimmedAcreage.length < 2) {
    errors.siteAcreage = 'Include a valid size estimate (e.g. 120 acres or 18 km).';
  }

  if (!trimmedEmail) {
    errors.workEmail = 'Work email is required to coordinate site survey.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.workEmail = 'Enter a valid work email address.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterCaseStudies(
  studies: CaseStudy[],
  filter: TerrainFilter
): CaseStudy[] {
  if (filter === 'all') {
    return studies;
  }
  return studies.filter((study) => study.terrain === filter);
}

export function getCheckpointById(id: string): PatrolCheckpoint {
  return (
    PATROL_CHECKPOINTS.find((cp) => cp.id === id) ?? PATROL_CHECKPOINTS[0]
  );
}

export function generateTrialReference(facilityType: FacilityType): string {
  const prefixMap: Record<FacilityType, string> = {
    Substation: 'SUB',
    'Hydro/Dam': 'HYD',
    'Industrial Yard': 'IND',
    'Coastal Corridor': 'CST',
  };
  return `CRN-${prefixMap[facilityType]}-14D`;
}
