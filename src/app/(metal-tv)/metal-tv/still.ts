/**
 * The page without its pinned scene: two still screens. Used for reduced motion, without
 * JavaScript and where WebGL is missing, so it's written once and included in all three places.
 */
export const STILL = `
.mt-track{height:auto}
.mt-stage{position:relative;height:auto;overflow:clip}
.mt-poster{display:block;position:relative;height:100svh;visibility:visible}
.mt-headline{animation:none}
.mt-headline span{animation:none;transform:none;opacity:1}
.mt-canvas,.mt-answer,.mt-press,.mt-rewind,.mt-strip,.mt-hole{display:none}
.mt-line{position:static;opacity:1;transform:none;padding:clamp(4rem,12svh,8rem) 1rem 2.5rem}
.mt-app{position:relative;visibility:visible;transform:none!important;width:min(88vw,1200px)!important;margin:0 auto clamp(4rem,12svh,8rem)}
.mt-stage{display:flex;flex-direction:column}
.mt-line{order:1}.mt-app{order:2}
`;

/** Without JavaScript the tabs can't switch, so all four screens stand below each other. */
export const UNFOLDED = `
.mt-tabs{display:none}
.mt-screens{gap:3rem}
.mt-screen{grid-area:auto;visibility:visible}
.mt-screen picture{clip-path:none!important}
.mt-screen img{transform:none}
.mt-screen p{opacity:1;transform:none}
`;
