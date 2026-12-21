import { after } from "next/server";
import type { AttributionTouch } from "../analytics/utm-attribution";
import { logPersistenceWarning, sanitizePersistenceError, type SqlClient } from "./neon";

const ROAS_FETCH_TIMEOUT_MS = 2000;

export interface RoasLeadEvent {
  eventId: string;
  emailNormalized: string | null;
  createdAt: string;
  templateSlug: string;
  touch: AttributionTouch | null;
  roasSyncedAt: string | null;
}

export interface RoasForwardResult {
  status:
    | "skipped_unconfigured"
    | "skipped_no_email"
    | "skipped_already_synced"
    | "synced"
    | "failed";
  httpStatus?: number;
  error?: string;
}

export function resolveRoasIngestEndpoint(rawUrl: string | undefined): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    if (!parsed.pathname || parsed.pathname === "/") {
      return `${parsed.origin}/api/ingest/lead-utm`;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export async function runBestEffortBackground(
  task: () => Promise<void>,
  scheduler?: (fn: () => Promise<void>) => void,
): Promise<void> {
  const safeTask = async () => {
    try {
      await task();
    } catch (err) {
      logPersistenceWarning("background", err);
    }
  };

  if (scheduler) {
    scheduler(safeTask);
    return;
  }

  try {
    after(() => safeTask());
    return;
  } catch {
    // Outside Next.js request scope (e.g. Vitest unit tests) — run inline deterministically.
  }

  await safeTask();
}

export async function forwardDownloadToRoas(
  sql: SqlClient,
  event: RoasLeadEvent,
  opts?: {
    fetchImpl?: typeof fetch;
    ingestUrl?: string;
    ingestKey?: string;
  },
): Promise<RoasForwardResult> {
  const endpoint = resolveRoasIngestEndpoint(
    opts?.ingestUrl ?? process.env.ROAS_INGEST_URL,
  );
  const ingestKey = (opts?.ingestKey ?? process.env.ROAS_INGEST_KEY)?.trim();

  if (!endpoint || !ingestKey) {
    return { status: "skipped_unconfigured" };
  }

  if (!event.emailNormalized) {
    return { status: "skipped_no_email" };
  }

  if (event.roasSyncedAt) {
    return { status: "skipped_already_synced" };
  }

  const fetchImpl = opts?.fetchImpl ?? fetch;
  const touch = event.touch;
  const payload = {
    email: event.emailNormalized,
    capturedAt: event.createdAt,
    utmSource: touch?.utmSource ?? null,
    utmMedium: touch?.utmMedium ?? null,
    utmCampaign: touch?.utmCampaign ?? null,
    utmContent: touch?.utmContent ?? null,
    utmTerm: touch?.utmTerm ?? null,
    metaCampaignId: touch?.metaCampaignId ?? null,
    fbclid: touch?.fbclid ?? null,
    landingPath: touch?.landingPath ?? null,
    templateSlug: event.templateSlug,
  };

  try {
    const res = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-ingest-key": ingestKey,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(ROAS_FETCH_TIMEOUT_MS),
    });

    if (res.ok) {
      await sql`
        UPDATE download_events
        SET roas_synced_at = NOW(),
            roas_sync_attempts = roas_sync_attempts + 1,
            roas_sync_error = NULL
        WHERE id = ${event.eventId}
          AND roas_synced_at IS NULL
      `;
      return { status: "synced", httpStatus: res.status };
    }

    const errText = sanitizePersistenceError(`HTTP ${res.status}`, [ingestKey]);
    await sql`
      UPDATE download_events
      SET roas_sync_attempts = roas_sync_attempts + 1,
          roas_sync_error = ${errText}
      WHERE id = ${event.eventId}
        AND roas_synced_at IS NULL
    `;
    return { status: "failed", httpStatus: res.status, error: errText };
  } catch (err) {
    const errText = sanitizePersistenceError(err, [ingestKey]);
    try {
      await sql`
        UPDATE download_events
        SET roas_sync_attempts = roas_sync_attempts + 1,
            roas_sync_error = ${errText}
        WHERE id = ${event.eventId}
          AND roas_synced_at IS NULL
      `;
    } catch (updateErr) {
      logPersistenceWarning("roas-error-bookkeeping", updateErr);
    }
    return { status: "failed", error: errText };
  }
}
