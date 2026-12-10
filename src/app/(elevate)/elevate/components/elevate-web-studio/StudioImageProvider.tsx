'use client';

import React, { createContext, useContext } from 'react';
import type { StudioImageSlotId } from '../../data/studioImages';

export type LocalStudioImageOverrides = Partial<Record<StudioImageSlotId, string>>;

const StudioImageContext = createContext<LocalStudioImageOverrides>({});

export function StudioImageProvider({
  overrides,
  children,
}: {
  overrides: LocalStudioImageOverrides;
  children: React.ReactNode;
}) {
  return (
    <StudioImageContext.Provider value={overrides}>
      {children}
    </StudioImageContext.Provider>
  );
}

export function useStudioImageOverrides(): LocalStudioImageOverrides {
  return useContext(StudioImageContext);
}
