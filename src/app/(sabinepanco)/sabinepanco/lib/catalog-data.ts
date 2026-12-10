import type { AccessoryId } from './sabine-logic';

export interface FlagshipProduct {
  id: string;
  sku: string;
  name: string;
  price: number;
  summary: string;
  compareNote: string;
  image: string;
  imageAlt: string;
  specs: {
    dimensions: string;
    weight: string;
    surfaces: string;
    care: string;
  };
}

export interface CompanionAccessory {
  id: AccessoryId;
  sku: string;
  origin: string;
  name: string;
  price: number;
  image: string;
  imageAlt: string;
}

export interface FoundryStage {
  index: string;
  title: string;
  metric: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
}

export interface FieldStory {
  id: string;
  kicker: string;
  title: string;
  location: string;
  tempRating: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  spanClass: string;
  aspectClass: string;
  dossier: {
    heatProfile: string;
    oilNote: string;
    dish: string;
    fieldNotes: string[];
    method: string[];
  };
}

export const FLAGSHIP_PRODUCTS: FlagshipProduct[] = [
  {
    id: 'original-11',
    sku: 'SB-11-ORIG',
    name: 'The Original 11" Skillet',
    price: 225,
    compareNote: '3 lb 14 oz · Pre-seasoned 500 °F',
    summary:
      '12-gauge US carbon steel, solid copper rivets, and 500 °F grapeseed finish.',
    image: '/templates/sabinepanco/sku-original-11.jpg',
    imageAlt:
      'The Original 11-inch Sabine Pan Co. carbon steel skillet on warm unbleached linen showing copper rivets and triangular handle cutout',
    specs: {
      dimensions: '11.0" rim · 8.5" flat sear floor · 1.75" walls · 20.25" long',
      weight: '3 lb 14 oz (12-gauge · 0.105" US carbon steel)',
      surfaces: 'Gas, glass-top induction, electric, oven to 900 °F, open coals',
      care: 'Rinse warm with chainmail, heat-dry, wipe lightly with grapeseed oil.',
    },
  },
  {
    id: 'complete-set',
    sku: 'SB-11-COMP',
    name: 'The Original Complete Set',
    price: 320,
    compareNote: 'Skillet + 4 Accessories · Save $10',
    summary:
      'Original 11" Skillet with waxed bag, leather handle cover, chainmail, and balm.',
    image: '/templates/sabinepanco/sku-complete-set.jpg',
    imageAlt:
      'Overhead flat-lay of The Original Complete Set with carbon steel skillet, waxed canvas bag, saddle leather handle cover, chainmail scrubber, and grapeseed wax tin',
    specs: {
      dimensions: '11" skillet + 15-oz waxed bag + leather sleeve + chainmail + 2-oz tin',
      weight: '5 lb 4 oz complete field kit',
      surfaces: 'Stovetop, oven, and camp chuckbox ready',
      care: 'Brush canvas dry; oil skillet after acidic cooks.',
    },
  },
  {
    id: 'accessory-set',
    sku: 'SB-ACC-KIT',
    name: 'Carbon Steel Accessory Set',
    price: 105,
    compareNote: 'All 4 Companions · Save $17',
    summary:
      'Saddle-leather handle cover, waxed canvas tote, 316L chainmail, and seasoning tin.',
    image: '/templates/sabinepanco/sku-accessory-kit.jpg',
    imageAlt:
      'Carbon Steel Accessory Set showing stainless steel chainmail scrubber, grapeseed seasoning wax tin, and stitched saddle-leather handle cover',
    specs: {
      dimensions: 'Tailored to the Sabine 11" rim and handle flange',
      weight: '1 lb 6 oz combined kit',
      surfaces: 'Fits 10"–12" carbon steel and cast iron skillets',
      care: 'Dishwasher-safe 316L chainmail; store balm cool.',
    },
  },
];

export const COMPANION_ACCESSORIES: CompanionAccessory[] = [
  {
    id: 'leather-sleeve',
    sku: 'SB-LTH-01',
    origin: 'Springville, UT',
    name: 'Saddle-Leather Handle Cover',
    price: 34,
    image: '/templates/sabinepanco/acc-leather-sleeve.jpg',
    imageAlt: 'Stitched cognac full-grain saddle-leather skillet handle cover sleeve',
  },
  {
    id: 'waxed-bag',
    sku: 'SB-BAG-01',
    origin: 'East Texas Sewn',
    name: 'Waxed Canvas Skillet Bag',
    price: 48,
    image: '/templates/sabinepanco/acc-waxed-bag.jpg',
    imageAlt: 'Heavy tan Texas waxed canvas skillet carry bag with leather handle and brass hardware',
  },
  {
    id: 'chainmail',
    sku: 'SB-CHN-01',
    origin: '316L Stainless',
    name: 'Chainmail Scrubber',
    price: 22,
    image: '/templates/sabinepanco/acc-chainmail.jpg',
    imageAlt: 'Fine-ring stainless steel chainmail cookware scrubber on linen',
  },
  {
    id: 'seasoning-tin',
    sku: 'SB-TIN-01',
    origin: 'Gilmer Poured',
    name: '500 °F Seasoning Tin',
    price: 18,
    image: '/templates/sabinepanco/acc-seasoning-tin.jpg',
    imageAlt: 'Brushed metal tin of organic grapeseed seasoning wax with wooden spreader',
  },
];

export const FOUNDRY_STAGES: FoundryStage[] = [
  {
    index: '01',
    title: '12-Gauge Steel Pressing',
    metric: '0.105" US Steel',
    description:
      'Cold-drawn in a single 180-ton strike with an 8.5" flat sear floor and zero welded seams.',
    image: '/templates/sabinepanco/sku-original-11.jpg',
    imageAlt: 'Formed 12-gauge American carbon steel skillet silhouette showing sloped walls and thick rim',
    imagePosition: 'object-center',
  },
  {
    index: '02',
    title: 'Hand-Set Copper Rivets',
    metric: 'Solid C110 Copper',
    description:
      'Two solid American copper rivets peened flush on a cast anvil so the handle never loosens.',
    image: '/templates/sabinepanco/gilmer-foundry-craft.jpg',
    imageAlt: 'Gilmer craftsman hand-peening solid American copper rivets into a dark carbon steel skillet on an anvil horn',
    imagePosition: 'object-center',
  },
  {
    index: '03',
    title: '500 °F Grapeseed Bake',
    metric: '60-Min Oven Cure',
    description:
      'Baked one hour in organic grapeseed oil for a slick, PFOA-free finish ready out of the box.',
    image: '/templates/sabinepanco/patina-cycle-01.jpg',
    imageAlt: 'Macro view of a 500-degree freshly oven-baked carbon steel skillet glowing golden-amber bronze with bright copper rivets',
    imagePosition: 'object-center',
  },
  {
    index: '04',
    title: 'Underside Serial Stamp',
    metric: 'Lifetime Guarantee',
    description:
      'Die-stamped beneath the copper flange and logged in Gilmer for transferable lifetime coverage.',
    image: '/templates/sabinepanco/patina-cycle-100.jpg',
    imageAlt: 'Aged obsidian heirloom carbon steel skillet rim and riveted handle on dark stone',
    imagePosition: 'object-top',
  },
];

export const FIELD_STORIES: FieldStory[] = [
  {
    id: 'campfire-coals',
    kicker: 'Open Fire',
    title: 'Directly on Mesquite Coals',
    location: 'Sabine River, TX',
    tempRating: '640 °F',
    excerpt:
      '12-gauge mass absorbs ember spikes without warping, building a mahogany ribeye crust in six minutes.',
    image: '/templates/sabinepanco/field-hearth-sear.jpg',
    imageAlt: 'Seasoned Sabine carbon steel skillet searing a thick ribeye with rosemary and garlic butter over live flames',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
    dossier: {
      heatProfile: '620–680 °F direct coals · 4-min preheat',
      oilNote: '1 tbsp beef tallow or grapeseed oil',
      dish: 'Cast-Crust Ribeye with Rosemary & Garlic Butter',
      fieldNotes: [
        'Rake hardwood embers into an even 2-inch bed so the 8.5" floor sits level.',
        'At 3 lb 14 oz, it cools twice as fast as cast iron when pulled off coals for butter basting.',
        'Slip the saddle-leather sleeve onto the handle before lifting off the grate.',
      ],
      method: [
        'Preheat dry until faint wisps appear, then sear a dry-brined ribeye 2:45 per side.',
        'Slide off direct coals and baste with crushed garlic, rosemary, and butter for 75 seconds.',
      ],
    },
  },
  {
    id: 'induction-sear',
    kicker: 'Induction',
    title: 'Dead-Flat Glass-Top Sear',
    location: 'Austin Kitchen',
    tempRating: '510 °F',
    excerpt:
      'Ferromagnetic 1018 carbon steel couples cleanly with induction coils for crisp fish skin without warping.',
    image: '/templates/sabinepanco/patina-cycle-100.jpg',
    imageAlt: 'Deep satin obsidian mirror-black carbon steel skillet flat sear floor',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/5]',
    dossier: {
      heatProfile: 'Medium-high induction (Level 7/10) · 90-sec ramp',
      oilNote: '2 tsp cold-pressed grapeseed oil',
      dish: 'Crispy-Skin Gulf Redfish with Browned Capers',
      fieldNotes: [
        'Step induction power up gradually rather than hitting Boost on a cold pan.',
        '0.105" 12-gauge steel resists the spinning-pan bow common to thinner carbon steel.',
      ],
      method: [
        'Press dry, scored fillets flat into shimmering oil for 25 seconds.',
        'Cook 80% skin-side down, then flip 45 seconds in foaming brown butter and capers.',
      ],
    },
  },
  {
    id: 'complete-camp-kit',
    kicker: 'Oven & Camp',
    title: 'Oven to Waxed Canvas',
    location: 'Big Bend, TX',
    tempRating: '900 °F',
    excerpt:
      'Bake crisp skillet cornbread at 450 °F, wipe clean with warm water and chainmail, and stow in waxed canvas.',
    image: '/templates/sabinepanco/sku-complete-set.jpg',
    imageAlt: 'Sabine skillet packed alongside Texas waxed canvas bag, saddle leather handle cover, chainmail, and seasoning tin',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
    dossier: {
      heatProfile: '450 °F oven bake · 22 minutes',
      oilNote: '2 tbsp rendered bacon drippings',
      dish: 'Stone-Ground Buttermilk Skillet Cornbread',
      fieldNotes: [
        '1.75" sloped walls release lace-edged cornbread cleanly with a single invert.',
        '316L chainmail lifts crisp bits with hot water while keeping the dark patina intact.',
      ],
      method: [
        'Heat skillet in a 450 °F oven for 10 minutes with bacon drippings pooled on the floor.',
        'Pour batter straight into sizzling fat and bake 20–22 minutes until deep amber.',
      ],
    },
  },
  {
    id: 'gilmer-family-bench',
    kicker: 'Gilmer Bench',
    title: 'Struck & Inspected by Hand',
    location: 'Upshur County, TX',
    tempRating: '12-GA',
    excerpt:
      'Every sixty-pan batch is pressed, hand-riveted, baked, and stamped under one roof in East Texas.',
    image: '/templates/sabinepanco/gilmer-foundry-craft.jpg',
    imageAlt: 'East Texas craftsman inspecting and hand-setting copper rivets on a carbon steel skillet over an anvil',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
    imagePosition: 'object-[50%_35%]',
    dossier: {
      heatProfile: '60-minute 500 °F deck oven cure',
      oilNote: '100% organic cold-pressed grapeseed oil',
      dish: 'Gilmer Workshop Quality Standard',
      fieldNotes: [
        'Mill-certified domestic American carbon steel with hand-chamfered drip-free rims.',
        'If a rivet ever loosens decades from now, send it back to Gilmer for lifetime service.',
      ],
      method: [
        'Verify 8.5" floor flatness on a granite surface plate.',
        'Peen twin C110 copper rivets flush and stamp the underside serial.',
      ],
    },
  },
];
