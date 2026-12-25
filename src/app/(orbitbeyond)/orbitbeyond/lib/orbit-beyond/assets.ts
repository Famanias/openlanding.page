/**
 * Verified local media inventory for ORBIT & BEYOND (2045 Concept).
 * All 6 media files are in /templates/orbitbeyond/.
 */

export const ORBIT_ASSETS = {
  heroPoster: '/templates/orbitbeyond/01-hero-lunar-clean.webp',
  heroVideo: '/templates/orbitbeyond/02-hero-lunar-loop.mp4',
  orbitalTransit: '/templates/orbitbeyond/03-orbital-transit.webp',
  habitatInterior: '/templates/orbitbeyond/04-habitat-interior.webp',
  lunarRoverExcursion: '/templates/orbitbeyond/05-lunar-rover-excursion.webp',
  finalEarthrise: '/templates/orbitbeyond/06-final-earthrise.webp',
} as const;

export type OrbitAssetKey = keyof typeof ORBIT_ASSETS;
