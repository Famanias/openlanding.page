"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { TOURNAMENTS } from "../data/tournaments";

interface TournamentContextValue {
  selectedTournamentId: string;
  setSelectedTournamentId: (id: string) => void;
  selectedSponsorTier: string;
  setSelectedSponsorTier: (tierId: string) => void;
  selectedVendorTier: string;
  setSelectedVendorTier: (tierId: string) => void;
  activeNavHash: string;
  setActiveNavHash: (hash: string) => void;
}

const TournamentContext = createContext<TournamentContextValue | null>(null);

export function TournamentProvider({ children }: { children: ReactNode }) {
  const [selectedTournamentId, setSelectedTournamentId] = useState<string>(
    TOURNAMENTS[0]?.id ?? "foundry-spring-classic"
  );
  const [selectedSponsorTier, setSelectedSponsorTier] = useState<string>("title-court");
  const [selectedVendorTier, setSelectedVendorTier] = useState<string>("food-beverage");
  const [activeNavHash, setActiveNavHash] = useState<string>("#home");

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setActiveNavHash(hash);
    }
  }, []);

  return (
    <TournamentContext.Provider
      value={{
        selectedTournamentId,
        setSelectedTournamentId,
        selectedSponsorTier,
        setSelectedSponsorTier,
        selectedVendorTier,
        setSelectedVendorTier,
        activeNavHash,
        setActiveNavHash,
      }}
    >
      {children}
    </TournamentContext.Provider>
  );
}

export function useTournamentContext(): TournamentContextValue {
  const ctx = useContext(TournamentContext);
  if (!ctx) {
    throw new Error("useTournamentContext must be used inside TournamentProvider");
  }
  return ctx;
}
