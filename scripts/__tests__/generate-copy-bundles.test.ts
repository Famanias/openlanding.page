import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { generateCopyBundles } from "../generate-copy-bundles";

describe("generate-copy-bundles", () => {
  it("generates prompt files without creating legacy slug.md source bundles", () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "copy-bundles-test-"));
    try {
      generateCopyBundles(tempDir, ["orrery", "keytu", "koji"]);

      for (const slug of ["orrery", "keytu", "koji"]) {
        const bundlePath = path.join(tempDir, `${slug}.md`);
        const promptPath = path.join(tempDir, `${slug}-prompt.md`);

        expect(fs.existsSync(bundlePath)).toBe(false);
        expect(fs.existsSync(promptPath)).toBe(true);

        const promptContent = fs.readFileSync(promptPath, "utf8");
        expect(promptContent).toContain("# Prompt:");
        expect(promptContent.length).toBeGreaterThan(100);
      }
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });
});
