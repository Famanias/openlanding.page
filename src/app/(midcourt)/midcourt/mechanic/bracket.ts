import {
  INITIAL_BRACKET_TEAMS,
  type BracketTeam,
  type DivisionId,
  type ScheduleGame,
} from "../data/tournaments";

export interface BracketState {
  division: DivisionId;
  quarters: [BracketTeam, BracketTeam][];
  semis: [BracketTeam | null, BracketTeam | null][];
  final: [BracketTeam | null, BracketTeam | null];
  champion: BracketTeam | null;
}

export type BracketAction =
  | { type: "switch-division"; division: DivisionId }
  | { type: "advance"; round: "quarter" | "semi" | "final"; matchIndex: number; team: BracketTeam }
  | { type: "reset" };

export function createInitialBracket(division: DivisionId): BracketState {
  const quarters = INITIAL_BRACKET_TEAMS[division].map(
    ([a, b]) => [a, b] as [BracketTeam, BracketTeam]
  );
  return {
    division,
    quarters,
    semis: [
      [null, null],
      [null, null],
    ],
    final: [null, null],
    champion: null,
  };
}

export function bracketReducer(state: BracketState, action: BracketAction): BracketState {
  if (action.type === "switch-division") {
    return createInitialBracket(action.division);
  }
  if (action.type === "reset") {
    return createInitialBracket(state.division);
  }

  if (action.round === "quarter") {
    const semiIndex = Math.floor(action.matchIndex / 2);
    const semiSlot = action.matchIndex % 2;
    const prevSemiTeam = state.semis[semiIndex]?.[semiSlot] ?? null;

    const nextSemis: [BracketTeam | null, BracketTeam | null][] = state.semis.map((pair, idx) => {
      if (idx !== semiIndex) return pair;
      return semiSlot === 0 ? [action.team, pair[1]] : [pair[0], action.team];
    });

    const clearedId = prevSemiTeam && prevSemiTeam.id !== action.team.id ? prevSemiTeam.id : null;
    const nextFinal: [BracketTeam | null, BracketTeam | null] = [
      state.final[0]?.id === clearedId ? null : state.final[0],
      state.final[1]?.id === clearedId ? null : state.final[1],
    ];
    const nextChampion = state.champion?.id === clearedId ? null : state.champion;

    return {
      ...state,
      semis: nextSemis,
      final: nextFinal,
      champion: nextChampion,
    };
  }

  if (action.round === "semi") {
    const finalSlot = action.matchIndex;
    const prevFinalTeam = state.final[finalSlot] ?? null;
    const nextFinal: [BracketTeam | null, BracketTeam | null] =
      finalSlot === 0 ? [action.team, state.final[1]] : [state.final[0], action.team];

    const clearedId = prevFinalTeam && prevFinalTeam.id !== action.team.id ? prevFinalTeam.id : null;
    const nextChampion = state.champion?.id === clearedId ? null : state.champion;

    return {
      ...state,
      final: nextFinal,
      champion: nextChampion,
    };
  }

  return {
    ...state,
    champion: action.team,
  };
}

export function filterSchedule(
  games: readonly ScheduleGame[],
  filters: {
    day: "all" | "saturday" | "sunday";
    court: "all" | ScheduleGame["court"];
    division: "all" | DivisionId;
  }
): ScheduleGame[] {
  return games.filter((game) => {
    if (filters.day !== "all" && game.day !== filters.day) return false;
    if (filters.court !== "all" && game.court !== filters.court) return false;
    if (filters.division !== "all" && game.division !== filters.division) return false;
    return true;
  });
}
