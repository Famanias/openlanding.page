'use client';

import React from 'react';
import type { PlateId } from '../../data/caleraData';
import { CeramicPlate } from './CeramicPlate';

interface MediaSlotProps {
  plateId: PlateId;
  ariaLabel: string;
  imagePrompt?: string;
  mediaMap: Record<string, string>;
  priority?: boolean;
  className?: string;
}

export function MediaSlot({
  plateId,
  ariaLabel,
  imagePrompt,
  mediaMap,
  priority = false,
  className = '',
}: MediaSlotProps) {
  const uploadedSrc = mediaMap[plateId];

  if (uploadedSrc) {
    return (
      <div
        className={`w-full h-full ${className}`.trim()}
        data-image-prompt={imagePrompt || ''}
        data-media-source="photo"
      >
        <img
          src={uploadedSrc}
          alt={ariaLabel}
          referrerPolicy="no-referrer"
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? undefined : 'lazy'}
          className="ceramic-plate"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full ${className}`.trim()}
      data-media-source="svg-fallback"
    >
      <CeramicPlate
        plateId={plateId}
        ariaLabel={ariaLabel}
        imagePrompt={imagePrompt}
      />
    </div>
  );
}
