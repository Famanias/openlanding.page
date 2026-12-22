import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it, vi } from "vitest";
import type { AttributionTouch } from "../analytics/utm-attribution";
import type { AuthUser } from "../auth/types";
import type { SqlClient, SqlRow } from "./neon";
import { forwardDownloadToRoas, runBestEffortBackground } from "./roas-forward";
import {
  getLastDownloadedBySlug,
  persistDownloadAndSyncSafe,
  persistOAuthSignInSafe,
  recordDownloadEvent,
  toIsoTimestamp,
  upsertOAuthUser,
} from "./users-downloads";

interface RecordedCall {
  sql: string;
  params: unknown[];
}

function createFakeDb(opts?: {
  simulateBackfillUniqueViolation?: boolean;
  simulateNullEmailRaceWinnerId?: string;
}) {
  let seq = 0;
  const users = new Map<string, SqlRow>();
  const identities = new Map<string, SqlRow>();
  const events: SqlRow[] = [];
  const calls: RecordedCall[] = [];
  let threwBackfill = false;

  const sql: SqlClient = async (strings, ...params) => {
    const query = strings.join("?").replace(/\s+/g, " ").trim();
    calls.push({ sql: query, params });

    if (query.startsWith("SELECT ui.user_id, u.email_normalized FROM user_identities ui")) {
      const [provider, providerUserId] = params;
      const ident = identities.get(`${provider}:${providerUserId}`);
      if (!ident) return [];
      const user = users.get(String(ident.user_id));
      return user ? [{ user_id: user.id, email_normalized: user.email_normalized }] : [];
    }

    if (query.startsWith("UPDATE users SET")) {
      if (opts?.simulateBackfillUniqueViolation && !threwBackfill && query.includes("email_normalized = CASE")) {
        threwBackfill = true;
        const err = new Error("duplicate key value violates unique constraint") as Error & { code: string };
        err.code = "23505";
        throw err;
      }
      const userId = String(params[params.length - 1]);
      const user = users.get(userId);
      if (!user) return [];
      user.name = params[0];
      if (params[1] != null) user.avatar_url = params[1];
      return [{ id: userId, email_normalized: user.email_normalized }];
    }

    if (query.startsWith("UPDATE user_identities")) {
      return [];
    }

    if (query.startsWith("INSERT INTO users")) {
      const isNullEmail = query.includes("VALUES ( NULL,");
      if (!isNullEmail) {
        const email = params[0] as string;
        for (const existing of users.values()) {
          if (existing.email_normalized === email) {
            existing.name = params[1];
            return [{ id: existing.id, created: false }];
          }
        }
        const id = `u_${++seq}`;
        users.set(id, {
          id,
          email_normalized: email,
          name: params[1],
          avatar_url: params[2],
          first_utm_source: params[3],
          last_utm_source: params[12],
        });
        return [{ id, created: true }];
      }
      const id = `u_${++seq}`;
      users.set(id, {
        id,
        email_normalized: null,
        name: params[0],
        avatar_url: params[1],
      });
      return [{ id }];
    }

    if (query.startsWith("INSERT INTO user_identities")) {
      const [provider, providerUserId, userId, emailRaw] = params;
      if (opts?.simulateNullEmailRaceWinnerId) {
        return [{ user_id: opts.simulateNullEmailRaceWinnerId }];
      }
      const key = `${provider}:${providerUserId}`;
      identities.set(key, { provider, provider_user_id: providerUserId, user_id: userId, email_raw: emailRaw });
      return [{ user_id: userId }];
    }

    if (query.startsWith("DELETE FROM users")) {
      users.delete(String(params[0]));
      return [];
    }

    if (query.startsWith("WITH matched AS")) {
      const [provider, providerUserId] = params;
      const ident = identities.get(`${provider}:${providerUserId}`);
      if (!ident) return [];
      const user = users.get(String(ident.user_id));
      if (!user) return [];
      const eventId = `e_${++seq}`;
      const createdAt = "2026-12-21T08:00:00.000Z";
      events.push({ id: eventId, user_id: user.id, created_at: createdAt });
      return [
        {
          event_id: eventId,
          user_id: user.id,
          created_at: createdAt,
          email_normalized: user.email_normalized,
          first_utm_source: user.first_utm_source ?? null,
          last_utm_source: user.last_utm_source ?? null,
        },
      ];
    }

    if (query.startsWith("INSERT INTO download_events")) {
      const eventId = `e_${++seq}`;
      const createdAt = "2026-12-21T08:00:00.000Z";
      events.push({ id: eventId, user_id: params[0], template_slug: params[1], kind: params[2], created_at: createdAt });
      return [{ event_id: eventId, user_id: params[0], created_at: createdAt }];
    }

    if (query.startsWith("UPDATE download_events")) {
      return [];
    }

    if (
      query.startsWith(
        "SELECT template_slug, MAX(created_at) AS last_downloaded_at FROM download_events WHERE kind <> 'community' GROUP BY template_slug",
      )
    ) {
      const latestBySlug = new Map<string, string | Date | number>();
      for (const row of events) {
        if (row.kind === "community") continue;
        const slug = row.template_slug;
        const createdAt = row.created_at;
        if (typeof slug !== "string" || createdAt == null) continue;
        const prev = latestBySlug.get(slug);
        if (prev === undefined) {
          latestBySlug.set(slug, createdAt as string | Date | number);
          continue;
        }
        const prevMs = prev instanceof Date ? prev.getTime() : Date.parse(String(prev));
        const currMs = createdAt instanceof Date ? createdAt.getTime() : Date.parse(String(createdAt));
        if (Number.isFinite(currMs) && (!Number.isFinite(prevMs) || currMs > prevMs)) {
          latestBySlug.set(slug, createdAt as string | Date | number);
        }
      }
      return Array.from(latestBySlug.entries()).map(([template_slug, last_downloaded_at]) => ({
        template_slug,
        last_downloaded_at,
      }));
    }

    return [];
  };

  return { sql, users, identities, events, calls };
}

const TOUCH: AttributionTouch = {
  utmSource: "meta",
  utmMedium: "paid_social",
  utmCampaign: "spring_launch",
  utmContent: "reel_01",
  utmTerm: null,
  metaCampaignId: "120214567890",
  fbclid: "fb_abc",
  landingPath: "/landing-page-templates/calder",
  aiSource: null,
};

describe("users-downloads persistence", () => {
  it("merges verified email across Google and GitHub into one canonical user", async () => {
    const db = createFakeDb();
    const googleUser: AuthUser = { id: "google:1", provider: "google", name: "Alice", email: "Alice@Example.com", avatarUrl: null };
    const githubUser: AuthUser = { id: "github:9", provider: "github", name: "Alice GH", email: "alice@example.com", avatarUrl: null };

    const first = await upsertOAuthUser(db.sql, googleUser, { first: TOUCH, last: TOUCH });
    const second = await upsertOAuthUser(db.sql, githubUser, null);

    expect(first.created).toBe(true);
    expect(second.created).toBe(false);
    expect(second.mergedProvider).toBe(true);
    expect(second.userId).toBe(first.userId);
    expect(db.users.size).toBe(1);
    expect(db.identities.size).toBe(2);
  });

  it("keeps distinct nullable-email GitHub users separate", async () => {
    const db = createFakeDb();
    const gh1 = await upsertOAuthUser(db.sql, { id: "github:101", provider: "github", name: "One", email: null, avatarUrl: null });
    const gh2 = await upsertOAuthUser(db.sql, { id: "github:202", provider: "github", name: "Two", email: null, avatarUrl: null });

    expect(gh1.userId).not.toBe(gh2.userId);
    expect(db.users.size).toBe(2);
  });

  it("retries without email backfill on 23505 race and cleans up null-email orphan", async () => {
    const dbRace = createFakeDb({ simulateBackfillUniqueViolation: true });
    await upsertOAuthUser(dbRace.sql, { id: "github:7", provider: "github", name: "Seven", email: null, avatarUrl: null });
    const res = await upsertOAuthUser(dbRace.sql, { id: "github:7", provider: "github", name: "Seven", email: "taken@example.com", avatarUrl: null });
    expect(res.userId).toBeTruthy();

    const dbOrphan = createFakeDb({ simulateNullEmailRaceWinnerId: "u_winner" });
    const race = await upsertOAuthUser(dbOrphan.sql, { id: "github:8", provider: "github", name: "Eight", email: null, avatarUrl: null });
    expect(race.userId).toBe("u_winner");
    expect(dbOrphan.users.size).toBe(0);
  });

  it("uses single-query CTE fast path for existing user downloads and lazy backfill on miss", async () => {
    const db = createFakeDb();
    const user: AuthUser = { id: "google:42", provider: "google", name: "Bob", email: "bob@example.com", avatarUrl: null };

    // Pre-migration miss triggers lazy backfill.
    const backfilled = await recordDownloadEvent(db.sql, { user, templateSlug: "calder", kind: "html", attribution: { first: TOUCH, last: TOUCH } });
    expect(backfilled.eventId).toBeTruthy();
    expect(db.users.size).toBe(1);

    // Existing identity uses single CTE query.
    const before = db.calls.length;
    await recordDownloadEvent(db.sql, { user, templateSlug: "calder", kind: "wp-theme", attribution: null });
    expect(db.calls.length - before).toBe(1);
  });

  it("degrades gracefully when DB is null, rejects, or times out", async () => {
    const user: AuthUser = { id: "google:1", provider: "google", name: "Bob", email: "bob@example.com", avatarUrl: null };
    expect(await persistOAuthSignInSafe(user, null, { sql: null })).toBeNull();

    const failingSql: SqlClient = async () => {
      throw new Error("neon down");
    };
    expect(await persistOAuthSignInSafe(user, null, { sql: failingSql })).toBeNull();
    await expect(
      persistDownloadAndSyncSafe({ user, templateSlug: "calder", kind: "html" }, { sql: failingSql }),
    ).resolves.toBeUndefined();

    const slowSql: SqlClient = () => new Promise(() => {});
    expect(await persistOAuthSignInSafe(user, null, { sql: slowSql, timeoutMs: 10 })).toBeNull();
  });

  it("forwards eligible downloads to whop-roas-tracker and guards skip/error paths", async () => {
    const db = createFakeDb();
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 201 });

    const skippedUnconf = await forwardDownloadToRoas(db.sql, {
      eventId: "e1",
      emailNormalized: "bob@example.com",
      createdAt: "2026-12-21T08:00:00.000Z",
      templateSlug: "calder",
      touch: TOUCH,
      roasSyncedAt: null,
    }, { ingestUrl: "", ingestKey: "" });
    expect(skippedUnconf.status).toBe("skipped_unconfigured");

    const skippedNoEmail = await forwardDownloadToRoas(db.sql, {
      eventId: "e1",
      emailNormalized: null,
      createdAt: "2026-12-21T08:00:00.000Z",
      templateSlug: "calder",
      touch: TOUCH,
      roasSyncedAt: null,
    }, { ingestUrl: "https://roas.example.com", ingestKey: "secret-key-123" });
    expect(skippedNoEmail.status).toBe("skipped_no_email");

    const skippedAlready = await forwardDownloadToRoas(db.sql, {
      eventId: "e1",
      emailNormalized: "bob@example.com",
      createdAt: "2026-12-21T08:00:00.000Z",
      templateSlug: "calder",
      touch: TOUCH,
      roasSyncedAt: "2026-12-21T08:01:00.000Z",
    }, { ingestUrl: "https://roas.example.com", ingestKey: "secret-key-123" });
    expect(skippedAlready.status).toBe("skipped_already_synced");
    expect(fetchMock).not.toHaveBeenCalled();

    const synced = await forwardDownloadToRoas(db.sql, {
      eventId: "e1",
      emailNormalized: "bob@example.com",
      createdAt: "2026-12-21T08:00:00.000Z",
      templateSlug: "calder",
      touch: TOUCH,
      roasSyncedAt: null,
    }, { ingestUrl: "https://roas.example.com", ingestKey: "secret-key-123", fetchImpl: fetchMock as unknown as typeof fetch });
    expect(synced.status).toBe("synced");
    expect(fetchMock).toHaveBeenCalledWith(
      "https://roas.example.com/api/ingest/lead-utm",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({ "x-ingest-key": "secret-key-123" }),
      }),
    );

    const failFetch = vi.fn().mockRejectedValue(new Error("boom secret-key-123"));
    const failed = await forwardDownloadToRoas(db.sql, {
      eventId: "e2",
      emailNormalized: "bob@example.com",
      createdAt: "2026-12-21T08:00:00.000Z",
      templateSlug: "calder",
      touch: TOUCH,
      roasSyncedAt: null,
    }, { ingestUrl: "https://roas.example.com", ingestKey: "secret-key-123", fetchImpl: failFetch as unknown as typeof fetch });
    expect(failed.status).toBe("failed");
    expect(failed.error).not.toContain("secret-key-123");
  });

  it("runBestEffortBackground uses scheduler when provided and falls back inline otherwise", async () => {
    const scheduled = vi.fn((fn: () => Promise<void>) => {
      void fn();
    });
    await runBestEffortBackground(async () => {}, scheduled);
    expect(scheduled).toHaveBeenCalledTimes(1);

    let ran = false;
    await runBestEffortBackground(async () => {
      ran = true;
    });
    expect(ran).toBe(true);
  });

  it("ships idempotent migration with all 3 tables and 6 indexes", () => {
    const sqlText = readFileSync(
      resolve(process.cwd(), "db/migrations/001_users_downloads_utms.sql"),
      "utf8",
    );
    expect(sqlText).toContain("CREATE TABLE IF NOT EXISTS users");
    expect(sqlText).toContain("CREATE TABLE IF NOT EXISTS user_identities");
    expect(sqlText).toContain("CREATE TABLE IF NOT EXISTS download_events");
    expect(sqlText).toContain("idx_users_created_at");
    expect(sqlText).toContain("idx_users_last_seen_at");
    expect(sqlText).toContain("idx_user_identities_user_id");
    expect(sqlText).toContain("idx_download_events_user_id_created_at");
    expect(sqlText).toContain("idx_download_events_slug_created_at");
    expect(sqlText).toContain("idx_download_events_created_at");
    expect(sqlText).toContain("idx_download_events_roas_unsynced");
  });

  it("normalizes Date, ISO strings, and Postgres timestamps with toIsoTimestamp", () => {
    expect(toIsoTimestamp(new Date("2026-12-22T10:15:30.123Z"))).toBe("2026-12-22T10:15:30.123Z");
    expect(toIsoTimestamp("2026-12-22 10:15:30.123456+00")).toBe("2026-12-22T10:15:30.123Z");
    expect(toIsoTimestamp(" 2026-12-22T10:15:30Z ")).toBe("2026-12-22T10:15:30.000Z");
    expect(toIsoTimestamp(new Date("invalid"))).toBeNull();
    expect(toIsoTimestamp("not-a-date")).toBeNull();
    expect(toIsoTimestamp(12345)).toBeNull();
    expect(toIsoTimestamp(null)).toBeNull();
  });

  it("getLastDownloadedBySlug returns latest non-community UTC ISO timestamps for known slugs", async () => {
    const db = createFakeDb();
    db.events.push(
      { id: "e1", template_slug: "orrery", kind: "html", created_at: new Date("2026-12-20T09:00:00.000Z") },
      { id: "e2", template_slug: "orrery", kind: "wp-theme", created_at: "2026-12-22 10:15:30.123456+00" },
      { id: "e3", template_slug: "koji", kind: "elementor", created_at: "2026-12-21T08:00:00Z" },
      { id: "e4", template_slug: "koji", kind: "shopify", created_at: "2026-12-22T08:30:00Z" },
      { id: "e5", template_slug: "community-item", kind: "community", created_at: "2026-12-23T00:00:00Z" },
      { id: "e6", template_slug: "koji", kind: "community", created_at: "2026-12-23T12:00:00Z" },
      { id: "e7", template_slug: "unlisted", kind: "html", created_at: "2026-12-22T15:00:00Z" },
    );

    const recent = await getLastDownloadedBySlug(new Set(["orrery", "koji", "community-item"]), {
      sql: db.sql,
    });
    expect(recent).toEqual({
      orrery: "2026-12-22T10:15:30.123Z",
      koji: "2026-12-22T08:30:00.000Z",
    });

    const invalidSql: SqlClient = async () => [
      { template_slug: "orrery", last_downloaded_at: "not-a-timestamp" },
      { template_slug: 42, last_downloaded_at: "2026-12-22T10:00:00Z" },
      { template_slug: "koji", last_downloaded_at: null },
    ];
    expect(await getLastDownloadedBySlug(new Set(["orrery", "koji"]), { sql: invalidSql })).toEqual({});
  });

  it("getLastDownloadedBySlug returns {} when sql is null and rejects on DB error or timeout", async () => {
    expect(await getLastDownloadedBySlug(new Set(["orrery"]), { sql: null })).toEqual({});
    expect(await getLastDownloadedBySlug(new Set(), { sql: async () => { throw new Error("should not run"); } })).toEqual({});

    const failingSql: SqlClient = async () => {
      throw new Error("neon down");
    };
    await expect(getLastDownloadedBySlug(new Set(["orrery"]), { sql: failingSql })).rejects.toThrow("neon down");

    const slowSql: SqlClient = () => new Promise(() => {});
    await expect(getLastDownloadedBySlug(new Set(["orrery"]), { sql: slowSql, timeoutMs: 10 })).rejects.toThrow(
      "recent-downloads-read",
    );
  });
});
