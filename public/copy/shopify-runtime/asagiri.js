import*as vr from"./ol-vendor-react-19.js";import{createRoot as Mr}from"./ol-vendor-react-19.js";import{useCallback as Ya,useEffect as Lr,useRef as gr,useState as De,useSyncExternalStore as _a}from"./ol-vendor-react-19.js";import{useCallback as Yo,useEffect as _o,useRef as Na,useState as vt,useSyncExternalStore as Zo}from"./ol-vendor-react-19.js";import{Canvas as Ko}from"./ol-vendor-r3f-9.js";import*as wa from"./ol-vendor-three-186.js";function ne(e){let a=e>>>0;return()=>{a=a+1831565813>>>0;let t=Math.imul(a^a>>>15,1|a);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ut(e){return/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(e)}function ja(){if(typeof document>"u")return!1;try{let e=document.createElement("canvas"),a=e.getContext("webgl2")||e.getContext("webgl");if(!a)return!0;let t=a.getExtension("WEBGL_debug_renderer_info"),r=t?t.UNMASKED_RENDERER_WEBGL:a.RENDERER,o=String(a.getParameter(r)??"");return a.getExtension("WEBGL_lose_context")?.loseContext(),Ut(o)}catch{return!1}}import{useEffect as Ee,useMemo as Rt,useRef as le}from"./ol-vendor-react-19.js";import{useFrame as Go,useThree as Uo}from"./ol-vendor-r3f-9.js";import{Environment as Wo,Lightformer as Wa,PerspectiveCamera as Vo,Sparkles as No}from"./ol-vendor-r3f-9.js";import*as Va from"./ol-vendor-three-186.js";function We(e,a){let t=e*2-1,r=a.baseY;for(let u of a.peaks){let n=(t-u.center)/Math.max(u.spread,.01),d=Math.exp(-.5*n*n);if(u.craterFlatness&&u.craterFlatness>0){let p=Math.pow(d,.72),i=Math.min(p,1-u.craterFlatness*.14),l=Math.exp(-Math.pow(n*5.2,2))*u.craterFlatness*.032;r+=u.height*Math.max(0,i-l)}else r+=u.height*d}let o=Math.sin(t*Math.PI*a.undulationFreq+a.phase)*a.undulationAmp,s=Math.sin(t*Math.PI*a.undulationFreq*2.13+a.phase*1.7)*a.undulationAmp*.35;if(r+=o+s,a.leftCalmDip&&a.leftCalmDip>0){let u=Math.exp(-Math.pow((t+.42)/.52,2));r-=a.leftCalmDip*u}return Math.max(a.bottomY+.15,r)}function $a(e){let a=Math.max(2,Math.floor(e.segments)),t=[];for(let r=0;r<=a;r++){let o=r/a,s=(o-.5)*e.width,u=We(o,e);t.push({x:s,y:u,u:o})}return t}var ve={x:0,y:.35,z:10.4},Le={x:0,y:.15,z:-6};function Qa(e){let a=Math.max(-1,Math.min(1,e.pointerX)),t=Math.max(-1,Math.min(1,e.pointerY)),r=e.enableParallax?a*.72:0,o=e.enableParallax?t*.34:0,s=e.enableMotion?Math.sin(e.elapsedTime*.16)*.18:0,u=e.enableMotion?Math.cos(e.elapsedTime*.12)*.08:0,n=e.enableMotion?Math.sin(e.elapsedTime*.11)*.14:0;return{x:ve.x+r+s,y:ve.y+o+u,z:ve.z+n,lookAtX:Le.x+r*.25+s*.3,lookAtY:Le.y+o*.18+u*.2,lookAtZ:Le.z}}function oe(e,a,t,r){let o=Math.max(0,Math.min(r,.1));return e+(a-e)*(1-Math.exp(-t*o))}function He(e,a,t,r){if(!r)return{x:0,y:0};let o=Math.max(-1,Math.min(1,e)),s=Math.max(-1,Math.min(1,a));return{x:-o*t*.42,y:-s*t*.16}}var Wt=[{phase:0,ambientColor:"#9BB0C6",ambientIntensity:.34,hemiSkyColor:"#9CB0C4",hemiGroundColor:"#233040",hemiIntensity:.92,keyLightColor:"#F9DAC0",keyLightIntensity:1.75,fillLightColor:"#9BB4CE",fillLightIntensity:.48,fogColor:"#BFC6CE",skyZenith:"#1E2B3C",skyMid:"#3B5067",skyMistBand:"#8E9DAD",skyHorizon:"#E8DDD0",skyWarmGlow:"#F6D7BC",skyWarmStrength:.46,celestialCore:"#FFF8EA",celestialHalo:"#F5D6BA",celestialY:4.45,starOpacity:0,mountainTint:"#FFFFFF",mountainLightScale:1,waterNear:"#213041",waterFar:"#7F8E9D",waterReflect:"#F5DFC6",mistTint:"#EFE3D7",mistOpacityScale:1,blossomEmissive:"#E9C8D0",blossomEmissiveIntensity:.42,lanternEmissiveIntensity:1.45,lanternPointIntensity:1.25,lanternHaloOpacity:.62},{phase:.25,ambientColor:"#C8D9E8",ambientIntensity:.54,hemiSkyColor:"#C2D5E6",hemiGroundColor:"#3E4F61",hemiIntensity:1.22,keyLightColor:"#FFF0DA",keyLightIntensity:2.1,fillLightColor:"#B6CCE0",fillLightIntensity:.62,fogColor:"#CDD5DC",skyZenith:"#355473",skyMid:"#5E7F9E",skyMistBand:"#A8B8C6",skyHorizon:"#ECE6DC",skyWarmGlow:"#FFF1DC",skyWarmStrength:.38,celestialCore:"#FFFDF7",celestialHalo:"#F7E7CE",celestialY:5.35,starOpacity:0,mountainTint:"#F2F7FB",mountainLightScale:1.12,waterNear:"#2C4359",waterFar:"#93A6B6",waterReflect:"#FFF2DC",mistTint:"#F4EFE8",mistOpacityScale:.88,blossomEmissive:"#F2D7DE",blossomEmissiveIntensity:.5,lanternEmissiveIntensity:.55,lanternPointIntensity:.35,lanternHaloOpacity:.2},{phase:.5,ambientColor:"#8B7484",ambientIntensity:.28,hemiSkyColor:"#82738F",hemiGroundColor:"#221E2C",hemiIntensity:.76,keyLightColor:"#F0A47F",keyLightIntensity:1.38,fillLightColor:"#7A7999",fillLightIntensity:.38,fogColor:"#9E8589",skyZenith:"#181E34",skyMid:"#3C3957",skyMistBand:"#8F6C74",skyHorizon:"#DC9F82",skyWarmGlow:"#EC9D78",skyWarmStrength:.56,celestialCore:"#FFE6CE",celestialHalo:"#E99B79",celestialY:3.7,starOpacity:.22,mountainTint:"#D8C2C8",mountainLightScale:.8,waterNear:"#1C2236",waterFar:"#796570",waterReflect:"#F0AC8B",mistTint:"#DFBFB3",mistOpacityScale:.94,blossomEmissive:"#DDAAB8",blossomEmissiveIntensity:.32,lanternEmissiveIntensity:1.95,lanternPointIntensity:1.85,lanternHaloOpacity:.78},{phase:.75,ambientColor:"#3E5470",ambientIntensity:.18,hemiSkyColor:"#4D6788",hemiGroundColor:"#0E1522",hemiIntensity:.44,keyLightColor:"#B8D0EC",keyLightIntensity:.88,fillLightColor:"#4F6C8F",fillLightIntensity:.26,fogColor:"#384C64",skyZenith:"#0A111F",skyMid:"#152236",skyMistBand:"#2A3E57",skyHorizon:"#435974",skyWarmGlow:"#8DA9C8",skyWarmStrength:.28,celestialCore:"#EFF5FC",celestialHalo:"#9AB6D4",celestialY:4.95,starOpacity:.9,mountainTint:"#7C93B0",mountainLightScale:.46,waterNear:"#0E1725",waterFar:"#324760",waterReflect:"#C5DBF2",mistTint:"#8FA5BC",mistOpacityScale:.72,blossomEmissive:"#8E9BB4",blossomEmissiveIntensity:.22,lanternEmissiveIntensity:2.55,lanternPointIntensity:2.6,lanternHaloOpacity:.96}];function Z(e){let a=e.replace("#",""),t=parseInt(a,16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}var va=Wt.map(e=>({...e,ambientColorRgb:Z(e.ambientColor),hemiSkyColorRgb:Z(e.hemiSkyColor),hemiGroundColorRgb:Z(e.hemiGroundColor),keyLightColorRgb:Z(e.keyLightColor),fillLightColorRgb:Z(e.fillLightColor),fogColorRgb:Z(e.fogColor),skyZenithRgb:Z(e.skyZenith),skyMidRgb:Z(e.skyMid),skyMistBandRgb:Z(e.skyMistBand),skyHorizonRgb:Z(e.skyHorizon),skyWarmGlowRgb:Z(e.skyWarmGlow),celestialCoreRgb:Z(e.celestialCore),celestialHaloRgb:Z(e.celestialHalo),mountainTintRgb:Z(e.mountainTint),waterNearRgb:Z(e.waterNear),waterFarRgb:Z(e.waterFar),waterReflectRgb:Z(e.waterReflect),mistTintRgb:Z(e.mistTint),blossomEmissiveRgb:Z(e.blossomEmissive)}));function ie(e,a,t){return e+(a-e)*t}function K(e,a,t){return{r:e.r+(a.r-e.r)*t,g:e.g+(a.g-e.g)*t,b:e.b+(a.b-e.b)*t}}function Vt(e){let a=Math.max(0,Math.min(1,e));return .5-.5*Math.cos(a*Math.PI)}function et(e,a=30,t=0){let r=Math.max(1,a),o=(e/r+t)%1;return o<0?o+1:o}function Nt(e){let a=(e%1+1)%1;return a<.14||a>=.88?"Dawn":a<.39?"Day":a<.63?"Dusk":"Night"}function fa(e){let a=(e%1+1)%1,t=va.length,r=a*t,o=Math.floor(r)%t,s=(o+1)%t,u=Vt(r-Math.floor(r)),n=va[o],d=va[s];return{phase:a,label:Nt(a),ambientColor:K(n.ambientColorRgb,d.ambientColorRgb,u),ambientIntensity:ie(n.ambientIntensity,d.ambientIntensity,u),hemiSkyColor:K(n.hemiSkyColorRgb,d.hemiSkyColorRgb,u),hemiGroundColor:K(n.hemiGroundColorRgb,d.hemiGroundColorRgb,u),hemiIntensity:ie(n.hemiIntensity,d.hemiIntensity,u),keyLightColor:K(n.keyLightColorRgb,d.keyLightColorRgb,u),keyLightIntensity:ie(n.keyLightIntensity,d.keyLightIntensity,u),fillLightColor:K(n.fillLightColorRgb,d.fillLightColorRgb,u),fillLightIntensity:ie(n.fillLightIntensity,d.fillLightIntensity,u),fogColor:K(n.fogColorRgb,d.fogColorRgb,u),skyZenith:K(n.skyZenithRgb,d.skyZenithRgb,u),skyMid:K(n.skyMidRgb,d.skyMidRgb,u),skyMistBand:K(n.skyMistBandRgb,d.skyMistBandRgb,u),skyHorizon:K(n.skyHorizonRgb,d.skyHorizonRgb,u),skyWarmGlow:K(n.skyWarmGlowRgb,d.skyWarmGlowRgb,u),skyWarmStrength:ie(n.skyWarmStrength,d.skyWarmStrength,u),celestialCore:K(n.celestialCoreRgb,d.celestialCoreRgb,u),celestialHalo:K(n.celestialHaloRgb,d.celestialHaloRgb,u),celestialY:ie(n.celestialY,d.celestialY,u),starOpacity:ie(n.starOpacity,d.starOpacity,u),mountainTint:K(n.mountainTintRgb,d.mountainTintRgb,u),mountainLightScale:ie(n.mountainLightScale,d.mountainLightScale,u),waterNear:K(n.waterNearRgb,d.waterNearRgb,u),waterFar:K(n.waterFarRgb,d.waterFarRgb,u),waterReflect:K(n.waterReflectRgb,d.waterReflectRgb,u),mistTint:K(n.mistTintRgb,d.mistTintRgb,u),mistOpacityScale:ie(n.mistOpacityScale,d.mistOpacityScale,u),blossomEmissive:K(n.blossomEmissiveRgb,d.blossomEmissiveRgb,u),blossomEmissiveIntensity:ie(n.blossomEmissiveIntensity,d.blossomEmissiveIntensity,u),lanternEmissiveIntensity:ie(n.lanternEmissiveIntensity,d.lanternEmissiveIntensity,u),lanternPointIntensity:ie(n.lanternPointIntensity,d.lanternPointIntensity,u),lanternHaloOpacity:ie(n.lanternHaloOpacity,d.lanternHaloOpacity,u)}}import*as pe from"./ol-vendor-three-186.js";function ca(e,a,t,r,o=4){let s=new pe.CanvasTexture(e);return s.wrapS=pe.RepeatWrapping,s.wrapT=pe.RepeatWrapping,s.repeat.set(a,t),s.colorSpace=r?pe.SRGBColorSpace:pe.NoColorSpace,s.anisotropy=o,s.needsUpdate=!0,s}function Xt(e){if(typeof document>"u")return null;let a=256,t=document.createElement("canvas");t.width=a,t.height=a;let r=t.getContext("2d");if(!r)return null;let o=ne(44109);r.fillStyle="#808080",r.fillRect(0,0,a,a);for(let s=0;s<180;s++){let u=o()*a,n=o()*a,d=6+o()*22,p=Math.floor(96+o()*64),i=r.createRadialGradient(u,n,0,u,n,d);i.addColorStop(0,`rgba(${p},${p},${p},0.35)`),i.addColorStop(1,`rgba(${p},${p},${p},0)`),r.fillStyle=i,r.beginPath(),r.arc(u,n,d,0,Math.PI*2),r.fill()}for(let s=0;s<2400;s++){let u=Math.floor(o()*a),n=Math.floor(o()*a),d=o()>.5?Math.floor(155+o()*75):Math.floor(45+o()*65);r.fillStyle=`rgba(${d},${d},${d},0.48)`,r.fillRect(u,n,1+Math.floor(o()*2),1+Math.floor(o()*2))}return ca(t,3,3,!1,e)}function Yt(e){if(typeof document>"u")return{map:null,bump:null};let a=256,t=document.createElement("canvas");t.width=a,t.height=a;let r=t.getContext("2d"),o=document.createElement("canvas");o.width=a,o.height=a;let s=o.getContext("2d");if(!r||!s)return{map:null,bump:null};let u=ne(82311);r.fillStyle="#9C3E35",r.fillRect(0,0,a,a),s.fillStyle="#808080",s.fillRect(0,0,a,a);for(let n=0;n<220;n++){let d=u()*a,p=1+u()*3.5,i=u()>.45;r.fillStyle=i?`rgba(112, 39, 34, ${.08+u()*.14})`:`rgba(182, 86, 72, ${.06+u()*.11})`,r.fillRect(d,0,p,a);let l=i?102:148;s.fillStyle=`rgba(${l},${l},${l},0.28)`,s.fillRect(d,0,p,a)}for(let n=0;n<65;n++){let d=u()*a,p=u()*a,i=8+u()*24,l=r.createRadialGradient(d,p,0,d,p,i);l.addColorStop(0,`rgba(68, 34, 34, ${.06+u()*.08})`),l.addColorStop(1,"rgba(68, 34, 34, 0)"),r.fillStyle=l,r.beginPath(),r.arc(d,p,i,0,Math.PI*2),r.fill()}return{map:ca(t,1,2,!0,e),bump:ca(o,1,2,!1,e)}}function _t(e){if(typeof document>"u")return null;let a=256,t=document.createElement("canvas");t.width=a,t.height=a;let r=t.getContext("2d");if(!r)return null;let o=ne(19551);r.fillStyle="#7E7E7E",r.fillRect(0,0,a,a);for(let s=0;s<90;s++){let u=o()*a;r.fillStyle=`rgba(60,60,60,${.12+o()*.18})`,r.fillRect(u,0,1+o()*2,a)}for(let s=0;s<240;s++){let u=o()*a,n=o()*a,d=10+o()*34,p=1.5+o()*2.5,i=o()>.35;r.fillStyle=i?`rgba(176,176,176,${.25+o()*.25})`:`rgba(52,52,52,${.22+o()*.25})`,r.fillRect(u,n,d,p)}return ca(t,2,4,!1,e)}function Zt(){if(typeof document>"u")return null;let e=128,a=document.createElement("canvas");a.width=e,a.height=e;let t=a.getContext("2d");if(!t)return null;let r=t.createRadialGradient(e/2,e/2,4,e/2,e/2,e/2);r.addColorStop(0,"rgba(10, 16, 24, 0.72)"),r.addColorStop(.48,"rgba(10, 16, 24, 0.34)"),r.addColorStop(.8,"rgba(10, 16, 24, 0.08)"),r.addColorStop(1,"rgba(10, 16, 24, 0.0)"),t.fillStyle=r,t.fillRect(0,0,e,e);let o=new pe.CanvasTexture(a);return o.colorSpace=pe.SRGBColorSpace,o.needsUpdate=!0,o}function at(e=4){let a=Math.max(1,Math.min(8,e)),t=Xt(a),{map:r,bump:o}=Yt(a),s=_t(a),u=Zt();return{graniteBump:t,vermilionWoodMap:r,vermilionBump:o,barkBump:s,contactShadowMap:u,dispose:()=>{t?.dispose(),r?.dispose(),o?.dispose(),s?.dispose(),u?.dispose()}}}var q={x:2.52,z:-5.18,platformTopY:-1.8000000000000003,platformHalfWidth:1.46,platformHalfDepth:.72,rotationY:-.15},j={x:4.58,z:-2.42,padRadius:.56},we={x:7.45,z:-1.62},Me={x:5.75,z:-8.78};function fe(e,a,t){let r=Math.max(0,Math.min(1,(t-e)/(a-e)));return r*r*(3-2*r)}function Ve(e){let a=4.65-fe(-11.5,-1.5,e)*1.45+fe(-.5,4.5,e)*.55,t=-1.78*Math.exp(-Math.pow((e+5.18)/1.45,2)),r=-.88*Math.exp(-Math.pow((e+2.38)/1.35,2)),o=Math.sin(e*.78+.4)*.24+Math.sin(e*1.65-.9)*.11;return a+t+r+o}function $(e,a){let t=Ve(a),r=e-t,o=-1.12,s=fe(-4.8,-.65,r)*.92,u=fe(-.85,1.35,r)*.62,n=fe(.9,5.8,r)*.68,d=(Math.sin(e*.62+a*.48)*.085+Math.cos(e*1.15-a*.92)*.042+Math.sin(e*2.1+a*1.75)*.018)*fe(-2.4,.8,r),p=fe(-12.5,-21,e)*fe(-3,-11,a)*.55,i=o+s+u+n+d+p,l=(e-q.x)/2.25,c=(a-q.z)/1.45,S=Math.exp(-(l*l+c*c));i=Math.max(i,-1.15+S*1.38);let I=Math.max(0,Math.min(1,(e-2.55)/2.85)),h=-5.18+I*1.55+Math.sin(I*Math.PI)*.35,v=Math.abs(a-h),T=fe(2.05,2.65,e)*(1-fe(5.1,6,e))*Math.exp(-Math.pow(v/.88,2));i=Math.max(i,-1.15+T*1.36);let g=(e-j.x)/1.55,f=(a-j.z)/1.25,x=Math.exp(-(g*g+f*f));i=Math.max(i,-1.15+x*1.57);let C=(e-we.x)/2.4,L=(a-we.z)/2.2,b=Math.exp(-(C*C+L*L));i=Math.max(i,-1.15+b*1.88);let w=fe(2.15,1.48,Math.abs(e-q.x)),R=fe(1.25,.72,Math.abs(a-q.z)),M=w*R;M>.001&&(i=i*(1-M)+Math.min(i,.21)*M);let P=fe(-9.2,-13.5,a);return i=i*(1-P)+-.85*P,-2.18+i}function Ne(e,a){return-2.18-$(e,a)}function Ma(){let e=[];for(let t=0;t<9;t++){let r=t/8,o=3.68+r*2.45,s=-4.98+r*1.48+Math.sin(r*Math.PI)*.28,u=$(o,s),n=-2.18+.21+(1-r)*.09,d=.14,i=Math.max(u+.045,n)-d*.5,l=3.68+Math.min(1,r+.05)*2.45,c=-4.98+Math.min(1,r+.05)*1.48+Math.sin(Math.min(1,r+.05)*Math.PI)*.28,S=-Math.atan2(c-s,l-o);e.push({x:o,y:i,z:s,rotY:S+(t%2===0?1:-1)*.05,width:.42+t%3*.04,depth:.62+(t+1)%2*.06,thickness:d})}return e}function Xe(e,a,t=.3){let r=e-q.x,o=a-q.z;if(Math.abs(r)<q.platformHalfWidth+t+.28&&Math.abs(o)<q.platformHalfDepth+t+.28)return!1;let s=Ma();for(let d of s)if(Math.hypot(e-d.x,a-d.z)<t+.52)return!1;return!(Math.hypot(e-j.x,a-j.z)<j.padRadius+t+.24||Math.hypot(e-we.x,a-we.z)<.65+t)}var tt=`
  float terrainSmoothstep(float e0, float e1, float v) {
    float t = clamp((v - e0) / (e1 - e0), 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
  }

  float evaluateShorelineX(float z) {
    float baseLine =
      4.65 -
      terrainSmoothstep(-11.5, -1.5, z) * 1.45 +
      terrainSmoothstep(-0.5, 4.5, z) * 0.55;
    float toriiHeadlandPull = -1.78 * exp(-pow((z + 5.18) / 1.45, 2.0));
    float lanternPointPull = -0.88 * exp(-pow((z + 2.38) / 1.35, 2.0));
    float subtleWobble = sin(z * 0.78 + 0.4) * 0.24 + sin(z * 1.65 - 0.9) * 0.11;
    return baseLine + toriiHeadlandPull + lanternPointPull + subtleWobble;
  }

  float sampleWaterDepth(vec2 xz) {
    float x = xz.x;
    float z = xz.y;
    float shoreX = evaluateShorelineX(z);
    float signedDist = x - shoreX;

    float deepBasin = -1.12;
    float shallowShelf = terrainSmoothstep(-4.8, -0.65, signedDist) * 0.92;
    float bankSlope = terrainSmoothstep(-0.85, 1.35, signedDist) * 0.62;
    float uplandRise = terrainSmoothstep(0.9, 5.8, signedDist) * 0.68;

    float microUndulation =
      (sin(x * 0.62 + z * 0.48) * 0.085 +
       cos(x * 1.15 - z * 0.92) * 0.042 +
       sin(x * 2.1 + z * 1.75) * 0.018) *
      terrainSmoothstep(-2.4, 0.8, signedDist);

    float farLeftShelf =
      terrainSmoothstep(-12.5, -21.0, x) * terrainSmoothstep(-3.0, -11.0, z) * 0.55;

    float heightAboveWater =
      deepBasin + shallowShelf + bankSlope + uplandRise + microUndulation + farLeftShelf;

    float dxTorii = (x - 2.52) / 2.25;
    float dzTorii = (z + 5.18) / 1.45;
    float toriiMound = exp(-(dxTorii * dxTorii + dzTorii * dzTorii));
    heightAboveWater = max(heightAboveWater, -1.15 + toriiMound * 1.38);

    float pathT = clamp((x - 2.55) / 2.85, 0.0, 1.0);
    float pathCenterZ = -5.18 + pathT * 1.55 + sin(pathT * 3.14159265) * 0.35;
    float distToPath = abs(z - pathCenterZ);
    float pathMask =
      terrainSmoothstep(2.05, 2.65, x) *
      (1.0 - terrainSmoothstep(5.1, 6.0, x)) *
      exp(-pow(distToPath / 0.88, 2.0));
    heightAboveWater = max(heightAboveWater, -1.15 + pathMask * 1.36);

    float dxLantern = (x - 4.58) / 1.55;
    float dzLantern = (z + 2.42) / 1.25;
    float lanternBench = exp(-(dxLantern * dxLantern + dzLantern * dzLantern));
    heightAboveWater = max(heightAboveWater, -1.15 + lanternBench * 1.57);

    float dxSakura = (x - 7.45) / 2.4;
    float dzSakura = (z + 1.62) / 2.2;
    float sakuraMound = exp(-(dxSakura * dxSakura + dzSakura * dzSakura));
    heightAboveWater = max(heightAboveWater, -1.15 + sakuraMound * 1.88);

    float toriiFootX = terrainSmoothstep(2.15, 1.48, abs(x - 2.52));
    float toriiFootZ = terrainSmoothstep(1.25, 0.72, abs(z + 5.18));
    float toriiGradeMask = toriiFootX * toriiFootZ;
    heightAboveWater = mix(heightAboveWater, min(heightAboveWater, 0.21), toriiGradeMask);

    float backBayFade = terrainSmoothstep(-9.2, -13.5, z);
    heightAboveWater = mix(heightAboveWater, -0.85, backBayFade);

    // Positive = water depth below WATER_LEVEL; negative = dry terrain height above water
    return -heightAboveWater;
  }
`;var Re=8,Kt=2,Jt=2.9,jt=1.65,ma={minX:-4.2,maxX:3.3,minZ:-7.8,maxZ:2.8};function ot(){return{slots:Array.from({length:Re},()=>({x:0,z:0,age:99,maxAge:4.1,strength:0})),lastTriggerTime:-10,writeCursor:0}}function rt(e){let a=[{x:.42,z:-2.45,age:1.05,maxAge:4.2,strength:.64}],t=0;for(let r of a)if(Ne(r.x,r.z)>.16&&t<Re){let o=e.slots[t];o.x=r.x,o.z=r.z,o.age=r.age,o.maxAge=r.maxAge,o.strength=r.strength,t++}e.writeCursor=t%Re,e.lastTriggerTime=-.8}function $t(e){let a=0;for(let t=0;t<e.slots.length;t++){let r=e.slots[t];r.strength>.001&&r.age<r.maxAge&&a++}return a}function lt(e,a){let t=Math.max(0,Math.min(a,.1));if(t!==0)for(let r=0;r<e.slots.length;r++){let o=e.slots[r];o.age<o.maxAge&&(o.age+=t,o.age>=o.maxAge&&(o.strength=0))}}function st(e,a,t,r,o=.68){if(r-e.lastTriggerTime<Jt||a<ma.minX||a>ma.maxX||t<ma.minZ||t>ma.maxZ||Ne(a,t)<.14||$t(e)>=Kt)return!1;for(let d=0;d<e.slots.length;d++){let p=e.slots[d];if(p.strength>.001&&p.age<p.maxAge&&Math.hypot(p.x-a,p.z-t)<jt)return!1}let u=-1;for(let d=0;d<e.slots.length;d++){let p=(e.writeCursor+d)%e.slots.length,i=e.slots[p];if(i.strength<=.001||i.age>=i.maxAge){u=p;break}}u===-1&&(u=e.writeCursor%e.slots.length);let n=e.slots[u];return n.x=a,n.z=t,n.age=0,n.maxAge=3.9+Math.abs(Math.sin(a*7.3+t*5.1))*.7,n.strength=Math.max(.4,Math.min(.88,o)),e.writeCursor=(u+1)%e.slots.length,e.lastTriggerTime=r,!0}function Pa(e,a,t,r,o){let s=Math.sin((e*r+a*o)*1.15-t*.72)*.0065+Math.cos(e*.64-a*1.05+t*.54)*.004;return-2.18+s}import{useEffect as Qt,useMemo as ut,useRef as pa}from"./ol-vendor-react-19.js";import{useFrame as eo}from"./ol-vendor-r3f-9.js";import*as ge from"./ol-vendor-three-186.js";import{jsx as ha,jsxs as ka}from"./ol-vendor-react-19.js";var ao=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,to=`
  uniform float uTime;
  uniform vec3 uZenithColor;
  uniform vec3 uMidSkyColor;
  uniform vec3 uMistBandColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uWarmGlowColor;
  uniform float uWarmStrength;
  uniform float uStarOpacity;
  uniform vec2 uSunUv;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.03 + vec2(13.1, 7.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float y = clamp(vUv.y, 0.0, 1.0);

    // Woodblock-inspired bokashi sky gradient driven by the 30-second day-night cycle
    vec3 col = mix(uHorizonColor, uMistBandColor, smoothstep(0.28, 0.52, y));
    col = mix(col, uMidSkyColor, smoothstep(0.48, 0.72, y));
    col = mix(col, uZenithColor, smoothstep(0.66, 0.96, y));

    // Asymmetric celestial atmospheric bloom on the right third, keeping left text-safe field calm
    vec2 aspectDelta = (vUv - uSunUv) * vec2(1.65, 1.0);
    float sunDist = length(aspectDelta);
    float warmGlow = exp(-sunDist * 3.1) * uWarmStrength;
    float wideBloom = exp(-sunDist * 1.45) * (uWarmStrength * 0.36);
    col = mix(col, uWarmGlowColor, clamp(wideBloom + warmGlow, 0.0, 0.58));

    // Subtle high-altitude cloud wisps
    vec2 cloudUv = vec2(vUv.x * 3.6 - uTime * 0.008, vUv.y * 7.5);
    float clouds = fbm(cloudUv);
    float cloudBand = smoothstep(0.46, 0.62, y) * (1.0 - smoothstep(0.72, 0.92, y));
    float cloudMask = smoothstep(0.54, 0.82, clouds) * cloudBand * 0.1;
    cloudMask *= mix(0.45, 1.0, smoothstep(0.22, 0.65, vUv.x));
    col = mix(col, mix(uHorizonColor, vec3(0.92, 0.90, 0.88), 0.35), cloudMask);

    // Sparse, delicate twinkling night stars appearing softly during twilight and moonlit night
    if (uStarOpacity > 0.01) {
      vec2 starGrid = floor(vUv * vec2(120.0, 68.0));
      vec2 starLocal = fract(vUv * vec2(120.0, 68.0)) - 0.5;
      float starSeed = hash(starGrid);
      float isStar = step(0.992, starSeed);
      float starDot = 1.0 - smoothstep(0.05, 0.24, length(starLocal));
      float twinkle = 0.65 + 0.35 * sin(uTime * 1.4 + starSeed * 62.0);
      float skyMask = smoothstep(0.54, 0.76, y);
      float starIntensity = isStar * starDot * twinkle * skyMask * uStarOpacity * 0.75;
      col += vec3(0.9, 0.94, 1.0) * starIntensity;
    }

    // Fine washi paper grain to eliminate banding
    float grain = (hash(gl_FragCoord.xy * 0.5) - 0.5) * 0.014;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`,oo=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ro=`
  uniform float uTime;
  uniform vec3 uCoreColor;
  uniform vec3 uHaloColor;
  varying vec2 vUv;

  void main() {
    float dist = length(vUv - vec2(0.5)) * 2.0;
    float breathe = 1.0 + sin(uTime * 0.35) * 0.025;
    float r = dist / breathe;

    // Soft feathered celestial disc (transitions seamlessly between morning sun and full moon)
    float core = 1.0 - smoothstep(0.165, 0.215, r);
    float innerHalo = exp(-r * 3.4) * 0.55;
    float outerHalo = exp(-r * 1.8) * 0.22;

    vec3 col = mix(uHaloColor, uCoreColor, clamp(core + innerHalo * 0.5, 0.0, 1.0));
    float alpha = clamp(core * 0.95 + innerHalo + outerHalo, 0.0, 1.0);
    alpha *= 1.0 - smoothstep(0.75, 1.0, dist);

    gl_FragColor = vec4(col, alpha);
  }
`;function dt({enableMotion:e,wireframe:a,cyclePaletteRef:t}){let r=pa(null),o=pa(null),s=pa(null),u=pa(0),n=ut(()=>({uTime:{value:0},uZenithColor:{value:new ge.Color("#1E2B3C")},uMidSkyColor:{value:new ge.Color("#3B5067")},uMistBandColor:{value:new ge.Color("#8E9DAD")},uHorizonColor:{value:new ge.Color("#E8DDD0")},uWarmGlowColor:{value:new ge.Color("#F6D7BC")},uWarmStrength:{value:.46},uStarOpacity:{value:0},uSunUv:{value:new ge.Vector2(.625,.605)}}),[]),d=ut(()=>({uTime:{value:0},uCoreColor:{value:new ge.Color("#FFF8EA")},uHaloColor:{value:new ge.Color("#F5D6BA")}}),[]);return Qt(()=>{r.current&&(r.current.wireframe=a),o.current&&(o.current.wireframe=a)},[a]),eo((p,i)=>{e&&(u.current+=Math.min(i,.1));let l=t.current;if(r.current){let c=r.current.uniforms;c.uTime.value=u.current,l&&(c.uZenithColor.value.setRGB(l.skyZenith.r,l.skyZenith.g,l.skyZenith.b),c.uMidSkyColor.value.setRGB(l.skyMid.r,l.skyMid.g,l.skyMid.b),c.uMistBandColor.value.setRGB(l.skyMistBand.r,l.skyMistBand.g,l.skyMistBand.b),c.uHorizonColor.value.setRGB(l.skyHorizon.r,l.skyHorizon.g,l.skyHorizon.b),c.uWarmGlowColor.value.setRGB(l.skyWarmGlow.r,l.skyWarmGlow.g,l.skyWarmGlow.b),c.uWarmStrength.value=l.skyWarmStrength,c.uStarOpacity.value=l.starOpacity,c.uSunUv.value.y=.56+(l.celestialY-3.5)*.025)}if(o.current){let c=o.current.uniforms;c.uTime.value=u.current,l&&(c.uCoreColor.value.setRGB(l.celestialCore.r,l.celestialCore.g,l.celestialCore.b),c.uHaloColor.value.setRGB(l.celestialHalo.r,l.celestialHalo.g,l.celestialHalo.b))}s.current&&l&&(s.current.position.y=l.celestialY)}),ka("group",{name:"sky-and-sun-layer",children:[ka("mesh",{position:[0,.8,-28],renderOrder:-10,children:[ha("planeGeometry",{args:[92,52,24,16]}),ha("shaderMaterial",{ref:r,uniforms:n,vertexShader:ao,fragmentShader:to,depthWrite:!1,wireframe:a})]}),ka("mesh",{ref:s,position:[7.7,4.45,-26.2],renderOrder:-9,children:[ha("planeGeometry",{args:[18.5,18.5,12,12]}),ha("shaderMaterial",{ref:o,uniforms:d,vertexShader:oo,fragmentShader:ro,transparent:!0,depthWrite:!1,wireframe:a})]})]})}import{useEffect as Aa,useMemo as Ba,useRef as xa}from"./ol-vendor-react-19.js";import{useFrame as lo}from"./ol-vendor-r3f-9.js";import*as W from"./ol-vendor-three-186.js";import{jsx as Ye,jsxs as fo}from"./ol-vendor-react-19.js";var Da=.24,_e={width:44,segments:88,baseY:-2.38,bottomY:-7.2,peaks:[{center:.34,height:2.08,spread:.19},{center:.76,height:2.82,spread:.24},{center:-.78,height:1.12,spread:.17}],undulationAmp:.085,undulationFreq:3.6,phase:.9,leftCalmDip:.85},so=`
  varying vec2 vUv;
  varying float vHeightNorm;
  varying vec3 vWorldPos;
  attribute float aHeightNorm;

  void main() {
    vUv = uv;
    vHeightNorm = aHeightNorm;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,uo=`
  uniform vec3 uTopColor;
  uniform vec3 uBottomColor;
  uniform vec3 uRimColor;
  uniform float uRimStrength;
  uniform float uSnowCapStrength;
  uniform float uMistHeight;
  uniform float uAtmosphereFade;
  uniform vec2 uSunPos;
  uniform vec3 uAmbientTint;
  uniform float uLightScale;
  uniform vec3 uCycleRimColor;
  uniform vec3 uFogColor;

  varying vec2 vUv;
  varying float vHeightNorm;
  varying vec3 vWorldPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    // Bokashi vertical wash: denser ink near the ridge crest, fading into valley mist below
    float verticalGrad = smoothstep(0.0, uMistHeight, vHeightNorm);
    vec3 col = mix(uBottomColor, uTopColor, verticalGrad);

    // Subtle organic woodblock / ink-wash rock contour shading
    float contourNoise = noise(vec2(vUv.x * 16.0, vHeightNorm * 5.0));
    col += (contourNoise - 0.5) * 0.022 * verticalGrad;

    // Gentle snow-mist dusting on the distant sacred peak summit
    if (uSnowCapStrength > 0.01) {
      float snowNoise = noise(vec2(vUv.x * 26.0, vHeightNorm * 8.0)) * 0.075;
      float snowMask = smoothstep(0.76, 0.96, vHeightNorm + snowNoise) * uSnowCapStrength;
      float peakZone = smoothstep(0.45, 0.58, vUv.x) * (1.0 - smoothstep(0.72, 0.84, vUv.x));
      col = mix(col, vec3(0.92, 0.91, 0.90), snowMask * peakZone * 0.7);
    }

    // Apply day-night ambient color and intensity modulation
    col *= uAmbientTint * uLightScale;

    // Atmospheric perspective: distant ranges soften gracefully into horizon haze
    float baseHaze = (1.0 - smoothstep(0.28, 0.92, vHeightNorm)) * 0.42;
    col = mix(col, uFogColor, clamp(uAtmosphereFade + baseHaze * uAtmosphereFade * 1.4, 0.0, 0.62));

    // Soft celestial rim light catching the upper ridge edge facing the sun or moon
    float sunProximity = exp(-length((vWorldPos.xy - uSunPos) * vec2(0.075, 0.09)));
    float crestRim = smoothstep(0.88, 1.0, vHeightNorm) * uRimStrength * (0.45 + sunProximity * 0.85);
    vec3 activeRim = mix(uRimColor, uCycleRimColor, 0.65);
    col = mix(col, activeRim, clamp(crestRim, 0.0, 0.52));

    gl_FragColor = vec4(col, 1.0);
  }
`;function no(e){let a=$a(e),t=a.length,r=5,o=new Float32Array(t*r*3),s=new Float32Array(t*r*2),u=new Float32Array(t*r),n=[];for(let p=0;p<t;p++){let i=a[p];for(let l=0;l<r;l++){let c=l/(r-1),S=p*r+l,I=W.MathUtils.lerp(e.bottomY,i.y,c),h=(1-c)*.32;o[S*3]=i.x,o[S*3+1]=I,o[S*3+2]=h,s[S*2]=i.u,s[S*2+1]=c,u[S]=c}}for(let p=0;p<t-1;p++)for(let i=0;i<r-1;i++){let l=p*r+i,c=(p+1)*r+i,S=(p+1)*r+(i+1),I=p*r+(i+1);n.push(l,c,S,l,S,I)}let d=new W.BufferGeometry;return d.setAttribute("position",new W.BufferAttribute(o,3)),d.setAttribute("uv",new W.BufferAttribute(s,2)),d.setAttribute("aHeightNorm",new W.BufferAttribute(u,1)),d.setIndex(n),d.computeVertexNormals(),d}var nt=[{id:"sacred-peak",z:-22.2,depthFactor:.06,ridge:{width:72,segments:96,baseY:-2.15,bottomY:-8.5,peaks:[{center:.18,height:6.1,spread:.15,craterFlatness:.62},{center:-.58,height:2,spread:.26},{center:.66,height:2.65,spread:.22}],undulationAmp:.08,undulationFreq:2,phase:.3,leftCalmDip:.55},topColor:"#76889B",bottomColor:"#DDD5CC",rimColor:"#F3DFC8",rimStrength:.4,snowCapStrength:.84,mistHeight:.9,atmosphereFade:.34},{id:"far-ridge",z:-17.4,depthFactor:.12,ridge:{width:62,segments:88,baseY:-2.2,bottomY:-8,peaks:[{center:.44,height:4.05,spread:.21},{center:-.02,height:1.45,spread:.19},{center:-.62,height:2.3,spread:.24}],undulationAmp:.16,undulationFreq:2.6,phase:1.4,leftCalmDip:.72},topColor:"#566A80",bottomColor:"#C8CACB",rimColor:"#EBD5BE",rimStrength:.32,mistHeight:.84,atmosphereFade:.24},{id:"mid-far-ridge",z:-12.9,depthFactor:.18,ridge:{width:52,segments:84,baseY:-2.24,bottomY:-7.5,peaks:[{center:.36,height:3.05,spread:.22},{center:.72,height:3.35,spread:.22},{center:-.64,height:1.72,spread:.2}],undulationAmp:.14,undulationFreq:3.1,phase:2.8,leftCalmDip:.82},topColor:"#3B4E62",bottomColor:"#9AA6B2",rimColor:"#DFC7B0",rimStrength:.25,mistHeight:.8,atmosphereFade:.14},{id:"pine-headland",z:-8.85,depthFactor:Da,ridge:_e,topColor:"#223242",bottomColor:"#546677",rimColor:"#C8BBAE",rimStrength:.16,mistHeight:.78,atmosphereFade:.05}];function io(){let e=new W.Shape;e.moveTo(0,1),e.lineTo(.11,.74),e.lineTo(.06,.77),e.lineTo(.19,.52),e.lineTo(.11,.56),e.lineTo(.25,.3),e.lineTo(.14,.34),e.lineTo(.29,.12),e.lineTo(.06,.15),e.lineTo(.045,0),e.lineTo(-.045,0),e.lineTo(-.06,.15),e.lineTo(-.27,.13),e.lineTo(-.13,.35),e.lineTo(-.24,.31),e.lineTo(-.1,.57),e.lineTo(-.18,.53),e.lineTo(-.06,.77),e.lineTo(-.12,.75),e.closePath();let a=new W.ExtrudeGeometry(e,{depth:.07,bevelEnabled:!1,curveSegments:2});return a.translate(0,0,-.035),a}function it({enableParallax:e,wireframe:a,pointerRef:t,cyclePaletteRef:r}){let o=xa([]),s=xa([]),u=xa(null),n=xa(null),d=Ba(()=>nt.map(l=>({spec:l,geometry:no(l.ridge),uniforms:{uTopColor:{value:new W.Color(l.topColor)},uBottomColor:{value:new W.Color(l.bottomColor)},uRimColor:{value:new W.Color(l.rimColor)},uRimStrength:{value:l.rimStrength},uSnowCapStrength:{value:l.snowCapStrength??0},uMistHeight:{value:l.mistHeight},uAtmosphereFade:{value:l.atmosphereFade},uSunPos:{value:new W.Vector2(6.5,3.2)},uAmbientTint:{value:new W.Color("#FFFFFF")},uLightScale:{value:1},uCycleRimColor:{value:new W.Color("#F3DFC8")},uFogColor:{value:new W.Color("#BFC6CE")}}})),[]),p=Ba(()=>io(),[]),i=Ba(()=>{let l=_e,c=ne(7391),S=[],I=new W.Color("#1B2A38"),h=new W.Color("#253748"),v=new W.Color("#2E4052");return[{uMin:.52,uMax:.59,count:16,heightBoost:.9},{uMin:.64,uMax:.94,count:44,heightBoost:1.15},{uMin:.06,uMax:.19,count:12,heightBoost:.72}].forEach(g=>{for(let f=0;f<g.count;f++){let x=g.uMin+f/Math.max(1,g.count-1)*(g.uMax-g.uMin)+(c()-.5)*.012,C=Math.max(.02,Math.min(.98,x)),L=(C-.5)*l.width;if(Math.abs(L-Me.x)<.88)continue;let b=We(C,l),w=Math.sin((f+.5)/g.count*Math.PI),R=(.3+c()*.44)*g.heightBoost*(.78+w*.35),M=R*(.68+c()*.3),P=-.06+c()*.24,D=.14+c()*.12,E=I.clone().lerp(c()>.45?h:v,c()*.7);S.push({x:L,y:b-D,z:P,sx:M,sy:R,tilt:(c()-.5)*.06,tint:E})}}),S},[]);return Aa(()=>{let l=u.current;if(!l)return;let c=new W.Object3D;i.forEach((S,I)=>{c.position.set(S.x,S.y,S.z),c.scale.set(S.sx,S.sy,1),c.rotation.set(0,0,S.tilt),c.updateMatrix(),l.setMatrixAt(I,c.matrix),l.setColorAt(I,S.tint)}),l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.computeBoundingSphere()},[i]),Aa(()=>{s.current.forEach(l=>{l&&(l.wireframe=a)}),n.current&&(n.current.wireframe=a)},[a]),Aa(()=>()=>{d.forEach(l=>l.geometry.dispose()),p.dispose()},[d,p]),lo((l,c)=>{let S=t.current??{x:0,y:0},I=r.current;nt.forEach((h,v)=>{let T=o.current[v];if(T){let f=He(S.x,S.y,h.depthFactor,e);T.position.x=oe(T.position.x,f.x,4,c),T.position.y=oe(T.position.y,f.y,4,c)}let g=s.current[v];g&&I&&(g.uniforms.uAmbientTint.value.setRGB(I.mountainTint.r,I.mountainTint.g,I.mountainTint.b),g.uniforms.uLightScale.value=I.mountainLightScale,g.uniforms.uCycleRimColor.value.setRGB(I.celestialHalo.r,I.celestialHalo.g,I.celestialHalo.b),g.uniforms.uFogColor.value.setRGB(I.fogColor.r,I.fogColor.g,I.fogColor.b))})}),Ye("group",{name:"mountain-ranges-layer",children:d.map(({spec:l,geometry:c,uniforms:S},I)=>fo("group",{name:`mountain-${l.id}`,position:[0,0,l.z],ref:h=>{o.current[I]=h},children:[Ye("mesh",{geometry:c,renderOrder:-8+I,children:Ye("shaderMaterial",{ref:h=>{s.current[I]=h},uniforms:S,vertexShader:so,fragmentShader:uo,wireframe:a})}),l.id==="pine-headland"&&Ye("instancedMesh",{ref:u,args:[p,void 0,i.length],frustumCulled:!1,children:Ye("meshStandardMaterial",{ref:n,color:"#ffffff",roughness:.95,metalness:0,fog:!1,wireframe:a})})]},l.id))})}import{useEffect as ft,useMemo as ct,useRef as Ke}from"./ol-vendor-react-19.js";import{useFrame as mo}from"./ol-vendor-r3f-9.js";import*as k from"./ol-vendor-three-186.js";var de={x:-.94,z:.34},Fa=Math.PI/180,co={trunk:{baseDeg:.28,gustDeg:.24,freqPrimary:.42,freqSecondary:.87},primary:{baseDeg:.72,gustDeg:.62,freqPrimary:.68,freqSecondary:1.34},secondary:{baseDeg:1.35,gustDeg:1.15,freqPrimary:1.08,freqSecondary:2.12},twig:{baseDeg:2.15,gustDeg:1.55,freqPrimary:1.72,freqSecondary:3.25}};function La(e,a=0){let t=Math.sin(e*.27+a*.35),r=Math.sin(e*.61-a*.22+1.4),o=Math.cos(e*.13+a*.18+2.7),s=t*.48+r*.32+o*.2,u=Math.max(0,Math.min(1,(s+.18)/1.18));return u*u*(3-2*u)}function qe(e,a,t,r){let o=a*.22+r*.19-t*.14,s=La(e,o),u=.34+s*.46,n=Math.sin(e*.92+o*1.4)*.09,d=Math.sin(e*1.25+a*.45+r*.3)*.055+s*Math.cos(e*1.9+o)*.045,p=Math.cos(e*.78-o*1.1)*.07;return{vx:de.x*u+n,vy:d,vz:de.z*u*.55+p,gust:s,strength:.65+s*.95}}function Ze(e,a,t,r=5){let o=co[e],s=La(a-t*.25,r*.25+t*.4),u=Math.sin(a*o.freqPrimary+t),n=Math.sin(a*o.freqSecondary+t*1.73+.9)*.38,d=Math.cos(a*(o.freqPrimary*.53)-t*.6)*.22,i=s*o.gustDeg*.42+(u*.62+n+d)*(o.baseDeg+s*o.gustDeg*.58),l=(Math.cos(a*(o.freqPrimary*.82)+t*1.3)*.55+Math.sin(a*(o.freqSecondary*.74)-t)*.25)*(o.baseDeg*.52+s*o.gustDeg*.35),c=Math.sin(a*(o.freqPrimary*.64)+t*2.1)*(o.baseDeg*.28);return{rotX:l*Fa,rotY:c*Fa,rotZ:i*Fa}}import{jsx as Ce,jsxs as go}from"./ol-vendor-react-19.js";function po(){let p=new Float32Array(15219),i=new Float32Array(5073*2),l=new Float32Array(5073*3),c=[],S=new k.Color("#14202D"),I=new k.Color("#2B3A45"),h=new k.Color("#232C36"),v=new k.Color("#444B50"),T=new k.Color("#2E4239"),g=new k.Color("#3B444E"),f=new k.Color,x=L=>{let b=-28+L*50,w=4.2,R=Math.sin((L-.64)*Math.PI)*1.1;return k.MathUtils.clamp(b-R*.25,-28,22)*.92+(-28+L*50)*.08+(w-w)};for(let L=0;L<57;L++){let w=-15.5+L/56*(8.5- -15.5);for(let R=0;R<89;R++){let M=R/88,P=x(M),D=$(P,w),E=L*89+R;p[E*3]=P,p[E*3+1]=D,p[E*3+2]=w,i[E*2]=(P- -28)*.25,i[E*2+1]=(w- -15.5)*.25;let B=D- -2.18,O=.5+.5*Math.sin(P*1.35+w*1.15)*Math.cos(P*.72-w*1.48);if(B<-.35)f.copy(S).lerp(I,k.MathUtils.clamp((B+1)/.65,0,1));else if(B<.08){let H=k.MathUtils.clamp((B+.35)/.43,0,1);f.copy(I).lerp(h,H);let X=Math.exp(-Math.pow((B-.01)/.09,2));f.multiplyScalar(1-X*.28)}else if(B<.28){let H=k.MathUtils.clamp((B-.08)/.2,0,1);f.copy(h).lerp(v,H*.86),f.lerp(T,O*H*.48)}else{let H=k.MathUtils.clamp((B-.26)/.52,0,1);f.copy(v).lerp(T,.36+O*.44),f.lerp(g,H*(1-O*.55)*.65)}l[E*3]=f.r,l[E*3+1]=f.g,l[E*3+2]=f.b}}for(let L=0;L<56;L++)for(let b=0;b<88;b++){let w=L*89+b,R=w+1,M=w+89,P=M+1;c.push(w,M,R,R,M,P)}let C=new k.BufferGeometry;return C.setAttribute("position",new k.BufferAttribute(p,3)),C.setAttribute("uv",new k.BufferAttribute(i,2)),C.setAttribute("color",new k.BufferAttribute(l,3)),C.setIndex(c),C.computeVertexNormals(),C}function ho(){let e=new k.IcosahedronGeometry(.42,2),a=e.attributes.position;for(let t=0;t<a.count;t++){let r=a.getX(t),o=a.getY(t),s=a.getZ(t),u=1+Math.sin(r*5.1+s*3.8)*.1+Math.cos(o*6.2-r*4.4)*.075,n=o<0?o*.54:o*.78;a.setXYZ(t,r*u*1.18,n*u,s*u*.94)}return e.computeVertexNormals(),e}function xo(){let e=new k.SphereGeometry(.38,12,6,0,Math.PI*2,0,Math.PI*.48),a=e.attributes.position;for(let t=0;t<a.count;t++){let r=a.getX(t),o=a.getY(t),s=a.getZ(t),u=1+Math.sin(Math.atan2(s,r)*3+.7)*.18+Math.cos(r*7.5+s*6.2)*.1;a.setXYZ(t,r*1.25*u,o*.11,s*.95*u)}return e.computeVertexNormals(),e}function Lo(){let e=new k.Shape;return e.moveTo(-.018,0),e.quadraticCurveTo(-.014,.36,.025,.72),e.quadraticCurveTo(.008,.36,.018,0),e.closePath(),new k.ShapeGeometry(e,5)}var V=new k.Object3D;function mt({enableMotion:e,wireframe:a,textures:t,shoreObstaclesRef:r}){let o=Ke(null),s=Ke(null),u=Ke(null),n=Ke(null),d=Ke(0),p=ct(()=>({terrain:po(),rock:ho(),pebble:new k.DodecahedronGeometry(.11,0),moss:xo(),reed:Lo()}),[]),i=ct(()=>{let l=ne(61243),c=[],S=[new k.Color("#2E3843"),new k.Color("#3B454F"),new k.Color("#475159"),new k.Color("#333F46")];for(let x=0;x<240&&c.length<28;x++){let C=-7.2+l()*9.6,L=Ve(C),b=-.3+l()*4.4,w=L+b,R=.34+l()*.72,M=.45*R;if(!Xe(w,C,M+.12))continue;let P=$(w,C);if(P<-2.18-.14)continue;let D=!1;for(let H of c)if(Math.hypot(H.x-w,H.z-C)<(H.sx+R)*.5){D=!0;break}if(D)continue;let E=R*(.88+l()*.42),B=R*(.36+l()*.34),O=R*(.82+l()*.4);c.push({x:w,y:P+B*.1-.08,z:C,rx:(l()-.5)*.18,ry:l()*Math.PI*2,rz:(l()-.5)*.18,sx:E,sy:B,sz:O,color:S[Math.floor(l()*S.length)].clone()})}let I=[];for(let x=0;x<220&&I.length<56;x++){let C=-6.8+l()*9.2,b=Ve(C)+(l()-.28)*2.6;if(!Xe(b,C,.18))continue;let w=$(b,C);if(w<-2.18-.1||w>-2.18+.58)continue;let R=.48+l()*.85;I.push({x:b,y:w+.008,z:C,rotY:l()*Math.PI*2,sx:R*(.9+l()*.45),sy:R*.36,sz:R*(.85+l()*.4),color:S[Math.floor(l()*S.length)].clone().offsetHSL(0,0,(l()-.5)*.05)})}let h=[],v=[new k.Color("#273A32"),new k.Color("#2E4237"),new k.Color("#24342E")];for(let x=0;x<150&&h.length<16;x++){let C=-6.2+l()*8.4,b=Ve(C)+.42+l()*4;if(!Xe(b,C,.38))continue;let w=$(b,C);if(w<-2.18+.12)continue;let R=.55+l()*.72;h.push({x:b,y:w-.005,z:C,rotY:l()*Math.PI*2,sx:R*(.9+l()*.4),sy:.7+l()*.4,sz:R*(.85+l()*.35),color:v[Math.floor(l()*v.length)].clone()})}let T=[],g=[{cx:4.15,cz:-3.55,count:14},{cx:5.55,cz:-.95,count:16},{cx:3.45,cz:-6.45,count:12}],f=[new k.Color("#253A36"),new k.Color("#2F453E"),new k.Color("#3C4D41")];return g.forEach(x=>{for(let C=0;C<x.count;C++){let L=l()*Math.PI*2,b=l()*.55,w=x.cx+Math.cos(L)*b,R=x.cz+Math.sin(L)*b;if(!Xe(w,R,.14))continue;let M=$(w,R);M<-2.18-.25||M>-2.18+.24||T.push({x:w,y:M-.02,z:R,baseRotY:l()*Math.PI*2,baseLeanZ:(l()-.5)*.22,scaleY:.65+l()*.65,phase:l()*Math.PI*2,color:f[Math.floor(l()*f.length)].clone()})}}),{rocks:c,pebbles:I,mosses:h,reeds:T}},[]);return ft(()=>{if(o.current&&(i.rocks.forEach((l,c)=>{V.position.set(l.x,l.y,l.z),V.rotation.set(l.rx,l.ry,l.rz),V.scale.set(l.sx,l.sy,l.sz),V.updateMatrix(),o.current.setMatrixAt(c,V.matrix),o.current.setColorAt(c,l.color)}),o.current.instanceMatrix.needsUpdate=!0,o.current.instanceColor&&(o.current.instanceColor.needsUpdate=!0),o.current.computeBoundingSphere()),r){let l=[];for(let c of i.rocks){let S=$(c.x,c.z);if(S>=-2.18-.16&&S<=-2.18+.18&&(l.push({x:c.x,z:c.z,radius:Math.max(c.sx,c.sz)*.44}),l.length>=6))break}r.current=l}s.current&&(i.pebbles.forEach((l,c)=>{V.position.set(l.x,l.y,l.z),V.rotation.set(0,l.rotY,0),V.scale.set(l.sx,l.sy,l.sz),V.updateMatrix(),s.current.setMatrixAt(c,V.matrix),s.current.setColorAt(c,l.color)}),s.current.instanceMatrix.needsUpdate=!0,s.current.instanceColor&&(s.current.instanceColor.needsUpdate=!0),s.current.computeBoundingSphere()),u.current&&(i.mosses.forEach((l,c)=>{V.position.set(l.x,l.y,l.z),V.rotation.set(0,l.rotY,0),V.scale.set(l.sx,l.sy,l.sz),V.updateMatrix(),u.current.setMatrixAt(c,V.matrix),u.current.setColorAt(c,l.color)}),u.current.instanceMatrix.needsUpdate=!0,u.current.instanceColor&&(u.current.instanceColor.needsUpdate=!0),u.current.computeBoundingSphere()),n.current&&(i.reeds.forEach((l,c)=>{V.position.set(l.x,l.y,l.z),V.rotation.set(0,l.baseRotY,l.baseLeanZ),V.scale.set(1,l.scaleY,1),V.updateMatrix(),n.current.setMatrixAt(c,V.matrix),n.current.setColorAt(c,l.color)}),n.current.instanceMatrix.needsUpdate=!0,n.current.instanceColor&&(n.current.instanceColor.needsUpdate=!0),n.current.computeBoundingSphere())},[i,r]),ft(()=>()=>{p.terrain.dispose(),p.rock.dispose(),p.pebble.dispose(),p.moss.dispose(),p.reed.dispose()},[p]),mo((l,c)=>{if(!e||!n.current||i.reeds.length===0)return;d.current+=Math.min(c,.1);let S=d.current;for(let I=0;I<i.reeds.length;I++){let h=i.reeds[I],v=qe(S,h.x,h.y,h.z),T=.06+v.gust*.14+Math.sin(S*1.9+h.phase)*(.065+v.gust*.06);V.position.set(h.x,h.y,h.z),V.rotation.set(v.vz*.12,h.baseRotY,h.baseLeanZ+T),V.scale.set(1,h.scaleY,1),V.updateMatrix(),n.current.setMatrixAt(I,V.matrix)}n.current.instanceMatrix.needsUpdate=!0}),go("group",{name:"shoreline-terrain-layer",children:[Ce("mesh",{name:"sculpted-shoreline-terrain",geometry:p.terrain,receiveShadow:!0,children:Ce("meshStandardMaterial",{vertexColors:!0,roughness:.91,metalness:.02,bumpMap:t.graniteBump,bumpScale:.035,wireframe:a})}),i.rocks.length>0&&Ce("instancedMesh",{ref:o,name:"shoreline-boulders",args:[p.rock,void 0,i.rocks.length],castShadow:!0,receiveShadow:!0,frustumCulled:!1,children:Ce("meshStandardMaterial",{color:"#ffffff",roughness:.9,metalness:.04,bumpMap:t.graniteBump,bumpScale:.045,wireframe:a})}),i.pebbles.length>0&&Ce("instancedMesh",{ref:s,name:"shoreline-pebbles",args:[p.pebble,void 0,i.pebbles.length],receiveShadow:!0,frustumCulled:!1,children:Ce("meshStandardMaterial",{color:"#ffffff",roughness:.78,metalness:.05,wireframe:a})}),i.mosses.length>0&&Ce("instancedMesh",{ref:u,name:"shoreline-moss-patches",args:[p.moss,void 0,i.mosses.length],receiveShadow:!0,frustumCulled:!1,children:Ce("meshStandardMaterial",{color:"#ffffff",roughness:.96,metalness:0,wireframe:a})}),i.reeds.length>0&&Ce("instancedMesh",{ref:n,name:"shoreline-reeds",args:[p.reed,void 0,i.reeds.length],frustumCulled:!1,children:Ce("meshStandardMaterial",{color:"#ffffff",roughness:.86,metalness:0,side:k.DoubleSide,wireframe:a})})]})}import{useEffect as Co,useMemo as Ha,useRef as pt}from"./ol-vendor-react-19.js";import{useFrame as Io}from"./ol-vendor-r3f-9.js";import*as Q from"./ol-vendor-three-186.js";import{jsx as ht,jsxs as yo}from"./ol-vendor-react-19.js";var ga=6,So=`
  uniform float uTime;
  uniform vec2 uWindDir;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    // Calm, low-amplitude mountain-lake swell synchronized with sampleWaterSurfaceY()
    float swell =
      sin(dot(wp.xz, uWindDir) * 1.15 - uTime * 0.72) * 0.0065 +
      cos(wp.x * 0.64 - wp.z * 1.05 + uTime * 0.54) * 0.004;
    wp.y += swell;
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,bo=`
  uniform float uTime;
  uniform float uWindGust;
  uniform vec2 uWindDir;
  uniform vec3 uNearWaterColor;
  uniform vec3 uFarWaterColor;
  uniform vec3 uSunReflectColor;
  uniform vec3 uToriiReflectColor;
  uniform vec3 uLanternGlowColor;
  uniform float uLanternStrength;
  uniform vec3 uMountainReflectColor;
  uniform vec3 uHorizonMistColor;
  uniform vec3 uToriiWorldPos;
  uniform vec3 uLanternWorldPos;
  uniform float uCelestialY;
  uniform vec4 uRipples[${Re}]; // xy = world xz, z = normalized age (0..1), w = strength
  uniform vec4 uShoreRocks[${ga}]; // xy = world xz, z = radius, w = active

  varying vec2 vUv;
  varying vec3 vWorldPos;

  ${tt}

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = p * 2.04 + vec2(11.3, 5.7);
      a *= 0.5;
    }
    return v;
  }

  // Layer 1: Broad, slow, low-frequency primary lake swells defining coherent drift direction
  float primaryRipple(vec2 xz, float t) {
    vec2 dirA = normalize(uWindDir);
    vec2 dirB = normalize(vec2(uWindDir.x * 0.92 - uWindDir.y * 0.38, uWindDir.x * 0.38 + uWindDir.y * 0.92));
    // Horizontally elongated lake perspective banding (gentle ridges viewed across the water)
    vec2 stretched = vec2(xz.x * 0.44, xz.y * 1.95);
    float warp = fbm3(stretched * 0.55 - dirA * (t * 0.14)) * 1.85;
    float swellA = sin(dot(vec2(xz.x * 0.52, xz.y * 2.25), dirA) - t * 0.68 + warp);
    float swellB = sin(dot(vec2(xz.x * 0.38, xz.y * 1.55), dirB) - t * 0.48 - warp * 0.6);
    return (swellA * 0.62 + swellB * 0.38) * 0.5 + 0.5;
  }

  // Layer 2: Finer, softer, slightly faster secondary ripples adding calm reflection breakup
  float secondaryRipple(vec2 xz, float t) {
    vec2 dirC = normalize(vec2(uWindDir.x * 0.85 + uWindDir.y * 0.52, -uWindDir.x * 0.52 + uWindDir.y * 0.85));
    vec2 drift = dirC * (t * 0.34);
    float n = noise(vec2(xz.x * 1.35, xz.y * 5.2) - drift);
    float fine = sin(dot(vec2(xz.x * 1.45, xz.y * 5.6), dirC) - t * 1.32 + n * 2.6) * 0.5 + 0.5;
    return mix(n, fine, 0.55);
  }

  // Combined ripple height scaled by distance fade (smoother in distance, more readable in near foreground)
  float combinedRippleHeight(vec2 xz, float t, float nearWeight) {
    float p = primaryRipple(xz, t);
    float s = secondaryRipple(xz, t);
    float secWeight = mix(0.18, 0.44, nearWeight);
    return mix(p, s, secWeight);
  }

  // Signed distance outside the Torii stone platform's rotated horizontal footprint
  float sdToriiPlatform(vec2 xz) {
    vec2 d = xz - uToriiWorldPos.xz;
    // Rotate into Torii local space (rotationY = -0.15)
    float c = cos(0.15);
    float s = sin(0.15);
    vec2 local = vec2(c * d.x - s * d.y, s * d.x + c * d.y);
    vec2 q = abs(local) - vec2(1.56, 0.82);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  }

  // Stylized, softly blurred 2D silhouette of the My\u014Djin Torii gate in its own local (x, yAbovePlatform) frame
  float evaluateToriiSilhouette(vec2 localXY, float blurWidth) {
    float lx = localXY.x;
    float ly = localXY.y;

    // Tapered slightly inward-leaning pillars (hashira)
    float pillarOffset = mix(0.82, 0.74, clamp(ly / 2.2, 0.0, 1.0));
    float pillarSpanY = smoothstep(-0.08, 0.12, ly) * (1.0 - smoothstep(2.12, 2.34, ly));
    float pillarL = exp(-pow((lx + pillarOffset) / (0.14 + blurWidth), 2.0));
    float pillarR = exp(-pow((lx - pillarOffset) / (0.14 + blurWidth), 2.0));
    float pillars = max(pillarL, pillarR) * pillarSpanY;

    // Lower tie beam (nuki)
    float nukiX = 1.0 - smoothstep(1.18, 1.46 + blurWidth, abs(lx));
    float nukiY = exp(-pow((ly - 1.78) / (0.11 + blurWidth * 0.75), 2.0));
    float nuki = nukiX * nukiY;

    // Upper curved lintel (shimaki + kasagi with upward sori curve)
    float soriCurve = 2.28 + lx * lx * 0.082;
    float kasagiX = 1.0 - smoothstep(1.42, 1.74 + blurWidth, abs(lx));
    float kasagiY = exp(-pow((ly - soriCurve) / (0.15 + blurWidth * 0.85), 2.0));
    float kasagi = kasagiX * kasagiY;

    // Central strut plaque (gakuzuka)
    float plaque = exp(-pow(lx / (0.14 + blurWidth * 0.5), 2.0)) *
                   exp(-pow((ly - 2.02) / (0.18 + blurWidth * 0.5), 2.0)) * 0.85;

    // Subtle stone terrace front edge directly under the pillars
    float terraceX = 1.0 - smoothstep(1.36, 1.62 + blurWidth, abs(lx));
    float terraceY = smoothstep(-0.42, -0.22, ly) * (1.0 - smoothstep(-0.02, 0.12, ly));
    float terrace = terraceX * terraceY * 0.62;

    return clamp(max(max(pillars, nuki), max(max(kasagi, plaque), terrace)), 0.0, 1.0);
  }

  void main() {
    // 1. Irregular natural shoreline depth & smooth dry-bank cutoff
    float rawDepth = sampleWaterDepth(vWorldPos.xz);
    float shoreBreakNoise =
      (noise(vWorldPos.xz * 2.15 + vec2(3.1, 1.7)) - 0.5) * 0.09 +
      (noise(vWorldPos.xz * 5.4 - vec2(1.4, 2.9)) - 0.5) * 0.035;
    float waterDepth = rawDepth + shoreBreakNoise * smoothstep(0.48, -0.04, rawDepth);

    if (waterDepth < -0.022) discard;

    // World-space distance factor: 0.0 = far horizon near mountains, 1.0 = near foreground
    float nearT = smoothstep(-14.6, 4.2, vWorldPos.z);
    float rippleDistanceFade = mix(0.26, 1.0, smoothstep(0.06, 0.82, nearT));

    // 2. Layered Primary + Secondary Ripples & Analytical Surface Normal
    float pC = primaryRipple(vWorldPos.xz, uTime);
    float sC = secondaryRipple(vWorldPos.xz, uTime);
    float hC = mix(pC, sC, mix(0.18, 0.44, nearT));

    float epsX = 0.11;
    float epsZ = 0.065;
    float hX = combinedRippleHeight(vWorldPos.xz + vec2(epsX, 0.0), uTime, nearT);
    float hZ = combinedRippleHeight(vWorldPos.xz + vec2(0.0, epsZ), uTime, nearT);

    // Subtle local disturbance around Torii stone terrace & protruding waterline rocks
    float toriiEdgeDist = max(sdToriiPlatform(vWorldPos.xz), 0.0);
    float platformProximity = exp(-toriiEdgeDist * 3.8);
    float platformLapWave = sin(toriiEdgeDist * 28.0 - uTime * 1.15 + pC * 3.2) * platformProximity;

    float rockContactTotal = 0.0;
    float rockDisturbWave = 0.0;
    vec2 rockNormalPush = vec2(0.0);
    for (int i = 0; i < ${ga}; i++) {
      vec4 rk = uShoreRocks[i];
      if (rk.w > 0.5) {
        vec2 diff = vWorldPos.xz - rk.xy;
        float dist = length(diff);
        float dEdge = max(dist - rk.z, 0.0);
        float prox = exp(-dEdge * 4.6);
        rockContactTotal = max(rockContactTotal, exp(-dEdge * 7.0));
        float rw = sin(dEdge * 30.0 - uTime * 1.3 + pC * 2.5) * prox;
        rockDisturbWave += rw;
        if (dist > 0.001) {
          rockNormalPush += (diff / dist) * rw * 0.08;
        }
      }
    }

    // 3. Sparse, delicate expanding circular petal-impact ripple rings (normal + sheen)
    float petalRippleSheen = 0.0;
    vec2 petalRippleNormal = vec2(0.0);
    for (int i = 0; i < ${Re}; i++) {
      vec4 rp = uRipples[i];
      if (rp.w > 0.001 && rp.z < 1.0) {
        float age = rp.z;
        vec2 delta = vWorldPos.xz - rp.xy;
        // Slight elliptical compensation for low-angle perspective readability
        vec2 scaled = delta * vec2(1.0, 1.32);
        float dist = length(scaled);
        float radius = 0.03 + age * 0.44;
        float ringWidth = mix(0.02, 0.044, age);

        // Two delicate expanding rings: primary crest + softer trailing inner echo
        float dOuter = (dist - radius) / ringWidth;
        float dInner = (dist - radius * 0.62) / (ringWidth * 1.2);
        float outerRing = exp(-dOuter * dOuter);
        float innerRing = exp(-dInner * dInner) * 0.38;

        // Smooth fade-in and gentle lingering cubic fade-out
        float env = smoothstep(0.0, 0.10, age) * pow(1.0 - age, 2.35) * rp.w;
        float ringAmp = (outerRing + innerRing) * env;
        petalRippleSheen += ringAmp;

        if (dist > 0.004) {
          vec2 radialDir = delta / max(length(delta), 0.004);
          float slopeOuter = -dOuter * outerRing;
          float slopeInner = -dInner * innerRing;
          petalRippleNormal += radialDir * (slopeOuter + slopeInner) * env * 0.15;
        }
      }
    }

    // Keep the left hero text-safe side extra calm and silky while preserving subtle life on the right
    float leftCalmMask = mix(0.58, 1.0, smoothstep(-5.2, 0.6, vWorldPos.x));
    float normalStrength = (0.21 + uWindGust * 0.08) * rippleDistanceFade * leftCalmMask;
    vec2 gradXZ = vec2((hC - hX) / epsX, (hC - hZ) / epsZ) * normalStrength;
    gradXZ += rockNormalPush * rippleDistanceFade * 0.72 + petalRippleNormal;
    vec3 surfNormal = normalize(vec3(gradXZ.x, 1.0, gradXZ.y));

    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 incident = -viewDir;
    vec3 reflDir = reflect(incident, surfNormal);
    reflDir.y = max(reflDir.y, 0.014);

    float ndotv = clamp(dot(surfNormal, viewDir), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 3.1);

    // 4. Water Shading, Depth Gradient & Subtle Local Tonal Variation
    // Richer darker value in the near foreground, lifting and desaturating gently toward the horizon
    vec3 nearTone = uNearWaterColor * 0.88;
    vec3 farTone = mix(uFarWaterColor, uHorizonMistColor, 0.24);
    vec3 baseWater = mix(farTone, nearTone, smoothstep(0.05, 0.92, nearT));

    // Restrained broad organic tonal patches across the lake so it never reads as a uniform flat plane
    float macroPatch = fbm3(vWorldPos.xz * vec2(0.16, 0.26) + vec2(2.4, -1.8) - uWindDir * (uTime * 0.014));
    float toneVar = (macroPatch - 0.5) * 0.13 * mix(0.42, 1.0, nearT);
    baseWater *= (1.0 + toneVar);

    // Subtle shallow shoreline jade-slate undertone
    float shallowFactor = 1.0 - smoothstep(0.02, 0.46, waterDepth);
    vec3 shallowTint = mix(uNearWaterColor * 0.78, vec3(0.18, 0.24, 0.28), 0.32);
    vec3 col = mix(baseWater, shallowTint, shallowFactor * 0.38);

    // Restrained directional ripple shading (silky crest lift without heavy striping)
    float rippleSlope = clamp(dot(surfNormal.xz, normalize(vec2(0.55, -0.84))) * 1.35, -1.0, 1.0);
    float primaryBand = (pC - 0.5) * 0.075 * rippleDistanceFade * leftCalmMask;
    col *= (1.0 + primaryBand + rippleSlope * 0.048);

    // Soft sky Fresnel reflection modulated subtly by secondary ripples
    vec3 skyReflectCol = mix(uFarWaterColor, uSunReflectColor, 0.20);
    float skySheen = clamp(fresnel * 0.36 + (sC - 0.46) * 0.042 * rippleDistanceFade * leftCalmMask, 0.0, 0.44);
    col = mix(col, skyReflectCol, skySheen);

    // 5. Soft Inverted Distant Mountain Silhouette Reflection
    float mX = vWorldPos.x + surfNormal.x * 1.9;
    float fujiRefl = exp(-pow((mX - 5.1) / 4.8, 2.0)) * 0.68;
    float ridgeRefl = exp(-pow((mX - 1.6) / 8.0, 2.0)) * 0.36 + exp(-pow((mX + 8.6) / 6.6, 2.0)) * 0.24;
    float mZMask = smoothstep(-13.8, -9.2, vWorldPos.z) * (1.0 - smoothstep(-4.8, 0.6, vWorldPos.z));
    float mBreakup = 0.72 + 0.28 * smoothstep(0.24, 0.78, hC);
    float mStrength = clamp(fujiRefl + ridgeRefl, 0.0, 1.0) * mZMask * mBreakup * (1.0 - shallowFactor * 0.55);
    col = mix(col, uMountainReflectColor, mStrength * 0.29);

    // 6. Soft Diffused Moon / Sun Reflection Band (atmospheric, restrained, ripple-broken)
    vec3 celestialWorld = vec3(7.7, uCelestialY, -26.2);
    vec3 toCelestial = normalize(celestialWorld - vWorldPos);
    float azDelta = (reflDir.x - toCelestial.x);
    float bandSpread = mix(0.25, 0.145, nearT);
    float broadGlow = exp(-pow(azDelta / (bandSpread * 2.0), 2.0));
    float coreBand = exp(-pow(azDelta / bandSpread, 2.0));

    // Break the vertical path gently into calm horizontal shimmer zones
    float bandRippleWave = smoothstep(0.36, 0.86, mix(pC, sC, 0.52));
    float shimmerZones = smoothstep(0.30, 0.84, sin(vWorldPos.z * 2.0 - uTime * 0.58 + pC * 3.8) * 0.5 + 0.5);
    float celestialZFade = smoothstep(-14.2, -9.4, vWorldPos.z) * (1.0 - smoothstep(1.1, 4.2, vWorldPos.z));
    float moonBand = (broadGlow * 0.20 + coreBand * (0.24 + 0.76 * bandRippleWave * (0.45 + 0.55 * shimmerZones)))
                     * celestialZFade * (1.0 - shallowFactor * 0.55);
    col = mix(col, uSunReflectColor, clamp(moonBand * 0.30, 0.0, 0.34));

    // Whisper-quiet occasional glints strictly in the right cove reflection path
    float rightZoneMask = smoothstep(-0.8, 1.4, vWorldPos.x);
    float glintSpec = pow(clamp(dot(reflDir, toCelestial), 0.0, 1.0), 52.0);
    float glintSpark = smoothstep(0.78, 0.95, sC) * smoothstep(0.60, 0.88, pC);
    float softGlint = (glintSpec * 0.35 + coreBand * glintSpark * 0.24) * rightZoneMask * celestialZFade * (1.0 - shallowFactor);
    col += uSunReflectColor * clamp(softGlint, 0.0, 0.11);

    // 7. Atmospheric, Ripple-Broken Dark Red-Black Torii Gate Reflection
    vec3 toriiReflNormal = normalize(vec3(surfNormal.x * 1.9, 1.0, surfNormal.z * 2.5));
    vec3 rTorii = reflect(incident, toriiReflNormal);
    rTorii.y = max(rTorii.y, 0.01);

    vec2 tPlaneN = vec2(-sin(0.15), cos(0.15));
    vec2 tPlaneT = vec2(cos(0.15), sin(0.15));
    float denom = dot(rTorii.xz, tPlaneN);
    float signedPlaneDist = dot(vWorldPos.xz - uToriiWorldPos.xz, tPlaneN);
    if (signedPlaneDist > 0.14 && denom < -0.025) {
      float tHit = -signedPlaneDist / denom;
      if (tHit > 0.0 && tHit < 18.0) {
        vec3 hitP = vWorldPos + rTorii * tHit;
        float localX = dot(hitP.xz - uToriiWorldPos.xz, tPlaneT);
        // More organic horizontal liquid slicing so the silhouette feels softly dissolved & broken
        float sliceOffset =
          sin(vWorldPos.z * 7.4 - uTime * 1.02 + pC * 5.2) * 0.115 +
          (sC - 0.5) * 0.145 +
          (pC - 0.5) * 0.09;
        float localY = hitP.y - uToriiWorldPos.y;
        float distFade = exp(-max(0.0, signedPlaneDist - 0.35) * 0.26);
        float blurAmt = 0.115 + signedPlaneDist * 0.044;

        float sil = evaluateToriiSilhouette(vec2(localX + sliceOffset, localY), blurAmt);
        // Deeper horizontal ripple gaps & misty atmospheric fading across the reflection
        float bandGap = smoothstep(0.22, 0.78, sin(vWorldPos.z * 5.8 - uTime * 0.95 + pC * 4.6) * 0.5 + 0.5);
        float rippleFragment = mix(0.24, 0.94, mix(bandGap, smoothstep(0.24, 0.82, sC), 0.42));
        float toriiAlpha = sil * distFade * rippleFragment * (1.0 - shallowFactor * 0.28) * 0.50;

        // Atmospheric mist-veiled dark red-black reflection tone
        vec3 mistVeiledTorii = mix(uToriiReflectColor, uMountainReflectColor, clamp(0.22 + signedPlaneDist * 0.06, 0.0, 0.55));
        vec3 toriiDarkTone = mix(col * 0.42, mistVeiledTorii, 0.65);
        col = mix(col, toriiDarkTone, clamp(toriiAlpha, 0.0, 0.50));
      }
    }

    // 8. Softer, Warmer Localized Stone Lantern Reflection (intimate honey-amber cove shimmer)
    vec2 lDeltaXZ = vWorldPos.xz - uLanternWorldPos.xz;
    float lanternRadialDist = length(lDeltaXZ * vec2(0.86, 0.56));
    float lanternLocalBounds = exp(-lanternRadialDist * lanternRadialDist * 0.46);

    float lanternColumn = 0.0;
    if (vWorldPos.z > uLanternWorldPos.z - 0.55 && reflDir.z < -0.02) {
      float tL = (uLanternWorldPos.z - vWorldPos.z) / reflDir.z;
      if (tL > 0.0 && tL < 11.0) {
        vec3 lHit = vWorldPos + reflDir * tL;
        float dxL = (lHit.x - uLanternWorldPos.x) + (sC - 0.5) * 0.28 + sin(vWorldPos.z * 8.4 - uTime * 1.25) * 0.085;
        float dyL = (lHit.y - uLanternWorldPos.y);
        float horizMatch = exp(-pow(dxL / 0.68, 2.0));
        float vertMatch = exp(-pow(dyL / 1.65, 2.0));
        lanternColumn = horizMatch * vertMatch;
      }
    }

    // Soft warm amber reflection cradled right off the rocky lantern bank
    vec2 coveDelta = vec2(
      (vWorldPos.x - (uLanternWorldPos.x - 1.28) + surfNormal.x * 0.65) / 0.88,
      (vWorldPos.z - (uLanternWorldPos.z + 0.95)) / 1.85
    );
    float coveSpill = exp(-dot(coveDelta, coveDelta) * 1.25);

    // Gentle candlelit liquid ripple breakup (soft, warm, never flashy)
    float lanternRippleBreak = 0.48 + 0.52 * smoothstep(0.24, 0.84, mix(sC, pC, 0.5));
    float lanternShimmer = 0.94 + 0.06 * sin(uTime * 1.35 + vWorldPos.z * 4.0 + pC * 2.8);
    float lanternReflect = (lanternColumn * 0.72 + coveSpill * 0.46) * lanternLocalBounds * lanternRippleBreak * lanternShimmer * uLanternStrength;

    // Warm candle-amber tint blended gently into the cool water tone
    vec3 warmWaterTone = mix(col, uLanternGlowColor, 0.68);
    col = mix(col, warmWaterTone, clamp(lanternReflect * 0.54, 0.0, 0.44));
    col += uLanternGlowColor * clamp(lanternReflect * 0.13, 0.0, 0.13);

    // 9. Quiet Shoreline, Torii Platform & Rock Contact Shading + Subtle Lapping Edges
    float shoreContactDark = (1.0 - smoothstep(0.0, 0.24, waterDepth)) * 0.24;
    float objContactDark = max(platformProximity * 0.26, rockContactTotal * 0.22);
    col *= (1.0 - clamp(shoreContactDark + objContactDark * 0.82, 0.0, 0.36));

    float shoreLapBand = smoothstep(0.012, 0.065, waterDepth) * (1.0 - smoothstep(0.08, 0.22, waterDepth));
    float shoreSelector = smoothstep(0.44, 0.82, noise(vWorldPos.xz * 0.85 + vec2(1.2, -0.7)));
    float shoreLapWave = smoothstep(0.60, 0.94, sin(waterDepth * 36.0 - uTime * 1.08 + pC * 3.8) * 0.5 + 0.5);
    float objLapHighlight =
      smoothstep(0.58, 0.94, platformLapWave * 0.5 + 0.5) * platformProximity * 0.075 +
      smoothstep(0.62, 0.95, rockDisturbWave * 0.5 + 0.5) * rockContactTotal * 0.068;
    float subtleEdgeRim = shoreLapBand * shoreSelector * shoreLapWave * 0.09 + objLapHighlight;
    vec3 edgeLightCol = mix(uHorizonMistColor, uSunReflectColor, 0.28);
    col = mix(col, edgeLightCol, clamp(subtleEdgeRim, 0.0, 0.13));

    // 10. Delicate Petal-Impact Ripple Ring Sheen (faint, meditative pale echo)
    vec3 rippleRingCol = mix(uHorizonMistColor, uSunReflectColor, 0.48);
    col = mix(col, rippleRingCol, clamp(petalRippleSheen * 0.17, 0.0, 0.22));
    col += uSunReflectColor * clamp(petalRippleSheen * 0.055, 0.0, 0.085);

    // 11. Atmospheric Horizon Mist Fade (smooth transition into distant mountain haze)
    float horizonFade = smoothstep(0.0, 0.32, nearT);
    col = mix(uHorizonMistColor, col, horizonFade);

    // Soft organic shoreline alpha feathering
    float shoreAlpha = smoothstep(-0.014, 0.095, waterDepth);
    gl_FragColor = vec4(col, shoreAlpha);
  }
`;function xt({enableMotion:e,wireframe:a,cyclePaletteRef:t,waterRipplePoolRef:r,shoreObstaclesRef:o,lanternLightY:s}){let u=pt(null),n=pt(0),d=Ha(()=>Array.from({length:Re},()=>new Q.Vector4(0,0,1,0)),[]),p=Ha(()=>Array.from({length:ga},()=>new Q.Vector4(0,0,.2,0)),[]),i=Ha(()=>({uTime:{value:0},uWindGust:{value:.2},uWindDir:{value:new Q.Vector2(de.x,de.z)},uNearWaterColor:{value:new Q.Color("#213041")},uFarWaterColor:{value:new Q.Color("#7F8E9D")},uSunReflectColor:{value:new Q.Color("#F5DFC6")},uToriiReflectColor:{value:new Q.Color("#381619")},uLanternGlowColor:{value:new Q.Color("#EE9E52")},uLanternStrength:{value:.36},uMountainReflectColor:{value:new Q.Color("#2C3C4E")},uHorizonMistColor:{value:new Q.Color("#BFC6CE")},uToriiWorldPos:{value:new Q.Vector3(q.x,q.platformTopY,q.z)},uLanternWorldPos:{value:new Q.Vector3(j.x,s,j.z)},uCelestialY:{value:4.45},uRipples:{value:d},uShoreRocks:{value:p}}),[d,p,s]);return Co(()=>{u.current&&(u.current.wireframe=a)},[a]),Io((l,c)=>{let S=Math.min(c,.1);if(e&&(n.current+=S),!u.current)return;let I=u.current.uniforms;I.uTime.value=n.current,I.uWindGust.value=La(n.current,.5);let h=t.current;if(h){I.uNearWaterColor.value.setRGB(h.waterNear.r,h.waterNear.g,h.waterNear.b),I.uFarWaterColor.value.setRGB(h.waterFar.r,h.waterFar.g,h.waterFar.b),I.uSunReflectColor.value.setRGB(h.waterReflect.r,h.waterReflect.g,h.waterReflect.b),I.uHorizonMistColor.value.setRGB(h.fogColor.r,h.fogColor.g,h.fogColor.b),I.uCelestialY.value=h.celestialY,I.uLanternStrength.value=Q.MathUtils.clamp(.12+h.lanternEmissiveIntensity*.26,.14,.78),I.uMountainReflectColor.value.setRGB(h.waterNear.r*.58+h.mountainTint.r*.12*h.mountainLightScale,h.waterNear.g*.62+h.mountainTint.g*.14*h.mountainLightScale,h.waterNear.b*.68+h.mountainTint.b*.18*h.mountainLightScale);let g=.42+h.mountainLightScale*.42;I.uToriiReflectColor.value.setRGB(.31*g,.105*g,.115*g)}let v=o.current;if(v)for(let g=0;g<ga;g++){let f=p[g],x=v[g];x?f.set(x.x,x.z,x.radius,1):f.set(0,0,.2,0)}let T=r.current;if(T)for(let g=0;g<Re;g++){let f=d[g],x=T.slots[g];x&&x.strength>.001&&x.age<x.maxAge?f.set(x.x,x.z,x.age/x.maxAge,x.strength):f.set(0,0,1,0)}}),yo("mesh",{name:"calm-lake-water",position:[-2,-2.18,-5.5],rotation:[-Math.PI/2,0,0],renderOrder:1,children:[ht("planeGeometry",{args:[72,30,64,32]}),ht("shaderMaterial",{ref:u,uniforms:i,vertexShader:So,fragmentShader:bo,transparent:!0,depthWrite:!1,wireframe:a})]})}import{useEffect as wo,useMemo as qa,useRef as Ca}from"./ol-vendor-react-19.js";import{useFrame as Ro}from"./ol-vendor-r3f-9.js";import*as z from"./ol-vendor-three-186.js";import{jsx as y,jsxs as A}from"./ol-vendor-react-19.js";function Eo(){let e=new z.Shape;e.moveTo(-1.46,.11),e.quadraticCurveTo(0,-.055,1.46,.11),e.lineTo(1.62,.28),e.quadraticCurveTo(0,.095,-1.62,.28),e.closePath();let a=new z.ExtrudeGeometry(e,{depth:.24,bevelEnabled:!0,bevelThickness:.024,bevelSize:.02,bevelSegments:2,curveSegments:24});return a.translate(0,0,-.12),a}function To(){let e=new z.Shape;e.moveTo(-1.32,.06),e.quadraticCurveTo(0,-.04,1.32,.06),e.lineTo(1.38,.145),e.quadraticCurveTo(0,.04,-1.38,.145),e.closePath();let a=new z.ExtrudeGeometry(e,{depth:.19,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:2,curveSegments:20});return a.translate(0,0,-.095),a}function vo(){let e=new z.Shape;e.moveTo(-1.64,.265),e.quadraticCurveTo(0,.088,1.64,.265),e.lineTo(1.69,.34),e.quadraticCurveTo(0,.155,-1.69,.34),e.closePath();let a=new z.ExtrudeGeometry(e,{depth:.3,bevelEnabled:!0,bevelThickness:.016,bevelSize:.016,bevelSegments:2,curveSegments:24});return a.translate(0,0,-.15),a}function Je(e,a,t){let r=new z.Shape;r.moveTo(-e,.085),r.quadraticCurveTo(-e*.56,-.025,0,0),r.quadraticCurveTo(e*.56,-.025,e,.085),r.quadraticCurveTo(e*.62,a*.44,e*.44,a),r.lineTo(-e*.44,a),r.quadraticCurveTo(-e*.62,a*.44,-e,.085),r.closePath();let o=new z.ExtrudeGeometry(r,{depth:t,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:1,curveSegments:14});return o.translate(0,0,-t/2),o}function Mo(){let e=[new z.Vector2(0,.31),new z.Vector2(.11,.24),new z.Vector2(.27,.13),new z.Vector2(.46,.025),new z.Vector2(.52,.068),new z.Vector2(.49,-.02),new z.Vector2(.22,-.025),new z.Vector2(0,0)];return new z.LatheGeometry(e,6)}function Po(){let e=new z.Shape,a=.5,t=.5;e.moveTo(-a+.08,-t),e.lineTo(a-.08,-t),e.quadraticCurveTo(a,-t,a,-t+.08),e.lineTo(a,t-.08),e.quadraticCurveTo(a,t,a-.08,t),e.lineTo(-a+.08,t),e.quadraticCurveTo(-a,t,-a,t-.08),e.lineTo(-a,-t+.08),e.quadraticCurveTo(-a,-t,-a+.08,-t);let r=new z.ExtrudeGeometry(e,{depth:1,bevelEnabled:!0,bevelThickness:.08,bevelSize:.04,bevelSegments:2,curveSegments:6});return r.rotateX(Math.PI/2),r.translate(0,.5,0),r}function Lt({enableMotion:e,enableParallax:a,wireframe:t,pointerRef:r,cyclePaletteRef:o,textures:s}){let u=Ca(null),n=Ca(null),d=Ca(null),p=Ca(0),i=qa(()=>{let f=$(j.x,j.z),x=Math.max(f+.14,-2.18+.52),C=Me.x/_e.width+.5,L=We(C,_e),b=Ma();return{lanternGroundY:f,lanternPadTopY:x,pagodaBaseY:L-.12,walkwaySlabs:b}},[]),l=qa(()=>{let f=Eo(),x=To(),C=vo(),L=Mo(),b=Po(),w=[Je(.76,.25,.36),Je(.65,.23,.32),Je(.55,.21,.28),Je(.46,.19,.24),Je(.38,.18,.2)];return{kasagi:f,shimaki:x,kasagiCap:C,lanternRoof:L,flagstone:b,pagodaRoofs:w}},[]),c=qa(()=>{if(typeof document>"u")return null;let f=128,x=document.createElement("canvas");x.width=f,x.height=f;let C=x.getContext("2d");if(C){let b=C.createRadialGradient(f/2,f/2,2,f/2,f/2,f/2);b.addColorStop(0,"rgba(255, 224, 168, 0.78)"),b.addColorStop(.32,"rgba(244, 182, 114, 0.28)"),b.addColorStop(.7,"rgba(235, 162, 92, 0.06)"),b.addColorStop(1,"rgba(235, 162, 92, 0)"),C.fillStyle=b,C.fillRect(0,0,f,f)}let L=new z.CanvasTexture(x);return L.colorSpace=z.SRGBColorSpace,L},[]);wo(()=>()=>{l.kasagi.dispose(),l.shimaki.dispose(),l.kasagiCap.dispose(),l.lanternRoof.dispose(),l.flagstone.dispose(),l.pagodaRoofs.forEach(f=>f.dispose()),c?.dispose()},[l,c]),Ro((f,x)=>{let C=r.current??{x:0,y:0};if(u.current){let M=He(C.x,C.y,Da,a);u.current.position.x=oe(u.current.position.x,Me.x+M.x,4,x),u.current.position.y=oe(u.current.position.y,i.pagodaBaseY+M.y,4,x)}e&&(p.current+=Math.min(x,.1));let L=o.current,b=L?L.lanternEmissiveIntensity:1.45,w=L?L.lanternHaloOpacity:.56,R=.97+Math.sin(p.current*1.15)*.022+Math.sin(p.current*2.6+1.1)*.01;n.current&&(n.current.emissiveIntensity=b*R),d.current&&(d.current.opacity=Math.min(.85,w*.82*R))});let S=-2.18-.72,I=q.platformTopY-S,h=S+I*.5,v=i.lanternGroundY-.45,T=i.lanternPadTopY-v,g=v+T*.5;return A("group",{name:"architecture-layer",children:[A("group",{ref:u,name:"hillside-pagoda",position:[Me.x,i.pagodaBaseY,Me.z],scale:[.84,.84,.84],children:[A("mesh",{position:[0,-.14,0],rotation:[0,Math.PI/4,0],children:[y("cylinderGeometry",{args:[.74,1.05,.52,4]}),y("meshStandardMaterial",{color:"#243343",roughness:.95,bumpMap:s.graniteBump,bumpScale:.03,fog:!1,wireframe:t})]}),A("mesh",{position:[0,.14,0],children:[y("boxGeometry",{args:[1.08,.11,.48]}),y("meshStandardMaterial",{color:"#314152",roughness:.9,fog:!1,wireframe:t})]}),[0,1,2,3,4].map(f=>{let x=.24+f*.355,C=.72-f*.095,L=.32-f*.028;return A("group",{position:[0,x,0],children:[A("mesh",{position:[0,.105,0],children:[y("boxGeometry",{args:[C,.21,L]}),y("meshStandardMaterial",{color:"#463C40",roughness:.88,fog:!1,wireframe:t})]}),A("mesh",{position:[0,.195,0],children:[y("boxGeometry",{args:[C+.08,.045,L+.06]}),y("meshStandardMaterial",{color:"#5A4540",roughness:.82,fog:!1,wireframe:t})]}),y("mesh",{position:[0,.2,0],geometry:l.pagodaRoofs[f],children:y("meshStandardMaterial",{color:"#1E2B3A",roughness:.78,metalness:.08,fog:!1,wireframe:t})})]},f)}),A("mesh",{position:[0,2.34,0],children:[y("cylinderGeometry",{args:[.012,.034,.68,8]}),y("meshStandardMaterial",{color:"#3B4957",roughness:.52,metalness:.35,fog:!1,wireframe:t})]}),[2.18,2.28,2.38].map((f,x)=>A("mesh",{position:[0,f,0],children:[y("cylinderGeometry",{args:[.045-x*.008,.045-x*.008,.024,8]}),y("meshStandardMaterial",{color:"#525D68",roughness:.48,metalness:.38,fog:!1,wireframe:t})]},x))]}),A("group",{name:"torii-sanctuary-complex",children:[A("group",{name:"torii-stone-terrace",position:[q.x,0,q.z],rotation:[0,q.rotationY,0],children:[A("mesh",{position:[0,h,0],receiveShadow:!0,castShadow:!0,children:[y("boxGeometry",{args:[q.platformHalfWidth*2,I,q.platformHalfDepth*2]}),y("meshStandardMaterial",{color:"#3A434D",roughness:.93,metalness:.03,bumpMap:s.graniteBump,bumpScale:.04,wireframe:t})]}),A("mesh",{position:[0,-2.18+.02,0],receiveShadow:!0,children:[y("boxGeometry",{args:[q.platformHalfWidth*2+.28,.38,q.platformHalfDepth*2+.28]}),y("meshStandardMaterial",{color:"#2A333D",roughness:.95,bumpMap:s.graniteBump,bumpScale:.05,wireframe:t})]}),A("mesh",{position:[0,q.platformTopY-.045,0],receiveShadow:!0,castShadow:!0,children:[y("boxGeometry",{args:[q.platformHalfWidth*2+.14,.09,q.platformHalfDepth*2+.14]}),y("meshStandardMaterial",{color:"#4B5560",roughness:.86,metalness:.04,bumpMap:s.graniteBump,bumpScale:.03,wireframe:t})]}),A("mesh",{position:[q.platformHalfWidth+.18,q.platformTopY-.12,.08],receiveShadow:!0,children:[y("boxGeometry",{args:[.42,.16,.92]}),y("meshStandardMaterial",{color:"#46505A",roughness:.88,bumpMap:s.graniteBump,bumpScale:.03,wireframe:t})]})]}),y("group",{name:"torii-stone-walkway",children:i.walkwaySlabs.map((f,x)=>A("group",{position:[f.x,f.y,f.z],rotation:[0,f.rotY,0],children:[y("mesh",{geometry:l.flagstone,scale:[f.width,f.thickness,f.depth],receiveShadow:!0,castShadow:!0,children:y("meshStandardMaterial",{color:x%2===0?"#4B555F":"#434D57",roughness:.88,metalness:.03,bumpMap:s.graniteBump,bumpScale:.03,wireframe:t})}),A("mesh",{position:[0,-f.thickness*.9,0],receiveShadow:!0,children:[y("boxGeometry",{args:[f.width*.88,f.thickness*1.4,f.depth*.88]}),y("meshStandardMaterial",{color:"#2D3640",roughness:.95,wireframe:t})]})]},x))}),A("group",{name:"sanctuary-torii-gate",position:[q.x,q.platformTopY,q.z],rotation:[0,q.rotationY,0],scale:[1,1,1],children:[[-.82,.82].map((f,x)=>A("group",{position:[f,0,0],children:[s.contactShadowMap&&!t&&A("mesh",{position:[0,.008,0],rotation:[-Math.PI/2,0,0],renderOrder:2,children:[y("planeGeometry",{args:[.72,.72]}),y("meshBasicMaterial",{map:s.contactShadowMap,transparent:!0,depthWrite:!1,opacity:.58})]}),A("mesh",{position:[0,.055,0],castShadow:!0,receiveShadow:!0,children:[y("boxGeometry",{args:[.36,.11,.36]}),y("meshStandardMaterial",{color:"#323B45",roughness:.92,bumpMap:s.graniteBump,bumpScale:.03,wireframe:t})]}),A("mesh",{position:[0,.25,0],castShadow:!0,receiveShadow:!0,children:[y("cylinderGeometry",{args:[.112,.142,.32,16]}),y("meshStandardMaterial",{color:"#262E38",roughness:.88,metalness:.06,bumpMap:s.graniteBump,bumpScale:.025,wireframe:t})]}),A("mesh",{position:[x===0?.038:-.038,1.24,0],rotation:[0,0,x===0?-.034:.034],castShadow:!0,receiveShadow:!0,children:[y("cylinderGeometry",{args:[.076,.098,1.94,18]}),y("meshStandardMaterial",{color:s.vermilionWoodMap?"#ffffff":"#9C3E35",map:s.vermilionWoodMap,bumpMap:s.vermilionBump,bumpScale:.018,roughness:.72,metalness:.04,wireframe:t})]}),A("mesh",{position:[x===0?.068:-.068,2.13,0],castShadow:!0,children:[y("cylinderGeometry",{args:[.096,.096,.075,16]}),y("meshStandardMaterial",{color:"#222933",roughness:.48,metalness:.18,wireframe:t})]})]},x)),A("mesh",{position:[0,1.76,0],castShadow:!0,receiveShadow:!0,children:[y("boxGeometry",{args:[2.38,.115,.135]}),y("meshStandardMaterial",{color:s.vermilionWoodMap?"#ffffff":"#923830",map:s.vermilionWoodMap,bumpMap:s.vermilionBump,bumpScale:.015,roughness:.76,metalness:.04,wireframe:t})]}),[-.76,.76].map((f,x)=>A("mesh",{position:[f,1.76,0],castShadow:!0,children:[y("boxGeometry",{args:[.17,.165,.175]}),y("meshStandardMaterial",{color:"#232A34",roughness:.58,metalness:.12,wireframe:t})]},x)),y("mesh",{position:[0,2.12,0],geometry:l.shimaki,castShadow:!0,receiveShadow:!0,children:y("meshStandardMaterial",{color:s.vermilionWoodMap?"#ffffff":"#9B3E35",map:s.vermilionWoodMap,bumpMap:s.vermilionBump,bumpScale:.015,roughness:.72,metalness:.05,wireframe:t})}),y("mesh",{position:[0,2.16,0],geometry:l.kasagi,castShadow:!0,receiveShadow:!0,children:y("meshStandardMaterial",{color:s.vermilionWoodMap?"#ffffff":"#A24238",map:s.vermilionWoodMap,bumpMap:s.vermilionBump,bumpScale:.016,roughness:.68,metalness:.06,wireframe:t})}),y("mesh",{position:[0,2.16,0],geometry:l.kasagiCap,castShadow:!0,children:y("meshStandardMaterial",{color:"#1F2732",roughness:.44,metalness:.22,wireframe:t})}),A("mesh",{position:[0,1.96,0],castShadow:!0,children:[y("boxGeometry",{args:[.115,.35,.115]}),y("meshStandardMaterial",{color:"#83322B",roughness:.8,wireframe:t})]}),A("mesh",{position:[0,1.96,.035],castShadow:!0,children:[y("boxGeometry",{args:[.26,.35,.065]}),y("meshStandardMaterial",{color:"#212832",roughness:.5,metalness:.18,wireframe:t})]}),A("mesh",{position:[0,1.96,.07],children:[y("boxGeometry",{args:[.21,.29,.012]}),y("meshStandardMaterial",{color:"#8C744A",roughness:.45,metalness:.42,wireframe:t})]}),A("mesh",{position:[0,1.96,.078],children:[y("boxGeometry",{args:[.17,.24,.008]}),y("meshStandardMaterial",{color:"#1D232C",roughness:.68,metalness:.12,wireframe:t})]})]})]}),A("group",{name:"shoreline-stone-lantern-complex",position:[j.x,0,j.z],children:[A("mesh",{position:[0,g,0],castShadow:!0,receiveShadow:!0,children:[y("cylinderGeometry",{args:[.52,.72,T,8]}),y("meshStandardMaterial",{color:"#353F4B",roughness:.93,metalness:.03,bumpMap:s.graniteBump,bumpScale:.045,wireframe:t})]}),A("mesh",{position:[0,i.lanternPadTopY-.04,0],castShadow:!0,receiveShadow:!0,children:[y("cylinderGeometry",{args:[.46,.5,.08,8]}),y("meshStandardMaterial",{color:"#47525E",roughness:.86,metalness:.04,bumpMap:s.graniteBump,bumpScale:.03,wireframe:t})]}),s.contactShadowMap&&!t&&A("mesh",{position:[0,i.lanternPadTopY+.006,0],rotation:[-Math.PI/2,0,0],renderOrder:2,children:[y("planeGeometry",{args:[.88,.88]}),y("meshBasicMaterial",{map:s.contactShadowMap,transparent:!0,depthWrite:!1,opacity:.55})]}),A("group",{name:"granite-toro-lantern",position:[0,i.lanternPadTopY,0],scale:[.95,.95,.95],children:[A("mesh",{position:[0,.09,0],castShadow:!0,receiveShadow:!0,children:[y("cylinderGeometry",{args:[.25,.33,.18,6]}),y("meshStandardMaterial",{color:"#434E5B",roughness:.92,bumpMap:s.graniteBump,bumpScale:.035,wireframe:t})]}),A("mesh",{position:[0,.205,0],castShadow:!0,children:[y("cylinderGeometry",{args:[.16,.23,.07,6]}),y("meshStandardMaterial",{color:"#4C5866",roughness:.9,bumpMap:s.graniteBump,bumpScale:.03,wireframe:t})]}),A("mesh",{position:[0,.56,0],castShadow:!0,receiveShadow:!0,children:[y("cylinderGeometry",{args:[.098,.128,.66,12]}),y("meshStandardMaterial",{color:"#4B5664",roughness:.89,bumpMap:s.graniteBump,bumpScale:.035,wireframe:t})]}),A("mesh",{position:[0,.56,0],children:[y("cylinderGeometry",{args:[.124,.124,.045,12]}),y("meshStandardMaterial",{color:"#3E4956",roughness:.9,wireframe:t})]}),A("mesh",{position:[0,.94,0],castShadow:!0,receiveShadow:!0,children:[y("cylinderGeometry",{args:[.29,.155,.15,6]}),y("meshStandardMaterial",{color:"#414D5A",roughness:.9,bumpMap:s.graniteBump,bumpScale:.032,wireframe:t})]}),A("mesh",{position:[0,1.16,0],children:[y("cylinderGeometry",{args:[.132,.132,.28,6]}),y("meshStandardMaterial",{ref:n,color:"#FFE6BC",emissive:"#F4BA6F",emissiveIntensity:1.45,roughness:.38,wireframe:t})]}),[0,1,2,3,4,5].map(f=>{let x=f/6*Math.PI*2+Math.PI/6;return A("mesh",{position:[Math.cos(x)*.165,1.16,Math.sin(x)*.165],castShadow:!0,children:[y("boxGeometry",{args:[.038,.31,.038]}),y("meshStandardMaterial",{color:"#384350",roughness:.92,bumpMap:s.graniteBump,bumpScale:.025,wireframe:t})]},f)}),c&&!t&&A("mesh",{position:[0,1.16,.24],renderOrder:4,children:[y("planeGeometry",{args:[1.38,1.38]}),y("meshBasicMaterial",{ref:d,map:c,transparent:!0,depthWrite:!1,blending:z.AdditiveBlending,opacity:.48})]}),y("mesh",{position:[0,1.31,0],geometry:l.lanternRoof,castShadow:!0,receiveShadow:!0,children:y("meshStandardMaterial",{color:"#394451",roughness:.86,bumpMap:s.graniteBump,bumpScale:.035,wireframe:t})}),A("mesh",{position:[0,1.66,0],castShadow:!0,children:[y("coneGeometry",{args:[.072,.155,6]}),y("meshStandardMaterial",{color:"#465260",roughness:.85,bumpMap:s.graniteBump,bumpScale:.025,wireframe:t})]})]})]})]})}import{useEffect as Ia,useMemo as Pe,useRef as Ie}from"./ol-vendor-react-19.js";import{useFrame as ko}from"./ol-vendor-r3f-9.js";import*as m from"./ol-vendor-three-186.js";import{jsx as ce,jsxs as ze}from"./ol-vendor-react-19.js";function Oe(e,a,t,r,o,s=.04,u=1){let n=e.computeFrenetFrames(a,!1),d=t+1,p=(a+1)*d,i=new Float32Array(p*3),l=new Float32Array(p*3),c=new Float32Array(p*2),S=[],I=new m.Vector3,h=new m.Vector3;for(let T=0;T<=a;T++){let g=T/a;e.getPointAt(g,I);let f=n.normals[T],x=n.binormals[T],C=m.MathUtils.lerp(r,o,Math.pow(g,.78)),L=g<.16?Math.pow(1-g/.16,2)*r*.22:0,b=C+L;for(let w=0;w<=t;w++){let R=w/t,M=R*Math.PI*2,P=Math.sin(M),D=-Math.cos(M),E=1+Math.sin(M*3+g*9+u)*s,B=b*E;h.x=D*f.x+P*x.x,h.y=D*f.y+P*x.y,h.z=D*f.z+P*x.z,h.normalize();let O=T*d+w;i[O*3]=I.x+B*h.x,i[O*3+1]=I.y+B*h.y,i[O*3+2]=I.z+B*h.z,l[O*3]=h.x,l[O*3+1]=h.y,l[O*3+2]=h.z,c[O*2]=R,c[O*2+1]=g*2.5}}for(let T=0;T<a;T++)for(let g=0;g<t;g++){let f=T*d+g,x=(T+1)*d+g,C=(T+1)*d+(g+1),L=T*d+(g+1);S.push(f,x,L,x,C,L)}let v=new m.BufferGeometry;return v.setAttribute("position",new m.BufferAttribute(i,3)),v.setAttribute("normal",new m.BufferAttribute(l,3)),v.setAttribute("uv",new m.BufferAttribute(c,2)),v.setIndex(S),v}function Ao(){let e=new m.Shape,a=5;for(let o=0;o<a;o++){let s=o/a*Math.PI*2,u=(o+.5)/a*Math.PI*2,n=(o+1)/a*Math.PI*2,d=.145,p=.048,i=Math.cos(s)*p,l=Math.sin(s)*p;o===0&&e.moveTo(i,l),e.quadraticCurveTo(Math.cos(s+.28)*d,Math.sin(s+.28)*d,Math.cos(u)*(d*.92),Math.sin(u)*(d*.92)),e.quadraticCurveTo(Math.cos(n-.28)*d,Math.sin(n-.28)*d,Math.cos(n)*p,Math.sin(n)*p)}e.closePath();let t=new m.ShapeGeometry(e,4),r=t.attributes.position;for(let o=0;o<r.count;o++){let s=r.getX(o),u=r.getY(o);r.setZ(o,(s*s+u*u)*1.65)}return t.computeVertexNormals(),t}function Bo(){let e=new m.Shape;return e.moveTo(0,0),e.quadraticCurveTo(.055,.18,.015,.44),e.quadraticCurveTo(-.045,.2,0,0),new m.ShapeGeometry(e,5)}function gt(e,a,t,r,o,s){let u=[];for(let n=0;n<a;n++){let d=Math.pow(o(),.78),p=m.MathUtils.clamp(t+d*(1-t),.15,1),i=e.getPoint(p),l=r*(.45+o()*.85),c=o()*Math.PI*2,S=(o()-.5)*r*1.15;u.push({pos:new m.Vector3(i.x+Math.cos(c)*l,i.y+Math.sin(c)*l*.78,i.z+S),rot:new m.Euler((o()-.5)*1.15,(o()-.5)*1.15,o()*Math.PI*2),scale:.75+o()*.92,color:s[Math.floor(o()*s.length)].clone()})}return u}function Ct({blossoms:e,geometry:a,material:t}){let r=Ie(null);return Ia(()=>{let o=r.current;if(!o)return;let s=new m.Object3D;for(let u=0;u<e.length;u++){let n=e[u];s.position.copy(n.pos),s.rotation.copy(n.rot),s.scale.setScalar(n.scale),s.updateMatrix(),o.setMatrixAt(u,s.matrix),o.setColorAt(u,n.color)}o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.computeBoundingSphere()},[e]),e.length===0?null:ce("instancedMesh",{ref:r,args:[a,t,e.length],frustumCulled:!1})}var ke=new m.Vector3;function It({enableMotion:e,wireframe:a,cyclePaletteRef:t,textures:r,blossomEmittersRef:o}){let s=Ie(null),u=Ie([]),n=Ie({}),d=Ie({}),p=Ie(null),i=Ie(null),l=Ie(0),c=Pe(()=>{let C=$(we.x,we.z),L=6.95,b=-2.35,w=$(L,b);return{trunkX:we.x,trunkY:C-.32,trunkZ:we.z,bambooX:L,bambooY:w-.16,bambooZ:b}},[]),S=Pe(()=>Ao(),[]),I=Pe(()=>Bo(),[]),h=Pe(()=>new m.MeshStandardMaterial({color:"#2A252B",roughness:.92,metalness:.02,bumpMap:r.barkBump,bumpScale:.032}),[r.barkBump]),v=Pe(()=>new m.MeshStandardMaterial({color:"#ffffff",emissive:new m.Color("#E9C8D0"),emissiveIntensity:.44,roughness:.68,metalness:0,transparent:!0,opacity:.94,side:m.DoubleSide,fog:!1}),[]),T=Ie(null),g=Ie(null);Ia(()=>{T.current=h,g.current=v,T.current&&(T.current.wireframe=a),g.current&&(g.current.wireframe=a)},[a,h,v]);let f=Pe(()=>{let C=ne(202607),L=[new m.Color("#FAF0F2"),new m.Color("#F6DFE4"),new m.Color("#EFCAD4"),new m.Color("#E6B6C4"),new m.Color("#FDEFF0")],b=new m.CatmullRomCurve3([new m.Vector3(0,0,0),new m.Vector3(-.16,1.35,.06),new m.Vector3(-.4,2.65,.1),new m.Vector3(-.82,3.95,.04),new m.Vector3(-1.42,4.95,-.05)]),w=Oe(b,24,10,.36,.145,.06,1.3),M=[new m.CatmullRomCurve3([new m.Vector3(-.12,.72,.04),new m.Vector3(-.5,.25,.22),new m.Vector3(-.98,-.25,.32)]),new m.CatmullRomCurve3([new m.Vector3(.05,.65,-.1),new m.Vector3(-.24,.2,-.45),new m.Vector3(-.6,-.28,-.78)])].map((E,B)=>Oe(E,10,7,.17,.05,.05,B+4.2)),D=[{id:"primary-hero",tOnTrunk:.86,phase:.35,rStart:.135,rEnd:.042,points:[new m.Vector3(0,0,0),new m.Vector3(-1.15,.38,.16),new m.Vector3(-2.35,.3,.24),new m.Vector3(-3.45,.05,.18),new m.Vector3(-4.25,-.08,.08)],secondaries:[{t:.26,phase:1.1,rStart:.068,rEnd:.02,pts:[new m.Vector3(0,0,0),new m.Vector3(-.55,.44,.14),new m.Vector3(-1.25,.62,.18),new m.Vector3(-1.82,.54,.1)],twigs:[{t:.45,phase:2.2,pts:[new m.Vector3(0,0,0),new m.Vector3(-.28,.24,.08),new m.Vector3(-.58,.32,.05)]},{t:.82,phase:3.7,pts:[new m.Vector3(0,0,0),new m.Vector3(-.34,-.08,.1),new m.Vector3(-.68,-.14,.04)]}]},{t:.54,phase:2.35,rStart:.056,rEnd:.017,pts:[new m.Vector3(0,0,0),new m.Vector3(-.46,-.38,.16),new m.Vector3(-1.02,-.66,.12),new m.Vector3(-1.5,-.78,.04)],twigs:[{t:.52,phase:.9,pts:[new m.Vector3(0,0,0),new m.Vector3(-.32,-.18,.1),new m.Vector3(-.62,-.26,.06)]},{t:.88,phase:4.1,pts:[new m.Vector3(0,0,0),new m.Vector3(-.3,-.12,-.06),new m.Vector3(-.56,-.22,-.08)]}]},{t:.78,phase:3.4,rStart:.044,rEnd:.014,pts:[new m.Vector3(0,0,0),new m.Vector3(-.44,.22,.08),new m.Vector3(-.98,.26,.02)],twigs:[{t:.65,phase:1.75,pts:[new m.Vector3(0,0,0),new m.Vector3(-.34,.14,.06),new m.Vector3(-.62,.12,.03)]},{t:.95,phase:5,pts:[new m.Vector3(0,0,0),new m.Vector3(-.32,-.09,.05),new m.Vector3(-.58,-.16,.01)]}]}]},{id:"primary-crown",tOnTrunk:.98,phase:1.6,rStart:.115,rEnd:.032,points:[new m.Vector3(0,0,0),new m.Vector3(-.85,.56,-.06),new m.Vector3(-1.95,.74,-.08),new m.Vector3(-2.95,.62,-.12)],secondaries:[{t:.35,phase:.55,rStart:.054,rEnd:.016,pts:[new m.Vector3(0,0,0),new m.Vector3(-.45,.36,.08),new m.Vector3(-1.05,.48,.1)],twigs:[{t:.7,phase:2.9,pts:[new m.Vector3(0,0,0),new m.Vector3(-.34,.18,.06),new m.Vector3(-.64,.22,.04)]}]},{t:.72,phase:2.85,rStart:.046,rEnd:.014,pts:[new m.Vector3(0,0,0),new m.Vector3(-.52,-.12,.12),new m.Vector3(-1.12,-.26,.14)],twigs:[{t:.6,phase:4.4,pts:[new m.Vector3(0,0,0),new m.Vector3(-.32,-.14,.08),new m.Vector3(-.62,-.22,.04)]},{t:.92,phase:1.2,pts:[new m.Vector3(0,0,0),new m.Vector3(-.28,.08,-.04),new m.Vector3(-.54,.06,-.06)]}]}]},{id:"primary-lower",tOnTrunk:.66,phase:2.9,rStart:.095,rEnd:.026,points:[new m.Vector3(0,0,0),new m.Vector3(-.82,.12,.22),new m.Vector3(-1.68,-.16,.28),new m.Vector3(-2.38,-.48,.22)],secondaries:[{t:.42,phase:1.85,rStart:.048,rEnd:.014,pts:[new m.Vector3(0,0,0),new m.Vector3(-.42,-.22,.16),new m.Vector3(-.88,-.44,.14)],twigs:[{t:.72,phase:3.1,pts:[new m.Vector3(0,0,0),new m.Vector3(-.28,-.16,.08),new m.Vector3(-.52,-.26,.04)]}]},{t:.78,phase:4.2,rStart:.038,rEnd:.012,pts:[new m.Vector3(0,0,0),new m.Vector3(-.44,.08,.08),new m.Vector3(-.88,-.04,.04)],twigs:[{t:.75,phase:.7,pts:[new m.Vector3(0,0,0),new m.Vector3(-.28,-.12,.06),new m.Vector3(-.54,-.2,.02)]}]}]}].map((E,B)=>{let O=b.getPoint(E.tOnTrunk),H=new m.CatmullRomCurve3(E.points),X=Oe(H,20,8,E.rStart,E.rEnd,.05,B*3.1+2),ee=E.secondaries.map((ae,G)=>{let U=H.getPoint(ae.t),te=new m.CatmullRomCurve3(ae.pts),ue=Oe(te,14,7,ae.rStart,ae.rEnd,.04,B*7+G*2.3),F=gt(te,12,.28,.28,C,L),me=ae.twigs.map((ye,he)=>{let xe=te.getPoint(ye.t),Fe=new m.CatmullRomCurve3(ye.pts),Ta=Oe(Fe,8,5,ae.rEnd*.95,.007,.03,B*11+G*5+he),na=gt(Fe,15,.18,.26,C,L),ia=Fe.getPoint(.85);return{id:`${E.id}-s${G}-t${he}`,pivot:[xe.x,xe.y,xe.z],phase:ye.phase,geometry:Ta,blossoms:na,emitterLocalPos:ia}});return{id:`${E.id}-s${G}`,pivot:[U.x,U.y,U.z],phase:ae.phase,geometry:ue,blossoms:F,twigs:me}});return{id:E.id,pivot:[O.x,O.y,O.z],phase:E.phase,geometry:X,secondaryBranches:ee}});return{trunkGeo:w,rootGeos:M,primaryBranches:D}},[]),x=Pe(()=>{let C=[{pts:[new m.Vector3(0,0,0),new m.Vector3(-.08,1.05,.04),new m.Vector3(-.24,2.2,.05),new m.Vector3(-.48,3.25,.02)],radius:.025},{pts:[new m.Vector3(.38,0,-.14),new m.Vector3(.32,1.15,-.1),new m.Vector3(.18,2.35,-.08),new m.Vector3(-.04,3.45,-.05)],radius:.021}],L=ne(5512),b=C.map(M=>new m.CatmullRomCurve3(M.pts)),w=b.map((M,P)=>Oe(M,16,7,C[P].radius,C[P].radius*.45,.02,P+1)),R=[];return b.forEach(M=>{for(let P=0;P<10;P++){let D=.36+P/10*.6,E=M.getPoint(D),B=P%2===0?1:-1;R.push({pos:E.clone(),rot:new m.Euler((L()-.5)*.25,(L()-.5)*.35,B*(1.2+L()*.65)),scale:.68+L()*.5})}}),{geos:w,leaves:R}},[]);return Ia(()=>{let C=i.current;if(!C)return;let L=new m.Object3D;x.leaves.forEach((b,w)=>{L.position.copy(b.pos),L.rotation.copy(b.rot),L.scale.setScalar(b.scale),L.updateMatrix(),C.setMatrixAt(w,L.matrix)}),C.instanceMatrix.needsUpdate=!0,C.computeBoundingSphere()},[x]),Ia(()=>()=>{f.trunkGeo.dispose(),f.rootGeos.forEach(C=>C.dispose()),f.primaryBranches.forEach(C=>{C.geometry.dispose(),C.secondaryBranches.forEach(L=>{L.geometry.dispose(),L.twigs.forEach(b=>b.geometry.dispose())})}),x.geos.forEach(C=>C.dispose()),S.dispose(),I.dispose(),h.dispose(),v.dispose()},[f,x,S,I,h,v]),ko((C,L)=>{let b=Math.min(L,.1);e&&(l.current+=b);let w=l.current;if(s.current){let E=e?Ze("trunk",w,.2,c.trunkX):{rotX:0,rotY:0,rotZ:0};s.current.rotation.set(E.rotX,E.rotY,E.rotZ)}let R=0,M=o.current;if(f.primaryBranches.forEach((E,B)=>{let O=u.current[B];if(O){let H=e?Ze("primary",w,E.phase,c.trunkX-1.5):{rotX:0,rotY:0,rotZ:0};O.rotation.set(H.rotX,H.rotY,H.rotZ)}E.secondaryBranches.forEach(H=>{let X=n.current[H.id];if(X){let ee=e?Ze("secondary",w,H.phase,c.trunkX-2.6):{rotX:0,rotY:0,rotZ:0};X.rotation.set(ee.rotX,ee.rotY,ee.rotZ)}H.twigs.forEach(ee=>{let ae=d.current[ee.id];if(ae){let G=e?Ze("twig",w,ee.phase,c.trunkX-3.4):{rotX:0,rotY:0,rotZ:0};ae.rotation.set(G.rotX,G.rotY,G.rotZ),M&&(ae.updateWorldMatrix(!0,!1),ke.copy(ee.emitterLocalPos).applyMatrix4(ae.matrixWorld),M[R]?(M[R].x=ke.x,M[R].y=ke.y,M[R].z=ke.z):M.push({x:ke.x,y:ke.y,z:ke.z}),R++)}})})}),p.current){let E=qe(w,c.bambooX,c.bambooY+1.2,c.bambooZ),B=e?.015+E.gust*.025+Math.sin(w*.95+1.1)*.018:0;p.current.rotation.z=B}let P=t.current,D=g.current;P&&D&&(D.emissive.setRGB(P.blossomEmissive.r,P.blossomEmissive.g,P.blossomEmissive.b),D.emissiveIntensity=P.blossomEmissiveIntensity)}),ze("group",{name:"botanical-layer",children:[ze("group",{ref:s,name:"rooted-sakura-tree",position:[c.trunkX,c.trunkY,c.trunkZ],children:[ce("mesh",{geometry:f.trunkGeo,material:h,castShadow:!0,receiveShadow:!0}),f.rootGeos.map((C,L)=>ce("mesh",{geometry:C,material:h,receiveShadow:!0},L)),f.primaryBranches.map((C,L)=>ze("group",{name:C.id,position:C.pivot,ref:b=>{u.current[L]=b},children:[ce("mesh",{geometry:C.geometry,material:h,castShadow:!0}),C.secondaryBranches.map(b=>ze("group",{name:b.id,position:b.pivot,ref:w=>{n.current[b.id]=w},children:[ce("mesh",{geometry:b.geometry,material:h}),ce(Ct,{blossoms:b.blossoms,geometry:S,material:v}),b.twigs.map(w=>ze("group",{name:w.id,position:w.pivot,ref:R=>{d.current[w.id]=R},children:[ce("mesh",{geometry:w.geometry,material:h}),ce(Ct,{blossoms:w.blossoms,geometry:S,material:v})]},w.id))]},b.id))]},C.id))]}),ze("group",{ref:p,name:"foreground-bamboo-grove",position:[c.bambooX,c.bambooY,c.bambooZ],children:[x.geos.map((C,L)=>ce("mesh",{geometry:C,children:ce("meshStandardMaterial",{color:"#18252E",roughness:.86,wireframe:a})},L)),ce("instancedMesh",{ref:i,args:[I,void 0,x.leaves.length],frustumCulled:!1,children:ce("meshStandardMaterial",{color:"#1D2E35",roughness:.88,side:m.DoubleSide,wireframe:a})})]})]})}import{useEffect as za,useMemo as ba,useRef as Be}from"./ol-vendor-react-19.js";import{useFrame as Fo}from"./ol-vendor-r3f-9.js";import*as re from"./ol-vendor-three-186.js";var Ae={minX:-10.5,maxX:9.8,minZ:-9.5,maxZ:4.5},Do=-3.85,St=[{x:5.8,y:3.1,z:-1.4},{x:4.6,y:2.8,z:-1.3},{x:3.4,y:2.5,z:-1.25},{x:5.2,y:2.2,z:-1.45},{x:4.1,y:1.9,z:-1.35}];function Ge(e){let a=Math.sin(e*12.9898+78.233)*43758.5453;return a-Math.floor(a)}function Sa(e,a,t){let r=e.length>0?e:St,o=(a%r.length+r.length)%r.length,s=r[o],u=Ge(t+1.1),n=Ge(t+2.3),d=Ge(t+3.7),p=Ge(t+5.1),i=Ge(t+7.9),l=Ge(t+11.3),c=.72+p*.56;return{state:"falling",x:s.x+(u-.5)*.42,y:s.y+(n-.5)*.28,z:s.z+(d-.5)*.36,vx:de.x*(.14+p*.16),vy:-(.12+i*.14),vz:de.z*(.04+l*.08)-(d-.35)*.12,rotX:u*Math.PI*2,rotY:n*Math.PI*2,rotZ:d*Math.PI*2,rotSpeedX:(p-.5)*1.9,rotSpeedY:(i-.5)*1.6,rotSpeedZ:(l-.5)*1.4,scale:.62+i*.68,flutterPhase:u*Math.PI*2,flutterFreq:1.35+n*1.45,flutterAmp:.16+d*.22,surfaceAge:0,maxSurfaceLife:6.2+l*4.8,mass:c,emitterIndex:o}}function bt(e,a){let t=a.length>0?a:St,r=[];for(let o=0;o<e;o++){let s=o%t.length,u=Sa(t,s,o*17.31+3.1),n=o*.61%24,d=.1,p=0;for(;p<n;)u=Oa(u,d,p,t,o*31.7+p).petal,p+=d;r.push(u)}return r}function Oa(e,a,t,r,o){let s=Math.max(0,Math.min(a,.1));if(s===0)return{petal:e,rippleTriggered:null};let u=qe(t,e.x,e.y,e.z);if(e.state==="floating"){let R=e.surfaceAge+s,M=Math.sin(t*.45+e.flutterPhase)*.018,P=de.x*(.085+u.gust*.065),D=de.z*(.032+u.gust*.025)+M,E=e.x+P*s,B=e.z+D*s,O=Ne(E,B)<=.04,H=E<Do||E>Ae.maxX||B<Ae.minZ||B>Ae.maxZ;if(R>=e.maxSurfaceLife||O||H){let ae=e.emitterIndex+3;return{petal:Sa(r,ae,o),rippleTriggered:null}}let X=Pa(E,B,t,de.x,de.z),ee=Math.max(-2.18+.01,X+.013);return{petal:{...e,x:E,y:ee,z:B,rotX:-Math.PI*.5+Math.sin(t*1.15+e.flutterPhase)*.05,rotY:e.rotY+.11*s,rotZ:e.rotZ+.06*s,surfaceAge:R},rippleTriggered:null}}if(e.state==="grounded"){let R=e.surfaceAge+s;return R>=Math.min(2.8,e.maxSurfaceLife*.45)||u.gust>.78?{petal:Sa(r,e.emitterIndex+5,o),rippleTriggered:null}:{petal:{...e,surfaceAge:R},rippleTriggered:null}}let n=Math.sin(t*e.flutterFreq+e.flutterPhase)*e.flutterAmp,d=Math.cos(t*e.flutterFreq*.83+e.flutterPhase)*(e.flutterAmp*.65),p=Math.sin(t*e.flutterFreq*1.35+e.flutterPhase)*.08,i=u.vx*(.68/e.mass)+n,l=-(.3*e.mass)+u.vy*.72+p,c=u.vz*(.58/e.mass)+d-.06,S=1-Math.exp(-2.6*s),I=e.vx+(i-e.vx)*S,h=e.vy+(l-e.vy)*S,v=e.vz+(c-e.vz)*S,T=e.x+I*s,g=e.y+h*s,f=e.z+v*s;if(T<Ae.minX||T>Ae.maxX||f<Ae.minZ||f>Ae.maxZ)return{petal:Sa(r,e.emitterIndex+2,o),rippleTriggered:null};let x=$(T,f),C=-2.18-x,L=Pa(T,f,t,de.x,de.z),b=Math.max(-2.18+.011,L+.013);if(C>.03&&g<=b+.01)return{petal:{...e,state:"floating",x:T,y:b,z:f,vx:0,vy:0,vz:0,rotX:-Math.PI*.5,surfaceAge:0},rippleTriggered:{x:T,z:f}};if(x>=-2.18-.03&&g<=x+.025)return{petal:{...e,state:"grounded",x:T,y:x+.025,z:f,vx:0,vy:0,vz:0,rotX:-Math.PI*.48,surfaceAge:0},rippleTriggered:null};let w=1+u.gust*.65;return{petal:{...e,x:T,y:g,z:f,vx:I,vy:h,vz:v,rotX:e.rotX+e.rotSpeedX*w*s,rotY:e.rotY+e.rotSpeedY*w*s,rotZ:e.rotZ+e.rotSpeedZ*w*s},rippleTriggered:null}}import{jsx as je,jsxs as yt}from"./ol-vendor-react-19.js";var Ho=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,qo=`
  uniform float uTime;
  uniform float uSpeed;
  uniform float uSeed;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.05 + vec2(9.2, 4.1);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // Drift right-to-left (+uTime * uSpeed shifts texture coordinates rightward -> mist flows leftward with prevailing wind)
    vec2 uv = vec2(vUv.x * 3.4 + uTime * uSpeed + uSeed, vUv.y * 2.2 + uSeed * 0.37);
    float n1 = fbm(uv);
    float n2 = fbm(uv * 1.65 + vec2(uTime * uSpeed * 0.35, 2.3));
    float mist = mix(n1, n2, 0.45);

    float verticalMask = smoothstep(0.0, 0.38, vUv.y) * (1.0 - smoothstep(0.54, 1.0, vUv.y));
    float horizontalMask = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.86, 1.0, vUv.x));

    float alpha = smoothstep(0.34, 0.8, mist) * verticalMask * horizontalMask * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`,Ga=[{id:"mist-far-valley",position:[0,-.58,-19.6],size:[68,6.8],speed:.011,seed:1.7,opacity:.52,color:"#EFE3D7",depthFactor:.09,renderOrder:-7},{id:"mist-mid-valley",position:[0,-1.08,-14.9],size:[58,5.6],speed:.016,seed:5.3,opacity:.46,color:"#E0DAD3",depthFactor:.15,renderOrder:-5},{id:"mist-treeline-base",position:[0,-1.55,-10.4],size:[48,4.1],speed:.022,seed:9.1,opacity:.38,color:"#D5D8DC",depthFactor:.21,renderOrder:-3},{id:"mist-lake-surface",position:[-.8,-1.9,-6.9],size:[40,2.4],speed:.026,seed:14.4,opacity:.22,color:"#E4DFDA",depthFactor:.12,renderOrder:2}];function Oo(){let e=new re.Shape;e.moveTo(0,-.068),e.bezierCurveTo(.062,-.028,.072,.052,.018,.088),e.lineTo(0,.066),e.lineTo(-.018,.088),e.bezierCurveTo(-.072,.052,-.062,-.028,0,-.068);let a=new re.ShapeGeometry(e,5),t=a.attributes.position;for(let r=0;r<t.count;r++){let o=t.getX(r),s=t.getY(r);t.setZ(r,(o*o+s*s)*1.45)}return a.computeVertexNormals(),a}var Ua=42,Se=new re.Object3D;function wt({enableMotion:e,enableParallax:a,wireframe:t,pointerRef:r,cyclePaletteRef:o,blossomEmittersRef:s,waterRipplePoolRef:u}){let n=Be([]),d=Be([]),p=Be(null),i=Be(null),l=Be(0),c=Be(1),S=ba(()=>Ga.map(g=>({uTime:{value:0},uSpeed:{value:g.speed},uSeed:{value:g.seed},uOpacity:{value:g.opacity},uColor:{value:new re.Color(g.color)}})),[]),I=ba(()=>Oo(),[]),h=ba(()=>[{x:5.5,y:3.15,z:-1.45},{x:4.35,y:2.85,z:-1.35},{x:3.25,y:2.48,z:-1.3},{x:4.85,y:2.25,z:-1.4},{x:3.75,y:1.95,z:-1.32},{x:5.85,y:2.45,z:-1.5}],[]),v=ba(()=>{let g=ne(31415),f=[new re.Color("#FAEAEF"),new re.Color("#F3D3DB"),new re.Color("#ECC1CC"),new re.Color("#FDF5F6")],x=bt(Ua,h),C=Array.from({length:Ua},()=>f[Math.floor(g()*f.length)].clone());return{particles:x,colors:C}},[h]),T=Be([]);return za(()=>{T.current=v.particles.map(f=>({...f}));let g=p.current;g&&(T.current.forEach((f,x)=>{Se.position.set(f.x,f.y,f.z),Se.rotation.set(f.rotX,f.rotY,f.rotZ),Se.scale.setScalar(f.scale),Se.updateMatrix(),g.setMatrixAt(x,Se.matrix),g.setColorAt(x,v.colors[x])}),g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere())},[v]),za(()=>{d.current.forEach(g=>{g&&(g.wireframe=t)})},[t]),za(()=>()=>{I.dispose()},[I]),Fo((g,f)=>{let x=Math.min(f,.1);e&&(l.current+=x);let C=r.current??{x:0,y:0},L=o.current;Ga.forEach((R,M)=>{let P=d.current[M];P&&(P.uniforms.uTime.value=l.current,L&&(P.uniforms.uColor.value.setRGB(L.mistTint.r,L.mistTint.g,L.mistTint.b),P.uniforms.uOpacity.value=R.opacity*L.mistOpacityScale));let D=n.current[M];if(D){let E=He(C.x,C.y,R.depthFactor,a);D.position.x=oe(D.position.x,R.position[0]+E.x,3.8,f),D.position.y=oe(D.position.y,R.position[1]+E.y,3.8,f)}}),i.current&&L&&(i.current.emissive.setRGB(L.blossomEmissive.r,L.blossomEmissive.g,L.blossomEmissive.b),i.current.emissiveIntensity=L.blossomEmissiveIntensity*1.1);let b=u.current;b&&e&&lt(b,x);let w=p.current;if(w&&e){let R=s.current&&s.current.length>0?s.current:h,M=T.current;for(let P=0;P<M.length;P++){let D=Oa(M[P],x,l.current,R,c.current++*13.7+P),E=D.petal;M[P]=E,D.rippleTriggered&&b&&st(b,D.rippleTriggered.x,D.rippleTriggered.z,l.current,.72+(E.scale-.62)*.35);let B=E.scale;if(E.state==="floating"||E.state==="grounded"){let O=E.state==="floating"?E.maxSurfaceLife:Math.min(2.8,E.maxSurfaceLife*.45),H=re.MathUtils.clamp((E.surfaceAge-(O-1.25))/1.25,0,1);B=E.scale*(1-H*.88)}Se.position.set(E.x,E.y,E.z),Se.rotation.set(E.rotX,E.rotY,E.rotZ),Se.scale.setScalar(B),Se.updateMatrix(),w.setMatrixAt(P,Se.matrix)}w.instanceMatrix.needsUpdate=!0}}),yt("group",{name:"atmosphere-layer",children:[Ga.map((g,f)=>je("group",{name:g.id,position:g.position,ref:x=>{n.current[f]=x},children:yt("mesh",{renderOrder:g.renderOrder,children:[je("planeGeometry",{args:[g.size[0],g.size[1],16,4]}),je("shaderMaterial",{ref:x=>{d.current[f]=x},uniforms:S[f],vertexShader:Ho,fragmentShader:qo,transparent:!0,depthWrite:!1,wireframe:t})]})},g.id)),je("instancedMesh",{ref:p,name:"drifting-sakura-petals",args:[I,void 0,Ua],frustumCulled:!1,renderOrder:5,children:je("meshStandardMaterial",{ref:i,color:"#ffffff",emissive:"#EED0D8",emissiveIntensity:.48,roughness:.62,metalness:0,transparent:!0,opacity:.9,side:re.DoubleSide,fog:!1,wireframe:t})})]})}import{Fragment as Xo,jsx as J,jsxs as Et}from"./ol-vendor-react-19.js";var Ue={default:{pos:[ve.x,ve.y,ve.z],target:[Le.x,Le.y,Le.z]},torii:{pos:[.3,-.35,-.2],target:[3.2,-1.35,-5]},shore:{pos:[1.5,-.1,2.2],target:[4.6,-1.5,-2.5]},tree:{pos:[1.6,1.4,4.6],target:[5.6,.8,-1.6]}},ya=new Va.Vector3(Le.x,Le.y,Le.z);function Tt({enableMotion:e,enableParallax:a,wireframe:t,resetSignal:r,isSoftwareGl:o,pointerRef:s,initialCyclePhase:u=0,cycleDuration:n=30,cameraPreset:d="default",onReady:p}){let{gl:i,invalidate:l,size:c,get:S}=Uo(),I=c.height>c.width,h=I&&d==="default"?1.85:0,v=I&&d==="default"?48:38,T=le(0),g=le(0),f=le(fa(u)),x=le([]),C=le([]),L=le(ot());Ee(()=>{rt(L.current)},[]);let b=Rt(()=>{let G=o?1:Math.min(i.capabilities.getMaxAnisotropy(),8);return at(G)},[i,o]);Ee(()=>()=>{b.dispose()},[b]);let w=Rt(()=>{let G=$(j.x,j.z);return Math.max(G+.14,-2.18+.52)+1.16*.95},[]),R=le(null),M=le(null),P=le(null),D=le(null),E=le(null),B=le(null),O=le(null),H=Ue[d]??Ue.default,X=le(new Va.Vector3(H.target[0],H.target[1],H.target[2])),ee=le(!1),ae=le(!1);return Ee(()=>{g.current=0,f.current=fa(u),l()},[u,l]),Ee(()=>{let G=S().camera,U=Ue[d]??Ue.default;G.position.set(U.pos[0]+h,U.pos[1],U.pos[2]),X.current.set(U.target[0]+h,U.target[1],U.target[2]),G.lookAt(X.current),G.updateMatrixWorld(),l()},[d,h,S,l]),Ee(()=>{ae.current||(ae.current=!0,p?.())},[p]),Ee(()=>{if(r!==0&&(s.current&&(s.current.x=0,s.current.y=0),T.current=0,ee.current=!0,o)){let G=S().camera,U=Ue[d]??Ue.default;G.position.set(U.pos[0]+h,U.pos[1],U.pos[2]),X.current.set(U.target[0]+h,U.target[1],U.target[2]),G.lookAt(X.current),G.updateMatrixWorld(),ee.current=!1,l()}},[r,S,o,l,s,h,d]),Ee(()=>{l()},[e,a,t,l]),Ee(()=>{if(!o)return;let G=!1,U=0,te=()=>{if(G||!e)return;let ue=i.getContext();if(ue instanceof WebGL2RenderingContext){let F=ue.fenceSync(ue.SYNC_GPU_COMMANDS_COMPLETE,0);ue.flush();let me=()=>{if(G){F&&ue.deleteSync(F);return}(F?ue.getSyncParameter(F,ue.SYNC_STATUS):ue.SIGNALED)===ue.UNSIGNALED?U=window.setTimeout(me,8):(F&&ue.deleteSync(F),U=window.setTimeout(()=>{!G&&e&&(l(),te())},140))};U=window.setTimeout(me,8)}else U=window.setTimeout(()=>{!G&&e&&(l(),te())},160)};return l(),e&&te(),()=>{G=!0,window.clearTimeout(U)}},[o,e,i,l]),Go((G,U)=>{let te=Math.min(U,.1);e&&(T.current+=te,g.current+=te);let ue=et(g.current,n,u),F=fa(ue);if(f.current=F,R.current&&(R.current.color.setRGB(F.ambientColor.r,F.ambientColor.g,F.ambientColor.b),R.current.intensity=F.ambientIntensity),M.current&&(M.current.color.setRGB(F.hemiSkyColor.r,F.hemiSkyColor.g,F.hemiSkyColor.b),M.current.groundColor.setRGB(F.hemiGroundColor.r,F.hemiGroundColor.g,F.hemiGroundColor.b),M.current.intensity=F.hemiIntensity),P.current&&(P.current.color.setRGB(F.keyLightColor.r,F.keyLightColor.g,F.keyLightColor.b),P.current.intensity=F.keyLightIntensity),D.current&&(D.current.color.setRGB(F.fillLightColor.r,F.fillLightColor.g,F.fillLightColor.b),D.current.intensity=F.fillLightIntensity),E.current){let ye=.975+Math.sin(T.current*1.15)*.025;E.current.intensity=F.lanternPointIntensity*ye}B.current&&B.current.color.setRGB(F.fogColor.r,F.fogColor.g,F.fogColor.b),O.current&&O.current.setRGB(F.skyZenith.r,F.skyZenith.g,F.skyZenith.b);let me=G.camera;if(d==="default"){let ye=s.current??{x:0,y:0},he=Qa({pointerX:ye.x,pointerY:ye.y,enableParallax:a,enableMotion:e,elapsedTime:T.current}),xe=ee.current?7.5:3.6,Fe=he.x+h,Ta=he.lookAtX+h,na=oe(me.position.x,Fe,xe,te),ia=oe(me.position.y,he.y,xe,te),Gt=oe(me.position.z,he.z,xe,te);me.position.set(na,ia,Gt),X.current.x=oe(X.current.x,Ta,xe,te),X.current.y=oe(X.current.y,he.lookAtY,xe,te),X.current.z=oe(X.current.z,he.lookAtZ,xe,te),ya.copy(X.current),me.lookAt(ya),ee.current&&Math.abs(na-Fe)<.01&&Math.abs(ia-he.y)<.01&&(ee.current=!1)}else ya.copy(X.current),me.lookAt(ya)}),Et(Xo,{children:[J("color",{ref:O,attach:"background",args:["#1E2B3C"]}),J("fog",{ref:B,attach:"fog",args:["#BFC6CE",13.5,31]}),J(Vo,{makeDefault:!0,fov:v,near:.1,far:85,position:[H.pos[0]+h,H.pos[1],H.pos[2]]}),Et(Wo,{resolution:64,frames:1,children:[J(Wa,{form:"circle",intensity:2.2,color:"#FBE2C4",position:[8,4,-10],scale:8}),J(Wa,{form:"rect",intensity:.95,color:"#6C85A0",position:[-6,8,4],rotation:[Math.PI/2,0,0],scale:[18,12,1]}),J(Wa,{form:"rect",intensity:.5,color:"#3A4C60",position:[0,-6,0],rotation:[-Math.PI/2,0,0],scale:[20,20,1]})]}),J("ambientLight",{ref:R,color:"#9BB0C6",intensity:.34}),J("hemisphereLight",{ref:M,args:["#9CB0C4","#233040",.92]}),J("directionalLight",{ref:P,position:[10,6.8,-7.5],intensity:1.75,color:"#F9DAC0",castShadow:!o,"shadow-mapSize":[1024,1024],"shadow-camera-near":1,"shadow-camera-far":34,"shadow-camera-left":-10,"shadow-camera-right":10,"shadow-camera-top":8,"shadow-camera-bottom":-8,"shadow-bias":-5e-4,"shadow-normalBias":.025}),J("directionalLight",{ref:D,position:[-8,5,7],intensity:.48,color:"#9BB4CE"}),J("pointLight",{ref:E,position:[j.x,w,j.z],intensity:1.25,distance:4.2,decay:2,color:"#F6BE74"}),J(dt,{enableMotion:e,wireframe:t,cyclePaletteRef:f}),J(it,{enableParallax:a,wireframe:t,pointerRef:s,cyclePaletteRef:f}),J(mt,{enableMotion:e,wireframe:t,textures:b,shoreObstaclesRef:C}),J(xt,{enableMotion:e,wireframe:t,cyclePaletteRef:f,waterRipplePoolRef:L,shoreObstaclesRef:C,lanternLightY:w}),J(Lt,{enableMotion:e,enableParallax:a,wireframe:t,pointerRef:s,cyclePaletteRef:f,textures:b}),J(It,{enableMotion:e,wireframe:t,cyclePaletteRef:f,textures:b,blossomEmittersRef:x}),J(wt,{enableMotion:e,enableParallax:a,wireframe:t,pointerRef:s,cyclePaletteRef:f,blossomEmittersRef:x,waterRipplePoolRef:L}),!t&&J(No,{count:14,scale:[9.5,5.2,5.5],position:[3.8,.35,-3.5],size:1.35,speed:e?.13:0,opacity:.18,color:"#F7E4C8"})]})}import{jsx as $e,jsxs as Qo}from"./ol-vendor-react-19.js";var Jo=()=>()=>{},Xa=null;function jo(){return Xa===null&&(Xa=ja()),Xa}function $o(){return null}function Mt({className:e="",enableMotion:a=!0,enableParallax:t=!0,wireframe:r=!1,resetSignal:o=0,initialCyclePhase:s=0,cycleDuration:u=30,cameraPreset:n="default",onReady:d}){let p=Na(null),i=Na({x:0,y:0}),l=Na(null),c=Zo(Jo,jo,$o),[S,I]=vt(!1),[h,v]=vt(!1);_o(()=>{let g=x=>{if(!t)return;let C=x.clientX/Math.max(window.innerWidth,1)*2-1,L=-(x.clientY/Math.max(window.innerHeight,1)*2-1);i.current.x=Math.max(-1,Math.min(1,C)),i.current.y=Math.max(-1,Math.min(1,L)),l.current?.()},f=()=>{i.current.x=0,i.current.y=0,l.current?.()};return window.addEventListener("pointermove",g,{passive:!0}),window.addEventListener("pointerleave",f,{passive:!0}),()=>{window.removeEventListener("pointermove",g),window.removeEventListener("pointerleave",f)}},[t]);let T=Yo(()=>{v(!0),d?.()},[d]);return Qo("div",{ref:p,"data-testid":"japanese-scenic-canvas","data-ready":h?"true":"false","data-motion":a?"on":"off","data-parallax":t?"on":"off","data-wireframe":r?"on":"off",className:`relative w-full h-full overflow-hidden select-none bg-gradient-to-b from-[#1E2B3C] via-[#4C6178] to-[#D4CBC2] ${e}`,"aria-label":"Serene Japanese dawn landscape background",role:"img",children:[S&&$e("div",{className:"absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#1E2B3C] via-[#4D637A] to-[#D8CFC6] text-[#F4EFE6]/80 text-sm",children:$e("span",{children:"Restoring scenic background viewport\u2026"})}),c!==null&&!S&&$e(Ko,{shadows:!c,frameloop:c?"demand":"always",dpr:c?1:[1,2],gl:{antialias:!c,alpha:!1,powerPreference:"high-performance",toneMapping:wa.ACESFilmicToneMapping,toneMappingExposure:1.04,outputColorSpace:wa.SRGBColorSpace},onCreated:({gl:g,invalidate:f})=>{l.current=f;let x=g.domElement,C=b=>{b.preventDefault(),I(!0)},L=()=>{I(!1),f()};x.addEventListener("webglcontextlost",C,!1),x.addEventListener("webglcontextrestored",L,!1)},children:$e(Tt,{enableMotion:a,enableParallax:t,wireframe:r,resetSignal:o,initialCyclePhase:s,cycleDuration:u,cameraPreset:n,isSoftwareGl:c,pointerRef:i,onReady:T})}),$e("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A2533]/42 via-[#1A2533]/12 to-transparent"})]})}import{useEffect as mr}from"./ol-vendor-react-19.js";import{forwardRef as ar,createElement as tr}from"./ol-vendor-react-19.js";var Pt=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ra=(...e)=>e.filter((a,t,r)=>!!a&&a.trim()!==""&&r.indexOf(a)===t).join(" ").trim();import{forwardRef as er,createElement as At}from"./ol-vendor-react-19.js";var kt={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var Bt=er(({color:e="currentColor",size:a=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:s,iconNode:u,...n},d)=>At("svg",{ref:d,...kt,width:a,height:a,stroke:e,strokeWidth:r?Number(t)*24/Number(a):t,className:Ra("lucide",o),...n},[...u.map(([p,i])=>At(p,i)),...Array.isArray(s)?s:[s]]));var Y=(e,a)=>{let t=ar(({className:r,...o},s)=>tr(Bt,{ref:s,iconNode:a,className:Ra(`lucide-${Pt(e)}`,r),...o}));return t.displayName=`${e}`,t};var or=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Qe=Y("ChevronDown",or);var rr=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],ea=Y("ChevronUp",rr);var lr=[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]],Te=Y("Grid2x2",lr);var sr=[["rect",{width:"18",height:"7",x:"3",y:"3",rx:"1",key:"f1a2em"}],["rect",{width:"9",height:"7",x:"3",y:"14",rx:"1",key:"jqznyg"}],["rect",{width:"5",height:"7",x:"16",y:"14",rx:"1",key:"q5h2i8"}]],aa=Y("LayoutTemplate",sr);var ur=[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m19 9 3 3-3 3",key:"1mg7y2"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m5 9-3 3 3 3",key:"j64kie"}],["path",{d:"m9 5 3-3 3 3",key:"l8vdw6"}]],ta=Y("Move",ur);var dr=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],oa=Y("Pause",dr);var nr=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],ra=Y("Play",nr);var ir=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],la=Y("RotateCcw",ir);var fr=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],sa=Y("Volume2",fr);var cr=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],ua=Y("VolumeX",cr);import{Fragment as Dt,jsx as _,jsxs as be}from"./ol-vendor-react-19.js";function Ft({enableMotion:e,enableParallax:a,wireframe:t,showSafeArea:r,audioEnabled:o,collapsed:s,onToggleMotion:u,onToggleParallax:n,onToggleWireframe:d,onToggleSafeArea:p,onToggleAudio:i,onResetCamera:l,onToggleCollapsed:c}){mr(()=>{let I=h=>{h.target instanceof HTMLInputElement||h.target instanceof HTMLTextAreaElement||h.metaKey||h.ctrlKey||h.altKey||h.key.toLowerCase()==="h"&&c()};return window.addEventListener("keydown",I),()=>window.removeEventListener("keydown",I)},[c]);let S=I=>`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-md text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5BC] ${I?"bg-[#F4EFE6] text-[#1A2431]":"bg-[#212E3E]/90 text-[#DCE2E8] hover:bg-[#2C3C50] hover:text-[#F4EFE6]"}`;return be("aside",{"aria-label":"Scene debug controls",className:"fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center w-max max-w-[calc(100vw-1.5rem)]",children:[_("button",{type:"button",onClick:c,"aria-expanded":!s,"aria-label":s?"Show debug controls":"Hide debug controls",className:"inline-flex items-center gap-1.5 px-3 py-1.5 mb-1.5 rounded-md bg-[#16202C]/88 border border-[#F4EFE6]/16 text-[11px] font-medium text-[#E4DFD6] hover:bg-[#1E2B3A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5BC]",children:s?be(Dt,{children:[_(ea,{className:"w-3.5 h-3.5","aria-hidden":"true"}),_("span",{children:"Scene Controls"})]}):be(Dt,{children:[_(Qe,{className:"w-3.5 h-3.5","aria-hidden":"true"}),_("span",{children:"Hide Controls"})]})}),!s&&be("div",{role:"toolbar","aria-label":"Scenic background debug actions",className:"flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-lg bg-[#16202C]/90 border border-[#F4EFE6]/16 shadow-lg max-w-full",children:[be("button",{type:"button",onClick:u,"aria-pressed":e,className:S(e),children:[e?_(oa,{className:"w-3.5 h-3.5","aria-hidden":"true"}):_(ra,{className:"w-3.5 h-3.5","aria-hidden":"true"}),_("span",{children:"Motion"})]}),be("button",{type:"button",onClick:n,"aria-pressed":a,className:S(a),children:[_(ta,{className:"w-3.5 h-3.5","aria-hidden":"true"}),_("span",{children:"Parallax"})]}),be("button",{type:"button",onClick:d,"aria-pressed":t,className:S(t),children:[_(Te,{className:"w-3.5 h-3.5","aria-hidden":"true"}),_("span",{children:"Wireframe"})]}),be("button",{type:"button",onClick:p,"aria-pressed":r,className:S(r),children:[_(aa,{className:"w-3.5 h-3.5","aria-hidden":"true"}),_("span",{children:"Safe Area"})]}),be("button",{type:"button",onClick:i,"aria-pressed":o,className:S(o),children:[o?_(sa,{className:"w-3.5 h-3.5","aria-hidden":"true"}):_(ua,{className:"w-3.5 h-3.5","aria-hidden":"true"}),_("span",{children:"Audio"})]}),_("span",{"aria-hidden":"true",className:"hidden sm:block w-px h-5 bg-[#F4EFE6]/16 mx-0.5 shrink-0"}),be("button",{type:"button",onClick:l,className:"inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-md text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 bg-[#212E3E]/90 text-[#DCE2E8] hover:bg-[#2C3C50] hover:text-[#F4EFE6] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5BC]",children:[_(la,{className:"w-3.5 h-3.5","aria-hidden":"true"}),_("span",{children:"Reset Camera"})]})]})]})}import{jsx as se,jsxs as da}from"./ol-vendor-react-19.js";function Ht({visible:e}){return e?se("div",{"data-testid":"text-safe-area-overlay",className:"pointer-events-none fixed inset-0 z-10 flex items-center","aria-label":"Text-safe area composition guide",children:se("div",{className:"w-full h-full px-6 sm:px-10 lg:px-16 pt-12 pb-28 flex items-center",children:da("div",{className:"relative w-full max-w-xl lg:w-[46%] min-h-[280px] sm:min-h-[340px] border border-dashed border-[#F4EFE6]/45 rounded-md bg-[#16202C]/14 px-6 py-7 sm:px-9 sm:py-10 flex flex-col justify-between",children:[se("span",{"aria-hidden":"true",className:"absolute -top-px -left-px w-3.5 h-3.5 border-t-2 border-l-2 border-[#F4EFE6]/80"}),se("span",{"aria-hidden":"true",className:"absolute -top-px -right-px w-3.5 h-3.5 border-t-2 border-r-2 border-[#F4EFE6]/80"}),se("span",{"aria-hidden":"true",className:"absolute -bottom-px -left-px w-3.5 h-3.5 border-b-2 border-l-2 border-[#F4EFE6]/80"}),se("span",{"aria-hidden":"true",className:"absolute -bottom-px -right-px w-3.5 h-3.5 border-b-2 border-r-2 border-[#F4EFE6]/80"}),da("div",{className:"flex items-center gap-2 text-xs font-medium tracking-wide text-[#F4EFE6]/75",children:[se("span",{children:"Hero Text-Safe Area"}),se("span",{"aria-hidden":"true",children:"\xB7"}),se("span",{children:"Quiet Left-Center Field"})]}),da("div",{className:"my-6 space-y-4",children:[se("p",{className:"font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-[#F6F2EA]/88 [text-wrap:balance]",children:"Calm horizons crafted for focused stories"}),se("p",{className:"text-sm sm:text-base leading-relaxed text-[#E7E2D9]/78 max-w-md",children:"Reserved open sky and misty valley space keeps future hero headlines, supporting copy, and primary actions effortless to read."}),da("div",{className:"pt-2 flex items-center gap-4",children:[se("span",{className:"inline-flex items-center px-5 py-2.5 rounded-md border border-[#F4EFE6]/55 bg-[#F4EFE6]/12 text-xs sm:text-sm font-medium text-[#F6F2EA]",children:"Primary CTA Slot"}),se("span",{className:"text-xs sm:text-sm text-[#E7E2D9]/70 underline underline-offset-4",children:"Secondary Link Slot"})]})]}),da("div",{className:"flex items-center justify-between text-[11px] text-[#E7E2D9]/60",children:[se("span",{children:"Focal landmarks balanced to right third"}),se("span",{className:"hidden sm:inline tabular-nums",children:"Safe margin: 6% \u2013 52% X"})]})]})})}):null}var qt=[587.33,659.25,698.46,880,932.33,1174.66,1318.51,1760],pr=[{ratio:1,gain:1,decay:2.6},{ratio:2.756,gain:.36,decay:1.45},{ratio:5.404,gain:.14,decay:.72}];function hr(e){let a=Math.max(0,Math.min(.9999,e)),t=Math.floor(a*qt.length);return qt[t]}function Ot(e,a,t){let r=Math.max(0,Math.min(1,t));return Math.round(e+(a-e)*r)}var xr=.22,Ea=class{constructor(){this.ctx=null;this.masterGain=null;this.echoInput=null;this.breezeSource=null;this.breezeLfo=null;this.chimeTimer=null;this.birdTimer=null;this.running=!1}isRunning(){return this.running}start(){if(this.running||typeof window>"u")return;let a=window.AudioContext||window.webkitAudioContext;if(!a)return;this.ctx||(this.ctx=new a,this.buildMasterGraph(this.ctx)),this.ctx.state==="suspended"&&this.ctx.resume(),this.running=!0;let t=this.ctx.currentTime;this.masterGain&&(this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(this.masterGain.gain.value,t),this.masterGain.gain.linearRampToValueAtTime(xr,t+.85)),this.chimeTimer=window.setTimeout(()=>{this.running&&(this.triggerWindChimeCluster(),this.scheduleNextChime())},550),this.birdTimer=window.setTimeout(()=>{this.running&&(this.triggerBirdCall(),this.scheduleNextBird())},2400)}stop(){if(this.running&&(this.running=!1,this.chimeTimer!==null&&(window.clearTimeout(this.chimeTimer),this.chimeTimer=null),this.birdTimer!==null&&(window.clearTimeout(this.birdTimer),this.birdTimer=null),this.ctx&&this.masterGain)){let a=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(a),this.masterGain.gain.setValueAtTime(this.masterGain.gain.value,a),this.masterGain.gain.linearRampToValueAtTime(1e-4,a+.45);let t=this.ctx;window.setTimeout(()=>{!this.running&&t.state==="running"&&t.suspend()},520)}}dispose(){this.stop();try{this.breezeSource?.stop(),this.breezeLfo?.stop()}catch{}this.breezeSource=null,this.breezeLfo=null,this.ctx&&(this.ctx.close(),this.ctx=null),this.masterGain=null,this.echoInput=null}buildMasterGraph(a){let t=a.createGain();t.gain.setValueAtTime(1e-4,a.currentTime),t.connect(a.destination),this.masterGain=t;let r=a.createGain();r.gain.value=1;let o=a.createDelay(1.2);o.delayTime.value=.34;let s=a.createGain();s.gain.value=.32;let u=a.createBiquadFilter();u.type="lowpass",u.frequency.value=2600;let n=a.createGain();n.gain.value=.28,r.connect(t),r.connect(o),o.connect(u),u.connect(s),s.connect(o),u.connect(n),n.connect(t),this.echoInput=r;let d=a.sampleRate,p=d*4,i=a.createBuffer(1,p,d),l=i.getChannelData(0),c=0;for(let g=0;g<p;g++){let f=Math.random()*2-1;c=(c+.03*f)/1.03,l[g]=c*2.4}let S=a.createBufferSource();S.buffer=i,S.loop=!0;let I=a.createBiquadFilter();I.type="bandpass",I.frequency.value=340,I.Q.value=.9;let h=a.createGain();h.gain.value=.085;let v=a.createOscillator();v.type="sine",v.frequency.value=.09;let T=a.createGain();T.gain.value=120,v.connect(T),T.connect(I.frequency),S.connect(I),I.connect(h),h.connect(t),S.start(),v.start(),this.breezeSource=S,this.breezeLfo=v}scheduleNextChime(){if(!this.running)return;let a=Ot(2800,6400,Math.random());this.chimeTimer=window.setTimeout(()=>{this.running&&(this.triggerWindChimeCluster(),this.scheduleNextChime())},a)}scheduleNextBird(){if(!this.running)return;let a=Ot(5400,11800,Math.random());this.birdTimer=window.setTimeout(()=>{this.running&&(this.triggerBirdCall(),this.scheduleNextBird())},a)}triggerWindChimeCluster(){if(!this.ctx||!this.echoInput)return;let a=Math.random()<.45?2:1;for(let t=0;t<a;t++){let r=t*(.28+Math.random()*.34),o=hr(Math.random()),s=(Math.random()-.5)*.7;this.playSingleFurinChime(o,this.ctx.currentTime+r,s)}}playSingleFurinChime(a,t,r){if(!this.ctx||!this.echoInput)return;let o=this.ctx,s=o.createGain();if(s.gain.value=.14+Math.random()*.07,typeof o.createStereoPanner=="function"){let u=o.createStereoPanner();u.pan.setValueAtTime(r,t),s.connect(u),u.connect(this.echoInput)}else s.connect(this.echoInput);pr.forEach(({ratio:u,gain:n,decay:d})=>{let p=o.createOscillator(),i=o.createGain();p.type="sine",p.frequency.setValueAtTime(a*u,t),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+.012),i.gain.exponentialRampToValueAtTime(1e-4,t+d),p.connect(i),i.connect(s),p.start(t),p.stop(t+d+.05)})}triggerBirdCall(){!this.ctx||!this.echoInput||(Math.random()<.62?this.playUguisuWarblerCall(this.ctx.currentTime+.05):this.playDistantMountainChirp(this.ctx.currentTime+.05))}playUguisuWarblerCall(a){if(!this.ctx||!this.echoInput)return;let t=this.ctx,r=t.createGain();r.gain.value=.11;let o=t.createBiquadFilter();if(o.type="lowpass",o.frequency.value=3400,typeof t.createStereoPanner=="function"){let i=t.createStereoPanner();i.pan.setValueAtTime(-.45+Math.random()*.9,a),r.connect(o),o.connect(i),i.connect(this.echoInput)}else r.connect(o),o.connect(this.echoInput);let s=t.createOscillator(),u=t.createGain();s.type="sine";let n=1420+Math.random()*140;s.frequency.setValueAtTime(n,a),s.frequency.exponentialRampToValueAtTime(n*1.07,a+.48),u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(.65,a+.14),u.gain.exponentialRampToValueAtTime(1e-4,a+.52),s.connect(u),u.connect(r),s.start(a),s.stop(a+.56);let d=a+.72;[[0,n*1.32,.09],[.11,n*1.66,.11],[.24,n*1.44,.1],[.36,n*1.78,.16]].forEach(([i,l,c])=>{let S=t.createOscillator(),I=t.createGain();S.type="sine";let h=d+i;S.frequency.setValueAtTime(l*.96,h),S.frequency.exponentialRampToValueAtTime(l,h+c*.65),I.gain.setValueAtTime(1e-4,h),I.gain.linearRampToValueAtTime(.75,h+.025),I.gain.exponentialRampToValueAtTime(1e-4,h+c),S.connect(I),I.connect(r),S.start(h),S.stop(h+c+.03)})}playDistantMountainChirp(a){if(!this.ctx||!this.echoInput)return;let t=this.ctx,r=t.createGain();r.gain.value=.085,r.connect(this.echoInput);for(let o=0;o<2;o++){let s=a+o*.19,u=t.createOscillator(),n=t.createGain();u.type="sine";let d=2650+Math.random()*450;u.frequency.setValueAtTime(d,s),u.frequency.exponentialRampToValueAtTime(d*1.24,s+.075),u.frequency.exponentialRampToValueAtTime(d*.94,s+.13),n.gain.setValueAtTime(1e-4,s),n.gain.linearRampToValueAtTime(.7,s+.02),n.gain.exponentialRampToValueAtTime(1e-4,s+.14),u.connect(n),n.connect(r),u.start(s),u.stop(s+.17)}}};import{jsx as Za,jsxs as Er}from"./ol-vendor-react-19.js";var zt=()=>()=>{};function Cr(e){if(typeof window>"u")return()=>{};let a=window.matchMedia("(prefers-reduced-motion: reduce)");return a.addEventListener("change",e),()=>a.removeEventListener("change",e)}function Ir(){return typeof window>"u"?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Sr(){return!1}function br(){if(typeof window>"u")return 0;let e=new URLSearchParams(window.location.search).get("cyclePhase");if(!e)return 0;let a=Number.parseFloat(e);return Number.isFinite(a)?(a%1+1)%1:0}function yr(){return 0}function wr(){if(typeof window>"u")return"default";let e=new URLSearchParams(window.location.search).get("camView");return e==="torii"||e==="shore"||e==="tree"?e:"default"}function Rr(){return"default"}function Ka(){let e=_a(Cr,Ir,Sr),a=_a(zt,br,yr),t=_a(zt,wr,Rr),[r,o]=De(null),s=r??!e,[u,n]=De(!0),[d,p]=De(!1),[i,l]=De(!1),[c,S]=De(!1),[I,h]=De(!1),[v,T]=De(0),g=gr(null);Lr(()=>()=>{g.current?.dispose(),g.current=null},[]);let f=Ya(()=>{S(L=>{let b=!L;return g.current||(g.current=new Ea),b?g.current.start():g.current.stop(),b})},[]),x=Ya(()=>{o(L=>!(L??!e))},[e]),C=Ya(()=>{T(L=>L+1)},[]);return Er("main",{"data-audio":c?"on":"off",className:"relative w-screen h-screen overflow-hidden bg-[#1E2B3C]",children:[Za(Mt,{className:"absolute inset-0",enableMotion:s,enableParallax:u,wireframe:d,resetSignal:v,initialCyclePhase:a,cameraPreset:t}),Za(Ht,{visible:i}),Za(Ft,{enableMotion:s,enableParallax:u,wireframe:d,showSafeArea:i,audioEnabled:c,collapsed:I,onToggleMotion:x,onToggleParallax:()=>n(L=>!L),onToggleWireframe:()=>p(L=>!L),onToggleSafeArea:()=>l(L=>!L),onToggleAudio:f,onResetCamera:C,onToggleCollapsed:()=>h(L=>!L)})]})}import{jsx as Tr}from"./ol-vendor-react-19.js";function Ja(){return Tr(Ka,{})}import{mountShopifyReactExperience as Pr}from"./ol-vendor-host-v1.js";Pr(Ja,{slug:"asagiri",React:vr,createRoot:Mr});
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/chevron-down.js:
lucide-react/dist/esm/icons/chevron-up.js:
lucide-react/dist/esm/icons/grid-2x2.js:
lucide-react/dist/esm/icons/layout-template.js:
lucide-react/dist/esm/icons/move.js:
lucide-react/dist/esm/icons/pause.js:
lucide-react/dist/esm/icons/play.js:
lucide-react/dist/esm/icons/rotate-ccw.js:
lucide-react/dist/esm/icons/volume-2.js:
lucide-react/dist/esm/icons/volume-x.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.475.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
