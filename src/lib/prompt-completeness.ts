import type { TemplateSlug } from "../app/(index)/data/templates";
import { extractTemplateSections } from "./webflow/manifest";

export const SHORT_PROMPT_SLUGS = [
  "glyphwork",
  "mizunowa",
  "arcsignal",
  "aurel",
  "tessera",
  "corbel",
  "forum",
  "postmark",
  "holloway",
  "zeno",
  "albedo",
  "asagiri",
  "penumbra",
  "kairok",
  "celestial-horizon",
  "coursegrade",
  "orbitbeyond",
  "solstice",
  "talus",
  "bloom-decay",
  "kirigami",
  "solway",
  "weft",
  "thelastlight",
  "serraform",
  "dither-city",
  "surface08",
  "poppypatch",
  "stillwater",
  "handoff",
  "nightline",
  "vector",
  "daymark",
  "alpine-reel",
  "waypoint",
  "trace",
  "mercer",
  "pitchlane",
  "openhouse",
] as const satisfies readonly TemplateSlug[];

export interface PromptValidationResult {
  ok: boolean;
  charCount: number;
  sectionCount: number;
  errors: string[];
}

const MIN_PROMPT_LENGTH = 4000;
const MIN_SECTION_COUNT = 3;

const REQUIRED_HEADINGS: ReadonlyArray<{ label: string; pattern: RegExp }> = [
  { label: "Brand", pattern: /\bbrand\b/i },
  { label: "Layout", pattern: /\blayout\b/i },
  { label: "Sections", pattern: /\bsections\b/i },
  { label: "Interactive Mechanics", pattern: /\b(?:interactive\s+mechanics?|mechanic)\b/i },
  { label: "Motion", pattern: /\bmotion\b/i },
  { label: "Assets / Verification", pattern: /\b(?:verification|assets)\b/i },
];

const PLACEHOLDER_RE = /\b(TBD|TODO|lorem ipsum|placeholder text)\b/gi;
const HEX_COLOR_RE = /(?<![A-Za-z0-9_&#-])#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;

export function normalizeHexColor(hexOrDigits: string): string {
  const cleaned = hexOrDigits.trim().replace(/^#/, "");
  const expanded =
    cleaned.length === 3
      ? cleaned
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : cleaned;
  return `#${expanded.toUpperCase()}`;
}

export function validatePromptCompleteness(params: {
  slug: TemplateSlug;
  markdown: string;
  allowedHexes: Set<string>;
}): PromptValidationResult {
  const { slug, markdown, allowedHexes } = params;
  const errors: string[] = [];
  const charCount = markdown.length;

  if (charCount < MIN_PROMPT_LENGTH) {
    errors.push(
      `Prompt length is ${charCount} chars (minimum ${MIN_PROMPT_LENGTH} required for ${slug}).`,
    );
  }

  const headings = Array.from(markdown.matchAll(/^##\s+(.+)$/gm), (m) => m[1].trim());
  for (const requirement of REQUIRED_HEADINGS) {
    if (!headings.some((heading) => requirement.pattern.test(heading))) {
      errors.push(`Missing required "## ${requirement.label}" heading.`);
    }
  }

  const sections = extractTemplateSections({ promptMarkdown: markdown });
  const sectionCount = sections.length;
  if (sectionCount < MIN_SECTION_COUNT) {
    errors.push(
      `Expected at least ${MIN_SECTION_COUNT} numbered bold sections parsed by extractTemplateSections (got ${sectionCount}).`,
    );
  }

  const placeholderMatches = Array.from(
    new Set(Array.from(markdown.matchAll(PLACEHOLDER_RE), (m) => m[0])),
  );
  if (placeholderMatches.length > 0) {
    errors.push(`Contains banned placeholder wording: ${placeholderMatches.join(", ")}.`);
  }

  const normalizedAllowed = new Set<string>();
  for (const hex of allowedHexes) {
    const trimmed = hex.trim();
    if (/^#?(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(trimmed)) {
      normalizedAllowed.add(normalizeHexColor(trimmed));
    } else if (trimmed.length > 0) {
      normalizedAllowed.add(trimmed.toUpperCase());
    }
  }

  const seenUngrounded = new Set<string>();
  for (const match of markdown.matchAll(HEX_COLOR_RE)) {
    const normalized = normalizeHexColor(match[1]);
    if (!normalizedAllowed.has(normalized) && !seenUngrounded.has(normalized)) {
      seenUngrounded.add(normalized);
      errors.push(
        `Ungrounded hex color ${match[0]} (${normalized}) is not in allowedHexes for ${slug}.`,
      );
    }
  }

  return {
    ok: errors.length === 0,
    charCount,
    sectionCount,
    errors,
  };
}
