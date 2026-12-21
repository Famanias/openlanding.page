import {
  classifyAiSource,
  getSessionAiSource,
  isAiSourceId,
  type AiSourceId,
} from "./ai-attribution";
import { readCookieFromHeader } from "../auth/session";

export const UTM_COOKIE_NAME = "olp_utm";
export const UTM_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
export const UTM_COOKIE_MAX_RAW_BYTES = 2048;
export const OAUTH_ATTR_MAX_JSON_BYTES = 1200;

export interface AttributionTouch {
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  metaCampaignId: string | null;
  fbclid: string | null;
  landingPath: string | null;
  aiSource: AiSourceId | null;
}

export interface AttributionSnapshot {
  first: AttributionTouch | null;
  last: AttributionTouch | null;
}

export interface CompactAttributionSnapshot {
  f?: Record<string, string>;
  l?: Record<string, string>;
  s?: 1;
}

const FIELD_MAX_LENGTHS = {
  utmSource: 120,
  utmMedium: 120,
  utmCampaign: 200,
  utmContent: 200,
  utmTerm: 200,
  metaCampaignId: 64,
  fbclid: 255,
  landingPath: 300,
} as const;

const COMPACT_KEY_MAP: Readonly<Record<keyof AttributionTouch, string>> = {
  utmSource: "us",
  utmMedium: "um",
  utmCampaign: "uc",
  utmContent: "uo",
  utmTerm: "ut",
  metaCampaignId: "mc",
  fbclid: "fb",
  landingPath: "lp",
  aiSource: "ai",
};

const COMPACT_ALLOWED_KEYS = new Set<string>(Object.values(COMPACT_KEY_MAP));

const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]+/g;

function cleanString(value: unknown, maxLen: number): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.replace(CONTROL_CHARS_RE, " ").trim();
  if (!cleaned) return null;
  return cleaned.length > maxLen ? cleaned.slice(0, maxLen) : cleaned;
}

function sanitizeLandingPath(pathname: unknown): string | null {
  const cleaned = cleanString(pathname, FIELD_MAX_LENGTHS.landingPath);
  if (!cleaned) return null;
  if (!cleaned.startsWith("/") || cleaned.startsWith("//")) return null;
  if (cleaned === "/api" || cleaned.startsWith("/api/")) return null;
  const qIndex = cleaned.indexOf("?");
  const hashIndex = cleaned.indexOf("#");
  let end = cleaned.length;
  if (qIndex !== -1 && qIndex < end) end = qIndex;
  if (hashIndex !== -1 && hashIndex < end) end = hashIndex;
  const pathOnly = cleaned.slice(0, end);
  if (!pathOnly || pathOnly.startsWith("//") || pathOnly.startsWith("/api/")) {
    return null;
  }
  return pathOnly.slice(0, FIELD_MAX_LENGTHS.landingPath);
}

function emptyTouch(): AttributionTouch {
  return {
    utmSource: null,
    utmMedium: null,
    utmCampaign: null,
    utmContent: null,
    utmTerm: null,
    metaCampaignId: null,
    fbclid: null,
    landingPath: null,
    aiSource: null,
  };
}

export function hasNonDirectAttribution(
  touch: AttributionTouch | null | undefined,
): boolean {
  if (!touch) return false;
  return Boolean(
    touch.utmSource ||
      touch.utmMedium ||
      touch.utmCampaign ||
      touch.utmContent ||
      touch.utmTerm ||
      touch.metaCampaignId ||
      touch.fbclid ||
      touch.aiSource,
  );
}

function hasAnyTouchField(touch: AttributionTouch | null | undefined): boolean {
  return Boolean(touch && (hasNonDirectAttribution(touch) || touch.landingPath));
}

function touchesEqual(
  a: AttributionTouch | null,
  b: AttributionTouch | null,
): boolean {
  if (!a && !b) return true;
  if (!a || !b) return false;
  return (
    a.utmSource === b.utmSource &&
    a.utmMedium === b.utmMedium &&
    a.utmCampaign === b.utmCampaign &&
    a.utmContent === b.utmContent &&
    a.utmTerm === b.utmTerm &&
    a.metaCampaignId === b.metaCampaignId &&
    a.fbclid === b.fbclid &&
    a.landingPath === b.landingPath &&
    a.aiSource === b.aiSource
  );
}

function compactTouch(touch: AttributionTouch | null): Record<string, string> | undefined {
  if (!touch || !hasAnyTouchField(touch)) return undefined;
  const out: Record<string, string> = {};
  (Object.keys(COMPACT_KEY_MAP) as Array<keyof AttributionTouch>).forEach((field) => {
    const val = touch[field];
    if (typeof val === "string" && val.length > 0) {
      out[COMPACT_KEY_MAP[field]] = val;
    }
  });
  return Object.keys(out).length > 0 ? out : undefined;
}

function expandTouch(raw: unknown): AttributionTouch | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const record = raw as Record<string, unknown>;
  const touch = emptyTouch();
  let hasAny = false;

  for (const key of Object.keys(record)) {
    if (!COMPACT_ALLOWED_KEYS.has(key)) continue;
    const val = record[key];
    switch (key) {
      case "us":
        touch.utmSource = cleanString(val, FIELD_MAX_LENGTHS.utmSource);
        hasAny ||= touch.utmSource !== null;
        break;
      case "um":
        touch.utmMedium = cleanString(val, FIELD_MAX_LENGTHS.utmMedium);
        hasAny ||= touch.utmMedium !== null;
        break;
      case "uc":
        touch.utmCampaign = cleanString(val, FIELD_MAX_LENGTHS.utmCampaign);
        hasAny ||= touch.utmCampaign !== null;
        break;
      case "uo":
        touch.utmContent = cleanString(val, FIELD_MAX_LENGTHS.utmContent);
        hasAny ||= touch.utmContent !== null;
        break;
      case "ut":
        touch.utmTerm = cleanString(val, FIELD_MAX_LENGTHS.utmTerm);
        hasAny ||= touch.utmTerm !== null;
        break;
      case "mc":
        touch.metaCampaignId = cleanString(val, FIELD_MAX_LENGTHS.metaCampaignId);
        hasAny ||= touch.metaCampaignId !== null;
        break;
      case "fb":
        touch.fbclid = cleanString(val, FIELD_MAX_LENGTHS.fbclid);
        hasAny ||= touch.fbclid !== null;
        break;
      case "lp":
        touch.landingPath = sanitizeLandingPath(val);
        hasAny ||= touch.landingPath !== null;
        break;
      case "ai":
        if (isAiSourceId(val)) {
          touch.aiSource = val;
          hasAny = true;
        }
        break;
    }
  }

  return hasAny ? touch : null;
}

export function extractTouchFromSearchAndPath(
  search: string,
  pathname?: string | null,
  referrer = "",
  fallbackAiSource: AiSourceId | null = null,
): AttributionTouch | null {
  const touch = emptyTouch();
  if (search) {
    try {
      const params = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
      touch.utmSource = cleanString(params.get("utm_source"), FIELD_MAX_LENGTHS.utmSource);
      touch.utmMedium = cleanString(params.get("utm_medium"), FIELD_MAX_LENGTHS.utmMedium);
      touch.utmCampaign = cleanString(params.get("utm_campaign"), FIELD_MAX_LENGTHS.utmCampaign);
      touch.utmContent = cleanString(params.get("utm_content"), FIELD_MAX_LENGTHS.utmContent);
      touch.utmTerm = cleanString(params.get("utm_term"), FIELD_MAX_LENGTHS.utmTerm);
      touch.metaCampaignId =
        cleanString(params.get("meta_campaign_id"), FIELD_MAX_LENGTHS.metaCampaignId) ??
        cleanString(params.get("utm_id"), FIELD_MAX_LENGTHS.metaCampaignId);
      touch.fbclid = cleanString(params.get("fbclid"), FIELD_MAX_LENGTHS.fbclid);
      const explicitAi = params.get("ai_source");
      if (isAiSourceId(explicitAi)) {
        touch.aiSource = explicitAi;
      }
    } catch {
      // Ignore malformed query strings.
    }
  }

  if (!touch.aiSource) {
    const classified = classifyAiSource(referrer, search);
    touch.aiSource = classified ?? (isAiSourceId(fallbackAiSource) ? fallbackAiSource : null);
  }

  touch.landingPath = sanitizeLandingPath(pathname);

  return hasAnyTouchField(touch) ? touch : null;
}

export function mergeAttributionSnapshots(
  existing: AttributionSnapshot | null,
  incoming: AttributionTouch | null,
): AttributionSnapshot | null {
  const prevFirst = existing?.first && hasAnyTouchField(existing.first) ? existing.first : null;
  const prevLast = existing?.last && hasAnyTouchField(existing.last) ? existing.last : null;

  if (!incoming || !hasAnyTouchField(incoming)) {
    return prevFirst || prevLast ? { first: prevFirst, last: prevLast } : null;
  }

  const incomingNonDirect = hasNonDirectAttribution(incoming);
  if (incomingNonDirect) {
    const nextFirst =
      prevFirst && hasNonDirectAttribution(prevFirst) ? prevFirst : incoming;
    return { first: nextFirst, last: incoming };
  }

  // Direct incoming touch (landingPath only).
  if (!prevFirst && !prevLast) {
    return { first: incoming, last: incoming };
  }

  return { first: prevFirst, last: prevLast };
}

function toCompactSnapshot(
  snapshot: AttributionSnapshot,
): CompactAttributionSnapshot | null {
  const first = snapshot.first && hasAnyTouchField(snapshot.first) ? snapshot.first : null;
  const last = snapshot.last && hasAnyTouchField(snapshot.last) ? snapshot.last : null;
  if (!first && !last) return null;

  if (first && last && touchesEqual(first, last)) {
    const f = compactTouch(first);
    return f ? { f, s: 1 } : null;
  }

  const out: CompactAttributionSnapshot = {};
  const f = compactTouch(first);
  const l = compactTouch(last);
  if (f) out.f = f;
  if (l) out.l = l;
  return out.f || out.l ? out : null;
}

export function serializeAttributionCookieValue(
  snapshot: AttributionSnapshot,
): string | null {
  const compact = toCompactSnapshot(snapshot);
  if (!compact) return null;
  const json = JSON.stringify(compact);
  return json.length <= UTM_COOKIE_MAX_RAW_BYTES ? json : null;
}

export function formatAttributionCookieValue(
  snapshot: AttributionSnapshot,
): string | null {
  const raw = serializeAttributionCookieValue(snapshot);
  return raw ? encodeURIComponent(raw) : null;
}

export function parseAttributionCookieValue(
  raw: string | undefined | null,
): AttributionSnapshot | null {
  if (!raw || typeof raw !== "string") return null;
  if (raw.length > UTM_COOKIE_MAX_RAW_BYTES) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return expandCompactAttribution(parsed);
  } catch {
    return null;
  }
}

export function expandCompactAttribution(
  compact: unknown,
): AttributionSnapshot | null {
  if (!compact || typeof compact !== "object" || Array.isArray(compact)) {
    return null;
  }
  const obj = compact as Record<string, unknown>;
  const first = expandTouch(obj.f);
  const last = obj.s === 1 ? first : expandTouch(obj.l);
  if (!first && !last) return null;
  return { first, last };
}

export function readAttributionFromCookieHeader(
  cookieHeader: string | null,
): AttributionSnapshot | null {
  const raw = readCookieFromHeader(cookieHeader, UTM_COOKIE_NAME);
  return parseAttributionCookieValue(raw);
}

function capCompactForOAuthState(
  snapshot: AttributionSnapshot,
): CompactAttributionSnapshot | null {
  const check = (snap: AttributionSnapshot): CompactAttributionSnapshot | null => {
    const compact = toCompactSnapshot(snap);
    if (!compact) return null;
    return JSON.stringify(compact).length <= OAUTH_ATTR_MAX_JSON_BYTES ? compact : null;
  };

  const direct = check(snapshot);
  if (direct) return direct;

  const stripFields = (
    touch: AttributionTouch | null,
    fields: ReadonlyArray<keyof AttributionTouch>,
  ): AttributionTouch | null => {
    if (!touch) return null;
    const copy: AttributionTouch = { ...touch };
    for (const field of fields) {
      copy[field] = null;
    }
    return hasAnyTouchField(copy) ? copy : null;
  };

  // Progressive budget reduction so OAuth state never exceeds browser cookie limits.
  const withoutTerm = check({
    first: stripFields(snapshot.first, ["utmTerm"]),
    last: stripFields(snapshot.last, ["utmTerm"]),
  });
  if (withoutTerm) return withoutTerm;

  const withoutTermContent = check({
    first: stripFields(snapshot.first, ["utmTerm", "utmContent"]),
    last: stripFields(snapshot.last, ["utmTerm", "utmContent"]),
  });
  if (withoutTermContent) return withoutTermContent;

  const withoutPath = check({
    first: stripFields(snapshot.first, ["utmTerm", "utmContent", "landingPath"]),
    last: stripFields(snapshot.last, ["utmTerm", "utmContent", "landingPath"]),
  });
  if (withoutPath) return withoutPath;

  const collapsedFirst = check({
    first: stripFields(snapshot.first ?? snapshot.last, [
      "utmTerm",
      "utmContent",
      "landingPath",
    ]),
    last: stripFields(snapshot.first ?? snapshot.last, [
      "utmTerm",
      "utmContent",
      "landingPath",
    ]),
  });
  if (collapsedFirst) return collapsedFirst;

  return null;
}

export function extractAttributionForOAuthStart(
  request: Request,
  nextPath: string,
): CompactAttributionSnapshot | null {
  let merged = readAttributionFromCookieHeader(request.headers.get("cookie"));

  try {
    const reqUrl = new URL(request.url);
    const reqTouch = extractTouchFromSearchAndPath(reqUrl.search, null);
    if (reqTouch && hasNonDirectAttribution(reqTouch)) {
      merged = mergeAttributionSnapshots(merged, reqTouch);
    }
  } catch {
    // Ignore malformed request URL.
  }

  if (nextPath && nextPath.includes("?")) {
    try {
      const nextUrl = new URL(nextPath, "https://openlanding.page");
      const nextTouch = extractTouchFromSearchAndPath(
        nextUrl.search,
        nextUrl.pathname,
      );
      if (nextTouch) {
        merged = mergeAttributionSnapshots(merged, nextTouch);
      }
    } catch {
      // Ignore malformed nextPath.
    }
  }

  if (!merged) return null;
  return capCompactForOAuthState(merged);
}

export function mergeOAuthCallbackAttribution(
  stateAttr: unknown,
  cookieHeader: string | null,
): AttributionSnapshot | null {
  const fromState = expandCompactAttribution(stateAttr);
  const fromCookie = readAttributionFromCookieHeader(cookieHeader);
  if (fromState && fromCookie) {
    let merged: AttributionSnapshot = fromState;
    if (fromCookie.first && !hasNonDirectAttribution(merged.first)) {
      merged = mergeAttributionSnapshots(merged, fromCookie.first) ?? merged;
    }
    if (fromCookie.last && !hasNonDirectAttribution(merged.last)) {
      merged = mergeAttributionSnapshots(merged, fromCookie.last) ?? merged;
    }
    return merged;
  }
  return fromState ?? fromCookie ?? null;
}

function readSameOriginRefererPath(request: Request): string | null {
  const referer = request.headers.get("referer");
  if (!referer) return null;
  try {
    const refUrl = new URL(referer);
    const reqUrl = new URL(request.url);
    if (refUrl.origin !== reqUrl.origin) return null;
    return sanitizeLandingPath(refUrl.pathname);
  } catch {
    return null;
  }
}

export function extractDownloadRequestAttribution(
  request: Request,
): AttributionSnapshot | null {
  let merged = readAttributionFromCookieHeader(request.headers.get("cookie"));

  try {
    const reqUrl = new URL(request.url);
    const rawAi = reqUrl.searchParams.get("ai_source");
    if (isAiSourceId(rawAi)) {
      const base = merged?.last ?? merged?.first ?? emptyTouch();
      const overlaid: AttributionTouch = {
        ...base,
        aiSource: rawAi,
      };
      merged = mergeAttributionSnapshots(merged, overlaid);
    }
  } catch {
    // Ignore malformed URL.
  }

  const refPath = readSameOriginRefererPath(request);
  if (refPath) {
    if (!merged) {
      merged = {
        first: { ...emptyTouch(), landingPath: refPath },
        last: { ...emptyTouch(), landingPath: refPath },
      };
    } else if (merged.last && !merged.last.landingPath) {
      merged = {
        first: merged.first
          ? { ...merged.first, landingPath: merged.first.landingPath ?? refPath }
          : null,
        last: { ...merged.last, landingPath: refPath },
      };
    }
  }

  return merged;
}

export function captureBrowserAttribution(): AttributionSnapshot | null {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }

  const existing = readAttributionFromCookieHeader(document.cookie);
  const incoming = extractTouchFromSearchAndPath(
    window.location.search,
    window.location.pathname,
    document.referrer,
    getSessionAiSource(),
  );

  const next = mergeAttributionSnapshots(existing, incoming);
  if (!next) return null;

  const formatted = formatAttributionCookieValue(next);
  if (!formatted) return next;

  const currentRaw = readCookieFromHeader(document.cookie, UTM_COOKIE_NAME);
  const nextRaw = serializeAttributionCookieValue(next);
  if (currentRaw === nextRaw) {
    return next;
  }

  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${UTM_COOKIE_NAME}=${formatted}; Path=/; Max-Age=${UTM_COOKIE_MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
  return next;
}
