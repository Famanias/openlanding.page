import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  extractTemplateFacts,
  loadAllowedHexes,
} from "../../scripts/extract-prompt-facts";
import { SHORT_PROMPT_SLUGS, validatePromptCompleteness } from "./prompt-completeness";

function buildValidPrompt(overrides?: { body?: string }): string {
  const base = [
    '# Prompt: rebuild "Example"',
    "",
    "## Brand & Tokens",
    "Palette: `#FFFFFF`, `#000000`, and short hex `#abc`. See [top](#top) and https://example.com/guide#123.",
    "## Layout & Architecture",
    "Container 1200px with responsive single-column mobile layout.",
    "## Sections",
    "1. **Hero** — Full-viewport entry with primary heading and CTA.",
    "2. **System** — Interactive stage with live state readout.",
    "3. **Footer** — Colophon and keyboard-accessible links.",
    "## Interactive Mechanics & Logic",
    "Deterministic state machine with pure client-side validation (no network request).",
    "## Motion & Fallbacks",
    "Reduced motion disables transforms while preserving immediate readability.",
    "## Assets, Structure & Verification",
    "Run vitest, eslint, and Playwright suites to verify all interactions.",
    overrides?.body ?? "",
  ].join("\n\n");

  return base.padEnd(4100, " detail");
}

describe("validatePromptCompleteness", () => {
  it("pins all 39 short-prompt slugs", () => {
    expect(SHORT_PROMPT_SLUGS).toHaveLength(39);
  });

  it("rejects short stubs and missing numbered sections", () => {
    const res = validatePromptCompleteness({
      slug: "glyphwork",
      markdown: "# Rebuild Prompt: GLYPHWORK\n\nShort stub.",
      allowedHexes: new Set(["#000000", "#FFFFFF"]),
    });
    expect(res.ok).toBe(false);
    expect(res.errors).toEqual(
      expect.arrayContaining([
        expect.stringContaining("length"),
        expect.stringContaining("numbered bold sections"),
      ]),
    );
  });

  it("rejects placeholder wording and ungrounded hex codes", () => {
    const richBody = [
      "# Prompt: rebuild \"Example\"",
      "",
      "## Brand & Tokens",
      "Palette: `#123456`.",
      "## Layout & Architecture",
      "Container 1200px.",
      "## Sections",
      "1. **Hero** — Full-viewport entry.",
      "2. **System** — Interactive stage.",
      "3. **Footer** — Colophon.",
      "## Interactive Mechanics & Logic",
      "TBD validation.",
      "## Motion & Fallbacks",
      "Reduced motion safe.",
      "## Assets, Structure & Verification",
      "Run npm test.",
    ]
      .join("\n\n")
      .padEnd(4100, " detail");

    const res = validatePromptCompleteness({
      slug: "glyphwork",
      markdown: richBody,
      allowedHexes: new Set(["#FFFFFF"]),
    });
    expect(res.ok).toBe(false);
    expect(res.errors).toEqual(
      expect.arrayContaining([
        expect.stringContaining("placeholder"),
        expect.stringContaining("#123456"),
      ]),
    );
  });

  it("accepts a complete prompt and normalizes 3-digit hexes while ignoring anchors", () => {
    const res = validatePromptCompleteness({
      slug: "glyphwork",
      markdown: buildValidPrompt(),
      allowedHexes: new Set(["#FFFFFF", "#000000", "#AABBCC"]),
    });
    expect(res.ok).toBe(true);
    expect(res.errors).toEqual([]);
    expect(res.sectionCount).toBe(3);
    expect(res.charCount).toBeGreaterThanOrEqual(4000);
  });

  it("uniformly requires at least 3 numbered bold sections", () => {
    const twoSectionPrompt = [
      '# Prompt: rebuild "Surface08"',
      "## Brand & Tokens",
      "Palette `#FFFFFF`.",
      "## Layout & Architecture",
      "Full-bleed canvas.",
      "## Sections",
      "1. **Stage** — WebGL canvas.",
      "2. **HUD** — Controls.",
      "## Interactive Mechanics & Logic",
      "Pure uniforms.",
      "## Motion & Fallbacks",
      "Reduced motion safe.",
      "## Assets, Structure & Verification",
      "Run npm test.",
    ]
      .join("\n\n")
      .padEnd(4100, " detail");

    const res = validatePromptCompleteness({
      slug: "surface08",
      markdown: twoSectionPrompt,
      allowedHexes: new Set(["#FFFFFF"]),
    });
    expect(res.ok).toBe(false);
    expect(res.sectionCount).toBe(2);
    expect(res.errors).toEqual(
      expect.arrayContaining([expect.stringContaining("numbered bold sections")]),
    );
  });

  it("rejects ungrounded 3-digit hex codes", () => {
    const res = validatePromptCompleteness({
      slug: "glyphwork",
      markdown: buildValidPrompt({ body: "Invalid accent #f0a." }),
      allowedHexes: new Set(["#FFFFFF", "#000000", "#AABBCC"]),
    });
    expect(res.ok).toBe(false);
    expect(res.errors).toEqual(
      expect.arrayContaining([expect.stringContaining("#FF00AA")]),
    );
  });
});

describe("extractTemplateFacts", () => {
  it("extracts glyphwork files, tokens, fonts, and allowed hexes", () => {
    const facts = extractTemplateFacts("glyphwork");
    expect(facts.files).toHaveLength(21);
    expect(facts.allowedHexes).toEqual(loadAllowedHexes("glyphwork"));
    expect(facts.allowedHexes.has("#F7F7F0")).toBe(true);
    expect(facts.allowedHexes.has("#F02F83")).toBe(true);
    expect(facts.fonts.fontFaces.some((f) => f.family === "GlyphworkVariable")).toBe(true);
    expect(facts.cssTokensAndKeyframes.customProperties.some((p) => p.name === "--gw-milk")).toBe(
      true,
    );
    expect(facts.tests.e2e).toContain("tests/e2e/glyphwork.spec.ts");
  });

  it("extracts Three.js 0xRRGGBB literals into allowedHexes", () => {
    const facts = extractTemplateFacts("vector");
    expect(facts.palette.threeHexes).toContain("#51F6D3");
    expect(facts.allowedHexes.has("#51F6D3")).toBe(true);
  });

  it("extracts facts cleanly for all 39 short-prompt slugs", () => {
    for (const slug of SHORT_PROMPT_SLUGS) {
      const facts = extractTemplateFacts(slug);
      expect(facts.slug).toBe(slug);
      expect(facts.files.length).toBeGreaterThan(0);
      expect(facts.allowedHexes.size).toBeGreaterThan(0);
    }
  });
});

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const BATCH_1_SLUGS = [
  "asagiri",
  "celestial-horizon",
  "solstice",
  "bloom-decay",
  "kirigami",
  "thelastlight",
  "dither-city",
  "surface08",
] as const;

describe("Batch 1 prompt completeness", () => {
  it.each(BATCH_1_SLUGS)(
    "validates enriched PROMPT.md for %s",
    (slug) => {
      const promptPath = path.join(REPO_ROOT, "src", "app", `(${slug})`, slug, "PROMPT.md");
      const markdown = fs.readFileSync(promptPath, "utf8");
      const allowedHexes = loadAllowedHexes(slug);
      const res = validatePromptCompleteness({ slug, markdown, allowedHexes });
      expect(res.errors).toEqual([]);
      expect(res.ok).toBe(true);
    },
  );
});

const BATCH_2_SLUGS = [
  "mizunowa",
  "aurel",
  "tessera",
  "holloway",
  "albedo",
  "kairok",
  "serraform",
] as const;

describe("Batch 2 prompt completeness", () => {
  it.each(BATCH_2_SLUGS)(
    "validates enriched PROMPT.md for %s",
    (slug) => {
      const promptPath = path.join(REPO_ROOT, "src", "app", `(${slug})`, slug, "PROMPT.md");
      const markdown = fs.readFileSync(promptPath, "utf8");
      const allowedHexes = loadAllowedHexes(slug);
      const res = validatePromptCompleteness({ slug, markdown, allowedHexes });
      expect(res.errors).toEqual([]);
      expect(res.ok).toBe(true);
    },
  );
});

const BATCH_3_SLUGS = [
  "glyphwork",
  "zeno",
  "penumbra",
  "coursegrade",
  "orbitbeyond",
  "solway",
] as const;

describe("Batch 3 prompt completeness", () => {
  it.each(BATCH_3_SLUGS)(
    "validates enriched PROMPT.md for %s",
    (slug) => {
      const promptPath = path.join(REPO_ROOT, "src", "app", `(${slug})`, slug, "PROMPT.md");
      const markdown = fs.readFileSync(promptPath, "utf8");
      const allowedHexes = loadAllowedHexes(slug);
      const res = validatePromptCompleteness({ slug, markdown, allowedHexes });
      expect(res.errors).toEqual([]);
      expect(res.ok).toBe(true);
    },
  );
});

const BATCH_4_SLUGS = [
  "arcsignal",
  "corbel",
  "forum",
  "postmark",
  "talus",
  "weft",
] as const;

describe("Batch 4 prompt completeness", () => {
  it.each(BATCH_4_SLUGS)(
    "validates enriched PROMPT.md for %s",
    (slug) => {
      const promptPath = path.join(REPO_ROOT, "src", "app", `(${slug})`, slug, "PROMPT.md");
      const markdown = fs.readFileSync(promptPath, "utf8");
      const allowedHexes = loadAllowedHexes(slug);
      const res = validatePromptCompleteness({ slug, markdown, allowedHexes });
      expect(res.errors).toEqual([]);
      expect(res.ok).toBe(true);
    },
  );
});

const BATCH_5_SLUGS = [
  "poppypatch",
  "handoff",
  "nightline",
  "daymark",
  "alpine-reel",
  "waypoint",
] as const;

describe("Batch 5 prompt completeness", () => {
  it.each(BATCH_5_SLUGS)(
    "validates enriched PROMPT.md for %s",
    (slug) => {
      const promptPath = path.join(REPO_ROOT, "src", "app", `(${slug})`, slug, "PROMPT.md");
      const markdown = fs.readFileSync(promptPath, "utf8");
      const allowedHexes = loadAllowedHexes(slug);
      const res = validatePromptCompleteness({ slug, markdown, allowedHexes });
      expect(res.errors).toEqual([]);
      expect(res.ok).toBe(true);
    },
  );
});

const BATCH_6_SLUGS = [
  "stillwater",
  "vector",
  "trace",
  "mercer",
  "pitchlane",
  "openhouse",
] as const;

describe("Batch 6 prompt completeness", () => {
  it.each(BATCH_6_SLUGS)(
    "validates enriched PROMPT.md for %s",
    (slug) => {
      const promptPath = path.join(REPO_ROOT, "src", "app", `(${slug})`, slug, "PROMPT.md");
      const markdown = fs.readFileSync(promptPath, "utf8");
      const allowedHexes = loadAllowedHexes(slug);
      const res = validatePromptCompleteness({ slug, markdown, allowedHexes });
      expect(res.errors).toEqual([]);
      expect(res.ok).toBe(true);
    },
  );
});
