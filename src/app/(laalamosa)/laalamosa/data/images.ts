export const IMAGE_BASE = '/templates/laalamosa/';
export const IMAGE_EXT = '.jpg';

export type ImageId =
  | 'hero-hacienda-lavender'
  | 'zone-hacienda'
  | 'zone-lavender'
  | 'zone-campo'
  | 'zone-spa'
  | 'zone-dairybarn'
  | 'room-meem'
  | 'room-farm-modern'
  | 'room-field-suite'
  | 'room-foremans'
  | 'campo-dining'
  | 'spa-ledger-mood'
  | 'shop-salve'
  | 'shop-lotion'
  | 'shop-oil'
  | 'shop-gin'
  | 'shop-pancake'
  | 'shop-honey'
  | 'la-quinta-ballroom'
  | 'footer-lavender-dusk';

export interface ImageAsset {
  id: ImageId;
  file: string;
  src: string;
  width: number;
  height: number;
  aspectRatio: string;
  alt: string;
}

function resolveImageSrc(id: ImageId, file: string): string {
  if (typeof window !== 'undefined') {
    const inlineMap = (
      window as unknown as {
        __LA_ALAMOSA_INLINE_IMAGES__?: Partial<Record<ImageId, string>>;
      }
    ).__LA_ALAMOSA_INLINE_IMAGES__;
    const embedded = inlineMap?.[id];
    if (embedded) {
      return embedded;
    }
  }
  return `/templates/laalamosa/${file}.jpg`;
}

function defineImage(
  id: ImageId,
  file: string,
  width: number,
  height: number,
  aspectRatio: string,
  alt: string,
): ImageAsset {
  return {
    id,
    file,
    src: resolveImageSrc(id, file),
    width,
    height,
    aspectRatio,
    alt,
  };
}

export const IMAGE_MANIFEST: Record<ImageId, ImageAsset> = {
  'hero-hacienda-lavender': defineImage(
    'hero-hacienda-lavender',
    'hero-hacienda-lavender_d491799a',
    1600,
    700,
    '16 / 7',
    'The 1932 adobe hacienda portal beneath tall cottonwoods beside rows of blooming Grosso lavender looking toward the Sandia Mountains',
  ),
  'zone-hacienda': defineImage(
    'zone-hacienda',
    'zone-hacienda_cc001aa3',
    1200,
    900,
    '4 / 3',
    'Shaded brick portal of the 1932 John Gaw Meem adobe hacienda with timber vigas, weathered wooden bench, lavender bundle, and cottonwoods beyond',
  ),
  'zone-lavender': defineImage(
    'zone-lavender',
    'zone-lavender_ff315312',
    1200,
    900,
    '4 / 3',
    'Sunlit rows of organic Grosso lavender bordering a flowing acequia channel with a copper still and adobe outbuilding under cottonwoods',
  ),
  'zone-campo': defineImage(
    'zone-campo',
    'zone-campo_47855e49',
    1200,
    900,
    '4 / 3',
    'Timber-beamed dining room at Campo with whitewashed adobe walls, tall sunlit windows, oak tables, linen napkins, and a corner kiva hearth',
  ),
  'zone-spa': defineImage(
    'zone-spa',
    'zone-spa_7887ab07',
    1200,
    900,
    '4 / 3',
    'Walled adobe courtyard at Hacienda Spa framing the saltwater pool, terracotta planters of lavender, wooden benches, and cottonwood canopy',
  ),
  'zone-dairybarn': defineImage(
    'zone-dairybarn',
    'zone-dairybarn_945f6e2e',
    1200,
    900,
    '4 / 3',
    'Interior of the 1934 Dairy Barn Farm Shop with corrugated tin ceiling, exposed brick, apothecary shelving, copper vessels, and fresh lavender bundles on a timber counter',
  ),
  'room-meem': defineImage(
    'room-meem',
    'room-meem_895c47de',
    1200,
    900,
    '4 / 3',
    'Meem Historic Adobe Room with hand-carved timber vigas, wood-burning piñon kiva fireplace, copper kettle, and woven New Mexican blanket across linen bedding',
  ),
  'room-farm-modern': defineImage(
    'room-farm-modern',
    'room-farm-modern_f34ac54f',
    1200,
    900,
    '4 / 3',
    'Farm Modern King guest room with pitched corrugated tin roof, crisp plaster walls, linen bed, and open French doors facing lavender pastures and cottonwoods',
  ),
  'room-field-suite': defineImage(
    'room-field-suite',
    'room-field-suite_14f5bf88',
    1200,
    900,
    '4 / 3',
    'Field Luxury Suite with deep adobe window seat looking over lavender rows toward the Sandia Mountains at sunrise, copper soaking tub, brick floor, and kiva hearth',
  ),
  'room-foremans': defineImage(
    'room-foremans',
    'room-foremans_d69d3086',
    1200,
    900,
    '4 / 3',
    'The Foreman’s House standalone historic casita featuring timber vigas, residential kitchen, tiled floor, sunlit day room, and open doors to a private walled courtyard',
  ),
  'campo-dining': defineImage(
    'campo-dining',
    'campo-dining_f5889430',
    1200,
    900,
    '4 / 3',
    'Stone table at Campo arranged with Rio Grande valley blue corn, green chiles, summer squash, onions, fresh herbs, and a lavender-garnished botanical cocktail',
  ),
  'spa-ledger-mood': defineImage(
    'spa-ledger-mood',
    'spa-ledger-mood_453793d7',
    1200,
    900,
    '4 / 3',
    'Folded natural linen cloth, dried Grosso lavender stems tied with twine, and mineral clay in a carved stone vessel on a dark slate bench',
  ),
  'shop-salve': defineImage(
    'shop-salve',
    'shop-salve_ef13ada4',
    900,
    1200,
    '3 / 4',
    'Open 4 oz metal tin of Grosso Lavender Salve resting on rough limestone beside fresh lavender sprigs against warm adobe plaster',
  ),
  'shop-lotion': defineImage(
    'shop-lotion',
    'shop-lotion_50658125',
    900,
    1200,
    '3 / 4',
    '8 oz frosted glass pump bottle of Organic Lavender Lotion with an oxidized copper collar resting on stone beside a stem of lavender',
  ),
  'shop-oil': defineImage(
    'shop-oil',
    'shop-oil_0cc84a90',
    900,
    1200,
    '3 / 4',
    '4 oz amber glass dropper bottle of Lavender Skin Care Oil set on a rough stone block beside a flowering Grosso lavender stem',
  ),
  'shop-gin': defineImage(
    'shop-gin',
    'shop-gin_b490f351',
    900,
    1200,
    '3 / 4',
    '750 ml clear glass bottle of Botanical Western Dry Gin with wooden cork stopper resting on limestone beside a sprig of Grosso lavender',
  ),
  'shop-pancake': defineImage(
    'shop-pancake',
    'shop-pancake_aee5a663',
    900,
    1200,
    '3 / 4',
    '16 oz kraft paper bag of Blue Corn Piñon Pancake Mix displayed on limestone next to stone-ground blue cornmeal and roasted piñon nuts',
  ),
  'shop-honey': defineImage(
    'shop-honey',
    'shop-honey_e61aa354',
    900,
    1200,
    '3 / 4',
    '12 oz cork-topped glass jar of amber Estate Raw Bosque Honey with a wooden honey dipper and dried lavender on a stone slab',
  ),
  'la-quinta-ballroom': defineImage(
    'la-quinta-ballroom',
    'la-quinta-ballroom_3d2a9c85',
    1200,
    900,
    '4 / 3',
    'Evening twilight view of the 1935 La Quinta adobe pavilion with arched timber doors open onto candlelit dining tables and formal garden pathways',
  ),
  'footer-lavender-dusk': defineImage(
    'footer-lavender-dusk',
    'footer-lavender-dusk_b4a6bb56',
    1600,
    500,
    '16 / 5',
    'Dusk settling over the 1932 adobe hacienda portal, ancient cottonwoods, and dark rows of Grosso lavender beneath an amber horizon behind the Sandia ridge',
  ),
};
