import { describe, expect, it } from "vitest";
import { boardAt, PROJECTS, raise } from "./projects";

describe("projects", () => {
  it("only links over https, and labels every link", () => {
    for (const p of PROJECTS) {
      if (p.url) expect(p.url).toMatch(/^https:\/\//);
      expect(Boolean(p.url)).toBe(Boolean(p.label));
      expect(p.credits).toHaveLength(4);
    }
  });
});

describe("boards", () => {
  const n = PROJECTS.length;
  it("gives each project one turn, in order", () => {
    expect(boardAt(0).index).toBe(0);
    expect(boardAt(1).index).toBe(n - 1);
    for (let i = 0; i < n; i++) expect(boardAt((i + 0.5) / n).index).toBe(i);
  });
  it("holds exactly one board fully up in the middle of each turn", () => {
    for (let i = 0; i < n; i++) {
      const p = (i + 0.5) / n;
      expect(PROJECTS.map((_, k) => raise(k, p))).toEqual(PROJECTS.map((_, k) => (k === i ? 1 : 0)));
    }
  });
  it("never leaves the stage empty", () => {
    for (let p = 0; p <= 1; p += 0.002) expect(Math.max(...PROJECTS.map((_, k) => raise(k, p)))).toBeGreaterThan(0.95);
  });
  it("starts and ends with a board up", () => {
    expect(raise(0, 0)).toBe(1);
    expect(raise(n - 1, 1)).toBe(1);
  });
});
