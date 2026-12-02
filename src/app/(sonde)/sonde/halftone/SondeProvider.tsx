"use client";

import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from "react";
import {
  INITIAL_SONDE_STATE,
  sondeReducer,
  type SondeAction,
  type SondeState,
} from "./channels";

type SondeContextValue = {
  state: SondeState;
  dispatch: Dispatch<SondeAction>;
};

const SondeContext = createContext<SondeContextValue | null>(null);

export function SondeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(sondeReducer, INITIAL_SONDE_STATE);
  return <SondeContext.Provider value={{ state, dispatch }}>{children}</SondeContext.Provider>;
}

export function useSonde(): SondeContextValue {
  const ctx = useContext(SondeContext);
  if (!ctx) {
    throw new Error("useSonde must be used within a SondeProvider");
  }
  return ctx;
}
