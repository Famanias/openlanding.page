'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  STUDIO_IMAGES,
  USE_LOCAL_STUDIO_ASSETS,
  buildStudioImagePrompt,
  type StudioImageSlotId,
} from '../../data/studioImages';
import { resolveStudioImageSrc } from '../../lib/elevateLogic';
import { useStudioImageOverrides } from './StudioImageProvider';
import { useSafeReducedMotion } from './motion/useSafeReducedMotion';

interface AtmosphericBackdropProps {
  slotId: StudioImageSlotId;
  priority?: boolean;
  parallaxRange?: number;
  scaleRange?: [number, number];
  fadeTop?: 'none' | 'soft' | 'strong';
  fadeBottom?: 'none' | 'soft' | 'strong';
  fadeColor?: string;
  skyTint?: 'none' | 'daylight' | 'horizon' | 'dusk';
  imageOpacity?: number;
  objectPosition?: string;
  sizes?: string;
  className?: string;
}

/**
 * Full-bleed atmospheric backdrop mapped directly from `scrollYProgress` via `useTransform`
 * (no nested `useSpring` — Lenis smooths scroll once at the root) using compositor-only
 * `translateY` and optional `scale` transforms.
 */
export function AtmosphericBackdrop({
  slotId,
  priority = false,
  parallaxRange = 28,
  scaleRange,
  fadeTop = 'none',
  fadeBottom = 'strong',
  fadeColor = '#FFFFFF',
  skyTint = 'daylight',
  imageOpacity = 0.92,
  objectPosition = '50% 50%',
  sizes = '100vw',
  className = '',
}: AtmosphericBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackStage, setFallbackStage] = useState<'primary' | 'stock' | 'gradient'>('primary');
  const prefersReducedMotion = useSafeReducedMotion();
  const localOverrides = useStudioImageOverrides();

  const asset = STUDIO_IMAGES[slotId];
  const primarySrc = resolveStudioImageSrc(
    asset,
    USE_LOCAL_STUDIO_ASSETS,
    localOverrides,
  );
  const activeSrc = fallbackStage === 'stock' ? asset.stockUrl : primarySrc;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const yOffset = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-parallaxRange, parallaxRange],
  );

  const scaleValue = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion || !scaleRange ? [1, 1] : scaleRange,
  );

  const fallbackClass =
    asset.tone === 'dusk'
      ? 'atmosphere-fallback-dusk'
      : asset.tone === 'hill'
        ? 'atmosphere-fallback-hill'
        : asset.tone === 'horizon'
          ? 'atmosphere-fallback-horizon'
          : 'atmosphere-fallback-daylight';

  const tintGradient =
    skyTint === 'daylight'
      ? 'linear-gradient(180deg, rgba(226, 240, 252, 0.44) 0%, rgba(236, 245, 253, 0.34) 44%, rgba(245, 249, 254, 0.1) 70%, rgba(17, 31, 60, 0.04) 100%)'
      : skyTint === 'horizon'
        ? 'linear-gradient(180deg, rgba(235, 243, 251, 0.5) 0%, rgba(215, 229, 244, 0.24) 48%, rgba(17, 31, 60, 0.04) 100%)'
        : skyTint === 'dusk'
          ? 'linear-gradient(180deg, rgba(247, 249, 252, 0.62) 0%, rgba(234, 232, 238, 0.24) 44%, rgba(17, 31, 60, 0.14) 100%)'
          : 'none';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-image-slot={asset.id}
      data-asset-filename={asset.filename}
      data-image-prompt={buildStudioImagePrompt(asset)}
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${fallbackClass} ${className}`}
    >
      {fallbackStage !== 'gradient' && (
        <motion.div
          style={{
            y: yOffset,
            scale: scaleRange ? scaleValue : undefined,
          }}
          className="absolute -inset-y-12 inset-x-0"
        >
          <Image
            src={activeSrc}
            alt={asset.alt}
            fill
            priority={priority}
            sizes={sizes}
            referrerPolicy="no-referrer"
            onError={() =>
              setFallbackStage((prev) =>
                prev === 'primary' && primarySrc !== asset.stockUrl
                  ? 'stock'
                  : 'gradient',
              )
            }
            className="object-cover"
            style={{ opacity: imageOpacity, objectPosition }}
          />
        </motion.div>
      )}

      {/* Atmospheric daylight / horizon / dusk color wash */}
      {tintGradient !== 'none' && (
        <div
          className="absolute inset-0"
          style={{ background: tintGradient }}
        />
      )}

      {/* Soft top edge blend into container surface */}
      {fadeTop !== 'none' && (
        <div
          className="absolute inset-x-0 top-0"
          style={{
            height: fadeTop === 'strong' ? '52%' : '30%',
            background: `linear-gradient(180deg, ${fadeColor} 0%, ${fadeColor} 18%, transparent 100%)`,
          }}
        />
      )}

      {/* Soft bottom edge blend into container surface */}
      {fadeBottom !== 'none' && (
        <div
          className="absolute inset-x-0 bottom-0"
          style={{
            height: fadeBottom === 'strong' ? '34%' : '22%',
            background: `linear-gradient(0deg, ${fadeColor} 0%, ${fadeColor} 14%, transparent 100%)`,
          }}
        />
      )}
    </div>
  );
}
