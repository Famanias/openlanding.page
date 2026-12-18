import { describe, expect, it } from "vitest";
import { COURT_SCHEDULE } from "../data/tournaments";
import { bracketReducer, createInitialBracket, filterSchedule } from "./bracket";

describe("bracketReducer", () => {
  it("advances quarter -> semi -> final -> champion and clears downstream on upstream change", () => {
    let state = createInitialBracket("17u-gold");
    const q1Winner = state.quarters[0][0];
    const q1Alt = state.quarters[0][1];
    const q2Winner = state.quarters[1][0];
    const q3Winner = state.quarters[2][0];

    state = bracketReducer(state, { type: "advance", round: "quarter", matchIndex: 0, team: q1Winner });
    state = bracketReducer(state, { type: "advance", round: "quarter", matchIndex: 1, team: q2Winner });
    state = bracketReducer(state, { type: "advance", round: "semi", matchIndex: 0, team: q1Winner });
    state = bracketReducer(state, { type: "advance", round: "quarter", matchIndex: 2, team: q3Winner });
    state = bracketReducer(state, { type: "advance", round: "semi", matchIndex: 1, team: q3Winner });
    state = bracketReducer(state, { type: "advance", round: "final", matchIndex: 0, team: q1Winner });

    expect(state.champion?.id).toBe(q1Winner.id);

    // Change QF1 winner -> should clear q1Winner from final[0] and champion
    state = bracketReducer(state, { type: "advance", round: "quarter", matchIndex: 0, team: q1Alt });
    expect(state.semis[0][0]?.id).toBe(q1Alt.id);
    expect(state.final[0]).toBeNull();
    expect(state.champion).toBeNull();
  });

  it("resets and switches divisions cleanly", () => {
    let state = createInitialBracket("17u-gold");
    state = bracketReducer(state, {
      type: "advance",
      round: "quarter",
      matchIndex: 0,
      team: state.quarters[0][0],
    });
    state = bracketReducer(state, { type: "reset" });
    expect(state.semis[0][0]).toBeNull();

    state = bracketReducer(state, { type: "switch-division", division: "14u-elite" });
    expect(state.division).toBe("14u-elite");
    expect(state.quarters[0][0].id).toBe("14u-1");
  });

  it("filters court schedule by day and court", () => {
    const satCt1 = filterSchedule(COURT_SCHEDULE, { day: "saturday", court: "CT-01", division: "all" });
    expect(satCt1).toHaveLength(1);
    expect(satCt1[0]?.id).toBe("game-101");
  });
});
