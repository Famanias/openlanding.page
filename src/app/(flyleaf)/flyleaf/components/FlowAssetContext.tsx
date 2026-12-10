'use client';

import { createContext, useContext, type ReactNode } from 'react';

export type AvailableFlowAssets = Record<string, boolean>;

const FlowAssetContext = createContext<AvailableFlowAssets>({});

export function FlowAssetProvider({
  availableAssets,
  children,
}: {
  availableAssets: AvailableFlowAssets;
  children: ReactNode;
}) {
  return (
    <FlowAssetContext.Provider value={availableAssets}>
      {children}
    </FlowAssetContext.Provider>
  );
}

/**
 * Returns true if the given `/templates/flyleaf/<file>` path currently exists on disk
 * in `/public/templates/flyleaf/`, preventing 404 console noise before the user drops
 * generated Google Flow media files in place.
 */
export function useHasFlowAsset(assetPath?: string): boolean {
  const map = useContext(FlowAssetContext);
  if (!assetPath) return false;
  return Boolean(map[assetPath]);
}
