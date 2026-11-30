import type { ChannelId } from "../brand/ChannelIcons";
import { clamp, lerp } from "../motion/math";

export type ChannelSignal = {
  time: string;
  source: string;
  text: string;
};

export type ChannelBrief = {
  headline: string;
  summary: string;
  action: string;
  confidence: string;
  latencyMs: number;
  citations: readonly string[];
};

export type ChannelFieldProfile = {
  dotPitch: number;
  cloudDensity: number;
  cobaltMix: number;
  driftSpeed: number;
  elevation: number;
  seedOffset: number;
};

export type OperationalChannel = {
  id: ChannelId;
  indexLabel: string;
  label: string;
  shortRole: string;
  savedMinutes: number;
  field: ChannelFieldProfile;
  signals: readonly [ChannelSignal, ChannelSignal, ChannelSignal];
  brief: ChannelBrief;
};

export const CHANNELS: readonly OperationalChannel[] = [
  {
    id: "cloud",
    indexLabel: "01",
    label: "Cloud",
    shortRole: "Deployments & edges",
    savedMinutes: 42,
    field: {
      dotPitch: 6.0,
      cloudDensity: 0.62,
      cobaltMix: 0.56,
      driftSpeed: 0.24,
      elevation: 0.48,
      seedOffset: 0.0,
    },
    signals: [
      { time: "01:14 UTC", source: "eu-west-2 edge", text: "p99 worker cold start climbed 180 ms -> 640 ms" },
      { time: "01:19 UTC", source: "deploy-bot", text: "canary 4819 rolled to 20% traffic with warm pool off" },
      { time: "01:28 UTC", source: "autoscaler", text: "14 pod restarts across checkout-api-b" },
    ],
    brief: {
      headline: "Canary 4819 disabled regional warm pools in eu-west-2",
      summary:
        "Correlated edge latency spikes with terraform flag change in release 2026.11.29. Prepared a two-line revert PR awaiting your approval.",
      action: "Review PR-1904 (restore warm-pool = 6)",
      confidence: "99.4% grounded",
      latencyMs: 14,
      citations: ["infra/eu-west.tf:48", "deploy 4819", "trace 88a2f"],
    },
  },
  {
    id: "code",
    indexLabel: "02",
    label: "Code",
    shortRole: "Diffs & regressions",
    savedMinutes: 36,
    field: {
      dotPitch: 5.2,
      cloudDensity: 0.54,
      cobaltMix: 0.72,
      driftSpeed: 0.31,
      elevation: 0.42,
      seedOffset: 1.7,
    },
    signals: [
      { time: "23:42 UTC", source: "github/core", text: "commit 9c41e2 refactored retry backoff jitter" },
      { time: "00:08 UTC", source: "ci-nightly", text: "flaky timeout in billing-webhook.spec.ts (3/5 runs)" },
      { time: "00:21 UTC", source: "sentry-digest", text: "duplicate idempotency lock warning on worker-4" },
    ],
    brief: {
      headline: "Zero-floor jitter in commit 9c41e2 causes webhook burst collisions",
      summary:
        "Isolated exact branch where backoff interval collapses to 0 ms on second retry. Drafted deterministic test case and patch.",
      action: "Inspect diff patch on retry-policy.ts:91",
      confidence: "99.8% grounded",
      latencyMs: 11,
      citations: ["src/queue/retry-policy.ts:91", "commit 9c41e2", "ci-run 9021"],
    },
  },
  {
    id: "schema",
    indexLabel: "03",
    label: "Schemas",
    shortRole: "Tables & migrations",
    savedMinutes: 51,
    field: {
      dotPitch: 7.4,
      cloudDensity: 0.69,
      cobaltMix: 0.42,
      driftSpeed: 0.19,
      elevation: 0.55,
      seedOffset: 3.1,
    },
    signals: [
      { time: "02:05 UTC", source: "pg-replica-02", text: "sequential scan duration +310% on invoice_events" },
      { time: "02:09 UTC", source: "dbt-nightly", text: "warehouse model mrr_daily lagged 24 minutes" },
      { time: "02:14 UTC", source: "migration-log", text: "pending migration 0142 drops composite index" },
    ],
    brief: {
      headline: "Migration 0142 drops the composite index backing nightly MRR rollups",
      summary:
        "Flagged index dependency before production window opens. Proposed CONCURRENTLY replacement index preserving 8 ms lookup time.",
      action: "Hold migration 0142 · apply index patch",
      confidence: "99.6% grounded",
      latencyMs: 16,
      citations: ["migrations/0142_events.sql:12", "models/mrr_daily.sql", "pg-stat 44"],
    },
  },
  {
    id: "mail",
    indexLabel: "04",
    label: "Mail",
    shortRole: "Customer & vendor alerts",
    savedMinutes: 29,
    field: {
      dotPitch: 6.6,
      cloudDensity: 0.58,
      cobaltMix: 0.34,
      driftSpeed: 0.22,
      elevation: 0.51,
      seedOffset: 4.9,
    },
    signals: [
      { time: "22:50 UTC", source: "enterprise-inbox", text: "3 accounts reported delayed PDF ledger exports" },
      { time: "23:12 UTC", source: "vendor-notice", text: "upstream font-subsetting API deprecated TLS 1.2" },
      { time: "00:40 UTC", source: "support-triage", text: "ticket 7741 attached 502 gateway header dump" },
    ],
    brief: {
      headline: "Three customer export tickets trace to upstream TLS 1.2 sunset",
      summary:
        "Matched customer 502 timestamps with vendor deprecation notice. Prepared customer status draft and worker TLS config bump.",
      action: "Approve reply draft & TLS 1.3 bump",
      confidence: "98.9% grounded",
      latencyMs: 13,
      citations: ["ticket 7741", "vendor notice 2026-11", "worker/pdf.ts:27"],
    },
  },
  {
    id: "chat",
    indexLabel: "05",
    label: "Chat",
    shortRole: "Incident & release threads",
    savedMinutes: 38,
    field: {
      dotPitch: 5.6,
      cloudDensity: 0.65,
      cobaltMix: 0.64,
      driftSpeed: 0.28,
      elevation: 0.46,
      seedOffset: 6.4,
    },
    signals: [
      { time: "03:02 UTC", source: "ops-apac", text: "11 messages debating whether flag checkout_v3 is safe" },
      { time: "03:18 UTC", source: "release-room", text: "on-call muted noisy disk-quota webhook alert" },
      { time: "03:31 UTC", source: "design-qa", text: "safari mobile sticky header offset note buried in thread" },
    ],
    brief: {
      headline: "Distilled 34 overnight thread messages into 2 unresolved blockers",
      summary:
        "Separated resolved chatter from the open checkout_v3 ramp sign-off and linked exact owner + staging build link for standup.",
      action: "Post 04:00 digest to eng-morning",
      confidence: "99.1% grounded",
      latencyMs: 12,
      citations: ["ops-apac 03:02", "release-room 03:18", "build 8812"],
    },
  },
  {
    id: "graph",
    indexLabel: "06",
    label: "Graph",
    shortRole: "Service dependencies",
    savedMinutes: 47,
    field: {
      dotPitch: 8.0,
      cloudDensity: 0.72,
      cobaltMix: 0.48,
      driftSpeed: 0.17,
      elevation: 0.58,
      seedOffset: 8.2,
    },
    signals: [
      { time: "03:40 UTC", source: "mesh-telemetry", text: "auth-token service fan-out rose 2.4x to profile-store" },
      { time: "03:44 UTC", source: "cache-layer", text: "redis hit ratio dipped 97.2% -> 81.4% in us-east" },
      { time: "03:51 UTC", source: "trace-graph", text: "new circular read edge detected between billing & orgs" },
    ],
    brief: {
      headline: "Circular read edge between billing and orgs halved cache locality",
      summary:
        "Mapped full 4-hop service fan-out back to Tuesday's tenant-permissions middleware. Ready to decouple behind cached token claims.",
      action: "Open dependency diff & mitigation plan",
      confidence: "99.7% grounded",
      latencyMs: 15,
      citations: ["mesh/edge-402", "auth/claims.ts:63", "redis-us-east"],
    },
  },
];

export type WatchStop = {
  id: "dusk" | "midnight" | "brief" | "sunrise";
  clock: string;
  progress: number;
  title: string;
  detail: string;
  metric: string;
  channelId: ChannelId;
};

export const WATCH_STOPS: readonly WatchStop[] = [
  {
    id: "dusk",
    clock: "22:00 UTC",
    progress: 0,
    title: "Evening handoff indexed",
    detail: "Reads open pull requests, release flags, and unfinished incident threads as European and US teams sign off.",
    metric: "1,420 signals indexed",
    channelId: "chat",
  },
  {
    id: "midnight",
    clock: "01:30 UTC",
    progress: 0.39,
    title: "Cross-channel anomaly traced",
    detail: "Canary 4819 latency spike in eu-west-2 linked across Terraform diffs, autoscaler logs, and checkout traces.",
    metric: "3 channels correlated",
    channelId: "cloud",
  },
  {
    id: "brief",
    clock: "04:00 UTC",
    progress: 2 / 3,
    title: "Citation-locked brief condensed",
    detail: "Noise collapses into a 90-second morning dossier with exact file lines, rollback diffs, and zero unverified claims.",
    metric: "99.6% line-cited",
    channelId: "code",
  },
  {
    id: "sunrise",
    clock: "07:00 UTC",
    progress: 1,
    title: "Human approval queue ready",
    detail: "Your engineering lead wakes to two clean PR drafts and one migration hold — nothing merged without explicit sign-off.",
    metric: "38 min saved / eng",
    channelId: "schema",
  },
];

export type SondeState = {
  activeChannelId: ChannelId;
  direction: 1 | -1;
  selectedChannels: readonly ChannelId[];
  watchProgress: number;
  fieldPaused: boolean;
  touchFieldActive: boolean;
};

export const INITIAL_SONDE_STATE: SondeState = {
  activeChannelId: "cloud",
  direction: 1,
  selectedChannels: ["cloud", "code", "schema"],
  watchProgress: 2 / 3,
  fieldPaused: false,
  touchFieldActive: false,
};

export type SondeAction =
  | { type: "selectChannel"; id: ChannelId }
  | { type: "stepChannel"; delta: 1 | -1 }
  | { type: "toggleSelectedChannel"; id: ChannelId }
  | { type: "setWatchProgress"; progress: number }
  | { type: "toggleFieldPaused" }
  | { type: "activateTouchField" }
  | { type: "reset" };

export function getChannelById(id: ChannelId): OperationalChannel {
  return CHANNELS.find((ch) => ch.id === id) ?? CHANNELS[0];
}

export function sondeReducer(state: SondeState, action: SondeAction): SondeState {
  switch (action.type) {
    case "selectChannel": {
      const prevIdx = CHANNELS.findIndex((c) => c.id === state.activeChannelId);
      const nextIdx = CHANNELS.findIndex((c) => c.id === action.id);
      if (nextIdx === -1) return state;
      const direction: 1 | -1 = nextIdx >= prevIdx ? 1 : -1;
      const selectedChannels = state.selectedChannels.includes(action.id)
        ? state.selectedChannels
        : [...state.selectedChannels, action.id];
      return {
        ...state,
        activeChannelId: action.id,
        direction,
        selectedChannels,
      };
    }
    case "stepChannel": {
      const currentIdx = CHANNELS.findIndex((c) => c.id === state.activeChannelId);
      const nextIdx = (currentIdx + action.delta + CHANNELS.length) % CHANNELS.length;
      const nextId = CHANNELS[nextIdx].id;
      const selectedChannels = state.selectedChannels.includes(nextId)
        ? state.selectedChannels
        : [...state.selectedChannels, nextId];
      return {
        ...state,
        activeChannelId: nextId,
        direction: action.delta,
        selectedChannels,
      };
    }
    case "toggleSelectedChannel": {
      const exists = state.selectedChannels.includes(action.id);
      if (exists && state.selectedChannels.length <= 1) return state;
      const selectedChannels = exists
        ? state.selectedChannels.filter((c) => c !== action.id)
        : [...state.selectedChannels, action.id];
      return { ...state, selectedChannels };
    }
    case "setWatchProgress": {
      return { ...state, watchProgress: clamp(action.progress, 0, 1) };
    }
    case "toggleFieldPaused": {
      return { ...state, fieldPaused: !state.fieldPaused };
    }
    case "activateTouchField": {
      return { ...state, touchFieldActive: true, fieldPaused: false };
    }
    case "reset": {
      return INITIAL_SONDE_STATE;
    }
  }
}

export type FieldUniforms = {
  pitch: number;
  density: number;
  cobaltMix: number;
  dawnLift: number;
  driftSpeed: number;
  elevation: number;
  seedOffset: number;
};

export function computeFieldUniforms(
  channel: OperationalChannel,
  scrollProgress: number,
  watchProgress: number,
): FieldUniforms {
  const sp = clamp(scrollProgress, 0, 1);
  const wp = clamp(watchProgress, 0, 1);

  const pitch = Number(clamp(channel.field.dotPitch + (sp - 0.5) * 1.8, 4.4, 9.2).toFixed(2));
  const density = Number(clamp(channel.field.cloudDensity + sp * 0.14, 0.35, 0.92).toFixed(3));
  const cobaltMix = Number(clamp(channel.field.cobaltMix - wp * 0.18, 0.18, 0.9).toFixed(3));
  const dawnLift = Number(lerp(0.08, 0.52, wp).toFixed(3));
  const elevation = Number(clamp(channel.field.elevation + (sp - 0.5) * 0.12, 0.25, 0.78).toFixed(3));

  return {
    pitch,
    density,
    cobaltMix,
    dawnLift,
    driftSpeed: channel.field.driftSpeed,
    elevation,
    seedOffset: channel.field.seedOffset,
  };
}

/**
 * Formats 0..1 overnight progress as 22:00 UTC .. 07:00 UTC (9-hour span).
 */
export function formatWatchClock(progress: number): string {
  const p = clamp(progress, 0, 1);
  const totalMinutes = Math.round(p * 9 * 60);
  const hour24 = (22 + Math.floor(totalMinutes / 60)) % 24;
  const mins = totalMinutes % 60;
  return `${String(hour24).padStart(2, "0")}:${String(mins).padStart(2, "0")} UTC`;
}

export function getActiveWatchStop(progress: number): WatchStop {
  const p = clamp(progress, 0, 1);
  let closest = WATCH_STOPS[0];
  let bestDist = Infinity;
  for (const stop of WATCH_STOPS) {
    const dist = Math.abs(stop.progress - p);
    if (dist < bestDist) {
      bestDist = dist;
      closest = stop;
    }
  }
  return closest;
}

export type HalftoneDotTone = "atmosphere" | "silver" | "cloud" | "surface";

export type StaticHalftoneDot = {
  cx: number;
  cy: number;
  r: number;
  tone: HalftoneDotTone;
};

function pseudoNoise2D(x: number, y: number): number {
  const s1 = Math.sin(x * 1.37 + y * 0.89) * Math.cos(y * 1.13 - x * 0.52);
  const s2 = Math.sin(x * 2.83 - y * 1.91 + 1.4) * 0.5;
  const s3 = Math.cos(x * 5.17 + y * 4.31 + 2.7) * 0.25;
  return (s1 + s2 + s3) * 0.42 + 0.5;
}

export type HalftoneVariant = "hero" | "aperture" | "watch" | "demo";

/**
 * Deterministic halftone dot field used for the instant SSR SVG poster,
 * reduced-motion view, no-JS rendering, and touch-screen initial paint.
 */
export function buildStaticHalftoneDots(
  cols: number,
  rows: number,
  uniforms: FieldUniforms,
  variant: HalftoneVariant,
): StaticHalftoneDot[] {
  const dots: StaticHalftoneDot[] = [];
  const bayer4 = [
    0, 8, 2, 10,
    12, 4, 14, 6,
    3, 11, 1, 9,
    15, 7, 13, 5,
  ];

  for (let row = 0; row < rows; row++) {
    const ny = (row + 0.5) / rows;
    for (let col = 0; col < cols; col++) {
      const nx = (col + 0.5) / cols;
      const sx = nx * 4.6 + uniforms.seedOffset * 0.45;
      const sy = ny * 2.7 + uniforms.seedOffset * 0.21;
      const fbm =
        pseudoNoise2D(sx, sy) * 0.62 +
        pseudoNoise2D(sx * 2.1 + 3.4, sy * 2.1 - 1.2) * 0.38;

      let envelope = 0;
      if (variant === "hero") {
        // Keep top sky open for crisp white headline; twin cumulus crests rise below
        const leftPeak = Math.exp(-Math.pow((nx - 0.16) * 2.9, 2)) * 0.42;
        const rightPeak = Math.exp(-Math.pow((nx - 0.84) * 2.5, 2)) * 0.52;
        const centerRidge = Math.exp(-Math.pow((nx - 0.44) * 3.1, 2)) * 0.22;
        const verticalMask = clamp((ny - (0.34 - leftPeak * 0.35 - rightPeak * 0.45)) / 0.58, 0, 1);
        envelope = verticalMask * (0.68 + leftPeak + rightPeak + centerRidge);
      } else if (variant === "aperture") {
        // Edge-to-edge bright cloud pockets breaking across deep obsidian valleys
        const wave = 0.5 + 0.5 * Math.cos((nx * 2.6 + uniforms.seedOffset * 0.35) * Math.PI);
        const crest = Math.exp(-Math.pow((ny - 0.52) * 1.9, 2));
        envelope = (0.36 + wave * 0.62) * (0.65 + crest * 0.45);
      } else if (variant === "watch") {
        // Left-to-right midnight-to-dawn progression
        const horizon = clamp((ny - 0.16) / 0.78, 0, 1);
        const dawnSlope = lerp(0.42, 1.05, nx * 0.55 + uniforms.dawnLift * 0.9);
        envelope = horizon * dawnSlope;
      } else {
        // Closing demo window low atmospheric cloud floor
        const lower = clamp((ny - 0.38) / 0.62, 0, 1);
        envelope = lower * (0.7 + 0.3 * Math.sin(nx * 5.2 + 0.8));
      }

      const bayer = (bayer4[(row % 4) * 4 + (col % 4)] / 16 - 0.5) * 0.14;
      const lum = clamp(fbm * envelope * (0.72 + uniforms.density * 0.62) + bayer, 0, 1);
      if (lum < 0.16) continue;

      const radius = Number(clamp((lum - 0.12) * 0.54, 0.08, 0.47).toFixed(3));
      let tone: HalftoneDotTone = "atmosphere";
      const ivoryThreshold = 0.72 - uniforms.dawnLift * 0.18;
      if (lum > 0.87) {
        tone = "surface";
      } else if (lum > ivoryThreshold) {
        tone = "cloud";
      } else if (lum > 0.48 - (1 - uniforms.cobaltMix) * 0.1) {
        tone = "silver";
      }

      dots.push({
        cx: Number((col + 0.5).toFixed(2)),
        cy: Number((row + 0.5).toFixed(2)),
        r: radius,
        tone,
      });
    }
  }

  return dots;
}

export function buildHalftoneTonePaths(
  dots: readonly StaticHalftoneDot[],
): Record<HalftoneDotTone, string> {
  const buckets: Record<HalftoneDotTone, string[]> = {
    atmosphere: [],
    silver: [],
    cloud: [],
    surface: [],
  };

  for (const d of dots) {
    const r = Number(d.r.toFixed(1));
    if (r <= 0) continue;
    const d2 = Number((r * 2).toFixed(1));
    const sx = Number((d.cx - r).toFixed(1));
    const sy = Number(d.cy.toFixed(1));
    buckets[d.tone].push(`M${sx} ${sy}a${r} ${r} 0 1 0 ${d2} 0a${r} ${r} 0 1 0 ${-d2} 0`);
  }

  return {
    atmosphere: buckets.atmosphere.join(""),
    silver: buckets.silver.join(""),
    cloud: buckets.cloud.join(""),
    surface: buckets.surface.join(""),
  };
}
