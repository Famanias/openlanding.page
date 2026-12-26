export type IncidentId = "null-guard" | "conn-pool" | "retry-storm" | "schema-drift";

export type CircuitState = "healthy" | "tripped" | "reproducing" | "patching" | "verifying" | "ready";

export interface IncidentSpec {
  id: IncidentId;
  bay: string;
  label: string;
  service: string;
  errorTitle: string;
  fileLine: string;
  commit: string;
  removedLine: string;
  addedLine: string;
  sandboxSummary: string;
  healSeconds: string;
  traceSteps: [string, string, string];
}

export const INCIDENTS: readonly IncidentSpec[] = [
  {
    id: "null-guard",
    bay: "CKT-A",
    label: "Null Guard",
    service: "checkout-api",
    errorTitle: "TypeError: Cannot read properties of null (reading 'rate')",
    fileLine: "src/billing/tax.ts:84",
    commit: "8f3a91c",
    removedLine: "- const total = subtotal * (1 + region.taxRate);",
    addedLine: "+ const total = subtotal * (1 + (region?.taxRate ?? 0));",
    sandboxSummary: "42/42 passing · 0 regressions",
    healSeconds: "11.4s",
    traceSteps: [
      "Replayed failing POST /v2/invoices payload in isolated sandbox",
      "Isolated null region object introduced in commit 8f3a91c",
      "Verified fallback tax guard across 42 billing suites",
    ],
  },
  {
    id: "conn-pool",
    bay: "CKT-B",
    label: "Pool Leak",
    service: "ledger-worker",
    errorTitle: "PoolExhaustedError: 64/64 connections leased > 30s",
    fileLine: "src/db/tx.ts:119",
    commit: "4c19d0e",
    removedLine: "- if (!ok) return retryLater(job);",
    addedLine: "+ if (!ok) { client.release(); return retryLater(job); }",
    sandboxSummary: "31/31 passing · 0 open handles",
    healSeconds: "14.8s",
    traceSteps: [
      "Captured live heap & socket handle dump from worker-04",
      "Traced early return skipping client.release() on retry branch",
      "Stress-tested 1,000 aborted jobs — pool stayed under 4 active",
    ],
  },
  {
    id: "retry-storm",
    bay: "CKT-C",
    label: "Retry Storm",
    service: "webhook-edge",
    errorTitle: "HTTP 429 cascade: 18,400 req/min against stripe-hooks",
    fileLine: "src/hooks/dispatch.ts:52",
    commit: "a07b221",
    removedLine: "- await sleep(200);",
    addedLine: "+ await sleep(Math.min(30_000, 200 * 2 ** attempt) + jitter());",
    sandboxSummary: "27/27 passing · p99 18ms",
    healSeconds: "9.2s",
    traceSteps: [
      "Detected synchronized 200ms retry loop saturating egress",
      "Added capped exponential backoff with decorrelated jitter",
      "Replayed 429 burst fixture — outbound rate dropped 94%",
    ],
  },
  {
    id: "schema-drift",
    bay: "CKT-D",
    label: "Schema Drift",
    service: "sync-ingest",
    errorTitle: "ZodError: expected string at payload.currency, received number",
    fileLine: "src/ingest/normalize.ts:37",
    commit: "e92f54a",
    removedLine: "- currency: z.string().length(3),",
    addedLine: "+ currency: z.coerce.string().trim().toUpperCase(),",
    sandboxSummary: "58/58 passing · 0 DLQ drops",
    healSeconds: "12.6s",
    traceSteps: [
      "Sampled 12 rejected partner webhooks from dead-letter queue",
      "Coerced numeric ISO-4217 codes cleanly without breaking strings",
      "Re-ran full contract matrix — 58/58 partner payloads green",
    ],
  },
] as const;

export function getIncident(id: IncidentId): IncidentSpec {
  const found = INCIDENTS.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown incident: ${id}`);
  return found;
}

export function nextStepState(state: CircuitState): CircuitState {
  switch (state) {
    case "tripped":
      return "reproducing";
    case "reproducing":
      return "patching";
    case "patching":
      return "verifying";
    case "verifying":
      return "ready";
    default:
      return state;
  }
}

export function completedStepCount(state: CircuitState): number {
  switch (state) {
    case "reproducing":
      return 1;
    case "patching":
      return 2;
    case "verifying":
    case "ready":
      return 3;
    default:
      return 0;
  }
}
