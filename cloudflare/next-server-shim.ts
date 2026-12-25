import { waitUntil } from "cloudflare:workers";

// The API handlers need only these four names, so the Worker leaves the rest of the Next.js server out.
export { NextRequest } from "next/dist/server/web/spec-extension/request";
export { NextResponse } from "next/dist/server/web/spec-extension/response";

export async function connection(): Promise<void> {}

export function after(task: () => unknown): void {
  waitUntil(Promise.resolve().then(task));
}
