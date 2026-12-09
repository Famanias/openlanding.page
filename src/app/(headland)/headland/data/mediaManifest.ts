import { FinishId } from './headlandData';

export type MediaSlotKey =
  | 'hero-weekender'
  | 'pack-harbor-38l'
  | 'pack-rolltop-24l'
  | 'pack-locker-45l'
  | 'craft-duck'
  | 'craft-liner'
  | 'craft-brass'
  | 'craft-leather'
  | 'dispatch-0142'
  | 'dispatch-0289'
  | 'dispatch-0317';

export interface MediaAssetSpec {
  imageSrc: string;
  /** Looping 16:9 video clip path */
  videoSrc?: string;
  /** Colorway the base media was filmed in (renders with zero filter) */
  nativeFinish?: FinishId;
  alt: string;
  objectPosition: string;
  /** Optional per-finish photo override */
  finishImages?: Partial<Record<FinishId, string>>;
  finishVideos?: Partial<Record<FinishId, string>>;
  /** Optional focal zoom class for still-image crops only */
  focalClass?: string;
}

export const MEDIA_MANIFEST: Record<MediaSlotKey, MediaAssetSpec> = {
  'hero-weekender': {
    imageSrc: '/templates/headland/media/hero-harbor-pier.jpg',
    videoSrc: '/templates/headland/hero-harbor-pier_6fd68445.mp4',
    nativeFinish: 'olive',
    alt: '38L Harbor Weekender resting on a sunlit coastal granite pier overlooking misty Atlantic harbor water',
    objectPosition: '50% 50%',
  },
  'pack-harbor-38l': {
    imageSrc: '/templates/headland/media/pack-harbor-38l.jpg',
    videoSrc: '/templates/headland/pack-harbor-38l_d76a00d8.mp4',
    nativeFinish: 'olive',
    alt: '38L Harbor Weekender studio video on pale limestone with English bridle handles and solid brass buckles',
    objectPosition: '50% 50%',
  },
  'pack-rolltop-24l': {
    imageSrc: '/templates/headland/media/pack-rolltop-24l.jpg',
    videoSrc: '/templates/headland/pack-rolltop-24l_25c1cebc.mp4',
    nativeFinish: 'slate',
    alt: '24L Daily Rolltop studio video in storm slate waxed canvas on travertine with brass G-hook closure',
    objectPosition: '50% 50%',
  },
  'pack-locker-45l': {
    imageSrc: '/templates/headland/media/pack-locker-45l.jpg',
    videoSrc: '/templates/headland/pack-locker-45l_130b682b.mp4',
    nativeFinish: 'ochre',
    alt: '45L Expedition Locker studio video in saddle ochre waxed canvas with bridle leather cross-webbing',
    objectPosition: '50% 50%',
  },
  'craft-duck': {
    imageSrc: '/templates/headland/media/craft-atelier-macro.jpg',
    videoSrc: '/templates/headland/craft-duck_8cef7b9e.mp4',
    alt: 'Water droplets beading and rolling cleanly off 18 oz Martexin dry-waxed shelter duck canvas',
    objectPosition: '50% 50%',
  },
  'craft-liner': {
    imageSrc: '/templates/headland/media/hero-harbor-pier.jpg',
    videoSrc: '/templates/headland/craft-liner_7c491fa6.mp4',
    alt: 'Macro view of an RF-welded 420D TPU waterproof liner seam on a sunlit workshop cutting table',
    objectPosition: '50% 50%',
  },
  'craft-brass': {
    imageSrc: '/templates/headland/media/craft-atelier-macro.jpg',
    videoSrc: '/templates/headland/craft-brass_5aea1e4b.mp4',
    alt: 'Macro dolly across sand-cast unlacquered solid brass roller buckle and hand-peened corner rivets',
    objectPosition: '50% 50%',
  },
  'craft-leather': {
    imageSrc: '/templates/headland/media/pack-harbor-38l.jpg',
    videoSrc: '/templates/headland/craft-leather_593203dd.mp4',
    alt: 'Craftsperson edge-burnishing 11 oz vegetable-tanned English bridle leather with warm beeswax',
    objectPosition: '50% 50%',
  },
  'dispatch-0142': {
    imageSrc: '/templates/headland/media/dispatch-coastal-ferry.jpg',
    videoSrc: '/templates/headland/dispatch-0142_81cf0bdb.mp4',
    alt: '38L Harbor Weekender resting on a wooden coastal ferry bench in harbor mist',
    objectPosition: '50% 50%',
  },
  'dispatch-0289': {
    imageSrc: '/templates/headland/media/pack-rolltop-24l.jpg',
    videoSrc: '/templates/headland/dispatch-0289_93de9f07.mp4',
    alt: '24L Daily Rolltop sliding cleanly into a regional jet overhead cabin bin',
    objectPosition: '50% 50%',
  },
  'dispatch-0317': {
    imageSrc: '/templates/headland/media/craft-atelier-macro.jpg',
    videoSrc: '/templates/headland/dispatch-0317_ae210b7e.mp4',
    alt: 'Workshop bench hot-kettle re-waxing a weathered saddle ochre waxed canvas shell with a bristle brush',
    objectPosition: '50% 50%',
  },
};
