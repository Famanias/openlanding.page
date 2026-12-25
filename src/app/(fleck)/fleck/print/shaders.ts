/** A plate is a greyscale strip of three pictures: orange ink, blue ink, and the order the dots arrive in. */
const PLATE = `
float plate(sampler2D tex, vec4 rect, vec2 p, float n) {
  vec2 uv = (p - rect.xy) / rect.zw;
  if (uv.x < -0.03 || uv.y < -0.03 || uv.x > 1.03 || uv.y > 1.03) return 0.0;
  uv = clamp(uv, 0.002, 0.998);
  return textureLod(tex, vec2(uv.x, (uv.y + n) / 3.0), 0.0).r;
}
float dotRadius(float ink, float pitch) { return ink < 0.012 ? 0.0 : pitch * 0.74 * sqrt(ink); }
`;

export const DOT_VERTEX = `#version 300 es
precision highp float;
layout(location = 0) in vec2 cell;
uniform vec2 uRes, uRot, uFocus, uFocusTo, uReveal, uShift;
uniform vec4 uRectA, uRectB;
uniform vec4 uRipple[3];
uniform vec4 uClear[4];
uniform vec3 uSpot;
uniform vec3 uPointer, uSolo;
uniform float uPitch, uInk, uMix, uScatter, uZoom, uOthers, uTime, uIntro, uWave, uIsSolo;
uniform sampler2D uA, uB;
flat out float vR, vK, vAdd, vPick, vDetail;
out vec2 vPos;
flat out vec2 vHome;
${PLATE}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// 0 = still above the page, 1 = landed.
float landed(float reveal, float order, float rnd) {
  if (reveal >= 1.0) return 1.0;
  return clamp((reveal * 1.14 - clamp(order + (rnd - 0.5) * 0.1, 0.0, 1.0)) / 0.14, 0.0, 1.0);
}
void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  if (uIsSolo > 0.5) {
    vR = uSolo.z; vK = 1.0; vAdd = 0.0; vPick = 0.0; vDetail = 0.0; vHome = uSolo.xy;
    vPos = corner * (uSolo.z + 2.0);
    gl_Position = vec4((uSolo.xy + vPos) / uRes * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
    return;
  }
  vec2 g = cell * uPitch;
  vec2 home = vec2(uRot.x * g.x - uRot.y * g.y, uRot.y * g.x + uRot.x * g.y) + uRes * 0.5;
  float rnd = hash(cell + uInk * 17.0);
  float turn = hash(cell.yx + 3.7) * 6.2832;

  float m = clamp(uMix * 1.55 - rnd * 0.55, 0.0, 1.0);
  m = m * m * (3.0 - 2.0 * m);
  float tA = landed(uReveal.x, plate(uA, uRectA, home, 2.0), rnd);
  float tB = landed(uReveal.y, plate(uB, uRectB, home, 2.0), rnd);
  float rA = m < 1.0 && tA > 0.0 ? dotRadius(plate(uA, uRectA, home, uInk), uPitch) : 0.0;
  float rB = m > 0.0 && tB > 0.0 ? dotRadius(plate(uB, uRectB, home, uInk), uPitch) : 0.0;
  float r = mix(rA, rB, m);
  vec2 pos = home + uShift;
  float t = mix(tA, tB, m);
  pos.y -= (home.y + uPitch * 3.0) * (1.0 - t * t);

  // Between two pictures the dots leave their places and find new ones.
  float loose = sin(3.14159 * m) * uScatter;
  pos += loose * uPitch * (2.0 + 6.0 * rnd) * vec2(cos(turn), sin(turn));
  r = mix(r, min(max(rA, rB), uPitch * 0.42), loose * 0.6);

  float k = 1.0;
  k *= smoothstep(0.0, 1.0, clamp(uIntro * 2.3 - distance(home, uRes * vec2(0.72, 0.6)) / max(uRes.x, uRes.y) - rnd * 0.3, 0.0, 1.0));
  k *= 1.0 + uWave * (uInk > 0.5 ? 0.2 : 0.06) * sin(home.x * 0.012 - uTime * 0.9 + home.y * 0.055 + 1.6 * sin(home.y * 0.02 + uTime * 0.35));
  vec2 away = home - uPointer.xy;
  float near = exp(-dot(away, away) / 9000.0) * uPointer.z;
  k *= 1.0 + 0.55 * near;
  pos += normalize(away + 0.001) * near * uPitch * 0.7;
  float ring = 0.0;
  for (int i = 0; i < 3; i++) {
    float d = distance(home, uRipple[i].xy) - uRipple[i].z * 900.0;
    ring += uRipple[i].w * exp(-d * d / 1800.0);
  }
  k *= 1.0 + 0.5 * ring;

  // Dots shrink away from words, and from around the one that is picked out.
  for (int i = 0; i < 4; i++) {
    if (uClear[i].z <= 0.0) continue;
    vec2 gap = max(uClear[i].xy - pos, pos - uClear[i].xy - uClear[i].zw);
    k *= smoothstep(4.0, 44.0, length(max(gap, 0.0)));
  }
  if (uSpot.z > 0.0) k *= smoothstep(uSpot.z * 0.75, uSpot.z, distance(home, uSpot.xy));
  vAdd = ring * uPitch * 0.16 * uZoom * uOthers * step(0.5, k);

  k *= uZoom * uOthers;
  vR = r * k + vAdd;
  vK = k;
  vPick = step(0.5, m);
  vDetail = r > 0.0 && t >= 1.0 ? smoothstep(0.02, 0.0, m * (1.0 - m)) * smoothstep(7.0, 1.5, uZoom) * 0.6 : 0.0;
  vHome = home;
  if (vR < 0.12) { gl_Position = vec4(2.0, 2.0, 0.0, 1.0); vPos = vec2(0.0); return; }
  pos = uFocusTo + (pos - uFocus) * uZoom;
  float size = (vDetail > 0.0 ? max(vR, uPitch * 0.75 * k) : vR) + 1.5;
  vPos = corner * size;
  gl_Position = vec4((pos + vPos) / uRes * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
}`;

export const DOT_FRAGMENT = `#version 300 es
precision highp float;
uniform vec4 uRectA, uRectB;
uniform float uPitch, uInk, uZoom, uDpr;
uniform sampler2D uA, uB;
flat in float vR, vK, vAdd, vPick, vDetail;
in vec2 vPos;
flat in vec2 vHome;
out vec4 outColor;
${PLATE}
void main() {
  float r = vR;
  // Dots follow the edges of the picture inside themselves, so a mast stays sharp.
  if (vDetail > 0.0) {
    vec2 at = vHome + vPos / uZoom;
    float ink = vPick < 0.5 ? plate(uA, uRectA, at, uInk) : plate(uB, uRectB, at, uInk);
    r = mix(r, dotRadius(ink, uPitch) * vK + vAdd, vDetail);
  }
  float edge = 0.75 / uDpr;
  float a = 1.0 - smoothstep(-edge, edge, length(vPos) - r);
  outColor = uInk < 0.5 ? vec4(a, 0.0, 0.0, 1.0) : vec4(0.0, a, 0.0, 1.0);
}`;

export const INK_VERTEX = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

/** Lays the inks on the paper. Where both land, they print as navy. */
export const INK_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uInks;
uniform vec3 uPaper, uOrange, uBlue, uNavy;
out vec4 outColor;
void main() {
  vec2 ink = texelFetch(uInks, ivec2(gl_FragCoord.xy), 0).rg;
  outColor = vec4(mix(mix(uPaper, uOrange, ink.r), mix(uBlue, uNavy, ink.r), ink.g), 1.0);
}`;
