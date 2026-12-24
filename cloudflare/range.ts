import { nativePipe } from "./pipe";

/** The build also stores each video in pieces of this size, so a jump into a long video reads only what it sends. */
export const PIECE_BYTES = 512 * 1024;

/** Static assets ignore Range, and Safari refuses to play a video without it. They also arrive here without their size. */
export async function applyRange(
  request: Request, asset: Response, size: number, piece: (index: number) => Promise<Response>,
): Promise<Response> {
  if (asset.status !== 200) return asset;
  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  const wanted = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range")?.trim() ?? "");
  const ifRange = request.headers.get("if-range");
  if (request.method !== "GET" || !wanted || (!wanted[1] && !wanted[2]) || (ifRange && ifRange !== asset.headers.get("etag"))) {
    return new Response(asset.body, { status: 200, headers });
  }

  const start = wanted[1] ? Number(wanted[1]) : Math.max(0, size - Number(wanted[2]));
  const end = wanted[1] && wanted[2] ? Math.min(Number(wanted[2]), size - 1) : size - 1;
  if (start > end) {
    await asset.body?.cancel();
    headers.delete("content-length");
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  if (start === 0 && end === size - 1) return new Response(asset.body, { status: 206, headers });

  await asset.body?.cancel();
  const { readable, writable } = nativePipe(end - start + 1);
  const send = async () => {
    for (let at = start; at <= end;) {
      const index = Math.floor(at / PIECE_BYTES);
      const from = at - index * PIECE_BYTES;
      const to = Math.min(PIECE_BYTES, end + 1 - index * PIECE_BYTES);
      const response = await piece(index);
      if (!response.ok || !response.body) throw new Error(`Video piece ${index} is missing.`);
      if (from === 0 && to === Math.min(PIECE_BYTES, size - index * PIECE_BYTES)) {
        await response.body.pipeTo(writable, { preventClose: true });
      } else {
        const writer = writable.getWriter();
        await writer.write(new Uint8Array(await response.arrayBuffer(), from, to - from));
        writer.releaseLock();
      }
      at = index * PIECE_BYTES + to;
    }
    await writable.close();
  };
  // A visitor who stops watching ends up here too; a cut-off body is all the browser can be told by now.
  send().catch(error => writable.abort(error).catch(() => {}));
  return new Response(readable, { status: 206, headers });
}
