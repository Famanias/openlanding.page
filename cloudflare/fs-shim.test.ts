import path from "node:path";
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, withFiles } from "./fs-shim";

const file = (name: string) => path.join(process.cwd(), "public", "copy", name);

describe("fs-shim", () => {
  it("answers only for files loaded by this request", () => {
    withFiles(new Map([["copy/a.md", "hello"], ["copy/missing.md", null]]), () => {
      expect(existsSync(file("a.md"))).toBe(true);
      expect(readFileSync(file("a.md"))).toBe("hello");
      expect(existsSync(file("missing.md"))).toBe(false);
      expect(() => readFileSync(file("missing.md"))).toThrow(/ENOENT/);
      expect(() => existsSync(file("never-loaded.md"))).toThrow(/not loaded/);
    });
    expect(() => existsSync(file("a.md"))).toThrow(/not loaded/);
  });
});
