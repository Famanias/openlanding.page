export type DeploymentCategory = 'Hydro-Cooled Clusters' | 'Air-Gapped On-Prem';
export type DeploymentFilter = 'All' | DeploymentCategory;
export type AllocationModel =
  | 'Hydro-Cooled Cluster'
  | 'Air-Gapped On-Prem'
  | 'Custom Feasibility';
export type RackAllocationTier = '8–16 Racks' | '32–64 Racks' | '100+ Racks';
export type JurisdictionOption = 'Norway' | 'Switzerland' | 'Sweden' | 'Japan';

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface ShowcaseSlide {
  id: string;
  title: string;
  spec: string;
  image: string;
  imageAlt: string;
  allocationModel: AllocationModel;
}

export interface ClusterDeployment {
  id: string;
  name: string;
  category: DeploymentCategory;
  year: string;
  city: string;
  countryCode: string;
  jurisdiction: JurisdictionOption;
  powerSummary: string;
  pueOrTier: string;
  image: string;
  imageAlt: string;
  coolantSupply: string;
  fabricTopology: string;
  rackDensity: string;
  gridPowerSource: string;
  residencyGuarantee: string;
  compliance: string[];
  allocationModel: AllocationModel;
}

export interface MethodologyItem {
  id: string;
  indexLabel: string;
  shortTag: string;
  title: string;
  description: string;
  metricNote: string;
  image: string;
  imageAlt: string;
}

export interface AllocationFormState {
  deploymentModel: AllocationModel;
  rackAllocation: RackAllocationTier;
  jurisdiction: JurisdictionOption;
  email: string;
  organization: string;
}

export interface AllocationValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof AllocationFormState, string>>;
}

export interface AllocationReceipt {
  referenceId: string;
  deploymentModel: AllocationModel;
  rackAllocation: RackAllocationTier;
  jurisdiction: JurisdictionOption;
  email: string;
  organization: string;
  responseWindow: string;
}

export interface DispatchValidationResult {
  valid: boolean;
  error?: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'systems', label: 'Systems', href: '#systems' },
  { id: 'clusters', label: 'Clusters', href: '#clusters' },
  { id: 'cooling', label: 'Cooling', href: '#cooling' },
  { id: 'pricing', label: 'Pricing', href: '#pricing' },
  { id: 'specs', label: 'Specs', href: '#specs' },
];

export const DEPLOYMENT_FILTERS: DeploymentFilter[] = [
  'All',
  'Hydro-Cooled Clusters',
  'Air-Gapped On-Prem',
];

export const ALLOCATION_MODELS: AllocationModel[] = [
  'Hydro-Cooled Cluster',
  'Air-Gapped On-Prem',
  'Custom Feasibility',
];

export const RACK_ALLOCATION_TIERS: RackAllocationTier[] = [
  '8–16 Racks',
  '32–64 Racks',
  '100+ Racks',
];

export const JURISDICTION_OPTIONS: JurisdictionOption[] = [
  'Norway',
  'Switzerland',
  'Sweden',
  'Japan',
];

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'direct-to-chip-thermal',
    title: 'Direct-to-Chip Thermal',
    spec: '120kW/rack · Closed-loop cold plates',
    image: '/templates/corbel/thermal-cdu-manifold.jpg',
    imageAlt:
      'Brushed stainless-steel direct-to-chip liquid cooling manifold inside a matte-black corbel server rack',
    allocationModel: 'Hydro-Cooled Cluster',
  },
  {
    id: 'zero-egress-fabric',
    title: 'Zero-Egress Fabric',
    spec: '800Gb/s optical · Physically air-gapped',
    image: '/templates/corbel/optical-server-hall.jpg',
    imageAlt:
      'Monolithic matte-black 120kW AI compute corridor illuminated by recessed warm amber linear ceiling strips',
    allocationModel: 'Air-Gapped On-Prem',
  },
  {
    id: 'warm-water-cdu',
    title: 'Warm-Water CDU Loops',
    spec: '45°C supply · 1.09 annualized PUE',
    image: '/templates/corbel/campus-fjord-rjukan.jpg',
    imageAlt:
      'Hydroelectric concrete AI compute vault nestled against misty Norwegian basalt cliffs at dusk',
    allocationModel: 'Hydro-Cooled Cluster',
  },
  {
    id: 'hardware-attestation',
    title: 'Hardware Attestation',
    spec: 'Cryptographic enclave · Region-locked weights',
    image: '/templates/corbel/campus-helvetia-zug.jpg',
    imageAlt:
      'Minimalist alpine granite and blackened-steel sovereign compute enclave in Zug, Switzerland',
    allocationModel: 'Air-Gapped On-Prem',
  },
];

export const CLUSTER_DEPLOYMENTS: ClusterDeployment[] = [
  {
    id: 'fjord-01',
    name: 'Fjord-01 Sovereign Vault',
    category: 'Hydro-Cooled Clusters',
    year: '2026',
    city: 'Rjukan, Norway',
    countryCode: 'NO',
    jurisdiction: 'Norway',
    powerSummary: '48 MW',
    pueOrTier: '1.08 PUE',
    image: '/templates/corbel/campus-fjord-rjukan.jpg',
    imageAlt:
      'Fjord-01 Sovereign Vault hydroelectric concrete data campus in Rjukan, Norway at twilight',
    coolantSupply: '42°C W4 Direct-to-Chip',
    fabricTopology: 'Single-Tenant 800G Optical',
    rackDensity: '120 kW / Rack Sustained',
    gridPowerSource: '100% Behind-the-Meter Hydroelectric',
    residencyGuarantee: '0 Bytes Cross-Border Egress · EEA Sovereign Ring',
    compliance: ['ISO 27001', 'EU AI Act Ready', 'HIPAA/FINMA'],
    allocationModel: 'Hydro-Cooled Cluster',
  },
  {
    id: 'helvetia-core',
    name: 'Helvetia Core Enclave',
    category: 'Air-Gapped On-Prem',
    year: '2026',
    city: 'Zug, Switzerland',
    countryCode: 'CH',
    jurisdiction: 'Switzerland',
    powerSummary: '16 MW',
    pueOrTier: 'Tier-IV Isolated',
    image: '/templates/corbel/campus-helvetia-zug.jpg',
    imageAlt:
      'Helvetia Core Enclave dark granite sovereign compute fortress in Zug, Switzerland',
    coolantSupply: '42°C W4 Redundant CDU',
    fabricTopology: 'Single-Tenant 800G Optical',
    rackDensity: '115 kW / Rack Sustained',
    gridPowerSource: 'Alpine Hydro + Dual Substation Feed',
    residencyGuarantee: 'Physically Air-Gapped Swiss Federal Jurisdiction',
    compliance: ['ISO 27001', 'EU AI Act Ready', 'HIPAA/FINMA'],
    allocationModel: 'Air-Gapped On-Prem',
  },
  {
    id: 'kansai-thermal',
    name: 'Kansai Thermal Campus',
    category: 'Hydro-Cooled Clusters',
    year: '2025',
    city: 'Kyoto, Japan',
    countryCode: 'JP',
    jurisdiction: 'Japan',
    powerSummary: '32 MW',
    pueOrTier: '1.11 PUE',
    image: '/templates/corbel/campus-kansai-kyoto.jpg',
    imageAlt:
      'Kansai Thermal Campus dark concrete pavilion beside a still reflecting cooling basin in Kyoto, Japan',
    coolantSupply: '42°C W4 Closed-Loop Basin',
    fabricTopology: 'Single-Tenant 800G Optical',
    rackDensity: '120 kW / Rack Sustained',
    gridPowerSource: 'Baseload Hydro + Grid-Scale Battery Buffer',
    residencyGuarantee: 'APPI Sovereign Storage · Dedicated Domestic Fiber',
    compliance: ['ISO 27001', 'EU AI Act Ready', 'HIPAA/FINMA'],
    allocationModel: 'Hydro-Cooled Cluster',
  },
  {
    id: 'nordic-node-04',
    name: 'Nordic Sovereign Node 04',
    category: 'Air-Gapped On-Prem',
    year: '2026',
    city: 'Luleå, Sweden',
    countryCode: 'SE',
    jurisdiction: 'Sweden',
    powerSummary: '64 MW',
    pueOrTier: '100% Hydro',
    image: '/templates/corbel/hero-nordic-vault.jpg',
    imageAlt:
      'Nordic Sovereign Node 04 cantilevered concrete and glass facility along a misty northern fjord in Luleå, Sweden',
    coolantSupply: '42°C W4 Sub-Arctic Rejection',
    fabricTopology: 'Single-Tenant 800G Optical',
    rackDensity: '120 kW / Rack Sustained',
    gridPowerSource: '100% Lule River Hydroelectric Direct Feed',
    residencyGuarantee: 'Physically Air-Gapped Nordic Research Enclave',
    compliance: ['ISO 27001', 'EU AI Act Ready', 'HIPAA/FINMA'],
    allocationModel: 'Air-Gapped On-Prem',
  },
];

export const METHODOLOGY_ITEMS: MethodologyItem[] = [
  {
    id: 'direct-to-chip',
    indexLabel: '01 / 04',
    shortTag: 'THERMAL HYDRAULICS',
    title: 'Direct-to-Chip Hydraulics',
    description:
      'Dual-circuit FWS/TCS heat exchangers with in-row Coolant Distribution Units (CDUs) and 45°C warm-water rejection eliminate mechanical chillers while holding silicon below thermal throttle limits.',
    metricNote: '45°C warm-water loop · 1.09 annualized PUE',
    image: '/templates/corbel/thermal-cdu-manifold.jpg',
    imageAlt:
      'Precision stainless-steel direct-to-chip liquid cooling manifold inside a high-density rack',
  },
  {
    id: 'weight-isolation',
    indexLabel: '02 / 04',
    shortTag: 'WEIGHT ISOLATION',
    title: 'Jurisdictional Weight Isolation',
    description:
      'Hardware-enforced cryptographic enclaves and private dark-fiber rings ensure model weights, fine-tuning corpora, and inference prompts never cross national borders.',
    metricNote: '0 bytes public egress · Hardware root-of-trust',
    image: '/templates/corbel/campus-helvetia-zug.jpg',
    imageAlt:
      'Helvetia sovereign granite enclave engineered for jurisdictional weight isolation',
  },
  {
    id: 'grid-coupling',
    indexLabel: '03 / 04',
    shortTag: 'GRID COUPLING',
    title: 'Behind-the-Meter Grid Coupling',
    description:
      'Direct substation interconnects to hydroelectric and geothermal baseload generation paired with utility-scale battery buffers for uninterrupted training runs.',
    metricNote: '480 MW contracted hydro · Sub-cycle ride-through',
    image: '/templates/corbel/campus-fjord-rjukan.jpg',
    imageAlt:
      'Hydroelectric substation and concrete compute vault beside Norwegian river turbines',
  },
  {
    id: 'bare-metal',
    indexLabel: '04 / 04',
    shortTag: 'BARE-METAL FABRIC',
    title: 'Deterministic Bare-Metal Orchestration',
    description:
      'Zero hypervisor overhead, single-tenant non-blocking optical fabrics, and automated checkpointing synchronized directly with rack-level thermal telemetry.',
    metricNote: '800Gb/s non-blocking optical · 99.98% availability',
    image: '/templates/corbel/optical-server-hall.jpg',
    imageAlt:
      'Single-tenant matte-black AI compute corridor with non-blocking optical fabric',
  },
];

export interface HeroTelemetryItem {
  value: string;
  label: string;
  detail: string;
}

export interface LedgerMetric {
  id: string;
  metric: string;
  numericTarget: number;
  decimals: number;
  suffix: string;
  title: string;
  detail: string;
  barPercent: number;
  barCaption: string;
}

export const HERO_TELEMETRY_ITEMS: HeroTelemetryItem[] = [
  {
    value: '99.98%',
    label: 'Uptime',
    detail: 'Verified Sovereign SLA',
  },
  {
    value: '120 kW/Rack',
    label: 'Thermal Density',
    detail: 'Direct-to-Chip Cold Plate',
  },
  {
    value: '1.09 PUE',
    label: 'Annualized Efficiency',
    detail: '45°C Warm-Water Loop',
  },
  {
    value: '0B Egress',
    label: 'Cross-Border Bleed',
    detail: 'Hardware-Enforced Residency',
  },
];

export const LEDGER_METRICS: LedgerMetric[] = [
  {
    id: 'rack-density',
    metric: '120 kW',
    numericTarget: 120,
    decimals: 0,
    suffix: ' kW',
    title: 'Sustained Direct-to-Chip Rack Density',
    detail:
      'Closed-loop stainless manifold delivery per cabinet with zero air-side thermal throttling.',
    barPercent: 92,
    barCaption: '92% OF 130 KW BUSWAY CEILING',
  },
  {
    id: 'hydro-pue',
    metric: '1.09',
    numericTarget: 1.09,
    decimals: 2,
    suffix: '',
    title: 'Annualized Hydro-Cooled PUE',
    detail:
      'Chiller-free 45°C warm-water heat rejection engineered for continuous training utilization.',
    barPercent: 91,
    barCaption: '1.09 MEASURED VS 1.58 INDUSTRY AVG',
  },
  {
    id: 'hydro-capacity',
    metric: '480 MW',
    numericTarget: 480,
    decimals: 0,
    suffix: ' MW',
    title: 'Behind-the-Meter Hydro Capacity',
    detail:
      'Direct substation interconnects across Norway, Switzerland, Sweden, and Japan.',
    barPercent: 78,
    barCaption: '78% ALLOCATED · 105 MW AVAILABLE',
  },
  {
    id: 'zero-egress',
    metric: '0 Bytes',
    numericTarget: 0,
    decimals: 0,
    suffix: ' Bytes',
    title: 'Cross-Border Model or Data Egress',
    detail:
      'Physically air-gapped single-tenant 800G optical rings locked to national jurisdictions.',
    barPercent: 100,
    barCaption: '100% CRYPTOGRAPHIC ENCLAVE ISOLATION',
  },
];

export function formatLedgerValue(
  currentValue: number,
  decimals: number,
  suffix: string
): string {
  const safe = Number.isFinite(currentValue) ? Math.max(0, currentValue) : 0;
  const formatted =
    decimals > 0 ? safe.toFixed(decimals) : String(Math.round(safe));
  return `${formatted}${suffix}`;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterDeployments(
  deployments: ClusterDeployment[],
  filter: DeploymentFilter
): ClusterDeployment[] {
  if (filter === 'All') {
    return deployments;
  }
  return deployments.filter((item) => item.category === filter);
}

export function partitionDeployments(deployments: ClusterDeployment[]): {
  flagship: ClusterDeployment | null;
  secondary: ClusterDeployment[];
} {
  if (deployments.length === 0) {
    return { flagship: null, secondary: [] };
  }
  const [flagship, ...secondary] = deployments;
  return { flagship, secondary };
}

export function stepCarouselIndex(
  current: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return 0;
  return ((current + delta) % total + total) % total;
}

export function formatSlideCounter(index: number, total: number): string {
  const safeTotal = Math.max(1, total);
  const clamped = ((index % safeTotal) + safeTotal) % safeTotal;
  const currentStr = String(clamped + 1).padStart(2, '0');
  const totalStr = String(safeTotal).padStart(2, '0');
  return `${currentStr} / ${totalStr}`;
}

export function validateAllocationForm(
  form: AllocationFormState
): AllocationValidationResult {
  const errors: Partial<Record<keyof AllocationFormState, string>> = {};
  const trimmedEmail = form.email.trim();

  if (!trimmedEmail) {
    errors.email = 'Enter a work email address to receive your engineering brief.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid work email address (e.g. infra@institution.org).';
  }

  if (!ALLOCATION_MODELS.includes(form.deploymentModel)) {
    errors.deploymentModel = 'Select a valid deployment model.';
  }

  if (!RACK_ALLOCATION_TIERS.includes(form.rackAllocation)) {
    errors.rackAllocation = 'Select a rack allocation tier.';
  }

  if (!JURISDICTION_OPTIONS.includes(form.jurisdiction)) {
    errors.jurisdiction = 'Select a preferred jurisdiction.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createAllocationReceipt(
  form: AllocationFormState
): AllocationReceipt {
  const jurisdictionCodes: Record<JurisdictionOption, string> = {
    Norway: 'NO',
    Switzerland: 'CH',
    Sweden: 'SE',
    Japan: 'JP',
  };

  const seed = `${form.email.trim().toLowerCase()}|${form.jurisdiction}|${form.rackAllocation}`;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const code = String(Math.abs(hash) % 9000 + 1000);

  return {
    referenceId: `CRB-${jurisdictionCodes[form.jurisdiction]}-${code}`,
    deploymentModel: form.deploymentModel,
    rackAllocation: form.rackAllocation,
    jurisdiction: form.jurisdiction,
    email: form.email.trim(),
    organization: form.organization.trim() || 'Institutional Inquiry',
    responseWindow: 'Within 4 business hours · Direct Solutions Architect',
  };
}

export function validateDispatchEmail(email: string): DispatchValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Enter a work email address.' };
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email format.' };
  }
  return { valid: true };
}
