export type MenuCategory = 'pastries' | 'sourdough' | 'espresso';
export type DietaryTag = 'vegan' | 'vegetarian' | 'nut-free';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  seasonNote: string;
  bakeWindow: string;
  ingredients: string[];
  allergens: string[];
  dietary: DietaryTag[];
  pairing: string;
  image?: string;
  imageAlt?: string;
  previewImage: string;
  previewAlt: string;
  featured?: boolean;
  weekendOnly?: boolean;
}

export interface BakeSlot {
  id: string;
  time: string;
  item: string;
  batchSize: string;
  category: MenuCategory;
  note: string;
}

export interface DaySchedule {
  days: string;
  dayIndices: number[]; // 0 = Sun, 1 = Mon ... 6 = Sat
  openTime: string;
  closeTime: string;
  label: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  since: string;
  itemOrdered: string;
  rating: number;
  quote: string;
}

export interface CateringPackageOption {
  id: 'pastries' | 'sourdough' | 'coffee';
  label: string;
  detail: string;
  perGuestMin: number;
  perGuestMax: number;
}

export const STORE_INFO = {
  name: 'Alder & Crumb',
  neighborhood: 'Ballard, Seattle',
  addressLine1: '5418 Ballard Ave NW',
  addressLine2: 'Seattle, WA 98107',
  fullAddress: '5418 Ballard Ave NW, Seattle, WA 98107',
  phone: '(206) 555-0194',
  email: 'hello@alderandcrumb.com',
  cateringEmail: 'catering@alderandcrumb.com',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=5418+Ballard+Ave+NW+Seattle+WA+98107',
};

export const STORE_HOURS: DaySchedule[] = [
  {
    days: 'Monday – Tuesday',
    dayIndices: [1, 2],
    openTime: '07:00',
    closeTime: '15:00',
    label: '7:00 AM – 3:00 PM',
  },
  {
    days: 'Wednesday – Friday',
    dayIndices: [3, 4, 5],
    openTime: '06:30',
    closeTime: '16:30',
    label: '6:30 AM – 4:30 PM',
  },
  {
    days: 'Saturday – Sunday',
    dayIndices: [0, 6],
    openTime: '07:00',
    closeTime: '16:00',
    label: '7:00 AM – 4:00 PM',
  },
];

export const BAKE_SCHEDULES: Record<'weekday' | 'weekend', BakeSlot[]> = {
  weekday: [
    {
      id: 'wk-1',
      time: '06:30',
      item: 'Butter Croissants & Pain au Chocolat',
      batchSize: '48 pieces',
      category: 'pastries',
      note: 'First warm pull',
    },
    {
      id: 'wk-2',
      time: '07:30',
      item: 'Cardamom Buns & Citrus Danishes',
      batchSize: '36 pieces',
      category: 'pastries',
      note: 'Honey glazed',
    },
    {
      id: 'wk-3',
      time: '09:00',
      item: 'Ballard Country Sourdough Boule',
      batchSize: '40 loaves',
      category: 'sourdough',
      note: '36-hour cold proof',
    },
    {
      id: 'wk-4',
      time: '10:30',
      item: 'Seeded Rye & Spelt Bâtard',
      batchSize: '24 loaves',
      category: 'sourdough',
      note: 'Toasted seed crust',
    },
    {
      id: 'wk-5',
      time: '12:00',
      item: 'Rosemary & Sea Salt Focaccia',
      batchSize: '18 slabs',
      category: 'sourdough',
      note: 'Warm midday bake',
    },
  ],
  weekend: [
    {
      id: 'we-1',
      time: '07:00',
      item: 'Croissants, Buns & Kouign-Amann',
      batchSize: '72 pieces',
      category: 'pastries',
      note: 'Weekend double-bake',
    },
    {
      id: 'we-2',
      time: '08:15',
      item: 'Blood Orange & Pistachio Danish',
      batchSize: '44 pieces',
      category: 'pastries',
      note: 'Seasonal citrus release',
    },
    {
      id: 'we-3',
      time: '09:30',
      item: 'Country Sourdough & Olive Boule',
      batchSize: '60 loaves',
      category: 'sourdough',
      note: 'Market morning batch',
    },
    {
      id: 'we-4',
      time: '11:00',
      item: 'Seeded Rye & Spelt Bâtard',
      batchSize: '32 loaves',
      category: 'sourdough',
      note: 'Heritage whole grain',
    },
    {
      id: 'we-5',
      time: '13:00',
      item: 'Country Loaf & Cinnamon Knots',
      batchSize: '28 pieces',
      category: 'sourdough',
      note: 'Final oven pull',
    },
  ],
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'butter-croissant',
    name: 'Cultured Butter Croissant',
    category: 'pastries',
    price: 5.25,
    description: 'Crisp three-day sourdough lamination with cultured butter.',
    seasonNote: 'Daily staple',
    bakeWindow: '6:30 AM & 8:30 AM',
    ingredients: ['Organic wheat flour', 'Cultured butter', 'Sourdough levain', 'Sea salt', 'Raw cane sugar'],
    allergens: ['Wheat', 'Dairy', 'Eggs'],
    dietary: ['vegetarian', 'nut-free'],
    pairing: 'Oat Cortado or Double Espresso',
    image: '/templates/aldercrumb/pastries-croissant.jpg',
    imageAlt: 'Flaky golden sourdough croissants and cardamom morning buns on stoneware',
    previewImage: '/templates/aldercrumb/pastries-croissant.jpg',
    previewAlt: 'Flaky golden sourdough croissants and cardamom morning buns on stoneware',
    featured: true,
  },
  {
    id: 'blood-orange-danish',
    name: 'Blood Orange & Pistachio Danish',
    category: 'pastries',
    price: 6.75,
    description: 'Mascarpone cream, roasted blood orange, thyme, and pistachio.',
    seasonNote: 'Winter citrus',
    bakeWindow: '7:30 AM daily',
    ingredients: ['Laminated dough', 'Mascarpone cream', 'Blood orange', 'Pistachios', 'Lemon thyme', 'Honey'],
    allergens: ['Wheat', 'Dairy', 'Eggs', 'Tree nuts'],
    dietary: ['vegetarian'],
    pairing: 'Honey Cardamom Latte',
    image: '/templates/aldercrumb/citrus-danish.jpg',
    imageAlt: 'Square laminated sourdough danishes topped with roasted blood orange, mascarpone, and pistachios',
    previewImage: '/templates/aldercrumb/citrus-danish.jpg',
    previewAlt: 'Square laminated sourdough danishes topped with roasted blood orange, mascarpone, and pistachios',
    featured: true,
  },
  {
    id: 'cardamom-morning-bun',
    name: 'Swirled Cardamom Morning Bun',
    category: 'pastries',
    price: 5.75,
    description: 'Cracked green cardamom, brown butter, and orange zest.',
    seasonNote: 'House favorite',
    bakeWindow: '7:30 AM daily',
    ingredients: ['Wheat flour', 'Brown butter', 'Green cardamom', 'Orange zest', 'Raw sugar'],
    allergens: ['Wheat', 'Dairy', 'Eggs'],
    dietary: ['vegetarian', 'nut-free'],
    pairing: 'Single-Origin Filter Drip',
    previewImage: '/templates/aldercrumb/pastries-croissant.jpg',
    previewAlt: 'Cardamom morning buns swirled beside croissants on stoneware',
  },
  {
    id: 'kouign-amann',
    name: 'Salted Buckwheat Kouign-Amann',
    category: 'pastries',
    price: 6.25,
    description: 'Caramelized buckwheat pastry with flaky sea salt crust.',
    seasonNote: 'Weekends only',
    bakeWindow: '7:00 AM Sat–Sun',
    ingredients: ['Wheat flour', 'Buckwheat flour', 'Cultured butter', 'Cane sugar', 'Flaky sea salt'],
    allergens: ['Wheat', 'Dairy'],
    dietary: ['vegetarian', 'nut-free'],
    pairing: 'Americano or Cold Brew',
    previewImage: '/templates/aldercrumb/pastries-croissant.jpg',
    previewAlt: 'Golden caramelized laminated morning pastries on linen',
    weekendOnly: true,
  },
  {
    id: 'pear-almond-galette',
    name: 'Spiced Anjou Pear Galette',
    category: 'pastries',
    price: 6.5,
    description: 'Plant-based rye crust with roasted pears and ginger glaze.',
    seasonNote: 'Orchard bake',
    bakeWindow: '8:00 AM daily',
    ingredients: ['Whole grain rye', 'Organic olive oil', 'Anjou pears', 'Crystallized ginger', 'Vanilla bean'],
    allergens: ['Wheat'],
    dietary: ['vegan', 'vegetarian', 'nut-free'],
    pairing: 'Oat Milk Latte',
    previewImage: '/templates/aldercrumb/citrus-danish.jpg',
    previewAlt: 'Seasonal fruit pastry plated on matte stoneware beside morning coffee',
  },
  {
    id: 'country-sourdough',
    name: 'Ballard Country Sourdough Boule',
    category: 'sourdough',
    price: 10.5,
    description: 'Stone-milled Red Fife loaf, 36-hour slow cold proof.',
    seasonNote: 'Signature loaf',
    bakeWindow: '9:00 AM daily',
    ingredients: ['Organic bread flour', 'Stone-milled Red Fife', 'Filtered water', 'Sourdough starter', 'Sea salt'],
    allergens: ['Wheat'],
    dietary: ['vegan', 'vegetarian', 'nut-free'],
    pairing: 'Salted butter & flaky sea salt',
    image: '/templates/aldercrumb/sourdough-loaf.jpg',
    imageAlt: 'Sliced round country sourdough boule showing blistered crust and open crumb',
    previewImage: '/templates/aldercrumb/sourdough-loaf.jpg',
    previewAlt: 'Sliced round country sourdough boule showing blistered crust and open crumb',
    featured: true,
  },
  {
    id: 'seeded-rye-spelt',
    name: 'Seeded Rye & Heritage Spelt Bâtard',
    category: 'sourdough',
    price: 11.75,
    description: '40% rye and spelt rolled in pumpkin, flax, and sesame.',
    seasonNote: 'Winter harvest',
    bakeWindow: '10:30 AM daily',
    ingredients: ['Whole rye flour', 'Heritage spelt', 'Pumpkin seeds', 'Flax seeds', 'Sesame seeds', 'Sea salt'],
    allergens: ['Wheat', 'Sesame'],
    dietary: ['vegan', 'vegetarian', 'nut-free'],
    pairing: 'Smoked trout or whipped ricotta',
    image: '/templates/aldercrumb/seeded-rye.jpg',
    imageAlt: 'Dark rustic seeded rye and heritage spelt sourdough loaf on a floured wooden peel',
    previewImage: '/templates/aldercrumb/seeded-rye.jpg',
    previewAlt: 'Dark rustic seeded rye and heritage spelt sourdough loaf on a floured wooden peel',
    featured: true,
  },
  {
    id: 'rosemary-focaccia',
    name: 'Sea Salt & Rosemary Focaccia',
    category: 'sourdough',
    price: 8.5,
    description: 'Olive oil dimpled slab with garden rosemary and sea salt.',
    seasonNote: 'Warm at noon',
    bakeWindow: '12:00 PM Wed–Sun',
    ingredients: ['Organic wheat flour', 'Extra virgin olive oil', 'Fresh rosemary', 'Flaky sea salt', 'Levain'],
    allergens: ['Wheat'],
    dietary: ['vegan', 'vegetarian', 'nut-free'],
    pairing: 'Espresso Tonic or midday tartine',
    previewImage: '/templates/aldercrumb/sourdough-loaf.jpg',
    previewAlt: 'Naturally leavened hearth bread resting on a worn walnut cutting board',
  },
  {
    id: 'olive-thyme-boule',
    name: 'Castelvetrano Olive & Thyme Loaf',
    category: 'sourdough',
    price: 12.0,
    description: 'Brined green olives, cracked black pepper, and fresh thyme.',
    seasonNote: 'Weekends only',
    bakeWindow: '9:30 AM Sat–Sun',
    ingredients: ['Organic wheat flour', 'Castelvetrano olives', 'Fresh thyme', 'Black pepper', 'Levain'],
    allergens: ['Wheat'],
    dietary: ['vegan', 'vegetarian', 'nut-free'],
    pairing: 'Soft goat cheese & chilled white',
    previewImage: '/templates/aldercrumb/seeded-rye.jpg',
    previewAlt: 'Artisan sourdough loaf resting on a wooden baker peel beside linen towel',
    weekendOnly: true,
  },
  {
    id: 'oat-tulip-latte',
    name: 'Silky Oat Milk Latte',
    category: 'espresso',
    price: 5.75,
    description: 'Double house espresso over velvety steamed barista oat milk.',
    seasonNote: 'Most ordered',
    bakeWindow: 'All day from open',
    ingredients: ['House seasonal espresso blend', 'Organic barista oat milk'],
    allergens: ['Oats'],
    dietary: ['vegan', 'vegetarian', 'nut-free'],
    pairing: 'Cultured Butter Croissant',
    image: '/templates/aldercrumb/espresso-latte.jpg',
    imageAlt: 'Ceramic cup of silky oat milk latte with tulip pour beside brass espresso portafilter',
    previewImage: '/templates/aldercrumb/espresso-latte.jpg',
    previewAlt: 'Ceramic cup of silky oat milk latte with tulip pour beside brass espresso portafilter',
    featured: true,
  },
  {
    id: 'honey-cardamom-latte',
    name: 'Wildflower Honey Cardamom Latte',
    category: 'espresso',
    price: 6.25,
    description: 'House cardamom syrup and Skagit Valley wildflower honey.',
    seasonNote: 'Winter feature',
    bakeWindow: 'All day from open',
    ingredients: ['House espresso', 'Skagit Valley honey', 'Green cardamom infusion', 'Whole or oat milk'],
    allergens: ['Dairy (optional)'],
    dietary: ['vegetarian', 'nut-free'],
    pairing: 'Blood Orange & Pistachio Danish',
    previewImage: '/templates/aldercrumb/espresso-latte.jpg',
    previewAlt: 'Warm ceramic cup of specialty espresso latte in morning light',
  },
  {
    id: 'maple-oat-cortado',
    name: 'Brown Butter Maple Cortado',
    category: 'espresso',
    price: 5.25,
    description: 'Ristretto, warm milk, amber maple syrup, and sea salt.',
    seasonNote: 'Seasonal pour',
    bakeWindow: 'All day from open',
    ingredients: ['Ristretto espresso', 'Amber maple syrup', 'Pinch of sea salt', 'Whole or oat milk'],
    allergens: ['Dairy (optional)'],
    dietary: ['vegetarian', 'nut-free'],
    pairing: 'Swirled Cardamom Morning Bun',
    previewImage: '/templates/aldercrumb/espresso-latte.jpg',
    previewAlt: 'Silky microfoam coffee beside brass espresso portafilter',
  },
  {
    id: 'double-espresso',
    name: 'Single-Origin Double Espresso',
    category: 'espresso',
    price: 4.0,
    description: 'Rotating washed lot with citrus aroma and cocoa finish.',
    seasonNote: 'Micro-lot',
    bakeWindow: 'All day from open',
    ingredients: ['Freshly ground single-origin coffee beans', 'Filtered water'],
    allergens: [],
    dietary: ['vegan', 'vegetarian', 'nut-free'],
    pairing: 'Sparkling mineral water',
    previewImage: '/templates/aldercrumb/espresso-latte.jpg',
    previewAlt: 'Freshly extracted specialty espresso bar setup in sunlight',
  },
];

export const CUSTOMER_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Hannah Lindholm',
    role: 'Architect on Market St',
    since: 'Regular since 2023',
    itemOrdered: 'Cardamom Morning Bun',
    rating: 5,
    quote:
      'The 7:30 AM cardamom pull starts every Friday right. Truly flaky lamination and balanced espresso.',
  },
  {
    id: 'rev-2',
    author: 'David Okonkwo',
    role: 'Ballard Neighbor',
    since: 'Regular since 2024',
    itemOrdered: 'Seeded Rye Bâtard',
    rating: 5,
    quote:
      'Our go-to weekly loaf. It stays tender for four full days and makes unbeatable Sunday toast.',
  },
  {
    id: 'rev-3',
    author: 'Claire Sato',
    role: 'Northshore Maritime',
    since: 'Catering client',
    itemOrdered: 'Pastry Boxes & Carafes',
    rating: 5,
    quote:
      'Catering for 45 arrived warm, clearly labeled, and gone before ten.',
  },
];

export const CATERING_PACKAGES: CateringPackageOption[] = [
  {
    id: 'pastries',
    label: 'Assorted Pastry Boxes',
    detail: 'Croissants, morning buns, seasonal danishes & vegan galettes',
    perGuestMin: 7,
    perGuestMax: 10,
  },
  {
    id: 'sourdough',
    label: 'Sourdough Loaves & Spreads',
    detail: 'Sliced country boules, seeded rye & cultured butter',
    perGuestMin: 5,
    perGuestMax: 8,
  },
  {
    id: 'coffee',
    label: 'Batch Coffee Carafes',
    detail: '96 oz airpots with cups, raw sugar & barista oat milk',
    perGuestMin: 4,
    perGuestMax: 6,
  },
];
