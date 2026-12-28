import { RAW_TEMPLATES } from "../src/app/(index)/data/templates";

export type TemplateSlug = "kivver" | "hoick" | "metal-tv" | "marvo" | "rooted" | "echolog" | "aerune" | "kinfield" | "grandstand" | "daymark" | "waypoint" | "lenus" | "savepoint" | "stillwater" | "mercer" | "landingx" | "avel" | "noiseclub" | "warpwander" | "ctrlroom" | "parallel" | "lumen" | "morta" | "orrery" | "keytu" | "koji" | "trace" | "calder" | "vector" | "loophouse" | "wowflutter" | "verane" | "noctiluca" | "iridia" | "bathys" | "aubade" | "satsuma" | "kinetic" | "volume-zero" | "openhouse" | "handoff" | "truecut" | "nomi" | "kazeko" | "alpine-reel" | "rill" | "hiyas" | "mio" | "satoyama" | "tally" | "aftercart" | "fixture" | "chinagraph" | "valence" | "pipkin" | "serein" | "nulo" | "flori" | "understudy" | "nightline" | "cullet" | "amaoto" | "assemblage" | "firstday" | "lowtide" | "loam" | "perigee" | "xibalba" | "synapxe" | "pello" | "halodesk" | "riff" | "inesvale" | "nicopark" | "poppypatch" | "razorline" | "nexus" | "starriot" | "zeno" | "penumbra" | "khora" | "pitchlane" | "strata" | "arcsignal" | "aurel" | "cirro" | "orova" | "vyra" | "auven" | "nema" | "velora" | "tourne" | "kairok" | "patchbay" | "radius" | "glyphwork" | "holloway" | "frameone" | "forum" | "orbitbeyond" | "postmark" | "mesamarket" | "tessera" | "surface08" | "datum" | "afterwalk" | "mizunowa" | "serraform" | "elsewhere" | "tolvar" | "snoot" | "solstice" | "celestial-horizon" | "thelastlight" | "bloom-decay" | "kirigami" | "asagiri" | "dither-city" | "sonde" | "talus" | "corbel" | "albedo" | "coursegrade" | "cinder" | "solway" | "weft" | "tidewell" | "laalamosa" | "meridian" | "elevate" | "headland" | "flyleaf" | "sabinepanco" | "axios" | "midcourt" | "lylyalder" | "cairn" | "larkmoor" | "megacityhero" | "windward" | "baro" | "herbanium" | "caleratileworks" | "credence" | "largo" | "allhands" | "fleck" | "breaker" | "clearwater" | "crux" | "ferrule" | "panchro" | "latahbootworks" | "voxvault" | "kurotakifoundry" | "aldercrumb";

export type TemplateConfig = {
  createdAt: string;
  hasDownload: boolean;
  palette: string[];
  /** Path prefixes skipped by the palette check (content colours, e.g. 3D food). */
  paletteExempt?: string[];
  /** Whether the template is exempt from requiring registered assets to be rendered in JSX (e.g. pure 3D canvases). */
  mediaExempt?: boolean;
};

const PALETTES: Record<TemplateSlug, Omit<TemplateConfig, "createdAt" | "hasDownload">> = {
  kivver: {
    // nile (the wall), plum (text), cherry and cherry deep (actions, thread), butter (chosen), cloth
    // (labels), and four faded greens and a pink of the controls
    palette: ["#A6D3BB", "#3A1236", "#C13244", "#97222F", "#F0CF77", "#FFF8EC", "#E3F1E6", "#CFE8D8", "#8ABF9F", "#DFB854", "#EEDFD3"],
    // Dyes, felt, wood and brass.
    paletteExempt: ["src/app/(kivver)/kivver/quilt/"],
    mediaExempt: true,
  },
  hoick: {
    // spruce (text), frost (page ground), string and string deep (actions, the front door), white,
    // hairlines, and the sky before the first frame: top, edge, sun, and the ends of the time slider
    palette: ["#17342B", "#F4F8F7", "#D6156A", "#A80C50", "#FFFFFF", "#DBE4E1", "#5597DA", "#CDE3EE", "#FFF0D2", "#1B2A55", "#F3B79B", "#8FC3EA", "#F3A27B"],
    // Colours of building materials, furniture and daylight.
    paletteExempt: ["src/app/(hoick)/hoick/house/"],
    mediaExempt: true,
  },
  "metal-tv": {
    // tv (sky and floor), glow (the sun, a section), iron (text, bricks), two darker steels (bricks,
    // sides of the key), steel (light bricks, the key), plate (chrome, a section), rust (shadows), white
    palette: ["#F5820B", "#FFC23D", "#23282D", "#3A4249", "#59636C", "#AEB8C0", "#E9EEF2", "#A33F00", "#FFFFFF"],
    mediaExempt: true,
  },
  marvo: {
    // tomato (actions, logo), butter (signs), foam (details section), ink (text), shade (page ground),
    // tile (behind the ride), dusk (behind the last photo), white
    palette: ["#D3301D", "#FFD25E", "#FF9DC4", "#07353C", "#1B4C5A", "#72ABAC", "#4D5685", "#FFFFFF"],
    mediaExempt: true,
  },
  aldercrumb: {
    palette: ["#FBF8F3", "#F3ECE1", "#E9DFD0", "#1F1915", "#3A3029", "#615349", "#E0D5C5", "#2F4A3C", "#243B2F", "#E6EDE8"],
    paletteExempt: ["src/app/(aldercrumb)/"],
    mediaExempt: true,
  },
  kurotakifoundry: {
    palette: ["#0C0B0A", "#F2EDE4", "#C46A2B", "#161412", "#F3F0EA"],
    paletteExempt: ["src/app/(kurotakifoundry)/"],
    mediaExempt: true,
  },
  voxvault: {
    palette: ["#07090C", "#0B0F14", "#111720", "#1E3B2F", "#10211A", "#10B981", "#34D399", "#A7F3D0", "#FFFFFF", "#F3F7F5", "#94A3B8"],
    paletteExempt: ["src/app/(voxvault)/"],
    mediaExempt: true,
  },
  latahbootworks: {
    palette: ["#C9B59B", "#F2E9DB", "#9E8464", "#FAF4EA", "#1A1613", "#4A3F35", "#1E1813", "#2F4F24", "#F4EFE6", "#F7F1E6"],
    paletteExempt: ["src/app/(latahbootworks)/"],
    mediaExempt: true,
  },
  panchro: {
    // 5000K lightbox paper, contact-sheet stock, plate white, film acetate ink, AA slate, hairlines,
    // safelight red, AA safelight ink, darkroom ruby-black, recessed tank, sprocket amber, AA amber ink,
    // fixer status teal, fog muted on dark, AA validation error on dark
    palette: [
      "#F6F3EC",
      "#EFECE3",
      "#FCFBF7",
      "#120E0D",
      "#574F4B",
      "#D4CEC2",
      "#C82114",
      "#9F180E",
      "#180605",
      "#2B0A07",
      "#F28C28",
      "#9A530B",
      "#176A63",
      "#BDB4AE",
      "#F26B5E",
    ],
    mediaExempt: true,
  },
  ferrule: {
    // obsidian stage, deep slate, graphite ink, cotton rag, pewter, paper muted, brass, copper,
    // iron gall (dark/light), oxblood (dark/light), prussian (dark/light), pine gall (dark/light), AA error on dark
    palette: [
      "#0C0D10",
      "#14161B",
      "#191B20",
      "#F1ECE2",
      "#A39C90",
      "#544F47",
      "#C4A15D",
      "#B86F4B",
      "#4E6178",
      "#2D3A4B",
      "#C24A55",
      "#8F2730",
      "#4F89B8",
      "#255A82",
      "#4B9475",
      "#245B46",
      "#E06B60",
    ],
    mediaExempt: true,
  },
  crux: {
    // birch wall, pale ply, magnesium chalk, charcoal ink, muted slate, cobalt hold, vermilion hold, AA vermilion ink, pine green, ochre yellow
    palette: ["#DFD4C3", "#EDE6DA", "#FAF9F6", "#16181A", "#50555C", "#1D56D1", "#DF3D26", "#B32B17", "#1F7A4F", "#D69618"],
    mediaExempt: true,
  },
  clearwater: {
    palette: ["#092C3A", "#071D29", "#187DA2", "#BCE7EE", "#F7F8F4", "#183540", "#64777C", "#FFB763"],
    paletteExempt: ["src/app/(clearwater)/"],
    mediaExempt: true,
  },
  breaker: {
    // enamel wall, brushed steel, baked cabinet ink, muted slate, crisp paper, tripped safety orange, AA fault ink, live emerald, machined copper
    palette: ["#E9E7E1", "#D7D5CE", "#121417", "#52575F", "#FAF9F6", "#E84112", "#B62E08", "#0E7C42", "#B87344"],
    mediaExempt: true,
  },
  fleck: {
    // paper, orange (first ink), blue (second ink, actions), navy (both inks, text)
    palette: ["#FFF1A6", "#FF5A1F", "#1C3FE0", "#14144A"],
    mediaExempt: true,
  },
  allhands: {
    // green (studio backdrop), lilac (tie, work section, actions), ink (text, org chart), paper (record), white (cards)
    palette: ["#2FB457", "#C9B2FF", "#0E120E", "#F6F7F1", "#FFFFFF"],
    mediaExempt: true,
  },
  largo: {
    // stucco (house, page), ink, ivory (lettering, keys), red (slings, actions), oxblood (button underside), lacquer (keyboard),
    // brass (fallboard lettering), dusk (behind the last photo), then five shades that only model the piano keys
    palette: ["#DE9A97", "#1B1012", "#F6EFE4", "#C4271C", "#7D150F", "#0D0A0B", "#C9A25B", "#3A3445", "#E9DFCF", "#E2D6C3", "#CDBFA9", "#2C2627", "#000000"],
    mediaExempt: true,
  },
  credence: {
    // navy (dark ground, text), paper (page), surface (sheets, panels), slate (secondary text), hairline (rules),
    // emerald (action and confirmed results on light), mint (the accent on navy), alert (low score bands, form errors)
    palette: ["#0F1C2E", "#F4F7F8", "#FFFFFF", "#4B5B6D", "#D3DBE2", "#0A7A54", "#62D6A8", "#B5332A"],
    mediaExempt: true,
  },
  caleratileworks: {
    palette: ["#F6F2EB", "#EBE5D9", "#DFD7C7", "#181B1E", "#38342F", "#524C44", "#15191C", "#1F252A", "#D1CBC0", "#A49E94"],
    paletteExempt: ["src/app/(caleratileworks)/"],
    mediaExempt: true,
  },
  herbanium: {
    palette: ["#0D2744"],
    paletteExempt: ["src/app/(herbanium)/"],
    mediaExempt: true,
  },
  baro: {
    palette: ["#F7F3EB", "#ECE6DA", "#2C0E16", "#171110", "#FAF6EE", "#665B53", "#B98332", "#2A5E4B", "#C23B2B"],
    paletteExempt: ["src/app/(baro)/"],
    mediaExempt: true,
  },
  windward: {
    palette: ["#FAF4E8", "#241E20", "#CA5A38", "#DF673C"],
    paletteExempt: ["src/app/(windward)/"],
    mediaExempt: true,
  },
  megacityhero: {
    palette: ["#141312"],
    paletteExempt: ["src/app/(mega-city)/"],
    mediaExempt: true,
  },
  larkmoor: {
    palette: ["#F5F2EA", "#FDFCF8", "#0E241C", "#163529", "#12231B", "#475A50", "#F4F1E8", "#A9BDB2", "#1F5C3F", "#C99A3B"],
    paletteExempt: ["src/app/(larkmoor)/"],
    mediaExempt: true,
  },
  cairn: {
    palette: ["#111827", "#1D5BBF", "#132D54"],
    paletteExempt: ["src/app/(cairn)/"],
    mediaExempt: true,
  },
  lylyalder: {
    palette: ["#121110", "#1C1A18", "#F4EFE8", "#E6ECF0", "#F6F2EB", "#171615", "#85807A", "#D45B2A", "#2B7A8C", "#C88A52"],
    paletteExempt: ["src/app/(loyly-and-alder)/"],
    mediaExempt: true,
  },
  axios: {
    palette: ["#FFFCF7", "#F7F0E6", "#EBDFCD", "#2A221D", "#6A5A4E", "#9C6A2B", "#EDBE7A", "#EED8CB"],
    paletteExempt: ["src/app/(axios)/"],
    mediaExempt: true,
  },
  sabinepanco: {
    palette: ["#F5F1E9", "#E9E2D4", "#121113", "#211D1B", "#665E57", "#9E3321", "#C88A1E", "#234B6E", "#7D2618", "#7C441D"],
    paletteExempt: ["src/app/(sabinepanco)/"],
    mediaExempt: true,
  },
  flyleaf: {
    palette: ["#FBFBF8", "#15362B", "#E6EFEA", "#EEF3F0"],
    paletteExempt: ["src/app/(flyleaf)/"],
    mediaExempt: true,
  },
  headland: {
    palette: ["#FAF8F4", "#F1EDE4", "#E6E0D3", "#1E2936", "#435160", "#5E6B78", "#22303F", "#2B3B4D", "#CFD8E1", "#A4B2C0"],
    paletteExempt: ["src/app/(headland)/"],
    mediaExempt: true,
  },
  elevate: {
    palette: ["#FFFFFF", "#F3F6FB", "#F7F9FD", "#E7F1FC", "#FDF5E4", "#111F3C", "#0B1426", "#192C52", "#0F1A30", "#3E4C66"],
    paletteExempt: ["src/app/(elevate)/"],
    mediaExempt: true,
  },
  meridian: {
    palette: ["#06090F", "#0C121E", "#0F1726", "#F1F5F9", "#94A3B8", "#64748B", "#22D3EE", "#06B6D4", "#F87171", "#041017"],
    paletteExempt: ["src/app/(meridian)/"],
    mediaExempt: true,
  },
  laalamosa: {
    palette: ["#F6F0E8", "#EBE1D3", "#DFD2C0", "#1D1916", "#3D3630", "#564D45", "#191B17", "#242721", "#D0C9BE", "#A39C91"],
    paletteExempt: ["src/app/(laalamosa)/"],
    mediaExempt: true,
  },
  tidewell: {
    palette: ["#F3EBDD", "#F6EEDB", "#EAE0CE", "#DDE4D8", "#1F3D2B", "#152B1E", "#34563D", "#546A5B", "#E8B27A", "#F0C287"],
    paletteExempt: ["src/app/(tidewell)/"],
    mediaExempt: true,
  },
  weft: {
    palette: ["#FFFFFF", "#11131A", "#E0E7FF"],
    paletteExempt: ["src/app/(weft)/"],
    mediaExempt: true,
  },
  solway: {
    palette: ["#0A0B0A", "#F4F2EC", "#5C6350"],
    paletteExempt: ["src/app/(solway)/"],
    mediaExempt: true,
  },
  cinder: {
    // char (night, text on ash), coal (dark surfaces), ash (paper), bone (cards on ash),
    // smoke (muted text), ember (primary accent, AA on bone & ash), flame (high heat, highlights)
    palette: ["#15110E", "#2A221D", "#EDE6DB", "#F7F2EA", "#615850", "#B9381E", "#F2A33A"],
  },
  coursegrade: {
    palette: ["#F5F3EE", "#E6E4DC", "#131714", "#1E2420", "#626961", "#B8532A", "#2B6E4F", "#3B6E8C", "#9A411E"],
    paletteExempt: ["src/app/(coursegrade)/"],
    mediaExempt: true,
  },
  albedo: {
    palette: ["#F4F6F9", "#17191C", "#DCE8FD"],
    paletteExempt: ["src/app/(albedo)/"],
    mediaExempt: true,
  },
  corbel: {
    palette: ["#FFFFFF", "#111315"],
    paletteExempt: ["src/app/(corbel)/"],
    mediaExempt: true,
  },
  talus: {
    palette: ["#05070A", "#F8FAFC", "#090D14", "#2563EB"],
    paletteExempt: ["src/app/(talus)/"],
    mediaExempt: true,
  },
  sonde: {
    // paper (alabaster), surface (white), ink (obsidian), muted (cool slate), silver (mist on ink),
    // hairline (1px rail rules), cloud (warm ivory halftone crests), atmosphere (midnight cobalt halftone & focus)
    palette: ["#F6F6F5", "#FFFFFF", "#0A0B0E", "#5B606B", "#A4AAB8", "#DFE1E6", "#EFECE0", "#2B4168"],
    mediaExempt: true,
  },
  "dither-city": {
    palette: ["#0B0B0B", "#F4F0E8"],
    paletteExempt: ["src/app/(dither-city)/"],
    mediaExempt: true,
  },
  asagiri: {
    palette: ["#0B0B0B", "#F4F0E8"],
    paletteExempt: ["src/app/(asagiri)/"],
    mediaExempt: true,
  },
  kirigami: {
    palette: ["#0B0B0B", "#F4F0E8"],
    paletteExempt: ["src/app/(kirigami)/"],
    mediaExempt: true,
  },
  "bloom-decay": {
    palette: ["#0B0B0B", "#F4F0E8"],
    paletteExempt: ["src/app/(bloom-decay)/"],
    mediaExempt: true,
  },
  thelastlight: {
    palette: ["#0B0B0B", "#F4F0E8"],
    paletteExempt: ["src/app/(thelastlight)/"],
    mediaExempt: true,
  },
  "celestial-horizon": {
    palette: ["#0B0B0B", "#F4F0E8"],
    paletteExempt: ["src/app/(celestial-horizon)/"],
    mediaExempt: true,
  },
  solstice: {
    palette: ["#0B0B0B", "#F4F0E8"],
    paletteExempt: ["src/app/(solstice)/"],
    mediaExempt: true,
  },
  snoot: {
    // ink (indigo text, dark slabs), biscuit (page), milk (cards), boop pink (the nose, primary accent),
    // collar blue (bold slabs, links), yolk (tags, highlights), mint (all-clear, success), frank (the dachshund coat)
    palette: ["#1F1B3A", "#FFF4E4", "#FFFCF6", "#FF6B8B", "#3550F0", "#FFC23D", "#6FD3B0", "#C9773F"],
  },
  tolvar: {
    // diesel (ink), limestone (page), chalk (cards, marking paint), blade (machine yellow: the only accent),
    // topsoil (dark slabs), clay (rare red-dirt secondary), gravel (muted text), locate blue (water and pipe flags only)
    palette: ["#1B1A17", "#ECE7DC", "#F8F5EE", "#F2B31B", "#2F261E", "#9A4A2B", "#6A645A", "#1F5FA8"],
  },
  elsewhere: {
    // mist (page), fog (sign boards, cards), char (ink, darkest slab), fir (forest sections), stone (muted text),
    // glow (the lit window and trail blaze: the only accent), pine (the warm ground inside)
    palette: ["#E4E7E1", "#F4F5F1", "#191B18", "#1F2D27", "#525C54", "#F0A64A", "#E9D6B4"],
  },
  serraform: {
    palette: ["#F3E8E4", "#4B202A", "#9A463D", "#735B60", "#D8C4A7", "#A6B3A0", "#FFFCF8", "#F4EAE4", "#FAF4F0", "#E4CFC7"],
    paletteExempt: ["src/app/(serraform)/"],
    mediaExempt: true,
  },
  mizunowa: {
    palette: ["#112C2A", "#F4EFE2", "#203D33", "#9E3F32", "#C7A6A2", "#D6C7A9", "#526E58", "#1E2320", "#FDFBF5", "#CB9462"],
    paletteExempt: ["src/app/(mizunowa)/"],
    mediaExempt: true,
  },
  afterwalk: { palette: ["#1E3529", "#F7F5EB", "#FBFAF3", "#DAE870", "#ABC6A2", "#E9BA9F", "#F3E7B6", "#607168"] },
  surface08: {
    palette: ["#0B0B0B", "#F4F0E8"],
    paletteExempt: ["src/app/(surface08)/"],
    mediaExempt: true,
  },
  tessera: {
    palette: ["#0B0D10", "#111419", "#161A21", "#F1F5F9", "#94A3B8", "#C89D66", "#F8FAFC"],
    paletteExempt: ["src/app/(tessera)/"],
    mediaExempt: true,
  },
  mesamarket: {
    palette: ["#D94C32", "#3F7047", "#F2C94D", "#FDF5E7", "#494D78", "#24211D"],
    paletteExempt: ["src/app/(mesamarket)/"],
    mediaExempt: true,
  },
  postmark: {
    palette: ["#F7F1E8", "#F8F3EA", "#FFF9EF", "#E8DDCA", "#D8BD96", "#25292C", "#52565A", "#5A3528", "#D85743", "#AD4837"],
    paletteExempt: ["src/app/(postmark)/"],
    mediaExempt: true,
  },
  rooted: {
    palette: ["#F0EEDF", "#203725", "#436948", "#7B9C71", "#B97857", "#F8F6EC", "#183221", "#CCD2BF"],
    paletteExempt: ["src/app/(rooted)/"],
    mediaExempt: true,
  },
  echolog: {
    palette: ["#0E0C0C", "#100D0E", "#2D1518", "#DB705D", "#E9715E", "#F2C5AE", "#F5ECE5", "#B99F97"],
    paletteExempt: ["src/app/(echolog)/"],
    mediaExempt: true,
  },
  aerune: { palette: ["#101A1D", "#F3EFE5", "#FCFAF4", "#C6D8CF", "#A6B3AC", "#ED7546", "#203631"] },
  orbitbeyond: {
    palette: ["#030812", "#091525", "#1E2A36", "#AAB7C4", "#EDF6FD", "#8DE9FF", "#178CFA", "#F6C98C"],
    paletteExempt: ["src/app/(orbitbeyond)/"],
    mediaExempt: true,
  },
  forum: {
    palette: ["#171814", "#0E100C", "#B9B28A", "#8C876B", "#F6F3EA", "#D7D1B8"],
    paletteExempt: ["src/app/(forum)/"],
    mediaExempt: true,
  },
  frameone: { palette: ["#DED9CF", "#201D1E", "#B13F32", "#8DA7A9", "#F7F2E9"] },
  kinfield: { palette: ["#F4EEE6", "#777F5E", "#554352", "#EFAE97", "#352C2C"] },
  grandstand: { palette: ["#511C2F", "#F4E7D1", "#E45D3D", "#102F38", "#E7F584"] },
  daymark: { palette: ["#F0E8D9", "#2C4EEA", "#C46D48", "#252821", "#F6D873"], mediaExempt: true },
  holloway: {
    palette: ["#F5F2EA", "#EBE5D8", "#262824", "#B88C60", "#A6BBC7", "#874C54", "#777974"],
    paletteExempt: ["src/app/(holloway)/"],
    mediaExempt: true,
  },
  glyphwork: {
    palette: ["#F7F7F0", "#111111", "#F02F83", "#E5F56B", "#6E57D5", "#0B0B0B", "#F4F0E8"],
    paletteExempt: ["src/app/(glyphwork)/"],
    mediaExempt: true,
  },
  radius: {
    // chalk, gunmetal, tangerine, technical blue, ice mint
    palette: ["#F3F0E8", "#272B32", "#F26836", "#244BA8", "#B8E9DD"],
  },
  patchbay: {
    // graphite (page), panel (cards), seam (hairlines), bone (text), steel (muted text), amber (the only signal accent)
    palette: ["#15161A", "#1E2024", "#34373D", "#ECE8DF", "#9A9CA3", "#F2A93B"],
    mediaExempt: true,
  },
  kairok: {
    palette: ["#121315", "#F2EFE9", "#E68F63"],
    paletteExempt: ["src/app/(kairok)/"],
    mediaExempt: true,
  },
  tourne: {
    // bone (page), oat (tint), clay (the one accent), soot (ink), umber (muted text), celadon (rare glaze accent), porcelain (cards)
    palette: ["#F4EEE3", "#E9DFCE", "#A8492D", "#1F1A17", "#6B5E54", "#8FB5A0", "#FFFDF8"],
    // glaze and clay colours are content colours of the 3D vessel
    paletteExempt: ["src/app/(tourne)/tourne/vessel/"],
    mediaExempt: true,
  },
  auven: { palette: ["#0a151e", "#111f2a", "#060e14", "#a2aeb6", "#d7b698", "#f0d7bd", "#f0eee9", "#e2dfd8"], mediaExempt: true },
  nema: { palette: ["#f8f2ea", "#f3ece4", "#342d46", "#756b7e", "#e67c61", "#b7cdb7", "#e8d9e5", "#dcd3d0", "#fffdfb"], mediaExempt: true },
  velora: { palette: ["#06131c", "#081925", "#0d2631", "#8bf4bc", "#7ce9e7", "#ccff9b", "#f4fbf8", "#a4bbc5"], mediaExempt: true },
  cirro: { palette: ["#0a1b14", "#10291d", "#173b2b", "#d3ff61", "#f4f5ef", "#e7ede4", "#0c1b14", "#9fb4a7", "#a5c3fc"], mediaExempt: true },
  orova: { palette: ["#f5f0e7", "#e7ded1", "#d4c2b0", "#1b1e1c", "#696964", "#d4cec4", "#3146be", "#f0ab92"], mediaExempt: true },
  vyra: { palette: ["#f5f7fb", "#edf2f8", "#111b32", "#101a31", "#64718a", "#d9e0ec", "#39c9dd", "#77ebed", "#8488f4", "#b9f4e7"], mediaExempt: true },
  aurel: {
    palette: ["#0A0B0D", "#111317", "#23272B", "#F0ECE5", "#C7CDD2", "#89919A", "#9DB8C9", "#374047", "#F1EEE9"],
    paletteExempt: ["src/app/(aurel)/"],
    mediaExempt: true,
  },
  waypoint: {
    palette: [
      "#EDE6DF",
      "#F5EFEB",
      "#E5DDD4",
      "#FFFFFF",
      "#121417",
      "#2B2F38",
      "#666E7D",
      "#D8EADF",
      "#DBE8FA",
      "#FCE8DC",
      "#ECE6F6",
      "#16181D",
    ],
    paletteExempt: ["src/app/(waypoint)/"],
    mediaExempt: true,
  },
  lenus: {
    palette: ["#08090D", "#10131C", "#161924", "#F8FAFC", "#9499A6", "#D2F802", "#A855F7", "#00E599", "#0A0B0E"],
    paletteExempt: ["src/app/(lenus)/lenus/model/"],
    mediaExempt: true,
  },
  arcsignal: {
    palette: ["#0C0F1B", "#080B16", "#0C1020", "#10172A", "#8C72FF", "#5D6BFF", "#7FB5D4", "#11172A", "#171D32", "#F3F4FA"],
    paletteExempt: ["src/app/(arcsignal)/"],
    mediaExempt: true,
  },
  khora: {
    palette: ["#0F1012", "#E8EAE3", "#F7F8F5", "#17181C", "#91959B", "#E25822", "#7FA4A6", "#D2D9D9", "#FFFFFF", "#111111"],
    paletteExempt: ["src/app/(khora)/"],
    mediaExempt: true,
  },
  pitchlane: {
    palette: ["#F7F8FF", "#17182B", "#687085", "#F8F9FF", "#7654DF", "#E6DFFB", "#FF716C", "#61BBFA", "#7A66E9", "#DDD3FF"],
    paletteExempt: ["src/app/(pitchlane)/"],
    mediaExempt: true,
  },
  strata: {
    palette: ["#24221F", "#292620", "#E9E1D6", "#EFE9DF", "#BDA78F", "#AF765D", "#B89C81", "#1F1D19", "#C58E6A", "#F2E8DC"],
    paletteExempt: ["src/app/(strata)/"],
    mediaExempt: true,
  },
  savepoint: { palette: ["#121419", "#0B0D12", "#1B1F28", "#252934", "#F2F0E8", "#A9ADB7", "#CDF266", "#7971B7", "#F47D62"], paletteExempt: ["src/app/(savepoint)/"], mediaExempt: true },
  penumbra: {
    palette: ["#111318", "#20252D", "#F2EBE2", "#D7A779", "#E9BB86", "#7E91A8", "#A6A29F"],
    paletteExempt: ["src/app/(penumbra)/"],
    mediaExempt: true,
  },
  zeno: {
    palette: ["#111117", "#17171E", "#F2F0EB", "#A58AFF", "#5367F9", "#D8CFF2", "#96939F"],
    paletteExempt: ["src/app/(zeno)/"],
    mediaExempt: true,
  },
  halodesk: {
    palette: [
      "#F8F5EE", "#FCFBF7", "#29313E", "#66717F", "#CFDFEF",
      "#DCD5F6", "#F7D9CB", "#D0EFE2", "#FFF1AE", "#6C798F",
    ],
    paletteExempt: ["src/app/(halodesk)/"],
    mediaExempt: true,
  },
  riff: {
    palette: [
      "#0B0B0B", "#141414", "#F4F0E8", "#C92533", "#741B24", "#AAA8A6", "#777575",
    ],
    paletteExempt: ["src/app/(riff)/"],
    mediaExempt: true,
  },
  inesvale: {
    palette: [
      "#F2ECE0", "#F7F4ED", "#201C19", "#A65D46", "#6D8795", "#79756F", "#BFB7AC",
    ],
    paletteExempt: ["src/app/(inesvale)/"],
    mediaExempt: true,
  },
  nicopark: {
    palette: [
      "#F8F7F2", "#191919", "#3049F0", "#FF735D", "#F7E36B", "#D5C8FC", "#515151", "#222222",
    ],
    paletteExempt: ["src/app/(nicopark)/"],
    mediaExempt: true,
  },
  poppypatch: {
    palette: [
      "#F7ECD6", "#FAF3E3", "#FBF6EA", "#E58267", "#D96E52", "#F7D4C8",
      "#A8B96C", "#E2EAC7", "#E3B6E0", "#F3E2F2", "#4A2E25", "#735449",
      "#C3A58E",
    ],
    paletteExempt: ["src/app/(poppypatch)/"],
    mediaExempt: true,
  },
  razorline: {
    palette: [
      "#0B0B0A", "#F1F0E9", "#D3FF35", "#375CFF", "#777A7A", "#1C1C1A", "#262624",
    ],
    paletteExempt: ["src/app/(razorline)/"],
    mediaExempt: true,
  },
  nexus: {
    palette: [
      "#221B15", "#362E26", "#685F53", "#FBF8F1", "#F5F1E8", "#FFFFFF",
      "#C85A32", "#D9824B", "#F6D6BA", "#4C7262", "#777B45", "#E5A93C",
      "#E3DAC9",
    ],
    paletteExempt: ["src/app/(nexus)/"],
    mediaExempt: true,
  },
  starriot: {
    palette: [
      "#12041B", "#1E092B", "#2C103B", "#30F0CC", "#FC3CCC",
      "#FCF03C", "#9451FF", "#FF9BB0", "#FFFDF8", "#CAB9D4",
    ],
    paletteExempt: ["src/app/(starriot)/"],
    mediaExempt: true,
  },

  stillwater: { palette: ["#EEE9E0", "#F4F0E8", "#DED7CA", "#34332E", "#253733", "#182521", "#1D2A28", "#AEBDAF", "#C8AF98", "#FAF8F1"] },
  mercer: {
    palette: [
      "#0A0D10", "#E8ECEF", "#00E5FF", "#1E88E5", "#CCFF00", "#D2FF00",
    ],
    paletteExempt: ["src/app/(mercer)/mercer/continuation/"],
    mediaExempt: true,
  },
  landingx: { palette: ["#F1F0E8", "#B53E2B", "#E4E6DD", "#FAF9F3", "#222622", "#899385"] },
  avel: { palette: ["#CDB3A3", "#F8F5EF", "#243A32", "#FFFFFF", "#E8DDD2", "#5A6A60"] },
  pello: { palette: ["#FFF9F1", "#F2E7E4", "#321C2D", "#653453", "#EF9A9A", "#DCE5BA", "#45624A", "#70616F"] },
  noiseclub: {
    palette: [
      "#050505", "#070808", "#090A0A", "#090B0B", "#0A0B0B", "#0B0C0C",
      "#0B0D0D", "#0C0E0E", "#0D0F0F", "#0E1010", "#111313", "#121414",
      "#131616", "#141717", "#151818", "#161919", "#171A1A", "#171B1A",
      "#181B1B", "#181C1C", "#191D1D", "#191E16", "#1A1D1D", "#1A1E1E",
      "#1B1E1E", "#1B2018", "#1C2020", "#1D2020", "#1D2121", "#1E2121",
      "#1E2222", "#202424", "#232727", "#252A2A", "#262929", "#262A2A",
      "#262B2B", "#282E22", "#2A2E2E", "#2B3024", "#2C3030", "#2D3131",
      "#2E3333", "#2E3434", "#323737", "#3A4040", "#525757", "#8A6619",
      "#8F6B1A", "#B4B2A8", "#BDBAAD", "#C49A38", "#C79B3B", "#C8C6BC",
      "#CBFF49", "#D6D3C9", "#E6C365", "#F0CE73", "#F1EEE5", "#FF6748",
    ],
    paletteExempt: ["src/app/(noiseclub)/noiseclub/components/interactive/"],
    mediaExempt: true,
  },
  warpwander: {
    palette: [
      "#23244F", "#2F644F", "#FFD06A", "#FF907A", "#FFF1D3",
      "#6DDCC5", "#604A79", "#151633", "#171838", "#191A3B",
    ],
    paletteExempt: [
      "src/app/(warpwander)/warpwander/components/product/",
      "src/app/(warpwander)/warpwander/product/",
    ],
    mediaExempt: true,
  },
  ctrlroom: {
    palette: [
      "#050608", "#090E1C", "#0A1020", "#0B0D12", "#0B1121", "#0C1326",
      "#0D0F14", "#0D1529", "#0E1015", "#0F1420", "#111A31", "#131B2E",
      "#132247", "#15203D", "#152347", "#162242", "#162344", "#171A21",
      "#172342", "#17254A", "#181B22", "#182547", "#182649", "#192544",
      "#19284B", "#19284F", "#1A2747", "#1B1F3D", "#1B284A", "#1B2E5E",
      "#1E222B", "#1E2430", "#1E263B", "#262B36", "#26324D", "#272D3A",
      "#2858FF", "#2B303C", "#2C3342", "#3A4252", "#3B4454", "#475166",
      "#495366", "#61728F", "#94A3B8", "#B6D7F7", "#E4FF58", "#E8F0FF",
      "#FC5FA9",
    ],
    mediaExempt: true,
  },
  parallel: {
    palette: [
      "#0B0C0E", "#101315", "#12141A", "#14171C", "#171A1C", "#181B20",
      "#24282B", "#2B303A", "#2D8A61", "#38BDF8", "#666D70", "#6E6E6E",
      "#808080", "#9CA3AF", "#D44D27", "#D94E3E", "#D99B26", "#D9C39E",
      "#E05A47", "#E85D36", "#E8E8E3", "#EFECE6", "#F4F1EA", "#F6F5F1",
      "#FF5522", "#FF6B42", "#FFE4B5",
      // Architectural SVG colors from the upstream Section 04 update.
      "#259A6C", "#454C4F", "#777D7D", "#7A8B90", "#9DA3A2", "#B3B9B7",
      "#B4B8B5", "#B6C3C7", "#BCC1BF", "#BEC2BF", "#BFC4C2", "#C1CCCF",
      "#C5C8C5", "#C5CAC7", "#C6C8C4", "#CFD1CD", "#CFD7D9", "#D4D6D2",
      "#D5DDD9", "#DCDFD9", "#DCEEE6", "#DFEFE8", "#E0DFDA", "#E2E6E4",
      "#E4E5E0", "#E4ECE8", "#E5E4DF", "#F0E3DC", "#F2DFD8", "#F3DBD5",
      "#F5E4DD", "#FAF9F6", "#FFFFFF",
    ],
    paletteExempt: [
      "src/app/(parallel)/parallel/rendering/",
      "src/app/(parallel)/parallel/world/",
    ],
    mediaExempt: true,
  },
  lumen: {
    palette: [
      "#1E2432", "#252C43", "#5B8DEF", "#5BA59A", "#657187", "#8E7CE8",
      "#C9DAFA", "#CBD5E1", "#D8D0F7", "#DDE3EE", "#E6ECF8", "#ECF0F9",
      "#EDF1FA", "#EFF3FA", "#F0F3FA", "#F2F5FC", "#F6DCCA", "#F8F9FC",
      "#F9FAFD", "#FFFFFF",
    ],
    paletteExempt: ["src/app/(lumen)/lumen/glass/"],
    mediaExempt: true,
  },
  morta: {
    palette: ["#000000", "#FFFFFF"],
    paletteExempt: [
      "src/app/(morta)/morta/utils/reliquaryRingBuilder.ts",
      "src/app/(morta)/morta/components/HouseRingStudy3D.tsx",
      "src/app/(morta)/morta/components/ReliquaryRing3D.tsx",
      "src/app/(morta)/morta/architecture/",
      "src/app/(morta)/morta/morta.css",
    ],
  },
  synapxe: {
    palette: [
      "#00F0FF", "#090B0E", "#11161D", "#18222F", "#475569", "#94A3B8",
      "#D4FF00", "#E2E8F0", "#F1F5F9", "#F8FAFC", "#FF007F", "#FF7A00",
    ],
    paletteExempt: ["src/app/(synapxe)/synapxe/data/"],
    mediaExempt: true,
  },
  perigee: {
    palette: ["#000000", "#F6F1EA", "#FFB36B", "#E6F0FF", "#FF8A3D"],
    paletteExempt: ["src/app/(perigee)/perigee/shader/"],
    mediaExempt: true,
  },
  xibalba: {
    palette: ["#040A0E", "#071218", "#EEFAF6", "#FFA33E", "#5FF2C8"],
    paletteExempt: ["src/app/(xibalba)/xibalba/data/"],
  },
  loam: {
    palette: [
      "#080604", "#F0E8D8", "#7A5C43", "#C8E64C", "#F7E7CE", "#F6EFE3",
      "#18120C", "#1C1712", "#2C251D", "#33261B", "#3A4F22", "#3B4F04",
      "#42382C", "#4A4035", "#4E3522", "#5B7809", "#5C3314", "#63452D",
      "#6E8F11", "#73533A", "#7A5B42", "#84AB14", "#8A5229", "#D2C3AE",
      "#D8CBB8", "#E2D6C3", "#E4F882", "#E5886E", "#F4F8FB", "#FF9B54",
      "#FFFFFF", "#FF8A3D", "#FFA751", "#060507", "#0C0805", "#161B14",
      "#8EB2E6", "#FFBE6B", "#F7FAF5", "#131B28", "#2A1F13", "#3E4B37",
      "#4A361D",
    ],
    paletteExempt: ["src/app/(loam)/loam/scene/"],
    mediaExempt: true,
  },
  // night (ground), foam (text), moonlight (the one accent: dial, focus, buttons), plankton (live glow readouts), dusk (muted text), dawn (dawn moments, form errors)
  lowtide: {
    palette: ["#0A0D16", "#ECEFF0", "#EBD9A6", "#8FD3FF", "#7A8494", "#F2B28C"],
    paletteExempt: ["src/app/(lowtide)/lowtide/engine/"], // sky, water, sand and moon colours are scene content
    mediaExempt: true,
  },
  nightline: { palette: ["#081423", "#0D2238", "#F4E8C1", "#F4B65E", "#A7B4C7", "#C97972"] },
  // ink (text, the CTA pill), paper (page), white (the glass), slate (muted text), mist (hairlines, separators),
  // haze (cool fill light, tints), cobalt (the one accent: links, focus, selection), emerald (rare: CTA hover, success)
  cullet: {
    palette: ["#0F1117", "#F4F5F8", "#FFFFFF", "#525866", "#9AA1B2", "#DCE8FF", "#2563EB", "#10B981"],
    paletteExempt: [
      "src/app/(cullet)/cullet/sampler/spectrum.ts", // spectral wavelength stops are optical content, like a photograph of a caustic
    ],
  },
  amaoto: { palette: ["#1A1613", "#F4ECDD", "#F2B8C6", "#D9748F", "#C8412B", "#B8923A", "#2B3A55"] },
  // house (paper), white (windows, glass), ink (text, the dark house), night (raised dark surfaces), graphite (muted text),
  // cue (the one accent: the wave, the count, focus), cue light (the accent on the dark house), tape (rare: spike marks, the ghost light)
  understudy: { palette: ["#F4F4F1", "#FFFFFF", "#0D0D10", "#1A1A1F", "#66666E", "#5B3CF0", "#AE9CFF", "#FFC547"] },
  firstday: { palette: ["#F5F6F2", "#242B29", "#D3E6D5", "#778F80", "#FFFFFF", "#E9E9E3", "#CAD4F1", "#F1C7A8"] },
  flori: { palette: ["#FFF9F0", "#344C40", "#F1C6CF", "#D8D1EC", "#D9E6C8", "#F5DF9B", "#EDB997", "#91AAA0"] },
  // cream (paper), plum (ink, text), blush (pastel tint), bubblegum (the one action colour), butter / mint / sky / lilac (flavour pastels, section grounds)
  pipkin: { palette: ["#FFF8EC", "#3B2A47", "#FFD6E2", "#FF9DBB", "#FFEBA6", "#CBEBDA", "#CDE5F8", "#E3D8F6"] },
  mio: { palette: ["#232C49", "#F5EFE4", "#A8B1D1", "#526D89", "#EDAD83", "#BC6268", "#654C65", "#D8CAD9"] },
  satoyama: { palette: ["#F6F3E8", "#ADC3A1", "#D7AAA0", "#2F4438", "#9CC4D6", "#F1D9A2", "#C8714F"] },
  kazeko: {
    palette: ["#F8F5E9", "#243C35", "#64856A", "#C7D6A7", "#D6E7EB", "#EED998", "#B96C51", "#596C63"],
  },
  orrery: {
    palette: ["#0E0F13", "#F2EFE8", "#2F3BFF", "#FFB000"],
  },
  keytu: {
    palette: ["#0B0C0E", "#0F1E33", "#F5F6F7", "#16294A", "#2A3D5E", "#56657F", "#A5AEBD", "#DDE1E7"],
  },
  koji: {
    palette: ["#1A1918", "#4A4743", "#8E8A83", "#EDEAE4", "#C8331F"],
    paletteExempt: [
      "src/app/(koji)/koji/dish/", // 3D food colours are content, like a photo
      "src/app/(koji)/koji/flight/scrub-engine.js", // vendored engine; its default theme is overridden by --sw-* tokens
    ],
  },
  trace: {
    palette: ["#081115", "#E7ECE7", "#C9F458", "#849694"],
  },
  calder: {
    // ink (ground, text on paper), midnight (slabs), ivory (paper, text on slabs), gold (the one accent, hairlines),
    // parchment (paper tint), slate (muted text on paper), brass (gold as text on paper), garnet (errors only)
    palette: ["#070C17", "#0E1830", "#F5F0E4", "#C9A55A", "#E8DFCB", "#55607A", "#7D5F1F", "#9C3A2E"],
  },
  vector: {
    palette: ["#030706", "#071713", "#51F6D3", "#B8FF57", "#123B38"],
  },
  loophouse: {
    // cast-iron (ink), birch (paper), cobalt (accent), galvanized steel (hairlines), workshop pine (tint)
    palette: ["#111618", "#F4EFE6", "#1E51EB", "#7E8A90", "#DED7C5"],
  },
  wowflutter: {
    palette: ["#14110F", "#EFE6D4", "#FF3D8B", "#DCCFB8", "#5E564D"],
  },
  verane: {
    // oud (ink), calcaire (paper), orris (accent), gilt (hairlines on oud only), veil (tint), ash (muted text)
    palette: ["#2A1E22", "#E3DFD8", "#655A7E", "#B59A6A", "#CFC9C0", "#5F5753"],
  },
  noctiluca: {
    // ink (ground), lumen (text, label stock), glow (the one accent), dusk (muted), glass (plaques), ember (errors only)
    palette: ["#07060B", "#F3F0EA", "#C9B8FF", "#8E889B", "#16131F", "#FFA38F"],
    paletteExempt: [
      "src/app/(noctiluca)/noctiluca/light/phenomena.ts", // each room's light is content colour, like a photograph of the sky
      "src/app/(noctiluca)/noctiluca/rooms/rooms.test.ts", // asserts the phenomena stops' format
    ],
  },
  iridia: {
    // obsidian (ground), prism (paper/text), hyperion (laser cyan 480nm), chroma (magenta 650nm), starlight (amber 589nm), glass (HUD), specular (steel), flare (thermal/error)
    palette: ["#0A0B10", "#F5F3EF", "#00F0FF", "#FF3366", "#FFE600", "#141724", "#8D93A8", "#FF4D00"],
    paletteExempt: [
      "src/app/(iridia)/iridia/spectrum/presets.ts", // spectral wavelength stops are optical content
    ],
  },
  bathys: {
    // trench obsidian (ground), bathypelagic navy (slabs), hull titanium (paper), siphonophore cyan (primary accent), acoustic amber (secondary alert), pressure glass (tint), hydrographic slate (rules), subsea mist (muted)
    palette: ["#03070D", "#0A1526", "#EDF5FA", "#00E5FF", "#FF9E1B", "#122338", "#546E8A", "#8DA8C2"],
    mediaExempt: true,
  },
  aubade: {
    // nuit (ink/ground), linen (paper/text), claret (the one action colour, dusk), dawn (dawn field, highlights on nuit), sapin (forest, dining car), lac (lake, lagoon)
    palette: ["#161233", "#F3ECDF", "#8E1F3A", "#F2B37A", "#1F4A3F", "#3E6FA8"],
  },
  satsuma: {
    // paper (page), ink (text), aubergine (primary action), satsuma (the one accent), apricot (badge and tint), leaf (rare green)
    palette: ["#FFF6EA", "#1F1520", "#3A1D4A", "#FF7A2F", "#FFD9B0", "#2F5D3A"],
  },
  kinetic: {
    // paper (#FAF7F2), ink (#1B1522), satsuma accent (#FF6B2B), apricot (#FFE6D2), mint (#00D4B2), carbon (#2A1E30), slate (#8E8294)
    palette: ["#FAF7F2", "#1B1522", "#FF6B2B", "#FFE6D2", "#00D4B2", "#2A1E30", "#8E8294"],
    paletteExempt: [
      "src/app/(kinetic)/kinetic/journey/engine/", // 3D scenery/materials shaders are content like 3D food
    ],
  },
  "volume-zero": {
    palette: ["#171B20", "#F1EEE5", "#2B9BAA"],
  },
  openhouse: {
    // paper, ink, cotton, desk, board, terracotta signal, rules, muted type and success state
    palette: [
      "#F7F2E9",
      "#EEE6D9",
      "#E6DACB",
      "#171414",
      "#1D1917",
      "#2A2521",
      "#6B6359",
      "#D7CDBF",
      "#C7B9A8",
      "#D86B4A",
      "#A9472E",
      "#FFF9F0",
      "#EDE5DA",
      "#344A3E",
      "#3E7658",
    ],
  },
  handoff: {
    palette: ["#F7F6F1", "#EEEDE7", "#171817", "#202320", "#F35B2A", "#9BC9D8", "#9CB99C", "#D9D7CF", "#6C6D67", "#FFFFFF"],
  },
  truecut: {
    // asphalt, chalk, signal lime, galvanized steel, oxide teal, rare rust
    palette: ["#172026", "#F5F0E5", "#E8F146", "#B4C3C1", "#4B6A72", "#C96B45"],
  },
  nomi: {
    palette: ["#FAF7EF", "#E9F8EF", "#D4F0E0", "#0C1C16", "#007948", "#A9E8C6", "#EEE4B4", "#B1DDE6", "#DAC1DE", "#FFFDF1"],
  },
  "alpine-reel": {
    palette: ["#040B16", "#08162A", "#6EA8D2", "#FFFFFF"],
  },
  rill: {
    palette: ["#14231E", "#F0E9DB", "#B85C43", "#5B8174", "#87956C", "#C9B79E"],
  },
  hiyas: {
    palette: ["#05070A", "#0B2A4A", "#FFFFFF"],
  },
  tally: {
    // buttercream paper, pistachio mint, apricot blush, periwinkle lilac, plum charcoal ink
    palette: ["#FAF4E8", "#C8E6D0", "#F7C8B6", "#CFD6F6", "#231F2B"],
  },
  aftercart: {
    // ink, paper, lilac, mint, peach, butter, sky
    palette: ["#4C4668", "#FFF7F3", "#DCCFF4", "#BFE7D3", "#FFCCB8", "#F5E8A7", "#BFD8F0"],
  },
  fixture: {
    // ink (text, dark slabs), paper (page), white (store canvas, cards), crimson (the one accent),
    // graphite (muted text), hairline (rules, grid), till green (OPEN sign and orders only)
    palette: ["#121316", "#F3F2EE", "#FFFFFF", "#CF1F35", "#5E6168", "#D9D7D0", "#1E7A4C"],
  },
  chinagraph: {
    // film black (ground, text on flash), flash white (text, the shop and the sheet paper), chinagraph yellow (grease-pencil marks only)
    palette: ["#0C0C0B", "#F4F3EF", "#F3C318"],
  },
  valence: {
    // plum ink, cloud porcelain, lavender mist, pistachio mint, peach sorbet, periwinkle iris, muted mauve, coral rose
    palette: ["#1E1B2E", "#FBF9F5", "#E8E0F8", "#D9F2E6", "#FCE2D5", "#5B46E8", "#645D7A", "#D9385A"],
  },
  serein: {
    palette: ["#24343A", "#F6F0E5", "#A8D6CC", "#C7BCE6"],
  },
  nulo: {
    // paper, ink, lilac focus field, peach action marker, mint signal
    palette: ["#F5F8F4", "#14232B", "#B8B3FF", "#FFB49D", "#9ADBD1"],
  },
  assemblage: {
    // paper (ground), ink (type and dark slabs), sand (stock), vermilion (action), teal (image field), ochre (signal), plum (rare ink)
    palette: ["#F6F0E8", "#1E1D1B", "#E2D8C9", "#D95F3F", "#1D6C63", "#E7C65A", "#8F4E70"],
  },
  datum: {
    // paper (alabaster lab), ceramic (cards/HUD), ink (graphite text/dark slab), slate (muted copy),
    // rule (drafting hairlines), emerald (AA light-mode action/focus), phosphor (signal on dark slab), amber (budget alert)
    palette: ["#F3F4F0", "#FFFFFF", "#111418", "#4A525C", "#D3D7CF", "#007A4D", "#10D98E", "#B35000"],
    mediaExempt: true,
  },
  "midcourt": {
    palette: ["#0B1220", "#131E33", "#F2F4F7", "#FFFFFF", "#4E5D75", "#F07A1F", "#157A4F", "#C92A2A"],
  },
};

// Gallery registration is the authoritative source for dates/download availability.
export const TEMPLATES = Object.fromEntries(RAW_TEMPLATES.map((template) => [template.slug, {
  ...PALETTES[template.slug], createdAt: template.createdAt, hasDownload: Boolean(template.hasDownload),
}])) as Record<TemplateSlug, TemplateConfig>;

export type SourceFile = { path: string; source: string };
