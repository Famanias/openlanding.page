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
    title: 'Retaining Walls',
    rateLabel: '$86 / sq ft',
    unitPriceEstimate: 8600,
    bagUnitLabel: '100 face sq ft',
    summary: 'Dry-laid sandstone on 12" washed #57 backfill.',
    imageSrc: '/templates/coursegrade/service-retaining-wall.jpg',
    imageAlt: 'Dry-laid Appalachian sandstone retaining wall with battered face and thermal bluestone coping',
    imagePrompt:
      'Architectural dry-laid Appalachian sandstone retaining wall with tight running-bond joints, battered 1-in-6 slope face, and crisp bluestone coping capping a terraced residential hillside.',
    laserDatumLabel: '1:6 BATTER · +4.6 FT',
    laserDepthLabel: '12" #57 BACKFILL + 4" TOE DRAIN',
    subgradeLayers: [
      '8" compacted #57 footing pad below frost line',
      '12" washed #57 backfill wrapped in Mirafi 140N',
      '4" perforated SDR-35 toe drain pitched 2.0% to daylight',
    ],
    warrantySpec: '15-year structural settling bond',
    astmStandard: 'ASTM C616 · NCMA Spec',
  },
  {
    id: 'bluestone-terrace',
    index: '02',
    title: 'Bluestone Terraces',
    rateLabel: '$48 / sq ft',
    unitPriceEstimate: 14400,
    bagUnitLabel: '300 sq ft',
    summary: '1.5" Pennsylvania bluestone pitched 2.4% away.',
    imageSrc: '/templates/coursegrade/service-bluestone-patio.jpg',
    imageAlt: 'Precision-set Pennsylvania thermal bluestone courtyard terrace with #89 granite chip joints',
    imagePrompt:
      'Precision-set thermal cleft bluestone courtyard patio with tight polymeric-free #89 granite chip joints meeting dark steel landscape edging and ornamental grasses.',
    laserDatumLabel: '2.4% PITCH AWAY →',
    laserDepthLabel: '8" #57 OPEN BASE · 40% VOIDS',
    subgradeLayers: [
      'Laser-pitched clay subgrade under 8oz Mirafi 140N',
      '8" washed #57 granite base (14.8 in/hr drainage)',
      '1.5" thermal bluestone set over #89 chip bedding',
    ],
    warrantySpec: '15-year zero-ponding guarantee',
    astmStandard: 'ASTM C615 · ICPI Permeable',
  },
  {
    id: 'french-drain',
    index: '03',
    title: 'French Drains',
    rateLabel: '$42 / lf',
    unitPriceEstimate: 4200,
    bagUnitLabel: '100 linear ft',
    summary: 'Rigid 4" SDR-35 pipe and cast-iron catch basins.',
    imageSrc: '/templates/coursegrade/service-french-drain.jpg',
    imageAlt: 'Foundation perimeter French drain with cast-iron catch basin grate in washed river granite',
    imagePrompt:
      'Neatly excavated residential foundation perimeter trench lined with non-woven filter fabric, washed river stone, and heavy-duty cast-iron atrium drain grates pitched cleanly away from a brick foundation.',
    laserDatumLabel: '2.2% INVERT SLOPE →',
    laserDepthLabel: '24" TRENCH · 4" SDR-35 PIPE',
    subgradeLayers: [
      '2.2% laser-checked invert wrapped in 8oz fabric',
      '4" rigid perforated SDR-35 + dedicated downspout trunk',
      'Flush H-20 cast-iron catch basins to daylight',
    ],
    warrantySpec: '15-year camera-verified flow warranty',
    astmStandard: 'ASTM D3034 SDR-35',
  },
];

export interface MasonryTourStage {
  id: string;
  index: string;
  title: string;
  metric: string;
  description: string;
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
    title: 'Rotary Laser Plane',
    metric: '±0.08 in',
    description:
      'Every footing and terrace is pitched 2.4% away from sills before stone arrives.',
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
    title: 'Geotextile & #57 Stone',
    metric: '40% voids',
    description:
      'Washed angular granite locks under compaction and drains cloudbursts vertically.',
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
    title: 'Dry-Stone Hearting',
    metric: '1:6 batter',
    description:
      'Through-stones tie running-bond courses so walls flex cleanly through freeze-thaw.',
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
    title: 'Cast-Iron Outfalls',
    metric: '2,840 gal/hr',
    description:
      'Solid SDR-35 trunks route roof and driveway surges underground to daylight.',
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
    code: 'AVL-118',
    title: 'Kenilworth Slope Wall',
    location: 'Asheville, NC',
    scopeSummary: 'Dry-laid sandstone retaining wall & steps',
    primaryMetric: '118 lf × 4.6 ft',
    secondaryMetric: '2,840 gal/hr capture',
    toleranceMetric: '0.28 in plumb',
    imageSrc: '/templates/coursegrade/service-retaining-wall.jpg',
    imageAlt: 'Kenilworth hillside dry-laid sandstone retaining wall in Asheville, NC',
    imagePosition: 'object-[center_35%]',
    laserDatumLabel: '14% SLOPE → 1:6 BATTER',
    laserDepthLabel: '16" #57 HEEL + GEOGRID',
    dossier: {
      completedDate: 'Oct 2025',
      soilEncountered: 'Saturated Evard-Cowee red clay over fractured schist',
      elevationDelta: '+6.4 ft cut across two stepped terraces',
      subgradeAssembly: '10" #57 pad · Mirafi 3XT geogrid · 16" #57 heel',
      peakStormTest: '4.1 in/hr cloudburst — 0.0 in base weeping',
      elevationNotes: [
        'Lower footing cut 24" below grade to stable clay.',
        'Dual 4" SDR-35 toe drains daylighted to rip-rap basin.',
        'Final laser sweep: 0.28 in max variance across 118 lf.',
      ],
      inspectorSignOff: 'M. Halstead, PE · Buncombe Steep-Slope Sign-Off',
      licenseStamp: 'NC LGC #84192',
    },
  },
  {
    id: 'monticello-court',
    code: 'CHO-940',
    title: 'Monticello Courtyard',
    location: 'Charlottesville, VA',
    scopeSummary: 'Permeable thermal bluestone conversion',
    primaryMetric: '940 sq ft base',
    secondaryMetric: '15.2 in/hr drain',
    toleranceMetric: '0.34 in plane',
    imageSrc: '/templates/coursegrade/service-bluestone-patio.jpg',
    imageAlt: 'Monticello Ave permeable Pennsylvania bluestone courtyard in Charlottesville, VA',
    imagePosition: 'object-[center_65%]',
    laserDatumLabel: '2.4% AWAY FROM BRICK SILL',
    laserDepthLabel: '8.5" #57 OPEN RESERVOIR',
    dossier: {
      completedDate: 'Aug 2025',
      soilEncountered: 'Myersville expansive clay against 1928 brick footing',
      elevationDelta: '2.4% continuous fall away from residence',
      subgradeAssembly: '8.5" washed #57 · Mirafi 140N · 1.5" PA bluestone',
      peakStormTest: '3.8 in/hr squall — dry basement walls, zero pooling',
      elevationNotes: [
        'Removed failing concrete pitched toward window wells.',
        'Qualified for 35% Charlottesville stormwater fee credit.',
        'Infiltrometer clocked 15.2 in/hr vertical drainage.',
      ],
      inspectorSignOff: 'D. Kowalski · VA Class A Drainage Lead',
      licenseStamp: 'VA CLASS A #2705-194032',
    },
  },
  {
    id: 'brentwood-drain',
    code: 'AVL-210',
    title: 'Brentwood Perimeter Drain',
    location: 'North Asheville, NC',
    scopeSummary: 'Cast-iron catch basins & foundation drain',
    primaryMetric: '210 lf SDR-35',
    secondaryMetric: '3,190 gal/hr flow',
    toleranceMetric: '2.2% invert',
    imageSrc: '/templates/coursegrade/service-french-drain.jpg',
    imageAlt: 'Brentwood perimeter storm catch basin and foundation French drain in North Asheville, NC',
    imagePosition: 'object-[center_58%]',
    laserDatumLabel: '2.2% CONTINUOUS INVERT',
    laserDepthLabel: '26" TRENCH · 4" SDR-35',
    dossier: {
      completedDate: 'Sep 2025',
      soilEncountered: 'Cecil clay taking 4,200 sq ft uphill drive runoff',
      elevationDelta: '-4.6 ft drop across 210 lf to ravine outfall',
      subgradeAssembly: '26" fabric-wrapped #57 · twin 4" SDR-35 · H-20 basins',
      peakStormTest: '4.4 in/hr downpour — 3,190 gal/hr clean discharge',
      elevationNotes: [
        'Isolated 5 downspouts into dedicated solid SDR-35 trunk.',
        'Camera-verified zero pipe bellies across 210 lf.',
        'Crawlspace humidity dropped from 81% to 52% in 14 days.',
      ],
      inspectorSignOff: 'R. Vance · ICPI Storm-Grading Director',
      licenseStamp: 'NC LGC #84192',
    },
  },
];

export const SAMPLE_BOX_SPEC = {
  id: 'stone-sample-box',
  title: 'Stone Sample Box',
  price: 65,
  summary: 'Thermal bluestone, fieldstone cut, and #57/#89 aggregate vials.',
};
