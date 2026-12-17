export const AI_SOURCE_IDS = ["chatgpt", "perplexity", "gemini", "copilot", "claude"] as const;
export type AiSourceId = (typeof AI_SOURCE_IDS)[number];

export const AI_CONVERSION_EVENTS = [
  "prompt_copy",
  "webflow_prompt_copy",
  "wordpress_prompt_copy",
  "elementor_prompt_copy",
  "shopify_prompt_copy",
  "wordpress_theme_download",
  "elementor_json_download",
  "shopify_bundle_download",
  "mcp_config_copy",
  "html_download",
  "snippet_copy",
  "template_request_submit",
] as const;
export type AiConversionEvent = (typeof AI_CONVERSION_EVENTS)[number];

export const AI_REFERRER_DOMAINS: ReadonlyArray<readonly [string, AiSourceId]> = [
  ["chatgpt.com", "chatgpt"],
  ["chat.openai.com", "chatgpt"],
  ["perplexity.ai", "perplexity"],
  ["gemini.google.com", "gemini"],
  ["copilot.microsoft.com", "copilot"],
  ["claude.ai", "claude"],
];

const UTM_SOURCE_MAP: Readonly<Record<string, AiSourceId>> = {
  chatgpt: "chatgpt",
  "chatgpt.com": "chatgpt",
  openai: "chatgpt",
  perplexity: "perplexity",
  "perplexity.ai": "perplexity",
  gemini: "gemini",
  "gemini.google.com": "gemini",
  copilot: "copilot",
  "copilot.microsoft.com": "copilot",
  claude: "claude",
  "claude.ai": "claude",
};

const STORAGE_KEY = "olp:ai-source";
const ATTRIBUTION_TTL_MS = 7 * 86_400_000;
const SLUG_RE = /^[a-z0-9-]{1,64}$/;
const AI_SOURCE_SET = new Set<string>(AI_SOURCE_IDS);
const EVENT_SET = new Set<string>(AI_CONVERSION_EVENTS);

export interface SanitizedEventPayload {
  event: AiConversionEvent;
  ai_source?: AiSourceId;
  slug?: string;
  project_type?: "free" | "private";
}

export function isAiSourceId(value: unknown): value is AiSourceId {
  return typeof value === "string" && AI_SOURCE_SET.has(value);
}

export function isAiConversionEvent(value: unknown): value is AiConversionEvent {
  return typeof value === "string" && EVENT_SET.has(value);
}

export function classifyAiSource(referrer: string, search = ""): AiSourceId | null {
  if (referrer) {
    try {
      const host = new URL(referrer).hostname.toLowerCase();
      for (const [domain, source] of AI_REFERRER_DOMAINS) {
        if (host === domain || host.endsWith(`.${domain}`)) return source;
      }
    } catch {
      // Malformed referrer URLs fall through to utm_source detection.
    }
  }

  if (search) {
    try {
      const utm = new URLSearchParams(search).get("utm_source")?.trim().toLowerCase();
      if (utm && utm in UTM_SOURCE_MAP) return UTM_SOURCE_MAP[utm];
    } catch {
      // Ignore malformed query strings.
    }
  }

  return null;
}

interface StoredAttribution {
  source: AiSourceId;
  expiresAt: number;
}

function parseStoredAttribution(raw: string | null, now: number): StoredAttribution | "expired" | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const { source, expiresAt } = parsed as { source?: unknown; expiresAt?: unknown };
    if (!isAiSourceId(source) || typeof expiresAt !== "number" || !Number.isFinite(expiresAt)) {
      return null;
    }
    return expiresAt > now ? { source, expiresAt } : "expired";
  } catch {
    return null;
  }
}

function writeStorage(storage: Storage | undefined, payload: string): void {
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, payload);
  } catch {
    // Blocked or quota-full storage must never throw.
  }
}

export function getSessionAiSource(now: number = Date.now()): AiSourceId | null {
  if (typeof sessionStorage !== "undefined") {
    try {
      const parsed = parseStoredAttribution(sessionStorage.getItem(STORAGE_KEY), now);
      if (parsed && parsed !== "expired") return parsed.source;
      if (parsed === "expired") sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore blocked sessionStorage.
    }
  }

  if (typeof localStorage !== "undefined") {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = parseStoredAttribution(raw, now);
      if (parsed && parsed !== "expired") {
        if (raw && typeof sessionStorage !== "undefined") writeStorage(sessionStorage, raw);
        return parsed.source;
      }
      if (parsed === "expired") localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore blocked localStorage.
    }
  }

  return null;
}

export function persistSessionAiSource(
  referrer?: string,
  search?: string,
  now: number = Date.now(),
): AiSourceId | null {
  const ref = referrer ?? (typeof document !== "undefined" ? document.referrer : "");
  const qs = search ?? (typeof window !== "undefined" ? window.location.search : "");
  const detected = classifyAiSource(ref, qs);

  if (detected) {
    const encoded = JSON.stringify({ source: detected, expiresAt: now + ATTRIBUTION_TTL_MS });
    if (typeof sessionStorage !== "undefined") writeStorage(sessionStorage, encoded);
    if (typeof localStorage !== "undefined") writeStorage(localStorage, encoded);
    return detected;
  }

  return getSessionAiSource(now);
}

export function sanitizeEventPayload(
  event: AiConversionEvent,
  props?: Record<string, string | undefined>,
): SanitizedEventPayload {
  const payload: SanitizedEventPayload = { event };
  if (!props) return payload;

  if (isAiSourceId(props.ai_source)) {
    payload.ai_source = props.ai_source;
  }
  if (typeof props.slug === "string" && SLUG_RE.test(props.slug)) {
    payload.slug = props.slug;
  }
  if (props.project_type === "free" || props.project_type === "private") {
    payload.project_type = props.project_type;
  }

  return payload;
}

function defaultTransport(serialized: string): void {
  const url = "/api/analytics/event";
  if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    const blob = new Blob([serialized], { type: "application/json" });
    if (navigator.sendBeacon(url, blob)) return;
  }
  if (typeof fetch === "function") {
    void fetch(url, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: serialized,
    }).catch(() => {});
  }
}

export function trackAiEvent(
  event: AiConversionEvent,
  props?: Record<string, string | undefined>,
  transport: (payload: string) => void = defaultTransport,
): void {
  try {
    if (!isAiConversionEvent(event)) return;
    const hasExplicitSource =
      props !== undefined && Object.prototype.hasOwnProperty.call(props, "ai_source");
    const mergedProps: Record<string, string | undefined> = {
      ...props,
      ai_source: hasExplicitSource ? props.ai_source : (getSessionAiSource() ?? undefined),
    };
    const serialized = JSON.stringify(sanitizeEventPayload(event, mergedProps));
    transport(serialized);
  } catch {
    // Telemetry must never interrupt user actions.
  }
}

export async function copyTextAndTrack(
  loadText: () => Promise<string> | string,
  event: AiConversionEvent,
  props?: Record<string, string | undefined>,
  deps?: {
    writeText?: (text: string) => Promise<void>;
    track?: typeof trackAiEvent;
  },
): Promise<void> {
  const writeText =
    deps?.writeText ??
    (typeof navigator !== "undefined" && navigator.clipboard?.writeText
      ? (text: string) => navigator.clipboard.writeText(text)
      : undefined);
  if (!writeText) throw new Error("Clipboard unavailable");

  const text = await loadText();
  await writeText(text);
  if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
    window.dispatchEvent(new Event("olp:hire-trigger"));
  }
  (deps?.track ?? trackAiEvent)(event, props);
}
