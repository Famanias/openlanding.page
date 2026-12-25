import { describe, expect, it } from "vitest";
import { applyRange, PIECE_BYTES } from "./range";

const SIZE = PIECE_BYTES * 2 + 100;
const body = Uint8Array.from({ length: SIZE }, (_, i) => (i * 7 + (i >> 9)) % 256);
const pieces: number[] = [];
const ask = (range?: string, extra: Record<string, string> = {}) => applyRange(
  new Request("https://x.test/a.mp4", { headers: { ...(range ? { range } : {}), ...extra } }),
  new Response(body, { headers: { "content-type": "video/mp4", etag: '"v1"' } }),
  SIZE,
  async index => {
    pieces.push(index);
    return new Response(body.slice(index * PIECE_BYTES, (index + 1) * PIECE_BYTES));
  },
);

describe("applyRange", () => {
  it.each([
    ["bytes=0-1", 0, 1, [0]],
    ["bytes=0-", 0, SIZE - 1, []],
    ["bytes=100-", 100, SIZE - 1, [0, 1, 2]],
    ["bytes=-50", SIZE - 50, SIZE - 1, [2]],
    [`bytes=${PIECE_BYTES}-`, PIECE_BYTES, SIZE - 1, [1, 2]],
    [`bytes=${PIECE_BYTES - 1}-${PIECE_BYTES}`, PIECE_BYTES - 1, PIECE_BYTES, [0, 1]],
    [`bytes=${SIZE - 1}-${SIZE * 2}`, SIZE - 1, SIZE - 1, [2]],
  ])("serves %s and reads only the pieces it needs", async (range, start, end, used) => {
    pieces.length = 0;
    const response = await ask(range);
    expect(response.status).toBe(206);
    expect(response.headers.get("content-range")).toBe(`bytes ${start}-${end}/${SIZE}`);
    expect(response.headers.get("content-length")).toBe(String(end - start + 1));
    expect(Buffer.from(await response.arrayBuffer()).equals(Buffer.from(body.slice(start, end + 1)))).toBe(true);
    expect(pieces).toEqual(used);
  });
  it("refuses a range outside the file", async () => {
    for (const range of [`bytes=${SIZE}-`, "bytes=-0"]) {
      const response = await ask(range);
      expect(response.status, range).toBe(416);
      expect(response.headers.get("content-range")).toBe(`bytes */${SIZE}`);
    }
  });
  it("sends the whole file when there is no usable range or the file changed", async () => {
    for (const response of [await ask(), await ask("bytes=-"), await ask("bytes=0-1,5-6"), await ask("bytes=0-1", { "if-range": '"old"' })]) {
      expect(response.status).toBe(200);
      expect(response.headers.get("accept-ranges")).toBe("bytes");
      expect((await response.arrayBuffer()).byteLength).toBe(SIZE);
    }
  });
});
