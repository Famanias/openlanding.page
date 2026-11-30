import type { ScopeTypeId } from './estimator';

export interface TradeScopeItem {
  id: ScopeTypeId;
  index: string;
  title: string;
  rateLabel: string;
  unitPriceEstimate: number;
  bagUnitLabel: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  imagePrompt: string;
  laserDatumLabel: string;
  laserDepthLabel: string;
  subgradeLayers: string[];
  warrantySpec: string;
  astmStandard: string;
}

export const TRADE_SCOPES: TradeScopeItem[] = [
  {
    id: 'retaining-wall',
    index: '01',
    title: 'Dry-Laid Retaining Wall',
    rateLabel: '$86 / face sq ft base',
    unitPriceEstimate: 8600,
    bagUnitLabel: '100 face sq ft baseline block',
    summary: '1-in-6 gravity batter · Geogrid + 12" washed #57 backfill for frost-free Appalachian hillsides.',
    imageSrc: '/templates/coursegrade/service-retaining-wall.jpg',
    imageAlt: 'Dry-laid Appalachian sandstone retaining wall with battered face and thermal bluestone coping',
    imagePrompt:
      'Architectural dry-laid Appalachian sandstone retaining wall with tight running-bond joints, battered 1-in-6 slope face, and crisp bluestone coping capping a terraced residential hillside.',
    laserDatumLabel: '1:6 BATTER · +4.6 FT',
    laserDepthLabel: '12" #57 BACKFILL + 4" TOE DRAIN',
    subgradeLayers: [
      'Compacted 8" crushed #57 leveling pad below frost line',
      '12" minimum washed #57 clean angular drainage heel behind every course',
      'Mirafi 140N non-woven separation fabric wrapping backfill against red clay',
      'Perforated 4" SDR-35 rigid toe drain pitched 2.0% to daylight outfall',
      'Full-depth through-stones every 36" horizontal & 2" thermal bluestone coping',
    ],
    warrantySpec: '15-Year Structural Settling & Frost-Heave Bond · NC LGC #84192',
    astmStandard: 'ASTM C616 Sandstone · NCMA Segmental & Dry-Stone Spec',
  },
  {
    id: 'bluestone-terrace',
    index: '02',
    title: 'Thermal Bluestone Terrace',
    rateLabel: '$48 / sq ft base',
    unitPriceEstimate: 14400,
    bagUnitLabel: '300 sq ft terrace baseline',
    summary: '1.5" cleft Pennsylvania bluestone · 8" open-graded base pitched 2.4% away from foundation sills.',
    imageSrc: '/templates/coursegrade/service-bluestone-patio.jpg',
    imageAlt: 'Precision-set Pennsylvania thermal bluestone courtyard terrace with #89 granite chip joints',
    imagePrompt:
      'Precision-set thermal cleft bluestone courtyard patio with tight polymeric-free #89 granite chip joints meeting dark steel landscape edging and ornamental grasses.',
    laserDatumLabel: '2.4% PITCH AWAY →',
    laserDepthLabel: '8" #57 OPEN BASE · 40% VOIDS',
    subgradeLayers: [
      'Laser-planed clay subgrade pitched 2.4% strictly away from house sill plate',
      '8oz needle-punched geotextile fabric separating native clay from aggregate',
      '8" compacted lifts of washed #57 blue granite (zero fines, 14.8 in/hr drainage)',
      '1.25" screeded ASTM #89 angular granite bedding course',
      '1.5" select Pennsylvania thermal bluestone with swept #89 chip joints',
    ],
    warrantySpec: '15-Year Zero-Heave, Zero-Ponding Plane Guarantee',
    astmStandard: 'ASTM C615 Thermal Flagstone · ICPI Permeable Open-Base',
  },
  {
    id: 'french-drain',
    index: '03',
    title: 'Foundation French Drain & Grading',
    rateLabel: '$42 / linear ft base',
    unitPriceEstimate: 4200,
    bagUnitLabel: '100 linear ft trench baseline',
    summary: '4" perforated SDR-35 pipe · Cast-iron catch basins routing cloudburst runoff underground to daylight.',
    imageSrc: '/templates/coursegrade/service-french-drain.jpg',
    imageAlt: 'Foundation perimeter French drain with cast-iron catch basin grate in washed river granite',
    imagePrompt:
      'Neatly excavated residential foundation perimeter trench lined with non-woven filter fabric, washed river stone, and heavy-duty cast-iron atrium drain grates pitched cleanly away from a brick foundation.',
    laserDatumLabel: '2.2% INVERT SLOPE →',
    laserDepthLabel: '24" TRENCH · 4" SDR-35 PIPE',
    subgradeLayers: [
      'Laser-checked 2.0–2.4% continuous downhill trench invert with zero bellies',
      'Full burrito-wrap 8oz non-woven filter fabric locking out Piedmont silt',
      '4" heavy-wall perforated SDR-35 rigid PVC (never corrugated flex tubing)',
      'Dedicated solid SDR-35 downspout lines bypassing perforated gravel bed',
      'Flush H-20 rated cast-iron catch basins & rodent-screened pop-up or daylight outfall',
    ],
    warrantySpec: '15-Year Flow-Rate & Zero-Clog Camera-Inspected Warranty',
    astmStandard: 'ASTM D3034 SDR-35 Rigid Sewer & Drain Standard',
  },
];

export interface MasonryTourStage {
  id: string;
  index: string;
  title: string;
  metric: string;
  description: string;
  technicalNote: string;
  imageSrc: string;
  imageAlt: string;
  imagePrompt: string;
  laserDatumLabel: string;
  laserDepthLabel: string;
}

export const MASONRY_STAGES: MasonryTourStage[] = [
  {
    id: 'laser-plane',
    index: '01',
    title: 'Rotary Transit Laser Plane',
    metric: '±0.08 IN TOLERANCE',
    description:
      'Every terrace and footing trench is pitched a verified 2.0%–2.4% away from foundation sill plates before a single pallet of stone arrives on site.',
    technicalNote: 'Dual-grade Spectra rotary transit logged at 8-foot grid stations.',
    imageSrc: '/templates/coursegrade/macro-laser-grade.jpg',
    imageAlt: 'Red rotary transit laser line crossing a calibrated grade rod over crushed granite subgrade',
    imagePrompt:
      'Glowing red rotary transit laser beam hitting a calibrated surveyor grade rod over laser-planed gravel subgrade at dusk.',
    laserDatumLabel: 'DATUM 0.00 → -2.4%',
    laserDepthLabel: 'SUBGRADE CUT -10.5"',
  },
  {
    id: 'geotextile-57',
    index: '02',
    title: 'Non-Woven Geotextile & #57 Stone',
    metric: '40% VOID RESERVOIR',
    description:
      '40% open void space locks angular washed granite together under plate compaction while letting 100-year cloudburst surges drain straight downward instead of sheeting across joints.',
    technicalNote: 'ASTM #57 double-washed granite · 0.0% quarry dust fines.',
    imageSrc: '/templates/coursegrade/subgrade-stone-base.jpg',
    imageAlt: 'Non-woven geotextile separation fabric topped with angular washed #57 crushed granite and screed pipe',
    imagePrompt:
      'Clean compacted geotextile separation fabric topped with angular washed #57 crushed blue granite aggregate and a screeded leveling pipe.',
    laserDatumLabel: '14.8 IN/HR PERCOLATION',
    laserDepthLabel: '8" COMPACTED #57 LIFT',
  },
  {
    id: 'heart-stones',
    index: '03',
    title: 'Running-Bond Heart Stones',
    metric: '1-OVER-2 INTERLOCK',
    description:
      'One-over-two dry-stone joints are pinned internally with full-width through-stones and tight hearting so retaining walls flex subtly with Appalachian freeze-thaw cycles without ever cracking.',
    technicalNote: 'Zero mortar pockets to trap frost water behind face courses.',
    imageSrc: '/templates/coursegrade/service-retaining-wall.jpg',
    imageAlt: 'Hand-fitted dry-laid running-bond sandstone courses with tight heart-stone interlocking joints',
    imagePrompt:
      'Hand-chiseled dry-laid Appalachian sandstone retaining wall with tight running-bond heart-stone interlocking joints.',
    laserDatumLabel: '1:6 GRAVITY BATTER',
    laserDepthLabel: 'THROUGH-STONE @ 36" O.C.',
  },
  {
    id: 'catch-basins',
    index: '04',
    title: 'Cast-Iron Perimeter Catch Basins',
    metric: '2,840 GAL/HR OUTFALL',
    description:
      'Flush cast-iron perimeter grates capture hard roof-downspout surges and driveway sheet flow, routing storm volumes underground past mature tree root zones to armored daylight outfalls.',
    technicalNote: 'Solid SDR-35 dedicated trunk lines separated from French drain gravel.',
    imageSrc: '/templates/coursegrade/service-french-drain.jpg',
    imageAlt: 'Heavy cast-iron storm catch basin grate flush with bluestone and washed river granite',
    imagePrompt:
      'Heavy cast-iron storm catch basin flush with stone coping and washed river granite beside a brick foundation.',
    laserDatumLabel: 'INVERT -22.4" TO DAYLIGHT',
    laserDepthLabel: '4" SDR-35 + CAST IRON',
  },
];

export interface FieldSurveyProject {
  id: string;
  code: string;
  title: string;
  location: string;
  scopeSummary: string;
  primaryMetric: string;
  secondaryMetric: string;
  toleranceMetric: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition: string;
  laserDatumLabel: string;
  laserDepthLabel: string;
  dossier: {
    completedDate: string;
    soilEncountered: string;
    elevationDelta: string;
    subgradeAssembly: string;
    peakStormTest: string;
    elevationNotes: string[];
    inspectorSignOff: string;
    licenseStamp: string;
  };
}

export const FIELD_SURVEYS: FieldSurveyProject[] = [
  {
    id: 'kenilworth-wall',
    code: 'SURVEY-AVL-118',
    title: 'Kenilworth 14% Slope Stabilization',
    location: 'Asheville, NC · 28801',
    scopeSummary: '118 lf Dry-Laid Sandstone Retaining Wall & Terraced Steps',
    primaryMetric: '118 lf × 4.6 ft wall',
    secondaryMetric: '2,840 gal/hr peak capture',
    toleranceMetric: '0.28 in plumb variance',
    imageSrc: '/templates/coursegrade/service-retaining-wall.jpg',
    imageAlt: 'Kenilworth hillside dry-laid sandstone retaining wall in Asheville, NC',
    imagePosition: 'object-[center_35%]',
    laserDatumLabel: '14% SLOPE → 1:6 BATTER',
    laserDepthLabel: '16" #57 HEEL + GEOGRID',
    dossier: {
      completedDate: 'October 2025',
      soilEncountered: 'Evard-Cowee saturated red clay over fractured schist bedrock',
      elevationDelta: '+6.4 ft cut stabilized across two stepped terraces',
      subgradeAssembly: '10" #57 footing pad · 2 layers Mirafi 3XT geogrid · 16" #57 drainage heel',
      peakStormTest: '4.1 in/hr Remnant Cloudburst — 0.0 in hydrostatic weeping at base toe',
      elevationNotes: [
        'Benchmark BM-01 set at existing garage apron (+100.00 ft local datum).',
        'Lower wall footing excavated 24" below finished grade to stable micaceous clay.',
        'Dual 4" SDR-35 toe drains daylighted to rip-rap energy dissipater at +91.40 ft.',
        'Final laser sweep confirmed +0.28 in max variance across 118 linear feet of thermal coping.',
      ],
      inspectorSignOff: 'M. Halstead, PE · Buncombe Steep-Slope Structural Sign-Off',
      licenseStamp: 'NC LGC #84192 · VERIFIED',
    },
  },
  {
    id: 'monticello-court',
    code: 'SURVEY-CHO-940',
    title: 'Monticello Ave Limestone Courtyard',
    location: 'Charlottesville, VA · 22903',
    scopeSummary: '940 sq ft Permeable Thermal Bluestone Conversion',
    primaryMetric: '940 sq ft open base',
    secondaryMetric: '15.2 in/hr infiltration',
    toleranceMetric: '0.34 in max slab tolerance',
    imageSrc: '/templates/coursegrade/service-bluestone-patio.jpg',
    imageAlt: 'Monticello Ave permeable Pennsylvania bluestone courtyard in Charlottesville, VA',
    imagePosition: 'object-[center_65%]',
    laserDatumLabel: '2.4% AWAY FROM BRICK SILL',
    laserDepthLabel: '8.5" #57 OPEN RESERVOIR',
    dossier: {
      completedDate: 'August 2025',
      soilEncountered: 'Myersville expansive clay trapping basement moisture along 1928 brick footing',
      elevationDelta: '-0.85 ft continuous 2.4% sheet plane away from main residence',
      subgradeAssembly: '8.5" washed #57 granite · Mirafi 140N wrap · 1.5" PA thermal bluestone on #89 chips',
      peakStormTest: '3.8 in/hr Summer Squall — dry interior basement walls & zero surface pooling',
      elevationNotes: [
        'Demolished failing 4" poured concrete slab pitched -1.1% back toward basement window wells.',
        'Re-established compacted clay subgrade at 2.4% positive fall across 36 ft courtyard width.',
        'Qualified owner for Charlottesville Water Protection Ordinance 35% stormwater fee credit.',
        'Post-install double-ring infiltrometer clocked 15.2 in/hr vertical drainage rate.',
      ],
      inspectorSignOff: 'D. Kowalski · VA Class A Hardscape & Drainage Lead',
      licenseStamp: 'VA CLASS A #2705-194032 · VERIFIED',
    },
  },
  {
    id: 'brentwood-drain',
    code: 'SURVEY-AVL-210',
    title: 'Brentwood Steep-Drive Runoff Capture',
    location: 'North Asheville, NC · 28804',
    scopeSummary: 'Dual Cast-Iron Catch Basins & 210 lf Foundation French Drain',
    primaryMetric: '210 lf SDR-35 trunk',
    secondaryMetric: '3,190 gal/hr outfall flow',
    toleranceMetric: '2.2% continuous invert',
    imageSrc: '/templates/coursegrade/service-french-drain.jpg',
    imageAlt: 'Brentwood perimeter storm catch basin and foundation French drain in North Asheville, NC',
    imagePosition: 'object-[center_58%]',
    laserDatumLabel: '2.2% CONTINUOUS INVERT',
    laserDepthLabel: '26" TRENCH · 4" SDR-35',
    dossier: {
      completedDate: 'September 2025',
      soilEncountered: 'Cecil silty clay receiving 4,200 sq ft of uphill asphalt driveway runoff',
      elevationDelta: '-4.6 ft drop across 210 lf perimeter intercept to wooded ravine outfall',
      subgradeAssembly: '26" deep fabric-wrapped #57 trench · twin 4" SDR-35 lines · H-20 cast-iron basins',
      peakStormTest: '4.4 in/hr Tropical Downpour — 3,190 gal/hr clean daylight discharge, dry crawlspace',
      elevationNotes: [
        'Separated 5 roof downspouts into dedicated solid SDR-35 trunk to prevent gravel-bed surcharging.',
        'Installed 2 flush 18" cast-iron catch basins with sediment sumps at driveway low saddle.',
        'Performed post-backfill camera inspection verifying zero pipe bellies across all 210 lf.',
        'Crawlspace relative humidity dropped from 81% to 52% within 14 days of commissioning.',
      ],
      inspectorSignOff: 'R. Vance · ICPI Permeable & Storm-Grading Field Director',
      licenseStamp: 'NC LGC #84192 · CAMERA LOGGED',
    },
  },
];

export const SAMPLE_BOX_SPEC = {
  id: 'stone-sample-box',
  title: 'Architectural Stone & Aggregate Sample Box',
  price: 65,
  contents: [
    '6"×6" Pennsylvania Thermal Bluestone tile (1.5" cleft)',
    'Split-face Appalachian Piedmont Fieldstone ashlar cut',
    'Sealed ASTM #57 washed granite & #89 joint chip vials',
    '2.4% transit-grade pocket spec card + $65 build credit voucher',
  ],
};
