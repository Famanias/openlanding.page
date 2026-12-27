/**
 * The page without its long camera move: the house in front, and the story as pictures below. Used for
 * reduced motion, without JavaScript and where WebGL is missing, so it is written once and included in
 * all three places.
 */
export const STILL = `
.hk-track{height:auto}
.hk-stage{position:relative}
.hk-stage .hk-line,.hk-stage .hk-ledger,.hk-stage .hk-room,.hk-stage .hk-actions,.hk-stage .hk-title--end,.hk-stage .hk-labels{display:none}
.hk-stage .hk-title:not(.hk-title--end),.hk-stage .hk-intro:not(.hk-actions){opacity:1!important;visibility:visible!important}
.hk-stage .hk-play{display:none}
.hk-stage .hk-intro:not(.hk-actions){bottom:calc(7.5rem + var(--bar,0rem))}
.hk-stage .hk-dock{opacity:1!important;visibility:visible!important;transform:none!important}
@media (max-width:1060px){.hk-stage .hk-intro:not(.hk-actions){display:none}.hk-still-intro{display:block}}
.hk-stills{display:block}
.hk-anchor{top:auto;bottom:60svh}
`;
/** Without JavaScript nothing can be pulled or chosen. */
export const SILENT = `.hk-stage .hk-intro:not(.hk-actions){display:flex!important;bottom:calc(clamp(1.25rem,4svh,2.5rem) + var(--bar,0rem))!important}.hk-still-intro{display:none!important}.hk-pull,.hk-dock{display:none!important}.hk-poster{visibility:visible!important;opacity:1!important}`;
