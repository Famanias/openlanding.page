import * as THREE from "three";
import type { Lamp } from "./rooms";
import { INNER, OUTER, ROOMS, type Wall } from "./plan";
import { COVERS, heightOf, points, type RoofState } from "./roof";

const WINDOWS = 6;
const LAMPS = 4;

/** Numbers that all materials of the house share. Changing one changes it everywhere. */
export function sharedUniforms(lamps: Lamp[]) {
  // Each room knows its windows and doorways, and the lamps that hang in it.
  const win0: THREE.Vector4[] = [];
  const win1: THREE.Vector4[] = [];
  const winOf: THREE.Vector2[] = [];
  /** For doorways, the room behind them. */
  const other: number[] = [];
  const beyond = (r: number, w: Wall, room: number, mid: number) => {
    const y = w.y0 < 1 ? 1.5 : 4.5;
    const hits = ROOMS.findIndex((q, i) => i > 0 && i !== r && y > q.y0 && y < q.y1 && (w.along === "z" ? Math.min(Math.abs(q.x0 - w.at), Math.abs(q.x1 - w.at)) < 0.25 && mid > q.z0 && mid < q.z1 : Math.min(Math.abs(q.z0 - w.at), Math.abs(q.z1 - w.at)) < 0.25 && mid > q.x0 && mid < q.x1));
    return hits > 0 ? hits : room === r ? 0 : room;
  };
  const lampAt: THREE.Vector4[] = [];
  const lampOf: THREE.Vector2[] = [];
  const reach = (r: number, w: Wall, plane: number) => {
    const room = ROOMS[r];
    return w.along === "x" ? Math.min(Math.abs(room.z0 - plane), Math.abs(room.z1 - plane)) < 0.25 : Math.min(Math.abs(room.x0 - plane), Math.abs(room.x1 - plane)) < 0.25;
  };
  ROOMS.forEach((room, r) => {
    winOf.push(new THREE.Vector2(win0.length, 0));
    lampOf.push(new THREE.Vector2(lampAt.length, 0));
    if (!r) return;
    for (const w of [...OUTER, ...INNER])
      for (const o of w.openings) {
        const mid = (o.a + o.b) / 2;
        const [lo, hi] = w.along === "x" ? [room.x0, room.x1] : [room.z0, room.z1];
        if (!reach(r, w, w.at) || mid < lo || mid > hi || o.y0 < room.y0 - 0.1 || o.y0 > room.y1 || winOf[r].y >= WINDOWS) continue;
        const inner = w.out ? w.at - w.out * 0.1 : w.at;
        const centre = w.along === "x" ? (room.z0 + room.z1) / 2 : (room.x0 + room.x1) / 2;
        const into = Math.sign(centre - inner);
        const c = w.along === "x" ? [mid, inner] : [inner, mid];
        win0.push(new THREE.Vector4(c[0], (o.y0 + o.y1) / 2, c[1], (o.b - o.a) / 2));
        // Light also drifts in through doorways, but much less.
        other.push(o.kind === "gap" && w.rooms.includes(r) ? beyond(r, w, o.room, mid) : 0);
      win1.push(new THREE.Vector4(w.along === "x" ? 0 : into, w.along === "x" ? into : 0, (o.y1 - o.y0) / 2, o.kind === "gap" ? 0.16 : o.kind === "door" ? 0.02 : 1));
        winOf[r].y++;
      }
    for (const l of lamps.filter((v) => v.room === r).slice(0, LAMPS)) {
      lampAt.push(new THREE.Vector4(...l.at, l.power));
      lampOf[r].y++;
    }
  });
  return {
    uClock: { value: 11 },
    uCut: { value: 99 },
    /** 1 while the house has no roof, so that the sky shines into its rooms. */
    uOpen: { value: 0 },
    /** 1 once the walls keep the sky off the ground beside them. */
    uBuilt: { value: 1 },
    uSway: { value: new THREE.Vector2(0, 0) },
    uProfile: { value: new Float32Array(10) },
    uKnee: { value: 0.5 },
    uCover: { value: COVERS.map((c) => new THREE.Vector4(c.z, c.half, c.x1, 0)) },
    /** How much the skylights shorten when the roof gets steeper. */
    uSkylight: { value: 1 },
    uStart: { value: COVERS.map((c) => c.x0) },
    uTop: { value: COVERS.map((c) => new THREE.Vector2(c.eave, 1)) },
    uChimney: { value: 9 },
    uRoomMin: { value: ROOMS.map((r) => new THREE.Vector3(r.x0, r.y0, r.z0)) },
    uRoomMax: { value: ROOMS.map((r) => new THREE.Vector3(r.x1, r.y1, r.z1)) },
    uWin0: { value: win0 },
    uWin1: { value: win1 },
    uWinOf: { value: winOf },
    uBeyond: { value: other },
    uLampAt: { value: lampAt },
    uLampOf: { value: lampOf },
    uRoomGlow: { value: ROOMS.map(() => new THREE.Color(0)) },
    uSkyIn: { value: new THREE.Color(1, 1, 1) },
    uLampColor: { value: new THREE.Color("#FFD9AC") },
    uLamps: { value: 0 },
    uFlicker: { value: 1 },
    uOutLamp: { value: [new THREE.Vector4(-1.11, 2.2, 4.1, 2.2), new THREE.Vector4(-1.85, 0.46, 6.4, 0.55), new THREE.Vector4(1.5, 0.46, 7.9, 0.55), new THREE.Vector4(-1.85, 0.46, 9.4, 0.55), new THREE.Vector4(1.5, 0.46, 10.9, 0.55)] },
    uOutWin: { value: OUTER.filter((w) => w.along === "x" && w.out === 1).flatMap((w) => w.openings.filter((o) => o.kind !== "door").map((o) => new THREE.Vector4((o.a + o.b) / 2, (o.y0 + o.y1) / 2, w.at, (o.b - o.a) * (o.y1 - o.y0)))) },
  };
}
export type Shared = ReturnType<typeof sharedUniforms>;

export function setRoofUniforms(u: Shared, s: RoofState) {
  COVERS.forEach((c, i) => {
    points(s, c).forEach((p, k) => (u.uProfile.value[i * 5 + k] = p.y));
    u.uCover.value[i].w = s.hip * c.half;
    u.uTop.value[i].y = Math.max(heightOf(s, c), 0.001);
  });
  u.uKnee.value = s.knee;
}

/** Light that has bounced around a room often enough to be the same everywhere. */
export function setRoomGlow(u: Shared, lamps: Lamp[]) {
  const c = new THREE.Color();
  ROOMS.forEach((r, i) => {
    if (!i) return;
    const [w, h, d] = [r.x1 - r.x0, r.y1 - r.y0, r.z1 - r.z0];
    const surface = 2 * (w * h + d * h + w * d);
    let sky = 0;
    const { x: first, y: count } = u.uWinOf.value[i];
    for (let k = first; k < first + count; k++) sky += u.uWin0.value[k].w * u.uWin1.value[k].z * 4 * u.uWin1.value[k].w;
    const lamp = lamps.filter((l) => l.room === i).reduce((sum, l) => sum + l.power, 0);
    u.uRoomGlow.value[i].copy(u.uSkyIn.value).multiplyScalar((sky / surface) * 1.9).add(c.copy(u.uLampColor.value).multiplyScalar((lamp / surface) * 3.2 * u.uLamps.value));
  });
}

/** The roof's cross-section, in the shader. The same formula as `under` in roof.ts. */
export const ROOF_GLSL = /* glsl */ `
uniform float uProfile[10]; uniform float uKnee; uniform vec4 uCover[2]; uniform vec2 uTop[2]; uniform float uStart[2]; uniform float uSkylight;
float lineAt(int k, float z){
  float y=0.; float s=(z-uCover[k].x)/uCover[k].y; int o=k*5; float b=uKnee;
  if(s<-b) y=mix(uProfile[o],uProfile[o+1],(s+1.)/(1.-b));
  else if(s<0.) y=mix(uProfile[o+1],uProfile[o+2],(s+b)/b);
  else if(s<b) y=mix(uProfile[o+2],uProfile[o+3],s/b);
  else y=mix(uProfile[o+3],uProfile[o+4],(s-b)/(1.-b));
  return y;
}
float leanAt(int k, float x){
  if(uCover[k].w<.05) return 1e3;
  float edge=uCover[k].z-(k==0?abs(x):x);
  return edge/uCover[k].w*uTop[k].y;
}
float underAt(int k, vec2 xz){ return uTop[k].x+min(lineAt(k,xz.y),leanAt(k,xz.x)); }
`;

const VERTEX_HEAD = /* glsl */ `
attribute vec3 aPivot; attribute vec4 aBuild; attribute vec4 aSurf;
#ifdef TILE
attribute vec2 aSide; varying vec2 vSide;
#endif
uniform float uClock; uniform vec2 uSway;
varying vec4 vSurf; varying vec3 vPlace;
`;
const VERTEX_MOVE = /* glsl */ `
vSurf=aSurf;
#ifdef TILE
vSide=aSide;
#endif
#ifdef CLAD
{ // The new cladding runs over the walls from left to right.
  float d=(aPivot.x+7.)*.05+(aPivot.z+5.)*.028+aPivot.y*.02;
  float k=clamp((uShow*1.5-d)/.28,0.,1.);
  float gone=clamp((uHide*1.5-d)/.28,0.,1.);
  float e=1.-pow(1.-k,3.);
  float size=e*(1.-gone);
  transformed=aPivot+(position-aPivot)*size;
}
#else
{
  float k=clamp((uClock-aBuild.x)/.55,0.,1.);
  float back=1.-k; float e=1.-back*back*back*(1.-.0*k);
  transformed=aPivot+(position-aPivot)*clamp(k*4.,0.,1.)+aBuild.yzw*(1.-e);
}
#endif
#ifdef SWAY
{ float w=uv.y*uv.y; vec2 p=aPivot.xz;
  transformed.x+=w*uSway.y*(sin(uSway.x*1.3+p.x*1.7+p.y)+.5*sin(uSway.x*2.9+p.y*3.))*.022;
  transformed.z+=w*uSway.y*sin(uSway.x*1.1+p.y*1.9)*.014; }
#endif
#ifdef RUSTLE
{ vec3 q=position; float t=uSway.x;
  transformed+=uSway.y*vec3(sin(t*1.1+q.x*1.4+q.y),sin(t*1.7+q.z*2.1)*.5,cos(t*.9+q.z*1.3))*.022; }
#endif
`;
const VERTEX_PLACE = /* glsl */ `
{ vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
  w=instanceMatrix*w;
#endif
  vPlace=(modelMatrix*w).xyz; }
`;
const FRAGMENT_HEAD = /* glsl */ `
uniform float uCut;
varying vec4 vSurf; varying vec3 vPlace;
#ifdef TILE
varying vec2 vSide;
#endif
#ifdef CHIMNEY
uniform float uChimney;
#endif
#if defined(UNDER_ROOF)||defined(TILE)
${ROOF_GLSL}
#endif
`;
const FRAGMENT_CUT = /* glsl */ `
#ifdef HOUSE
if(vPlace.y>uCut) discard;
#endif
#ifdef CHIMNEY
if(vPlace.y>uChimney) discard;
#endif
#ifdef UNDER_ROOF
if(vPlace.y>underAt(vSurf.w>-.5?0:1,vPlace.xz)) discard;
#endif
#ifdef TILE
{ int k=int(vSide.x+.5); float rise=vPlace.y-uTop[k].x;
  #ifdef RAFTER
  if(vPlace.y>underAt(k,vPlace.xz)-.004) discard;
  #else
  float top=underAt(k,vPlace.xz)+.24;
  // Skylights sit in a hole, whatever covers the roof. Tiles are cut flush with its edge.
  if(k==0&&abs(vPlace.z-1.2)<.56*uSkylight&&abs(abs(vPlace.x)-1.55)<.39) discard;
  if(vPlace.x>uCover[k].z+.03||vPlace.x<uStart[k]-.03) discard;
  if(vSide.y<1.5){
    if(vPlace.y>top+.15) discard;
    if(vSide.y<.5){ if(leanAt(k,vPlace.x)<lineAt(k,vPlace.z)-.01) discard; }
    else if(lineAt(k,vPlace.z)<leanAt(k,vPlace.x)-.01) discard;
  }
  #endif
}
#endif
`;

const LIGHT_HEAD = /* glsl */ `
uniform vec3 uRoomMin[9]; uniform vec3 uRoomMax[9]; uniform vec3 uRoomGlow[9];
uniform vec2 uWinOf[9]; uniform vec2 uLampOf[9];
uniform vec4 uWin0[NWIN]; uniform vec4 uWin1[NWIN]; uniform vec4 uLampAt[NLAMP];
uniform vec3 uSkyIn; uniform float uOpen; uniform float uBuilt; uniform vec3 uLampColor; uniform float uLamps; uniform float uFlicker;
uniform float uBeyond[NWIN]; uniform vec4 uOutLamp[5]; uniform vec4 uOutWin[NOUT];
vec3 oneRoom(int r, vec3 p, vec3 n, inout float door, inout int next){
  vec3 lo=p-uRoomMin[r], hi=uRoomMax[r]-p;
  vec3 w=(1.-abs(n))*.36;
  vec3 near=exp(-max(lo,0.)/.32)+exp(-max(hi,0.)/.32);
  float corner=(1.-w.x*near.x)*(1.-w.y*near.y)*(1.-w.z*near.z);
  vec3 e=uRoomGlow[r]*(.82+.18*n.y*n.y)+uSkyIn*uOpen*(.75+.75*n.y);
  int first=int(uWinOf[r].x+.5), count=int(uWinOf[r].y+.5);
  for(int i=0;i<6;i++){ if(i>=count) break;
    vec4 a=uWin0[first+i], b=uWin1[first+i];
    vec3 q=p; vec3 c=a.xyz;
    if(abs(b.x)>.5){ q.x=c.x; q.z=clamp(p.z,c.z-a.w,c.z+a.w); } else { q.z=c.z; q.x=clamp(p.x,c.x-a.w,c.x+a.w); }
    q.y=clamp(p.y,c.y-b.z,c.y+b.z);
    if(uBeyond[first+i]>.5){ float t=.5*(1.-smoothstep(0.,1.25,length(q-p))); if(t>door){ door=t; next=int(uBeyond[first+i]+.5); } }
    q=mix(c,q,.55);
    vec3 d=q-p; float l2=dot(d,d)+.05; vec3 l=d/sqrt(l2);
    float area=4.*a.w*b.z;
    float f=max((dot(n,l)+.18)/1.18,0.)*max(dot(-l,vec3(b.x,0.,b.y)),0.);
    e+=uSkyIn*b.w*area*f/(l2+area*.32);
  }
  first=int(uLampOf[r].x+.5); count=int(uLampOf[r].y+.5);
  for(int i=0;i<4;i++){ if(i>=count) break;
    vec4 a=uLampAt[first+i]; vec3 d=a.xyz-p; float l2=dot(d,d);
    float f=max((dot(n,d/sqrt(l2+.001))+.22)/1.22,0.);
    float power=a.w; if(r==1&&i==0) power*=uFlicker;
    e+=uLampColor*uLamps*power*f/(l2+.16);
  }
  return e*mix(corner,1.,door*1.6);
}
/** Near a doorway the light of both rooms is mixed, half and half right in the opening, so no seam shows. */
vec3 roomLight(int r, vec3 p, vec3 n){
  float door=0.; int next=0; vec3 e=oneRoom(r,p,n,door,next);
  if(door>.002){ float d2=0.; int n2=0; vec3 f=oneRoom(next,p,n,d2,n2); e=mix(e,f,door); }
  return e;
}
vec3 yardLight(vec3 p, vec3 n){
  vec3 e=vec3(0.);
  for(int i=0;i<5;i++){ vec3 d=uOutLamp[i].xyz-p; float l2=dot(d,d); e+=uOutLamp[i].w*max((dot(n,d/sqrt(l2+.001))+.15)/1.15,0.)/(l2+.12); }
  for(int i=0;i<NOUT;i++){ vec3 d=uOutWin[i].xyz-p; if(d.z>-.02) continue; float l2=dot(d,d); vec3 l=d/sqrt(l2);
    e+=.34*uOutWin[i].w*max((dot(n,l)+.1)/1.1,0.)*max(-l.z,0.)/(l2+uOutWin[i].w*.4); }
  return e*uLampColor*uLamps;
}
`;
const LIGHT_BODY = /* glsl */ `
{
  int r=int(vSurf.w+.5);
  vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);
  if(r>0){
    vec3 e=roomLight(r,vPlace,wn);
    reflectedLight.indirectDiffuse=e*BRDF_Lambert(material.diffuseContribution);
    float bright=clamp(dot(e,vec3(.3333))*.32,0.,1.);
    reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular*bright*.7, e*.3*material.specularColorBlended, .5);
  } else {
    // Less sky reaches the foot of the walls and the space below the eaves.
    float open=1.;
    #ifdef GROUND
    vec2 h=max(vec2(-5.4,-3.8)-vPlace.xz,vPlace.xz-vec2(5.4,3.8)); vec2 g=max(vec2(5.4,-3.3)-vPlace.xz,vPlace.xz-vec2(10.,2.1));
    float away=min(length(max(h,0.)),length(max(g,0.))); open=mix(1.,.45+.55*smoothstep(-.1,2.6,away),uBuilt);
    #else
    open=mix(.62,1.,smoothstep(-.1,1.1,vPlace.y));
    #endif
    #ifdef UNDER_ROOF
    float below=underAt(vSurf.w>-.5?0:1,vPlace.xz)-vPlace.y; open*=.5+.5*smoothstep(-.05,1.15,below);
    #endif
    reflectedLight.indirectDiffuse*=open; reflectedLight.indirectSpecular*=open*open;
    if(uLamps>.01) reflectedLight.directDiffuse+=yardLight(vPlace,wn)*BRDF_Lambert(material.diffuseContribution);
  }
  totalEmissiveRadiance+=vSurf.z*diffuseColor.rgb*(.12+uLamps*GLOW_POWER);
}
`;

type Extra = { defines?: Record<string, string>; uniforms?: Record<string, { value: unknown }>; body?: string };

/** Teaches a standard material to build itself, to be cut open, and to be lit by its own room. */
export function dress<T extends THREE.Material>(material: T, u: Shared, { defines = {}, uniforms = {}, body = "" }: Extra = {}): T {
  const depth = material instanceof THREE.MeshDepthMaterial;
  material.defines = { ...material.defines, ...defines };
  material.customProgramCacheKey = () => `${depth}${JSON.stringify(defines)}${body.length}`;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u, uniforms);
    const extra = Object.keys(uniforms).map((k) => (k === "uTiled" ? "uniform float uTiled;" : "")).join("");
    const clad = "CLAD" in defines ? "uniform float uShow; uniform float uHide;\n" : "";
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${clad}${VERTEX_HEAD}`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>\n${VERTEX_MOVE}`)
      .replace("#include <project_vertex>", `#include <project_vertex>\n${VERTEX_PLACE}`);

    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${extra}${FRAGMENT_HEAD}`)
      .replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>\n${FRAGMENT_CUT}`);
    if (depth) return;
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <lights_physical_pars_fragment>", `#include <lights_physical_pars_fragment>\n${LIGHT_HEAD}`)
      .replace("#include <color_fragment>", `#include <color_fragment>\n${body}`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor=vSurf.x;")
      .replace("#include <metalnessmap_fragment>", "float metalnessFactor=vSurf.y;")
      .replace("#include <lights_fragment_end>", `#include <lights_fragment_end>\n${LIGHT_BODY}`);
    shader.fragmentShader = shader.fragmentShader.replaceAll("NWIN", String(u.uWin0.value.length)).replaceAll("NLAMP", String(u.uLampAt.value.length)).replaceAll("NOUT", String(u.uOutWin.value.length)).replaceAll("GLOW_POWER", "5.5");
  };
  return material;
}

/** Glass shows the sky it mirrors and lets the room behind it through. */
export function glassMaterial(u: Shared, sky: { uTopColor: { value: THREE.Color }; uEdgeColor: { value: THREE.Color }; uGlowColor: { value: THREE.Color }; uSun: { value: THREE.Vector3 } }) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { ...sky, uClock: u.uClock, uCut: u.uCut, uSunPower: { value: 1 }, uInside: { value: 0 } },
    vertexShader: /* glsl */ `
      attribute vec3 aPivot; attribute vec4 aBuild; uniform float uClock; varying vec3 vPlace; varying vec3 vN;
      void main(){ float k=clamp((uClock-aBuild.x)/.55,0.,1.); float e=1.-pow(1.-k,3.);
        vec3 p=aPivot+(position-aPivot)*clamp(k*4.,0.,1.)+aBuild.yzw*(1.-e);
        vec4 w=modelMatrix*vec4(p,1.); vPlace=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uTopColor,uEdgeColor,uGlowColor,uSun; uniform float uCut,uSunPower,uInside; varying vec3 vPlace; varying vec3 vN;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
      float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
      void main(){
        if(vPlace.y>uCut) discard;
        vec3 v=normalize(vPlace-cameraPosition); vec3 n=normalize(vN); if(dot(n,v)>0.) n=-n;
        // Panes are never perfectly flat.
        n=normalize(n+vec3(noise(vPlace.xy*1.3+vPlace.z)-.5,noise(vPlace.yx*1.1+7.)-.5,noise(vPlace.zy*1.2+3.)-.5)*.022);
        vec3 r=reflect(v,n); float c=clamp(-dot(v,n),0.,1.);
        float f=.06+.94*pow(1.-c,5.);
        float h=clamp(r.y,0.,1.);
        vec3 sky=mix(uEdgeColor,uTopColor,pow(h,.55));
        float puff=noise(r.xz/(abs(r.y)+.25)*2.2)*.6+noise(r.xz/(abs(r.y)+.25)*5.)*.4;
        sky=mix(sky,uGlowColor,smoothstep(.5,.85,puff)*.35*smoothstep(.02,.3,h));
        // Trees across the street stand in the lower part of the reflection.
        float trees=.045+.05*noise(vec2(atan(r.x,r.z)*22.,1.))+.02*noise(vec2(atan(r.x,r.z)*70.,4.));
        sky=mix(sky*vec3(.16,.2,.15),sky,smoothstep(trees-.01,trees+.012,r.y));
        sky+=uGlowColor*uSunPower*(pow(max(dot(r,uSun),0.),900.)*9.+pow(max(dot(r,uSun),0.),40.)*.25);
        float a=clamp(f*1.5+.045,0.,1.)*mix(1.,.28,uInside);
        gl_FragColor=vec4(sky,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}
