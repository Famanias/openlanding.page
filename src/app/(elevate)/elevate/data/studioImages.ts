export type StudioImageSlotId =
  | 'hero-daylight-meadow'
  | 'bento-preview-horizon'
  | 'bento-launch-wildflowers'
  | 'structure-mountain-horizon'
  | 'orbital-rolling-hills'
  | 'audience-service-owner'
  | 'audience-clinic-director'
  | 'audience-startup-founder'
  | 'comparison-sunlit-meadow'
  | 'dusk-closing-horizon';

export type AtmosphereTone = 'daylight' | 'horizon' | 'hill' | 'dusk' | 'portrait';

export type StudioImageCategory = 'landscape' | 'portrait';

export interface StudioImageAsset {
  id: StudioImageSlotId;
  order: string;
  fileStem: string;
  filename: string;
  localPath: string;
  stockUrl: string;
  aspectRatio: string;
  dimensions: string;
  category: StudioImageCategory;
  sectionLabel: string;
  tone: AtmosphereTone;
  alt: string;
  scenePrompt: string;
}

/**
 * Unified Style Preamble shared by every Elevate Web Studio image prompt so all
 * 10 generated assets match in camera language, color science, and lighting.
 */
export const STUDIO_STYLE_PREAMBLE =
  'Medium-format editorial daylight photograph, Leica and Hasselblad optical clarity, natural organic color science with subtle fine film grain, luminous pale cerulean sky and alabaster light balanced by deep architectural navy (#111F3C) shadows and warm golden-amber (#E8A71A) sunlight accents, realistic depth of field, calm refined minimalism, zero neon glow, zero 3D plastic CGI rendering, zero text, zero logos, zero watermarks.';

export const LANDSCAPE_COMPOSITION_PREAMBLE =
  'Composition rule: keep the upper 55% to 65% clean, airy sky or soft mist for dark navy typography and floating white UI cards, with rich natural terrain anchoring only the lower third.';

export const PORTRAIT_COMPOSITION_PREAMBLE =
  'Composition rule: 50mm environmental portrait framed chest-up with soft architectural background separation, natural directional window or golden-hour daylight, tailored deep navy wardrobe, authentic composed expression.';

/**
 * Active studio assets toggle. All 10 generated studio photographs live in
 * `public/templates/elevate/` and are served directly via `localPath`. Dropping a
 * matching filename into `public/templates/elevate/studio/` will still override a slot.
 */
export const USE_LOCAL_STUDIO_ASSETS = true;

export const STUDIO_IMAGES: Record<StudioImageSlotId, StudioImageAsset> = {
  'hero-daylight-meadow': {
    id: 'hero-daylight-meadow',
    order: '01',
    fileStem: '01-hero-daylight-meadow',
    filename: '01-hero-daylight-meadow.jpg',
    localPath: '/templates/elevate/01-hero-daylight-meadow_2e2cd4cd.jpg',
    stockUrl: 'https://picsum.photos/seed/sunlit-alpine-meadow-sky/1800/1100',
    aspectRatio: '16:9',
    dimensions: '2752x1536',
    category: 'landscape',
    sectionLabel: 'Hero — Sunlit Sky & Meadow Horizon',
    tone: 'daylight',
    alt: 'Open sunlit cerulean sky with soft drifting clouds above a warm wildflower meadow horizon',
    scenePrompt:
      'Wide cinematic daylight landscape of a luminous pale cerulean sky with wispy sunlit clouds sweeping into an expansive meadow dotted with warm golden-amber and soft ochre wildflowers along the lower third, no people, no buildings.',
  },
  'bento-preview-horizon': {
    id: 'bento-preview-horizon',
    order: '02',
    fileStem: '02-bento-preview-horizon',
    filename: '02-bento-preview-horizon.jpg',
    localPath: '/templates/elevate/02-bento-preview-horizon_aefd6907.jpg',
    stockUrl: 'https://picsum.photos/seed/bright-green-pasture-sky/1200/1200',
    aspectRatio: '1:1',
    dimensions: '2048x2048',
    category: 'landscape',
    sectionLabel: 'Craft Bento — Early Live Previews Card',
    tone: 'daylight',
    alt: 'Calm sunlit green hill beneath a clear pale blue sky',
    scenePrompt:
      'Serene minimalist landscape of a gentle sunlit green meadow slope meeting a clear pale cerulean sky with delicate high clouds, subtle warm morning rim light on grass, no foreground trees, no structures.',
  },
  'bento-launch-wildflowers': {
    id: 'bento-launch-wildflowers',
    order: '03',
    fileStem: '03-bento-launch-wildflowers',
    filename: '03-bento-launch-wildflowers.jpg',
    localPath: '/templates/elevate/03-bento-launch-wildflowers_6a4a5752.jpg',
    stockUrl: 'https://picsum.photos/seed/wildflowers-blue-morning-sky/1600/900',
    aspectRatio: '16:9',
    dimensions: '2752x1536',
    category: 'landscape',
    sectionLabel: 'Craft Bento — Done-For-You Launch Card',
    tone: 'daylight',
    alt: 'Delicate golden and coral wildflowers framed against a bright pale blue morning sky',
    scenePrompt:
      'Low-angle upward perspective through delicate golden-amber and muted coral wildflowers blooming strictly along the bottom edge against an open pale pastel-blue morning sky, soft shallow depth of field on petals.',
  },
  'structure-mountain-horizon': {
    id: 'structure-mountain-horizon',
    order: '04',
    fileStem: '04-services-mountain-horizon',
    filename: '04-services-mountain-horizon.jpg',
    localPath: '/templates/elevate/04-services-mountain-horizon_5934d172.jpg',
    stockUrl: 'https://picsum.photos/seed/misty-coastal-ridge-daylight/1800/1100',
    aspectRatio: '16:9',
    dimensions: '2752x1536',
    category: 'landscape',
    sectionLabel: 'Services & Structure — Misty Coastal Ridge',
    tone: 'horizon',
    alt: 'Soft misty blue mountain and coastal meadow ridge under pale morning light',
    scenePrompt:
      'Wide atmospheric landscape of distant slate-navy misty mountain ridges and a sunlit highland meadow along the lower edge beneath a bright diffused morning sky fading softly into pale white mist above, no buildings.',
  },
  'orbital-rolling-hills': {
    id: 'orbital-rolling-hills',
    order: '05',
    fileStem: '05-process-rolling-hills',
    filename: '05-process-rolling-hills.jpg',
    localPath: '/templates/elevate/05-process-rolling-hills_80526a7b.jpg',
    stockUrl: 'https://picsum.photos/seed/emerald-rolling-hillside-sun/1600/900',
    aspectRatio: '16:9',
    dimensions: '2752x1536',
    category: 'landscape',
    sectionLabel: 'Process & Delivery Hub — Sunlit Rolling Hills',
    tone: 'hill',
    alt: 'Sunlit rolling green hills stretching cleanly beneath a pale luminous sky',
    scenePrompt:
      'Sculptural sunlit rolling green hills sweeping smoothly across the lower third with warm golden-hour rim light catching tall meadow grass, transitioning into a calm alabaster-white misty upper sky, no fences or structures.',
  },
  'audience-service-owner': {
    id: 'audience-service-owner',
    order: '06',
    fileStem: '06-audience-service-owner',
    filename: '06-audience-service-owner.jpg',
    localPath: '/templates/elevate/06-audience-service-owner_709e606d.jpg',
    stockUrl: 'https://picsum.photos/seed/architect-portrait-daylight/900/1200',
    aspectRatio: '4:3',
    dimensions: '2400x1792',
    category: 'portrait',
    sectionLabel: 'Who We Build For — Local Service Workshop',
    tone: 'portrait',
    alt: 'Sunlit timber and stone craft workshop terrace overlooking open meadow under a bright pale sky',
    scenePrompt:
      'Confident service business owner in tailored deep navy attire standing outdoors in crisp natural daylight against softly blurred modern glass and limestone architecture, warm golden key light, unforced grounded presence.',
  },
  'audience-clinic-director': {
    id: 'audience-clinic-director',
    order: '07',
    fileStem: '07-audience-clinic-director',
    filename: '07-audience-clinic-director.jpg',
    localPath: '/templates/elevate/07-audience-clinic-director_b42a06b8.jpg',
    stockUrl: 'https://picsum.photos/seed/calm-studio-director-window/900/1200',
    aspectRatio: '4:3',
    dimensions: '2400x1792',
    category: 'portrait',
    sectionLabel: 'Who We Build For — Boutique Practice Courtyard',
    tone: 'portrait',
    alt: 'Minimalist limestone and timber studio pavilion with sunlit courtyard olive trees and calm natural light',
    scenePrompt:
      'Calm, approachable boutique clinic director wearing a deep navy blazer inside a bright sunlit reception room with warm oak millwork and pale plaster walls, soft side window light, serene studio clarity.',
  },
  'audience-startup-founder': {
    id: 'audience-startup-founder',
    order: '08',
    fileStem: '08-audience-startup-founder',
    filename: '08-audience-startup-founder.jpg',
    localPath: '/templates/elevate/08-audience-startup-founder_56a67f74.jpg',
    stockUrl: 'https://picsum.photos/seed/founder-team-sunlit-loft/900/1200',
    aspectRatio: '4:3',
    dimensions: '2400x1792',
    category: 'portrait',
    sectionLabel: 'Who We Build For — Startup Architectural Overlook',
    tone: 'portrait',
    alt: 'Minimalist sunlit concrete and dark steel architectural terrace overlooking distant blue hills',
    scenePrompt:
      'Focused early-stage startup founder in crisp charcoal-navy attire with two teammates softly out of focus behind in a sunlit minimalist loft studio, warm morning daylight across matte plaster walls, no screens or laptops.',
  },
  'comparison-sunlit-meadow': {
    id: 'comparison-sunlit-meadow',
    order: '09',
    fileStem: '09-advantage-sunlit-meadow',
    filename: '09-advantage-sunlit-meadow.jpg',
    localPath: '/templates/elevate/09-advantage-sunlit-meadow_31d6ae93.jpg',
    stockUrl: 'https://picsum.photos/seed/golden-wildflower-valley/1800/900',
    aspectRatio: '16:9',
    dimensions: '2752x1536',
    category: 'landscape',
    sectionLabel: 'Why Elevate — Sunlit Wildflower Meadow',
    tone: 'daylight',
    alt: 'Wildflower hillside bathed in warm golden afternoon light below distant blue hills and a clear pale sky',
    scenePrompt:
      'Panoramic wide-angle meadow slope dusted with warm golden-amber and soft blush wildflowers sweeping along the lower edge before distant slate-blue hills and a luminous pale sky fading clean toward the top edge.',
  },
  'dusk-closing-horizon': {
    id: 'dusk-closing-horizon',
    order: '10',
    fileStem: '10-footer-dusk-horizon',
    filename: '10-footer-dusk-horizon.jpg',
    localPath: '/templates/elevate/10-footer-dusk-horizon_0f22a17c.jpg',
    stockUrl: 'https://picsum.photos/seed/twilight-mountain-meadow/1800/1200',
    aspectRatio: '16:9',
    dimensions: '2752x1536',
    category: 'landscape',
    sectionLabel: 'Contact & Footer — Golden-Hour Dusk Horizon',
    tone: 'dusk',
    alt: 'Calm twilight mountain silhouettes rising behind a golden-hour wildflower field under a pale luminous dusk sky',
    scenePrompt:
      'Golden-hour dusk landscape with distant deep navy-slate mountain silhouettes behind a foreground wildflower meadow touched with warm amber light, pale luminous pastel twilight sky fading smoothly to crisp white along the top edge, no people.',
  },
};

export const STUDIO_IMAGE_LIST: StudioImageAsset[] = Object.values(STUDIO_IMAGES);

/**
 * Assemble the complete copy-paste prompt by prepending the Unified Style
 * Preamble and category composition rule to the asset's scene description.
 */
export function buildStudioImagePrompt(asset: StudioImageAsset): string {
  const composition =
    asset.category === 'portrait'
      ? PORTRAIT_COMPOSITION_PREAMBLE
      : LANDSCAPE_COMPOSITION_PREAMBLE;
  return `${STUDIO_STYLE_PREAMBLE} ${composition} Scene: ${asset.scenePrompt}`;
}
