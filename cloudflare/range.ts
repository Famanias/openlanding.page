import { nativePipe } from "./pipe";

type ByteReader = ReadableStreamBYOBReader & {
  /** Workers runtime only: fills the whole buffer in one call, which costs far less CPU than many small reads. */
  readAtLeast?(min: number, view: Uint8Array): Promise<ReadableStreamReadResult<Uint8Array>>;
};
const BLOCK = 1024 * 1024;

async function readBlock(reader: ByteReader, size: number): Promise<Uint8Array | null> {
  const view = new Uint8Array(size);
  const { value } = await (reader.readAtLeast ? reader.readAtLeast(size, view) : reader.read(view));
  return value && value.byteLength > 0 ? value : null;
}

async function skip(reader: ByteReader, count: number): Promise<void> {
  for (let left = count; left > 0;) {
    const block = await readBlock(reader, Math.min(left, BLOCK));
    if (!block) throw new Error("The file ended early.");
    left -= block.byteLength;
  }
}

/** The end of the file: sent on by the runtime itself, without passing through our code. */
async function tail(body: ReadableStream<Uint8Array>, start: number, length: number): Promise<ReadableStream<Uint8Array>> {
  if (start === 0) return body;
  const reader = body.getReader({ mode: "byob" }) as ByteReader;
  await skip(reader, start);
  reader.releaseLock();
  const { readable, writable } = nativePipe(length);
  // Fails only when the visitor stops watching.
  body.pipeTo(writable).catch(() => {});
  return readable;
}

async function middle(body: ReadableStream<Uint8Array>, start: number, length: number): Promise<ReadableStream<Uint8Array>> {
  const reader = body.getReader({ mode: "byob" }) as ByteReader;
  await skip(reader, start);
  const { readable, writable } = nativePipe(length);
  const send = async () => {
    const writer = writable.getWriter();
    for (let left = length; left > 0;) {
      const block = await readBlock(reader, Math.min(left, BLOCK));
      if (!block) return writer.abort(new Error("The file ended early."));
      left -= block.byteLength;
      await writer.write(block);
    }
    await writer.close();
  };
  // Fails only when the visitor stops watching.
  send().catch(() => {}).finally(() => reader.cancel().catch(() => {}));
  return readable;
}

/** Static assets ignore Range, and Safari refuses to play a video without it. They also arrive here without their size. */
export async function applyRange(request: Request, asset: Response, size: number): Promise<Response> {
  if (asset.status !== 200) return asset;
  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  const wanted = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range")?.trim() ?? "");
  const ifRange = request.headers.get("if-range");
  if (
    request.method !== "GET" || !asset.body || !size || !wanted || (!wanted[1] && !wanted[2]) ||
    (ifRange && ifRange !== asset.headers.get("etag"))
  ) {
    return new Response(asset.body, { status: 200, headers });
  }

  const start = wanted[1] ? Number(wanted[1]) : Math.max(0, size - Number(wanted[2]));
  const end = wanted[1] && wanted[2] ? Math.min(Number(wanted[2]), size - 1) : size - 1;
  if (start > end) {
    await asset.body.cancel();
    headers.delete("content-length");
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  const send = end === size - 1 ? tail : middle;
  return new Response(await send(asset.body, start, end - start + 1), { status: 206, headers });
}
