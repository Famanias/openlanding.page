import { DoubleSide, FrontSide, MeshDepthMaterial, MeshStandardMaterial, RGBADepthPacking, type DataArrayTexture, type DataTexture, type Matrix4, type Vector2 } from "three";

/** At most this many homes, so the shader can keep one number for each. */
export const MOST = 24;

export type Shared = {
  uCloth: { value: DataTexture };
  uClothN: { value: DataTexture };
  uGrid: { value: [number, number, number, number] };
  uFabrics: { value: DataArrayTexture };
  /** How full of stuffing each home is: 0 lies flat on the quilt, 1 stands up. */
  uPuff: { value: Float32Array };
  /** Two patches can be off the quilt at once: one arriving, one going home. */
  uOut: { value: Float32Array };
  uOutAt: { value: Vector2[] };
  uOutMat: { value: Matrix4[] };
  uOutK: { value: Float32Array };
  uTime: { value: number };
  /** Lamps on the porches. */
  uLamp: { value: number };
  uNear: { value: number };
  uFelt: { value: number };
};

/**
 * Everything on the quilt shares this vertex program. `aRest` is a place on the flat quilt, `position` is
 * measured from there: sideways along the cloth and up away from it.
 */
const VERTEX_HEAD = /* glsl */ `
attribute vec2 aRest;
attribute vec4 aInfo; // fabric (-1: plain colour), home, patch, shade
uniform sampler2D uCloth, uClothN;
uniform vec4 uGrid;
uniform float uPuff[${MOST}];
uniform float uOut[2];
uniform vec2 uOutAt[2];
uniform mat4 uOutMat[2];
uniform float uOutK[2];
uniform float uTime;
vec4 weave(sampler2D t, vec2 rest) {
  vec2 p = (rest - uGrid.xy) / uGrid.z;
  vec2 f = fract(p); p -= f;
  vec2 f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3;
  vec2 g0 = w0 + w1, g1 = w2 + w3;
  vec2 a = (p + .5 - 1. + w1 / g0) / uGrid.w, b = (p + .5 + 1. + w3 / g1) / uGrid.w;
  return (texture2D(t, a) * g0.x + texture2D(t, vec2(b.x, a.y)) * g1.x) * g0.y + (texture2D(t, vec2(a.x, b.y)) * g0.x + texture2D(t, b) * g1.x) * g1.y;
}
mat3 stand(vec3 n) {
  float k = 1. / (1. + max(n.y, -.98));
  return mat3(1. - n.x * n.x * k, -n.x, -n.x * n.z * k, n, -n.x * n.z * k, -n.z, 1. - n.z * n.z * k);
}
void sew(inout vec3 place, inout vec3 way) {
  vec3 l = position;
  vec3 ln = way;
  int home = int(aInfo.y + .5);
  if (aInfo.y > -.5) {
    float p = uPuff[home];
    // Half full it is lumpy, like a cushion before it is shaken.
    float slack = clamp(1. - p, 0., 1.);
    float lump = sin(l.x * 21. + l.y * 9.) * sin(l.z * 19. + l.y * 13. + aInfo.y);
    l.xz *= 1. + .16 * sin(clamp(p, 0., 1.) * 3.1416) + .1 * slack;
    // The yard is stuffed too. A flat house lies on top of it, a full one presses it down.
    vec2 e = exp(-(vec2(.364) - min(abs(l.xz), .36)) / .13), g = exp(-(vec2(.364) + abs(l.xz)) / .13);
    float yard = .085 * (1. - e.x) * (1. - e.y) * (1. - g.x) * (1. - g.y);
    l.y = l.y * (.05 + .95 * p) + slack * p * lump * .05 + yard * slack;
    ln = normalize(vec3(ln.x * max(p, .12), ln.y, ln.z * max(p, .12)) + slack * vec3(.35 * lump, 0., .35 * lump));
  }
  vec3 n = normalize(weave(uClothN, aRest).xyz);
  mat3 m = stand(n);
  place = weave(uCloth, aRest).xyz + m * l;
  way = m * ln;
  for (int i = 0; i < 2; i++) if (uOutK[i] > 0. && abs(aInfo.z - uOut[i]) < .5) {
    vec3 o = vec3(aRest.x - uOutAt[i].x + l.x, l.y, aRest.y - uOutAt[i].y + l.z);
    place = mix(place, (uOutMat[i] * vec4(o, 1.)).xyz, uOutK[i]);
    way = mix(way, mat3(uOutMat[i]) * ln, uOutK[i]);
  }
}
`;

const FRAGMENT_HEAD = /* glsl */ `
precision highp sampler2DArray;
uniform sampler2DArray uFabrics;
uniform float uLamp;
uniform float uNear;
uniform float uFelt;
varying vec4 vInfo;
varying vec4 vTint;
varying vec2 vCloth;
#ifdef STITCHED
varying vec4 vEdge;
varying vec4 vAlong;
#endif
float grain(vec2 p) { return fract(sin(dot(floor(p), vec2(127.1, 311.7))) * 43758.5453); }
float threads(vec2 p) {
  // Felt has no weave, only fibres lying every way.
  if (abs(vInfo.x - uFelt) < .5) return mix(grain(p * 420.), grain(p.yx * vec2(160., 620.)), .5) * .8 + .1;
  vec2 q = p * 150.;
  float over = step(.5, fract((floor(q.x) + floor(q.y)) * .5));
  vec2 c = abs(fract(q) - .5) * 2.;
  return mix(1. - c.x * c.x, 1. - c.y * c.y, over);
}
#ifdef STITCHED
// Running stitch, a little inside every seam: x is the thread, y the dent it pulls into the cloth.
vec2 running(vec4 edge, vec4 along) {
  float thread = 0., dent = 0.;
  float inside = min(min(edge.x, edge.y), min(edge.z, edge.w));
  for (int i = 0; i < 4; i++) {
    float e = edge[i];
    if (e > 5.) continue;
    float t = abs(e - .05);
    float s = abs(fract(along[i] * 24.) - .5) * 2.;
    float on = 1. - smoothstep(.5, .66, s);
    float own = 1. - smoothstep(0., .004, .05 - inside);
    float body = sqrt(max(0., 1. - (t * t) / (.0052 * .0052)));
    thread = max(thread, body * on * own);
    dent = max(dent, exp(-t * t / .00035) * own * (.75 + .25 * (1. - on)));
  }
  return vec2(thread, dent);
}
#endif
float raise(vec2 cloth, float close
#ifdef STITCHED
, vec4 edge, vec4 along
#endif
) {
  float h = vInfo.x > -.5 ? threads(cloth) * .0011 * close : 0.;
#ifdef STITCHED
  vec2 r = running(edge, along);
  h += r.x * .0045 - r.y * .009;
#endif
  return h;
}
`;

export function sewn(shared: Shared, options: { stitched?: boolean } = {}) {
  const defines = options.stitched ? { STITCHED: "" } : {};
  const material = new MeshStandardMaterial({ roughness: 0.92, metalness: 0, side: options.stitched ? FrontSide : DoubleSide });
  material.defines = { ...material.defines, ...defines };
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${VERTEX_HEAD}
        attribute vec4 aTint; varying vec4 vInfo; varying vec4 vTint; varying vec2 vCloth;
        #ifdef STITCHED
        attribute vec4 aEdge; attribute vec4 aAlong; varying vec4 vEdge; varying vec4 vAlong;
        #endif`)
      .replace("#include <beginnormal_vertex>", `vec3 objectNormal = normal; vec3 sewnAt; sew(sewnAt, objectNormal);
        vInfo = vec4(aInfo.xyz, aInfo.w * .001); vTint = vec4(aTint.rgb * aTint.rgb, aTint.a * 5.); vCloth = uv;
        #ifdef STITCHED
        vEdge = aEdge; vAlong = aAlong;
        #endif`)
      .replace("#include <begin_vertex>", "vec3 transformed = sewnAt;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${FRAGMENT_HEAD}`)
      .replace("#include <map_fragment>", `
        float close = 1. - smoothstep(.2, .75, max(length(dFdx(vCloth)), length(dFdy(vCloth))) * 150.);
        vec3 stuff = vInfo.x > -.5 ? texture(uFabrics, vec3(vCloth, floor(vInfo.x + .5))).rgb * vTint.rgb : vTint.rgb;
        if (vInfo.x > -.5) stuff *= mix(1., .9 + .15 * threads(vCloth), close);
        #ifdef STITCHED
        vec2 stitch = running(vEdge, vAlong);
        float seam = min(min(vEdge.x, vEdge.y), min(vEdge.z, vEdge.w));
        stuff *= mix(.62, 1., smoothstep(0., .022, seam)) * (1. - .22 * stitch.y);
        // From far away a stitch is thinner than a pixel, so it fades into the cloth.
        float seen = 1. - smoothstep(.0035, .0115, max(length(dFdx(vEdge.xy)), length(dFdy(vEdge.xy))));
        stuff = mix(stuff, mix(stuff * 1.15 + .06, vec3(.86, .82, .74), .72), smoothstep(.05, .5, stitch.x) * seen);
        #endif
        diffuseColor.rgb = stuff * vInfo.w;`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = vInfo.x > -.5 ? .95 : vTint.a;")
      .replace("#include <normal_fragment_maps>", `
        {
          vec2 dx = dFdx(vCloth), dy = dFdy(vCloth);
          #ifdef STITCHED
          vec4 ex = dFdx(vEdge), ey = dFdy(vEdge), ax = dFdx(vAlong), ay = dFdy(vAlong);
          float h0 = raise(vCloth, close, vEdge, vAlong);
          vec2 dh = vec2(raise(vCloth + dx, close, vEdge + ex, vAlong + ax), raise(vCloth + dy, close, vEdge + ey, vAlong + ay)) - h0;
          #else
          float h0 = raise(vCloth, close);
          vec2 dh = vec2(raise(vCloth + dx, close), raise(vCloth + dy, close)) - h0;
          #endif
          vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
          vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
          float det = dot(sx, r1);
          vec3 g = sign(det) * (dh.x * r1 + dh.y * r2);
          normal = normalize(abs(det) * normal - g);
        }`)
      .replace("#include <emissivemap_fragment>", `
        // Porch lamps and lit windows are marked by a roughness above one.
        if (vInfo.x < -.5 && vTint.a > 1.5) totalEmissiveRadiance += vTint.rgb * uLamp * (vTint.a - 1.);`)
      .replace("#include <opaque_fragment>", `
        if (vInfo.x > -.5) {
          // Loose fibres catch the light at the edge of anything made of cloth.
          float fuzz = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 3.2);
          outgoingLight += diffuseColor.rgb * fuzz * .34 + fuzz * .035;
        }
        #include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => `kivver-${options.stitched ? "quilt" : "sewn"}`;

  const depth = new MeshDepthMaterial({ depthPacking: RGBADepthPacking, side: DoubleSide });
  depth.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${VERTEX_HEAD}`)
      .replace("#include <begin_vertex>", "vec3 sewnWay = normal; vec3 transformed; sew(transformed, sewnWay);");
  };
  depth.customProgramCacheKey = () => "kivver-depth";
  return { material, depth };
}
