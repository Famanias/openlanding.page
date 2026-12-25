"use client";

import { createContext, useCallback, useContext, useMemo, useReducer, useState, type ReactNode } from "react";
import type { LoanType } from "../calculator/loan";
import { GOALS, RANGES } from "./options";
import { INITIAL_QUIZ, quizReducer, type QuizAction, type QuizState } from "./quizState";

type Audit = {
  quiz: QuizState;
  dispatch: (action: QuizAction) => void;
  loan: LoanType;
  setLoan: (loan: LoanType) => void;
  score: number;
  setScore: (score: number) => void;
};

const AuditContext = createContext<Audit | null>(null);

/** Carries quiz answers down the page: the goal and score range set the calculator, the items mark the challenge grid. */
export function AuditProvider({ children }: { children: ReactNode }) {
  const [quiz, send] = useReducer(quizReducer, INITIAL_QUIZ);
  const [loan, setLoan] = useState<LoanType>("mortgage");
  const [score, setScore] = useState(630);

  const dispatch = useCallback((action: QuizAction) => {
    send(action);
    if (action.type === "goal") {
      const next = GOALS.find((g) => g.id === action.value)?.loan;
      if (next) setLoan(next);
    }
    if (action.type === "range") {
      const next = RANGES.find((r) => r.id === action.value)?.score;
      if (next) setScore(next);
    }
  }, []);

  const value = useMemo(() => ({ quiz, dispatch, loan, setLoan, score, setScore }), [quiz, dispatch, loan, score]);
  return <AuditContext.Provider value={value}>{children}</AuditContext.Provider>;
}

export function useAudit(): Audit {
  const audit = useContext(AuditContext);
  if (!audit) throw new Error("useAudit must be used inside AuditProvider");
  return audit;
}
