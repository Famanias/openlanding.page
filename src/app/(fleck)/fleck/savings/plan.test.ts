import { describe, expect, it } from "vitest";
import { duration, emailProblem, GOALS, plan, STEPS } from "./plan";

describe("savings plan", () => {
  it("buys the boat with 2,480 round-ups in two years and three months", () => {
    const boat = plan(1240, 1);
    expect(boat.dots).toBe(2480);
    expect(duration(boat.months)).toBe("2 years, 3 months");
  });

  it("gets there sooner with bigger round-ups", () => {
    for (const goal of GOALS) {
      const months = STEPS.map((step) => plan(goal.price, step).months);
      expect([...months].sort((a, b) => b - a)).toEqual(months);
      expect(new Set(months).size).toBe(STEPS.length);
    }
  });

  it("writes durations the way people say them", () => {
    expect(duration(1)).toBe("1 month");
    expect(duration(12)).toBe("1 year");
    expect(duration(13)).toBe("1 year, 1 month");
  });

  it("says what is wrong with an email", () => {
    expect(emailProblem(" ")).toBe("Add your email first.");
    expect(emailProblem("sam@")).toContain("missing something");
    expect(emailProblem(" sam@example.com ")).toBeNull();
  });
});
