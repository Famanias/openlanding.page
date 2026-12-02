export type PhysicsLayerId = 'lidar' | 'collision' | 'rain' | 'thermal';

export type ScenarioPresetId = 'wet-asphalt' | 'warehouse-pick' | 'coastal-ridge';

export type EnvironmentDomainId = 'mobility' | 'manipulation' | 'aerial' | 'offroad';

export type SdkLanguageId = 'python' | 'ros2' | 'cpp' | 'cli';

export type LicensingMode = 'cloud' | 'onprem';

export type SandboxDomain = 'Autonomy' | 'Robotics' | 'Digital Twins';

export interface PhysicsLayerConfig {
  id: PhysicsLayerId;
  label: string;
  shortTag: string;
  gapDelta: number;
  stepDelta: number;
  densityScale: number;
  frequencyScale: number;
  contourStyle: 'lidar' | 'collision' | 'rain' | 'thermal';
  readoutLabel: string;
  readoutUnit: string;
}

export interface ScenarioPreset {
  id: ScenarioPresetId;
  name: string;
  shortName: string;
  baseSeed: string;
  baseGap: number;
  baseStepMs: number;
  friction: string;
  activeBodies: number;
  beamCount: string;
  phaseOffset: number;
  terrainProfile: 'grid' | 'cluster' | 'ridge';
}

export interface EnvironmentSpec {
  id: EnvironmentDomainId;
  label: string;
  sandboxDomain: SandboxDomain;
  title: string;
  description: string;
  terrainMode: 'corridor' | 'articulated' | 'elevation' | 'canyon';
  seed: string;
  chips: { label: string; value: string }[];
  specs: { label: string; value: string }[];
}

export interface PipelineStage {
  index: string;
  title: string;
  shortLabel: string;
  description: string;
  detailMetrics: { label: string; value: string }[];
  terrainSeed: string;
  terrainVariant: 'synthesis' | 'dynamics' | 'sensors';
}

export interface SdkSnippet {
  id: SdkLanguageId;
  label: string;
  filename: string;
  code: string;
  stdout: string;
}

export interface PricingTier {
  id: 'research' | 'fleet-pro' | 'enterprise';
  name: string;
  tagline: string;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PHYSICS_LAYERS: PhysicsLayerConfig[] = [
  {
    id: 'lidar',
    label: 'LiDAR Returns',
    shortTag: '128-Beam Point Cloud',
    gapDelta: 0.0,
    stepDelta: 0.0,
    densityScale: 1.0,
    frequencyScale: 1.0,
    contourStyle: 'lidar',
    readoutLabel: 'Return Fidelity',
    readoutUnit: '99.4% SNR',
  },
  {
    id: 'collision',
    label: 'Collision Mesh',
    shortTag: 'Convex SDF Hulls',
    gapDelta: -0.3,
    stepDelta: -0.14,
    densityScale: 1.15,
    frequencyScale: 1.25,
    contourStyle: 'collision',
    readoutLabel: 'Contact Tolerance',
    readoutUnit: '0.18 mm',
  },
  {
    id: 'rain',
    label: 'Rain Occlusion',
    shortTag: 'Volumetric Scatter',
    gapDelta: 0.4,
    stepDelta: 0.19,
    densityScale: 0.88,
    frequencyScale: 1.55,
    contourStyle: 'rain',
    readoutLabel: 'Backscatter Attenuation',
    readoutUnit: '14.2 dB/km',
  },
  {
    id: 'thermal',
    label: 'Thermal',
    shortTag: 'LWIR Radiance Field',
    gapDelta: 0.2,
    stepDelta: 0.08,
    densityScale: 1.05,
    frequencyScale: 0.78,
    contourStyle: 'thermal',
    readoutLabel: 'Thermal Emissivity',
    readoutUnit: '286–342 K',
  },
];

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: 'wet-asphalt',
    name: 'Wet Asphalt Intersection',
    shortName: 'Wet Asphalt Intersection',
    baseSeed: '#A84-992F',
    baseGap: 1.8,
    baseStepMs: 0.82,
    friction: '0.34 μ',
    activeBodies: 184,
    beamCount: '128ch · 20Hz',
    phaseOffset: 0.4,
    terrainProfile: 'grid',
  },
  {
    id: 'warehouse-pick',
    name: 'Bimanual Warehouse Pick',
    shortName: 'Bimanual Warehouse Pick',
    baseSeed: '#C19-407D',
    baseGap: 1.2,
    baseStepMs: 0.64,
    friction: '0.72 μ',
    activeBodies: 62,
    beamCount: 'RGB-D · 120Hz',
    phaseOffset: 2.1,
    terrainProfile: 'cluster',
  },
  {
    id: 'coastal-ridge',
    name: 'Foggy Coastal Ridge',
    shortName: 'Foggy Coastal Ridge',
    baseSeed: '#E52-718B',
    baseGap: 2.1,
    baseStepMs: 0.91,
    friction: '0.51 μ',
    activeBodies: 248,
    beamCount: 'Solid-State + Radar',
    phaseOffset: 4.3,
    terrainProfile: 'ridge',
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    index: '01',
    shortLabel: 'Scene Synthesis',
    title: 'Conditioned Scene Synthesis',
    description:
      'Turn sparse CAD assemblies, dashcam logs, or structured text constraints into watertight metric-scale worlds with editable lighting, road-surface reflectance, and calibrated material friction coefficients.',
    detailMetrics: [
      { label: 'Reconstruction Tolerance', value: '±2.4 mm' },
      { label: 'Material Channels', value: 'PBR + Acoustic + μ' },
      { label: 'Cold-Start Build', value: '1.4 s / tile' },
    ],
    terrainSeed: '#4F0-219A',
    terrainVariant: 'synthesis',
  },
  {
    index: '02',
    shortLabel: 'Dynamics Solver',
    title: 'Differentiable Rigid & Soft-Body Dynamics',
    description:
      'Sub-millimeter contact mechanics engineered for dexterous robotic grippers, nonlinear Pacejka tire slip curves, and deformable cable or cloth interaction—all fully differentiable for policy gradient updates.',
    detailMetrics: [
      { label: 'Solver Integration', value: 'Implicit XPBD / 120 Hz' },
      { label: 'Contact Convergence', value: '0.8 ms / step' },
      { label: 'Gradient Parity', value: 'Analytic Jacobians' },
    ],
    terrainSeed: '#8B3-641C',
    terrainVariant: 'dynamics',
  },
  {
    index: '03',
    shortLabel: 'Multi-Sensor Emulation',
    title: 'Calibrated Multi-Sensor Emulation',
    description:
      'Synchronized multi-camera RGB, 128-beam LiDAR point clouds, 4D imaging radar returns, and rolling-shutter CMOS noise modeled directly from real hardware intrinsics and weather attenuation profiles.',
    detailMetrics: [
      { label: 'Sensor Sync Jitter', value: '< 12 μs' },
      { label: 'Ray Throughput', value: '420M rays / sec' },
      { label: 'Hardware Profiles', value: 'Ouster, Hesai, Sony IMX' },
    ],
    terrainSeed: '#D27-884E',
    terrainVariant: 'sensors',
  },
];

export const ENVIRONMENTS: EnvironmentSpec[] = [
  {
    id: 'mobility',
    label: 'Autonomous Mobility',
    sandboxDomain: 'Autonomy',
    title: 'Urban Arterial & Wet-Surface Edge Cases',
    description:
      'Dense signalized intersections with hydroplaning puddles, occluded cyclist trajectories, glare reflections, and multi-agent behavioral policies benchmarked against real fleet disengagements.',
    terrainMode: 'corridor',
    seed: '#A84-992F',
    chips: [
      { label: 'Friction μ', value: '0.34' },
      { label: 'Active Agents', value: '184' },
      { label: 'Visibility', value: '45m' },
    ],
    specs: [
      { label: 'Sensor Suite', value: '8× 8MP Rolling-Shutter RGB · 128-Beam LiDAR · 4D Radar' },
      { label: 'Domain Randomization', value: 'Asphalt specularity, precipitation 0–60 mm/hr, solar azimuth' },
      { label: 'Export Format', value: 'OpenUSD · MCAP Rosbag · NuScenes Parquet' },
    ],
  },
  {
    id: 'manipulation',
    label: 'Robotic Manipulation',
    sandboxDomain: 'Robotics',
    title: 'Bimanual Clutter & Deformable Bin Picking',
    description:
      'High-frequency tactile contact environments for 7-DoF dual-arm cells handling translucent packaging, braided cables, and tightly packed corrugated totes under variable warehouse lighting.',
    terrainMode: 'articulated',
    seed: '#C19-407D',
    chips: [
      { label: 'Contact μ', value: '0.72' },
      { label: 'DoF Joints', value: '42' },
      { label: 'Tactile Rate', value: '480 Hz' },
    ],
    specs: [
      { label: 'Sensor Suite', value: 'Wrist Stereo RGB-D · GelSight Tactile · Joint Torque' },
      { label: 'Domain Randomization', value: 'Payload mass ±35%, gripper compliance, object pose entropy' },
      { label: 'Export Format', value: 'MJCF · URDF · Isaac Lab Tensor Stream' },
    ],
  },
  {
    id: 'aerial',
    label: 'Aerial Inspection',
    sandboxDomain: 'Digital Twins',
    title: 'Offshore Wind & High-Voltage Corridor Twins',
    description:
      'Aerodynamic rotor-wash and gust turbulence fields coupled with millimeter-accurate turbine blade geometry, salt-fog scatter, and GPS-denied visual-inertial navigation benchmarks.',
    terrainMode: 'elevation',
    seed: '#E52-718B',
    chips: [
      { label: 'Crosswind', value: '14.6 m/s' },
      { label: 'Altitude AGL', value: '112m' },
      { label: 'Visibility', value: '78m' },
    ],
    specs: [
      { label: 'Sensor Suite', value: 'Global-Shutter VIO · LWIR Thermal · Solid-State LiDAR' },
      { label: 'Domain Randomization', value: 'Turbulence spectra, rotor icing mass, cloud ceiling' },
      { label: 'Export Format', value: 'OpenUSD · PX4 SITL Bridge · GeoTIFF' },
    ],
  },
  {
    id: 'offroad',
    label: 'Off-Road Defense',
    sandboxDomain: 'Autonomy',
    title: 'Deformable Terramechanics & Unstructured Ridges',
    description:
      'Continuum mud, gravel, and loose-scree soil mechanics for autonomous tracked and wheeled platforms operating in zero-infrastructure terrain with foliage radar attenuation and dust plumes.',
    terrainMode: 'canyon',
    seed: '#7D6-305A',
    chips: [
      { label: 'Soil Shear', value: '18.4 kPa' },
      { label: 'Slope Grade', value: '27.5°' },
      { label: 'Dust Optical', value: '0.62 τ' },
    ],
    specs: [
      { label: 'Sensor Suite', value: 'Dual-Return LiDAR · MWIR Thermal · IMU 1000 Hz' },
      { label: 'Domain Randomization', value: 'Soil moisture saturation, boulder scatter, foliage density' },
      { label: 'Export Format', value: 'OpenUSD · ROS2 CycloneDDS · HDF5 Replay' },
    ],
  },
];

export const SDK_SNIPPETS: SdkSnippet[] = [
  {
    id: 'python',
    label: 'Python',
    filename: 'rollout_train.py',
    code: `import albedo as alb
import torch

world = alb.World.load(
    preset="wet_asphalt_intersection",
    seed="A84-992F",
    num_envs=4096,
    physics_hz=120,
    device="cuda:0",
)

obs = world.reset(deterministic=True)
for step in range(240):
    actions = policy(obs["lidar_points"], obs["ego_twist"])
    obs, rewards, done, info = world.step(actions)
    assert info["nan_count"] == 0`,
    stdout: 'Rollout 4096 envs complete · 118.4 FPS · 0 NaN divergences',
  },
  {
    id: 'ros2',
    label: 'ROS2',
    filename: 'albedo_bridge.launch.py',
    code: `from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
    return LaunchDescription([
        Node(
            package="albedo_ros2_bridge",
            executable="world_server",
            parameters=[{
                "world_uri": "albedo://urban/wet_asphalt_v4",
                "seed": "A84-992F",
                "step_rate_hz": 120.0,
                "publish_lidar_128": True,
                "clock_mode": "deterministic_lockstep",
            }],
        )
    ])`,
    stdout: 'Lockstep /clock synced at 120.0 Hz · /points_raw 128ch active · 0 drops',
  },
  {
    id: 'cpp',
    label: 'C++',
    filename: 'deterministic_step.cpp',
    code: `#include <albedo/world_engine.hpp>

int main() {
  albedo::EngineConfig cfg{
      .preset = "wet_asphalt_intersection",
      .seed = 0xA84992Full,
      .step_dt_sec = 1.0 / 120.0,
      .parallel_worlds = 4096,
  };

  albedo::WorldEngine engine(cfg);
  auto view = engine.reset_zero_copy();
  for (int i = 0; i < 240; ++i) {
    engine.step_solver(view.control_buffer);
  }
  return engine.verify_checksum() ? 0 : 1;
}`,
    stdout: '4096 worlds stepped (240f) · Solver 0.81 ms · SHA256 exact match',
  },
  {
    id: 'cli',
    label: 'CLI',
    filename: 'terminal',
    code: `$ albedo rollout run \\
    --world wet_asphalt_intersection \\
    --seed A84-992F \\
    --envs 4096 \\
    --sensors lidar128,rgb8,radar4d \\
    --verify-determinism

$ albedo export --run-id #A84-992F --format openusd,mcap`,
    stdout: 'Rollout 4096 envs complete · 118.4 FPS · Exported 1.24 GB MCAP',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'research',
    name: 'Research',
    tagline: 'For academic labs and single-robot prototyping.',
    ctaLabel: 'Launch Research Sandbox',
    features: [
      'Up to 50k physics frames / month',
      'Deterministic seed replay & OpenUSD export',
      'Python SDK & ROS2 local bridge',
      'Community benchmark environments',
    ],
  },
  {
    id: 'fleet-pro',
    name: 'Fleet Pro',
    tagline: 'Production multi-GPU simulation for autonomy teams.',
    featured: true,
    ctaLabel: 'Start Fleet Trial',
    features: [
      'Parallel rollouts up to 8,192 simultaneous envs',
      'Full 128-beam LiDAR, 4D radar & thermal sensors',
      'Zero-copy PyTorch, JAX & Isaac Lab streams',
      'Custom sensor intrinsics & SLA support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Foundry',
    tagline: 'Dedicated sovereign compute and custom digital twins.',
    ctaLabel: 'Contact Foundry Team',
    features: [
      'Air-gapped H100/B200 cluster deployment',
      'Bespoke CAD & fleet log scene ingestion',
      'Differentiable solver source licensing',
      'Dedicated simulation engineers & 99.95% SLA',
    ],
  },
];

const ASCII_CHARS = [' ', '·', ':', '+', '=', '#'] as const;

export function hashSeedToNumber(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % 10000;
}

export function rerollSeed(currentSeed: string): string {
  const num = hashSeedToNumber(currentSeed);
  const next = (num * 1664525 + 1013904223) >>> 0;
  const partA = ((next >>> 16) & 0xfff).toString(16).toUpperCase().padStart(3, '0');
  const partB = (next & 0xffff).toString(16).toUpperCase().padStart(4, '0');
  const candidate = `#${partA}-${partB}`;
  return candidate === currentSeed ? '#B42-81F0' : candidate;
}

export function computeHeroTelemetry(
  preset: ScenarioPreset,
  layer: PhysicsLayerConfig,
  seed: string
): {
  simToRealGap: string;
  physicsStepMs: string;
  activeBodies: number;
  checksumShort: string;
} {
  const seedHash = hashSeedToNumber(seed);
  const isBaseSeed = seed === preset.baseSeed;
  const jitterGap = isBaseSeed ? 0 : ((seedHash % 7) - 3) * 0.05;
  const jitterStep = isBaseSeed ? 0 : ((seedHash % 9) - 4) * 0.01;
  const gap = Math.max(0.8, +(preset.baseGap + layer.gapDelta + jitterGap).toFixed(2));
  const step = Math.max(0.45, +(preset.baseStepMs + layer.stepDelta + jitterStep).toFixed(2));
  const bodies = isBaseSeed ? preset.activeBodies : preset.activeBodies + ((seedHash % 15) - 7);
  const checksumShort = (seedHash * 2654435761 >>> 0).toString(16).toUpperCase().slice(0, 6);

  return {
    simToRealGap: `${gap.toFixed(1)}%`,
    physicsStepMs: `${step.toFixed(2)}ms`,
    activeBodies: Math.max(12, bodies),
    checksumShort,
  };
}

export function generateAsciiGrid(options: {
  cols: number;
  rows: number;
  seed: string;
  phase: number;
  frequencyScale?: number;
  densityScale?: number;
  profile?: 'grid' | 'cluster' | 'ridge' | 'corridor' | 'articulated' | 'elevation' | 'canyon';
}): string[] {
  const {
    cols,
    rows,
    seed,
    phase,
    frequencyScale = 1,
    densityScale = 1,
    profile = 'grid',
  } = options;

  const seedOffset = (hashSeedToNumber(seed) % 360) * 0.01745;
  const lines: string[] = [];

  for (let r = 0; r < rows; r++) {
    let line = '';
    const ny = rows > 1 ? r / (rows - 1) : 0.5;
    for (let c = 0; c < cols; c++) {
      const nx = cols > 1 ? c / (cols - 1) : 0.5;
      let val = 0;

      if (profile === 'ridge' || profile === 'elevation') {
        const waveA = Math.sin((nx * 6.5 * frequencyScale) + phase + seedOffset);
        const waveB = Math.cos((ny * 5.2 * frequencyScale) - phase * 0.6 + nx * 2.1);
        const crest = Math.exp(-Math.pow((ny - 0.52 + waveA * 0.16) * 3.4, 2));
        val = (waveA * 0.25 + waveB * 0.25 + crest * 0.85);
      } else if (profile === 'cluster' || profile === 'articulated') {
        const dx1 = nx - (0.34 + Math.sin(phase) * 0.04);
        const dy1 = ny - 0.48;
        const dx2 = nx - (0.68 - Math.cos(phase) * 0.04);
        const dy2 = ny - 0.52;
        const ring1 = Math.sin(Math.hypot(dx1, dy1) * 18 * frequencyScale - phase);
        const ring2 = Math.cos(Math.hypot(dx2, dy2) * 16 * frequencyScale + phase);
        val = (ring1 + ring2) * 0.35 + 0.48;
      } else if (profile === 'canyon') {
        const valley = Math.abs(nx - 0.5 + Math.sin(ny * 4.5 + phase * 0.7) * 0.14);
        const strata = Math.sin(valley * 22 * frequencyScale + seedOffset) * 0.3;
        val = Math.min(1, valley * 1.45 + strata + 0.18);
      } else if (profile === 'corridor') {
        const road = Math.exp(-Math.pow((nx - 0.5 + Math.sin(ny * 3.2 + phase * 0.5) * 0.1) * 4.2, 2));
        const pulse = Math.sin((ny * 9 - phase * 1.2) * frequencyScale) * 0.28;
        val = road * 0.7 + pulse + 0.28;
      } else {
        const w1 = Math.sin(nx * 7.2 * frequencyScale + phase + seedOffset);
        const w2 = Math.cos(ny * 6.0 * frequencyScale - phase * 0.8 + seedOffset * 0.5);
        const w3 = Math.sin((nx + ny) * 5.4 * frequencyScale + phase * 0.4);
        val = (w1 * 0.34 + w2 * 0.34 + w3 * 0.32) * 0.5 + 0.5;
      }

      const scaled = Math.max(0, Math.min(0.999, val * densityScale));
      const idx = Math.floor(scaled * ASCII_CHARS.length);
      line += ASCII_CHARS[idx];
    }
    lines.push(line);
  }
  return lines;
}

export interface ComputeEstimate {
  monthlyPriceLabel: string;
  priceSubtext: string;
  framesPerMonthLabel: string;
  parallelEnvs: number;
  throughputLabel: string;
}

export function calculateComputeEstimate(
  mode: LicensingMode,
  gpuNodes: number
): ComputeEstimate {
  const clampedNodes = Math.max(1, Math.min(32, Math.round(gpuNodes)));
  const parallelEnvs = clampedNodes * 2048;
  const millionsFrames = clampedNodes * 18;

  if (mode === 'cloud') {
    const monthlyCost = 2400 + (clampedNodes - 1) * 950;
    return {
      monthlyPriceLabel: `$${monthlyCost.toLocaleString('en-US')}`,
      priceSubtext: '/ mo · billed monthly',
      framesPerMonthLabel: `${millionsFrames}M frames / mo`,
      parallelEnvs,
      throughputLabel: `${(clampedNodes * 118.4).toFixed(0)}k FPS aggregate`,
    };
  }

  const annualNodeCost = 2100 + (clampedNodes - 1) * 780;
  return {
    monthlyPriceLabel: `$${annualNodeCost.toLocaleString('en-US')}`,
    priceSubtext: '/ mo · annual site license',
    framesPerMonthLabel: 'Unlimited local frames',
    parallelEnvs,
    throughputLabel: `${(clampedNodes * 124.0).toFixed(0)}k FPS on-prem`,
  };
}

export function validateEmail(email: string): { valid: boolean; error: string | null } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Enter your work email address to continue.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email address (for example, name@company.com).' };
  }
  return { valid: true, error: null };
}

export function generateAccessReceiptCode(email: string, domain: SandboxDomain): string {
  const hash = hashSeedToNumber(`${email.toLowerCase().trim()}:${domain}`);
  const hex = (hash * 48271 % 65535).toString(16).toUpperCase().padStart(4, '0');
  const prefix = domain === 'Autonomy' ? 'AUT' : domain === 'Robotics' ? 'ROB' : 'DTW';
  return `ALB-${prefix}-${hex}`;
}
