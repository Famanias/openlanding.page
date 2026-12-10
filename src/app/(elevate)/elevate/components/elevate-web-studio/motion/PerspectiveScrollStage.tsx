'use client';

import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
} from 'motion/react';
import { PERSPECTIVE_PX, TILT_FROM_DEG } from '../../../lib/motionTokens';
import { useSafeReducedMotion } from './useSafeReducedMotion';

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>['offset'];

interface PerspectiveScrollStageProps {
  children: React.ReactNode;
  className?: string;
  tiltFromDeg?: number;
  liftFromPx?: number;
  offset?: ScrollOffset;
}

/**
 * Scroll-linked 3D perspective stage (`rotateX(TILT_FROM_DEG -> 0)` + small y lift).
 * Maps directly from `scrollYProgress` via `useTransform` (no nested `useSpring`)
 * and uses compositor-only transforms. Collapses flat when reduced motion is enabled.
 */
export function PerspectiveScrollStage({
  children,
  className = '',
  tiltFromDeg = TILT_FROM_DEG,
  liftFromPx = 20,
  offset = ['start 92%', 'start 32%'],
}: PerspectiveScrollStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset,
  });

  const rotateX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [tiltFromDeg, 0],
  );
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [liftFromPx, 0],
  );

  return (
    <div
      ref={stageRef}
      className={className}
      style={{
        perspective: prefersReducedMotion ? undefined : `${PERSPECTIVE_PX}px`,
      }}
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                y,
                transformOrigin: '50% 100%',
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
