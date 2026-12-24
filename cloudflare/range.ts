/** Static assets ignore Range, and Safari refuses to play a video without it. Our largest video is 14 MB, so it fits in memory. */
export async function applyRange(request: Request, asset: Response): Promise<Response> {
  if (asset.status !== 200) return asset;
  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  const wanted = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range")?.trim() ?? "");
  const ifRange = request.headers.get("if-range");
  if (request.method !== "GET" || !wanted || (!wanted[1] && !wanted[2]) || (ifRange && ifRange !== asset.headers.get("etag"))) {
    return new Response(asset.body, { status: 200, headers });
  }

  const bytes = await asset.arrayBuffer();
  const size = bytes.byteLength;
  const start = wanted[1] ? Number(wanted[1]) : Math.max(0, size - Number(wanted[2]));
  const end = wanted[1] && wanted[2] ? Math.min(Number(wanted[2]), size - 1) : size - 1;
  if (start > end) {
    headers.delete("content-length");
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(new Uint8Array(bytes, start, end - start + 1), { status: 206, headers });
}
