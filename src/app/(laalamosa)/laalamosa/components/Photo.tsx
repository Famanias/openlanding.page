'use client';
/* eslint-disable @next/next/no-img-element */

import React, { useState } from 'react';
import { IMAGE_MANIFEST, type ImageId } from '../data/images';

interface PhotoProps {
  id: ImageId;
  priority?: boolean;
  frameClassName?: string;
  roundedClassName?: string;
  imgClassName?: string;
  aspectRatio?: string;
}

export function Photo({
  id,
  priority = false,
  frameClassName = '',
  roundedClassName = 'rounded-3xl',
  imgClassName = '',
  aspectRatio,
}: PhotoProps) {
  const asset = IMAGE_MANIFEST[id];
  const [failedId, setFailedId] = useState<ImageId | null>(null);
  const failed = failedId === id;
  const ratio = aspectRatio ?? asset.aspectRatio;

  if (failed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-paper-3 p-4 text-center text-sm text-ink-secondary ${roundedClassName} ${frameClassName}`.trim()}
        style={{ aspectRatio: ratio }}
        role="img"
        aria-label={asset.alt}
      >
        <span className="max-w-[36ch] leading-relaxed">{asset.alt}</span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-paper-3 ${roundedClassName} ${frameClassName}`.trim()}
      style={{ aspectRatio: ratio }}
    >
      <img
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? undefined : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        referrerPolicy="no-referrer"
        onError={() => setFailedId(id)}
        className={`block h-full w-full object-cover ${imgClassName}`.trim()}
      />
    </div>
  );
}
