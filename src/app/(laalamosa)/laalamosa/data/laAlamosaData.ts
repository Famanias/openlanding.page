import type { ImageId } from './images';

export type SeasonId = 'spring' | 'june' | 'autumn' | 'winter';
export type ZoneId = 'hacienda' | 'lavender' | 'campo' | 'spa' | 'dairybarn';
export type WingFilterId = 'all' | 'meem' | 'farm-modern' | 'field-suite' | 'foremans';
export type RoomId = 'meem' | 'farm-modern' | 'field-suite' | 'foremans';
export type ShopCategoryId = 'all' | 'apothecary' | 'spirits' | 'pantry';
export type OfferId = 'winter-respite' | 'weeknight-getaway';
export type CampoTabId = 'breakfast' | 'dinner' | 'cocktails';

export interface SeasonData {
  id: SeasonId;
  label: string;
  fieldNote: string;
  highlightedOfferId: OfferId;
  campoMenus: Record<CampoTabId, string[]>;
}

export interface ZoneData {
  id: ZoneId;
  label: string;
  imageId: ImageId;
  plateNumber: string;
  coordinates: string;
  summary: string;
}

export interface RoomData {
  id: RoomId;
  wingFilter: Exclude<WingFilterId, 'all'>;
  wingLabel: string;
  name: string;
  sqft: number;
  rate: number;
  imageId: ImageId;
  description: string;
  architectureNotes: string[];
  policiesNote: string;
}

export interface SpaTreatment {
  id: string;
  name: string;
  duration: string | null;
  price: number;
}

export interface SeasonalOffer {
  id: OfferId;
  name: string;
  benefit: string;
  summaryNote: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ShopCategoryId, 'all'>;
  volumeSpec: string;
  price: number;
  imageId: ImageId;
  batchNote: string;
}

export interface LaQuintaCapacity {
  space: string;
  capacity: string;
  note: string;
}

export const ESTATE_FACTS = {
  name: 'La Alamosa',
  established: 'Est. 1932',
  addressLine: '4803 Rio Grande Blvd NW, Los Ranchos de Albuquerque, NM 87107',
  streetOnly: '4803 Rio Grande Blvd NW',
  village: 'Los Ranchos de Albuquerque',
  airportDistance: '15 minutes north of ABQ Sunport',
  elevation: '4,992 ft',
  acres: '25 organic acres',
  roomsCount: '45 guest rooms',
  coordinates: '35.1642° N, 106.6634° W',
  shopHours: 'Open daily 8 AM to 6 PM',
  freeShippingThreshold: 75,
} as const;

export const SEASONS: SeasonData[] = [
  {
    id: 'spring',
    label: 'Spring acequia',
    fieldNote:
      'Acequia channels open beneath the cottonwoods as twenty-five organic acres of Grosso lavender wake.',
    highlightedOfferId: 'weeknight-getaway',
    campoMenus: {
      breakfast: [
        'Blue corn piñon pancakes with estate raw bosque honey',
        'Rio Grande valley greens with poached farm eggs and warm tortillas',
        'Toasted sourdough with whipped honey butter and spring herbs',
      ],
      dinner: [
        'Wood-roasted Rio Grande valley spring vegetables with herb oil',
        'Seared trout with charred spring onions and blue corn grits',
        'Slow-braised pork shoulder with red chile and warm heirloom beans',
      ],
      cocktails: [
        'Western dry gin tonic with fresh bosque herbs and citrus peel',
        'Valley cucumber spritz with botanical spirit and soda',
        'Raw bosque honey sour with lemon and crushed juniper',
      ],
    },
  },
  {
    id: 'june',
    label: 'June lavender bloom',
    fieldNote:
      'Lavandula x intermedia ‘Grosso’ reaches full bloom, harvested each June and distilled in copper stills.',
    highlightedOfferId: 'weeknight-getaway',
    campoMenus: {
      breakfast: [
        'Blue corn piñon pancakes with Grosso lavender honey syrup',
        'Early summer squash frittata with valley herbs and goat cheese',
        'Chilled orchard fruit with estate raw bosque honey',
      ],
      dinner: [
        'Grilled Rio Grande valley summer squash and blistered green chiles',
        'Field herb roasted chicken with lavender-scented jus and new potatoes',
        'Blue corn polenta with roasted tomatoes and garden basil',
      ],
      cocktails: [
        'Grosso lavender French 75 with Botanical Western Dry Gin and lemon',
        'Copper still gimlet with estate lavender syrup and lime',
        'Bosque mule with botanical gin, ginger beer, and mint',
      ],
    },
  },
  {
    id: 'autumn',
    label: 'Autumn cottonwood',
    fieldNote:
      'Ancient cottonwoods (los álamos) turn gold along the acequia while newly distilled oil rests in the 1934 Dairy Barn.',
    highlightedOfferId: 'weeknight-getaway',
    campoMenus: {
      breakfast: [
        'Blue corn piñon pancakes with warm bosque honey and roasted piñon',
        'Roasted green chile and potato hash with farm eggs',
        'Warm baked apples with oat crumble and honey cream',
      ],
      dinner: [
        'Fire-roasted Rio Grande valley green chiles with aged cheese and flatbread',
        'Braised short rib with blue corn mash and roasted root vegetables',
        'Charred autumn squash with toasted piñon and sage',
      ],
      cocktails: [
        'Spiced bosque honey old fashioned with orange peel',
        'Botanical Western Dry Gin negroni with autumn rosemary',
        'Warm apple cider shrub with botanical spirit and clove',
      ],
    },
  },
  {
    id: 'winter',
    label: 'Winter kiva',
    fieldNote:
      'Piñon kiva fires warm the 1932 adobe walls under clear high-desert winter light.',
    highlightedOfferId: 'winter-respite',
    campoMenus: {
      breakfast: [
        'Blue corn piñon pancakes with estate raw bosque honey',
        'Blue corn atole warmed with raw honey and toasted piñon',
        'Red chile huevos rancheros with pinto beans and warm corn tortillas',
      ],
      dinner: [
        'Slow-simmered posole with Rio Grande valley red chile and lime',
        'Wood-oven roasted winter vegetables with piñon gremolata',
        'Herb-crusted lamb chops with root vegetable puree and lavender salt',
      ],
      cocktails: [
        'Piñon smoke botanical martini with Western Dry Gin',
        'Hot bosque honey toddy with lemon and dried lavender',
        'Winter citrus and juniper sour from Bar Campo',
      ],
    },
  },
];

export const ZONES: ZoneData[] = [
  {
    id: 'hacienda',
    label: '1932 Meem Hacienda',
    imageId: 'zone-hacienda',
    plateNumber: 'Plate 02',
    coordinates: '35.1642° N, 106.6634° W',
    summary:
      'John Gaw Meem’s 1932 adobe hacienda with shaded brick portals, timber vigas, and piñon kiva hearths.',
  },
  {
    id: 'lavender',
    label: 'Organic Grosso Lavender Fields',
    imageId: 'zone-lavender',
    plateNumber: 'Plate 03',
    coordinates: '35.1649° N, 106.6621° W',
    summary:
      'Twenty-five certified-organic acres irrigated by historic acequia channels and distilled in copper stills each June.',
  },
  {
    id: 'campo',
    label: 'Campo Kitchen and Bar',
    imageId: 'zone-campo',
    plateNumber: 'Plate 04',
    coordinates: '35.1639° N, 106.6639° W',
    summary:
      'Field-to-fork dining open daily alongside Bar Campo botanical spirits.',
  },
  {
    id: 'spa',
    label: 'Hacienda Spa and Saltwater Pool',
    imageId: 'zone-spa',
    plateNumber: 'Plate 05',
    coordinates: '35.1645° N, 106.6641° W',
    summary:
      'Walled adobe courtyard with the saltwater pool, spa rooms by appointment, and cruiser bicycles for the bosque trail.',
  },
  {
    id: 'dairybarn',
    label: '1934 Dairy Barn Farm Shop',
    imageId: 'zone-dairybarn',
    plateNumber: 'Plate 06',
    coordinates: '35.1635° N, 106.6628° W',
    summary:
      'Open daily 8 AM to 6 PM with organic lavender apothecary goods, botanical gin, and Rio Grande pantry staples.',
  },
];

export const ROOMS: RoomData[] = [
  {
    id: 'foremans',
    wingFilter: 'foremans',
    wingLabel: 'Foreman’s House',
    name: 'The Foreman’s House',
    sqft: 1040,
    rate: 790,
    imageId: 'room-foremans',
    description:
      'Standalone historic casita with a full residential kitchen, sunlit day room, and private walled courtyard.',
    architectureNotes: [
      'Standalone historic casita, 1,040 sq ft',
      'Full residential kitchen and sunlit day room',
      'Private walled courtyard',
    ],
    policiesNote:
      'Includes saltwater courtyard pool access and complimentary cruiser bicycles for the Paseo del Bosque trail.',
  },
  {
    id: 'meem',
    wingFilter: 'meem',
    wingLabel: '1932 Meem Hacienda',
    name: 'Meem Historic Adobe Room',
    sqft: 380,
    rate: 345,
    imageId: 'room-meem',
    description:
      'Hand-carved timber vigas, wood-burning piñon kiva fireplace, and antique New Mexican textiles.',
    architectureNotes: [
      'Original 1932 John Gaw Meem wing, 380 sq ft',
      'Hand-carved timber vigas and piñon kiva fireplace',
      'Antique New Mexican textiles',
    ],
    policiesNote:
      'Includes saltwater courtyard pool access and complimentary cruiser bicycles for the Paseo del Bosque trail.',
  },
  {
    id: 'farm-modern',
    wingFilter: 'farm-modern',
    wingLabel: 'Farm Modern',
    name: 'Farm Modern King',
    sqft: 430,
    rate: 425,
    imageId: 'room-farm-modern',
    description:
      'Pitched tin roof, crisp white stucco, and French doors opening onto lavender pastures.',
    architectureNotes: [
      'Agricultural guest wing, 430 sq ft',
      'Pitched tin roof and crisp white stucco',
      'French doors onto lavender pastures',
    ],
    policiesNote:
      'Includes saltwater courtyard pool access and complimentary cruiser bicycles for the Paseo del Bosque trail.',
  },
  {
    id: 'field-suite',
    wingFilter: 'field-suite',
    wingLabel: 'Field Suites',
    name: 'Field Luxury Suite',
    sqft: 680,
    rate: 580,
    imageId: 'room-field-suite',
    description:
      'Deep adobe window seats, soaking tub, kiva hearth, and Sandia sunrise views.',
    architectureNotes: [
      'Field-view suite, 680 sq ft',
      'Deep adobe window seats with Sandia sunrise views',
      'Soaking tub and kiva hearth',
    ],
    policiesNote:
      'Includes saltwater courtyard pool access and complimentary cruiser bicycles for the Paseo del Bosque trail.',
  },
];

export const ROOM_WING_FILTERS: { id: WingFilterId; label: string }[] = [
  { id: 'all', label: 'All wings' },
  { id: 'meem', label: '1932 Meem Hacienda' },
  { id: 'farm-modern', label: 'Farm Modern' },
  { id: 'field-suite', label: 'Field Suites' },
  { id: 'foremans', label: 'Foreman’s House' },
];

export const SPA_TREATMENTS: SpaTreatment[] = [
  {
    id: 'lavender-massage-60',
    name: 'Grosso Lavender Restorative Massage',
    duration: '60 min',
    price: 175,
  },
  {
    id: 'lavender-massage-90',
    name: 'Grosso Lavender Restorative Massage',
    duration: '90 min',
    price: 245,
  },
  {
    id: 'mineral-clay-wrap',
    name: 'High-Desert Mineral Clay Wrap',
    duration: null,
    price: 195,
  },
  {
    id: 'botanical-facial',
    name: 'Botanical Courtyard Facial',
    duration: null,
    price: 185,
  },
];

export const ESTATE_AMENITIES = [
  {
    name: 'Saltwater courtyard pool',
    detail: 'Walled adobe courtyard beside Hacienda Spa',
  },
  {
    name: 'Cruiser bicycles',
    detail: 'Complimentary for the Paseo del Bosque trail',
  },
];

export const SEASONAL_OFFERS: SeasonalOffer[] = [
  {
    id: 'winter-respite',
    name: 'Winter Respite',
    benefit: '20% off midweek stays',
    summaryNote: '20% off midweek applies to eligible nights upon estate confirmation',
  },
  {
    id: 'weeknight-getaway',
    name: 'Weeknight Farm Getaway',
    benefit: '$75 Campo dining credit',
    summaryNote: '$75 Campo dining credit applies to eligible weeknight stays upon confirmation',
  },
];

export const SHOP_CATEGORIES: { id: ShopCategoryId; label: string }[] = [
  { id: 'all', label: 'All goods' },
  { id: 'apothecary', label: 'Lavender apothecary' },
  { id: 'spirits', label: 'Botanical spirits' },
  { id: 'pantry', label: 'Rio Grande pantry' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'shop-salve',
    name: 'Grosso Lavender Salve',
    category: 'apothecary',
    volumeSpec: '4 oz',
    price: 25,
    imageId: 'shop-salve',
    batchNote: 'Small-batch salve prepared with estate organic lavender.',
  },
  {
    id: 'shop-lotion',
    name: 'Organic Lavender Lotion',
    category: 'apothecary',
    volumeSpec: '8 oz',
    price: 24,
    imageId: 'shop-lotion',
    batchNote: 'Daily lotion with organic lavender distilled in copper stills.',
  },
  {
    id: 'shop-oil',
    name: 'Lavender Skin Care Oil',
    category: 'apothecary',
    volumeSpec: '4 oz',
    price: 28,
    imageId: 'shop-oil',
    batchNote: 'Skin care oil infused with June-harvested organic Grosso lavender.',
  },
  {
    id: 'shop-gin',
    name: 'Botanical Western Dry Gin',
    category: 'spirits',
    volumeSpec: '750 ml',
    price: 49,
    imageId: 'shop-gin',
    batchNote: 'Botanical dry gin poured at Bar Campo.',
  },
  {
    id: 'shop-pancake',
    name: 'Blue Corn Piñon Pancake Mix',
    category: 'pantry',
    volumeSpec: '16 oz',
    price: 14,
    imageId: 'shop-pancake',
    batchNote: 'Blue corn and piñon pantry blend from the 1934 Dairy Barn.',
  },
  {
    id: 'shop-honey',
    name: 'Estate Raw Bosque Honey',
    category: 'pantry',
    volumeSpec: '12 oz',
    price: 18,
    imageId: 'shop-honey',
    batchNote: 'Raw honey harvested along the Rio Grande bosque.',
  },
];

export const LA_QUINTA_CAPACITIES: LaQuintaCapacity[] = [
  {
    space: 'La Quinta Ballroom',
    capacity: 'Up to 180 guests',
    note: '1935 adobe pavilion',
  },
  {
    space: 'Formal Gardens',
    capacity: 'Up to 220 guests',
    note: 'Walled garden terraces',
  },
  {
    space: 'Full Estate Buyout',
    capacity: '45 guest rooms',
    note: 'All wings, Campo, and 1935 La Quinta',
  },
];

export const GATHERING_TYPES = [
  'Wedding celebration',
  'Executive or culinary retreat',
  'Family milestone dinner',
  'Full estate buyout',
] as const;

export const NAV_LINKS = [
  { href: '#grounds', label: 'Grounds' },
  { href: '#rooms', label: 'Rooms' },
  { href: '#campo', label: 'Campo' },
  { href: '#farm-shop', label: 'Farm shop' },
  { href: '#la-quinta', label: 'La Quinta' },
] as const;
