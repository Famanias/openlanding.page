/**
 * Single source of truth for Elevate Web Studio's motion choreography,
 * Lenis inertia weight, 3D stage perspective, and reveal timing.
 */

export const EASE_ARCHITECTURAL = [0.16, 1, 0.3, 1] as const;

export const DURATION_REVEAL = 0.9;
export const DURATION_HERO_HEADLINE = 0.6;
export const STAGGER = 0.08;

export const SPRING_SNAP = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
};

/**
 * Starting at Lenis's default lerp (0.1) for crisp, predictable desktop inertia.
 */
export const LENIS_LERP = 0.1;

export const IMAGE_SCALE_FROM = 1.12;
export const TILT_FROM_DEG = 6;
export const PERSPECTIVE_PX = 1200;

/**
 * Floating header height (56px bar + 16px top offset = 72px) + 24px visual breathing gap.
 * Mirrors CSS `scroll-margin-top: 6rem` (96px) so Lenis and native anchor jumps align.
 */
export const HEADER_OFFSET_PX = 96;

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;
