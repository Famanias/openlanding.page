import { expect, it } from "vitest";
import fs, { existsSync, readFileSync } from "./fs-shim";

it("never pretends that a file is missing", () => {
  for (const read of [existsSync, readFileSync, fs.existsSync, fs.readFileSync]) expect(() => read("copy/a.md")).toThrow(/no disk: copy\/a\.md/);
});
