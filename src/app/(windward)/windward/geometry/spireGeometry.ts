import { Vec2 } from '../utils/math';
import { WindwardPalette, hexToRgba } from '../utils/palette';
import {
  PointTuple,
  drawConicalRoof,
  drawInkStrokes,
  drawLigneClaireShape,
  fillGouachePolygon,
  strokeProgressPath,
} from './inkRenderer';

export interface SceneAnchors {
  primaryWindmillHub: Vec2;
  secondaryWindmillHub: Vec2;
  summitPennantBase: Vec2;
  riggingFlagBase: Vec2;
  archTowerPennantBase: Vec2;
  needlePennantBase: Vec2;
  farTowerPennantBase: Vec2;
  leftCliffBannerBase: Vec2;
  farBannerLeftBase: Vec2;
  farBannerRightBase: Vec2;
  upperBridgeLeft: Vec2;
  upperBridgeRight: Vec2;
  lowerBridgeLeft: Vec2;
  lowerBridgeRight: Vec2;
  pulleyAnchor: Vec2;
  buntingStrings: readonly { start: Vec2; end: Vec2; sag: number; count: number }[];
}

/**
 * Pixel-locked anchor coordinates in 1920x1080 virtual stage space so windmills,
 * pennants, banners, bunting, and suspension bridges stay seamlessly attached
 * to their towers under every parallax and scroll offset.
 */
export const SCENE_ANCHORS: SceneAnchors = {
  primaryWindmillHub: { x: 1325, y: 206 },
  secondaryWindmillHub: { x: 1568, y: 222 },
  summitPennantBase: { x: 1459, y: 52 },
  riggingFlagBase: { x: 1512, y: 134 },
  archTowerPennantBase: { x: 1205, y: 626 },
  needlePennantBase: { x: 1656, y: 378 },
  farTowerPennantBase: { x: 1824, y: 204 },
  leftCliffBannerBase: { x: 1276, y: 496 },
  farBannerLeftBase: { x: 1761, y: 376 },
  farBannerRightBase: { x: 1781, y: 376 },
  upperBridgeLeft: { x: 1595, y: 460 },
  upperBridgeRight: { x: 1794, y: 426 },
  lowerBridgeLeft: { x: 1676, y: 588 },
  lowerBridgeRight: { x: 1778, y: 562 },
  pulleyAnchor: { x: 1598, y: 314 },
  buntingStrings: [
    { start: { x: 1335, y: 288 }, end: { x: 1392, y: 215 }, sag: 24, count: 6 },
    { start: { x: 1276, y: 404 }, end: { x: 1336, y: 368 }, sag: 16, count: 5 },
  ],
};

// ---------------------------------------------------------------------------
// FAR SECONDARY SLENDER NEEDLE SPIRE (x: 1630 -> 1725, y: 375 -> 790)
// ---------------------------------------------------------------------------

const NEEDLE_BODY: PointTuple[] = [
  [1618, 785],
  [1624, 715],
  [1632, 662],
  [1626, 624],
  [1620, 594],
  [1617, 566],
  [1630, 550],
  [1640, 534],
  [1674, 534],
  [1682, 560],
  [1690, 578],
  [1684, 628],
  [1688, 675],
  [1700, 725],
  [1706, 785],
];

const NEEDLE_SHADOW_PLANE: PointTuple[] = [
  [1658, 534],
  [1674, 534],
  [1682, 560],
  [1690, 578],
  [1684, 628],
  [1688, 675],
  [1700, 725],
  [1706, 785],
  [1664, 785],
  [1662, 720],
  [1654, 665],
  [1662, 610],
  [1656, 568],
];

const NEEDLE_FISSURES: PointTuple[][] = [
  [[1636, 575], [1634, 635], [1640, 690], [1632, 745]],
  [[1656, 555], [1660, 608], [1652, 665], [1664, 730]],
  [[1672, 595], [1677, 655], [1672, 712]],
  [[1624, 590], [1648, 595]],
  [[1637, 665], [1674, 672]],
];

export function drawSecondaryNeedleSpire(
  ctx: CanvasRenderingContext2D,
  palette: WindwardPalette,
  inkProgress: number,
  fillProgress: number
): void {
  if (inkProgress <= 0.001 && fillProgress <= 0.001) return;

  const ink = palette.inkDistant;
  const lw = 1.45;

  // Lit rock mass
  fillGouachePolygon(ctx, NEEDLE_BODY, palette.farSpireLit, fillProgress);
  // Shadow plane
  fillGouachePolygon(ctx, NEEDLE_SHADOW_PLANE, palette.farSpireShadow, fillProgress);
  // Subtle geological fissures
  drawInkStrokes(ctx, NEEDLE_FISSURES, inkProgress, ink, 1.0, 0.72);
  // Outer rock silhouette
  strokeProgressPath(ctx, NEEDLE_BODY, inkProgress, {
    color: ink,
    lineWidth: lw,
    closed: false,
  });

  // Turret drum
  const drum: PointTuple[] = [
    [1638, 536],
    [1638, 498],
    [1674, 498],
    [1674, 536],
  ];
  const drumShadow: PointTuple[] = [
    [1657, 498],
    [1674, 498],
    [1674, 536],
    [1657, 536],
  ];
  fillGouachePolygon(ctx, drum, palette.wallPlaster, fillProgress);
  fillGouachePolygon(ctx, drumShadow, palette.wallShadow, fillProgress);
  strokeProgressPath(ctx, drum, inkProgress, { color: ink, lineWidth: lw, closed: true });

  // Tiny dark slit windows
  if (fillProgress > 0.4) {
    ctx.save();
    ctx.fillStyle = ink;
    ctx.globalAlpha *= fillProgress;
    ctx.fillRect(1646, 510, 3.5, 9);
    ctx.fillRect(1658, 511, 3.5, 9);
    ctx.restore();
  }

  // Tall conical terracotta spire roof
  drawConicalRoof(
    ctx,
    { x: 1656, y: 394 },
    { x: 1632, y: 502 },
    { x: 1680, y: 502 },
    palette.roofLit,
    palette.roofShadow,
    ink,
    lw,
    inkProgress,
    fillProgress,
    6
  );

  // Flagpole mast
  strokeProgressPath(
    ctx,
    [
      [1656, 396],
      [1656, 374],
    ],
    inkProgress,
    { color: ink, lineWidth: 1.4 }
  );
}

// ---------------------------------------------------------------------------
// FAR-RIGHT CLIFF & SENTINEL TOWER (x: 1725 -> 1960, y: 195 -> 900)
// ---------------------------------------------------------------------------

const FAR_CLIFF_BODY: PointTuple[] = [
  [1960, 228],
  [1888, 244],
  [1866, 276],
  [1856, 336],
  [1838, 398],
  [1796, 444],
  [1804, 488],
  [1816, 518],
  [1778, 558],
  [1774, 578],
  [1794, 608],
  [1812, 646],
  [1782, 694],
  [1756, 762],
  [1726, 855],
  [1960, 885],
];

const FAR_CLIFF_SHADOW: PointTuple[] = [
  [1960, 355],
  [1884, 398],
  [1856, 456],
  [1862, 535],
  [1842, 610],
  [1858, 695],
  [1824, 785],
  [1805, 868],
  [1960, 885],
];

const FAR_CLIFF_DEEP_CREASE: PointTuple[] = [
  [1830, 622],
  [1892, 608],
  [1960, 616],
  [1960, 668],
  [1858, 662],
  [1824, 650],
];

const FAR_CLIFF_FISSURES: PointTuple[][] = [
  [[1878, 275], [1868, 355], [1876, 425]],
  [[1846, 445], [1838, 520], [1852, 588]],
  [[1814, 595], [1830, 662], [1802, 742], [1782, 820]],
  [[1866, 560], [1855, 638], [1865, 724]],
  [[1892, 465], [1880, 540], [1896, 615]],
  [[1796, 695], [1852, 682]],
  [[1762, 772], [1816, 756]],
];

const FAR_CLIFF_SCRUB: PointTuple[] = [
  [1766, 566],
  [1776, 548],
  [1792, 554],
  [1806, 540],
  [1822, 550],
  [1836, 544],
  [1846, 566],
  [1832, 580],
  [1806, 582],
  [1778, 578],
];

export function drawFarRightCliffAndTower(
  ctx: CanvasRenderingContext2D,
  palette: WindwardPalette,
  inkProgress: number,
  fillProgress: number,
  windowFlicker: number
): void {
  if (inkProgress <= 0.001 && fillProgress <= 0.001) return;

  const ink = palette.inkPrimary;
  const lw = 1.7;

  // Main far-right sandstone cliff
  fillGouachePolygon(ctx, FAR_CLIFF_BODY, palette.spireLitMid, fillProgress);
  fillGouachePolygon(ctx, FAR_CLIFF_SHADOW, palette.spireShadowMid, fillProgress);
  fillGouachePolygon(ctx, FAR_CLIFF_DEEP_CREASE, palette.spireShadowDeep, fillProgress * 0.72);
  drawInkStrokes(ctx, FAR_CLIFF_FISSURES, inkProgress, ink, 1.25, 0.85);
  strokeProgressPath(ctx, FAR_CLIFF_BODY, inkProgress, {
    color: ink,
    lineWidth: lw,
    closed: false,
  });

  // Olive-moss cliffside scrub bush
  drawLigneClaireShape(
    ctx,
    FAR_CLIFF_SCRUB,
    palette.mossLit,
    ink,
    1.35,
    inkProgress,
    fillProgress,
    true
  );

  // Small wooden lookout post near scrub
  strokeProgressPath(
    ctx,
    [
      [1782, 556],
      [1788, 514],
      [1796, 544],
    ],
    inkProgress,
    { color: ink, lineWidth: 1.4 }
  );

  // Sentinel tower parapet & stone drum
  const towerDrum: PointTuple[] = [
    [1798, 444],
    [1798, 352],
    [1856, 352],
    [1856, 444],
  ];
  const towerDrumShadow: PointTuple[] = [
    [1832, 352],
    [1856, 352],
    [1856, 444],
    [1832, 444],
  ];
  fillGouachePolygon(ctx, towerDrum, palette.wallPlaster, fillProgress);
  fillGouachePolygon(ctx, towerDrumShadow, palette.wallShadow, fillProgress);
  strokeProgressPath(ctx, towerDrum, inkProgress, { color: ink, lineWidth: lw, closed: true });

  // Stone parapet collar & timber corbels
  const parapet: PointTuple[] = [
    [1786, 434],
    [1862, 434],
    [1862, 452],
    [1786, 452],
  ];
  drawLigneClaireShape(ctx, parapet, palette.spireLitBright, ink, 1.5, inkProgress, fillProgress);

  // Banner wooden crossbar protruding left from sentinel tower
  strokeProgressPath(
    ctx,
    [
      [1748, 376],
      [1800, 376],
    ],
    inkProgress,
    { color: ink, lineWidth: 2.0 }
  );
  strokeProgressPath(
    ctx,
    [
      [1766, 376],
      [1798, 398],
    ],
    inkProgress,
    { color: ink, lineWidth: 1.4 }
  );

  // Sentinel tower arched windows with optional warm glow
  if (fillProgress > 0.35) {
    drawTowerWindow(ctx, 1812, 374, 7, 15, palette, fillProgress, windowFlicker);
    drawTowerWindow(ctx, 1832, 374, 7, 15, palette, fillProgress, windowFlicker);
    drawTowerWindow(ctx, 1818, 405, 8, 16, palette, fillProgress, windowFlicker);
  }

  // Tall terracotta conical roof
  drawConicalRoof(
    ctx,
    { x: 1824, y: 224 },
    { x: 1788, y: 356 },
    { x: 1862, y: 356 },
    palette.roofLit,
    palette.roofShadow,
    ink,
    lw,
    inkProgress,
    fillProgress,
    7
  );

  // Flagpole mast
  strokeProgressPath(
    ctx,
    [
      [1824, 226],
      [1824, 198],
    ],
    inkProgress,
    { color: ink, lineWidth: 1.6 }
  );
}

// ---------------------------------------------------------------------------
// MAIN SANDSTONE CITADEL SPIRE (x: 1155 -> 1625, y: 45 -> 940)
// ---------------------------------------------------------------------------

const MAIN_SPIRE_SILHOUETTE: PointTuple[] = [
  [1262, 920],
  [1268, 845],
  [1274, 765],
  [1284, 688],
  [1296, 640],
  [1318, 608],
  [1342, 565],
  [1348, 505],
  [1342, 435],
  [1348, 370],
  [1362, 326],
  [1392, 298],
  [1446, 274],
  [1492, 276],
  [1518, 315],
  [1536, 362],
  [1548, 405],
  [1586, 476],
  [1594, 526],
  [1578, 578],
  [1584, 640],
  [1600, 702],
  [1610, 775],
  [1616, 845],
  [1598, 912],
];

// Jagged sunlit-to-shadow ridge splitting the main pillar vertically
const MAIN_SPIRE_SHADOW_HALF: PointTuple[] = [
  [1448, 274],
  [1492, 276],
  [1518, 315],
  [1536, 362],
  [1548, 405],
  [1586, 476],
  [1594, 526],
  [1578, 578],
  [1584, 640],
  [1600, 702],
  [1610, 775],
  [1616, 845],
  [1598, 912],
  [1448, 925],
  [1442, 840],
  [1454, 768],
  [1432, 702],
  [1448, 636],
  [1464, 578],
  [1442, 512],
  [1456, 444],
  [1438, 378],
  [1450, 324],
];

// Secondary sunlit warm-ochre highlight planes on the left cliff facets
const MAIN_SPIRE_SUNLIT_FACETS: PointTuple[][] = [
  [
    [1362, 326],
    [1418, 316],
    [1424, 396],
    [1404, 466],
    [1346, 456],
    [1348, 370],
  ],
  [
    [1336, 565],
    [1416, 542],
    [1428, 628],
    [1402, 712],
    [1318, 706],
    [1296, 640],
  ],
  [
    [1276, 755],
    [1346, 712],
    [1378, 780],
    [1358, 910],
    [1268, 915],
  ],
];

// Deep recessed shadow pockets on the right shadowed flank
const MAIN_SPIRE_DEEP_SHADOWS: PointTuple[][] = [
  [
    [1494, 494],
    [1576, 488],
    [1588, 536],
    [1556, 610],
    [1512, 604],
    [1486, 542],
  ],
  [
    [1518, 638],
    [1584, 642],
    [1608, 765],
    [1612, 846],
    [1546, 862],
    [1510, 740],
  ],
  [
    [1448, 568],
    [1496, 588],
    [1490, 695],
    [1442, 682],
  ],
];

// Crisp Moebius vertical fissures & geological strata lines
const MAIN_SPIRE_FISSURES: PointTuple[][] = [
  [[1378, 342], [1372, 412], [1382, 472], [1374, 526]],
  [[1416, 324], [1422, 392], [1408, 458], [1420, 524]],
  [[1446, 304], [1438, 378], [1456, 446], [1442, 514], [1464, 578], [1446, 642], [1432, 708], [1452, 782], [1440, 868]],
  [[1488, 302], [1478, 368], [1496, 434]],
  [[1520, 496], [1508, 574], [1522, 650], [1506, 742], [1522, 845]],
  [[1554, 512], [1546, 592], [1564, 675], [1552, 765], [1574, 855]],
  [[1348, 608], [1338, 684], [1352, 756], [1336, 846], [1346, 902]],
  [[1392, 584], [1406, 654], [1388, 740], [1404, 836], [1394, 908]],
  [[1306, 718], [1298, 796], [1306, 876]],
  // Horizontal geological step cracks
  [[1354, 412], [1416, 404]],
  [[1346, 474], [1436, 462]],
  [[1324, 622], [1402, 612]],
  [[1364, 688], [1440, 676]],
  [[1288, 762], [1352, 748]],
  [[1468, 616], [1558, 606]],
  [[1496, 712], [1586, 702]],
  [[1528, 792], [1606, 782]],
  // Subtle Ligne Claire Moebius shadow cross-hatching & vertical fluted ticks
  [[1454, 466], [1474, 462]],
  [[1456, 476], [1476, 472]],
  [[1458, 486], [1474, 483]],
  [[1474, 558], [1494, 554]],
  [[1476, 568], [1496, 564]],
  [[1478, 578], [1494, 575]],
  [[1516, 618], [1540, 614]],
  [[1518, 628], [1542, 624]],
  [[1520, 638], [1538, 635]],
  [[1556, 728], [1580, 724]],
  [[1558, 738], [1582, 734]],
  [[1560, 748], [1578, 745]],
  [[1378, 636], [1402, 632]],
  [[1380, 646], [1398, 643]],
  [[1312, 774], [1334, 770]],
  [[1314, 784], [1332, 781]],
  [[1366, 818], [1388, 814]],
  [[1368, 828], [1386, 825]],
];

// Left natural sandstone arch outcrop (x: 1162 -> 1304, y: 690 -> 892)
const LEFT_ARCH_OUTER: PointTuple[] = [
  [1160, 882],
  [1168, 810],
  [1180, 740],
  [1188, 692],
  [1224, 692],
  [1230, 714],
  [1258, 704],
  [1290, 688],
  [1296, 736],
  [1276, 742],
  [1256, 736],
  [1238, 748],
  [1228, 774],
  [1226, 825],
  [1232, 876],
];

const LEFT_ARCH_SHADOW: PointTuple[] = [
  [1202, 694],
  [1224, 692],
  [1230, 714],
  [1258, 704],
  [1290, 688],
  [1294, 734],
  [1272, 738],
  [1252, 730],
  [1230, 744],
  [1218, 778],
  [1216, 855],
  [1200, 868],
  [1198, 772],
];

const LEFT_ARCH_FISSURES: PointTuple[][] = [
  [[1184, 756], [1178, 824], [1182, 864]],
  [[1204, 718], [1202, 788], [1206, 852]],
  [[1176, 792], [1214, 786]],
];

function drawTowerWindow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  palette: WindwardPalette,
  fillProgress: number,
  windowFlicker: number
): void {
  const glow = palette.windowGlowStrength;
  ctx.save();
  ctx.globalAlpha *= fillProgress;

  // Dark recess
  ctx.fillStyle = palette.inkPrimary;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + w * 0.5);
  ctx.arc(x + w * 0.5, y + w * 0.5, w * 0.5, Math.PI, 0, false);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();

  // Warm lantern glow inside window (strong in Dusk, subtle glimmer in Morning)
  if (glow > 0.05) {
    const innerAlpha = Math.min(1, glow * (0.82 + 0.18 * windowFlicker));
    ctx.fillStyle = hexToRgba(palette.windowGlow, innerAlpha);
    ctx.beginPath();
    ctx.moveTo(x + 1.2, y + h - 1.2);
    ctx.lineTo(x + 1.2, y + w * 0.5 + 0.8);
    ctx.arc(x + w * 0.5, y + w * 0.5 + 0.8, Math.max(1, w * 0.5 - 1.2), Math.PI, 0, false);
    ctx.lineTo(x + w - 1.2, y + h - 1.2);
    ctx.closePath();
    ctx.fill();

    // Soft halo in Alpenglow Dusk
    if (glow > 0.45) {
      const grad = ctx.createRadialGradient(
        x + w * 0.5,
        y + h * 0.5,
        1,
        x + w * 0.5,
        y + h * 0.5,
        w * 2.4
      );
      grad.addColorStop(0, hexToRgba(palette.windowGlow, 0.35 * innerAlpha));
      grad.addColorStop(1, hexToRgba(palette.windowGlow, 0));
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.5, w * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

export function drawMainCitadelRockAndArch(
  ctx: CanvasRenderingContext2D,
  palette: WindwardPalette,
  rockInk: number,
  rockFill: number,
  archInk: number,
  archFill: number,
  windowFlicker: number
): void {
  const ink = palette.inkPrimary;
  const lw = 1.85;

  // --- 1. Main Sandstone Rock Pillar ---
  if (rockInk > 0.001 || rockFill > 0.001) {
    // Base warm ochre wash
    fillGouachePolygon(ctx, MAIN_SPIRE_SILHOUETTE, palette.spireLitMid, rockFill);
    // Brighter sunlit facets on left
    for (const facet of MAIN_SPIRE_SUNLIT_FACETS) {
      fillGouachePolygon(ctx, facet, palette.spireLitBright, rockFill * 0.85);
    }
    // Cool mauve-umber shadow plane on right
    fillGouachePolygon(ctx, MAIN_SPIRE_SHADOW_HALF, palette.spireShadowMid, rockFill);
    // Deep recessed crevice shadows
    for (const pocket of MAIN_SPIRE_DEEP_SHADOWS) {
      fillGouachePolygon(ctx, pocket, palette.spireShadowDeep, rockFill * 0.78);
    }
    // Geological fissure strokes & hatching
    drawInkStrokes(ctx, MAIN_SPIRE_FISSURES, rockInk, ink, 1.35, 0.88);
    // Outer crisp ink contour
    strokeProgressPath(ctx, MAIN_SPIRE_SILHOUETTE, rockInk, {
      color: ink,
      lineWidth: lw,
      closed: false,
    });
  }

  // --- 2. Left Natural Sandstone Arch & Watchtower ---
  if (archInk > 0.001 || archFill > 0.001) {
    fillGouachePolygon(ctx, LEFT_ARCH_OUTER, palette.spireLitBright, archFill);
    fillGouachePolygon(ctx, LEFT_ARCH_SHADOW, palette.spireWarmMid, archFill * 0.85);
    drawInkStrokes(ctx, LEFT_ARCH_FISSURES, archInk, ink, 1.25, 0.82);
    strokeProgressPath(ctx, LEFT_ARCH_OUTER, archInk, {
      color: ink,
      lineWidth: 1.75,
      closed: false,
    });

    // Miniature stone wall battlements / picket railing along the arch bridge
    if (archInk > 0.25) {
      const railP = Math.min(1, (archInk - 0.25) / 0.75);
      strokeProgressPath(
        ctx,
        [
          [1224, 704],
          [1286, 680],
        ],
        railP,
        { color: ink, lineWidth: 1.2 }
      );
      const postCount = 8;
      for (let i = 0; i < postCount; i++) {
        const t = i / (postCount - 1);
        if (t > railP) break;
        const px = 1228 + t * 55;
        const py = 712 - t * 22;
        strokeProgressPath(
          ctx,
          [
            [px, py],
            [px, py - 9],
          ],
          1,
          { color: ink, lineWidth: 1.3 }
        );
      }
    }

    // Left Watchtower cylindrical stone drum
    const watchDrum: PointTuple[] = [
      [1188, 694],
      [1188, 658],
      [1222, 658],
      [1222, 694],
    ];
    const watchDrumShadow: PointTuple[] = [
      [1207, 658],
      [1222, 658],
      [1222, 694],
      [1207, 694],
    ];
    fillGouachePolygon(ctx, watchDrum, palette.wallPlaster, archFill);
    fillGouachePolygon(ctx, watchDrumShadow, palette.wallShadow, archFill);
    strokeProgressPath(ctx, watchDrum, archInk, { color: ink, lineWidth: 1.65, closed: true });

    if (archFill > 0.35) {
      drawTowerWindow(ctx, 1196, 668, 5, 11, palette, archFill, windowFlicker);
      drawTowerWindow(ctx, 1209, 669, 4.5, 10, palette, archFill, windowFlicker);
    }

    // Conical terracotta watchtower roof
    drawConicalRoof(
      ctx,
      { x: 1205, y: 626 },
      { x: 1183, y: 660 },
      { x: 1227, y: 660 },
      palette.roofLit,
      palette.roofShadow,
      ink,
      1.65,
      archInk,
      archFill,
      4
    );

    // Watchtower flagpole
    strokeProgressPath(
      ctx,
      [
        [1205, 628],
        [1205, 606],
      ],
      archInk,
      { color: ink, lineWidth: 1.5 }
    );

    // Tiny wooden cantilevered lookout shed just right of the arch
    const lookoutRoof: PointTuple[] = [
      [1296, 692],
      [1336, 676],
      [1342, 690],
      [1300, 704],
    ];
    const lookoutBody: PointTuple[] = [
      [1304, 703],
      [1336, 692],
      [1336, 728],
      [1304, 734],
    ];
    drawLigneClaireShape(ctx, lookoutBody, palette.timberLit, ink, 1.5, archInk, archFill);
    drawLigneClaireShape(ctx, lookoutRoof, palette.roofLit, ink, 1.5, archInk, archFill);
    // Support struts
    strokeProgressPath(
      ctx,
      [
        [1306, 734],
        [1326, 758],
      ],
      archInk,
      { color: ink, lineWidth: 1.4 }
    );
    strokeProgressPath(
      ctx,
      [
        [1326, 730],
        [1338, 756],
      ],
      archInk,
      { color: ink, lineWidth: 1.4 }
    );

    // Carved exterior stone stairway descending from right pavilion down the rock face
    const stairSteps = 10;
    for (let s = 0; s < stairSteps; s++) {
      const t = s / stairSteps;
      const sx = 1528 - t * 60;
      const sy = 478 + t * 56;
      const stepPoly: PointTuple[] = [
        [sx, sy],
        [sx + 15, sy],
        [sx + 15, sy + 7],
        [sx, sy + 7],
      ];
      drawLigneClaireShape(
        ctx,
        stepPoly,
        s % 2 === 0 ? palette.spireLitBright : palette.spireWarmMid,
        ink,
        1.2,
        archInk,
        archFill
      );
    }

    // Small arched doorway cut into the rock at base of stairs
    if (archFill > 0.4) {
      drawTowerWindow(ctx, 1456, 488, 12, 24, palette, archFill, windowFlicker * 0.4);
    }

    // Lower-left cliff hut clinging at y: 534..584
    const lowerHutBody: PointTuple[] = [
      [1360, 554],
      [1394, 554],
      [1394, 582],
      [1360, 582],
    ];
    const lowerHutRoof: PointTuple[] = [
      [1356, 554],
      [1370, 536],
      [1398, 536],
      [1394, 554],
    ];
    drawLigneClaireShape(ctx, lowerHutBody, palette.wallPlaster, ink, 1.45, archInk, archFill);
    drawLigneClaireShape(ctx, lowerHutRoof, palette.roofLit, ink, 1.45, archInk, archFill);
    if (archFill > 0.35) {
      drawTowerWindow(ctx, 1370, 560, 6, 12, palette, archFill, windowFlicker);
    }
    // Little wooden railing in front of lower hut
    strokeProgressPath(
      ctx,
      [
        [1352, 582],
        [1400, 582],
        [1400, 574],
        [1352, 574],
      ],
      archInk,
      { color: ink, lineWidth: 1.25 }
    );

    // Tiny shadowed stone/timber balconies clinging to lower-right flank
    const rightNiche1: PointTuple[] = [
      [1556, 534],
      [1586, 534],
      [1586, 568],
      [1556, 568],
    ];
    drawLigneClaireShape(ctx, rightNiche1, palette.wallShadow, ink, 1.4, archInk, archFill);
    const rightNiche2: PointTuple[] = [
      [1568, 614],
      [1594, 622],
      [1594, 656],
      [1568, 656],
    ];
    drawLigneClaireShape(ctx, rightNiche2, palette.timberDark, ink, 1.4, archInk, archFill);
    drawConicalRoof(
      ctx,
      { x: 1580, y: 600 },
      { x: 1564, y: 622 },
      { x: 1598, y: 622 },
      palette.roofLit,
      palette.roofShadow,
      ink,
      1.35,
      archInk,
      archFill,
      3
    );
  }
}

export function drawCitadelArchitectureAndScaffolding(
  ctx: CanvasRenderingContext2D,
  palette: WindwardPalette,
  crownInk: number,
  crownFill: number,
  scaffoldInk: number,
  scaffoldFill: number,
  windowFlicker: number
): void {
  const ink = palette.inkPrimary;
  const lw = 1.75;

  // --- 1. Timber Scaffolding & Windmill Support Trusses ---
  if (scaffoldInk > 0.001 || scaffoldFill > 0.001) {
    // Left upper scaffolding deck & trestles (supports Primary Windmill at 1325, 206)
    const leftDeck: PointTuple[] = [
      [1290, 314],
      [1392, 306],
      [1392, 320],
      [1290, 324],
    ];
    drawLigneClaireShape(ctx, leftDeck, palette.timberLit, ink, 1.6, scaffoldInk, scaffoldFill);

    const leftTrussBeams: PointTuple[][] = [
      // Vertical posts
      [[1314, 210], [1316, 386]],
      [[1334, 212], [1338, 382]],
      [[1358, 314], [1358, 392]],
      // Diagonal bracing into rock face
      [[1296, 322], [1348, 376]],
      [[1318, 322], [1368, 372]],
      [[1336, 318], [1316, 378]],
      [[1302, 294], [1354, 290]],
      [[1325, 212], [1348, 312]],
      [[1325, 212], [1306, 314]],
      // Railings along deck
      [[1292, 302], [1374, 296]],
    ];
    drawInkStrokes(ctx, leftTrussBeams, scaffoldInk, palette.timberDark, 2.5, 0.92);
    drawInkStrokes(ctx, leftTrussBeams, scaffoldInk, ink, 1.45, 1);

    // Mid-left cantilevered cliff dwelling (x: 1272 -> 1354, y: 406 -> 514)
    const midLeftStruts: PointTuple[][] = [
      [[1288, 496], [1346, 562]],
      [[1308, 496], [1348, 548]],
      [[1328, 496], [1348, 528]],
      [[1304, 496], [1308, 578]],
      [[1322, 496], [1328, 572]],
    ];
    drawInkStrokes(ctx, midLeftStruts, scaffoldInk, palette.timberDark, 2.6, 0.95);
    drawInkStrokes(ctx, midLeftStruts, scaffoldInk, ink, 1.45, 1);

    // Dwelling walls
    const midHouseBody: PointTuple[] = [
      [1284, 456],
      [1352, 456],
      [1352, 498],
      [1284, 498],
    ];
    drawLigneClaireShape(ctx, midHouseBody, palette.wallPlaster, ink, 1.6, scaffoldInk, scaffoldFill);
    // Timber framing bars on mid-left dwelling
    drawInkStrokes(
      ctx,
      [
        [[1284, 476], [1352, 476]],
        [[1302, 456], [1302, 498]],
        [[1322, 456], [1322, 498]],
        [[1338, 456], [1338, 498]],
      ],
      scaffoldInk,
      ink,
      1.2
    );
    if (scaffoldFill > 0.35) {
      drawTowerWindow(ctx, 1290, 462, 6, 10, palette, scaffoldFill, windowFlicker);
      drawTowerWindow(ctx, 1308, 462, 7, 10, palette, scaffoldFill, windowFlicker);
      drawTowerWindow(ctx, 1326, 462, 6, 10, palette, scaffoldFill, windowFlicker);
    }
    // Mid-left dwelling pitched terracotta roof
    const midHouseRoof: PointTuple[] = [
      [1274, 458],
      [1296, 412],
      [1352, 410],
      [1356, 458],
    ];
    drawLigneClaireShape(ctx, midHouseRoof, palette.roofLit, ink, 1.65, scaffoldInk, scaffoldFill);
    // Shingle lines on mid-left roof
    drawInkStrokes(
      ctx,
      [
        [[1288, 426], [1352, 424]],
        [[1282, 440], [1354, 439]],
        [[1276, 452], [1355, 451]],
      ],
      scaffoldInk,
      ink,
      0.95,
      0.65
    );
    // Banner peg protruding on left side
    strokeProgressPath(
      ctx,
      [
        [1270, 496],
        [1286, 496],
      ],
      scaffoldInk,
      { color: ink, lineWidth: 1.8 }
    );

    // Right upper scaffolding & crane truss (supports Secondary Windmill at 1568, 222)
    const rightDeck: PointTuple[] = [
      [1506, 304],
      [1606, 304],
      [1606, 316],
      [1506, 318],
    ];
    drawLigneClaireShape(ctx, rightDeck, palette.timberLit, ink, 1.6, scaffoldInk, scaffoldFill);

    const rightTrussBeams: PointTuple[][] = [
      [[1554, 224], [1548, 376]],
      [[1576, 226], [1570, 384]],
      [[1528, 314], [1528, 384]],
      [[1590, 314], [1546, 374]],
      [[1568, 224], [1594, 304]],
      [[1568, 224], [1538, 304]],
      [[1518, 316], [1568, 368]],
      // Right rigging mast behind crown
      [[1512, 132], [1512, 268]],
      [[1496, 178], [1522, 178]],
      [[1494, 224], [1524, 224]],
    ];
    drawInkStrokes(ctx, rightTrussBeams, scaffoldInk, palette.timberDark, 2.4, 0.92);
    drawInkStrokes(ctx, rightTrussBeams, scaffoldInk, ink, 1.4, 1);

    // Right Bridge-Gatehouse Pavilion (x: 1506 -> 1604, y: 392 -> 480)
    const pavilionWalls: PointTuple[] = [
      [1514, 438],
      [1594, 438],
      [1594, 476],
      [1514, 476],
    ];
    const pavilionShadow: PointTuple[] = [
      [1556, 438],
      [1594, 438],
      [1594, 476],
      [1556, 476],
    ];
    fillGouachePolygon(ctx, pavilionWalls, palette.wallPlaster, scaffoldFill);
    fillGouachePolygon(ctx, pavilionShadow, palette.wallShadow, scaffoldFill);
    strokeProgressPath(ctx, pavilionWalls, scaffoldInk, { color: ink, lineWidth: 1.65, closed: true });

    // Open timber gallery columns on gatehouse
    drawInkStrokes(
      ctx,
      [
        [[1532, 438], [1532, 476]],
        [[1554, 438], [1554, 476]],
        [[1576, 438], [1576, 476]],
        [[1514, 464], [1594, 464]],
      ],
      scaffoldInk,
      ink,
      1.35
    );
    if (scaffoldFill > 0.35) {
      drawTowerWindow(ctx, 1538, 444, 10, 18, palette, scaffoldFill, windowFlicker);
      drawTowerWindow(ctx, 1560, 444, 10, 18, palette, scaffoldFill, windowFlicker);
    }

    // Gatehouse pitched terracotta roof
    const pavilionRoofLit: PointTuple[] = [
      [1504, 442],
      [1522, 398],
      [1588, 390],
      [1578, 440],
    ];
    const pavilionRoofShadow: PointTuple[] = [
      [1588, 390],
      [1602, 438],
      [1578, 440],
    ];
    fillGouachePolygon(ctx, pavilionRoofLit, palette.roofLit, scaffoldFill);
    fillGouachePolygon(ctx, pavilionRoofShadow, palette.roofShadow, scaffoldFill);
    drawInkStrokes(
      ctx,
      [
        [[1516, 412], [1586, 405]],
        [[1511, 424], [1584, 418]],
        [[1507, 435], [1582, 430]],
      ],
      scaffoldInk,
      ink,
      0.95,
      0.65
    );
    strokeProgressPath(
      ctx,
      [
        [1504, 442],
        [1522, 398],
        [1588, 390],
        [1602, 438],
        [1504, 442],
      ],
      scaffoldInk,
      { color: ink, lineWidth: 1.7 }
    );
  }

  // --- 2. Citadel Crown Architecture (x: 1365 -> 1510, y: 50 -> 335) ---
  if (crownInk > 0.001 || crownFill > 0.001) {
    // Background summit needle spire behind main gable
    drawConicalRoof(
      ctx,
      { x: 1459, y: 74 },
      { x: 1442, y: 138 },
      { x: 1478, y: 144 },
      palette.roofLit,
      palette.roofShadow,
      ink,
      1.6,
      crownInk,
      crownFill,
      4
    );
    // Main summit flagpole
    strokeProgressPath(
      ctx,
      [
        [1459, 76],
        [1459, 48],
      ],
      crownInk,
      { color: ink, lineWidth: 1.75 }
    );

    // Central stone base drum beneath wide roof skirt
    const crownBase: PointTuple[] = [
      [1404, 256],
      [1490, 256],
      [1490, 294],
      [1404, 294],
    ];
    const crownBaseShadow: PointTuple[] = [
      [1452, 256],
      [1490, 256],
      [1490, 294],
      [1452, 294],
    ];
    fillGouachePolygon(ctx, crownBase, palette.wallPlaster, crownFill);
    fillGouachePolygon(ctx, crownBaseShadow, palette.wallShadow, crownFill);
    strokeProgressPath(ctx, crownBase, crownInk, { color: ink, lineWidth: lw, closed: true });
    if (crownFill > 0.35) {
      drawTowerWindow(ctx, 1438, 266, 7, 14, palette, crownFill, windowFlicker);
      drawTowerWindow(ctx, 1464, 266, 7, 14, palette, crownFill, windowFlicker);
    }

    // Wide middle terracotta hipped roof skirt
    const skirtLit: PointTuple[] = [
      [1382, 258],
      [1404, 224],
      [1454, 224],
      [1454, 258],
    ];
    const skirtShadow: PointTuple[] = [
      [1454, 224],
      [1488, 224],
      [1506, 258],
      [1454, 258],
    ];
    fillGouachePolygon(ctx, skirtLit, palette.roofLit, crownFill);
    fillGouachePolygon(ctx, skirtShadow, palette.roofShadow, crownFill);
    drawInkStrokes(
      ctx,
      [
        [[1394, 236], [1494, 236]],
        [[1388, 248], [1500, 248]],
      ],
      crownInk,
      ink,
      1.0,
      0.65
    );
    strokeProgressPath(
      ctx,
      [
        [1382, 258],
        [1404, 224],
        [1488, 224],
        [1506, 258],
        [1382, 258],
      ],
      crownInk,
      { color: ink, lineWidth: lw }
    );

    // Tall half-timbered upper observation room
    const obsRoom: PointTuple[] = [
      [1402, 166],
      [1486, 166],
      [1486, 226],
      [1402, 226],
    ];
    const obsRoomShadow: PointTuple[] = [
      [1446, 166],
      [1486, 166],
      [1486, 226],
      [1446, 226],
    ];
    fillGouachePolygon(ctx, obsRoom, palette.wallPlaster, crownFill);
    fillGouachePolygon(ctx, obsRoomShadow, palette.wallShadow, crownFill);

    // Timber grid beams across observation room
    drawInkStrokes(
      ctx,
      [
        [[1402, 196], [1486, 196]],
        [[1422, 166], [1422, 226]],
        [[1444, 166], [1444, 226]],
        [[1466, 166], [1466, 226]],
      ],
      crownInk,
      palette.timberDark,
      1.6
    );
    if (crownFill > 0.35) {
      drawTowerWindow(ctx, 1408, 174, 8, 16, palette, crownFill, windowFlicker);
      drawTowerWindow(ctx, 1428, 174, 9, 16, palette, crownFill, windowFlicker);
      drawTowerWindow(ctx, 1450, 174, 9, 16, palette, crownFill, windowFlicker);
      drawTowerWindow(ctx, 1471, 174, 8, 16, palette, crownFill, windowFlicker);
    }
    strokeProgressPath(ctx, obsRoom, crownInk, { color: ink, lineWidth: lw, closed: true });

    // Grand topmost steep-pitched terracotta gable roof + exposed timber A-frame dormer
    const topRoofBack: PointTuple[] = [
      [1414, 74],
      [1456, 94],
      [1498, 178],
      [1442, 174],
    ];
    const topRoofFrontLeft: PointTuple[] = [
      [1414, 74],
      [1376, 164],
      [1442, 174],
    ];
    fillGouachePolygon(ctx, topRoofBack, palette.roofShadow, crownFill);
    fillGouachePolygon(ctx, topRoofFrontLeft, palette.roofLit, crownFill);
    // Shingle courses on right roof slope
    drawInkStrokes(
      ctx,
      [
        [[1424, 98], [1464, 112]],
        [[1430, 118], [1474, 132]],
        [[1434, 138], [1484, 152]],
        [[1438, 158], [1492, 168]],
      ],
      crownInk,
      ink,
      1.05,
      0.7
    );
    strokeProgressPath(
      ctx,
      [
        [1376, 164],
        [1414, 74],
        [1456, 94],
        [1498, 178],
        [1442, 174],
        [1414, 74],
      ],
      crownInk,
      { color: ink, lineWidth: 1.85 }
    );

    // Exposed timber gable A-frame front face facing left
    const gableFace: PointTuple[] = [
      [1412, 92],
      [1386, 162],
      [1436, 168],
    ];
    drawLigneClaireShape(ctx, gableFace, palette.wallPlaster, ink, 1.55, crownInk, crownFill);
    drawInkStrokes(
      ctx,
      [
        [[1412, 92], [1412, 165]],
        [[1396, 134], [1428, 138]],
      ],
      crownInk,
      palette.timberDark,
      1.5
    );
    if (crownFill > 0.35) {
      drawTowerWindow(ctx, 1404, 142, 12, 18, palette, crownFill, windowFlicker);
    }

    // Left lower gabled porch perched at (1366 -> 1438, y: 244 -> 332)
    const porchWalls: PointTuple[] = [
      [1370, 286],
      [1426, 294],
      [1426, 330],
      [1370, 326],
    ];
    drawLigneClaireShape(ctx, porchWalls, palette.wallPlaster, ink, 1.6, crownInk, crownFill);
    if (crownFill > 0.35) {
      drawTowerWindow(ctx, 1382, 296, 8, 15, palette, crownFill, windowFlicker);
      drawTowerWindow(ctx, 1404, 299, 8, 14, palette, crownFill, windowFlicker);
    }
    // Porch pitched terracotta roof
    const porchRoofLit: PointTuple[] = [
      [1388, 246],
      [1362, 288],
      [1404, 294],
    ];
    const porchRoofShadow: PointTuple[] = [
      [1388, 246],
      [1404, 294],
      [1438, 296],
      [1418, 254],
    ];
    fillGouachePolygon(ctx, porchRoofLit, palette.roofLit, crownFill);
    fillGouachePolygon(ctx, porchRoofShadow, palette.roofShadow, crownFill);
    strokeProgressPath(
      ctx,
      [
        [1362, 288],
        [1388, 246],
        [1418, 254],
        [1438, 296],
        [1404, 294],
        [1388, 246],
      ],
      crownInk,
      { color: ink, lineWidth: 1.65 }
    );
  }
}

// ---------------------------------------------------------------------------
// BOTTOM-RIGHT FOREGROUND PROMONTORY LEDGE (x: 1210 -> 1960, y: 765 -> 1120)
// ---------------------------------------------------------------------------

const FG_MOSS_SLOPE: PointTuple[] = [
  [1215, 1110],
  [1275, 1068],
  [1352, 1038],
  [1430, 1002],
  [1515, 962],
  [1672, 875],
  [1808, 822],
  [1960, 764],
  [1960, 1120],
];

const FG_MOSS_HIGHLIGHT: PointTuple[] = [
  [1642, 895],
  [1770, 842],
  [1960, 774],
  [1960, 845],
  [1796, 876],
  [1665, 902],
];

const FG_ROCK_TOP_BEVEL: PointTuple[] = [
  [1456, 896],
  [1548, 882],
  [1646, 868],
  [1756, 868],
  [1864, 886],
  [1960, 916],
  [1960, 962],
  [1826, 944],
  [1694, 938],
  [1568, 944],
  [1472, 922],
];

const FG_ROCK_FACE: PointTuple[] = [
  [1456, 896],
  [1472, 922],
  [1568, 944],
  [1694, 938],
  [1826, 944],
  [1960, 962],
  [1960, 1120],
  [1506, 1120],
  [1498, 1046],
  [1484, 976],
];

const FG_ROCK_DEEP_CREVICE: PointTuple[] = [
  [1478, 926],
  [1570, 946],
  [1688, 942],
  [1656, 992],
  [1590, 1018],
  [1536, 1054],
  [1498, 1042],
  [1486, 976],
];

const FG_LOWER_BOULDER: PointTuple[] = [
  [1508, 1110],
  [1524, 1046],
  [1566, 1004],
  [1624, 1012],
  [1658, 1056],
  [1672, 1110],
];

const FG_ROCK_CRACKS: PointTuple[][] = [
  [[1496, 928], [1512, 984], [1502, 1038]],
  [[1564, 946], [1578, 996], [1554, 1036]],
  [[1636, 942], [1652, 995], [1686, 1042]],
  [[1718, 940], [1736, 1002], [1724, 1068]],
  [[1806, 946], [1822, 1014], [1802, 1086]],
  // Flat top ledge surface fracture lines
  [[1528, 906], [1614, 896], [1666, 904]],
  [[1690, 892], [1768, 898], [1846, 916]],
  [[1584, 924], [1668, 918]],
  // Bold Ligne Claire cross-hatching along shadowed bevel
  [[1488, 948], [1518, 954]],
  [[1492, 962], [1524, 968]],
  [[1588, 964], [1626, 960]],
  [[1592, 976], [1622, 974]],
  [[1554, 1038], [1606, 1046], [1634, 1078]],
];

export function drawForegroundPromontory(
  ctx: CanvasRenderingContext2D,
  palette: WindwardPalette,
  inkProgress: number,
  fillProgress: number
): void {
  if (inkProgress <= 0.001 && fillProgress <= 0.001) return;

  const ink = palette.inkPrimary;
  const lw = 2.25;

  // Mossy olive turf bank sweeping under/behind the rocky slab
  fillGouachePolygon(ctx, FG_MOSS_SLOPE, palette.mossShadow, fillProgress);
  fillGouachePolygon(ctx, FG_MOSS_HIGHLIGHT, palette.mossLit, fillProgress * 0.9);
  strokeProgressPath(
    ctx,
    FG_MOSS_SLOPE.slice(0, 8),
    inkProgress,
    { color: ink, lineWidth: 1.9, closed: false }
  );

  // Main dark shadowed rock cliff slab
  fillGouachePolygon(ctx, FG_ROCK_FACE, palette.fgRockFace, fillProgress);
  fillGouachePolygon(ctx, FG_ROCK_DEEP_CREVICE, palette.fgRockCrevice, fillProgress * 0.86);
  fillGouachePolygon(ctx, FG_ROCK_TOP_BEVEL, palette.fgRockBevel, fillProgress);

  // Secondary foreground boulder
  fillGouachePolygon(ctx, FG_LOWER_BOULDER, palette.fgRockFace, fillProgress);

  // Crisp fracture lines & shadow hatching
  drawInkStrokes(ctx, FG_ROCK_CRACKS, inkProgress, ink, 1.65, 0.92);

  // Bold outer contours
  strokeProgressPath(ctx, FG_ROCK_TOP_BEVEL, inkProgress, {
    color: ink,
    lineWidth: lw,
    closed: true,
  });
  strokeProgressPath(ctx, FG_ROCK_FACE.slice(0, 10), inkProgress, {
    color: ink,
    lineWidth: lw,
    closed: false,
  });
  strokeProgressPath(ctx, FG_LOWER_BOULDER, inkProgress, {
    color: ink,
    lineWidth: 2.0,
    closed: false,
  });
}
