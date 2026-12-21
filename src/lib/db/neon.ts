import { neon } from "@neondatabase/serverless";

export type SqlRow = Record<string, unknown>;
export type SqlClient = (
  strings: TemplateStringsArray,
  ...values: unknown[]
) => Promise<SqlRow[]>;

export const AUTH_DB_TIMEOUT_MS = 2500;
export const DOWNLOAD_DB_TIMEOUT_MS = 2000;

const MAX_ERROR_MESSAGE_LENGTH = 300;
const POSTGRES_URL_RE = /^postgres(ql)?:\/\//i;
const POSTGRES_URL_ANYWHERE_RE = /postgres(ql)?:\/\/[^\s]+/gi;

let cachedUrl: string | null = null;
let cachedClient: SqlClient | null = null;
let warnedInvalidUrl = false;

export function getSql(): SqlClient | null {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    return null;
  }

  if (!POSTGRES_URL_RE.test(url)) {
    if (!warnedInvalidUrl) {
      warnedInvalidUrl = true;
      console.warn(
        "[neon] DATABASE_URL is set but does not start with postgres:// or postgresql://; persistence disabled.",
      );
    }
    return null;
  }

  if (cachedClient && cachedUrl === url) {
    return cachedClient;
  }

  const client = neon(url) as unknown as SqlClient;
  cachedUrl = url;
  cachedClient = client;
  return client;
}

export function resetSqlClientForTest(): void {
  cachedUrl = null;
  cachedClient = null;
  warnedInvalidUrl = false;
}

export function withTimeout<T>(
  promise: Promise<T>,
  ms: number,
  label = "operation",
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${ms}ms`));
    }, ms);
  });

  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timer !== undefined) {
      clearTimeout(timer);
    }
  });
}

export function sanitizePersistenceError(
  err: unknown,
  secrets: readonly (string | undefined)[] = [],
): string {
  let message =
    err instanceof Error
      ? err.message
      : typeof err === "string"
        ? err
        : "Unknown persistence error";

  const redactTargets = [
    process.env.DATABASE_URL?.trim(),
    process.env.ROAS_INGEST_KEY?.trim(),
    ...secrets.map((s) => s?.trim()),
  ].filter((value): value is string => Boolean(value && value.length > 0));

  for (const target of redactTargets) {
    message = message.split(target).join("[REDACTED]");
  }

  message = message.replace(POSTGRES_URL_ANYWHERE_RE, "[REDACTED_DB_URL]");
  message = message.replace(/[\r\n\t]+/g, " ").trim();

  if (message.length > MAX_ERROR_MESSAGE_LENGTH) {
    return message.slice(0, MAX_ERROR_MESSAGE_LENGTH);
  }
  return message || "Unknown persistence error";
}

export function logPersistenceWarning(scope: string, err: unknown): void {
  console.warn(`[neon:${scope}] ${sanitizePersistenceError(err)}`);
}
