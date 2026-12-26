export type MediaId =
  | 'hero-walk-in-start'
  | 'hero-walk-in-end'
  | 'boot-builderpro'
  | 'boot-hotshot'
  | 'boot-falcon'
  | 'boot-overlander'
  | 'boot-lineman'
  | 'boot-station'
  | 'boot-ranger'
  | 'boot-packer'
  | 'boot-mocwork'
  | 'boot-urbanlogger'
  | 'hide-seidel-brown'
  | 'hide-seidel-tan'
  | 'hide-max-black-roughout'
  | 'hide-cxl-8'
  | 'hide-wc-buck'
  | 'step-clicking'
  | 'step-lasting'
  | 'step-welt'
  | 'step-heel'
  | 'atelier-spokane'
  | 'fittrace-sheet'
  | 'wear-wildland'
  | 'wear-ironwork'
  | 'wear-timber'
  | 'wear-heritage'
  | 'repair-teardown-rebuilt'
  | 'og-latah';

export type FilmId = 'step-lasting-pull' | 'repair-bench-slide';

export interface MediaAsset {
  id: MediaId;
  alt: string;
  width: number;
  height: number;
  aspect: '4:3' | '1:1' | '3:2' | '16:10' | '16:9' | '1200:630';
  role: 'hero' | 'catalog' | 'hide' | 'craft' | 'showroom' | 'fitsheet' | 'wear' | 'repair' | 'og';
  src?: string;
  src800?: string;
  clip?: string;
  clipMobile?: string;
}

export interface FilmAsset {
  id: FilmId;
  posterId: MediaId;
  srcDesktop: string;
  srcMobile: string;
  ariaLabel: string;
  caption: string;
  durationSec: number;
}

export interface WalkInClipAsset {
  id: 'hero-walk-in';
  startPosterId: 'hero-walk-in-start';
  endPosterId: 'hero-walk-in-end';
  clip: string;
  clipMobile: string;
  durationSeconds: number;
  muted: true;
  ariaLabel: string;
}

export type BootCutoutKey =
  | 'builderpro'
  | 'hotshot'
  | 'falcon'
  | 'overlander'
  | 'lineman'
  | 'station'
  | 'ranger'
  | 'packer'
  | 'mocwork'
  | 'urbanlogger';

export interface BootCutoutAsset {
  id: BootCutoutKey;
  shortName: string;
  specTitle: string;
  specSubtitle: string;
  giantLeft: string;
  giantRight: string;
  indexLabel: string;
  fallbackMediaId:
    | 'boot-builderpro'
    | 'boot-hotshot'
    | 'boot-falcon'
    | 'boot-overlander'
    | 'boot-lineman'
    | 'boot-station'
    | 'boot-ranger'
    | 'boot-packer'
    | 'boot-mocwork'
    | 'boot-urbanlogger';
  alt: string;
  width: number;
  height: number;
  src: string;
  srcWebp1600?: string;
  srcWebp800?: string;
  /** Exact measured normalized [x0, y0, x1, y1] tight alpha (> 8) bounding box */
  bbox: readonly [number, number, number, number];
  /** Relative shaft height scale on the shared sole baseline (10"/12" = 1.0, 8" = 0.90, 6" = 0.80-0.82) */
  shaftScale: number;
  /** Giant Zilla Slab background model-name scale factor */
  giantScale: number;
}

export const HERO_WALK_IN_CLIP: WalkInClipAsset = {
  id: 'hero-walk-in',
  startPosterId: 'hero-walk-in-start',
  endPosterId: 'hero-walk-in-end',
  clip: '/templates/latahbootworks/latah-bootworks/clips/hero-walk-in.mp4',
  clipMobile: '/templates/latahbootworks/latah-bootworks/clips/hero-walk-in-m.mp4',
  durationSeconds: 10,
  muted: true,
  ariaLabel:
    'Silent walk-in sequence moving from the gravel approach outside Latah Bootworks up the porch steps, through the timber door, and into the sunlit Spokane Valley cobbler shop',
};

export const MEDIA_MANIFEST: Record<MediaId, MediaAsset> = {
  'hero-walk-in-start': {
    id: 'hero-walk-in-start',
    alt: 'Single-story red-brick Latah Bootworks workshop behind a timber porch and gravel drive framed by Spokane Valley ponderosa pines',
    width: 1920,
    height: 1080,
    aspect: '16:9',
    role: 'hero',
    src: '/templates/latahbootworks/latah-bootworks/hero-walk-in-start-1280.webp',
    src800: '/templates/latahbootworks/latah-bootworks/hero-walk-in-start-800.webp',
  },
  'hero-walk-in-end': {
    id: 'hero-walk-in-end',
    alt: 'Sunlit Spokane Valley bootmaking floor inside Latah Bootworks with pale maple lasts along the east wall and oiled oak cobbler benches holding stitchdown boots and lasting tools',
    width: 1920,
    height: 1080,
    aspect: '16:9',
    role: 'hero',
    src: '/templates/latahbootworks/latah-bootworks/hero-walk-in-end-1280.webp',
    src800: '/templates/latahbootworks/latah-bootworks/hero-walk-in-end-800.webp',
  },
  'boot-builderpro': {
    id: 'boot-builderpro',
    alt: 'BuilderPro 10-inch Pacific Northwest stitchdown work boot in Seidel 1964 Brown leather over a 55 High-Arch logger heel and Vibram V100 lug outsole',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'catalog',
    src: '/templates/latahbootworks/aistudio/boot-builderpro_b0056126.webp',
  },
  'boot-hotshot': {
    id: 'boot-hotshot',
    alt: 'Hotshot NFPA-1977 wildland firefighter boot in MaxSupport Black Roughout with Technora stitching and Vibram V100 Red-X lug sole',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'catalog',
    src: '/templates/latahbootworks/aistudio/boot-hotshot_37d7a749.webp',
  },
  'boot-falcon': {
    id: 'boot-falcon',
    alt: 'Falcon 6-inch heritage stitchdown boot in Horween Chromexcel #8 with HNW Moderate-Arch block heel and Vibram 430 Mini-Lug outsole',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'catalog',
    src: '/templates/latahbootworks/aistudio/boot-falcon_24e60b02.webp',
  },
  'boot-overlander': {
    id: 'boot-overlander',
    alt: 'Overlander 8-inch tradesman stitchdown boot in Seidel 1964 Tan leather with HNW Moderate-Arch last and Vibram V100 lug sole',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'catalog',
    src: '/templates/latahbootworks/aistudio/boot-overlander_b527d12e.webp',
  },
  'boot-lineman': {
    id: 'boot-lineman',
    alt: 'Lineman 10-inch lace-to-toe pole climbing stitchdown boot in dark waxed work hide with 55 High-Arch logger heel and Vibram V100 lug sole',
    width: 2336,
    height: 1752,
    aspect: '4:3',
    role: 'catalog',
    src: '/templates/latahbootworks/aistudio/boot-lineman_e5e95a4d.webp',
  },
  'boot-station': {
    id: 'boot-station',
    alt: 'Station 12-inch black pull-on engineer stitchdown boot with antique brass roller buckles, 55 High-Arch stacked heel, and Vibram 430 Mini-Lug sole',
    width: 2336,
    height: 1752,
    aspect: '4:3',
    role: 'catalog',
    src: '/templates/latahbootworks/aistudio/boot-station_3dab8663.webp',
  },
  'boot-ranger': {
    id: 'boot-ranger',
    alt: 'Ranger 8-inch cap-toe stitchdown boot pairing roughout brown vamp and counter with smooth leather quarters over a 55 High-Arch heel and Vibram V100 sole',
    width: 2336,
    height: 1752,
    aspect: '4:3',
    role: 'catalog',
    src: '/templates/latahbootworks/aistudio/boot-ranger_048327c0.webp',
  },
  'boot-packer': {
    id: 'boot-packer',
    alt: 'Packer 8-inch Western stitchdown riding boot in Wickett and Craig Double Stuffed russet hide with tapered stacked heel and Vibram 430 Mini-Lug sole',
    width: 2336,
    height: 1752,
    aspect: '4:3',
    role: 'catalog',
    src: '/templates/latahbootworks/aistudio/boot-packer_6d9d86ea.webp',
  },
  'boot-mocwork': {
    id: 'boot-mocwork',
    alt: 'MocWork 8-inch roughout tan moc-toe stitchdown work boot built on the HNW Moderate-Arch last over a cushioned Vibram 2021 Wedge sole',
    width: 2336,
    height: 1752,
    aspect: '4:3',
    role: 'catalog',
    src: '/templates/latahbootworks/aistudio/boot-mocwork_410bd0cc.webp',
  },
  'boot-urbanlogger': {
    id: 'boot-urbanlogger',
    alt: 'Urban Logger 6-inch stitchdown service logger boot in Seidel 1964 Brown smooth leather over a 55 High-Arch logger heel and Vibram V100 Honey lug sole',
    width: 2336,
    height: 1752,
    aspect: '4:3',
    role: 'catalog',
    src: '/templates/latahbootworks/aistudio/boot-urbanlogger_4510247e.webp',
  },
  'hide-seidel-brown': {
    id: 'hide-seidel-brown',
    alt: '',
    width: 800,
    height: 800,
    aspect: '1:1',
    role: 'hide',
    src: '/templates/latahbootworks/aistudio/hide-seidel-brown_da6c1e23.webp',
  },
  'hide-seidel-tan': {
    id: 'hide-seidel-tan',
    alt: '',
    width: 800,
    height: 800,
    aspect: '1:1',
    role: 'hide',
    src: '/templates/latahbootworks/aistudio/hide-seidel-tan_b7117af4.webp',
  },
  'hide-max-black-roughout': {
    id: 'hide-max-black-roughout',
    alt: '',
    width: 800,
    height: 800,
    aspect: '1:1',
    role: 'hide',
    src: '/templates/latahbootworks/aistudio/hide-max-black-roughout_fa39f3da.webp',
  },
  'hide-cxl-8': {
    id: 'hide-cxl-8',
    alt: '',
    width: 800,
    height: 800,
    aspect: '1:1',
    role: 'hide',
    src: '/templates/latahbootworks/aistudio/hide-cxl-8_31f5bfe8.webp',
  },
  'hide-wc-buck': {
    id: 'hide-wc-buck',
    alt: '',
    width: 800,
    height: 800,
    aspect: '1:1',
    role: 'hide',
    src: '/templates/latahbootworks/aistudio/hide-wc-buck_d94fb8d0.webp',
  },
  'step-clicking': {
    id: 'step-clicking',
    alt: 'Steel clicking dies laid across 7 to 8 oz American work hide on a Spokane cutting board beside skiving knives',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'craft',
    src: '/templates/latahbootworks/aistudio/step-clicking_c9b2f782.webp',
  },
  'step-lasting': {
    id: 'step-lasting',
    alt: 'Bootmaker hands pulling damp full-grain leather tight over a 55 High-Arch wooden last with cobbler lasting pincers',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'craft',
    src: '/templates/latahbootworks/aistudio/step-lasting_b58f55bd.webp',
    clip: '/templates/latahbootworks/aistudio/step-lasting-pull_83af299c.mp4',
    clipMobile: '/templates/latahbootworks/aistudio/step-lasting-pull_83af299c.mp4',
  },
  'step-welt': {
    id: 'step-welt',
    alt: 'Double-row 270-degree lock-stitch welt sewing upper hide through a 5 mm oak-bark insole and 11-iron leather midsole at 6 stitches per inch',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'craft',
    src: '/templates/latahbootworks/aistudio/step-welt_9df9cb38.webp',
  },
  'step-heel': {
    id: 'step-heel',
    alt: 'Stacked leather logger heel being sanded and burnished with hot pine-pitch edge wax on a finishing wheel',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'craft',
    src: '/templates/latahbootworks/aistudio/step-heel_b1c045a1.webp',
  },
  'atelier-spokane': {
    id: 'atelier-spokane',
    alt: 'Latah Bootworks showroom and fitting counter at 6510 E Sprague Ave in Spokane Valley with wooden lasts and leather swatch rolls',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'showroom',
    src: '/templates/latahbootworks/aistudio/atelier-spokane_1dcb1791.webp',
  },
  'fittrace-sheet': {
    id: 'fittrace-sheet',
    alt: 'Unbleached paper Fit-Sheet tracing diagram with seated foot outline, ball and instep cloth tape, and sizing coordinate notes',
    width: 1600,
    height: 1067,
    aspect: '3:2',
    role: 'fitsheet',
    src: '/templates/latahbootworks/aistudio/fittrace-sheet_557cd75d.webp',
  },
  'wear-wildland': {
    id: 'wear-wildland',
    alt: 'Study of roughout wildland firefighter boots on basalt scree and charred pine duff after steep fireline work',
    width: 1600,
    height: 1000,
    aspect: '16:10',
    role: 'wear',
    src: '/templates/latahbootworks/aistudio/wear-wildland_6bc3f4e3.webp',
  },
  'wear-ironwork': {
    id: 'wear-ironwork',
    alt: 'Study of 10-inch work boots with high-arch logger heels planted on structural steel and poured concrete decking',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'wear',
    src: '/templates/latahbootworks/aistudio/wear-ironwork_bdcca490.webp',
  },
  'wear-timber': {
    id: 'wear-timber',
    alt: 'Study of 8-inch oiled brown leather boots resting beside cedar bark and Pacific Northwest timber slash',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'wear',
    src: '/templates/latahbootworks/aistudio/wear-timber_afea6cae.webp',
  },
  'wear-heritage': {
    id: 'wear-heritage',
    alt: 'Study of well-creased 6-inch Chromexcel heritage boots returned to the bench for a fresh Vibram 430 Mini-Lug resole',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'wear',
    src: '/templates/latahbootworks/aistudio/wear-heritage_533f0ada.webp',
  },
  'repair-teardown-rebuilt': {
    id: 'repair-teardown-rebuilt',
    alt: 'Side-by-side bench view of a torn-down stitchdown upper beside a freshly rebuilt pair on a new 5 mm oak-bark insole and Vibram V100 outsole',
    width: 1600,
    height: 1200,
    aspect: '4:3',
    role: 'repair',
    src: '/templates/latahbootworks/aistudio/repair-teardown-rebuilt_032c4d25.webp',
    clip: '/templates/latahbootworks/aistudio/repair-bench-slide_2248340b.mp4',
    clipMobile: '/templates/latahbootworks/aistudio/repair-bench-slide_2248340b.mp4',
  },
  'og-latah': {
    id: 'og-latah',
    alt: 'Latah Bootworks Spokane cobbler bench with hand-lasted Pacific Northwest stitchdown boots',
    width: 1200,
    height: 630,
    aspect: '1200:630',
    role: 'og',
    src: '/templates/latahbootworks/aistudio/og-latah_f0b797df.webp',
  },
};

export const FILM_MANIFEST: Record<FilmId, FilmAsset> = {
  'step-lasting-pull': {
    id: 'step-lasting-pull',
    posterId: 'step-lasting',
    srcDesktop: '/templates/latahbootworks/aistudio/step-lasting-pull_83af299c.mp4',
    srcMobile: '/templates/latahbootworks/aistudio/step-lasting-pull_83af299c.mp4',
    ariaLabel: 'Short silent workshop film of hand-pulling damp 8-oz upper leather over a wooden last',
    caption: 'Hand-lasting damp full-grain vamp leather across the waist of a 55 High-Arch last.',
    durationSec: 5,
  },
  'repair-bench-slide': {
    id: 'repair-bench-slide',
    posterId: 'repair-teardown-rebuilt',
    srcDesktop: '/templates/latahbootworks/aistudio/repair-bench-slide_2248340b.mp4',
    srcMobile: '/templates/latahbootworks/aistudio/repair-bench-slide_2248340b.mp4',
    ariaLabel: 'Short silent bench film sliding from torn-down boot uppers to a freshly rebuilt pair on new Vibram V100 lugs',
    caption: 'Teardown beside a finished $339 Standard Rebuild on new Vibram V100 lugs.',
    durationSec: 5,
  },
};

export const BOOT_CUTOUT_MANIFEST: Record<BootCutoutKey, BootCutoutAsset> = {
  builderpro: {
    id: 'builderpro',
    shortName: 'BuilderPro',
    specTitle: 'BuilderPro 10″',
    specSubtitle: '10″ work stitchdown',
    giantLeft: 'Builder',
    giantRight: 'Pro',
    indexLabel: '01',
    fallbackMediaId: 'boot-builderpro',
    alt: 'BuilderPro 10-inch Pacific Northwest stitchdown work boot cut-out in Seidel 1964 Brown leather over a 55 High-Arch logger heel and Vibram V100 lug sole',
    width: 2336,
    height: 1752,
    src: '/templates/latahbootworks/aistudio/boot-builderpro-cutout_ba313b7f.webp',
    srcWebp1600: '/templates/latahbootworks/latah-bootworks/boot-builderpro-cutout-1600.webp',
    srcWebp800: '/templates/latahbootworks/latah-bootworks/boot-builderpro-cutout-800.webp',
    bbox: [0.1755, 0.1204, 0.8112, 0.8944],
    shaftScale: 1.0,
    giantScale: 0.92,
  },
  hotshot: {
    id: 'hotshot',
    shortName: 'Hotshot',
    specTitle: 'Hotshot NFPA',
    specSubtitle: 'NFPA-1977 wildland',
    giantLeft: 'Hot',
    giantRight: 'Shot',
    indexLabel: '02',
    fallbackMediaId: 'boot-hotshot',
    alt: 'Hotshot NFPA-1977 wildland firefighter boot cut-out in MaxSupport Black Roughout with 55 High-Arch logger heel and Vibram V100 Red-X lug sole',
    width: 2336,
    height: 1752,
    src: '/templates/latahbootworks/aistudio/boot-falcon-cutout_1188d5d5.webp',
    srcWebp1600: '/templates/latahbootworks/latah-bootworks/boot-hotshot-cutout-1600.webp',
    srcWebp800: '/templates/latahbootworks/latah-bootworks/boot-hotshot-cutout-800.webp',
    bbox: [0.1828, 0.1233, 0.8082, 0.8921],
    shaftScale: 1.0,
    giantScale: 1.0,
  },
  falcon: {
    id: 'falcon',
    shortName: 'Falcon',
    specTitle: 'Falcon 6″',
    specSubtitle: '6″ heritage service',
    giantLeft: 'Falcon',
    giantRight: '6″',
    indexLabel: '03',
    fallbackMediaId: 'boot-falcon',
    alt: 'Falcon 6-inch heritage stitchdown boot cut-out in Horween Chromexcel #8 with HNW Moderate-Arch block heel and Vibram 430 Mini-Lug sole',
    width: 2336,
    height: 1752,
    src: '/templates/latahbootworks/aistudio/boot-overlander-cutout_24685182.webp',
    srcWebp1600: '/templates/latahbootworks/latah-bootworks/boot-falcon-cutout-1600.webp',
    srcWebp800: '/templates/latahbootworks/latah-bootworks/boot-falcon-cutout-800.webp',
    bbox: [0.1455, 0.1826, 0.8395, 0.8385],
    shaftScale: 0.8,
    giantScale: 1.0,
  },
  overlander: {
    id: 'overlander',
    shortName: 'Overlander',
    specTitle: 'Overlander 8″',
    specSubtitle: '8″ tradesman work',
    giantLeft: 'Over',
    giantRight: 'Lander',
    indexLabel: '04',
    fallbackMediaId: 'boot-overlander',
    alt: 'Overlander 8-inch tradesman stitchdown boot cut-out in Seidel 1964 Tan leather with HNW Moderate-Arch block heel and Vibram V100 lug sole',
    width: 2336,
    height: 1752,
    src: '/templates/latahbootworks/aistudio/boot-hotshot-cutout_2b6e6402.webp',
    srcWebp1600: '/templates/latahbootworks/latah-bootworks/boot-overlander-cutout-1600.webp',
    srcWebp800: '/templates/latahbootworks/latah-bootworks/boot-overlander-cutout-800.webp',
    bbox: [0.1888, 0.1433, 0.8048, 0.8619],
    shaftScale: 0.9,
    giantScale: 0.88,
  },
  lineman: {
    id: 'lineman',
    shortName: 'Lineman',
    specTitle: 'Lineman 10″',
    specSubtitle: '10″ lace-to-toe utility',
    giantLeft: 'Line',
    giantRight: 'Man',
    indexLabel: '05',
    fallbackMediaId: 'boot-lineman',
    alt: 'Lineman 10-inch lace-to-toe Pacific Northwest stitchdown work boot cut-out in dark waxed work leather over a 55 High-Arch logger heel and Vibram V100 lug sole',
    width: 2336,
    height: 1752,
    src: '/templates/latahbootworks/aistudio/boot-lineman_e5e95a4d.webp',
    bbox: [0.1567, 0.1124, 0.8125, 0.8813],
    shaftScale: 1.0,
    giantScale: 0.96,
  },
  station: {
    id: 'station',
    shortName: 'Station',
    specTitle: 'Station 12″',
    specSubtitle: '12″ buckle engineer',
    giantLeft: 'Station',
    giantRight: '12″',
    indexLabel: '06',
    fallbackMediaId: 'boot-station',
    alt: 'Station 12-inch black engineer pull-on stitchdown boot cut-out with antique brass roller buckles, 55 High-Arch logger heel, and Vibram 430 Mini-Lug sole',
    width: 2336,
    height: 1752,
    src: '/templates/latahbootworks/aistudio/boot-station_3dab8663.webp',
    bbox: [0.1866, 0.101, 0.792, 0.9007],
    shaftScale: 1.0,
    giantScale: 0.88,
  },
  ranger: {
    id: 'ranger',
    shortName: 'Ranger',
    specTitle: 'Ranger 8″',
    specSubtitle: '8″ roughout cap-toe',
    giantLeft: 'Ranger',
    giantRight: '8″',
    indexLabel: '07',
    fallbackMediaId: 'boot-ranger',
    alt: 'Ranger 8-inch cap-toe stitchdown boot cut-out with roughout lower and smooth Seidel 1964 Brown quarters over a 55 High-Arch heel and Vibram V100 lug sole',
    width: 2336,
    height: 1752,
    src: '/templates/latahbootworks/aistudio/boot-ranger_048327c0.webp',
    bbox: [0.1563, 0.1416, 0.8211, 0.8693],
    shaftScale: 0.9,
    giantScale: 0.94,
  },
  packer: {
    id: 'packer',
    shortName: 'Packer',
    specTitle: 'Packer 8″',
    specSubtitle: '8″ Western riding',
    giantLeft: 'Packer',
    giantRight: '8″',
    indexLabel: '08',
    fallbackMediaId: 'boot-packer',
    alt: 'Packer 8-inch Western stitchdown boot cut-out in Wickett and Craig Double Stuffed russet leather with tapered packer heel and Vibram 430 Mini-Lug sole',
    width: 2336,
    height: 1752,
    src: '/templates/latahbootworks/aistudio/boot-packer_6d9d86ea.webp',
    bbox: [0.1841, 0.1918, 0.7881, 0.8533],
    shaftScale: 0.9,
    giantScale: 0.94,
  },
  mocwork: {
    id: 'mocwork',
    shortName: 'MocWork',
    specTitle: 'MocWork 8″',
    specSubtitle: '8″ moc-toe wedge',
    giantLeft: 'Moc',
    giantRight: 'Work',
    indexLabel: '09',
    fallbackMediaId: 'boot-mocwork',
    alt: 'MocWork 8-inch roughout Seidel 1964 Tan moc-toe stitchdown work boot cut-out on the HNW Moderate-Arch last with cream Vibram 2021 Wedge sole',
    width: 2336,
    height: 1752,
    src: '/templates/latahbootworks/aistudio/boot-mocwork_410bd0cc.webp',
    bbox: [0.1455, 0.1381, 0.8271, 0.8716],
    shaftScale: 0.9,
    giantScale: 0.95,
  },
  urbanlogger: {
    id: 'urbanlogger',
    shortName: 'Urban Logger',
    specTitle: 'Urban Logger 6″',
    specSubtitle: '6″ service logger',
    giantLeft: 'Urban',
    giantRight: 'Logger',
    indexLabel: '10',
    fallbackMediaId: 'boot-urbanlogger',
    alt: 'Urban Logger 6-inch stitchdown boot cut-out in Seidel 1964 Brown smooth leather over a 55 High-Arch logger heel and Vibram V100 Honey lug sole',
    width: 2336,
    height: 1752,
    src: '/templates/latahbootworks/aistudio/boot-urbanlogger_4510247e.webp',
    bbox: [0.1567, 0.1878, 0.8189, 0.8436],
    shaftScale: 0.82,
    giantScale: 0.85,
  },
};
