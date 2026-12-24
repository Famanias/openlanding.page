import http from "node:http";
import type { AddressInfo } from "node:net";
import { NextRequest } from "next/server";
import { handleDownloadTrack, MemoryDownloadStore } from "../../src/lib/downloads";
import { publicCountsHeaders } from "../../src/lib/votes/http";

const COUNTS = /^\/api\/(votes|downloads)(\?|$)/;
const ACTION = /^\/api\/(votes|downloads)\/([^/?]+)/;

/**
 * Sits between the browser and the real server like a CDN: counts are cached by full URL until `expire()`.
 * Votes and download tracking wait `delay` ms, then reach the server unless `fail` is set. The app never counts downloads on localhost,
 * so those requests run the real tracking code here, against `downloads`.
 */
export async function startSharedCache(target: string, downloadSlug: string) {
  const downloads = new MemoryDownloadStore();
  const cached = new Map<string, { headers: http.OutgoingHttpHeaders; body: Buffer }>();
  const state: { delay: number; fail?: "refused" | "dropped" } = { delay: 0 };

  async function answer(request: http.IncomingMessage, body: Buffer) {
    const url = request.url ?? "/";
    const [, kind, slug] = ACTION.exec(url) ?? [];
    const acts = kind !== undefined && (request.method === "POST" || request.method === "DELETE");
    if (acts) await new Promise((resolve) => setTimeout(resolve, state.delay));
    if (acts && state.fail === "dropped") return null;
    if (acts && state.fail === "refused") return { status: 429, headers: { "content-type": "application/json" }, body: Buffer.from('{"error":"Refused by the test."}') };
    if (kind === "downloads") {
      if (!acts) return { status: 200, headers: { "content-type": "text/html" }, body: Buffer.from("<!DOCTYPE html>") };
      const origin = `http://${request.headers.host}`;
      const tracked = await handleDownloadTrack(
        new NextRequest(origin + url, { method: "POST", headers: { origin: request.headers.origin ?? "" } }),
        slug, new Set([downloadSlug]), downloads, "shared-cache-test-secret",
      );
      return { status: tracked.status, headers: { "set-cookie": tracked.headers.getSetCookie() }, body: Buffer.from(await tracked.arrayBuffer()) };
    }
    if (/^\/api\/downloads(\?|$)/.test(url)) {
      return { status: 200, headers: { ...publicCountsHeaders }, body: Buffer.from(JSON.stringify(await downloads.counts([downloadSlug]))) };
    }
    return new Promise<{ status: number; headers: http.OutgoingHttpHeaders; body: Buffer }>((resolve, reject) => {
      const headers = { ...request.headers, "accept-encoding": "identity", ...(request.headers.origin ? { origin: target } : {}) };
      http.request(target + url, { method: request.method, headers }, (upstream) => {
        const parts: Buffer[] = [];
        upstream.on("data", (part: Buffer) => parts.push(part));
        upstream.on("end", () => resolve({ status: upstream.statusCode ?? 502, headers: upstream.headers, body: Buffer.concat(parts) }));
      }).on("error", reject).end(body);
    });
  }

  const server = http.createServer(async (request, response) => {
    const parts: Buffer[] = [];
    for await (const part of request) parts.push(part as Buffer);
    const url = request.url ?? "/";
    const hit = cached.get(url);
    const result = hit ? { status: 200, ...hit } : await answer(request, Buffer.concat(parts));
    if (!result) { request.socket.destroy(); return; }
    const { status, headers, body } = result;
    if (COUNTS.test(url) && status === 200) cached.set(url, { headers, body });
    delete headers["transfer-encoding"];
    response.writeHead(status, headers).end(body);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return {
    port: (server.address() as AddressInfo).port,
    state,
    downloads,
    /** Every copy cached under a personal `?v=` URL. */
    freshCopies: () => [...cached].filter(([url]) => url.includes("?v=")).map(([, { body }]) => JSON.parse(body.toString())),
    expire: () => cached.clear(),
    close: () => { server.closeAllConnections(); server.close(); },
  };
}
