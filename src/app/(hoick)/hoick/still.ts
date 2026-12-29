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

/**
 * High-specificity fallback injected when runtime WebGL initialization fails (`data-mode="still"`).
 * Beats scoped host selectors such as `.ol-hoick .hk-stills { display: none }` on Shopify storefronts.
 */
export const STILL_RUNTIME = `
:is(.hk-body,.ol-hoick) .hk-track[data-mode="still"]{height:auto}
:is(.hk-body,.ol-hoick) .hk-track[data-mode="still"] .hk-stage{position:relative}
:is(.hk-body,.ol-hoick) .hk-track[data-mode="still"] .hk-stage :is(.hk-line,.hk-ledger,.hk-room,.hk-actions,.hk-title--end,.hk-labels,.hk-play){display:none}
:is(.hk-body,.ol-hoick) .hk-track[data-mode="still"] .hk-stage .hk-title:not(.hk-title--end){opacity:1!important;visibility:visible!important}
:is(.hk-body,.ol-hoick) .hk-track[data-mode="still"] .hk-stage .hk-intro:not(.hk-actions){display:flex!important;opacity:1!important;visibility:visible!important;bottom:calc(clamp(1.25rem,4svh,2.5rem) + var(--bar,0rem))!important}
:is(.hk-body,.ol-hoick) .hk-track[data-mode="still"] .hk-still-intro{display:none!important}
:is(.hk-body,.ol-hoick) .hk-track[data-mode="still"] :is(.hk-pull,.hk-dock){display:none!important}
:is(.hk-body,.ol-hoick) .hk-track[data-mode="still"] .hk-poster{visibility:visible!important;opacity:1!important}
:is(.hk-body,.ol-hoick) .hk-track[data-mode="still"] .hk-stills{display:block}
:is(.hk-body,.ol-hoick) .hk-track[data-mode="still"] .hk-anchor{top:auto;bottom:60svh}
`;
