/**
 * The page without its long camera move: pictures and a plain list instead. Used for reduced motion,
 * without JavaScript and where WebGL is missing, so it is written once and included in all three places.
 */
export const STILL = `
.kv-track{height:auto}
.kv-stage{position:relative}
.kv-stage canvas,.kv-stage .kv-layer:not([data-layer=title]),.kv-tug{display:none!important}
.kv-stage .kv-layer[data-layer=title]{opacity:1!important;visibility:visible!important;transform:none!important}
.kv-poster{opacity:1!important;visibility:visible!important}
.kv-title span{animation:none!important}
.kv-stills{display:block}
.kv-spot{display:none}
.kv-anchor{top:auto;bottom:0}
`;
/** Without JavaScript nothing can be filtered or turned, so both sides are printed. */
export const SILENT = `.kv-stills .kv-needs,.kv-stills .kv-turn,.kv-stills .kv-count{display:none!important}.kv-stills [data-side]{display:block!important}.kv-cards li{display:flex!important}`;
