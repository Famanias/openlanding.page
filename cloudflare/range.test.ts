import { describe, expect, it } from "vitest";
import { applyRange } from "./range";

const body = Uint8Array.from({ length: 200 }, (_, i) => i);
const ask = (range?: string, extra: Record<string, string> = {}) => applyRange(
  new Request("https://x.test/a.mp4", { headers: { ...(range ? { range } : {}), ...extra } }),
  new Response(body, { headers: { "content-type": "video/mp4", etag: '"v1"' } }),
  200,
);

describe("applyRange", () => {
  it.each([
    ["bytes=0-1", 0, 1],
    ["bytes=100-", 100, 199],
    ["bytes=-50", 150, 199],
    ["bytes=190-999", 190, 199],
    ["bytes=50-149", 50, 149],
    ["bytes=0-", 0, 199],
  ])("serves %s as a partial response", async (range, start, end) => {
    const response = await ask(range);
    expect(response.status).toBe(206);
    expect(response.headers.get("content-range")).toBe(`bytes ${start}-${end}/200`);
    expect(response.headers.get("content-length")).toBe(String(end - start + 1));
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(body.slice(start, end + 1));
  });
  it("refuses a range outside the file", async () => {
    for (const range of ["bytes=200-", "bytes=-0"]) {
      const response = await ask(range);
      expect(response.status, range).toBe(416);
      expect(response.headers.get("content-range")).toBe("bytes */200");
    }
  });
  it("sends the whole file when there is no usable range or the file changed", async () => {
    for (const response of [await ask(), await ask("bytes=-"), await ask("bytes=0-1,5-6"), await ask("bytes=0-1", { "if-range": '"old"' })]) {
      expect(response.status).toBe(200);
      expect(response.headers.get("accept-ranges")).toBe("bytes");
      expect((await response.arrayBuffer()).byteLength).toBe(200);
    }
  });
});
