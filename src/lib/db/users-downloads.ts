import {
  hasNonDirectAttribution,
  mergeOAuthCallbackAttribution,
  type AttributionSnapshot,
  type AttributionTouch,
} from "../analytics/utm-attribution";
import type { AiSourceId } from "../analytics/ai-attribution";
import { isAiSourceId } from "../analytics/ai-attribution";
import type { AuthUser, DownloadActionKind } from "../auth/types";
import {
  AUTH_DB_TIMEOUT_MS,
  DOWNLOAD_DB_TIMEOUT_MS,
  getSql,
  logPersistenceWarning,
  withTimeout,
  type SqlClient,
  type SqlRow,
} from "./neon";
import { forwardDownloadToRoas, runBestEffortBackground } from "./roas-forward";

export interface UpsertOAuthUserResult {
  userId: string;
  emailNormalized: string | null;
  created: boolean;
  mergedProvider: boolean;
}

export interface RecordDownloadEventInput {
  user: AuthUser;
  templateSlug: string;
  kind: DownloadActionKind;
  attribution?: AttributionSnapshot | null;
}

export interface RecordDownloadEventResult {
  eventId: string;
  userId: string;
  emailNormalized: string | null;
  createdAt: string;
  effectiveRoasTouch: AttributionTouch | null;
}

export function normalizeEmail(email: string | null | undefined): string | null {
  if (typeof email !== "string") return null;
  const trimmed = email.trim().toLowerCase();
  if (!trimmed || trimmed.length > 320 || !trimmed.includes("@")) {
    return null;
  }
  return trimmed;
}

export function extractProviderUserId(
  user: Pick<AuthUser, "id" | "provider">,
): string {
  const prefix = `${user.provider}:`;
  return user.id.startsWith(prefix) ? user.id.slice(prefix.length) : user.id;
}

function isUniqueViolation(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = (err as { code?: unknown }).code;
  return code === "23505";
}

function readStringOrNull(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function readAiSourceOrNull(value: unknown): AiSourceId | null {
  return isAiSourceId(value) ? value : null;
}

function readTouchFromRow(row: SqlRow, prefix: "first_" | "last_"): AttributionTouch | null {
  const touch: AttributionTouch = {
    utmSource: readStringOrNull(row[`${prefix}utm_source`]),
    utmMedium: readStringOrNull(row[`${prefix}utm_medium`]),
    utmCampaign: readStringOrNull(row[`${prefix}utm_campaign`]),
    utmContent: readStringOrNull(row[`${prefix}utm_content`]),
    utmTerm: readStringOrNull(row[`${prefix}utm_term`]),
    metaCampaignId: readStringOrNull(row[`${prefix}meta_campaign_id`]),
    fbclid: readStringOrNull(row[`${prefix}fbclid`]),
    landingPath: readStringOrNull(row[`${prefix}landing_path`]),
    aiSource: readAiSourceOrNull(row[`${prefix}ai_source`]),
  };
  return hasNonDirectAttribution(touch) || touch.landingPath ? touch : null;
}

function pickEffectiveRoasTouch(
  eventTouch: AttributionTouch | null,
  lastTouch: AttributionTouch | null,
  firstTouch: AttributionTouch | null,
): AttributionTouch | null {
  if (hasNonDirectAttribution(eventTouch)) return eventTouch;
  if (hasNonDirectAttribution(lastTouch)) return lastTouch;
  if (hasNonDirectAttribution(firstTouch)) return firstTouch;
  return eventTouch;
}

function resolveTouches(attribution?: AttributionSnapshot | null) {
  const first = attribution?.first ?? null;
  const last = attribution?.last ?? null;
  return {
    first,
    last,
    hasFirst: hasNonDirectAttribution(first),
    hasLast: hasNonDirectAttribution(last),
  };
}

async function updateExistingUserRow(
  sql: SqlClient,
  userId: string,
  name: string,
  avatarUrl: string | null,
  emailNormalized: string | null,
  includeEmailBackfill: boolean,
  attribution?: AttributionSnapshot | null,
): Promise<SqlRow[]> {
  const { first, last, hasFirst, hasLast } = resolveTouches(attribution);
  if (includeEmailBackfill && emailNormalized !== null) {
    return sql`
      UPDATE users
      SET
        name = ${name},
        avatar_url = COALESCE(${avatarUrl}::text, avatar_url),
        email_normalized = CASE
          WHEN email_normalized IS NULL
            AND ${emailNormalized}::text IS NOT NULL
            AND NOT EXISTS (SELECT 1 FROM users u2 WHERE u2.email_normalized = ${emailNormalized}::text)
          THEN ${emailNormalized}::text
          ELSE email_normalized
        END,
        first_utm_source = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.utmSource ?? null}::text ELSE first_utm_source END,
        first_utm_medium = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.utmMedium ?? null}::text ELSE first_utm_medium END,
        first_utm_campaign = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.utmCampaign ?? null}::text ELSE first_utm_campaign END,
        first_utm_content = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.utmContent ?? null}::text ELSE first_utm_content END,
        first_utm_term = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.utmTerm ?? null}::text ELSE first_utm_term END,
        first_meta_campaign_id = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.metaCampaignId ?? null}::text ELSE first_meta_campaign_id END,
        first_fbclid = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.fbclid ?? null}::text ELSE first_fbclid END,
        first_ai_source = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.aiSource ?? null}::text ELSE first_ai_source END,
        first_landing_path = COALESCE(first_landing_path, ${first?.landingPath ?? null}::text),
        last_utm_source = CASE WHEN ${hasLast}::boolean THEN ${last?.utmSource ?? null}::text ELSE last_utm_source END,
        last_utm_medium = CASE WHEN ${hasLast}::boolean THEN ${last?.utmMedium ?? null}::text ELSE last_utm_medium END,
        last_utm_campaign = CASE WHEN ${hasLast}::boolean THEN ${last?.utmCampaign ?? null}::text ELSE last_utm_campaign END,
        last_utm_content = CASE WHEN ${hasLast}::boolean THEN ${last?.utmContent ?? null}::text ELSE last_utm_content END,
        last_utm_term = CASE WHEN ${hasLast}::boolean THEN ${last?.utmTerm ?? null}::text ELSE last_utm_term END,
        last_meta_campaign_id = CASE WHEN ${hasLast}::boolean THEN ${last?.metaCampaignId ?? null}::text ELSE last_meta_campaign_id END,
        last_fbclid = CASE WHEN ${hasLast}::boolean THEN ${last?.fbclid ?? null}::text ELSE last_fbclid END,
        last_ai_source = CASE WHEN ${hasLast}::boolean THEN ${last?.aiSource ?? null}::text ELSE last_ai_source END,
        last_landing_path = CASE WHEN ${hasLast}::boolean THEN COALESCE(${last?.landingPath ?? null}::text, last_landing_path) ELSE COALESCE(last_landing_path, ${last?.landingPath ?? null}::text) END,
        last_seen_at = NOW()
      WHERE id = ${userId}
      RETURNING id, email_normalized
    `;
  }

  return sql`
    UPDATE users
    SET
      name = ${name},
      avatar_url = COALESCE(${avatarUrl}::text, avatar_url),
      first_utm_source = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.utmSource ?? null}::text ELSE first_utm_source END,
      first_utm_medium = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.utmMedium ?? null}::text ELSE first_utm_medium END,
      first_utm_campaign = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.utmCampaign ?? null}::text ELSE first_utm_campaign END,
      first_utm_content = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.utmContent ?? null}::text ELSE first_utm_content END,
      first_utm_term = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.utmTerm ?? null}::text ELSE first_utm_term END,
      first_meta_campaign_id = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.metaCampaignId ?? null}::text ELSE first_meta_campaign_id END,
      first_fbclid = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.fbclid ?? null}::text ELSE first_fbclid END,
      first_ai_source = CASE WHEN (first_utm_source IS NULL AND first_utm_medium IS NULL AND first_utm_campaign IS NULL AND first_utm_content IS NULL AND first_utm_term IS NULL AND first_meta_campaign_id IS NULL AND first_fbclid IS NULL AND first_ai_source IS NULL) AND ${hasFirst}::boolean THEN ${first?.aiSource ?? null}::text ELSE first_ai_source END,
      first_landing_path = COALESCE(first_landing_path, ${first?.landingPath ?? null}::text),
      last_utm_source = CASE WHEN ${hasLast}::boolean THEN ${last?.utmSource ?? null}::text ELSE last_utm_source END,
      last_utm_medium = CASE WHEN ${hasLast}::boolean THEN ${last?.utmMedium ?? null}::text ELSE last_utm_medium END,
      last_utm_campaign = CASE WHEN ${hasLast}::boolean THEN ${last?.utmCampaign ?? null}::text ELSE last_utm_campaign END,
      last_utm_content = CASE WHEN ${hasLast}::boolean THEN ${last?.utmContent ?? null}::text ELSE last_utm_content END,
      last_utm_term = CASE WHEN ${hasLast}::boolean THEN ${last?.utmTerm ?? null}::text ELSE last_utm_term END,
      last_meta_campaign_id = CASE WHEN ${hasLast}::boolean THEN ${last?.metaCampaignId ?? null}::text ELSE last_meta_campaign_id END,
      last_fbclid = CASE WHEN ${hasLast}::boolean THEN ${last?.fbclid ?? null}::text ELSE last_fbclid END,
      last_ai_source = CASE WHEN ${hasLast}::boolean THEN ${last?.aiSource ?? null}::text ELSE last_ai_source END,
      last_landing_path = CASE WHEN ${hasLast}::boolean THEN COALESCE(${last?.landingPath ?? null}::text, last_landing_path) ELSE COALESCE(last_landing_path, ${last?.landingPath ?? null}::text) END,
      last_seen_at = NOW()
    WHERE id = ${userId}
    RETURNING id, email_normalized
  `;
}

export async function upsertOAuthUser(
  sql: SqlClient,
  user: AuthUser,
  attribution?: AttributionSnapshot | null,
): Promise<UpsertOAuthUserResult> {
  const provider = user.provider;
  const providerUserId = extractProviderUserId(user);
  const emailNormalized = normalizeEmail(user.email);
  const emailRaw = user.email?.trim() || null;
  const name = user.name.trim() || "Member";
  const avatarUrl = user.avatarUrl ?? null;
  const { first, last, hasFirst, hasLast } = resolveTouches(attribution);

  // 1. Existing identity lookup.
  const existingRows = await sql`
    SELECT ui.user_id, u.email_normalized
    FROM user_identities ui
    JOIN users u ON u.id = ui.user_id
    WHERE ui.provider = ${provider}
      AND ui.provider_user_id = ${providerUserId}
    LIMIT 1
  `;

  if (existingRows.length > 0) {
    const userId = String(existingRows[0].user_id);
    let updatedRows: SqlRow[];
    try {
      updatedRows = await updateExistingUserRow(
        sql,
        userId,
        name,
        avatarUrl,
        emailNormalized,
        true,
        attribution,
      );
    } catch (err) {
      if (!isUniqueViolation(err)) {
        throw err;
      }
      // Concurrent backfill race: retry update without touching email_normalized.
      updatedRows = await updateExistingUserRow(
        sql,
        userId,
        name,
        avatarUrl,
        emailNormalized,
        false,
        attribution,
      );
    }

    if (emailRaw !== null) {
      await sql`
        UPDATE user_identities
        SET email_raw = ${emailRaw}
        WHERE provider = ${provider}
          AND provider_user_id = ${providerUserId}
      `;
    }

    const effectiveEmail =
      updatedRows.length > 0
        ? readStringOrNull(updatedRows[0].email_normalized)
        : readStringOrNull(existingRows[0].email_normalized);
    return {
      userId,
      emailNormalized: effectiveEmail,
      created: false,
      mergedProvider: false,
    };
  }

  // 2. New identity with verified normalized email (cross-provider merge).
  if (emailNormalized !== null) {
    const upsertedRows = await sql`
      INSERT INTO users (
        email_normalized,
        name,
        avatar_url,
        first_utm_source,
        first_utm_medium,
        first_utm_campaign,
        first_utm_content,
        first_utm_term,
        first_meta_campaign_id,
        first_fbclid,
        first_landing_path,
        first_ai_source,
        last_utm_source,
        last_utm_medium,
        last_utm_campaign,
        last_utm_content,
        last_utm_term,
        last_meta_campaign_id,
        last_fbclid,
        last_landing_path,
        last_ai_source
      )
      VALUES (
        ${emailNormalized},
        ${name},
        ${avatarUrl}::text,
        ${first?.utmSource ?? null}::text,
        ${first?.utmMedium ?? null}::text,
        ${first?.utmCampaign ?? null}::text,
        ${first?.utmContent ?? null}::text,
        ${first?.utmTerm ?? null}::text,
        ${first?.metaCampaignId ?? null}::text,
        ${first?.fbclid ?? null}::text,
        ${first?.landingPath ?? null}::text,
        ${first?.aiSource ?? null}::text,
        ${last?.utmSource ?? null}::text,
        ${last?.utmMedium ?? null}::text,
        ${last?.utmCampaign ?? null}::text,
        ${last?.utmContent ?? null}::text,
        ${last?.utmTerm ?? null}::text,
        ${last?.metaCampaignId ?? null}::text,
        ${last?.fbclid ?? null}::text,
        ${last?.landingPath ?? null}::text,
        ${last?.aiSource ?? null}::text
      )
      ON CONFLICT (email_normalized) DO UPDATE SET
        name = EXCLUDED.name,
        avatar_url = COALESCE(EXCLUDED.avatar_url, users.avatar_url),
        first_utm_source = CASE WHEN (users.first_utm_source IS NULL AND users.first_utm_medium IS NULL AND users.first_utm_campaign IS NULL AND users.first_utm_content IS NULL AND users.first_utm_term IS NULL AND users.first_meta_campaign_id IS NULL AND users.first_fbclid IS NULL AND users.first_ai_source IS NULL) AND ${hasFirst}::boolean THEN EXCLUDED.first_utm_source ELSE users.first_utm_source END,
        first_utm_medium = CASE WHEN (users.first_utm_source IS NULL AND users.first_utm_medium IS NULL AND users.first_utm_campaign IS NULL AND users.first_utm_content IS NULL AND users.first_utm_term IS NULL AND users.first_meta_campaign_id IS NULL AND users.first_fbclid IS NULL AND users.first_ai_source IS NULL) AND ${hasFirst}::boolean THEN EXCLUDED.first_utm_medium ELSE users.first_utm_medium END,
        first_utm_campaign = CASE WHEN (users.first_utm_source IS NULL AND users.first_utm_medium IS NULL AND users.first_utm_campaign IS NULL AND users.first_utm_content IS NULL AND users.first_utm_term IS NULL AND users.first_meta_campaign_id IS NULL AND users.first_fbclid IS NULL AND users.first_ai_source IS NULL) AND ${hasFirst}::boolean THEN EXCLUDED.first_utm_campaign ELSE users.first_utm_campaign END,
        first_utm_content = CASE WHEN (users.first_utm_source IS NULL AND users.first_utm_medium IS NULL AND users.first_utm_campaign IS NULL AND users.first_utm_content IS NULL AND users.first_utm_term IS NULL AND users.first_meta_campaign_id IS NULL AND users.first_fbclid IS NULL AND users.first_ai_source IS NULL) AND ${hasFirst}::boolean THEN EXCLUDED.first_utm_content ELSE users.first_utm_content END,
        first_utm_term = CASE WHEN (users.first_utm_source IS NULL AND users.first_utm_medium IS NULL AND users.first_utm_campaign IS NULL AND users.first_utm_content IS NULL AND users.first_utm_term IS NULL AND users.first_meta_campaign_id IS NULL AND users.first_fbclid IS NULL AND users.first_ai_source IS NULL) AND ${hasFirst}::boolean THEN EXCLUDED.first_utm_term ELSE users.first_utm_term END,
        first_meta_campaign_id = CASE WHEN (users.first_utm_source IS NULL AND users.first_utm_medium IS NULL AND users.first_utm_campaign IS NULL AND users.first_utm_content IS NULL AND users.first_utm_term IS NULL AND users.first_meta_campaign_id IS NULL AND users.first_fbclid IS NULL AND users.first_ai_source IS NULL) AND ${hasFirst}::boolean THEN EXCLUDED.first_meta_campaign_id ELSE users.first_meta_campaign_id END,
        first_fbclid = CASE WHEN (users.first_utm_source IS NULL AND users.first_utm_medium IS NULL AND users.first_utm_campaign IS NULL AND users.first_utm_content IS NULL AND users.first_utm_term IS NULL AND users.first_meta_campaign_id IS NULL AND users.first_fbclid IS NULL AND users.first_ai_source IS NULL) AND ${hasFirst}::boolean THEN EXCLUDED.first_fbclid ELSE users.first_fbclid END,
        first_ai_source = CASE WHEN (users.first_utm_source IS NULL AND users.first_utm_medium IS NULL AND users.first_utm_campaign IS NULL AND users.first_utm_content IS NULL AND users.first_utm_term IS NULL AND users.first_meta_campaign_id IS NULL AND users.first_fbclid IS NULL AND users.first_ai_source IS NULL) AND ${hasFirst}::boolean THEN EXCLUDED.first_ai_source ELSE users.first_ai_source END,
        first_landing_path = COALESCE(users.first_landing_path, EXCLUDED.first_landing_path),
        last_utm_source = CASE WHEN ${hasLast}::boolean THEN EXCLUDED.last_utm_source ELSE users.last_utm_source END,
        last_utm_medium = CASE WHEN ${hasLast}::boolean THEN EXCLUDED.last_utm_medium ELSE users.last_utm_medium END,
        last_utm_campaign = CASE WHEN ${hasLast}::boolean THEN EXCLUDED.last_utm_campaign ELSE users.last_utm_campaign END,
        last_utm_content = CASE WHEN ${hasLast}::boolean THEN EXCLUDED.last_utm_content ELSE users.last_utm_content END,
        last_utm_term = CASE WHEN ${hasLast}::boolean THEN EXCLUDED.last_utm_term ELSE users.last_utm_term END,
        last_meta_campaign_id = CASE WHEN ${hasLast}::boolean THEN EXCLUDED.last_meta_campaign_id ELSE users.last_meta_campaign_id END,
        last_fbclid = CASE WHEN ${hasLast}::boolean THEN EXCLUDED.last_fbclid ELSE users.last_fbclid END,
        last_ai_source = CASE WHEN ${hasLast}::boolean THEN EXCLUDED.last_ai_source ELSE users.last_ai_source END,
        last_landing_path = CASE WHEN ${hasLast}::boolean THEN COALESCE(EXCLUDED.last_landing_path, users.last_landing_path) ELSE COALESCE(users.last_landing_path, EXCLUDED.last_landing_path) END,
        last_seen_at = NOW()
      RETURNING id, (xmax = 0) AS created
    `;

    const userId = String(upsertedRows[0].id);
    const created = Boolean(upsertedRows[0].created);

    await sql`
      INSERT INTO user_identities (provider, provider_user_id, user_id, email_raw)
      VALUES (${provider}, ${providerUserId}, ${userId}, ${emailRaw}::text)
      ON CONFLICT (provider, provider_user_id) DO UPDATE SET
        email_raw = COALESCE(EXCLUDED.email_raw, user_identities.email_raw)
      RETURNING user_id
    `;

    return {
      userId,
      emailNormalized,
      created,
      mergedProvider: !created,
    };
  }

  // 3. New identity with NULL email (e.g., private GitHub account).
  const insertedRows = await sql`
    INSERT INTO users (
      email_normalized,
      name,
      avatar_url,
      first_utm_source,
      first_utm_medium,
      first_utm_campaign,
      first_utm_content,
      first_utm_term,
      first_meta_campaign_id,
      first_fbclid,
      first_landing_path,
      first_ai_source,
      last_utm_source,
      last_utm_medium,
      last_utm_campaign,
      last_utm_content,
      last_utm_term,
      last_meta_campaign_id,
      last_fbclid,
      last_landing_path,
      last_ai_source
    )
    VALUES (
      NULL,
      ${name},
      ${avatarUrl}::text,
      ${first?.utmSource ?? null}::text,
      ${first?.utmMedium ?? null}::text,
      ${first?.utmCampaign ?? null}::text,
      ${first?.utmContent ?? null}::text,
      ${first?.utmTerm ?? null}::text,
      ${first?.metaCampaignId ?? null}::text,
      ${first?.fbclid ?? null}::text,
      ${first?.landingPath ?? null}::text,
      ${first?.aiSource ?? null}::text,
      ${last?.utmSource ?? null}::text,
      ${last?.utmMedium ?? null}::text,
      ${last?.utmCampaign ?? null}::text,
      ${last?.utmContent ?? null}::text,
      ${last?.utmTerm ?? null}::text,
      ${last?.metaCampaignId ?? null}::text,
      ${last?.fbclid ?? null}::text,
      ${last?.landingPath ?? null}::text,
      ${last?.aiSource ?? null}::text
    )
    RETURNING id
  `;
  const insertedUserId = String(insertedRows[0].id);

  const identityRows = await sql`
    INSERT INTO user_identities (provider, provider_user_id, user_id, email_raw)
    VALUES (${provider}, ${providerUserId}, ${insertedUserId}, ${emailRaw}::text)
    ON CONFLICT (provider, provider_user_id) DO UPDATE SET
      email_raw = COALESCE(EXCLUDED.email_raw, user_identities.email_raw)
    RETURNING user_id
  `;
  const returnedUserId = String(identityRows[0].user_id);

  if (returnedUserId !== insertedUserId) {
    // Concurrent null-email callback won the race; clean up orphaned row.
    await sql`DELETE FROM users WHERE id = ${insertedUserId}`;
    return {
      userId: returnedUserId,
      emailNormalized: null,
      created: false,
      mergedProvider: false,
    };
  }

  return {
    userId: insertedUserId,
    emailNormalized: null,
    created: true,
    mergedProvider: false,
  };
}

export async function recordDownloadEvent(
  sql: SqlClient,
  input: RecordDownloadEventInput,
): Promise<RecordDownloadEventResult> {
  const provider = input.user.provider;
  const providerUserId = extractProviderUserId(input.user);
  const touch = input.attribution?.last ?? input.attribution?.first ?? null;
  const hasNonDirect = hasNonDirectAttribution(touch);

  // Single-query CTE fast path for existing identities.
  const cteRows = await sql`
    WITH matched AS (
      SELECT ui.user_id
      FROM user_identities ui
      WHERE ui.provider = ${provider}
        AND ui.provider_user_id = ${providerUserId}
      LIMIT 1
    ),
    updated_user AS (
      UPDATE users u
      SET
        first_utm_source = CASE WHEN (u.first_utm_source IS NULL AND u.first_utm_medium IS NULL AND u.first_utm_campaign IS NULL AND u.first_utm_content IS NULL AND u.first_utm_term IS NULL AND u.first_meta_campaign_id IS NULL AND u.first_fbclid IS NULL AND u.first_ai_source IS NULL) AND ${hasNonDirect}::boolean THEN ${touch?.utmSource ?? null}::text ELSE u.first_utm_source END,
        first_utm_medium = CASE WHEN (u.first_utm_source IS NULL AND u.first_utm_medium IS NULL AND u.first_utm_campaign IS NULL AND u.first_utm_content IS NULL AND u.first_utm_term IS NULL AND u.first_meta_campaign_id IS NULL AND u.first_fbclid IS NULL AND u.first_ai_source IS NULL) AND ${hasNonDirect}::boolean THEN ${touch?.utmMedium ?? null}::text ELSE u.first_utm_medium END,
        first_utm_campaign = CASE WHEN (u.first_utm_source IS NULL AND u.first_utm_medium IS NULL AND u.first_utm_campaign IS NULL AND u.first_utm_content IS NULL AND u.first_utm_term IS NULL AND u.first_meta_campaign_id IS NULL AND u.first_fbclid IS NULL AND u.first_ai_source IS NULL) AND ${hasNonDirect}::boolean THEN ${touch?.utmCampaign ?? null}::text ELSE u.first_utm_campaign END,
        first_utm_content = CASE WHEN (u.first_utm_source IS NULL AND u.first_utm_medium IS NULL AND u.first_utm_campaign IS NULL AND u.first_utm_content IS NULL AND u.first_utm_term IS NULL AND u.first_meta_campaign_id IS NULL AND u.first_fbclid IS NULL AND u.first_ai_source IS NULL) AND ${hasNonDirect}::boolean THEN ${touch?.utmContent ?? null}::text ELSE u.first_utm_content END,
        first_utm_term = CASE WHEN (u.first_utm_source IS NULL AND u.first_utm_medium IS NULL AND u.first_utm_campaign IS NULL AND u.first_utm_content IS NULL AND u.first_utm_term IS NULL AND u.first_meta_campaign_id IS NULL AND u.first_fbclid IS NULL AND u.first_ai_source IS NULL) AND ${hasNonDirect}::boolean THEN ${touch?.utmTerm ?? null}::text ELSE u.first_utm_term END,
        first_meta_campaign_id = CASE WHEN (u.first_utm_source IS NULL AND u.first_utm_medium IS NULL AND u.first_utm_campaign IS NULL AND u.first_utm_content IS NULL AND u.first_utm_term IS NULL AND u.first_meta_campaign_id IS NULL AND u.first_fbclid IS NULL AND u.first_ai_source IS NULL) AND ${hasNonDirect}::boolean THEN ${touch?.metaCampaignId ?? null}::text ELSE u.first_meta_campaign_id END,
        first_fbclid = CASE WHEN (u.first_utm_source IS NULL AND u.first_utm_medium IS NULL AND u.first_utm_campaign IS NULL AND u.first_utm_content IS NULL AND u.first_utm_term IS NULL AND u.first_meta_campaign_id IS NULL AND u.first_fbclid IS NULL AND u.first_ai_source IS NULL) AND ${hasNonDirect}::boolean THEN ${touch?.fbclid ?? null}::text ELSE u.first_fbclid END,
        first_ai_source = CASE WHEN (u.first_utm_source IS NULL AND u.first_utm_medium IS NULL AND u.first_utm_campaign IS NULL AND u.first_utm_content IS NULL AND u.first_utm_term IS NULL AND u.first_meta_campaign_id IS NULL AND u.first_fbclid IS NULL AND u.first_ai_source IS NULL) AND ${hasNonDirect}::boolean THEN ${touch?.aiSource ?? null}::text ELSE u.first_ai_source END,
        first_landing_path = COALESCE(u.first_landing_path, ${touch?.landingPath ?? null}::text),
        last_utm_source = CASE WHEN ${hasNonDirect}::boolean THEN ${touch?.utmSource ?? null}::text ELSE u.last_utm_source END,
        last_utm_medium = CASE WHEN ${hasNonDirect}::boolean THEN ${touch?.utmMedium ?? null}::text ELSE u.last_utm_medium END,
        last_utm_campaign = CASE WHEN ${hasNonDirect}::boolean THEN ${touch?.utmCampaign ?? null}::text ELSE u.last_utm_campaign END,
        last_utm_content = CASE WHEN ${hasNonDirect}::boolean THEN ${touch?.utmContent ?? null}::text ELSE u.last_utm_content END,
        last_utm_term = CASE WHEN ${hasNonDirect}::boolean THEN ${touch?.utmTerm ?? null}::text ELSE u.last_utm_term END,
        last_meta_campaign_id = CASE WHEN ${hasNonDirect}::boolean THEN ${touch?.metaCampaignId ?? null}::text ELSE u.last_meta_campaign_id END,
        last_fbclid = CASE WHEN ${hasNonDirect}::boolean THEN ${touch?.fbclid ?? null}::text ELSE u.last_fbclid END,
        last_ai_source = CASE WHEN ${hasNonDirect}::boolean THEN ${touch?.aiSource ?? null}::text ELSE u.last_ai_source END,
        last_landing_path = CASE WHEN ${hasNonDirect}::boolean THEN COALESCE(${touch?.landingPath ?? null}::text, u.last_landing_path) ELSE COALESCE(u.last_landing_path, ${touch?.landingPath ?? null}::text) END,
        last_seen_at = NOW()
      FROM matched m
      WHERE u.id = m.user_id
      RETURNING
        u.id,
        u.email_normalized,
        u.first_utm_source, u.first_utm_medium, u.first_utm_campaign, u.first_utm_content, u.first_utm_term, u.first_meta_campaign_id, u.first_fbclid, u.first_landing_path, u.first_ai_source,
        u.last_utm_source, u.last_utm_medium, u.last_utm_campaign, u.last_utm_content, u.last_utm_term, u.last_meta_campaign_id, u.last_fbclid, u.last_landing_path, u.last_ai_source
    ),
    inserted_event AS (
      INSERT INTO download_events (
        user_id,
        template_slug,
        kind,
        utm_source,
        utm_medium,
        utm_campaign,
        utm_content,
        utm_term,
        meta_campaign_id,
        fbclid,
        landing_path,
        ai_source
      )
      SELECT
        uu.id,
        ${input.templateSlug},
        ${input.kind},
        ${touch?.utmSource ?? null}::text,
        ${touch?.utmMedium ?? null}::text,
        ${touch?.utmCampaign ?? null}::text,
        ${touch?.utmContent ?? null}::text,
        ${touch?.utmTerm ?? null}::text,
        ${touch?.metaCampaignId ?? null}::text,
        ${touch?.fbclid ?? null}::text,
        ${touch?.landingPath ?? null}::text,
        ${touch?.aiSource ?? null}::text
      FROM updated_user uu
      RETURNING id AS event_id, user_id, created_at
    )
    SELECT
      ie.event_id,
      ie.user_id,
      ie.created_at,
      uu.email_normalized,
      uu.first_utm_source, uu.first_utm_medium, uu.first_utm_campaign, uu.first_utm_content, uu.first_utm_term, uu.first_meta_campaign_id, uu.first_fbclid, uu.first_landing_path, uu.first_ai_source,
      uu.last_utm_source, uu.last_utm_medium, uu.last_utm_campaign, uu.last_utm_content, uu.last_utm_term, uu.last_meta_campaign_id, uu.last_fbclid, uu.last_landing_path, uu.last_ai_source
    FROM inserted_event ie
    JOIN updated_user uu ON uu.id = ie.user_id
  `;

  if (cteRows.length > 0) {
    const row = cteRows[0];
    return {
      eventId: String(row.event_id),
      userId: String(row.user_id),
      emailNormalized: readStringOrNull(row.email_normalized),
      createdAt: String(row.created_at ?? new Date().toISOString()),
      effectiveRoasTouch: pickEffectiveRoasTouch(
        touch,
        readTouchFromRow(row, "last_"),
        readTouchFromRow(row, "first_"),
      ),
    };
  }

  // Lazy user backfill for pre-migration session cookies or post-DB-outage sessions.
  const backfilled = await upsertOAuthUser(sql, input.user, input.attribution);
  const inserted = await sql`
    INSERT INTO download_events (
      user_id,
      template_slug,
      kind,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_content,
      utm_term,
      meta_campaign_id,
      fbclid,
      landing_path,
      ai_source
    )
    VALUES (
      ${backfilled.userId},
      ${input.templateSlug},
      ${input.kind},
      ${touch?.utmSource ?? null}::text,
      ${touch?.utmMedium ?? null}::text,
      ${touch?.utmCampaign ?? null}::text,
      ${touch?.utmContent ?? null}::text,
      ${touch?.utmTerm ?? null}::text,
      ${touch?.metaCampaignId ?? null}::text,
      ${touch?.fbclid ?? null}::text,
      ${touch?.landingPath ?? null}::text,
      ${touch?.aiSource ?? null}::text
    )
    RETURNING id AS event_id, user_id, created_at
  `;

  return {
    eventId: String(inserted[0].event_id),
    userId: backfilled.userId,
    emailNormalized: backfilled.emailNormalized,
    createdAt: String(inserted[0].created_at ?? new Date().toISOString()),
    effectiveRoasTouch: pickEffectiveRoasTouch(
      touch,
      input.attribution?.last ?? null,
      input.attribution?.first ?? null,
    ),
  };
}

export async function persistOAuthSignInSafe(
  user: AuthUser,
  attribution?: AttributionSnapshot | null,
  deps?: { sql?: SqlClient | null; timeoutMs?: number },
): Promise<UpsertOAuthUserResult | null> {
  const sql = deps?.sql === undefined ? getSql() : deps.sql;
  if (!sql) return null;

  try {
    return await withTimeout(
      upsertOAuthUser(sql, user, attribution),
      deps?.timeoutMs ?? AUTH_DB_TIMEOUT_MS,
      "oauth-user-upsert",
    );
  } catch (err) {
    logPersistenceWarning("oauth-upsert", err);
    return null;
  }
}

export async function persistOAuthCallbackSafe(
  request: Request,
  user: AuthUser,
  stateAttr: unknown,
  deps?: { sql?: SqlClient | null; timeoutMs?: number },
): Promise<UpsertOAuthUserResult | null> {
  const attribution = mergeOAuthCallbackAttribution(
    stateAttr,
    request.headers.get("cookie"),
  );
  return persistOAuthSignInSafe(user, attribution, deps);
}

export function toIsoTimestamp(value: unknown): string | null {
  if (value instanceof Date) {
    return Number.isFinite(value.getTime()) ? value.toISOString() : null;
  }
  if (typeof value === "string") {
    const normalized = value
      .trim()
      .replace(/^(\d{4}-\d{2}-\d{2}) /, "$1T")
      .replace(/([+-]\d{2})$/, "$1:00");
    if (!normalized) return null;
    const ms = Date.parse(normalized);
    return Number.isFinite(ms) ? new Date(ms).toISOString() : null;
  }
  return null;
}

export async function getLastDownloadedBySlug(
  knownSlugs: ReadonlySet<string>,
  deps?: { sql?: SqlClient | null; timeoutMs?: number },
): Promise<Record<string, string>> {
  const sql = deps?.sql === undefined ? getSql() : deps.sql;
  if (!sql || knownSlugs.size === 0) return {};

  const rows = await withTimeout(
    sql`
      SELECT template_slug, MAX(created_at) AS last_downloaded_at
      FROM download_events
      WHERE kind <> 'community'
      GROUP BY template_slug
    `,
    deps?.timeoutMs ?? DOWNLOAD_DB_TIMEOUT_MS,
    "recent-downloads-read",
  );

  const result: Record<string, string> = {};
  for (const row of rows) {
    const slug = row.template_slug;
    if (typeof slug !== "string" || !knownSlugs.has(slug)) continue;
    const iso = toIsoTimestamp(row.last_downloaded_at);
    if (iso !== null) {
      result[slug] = iso;
    }
  }
  return result;
}

export async function persistDownloadAndSyncSafe(
  input: RecordDownloadEventInput,
  deps?: {
    sql?: SqlClient | null;
    timeoutMs?: number;
    fetchImpl?: typeof fetch;
    scheduleBackground?: (task: () => Promise<void>) => void;
  },
): Promise<void> {
  const sql = deps?.sql === undefined ? getSql() : deps.sql;
  if (!sql) return;

  await runBestEffortBackground(async () => {
    try {
      const recorded = await withTimeout(
        recordDownloadEvent(sql, input),
        deps?.timeoutMs ?? DOWNLOAD_DB_TIMEOUT_MS,
        "download-event-insert",
      );
      await forwardDownloadToRoas(
        sql,
        {
          eventId: recorded.eventId,
          emailNormalized: recorded.emailNormalized,
          createdAt: recorded.createdAt,
          templateSlug: input.templateSlug,
          touch: recorded.effectiveRoasTouch,
          roasSyncedAt: null,
        },
        { fetchImpl: deps?.fetchImpl },
      );
    } catch (err) {
      logPersistenceWarning("download-event", err);
    }
  }, deps?.scheduleBackground);
}
