export const VERTEX = `#version 300 es
in vec2 a;
out vec2 p;
void main() { p = vec2(a.x * .5 + .5, .5 - a.y * .5); gl_Position = vec4(a, 0., 1.); }`;

/** One pass, back to front: the view, water, dust, foam, brushes, the car. */
export const FRAGMENT = `#version 300 es
precision highp float;
in vec2 p;
out vec4 outColor;
uniform sampler2D uW0, uW1, uW2, uDust, uFoam, uBrushA, uBrushB, uCock, uMask;
uniform vec4 uView, uSlice, uBrush;
uniform vec3 uCabin;
uniform vec2 uCockSize, uBrushSize;
uniform int uWorld;
uniform float uTime, uAspect, uSoak, uFoamAmt, uGap, uWiped, uRinse, uDrops, uDry, uFlash, uSettle;

float hash(vec2 q) { q = fract(q * vec2(123.34, 456.21)); q += dot(q, q + 45.32); return fract(q.x * q.y); }
float noise(vec2 q) {
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec3 view(vec2 q, float blur) {
  vec2 uv = q * uView.xy + uView.zw;
  if (uWorld == 0) return texture(uW0, uv, blur).rgb;
  if (uWorld == 1) return texture(uW1, uv, blur).rgb;
  return texture(uW2, uv, blur).rgb;
}
/* A bead of water per grid cell: xy bends the light, z is coverage. */
vec3 bead(vec2 g, float amount, float small, float big) {
  vec2 i = floor(g), f = fract(g) - .5;
  if (hash(i + 11.3) > amount) return vec3(0.);
  float r = mix(small, big, pow(hash(i), 2.));
  vec2 d = f - (vec2(hash(i + 7.7), hash(i + 3.1)) - .5) * .5;
  float m = smoothstep(1., .8, length(d) / r);
  return vec3(d / r * m, m);
}
/* Photographs are 1:1 in the corners; only the plain middle of the car stretches to fit the screen. */
float slice(float x, float size, float a, float b) {
  float l = a * size, r = 1. - (1. - b) * size;
  return x < l ? x / size : x > r ? 1. - (1. - x) / size : mix(a, b, (x - l) / max(r - l, 1e-4));
}
vec4 brushAt(vec2 q, float centre, float flip) {
  vec2 uv = (q - vec2(centre, .5)) / uBrushSize + .5;
  uv.y += uBrush.w * .06 - .03;
  if (uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.) return vec4(0.);
  float frame = mod(uBrush.z + flip, 4.);
  if (mod(frame, 2.) > .5) uv.x = 1. - uv.x;
  float fade = smoothstep(0., .05, uv.x) * smoothstep(1., .95, uv.x);
  vec4 sum = vec4(0.);
  for (int i = -3; i <= 3; i++) {
    vec2 at = uv + vec2(float(i) * .0032, 0.);
    sum += frame < 2. ? texture(uBrushA, at) : texture(uBrushB, at);
  }
  return sum / 7. * fade;
}

void main() {
  vec2 q = vec2(p.x * uAspect, p.y);

  /* water */
  vec2 bend = vec2(0.);
  float wet = 0.;
  if (uDrops > .001) {
    float still = uDrops * (1. - uDry);
    vec3 a = bead(q * 9., still * .5, .1, .34), b = bead(q * 21. + 4.7, still * .55, .1, .34);
    float col = floor(q.x * 13.);
    vec3 c = bead(vec2(q.x * 13., q.y * 3.2 - uTime * (.5 + hash(vec2(col, 2.)) * 1.3) + hash(vec2(col, 5.)) * 9.), still * .5, .12, .3);
    bend += (a.xy + b.xy + c.xy) * .055;
    wet = max(a.z, max(b.z, c.z));
    if (uDry > .001) {
      /* the blower: beads race outwards from the middle of the glass */
      vec2 d = q - vec2(uAspect * .5, .62);
      float r = max(length(d), .02);
      vec2 dir = d / r;
      vec3 w = bead(vec2(atan(d.x, -d.y) * 15., log(r) * 3.2 - uTime * 2.6), uDrops * uDry * .6, .1, .3);
      vec3 w2 = bead(vec2(atan(d.x, -d.y) * 31. + 3., log(r) * 5. - uTime * 3.4), uDrops * uDry * .5, .1, .3);
      vec2 side = vec2(-dir.y, dir.x);
      bend += (side * (w.x + w2.x) + dir * (w.y + w2.y)) * .05;
      wet = max(wet, max(w.z, w2.z));
    }
  }
  if (uRinse > .001) {
    vec2 s = vec2(q.x * 7., q.y * 1.6 - uTime * 1.5);
    float e = .06, n0 = noise(s) + noise(s * 2.3 + 9.) * .5;
    bend += vec2(noise(s + vec2(e, 0.)) + noise((s + vec2(e, 0.)) * 2.3 + 9.) * .5 - n0, (noise(s + vec2(0., e)) - noise(s)) * .7) * .55 * uRinse;
  }
  vec3 c = view(p - bend, wet > .1 ? 0. : uRinse * 1.4);
  c *= 1. - wet * .16 * smoothstep(.2, 1., length(bend) * 18.);
  c += wet * smoothstep(.55, .95, dot(normalize(bend + 1e-5), vec2(-.55, -.83))) * smoothstep(.018, .04, length(bend)) * .55;
  if (uWorld == 1) c = c * 1.28 + .02;
  float sheet = noise(vec2(q.x * 26., q.y * 1.3 - uTime * 2.6)) * .6 + noise(vec2(q.x * 61., q.y * 2.2 - uTime * 4.1)) * .4;
  c += uRinse * (vec3(.2, .24, .25) * smoothstep(.5, .85, sheet) + .05);

  /* dust, with whatever has been written or rubbed into it */
  if (uSoak < 1.) {
    vec4 d = texture(uDust, vec2(uAspect > 1. ? p.x : p.x * .62 + .19, p.y));
    float grit = noise(q * 210.) - .5;
    vec2 m = texture(uMask, p + vec2(grit, noise(q * 190. + 5.) - .5) * .0035).rg;
    float gone = smoothstep(.35, .62, m.r);
    float run = uSoak * 2.1 - (p.y * .75 + noise(vec2(q.x * 15., q.y * 1.2)) * .75 + noise(vec2(q.x * 48., q.y * 2.)) * .22);
    float left = 1. - smoothstep(-.02, .16, run);
    float ridge = smoothstep(.25, .8, m.g) * (1. - gone);
    vec3 dc = d.rgb * vec3(.93, .87, .8) * (1. + ridge * .12 + grit * .06);
    dc *= mix(1., .62, smoothstep(-.35, -.02, run) * step(.001, uSoak));
    float cover = (.9 + ridge * .08) * (1. - gone * .97) * left;
    vec3 hazy = view(p + (vec2(hash(q * 913.7), hash(q * 517.3 + 3.)) - .5) * .045, 3.);
    c = mix(c, mix(hazy, dc, .9), cover * 1.02 > 1. ? 1. : cover);
    /* the lip of dust pushed up around a finger stroke throws a small shadow */
    float lip = texture(uMask, p + vec2(-.0022, -.0036)).r - texture(uMask, p + vec2(.0016, .0026)).r;
    c *= 1. - clamp(lip, 0., 1.) * .3 * left;
  }

  /* foam */
  if (uFoamAmt > .001) {
    float fs = uAspect > 1. ? .96 / uAspect : .86;
    vec2 fu = q * fs + vec2(.02, .97 - fs - uSettle * min(.075, (.94 - fs) / 5.4));
    vec3 f = texture(uFoam, fu).rgb;
    float lum = dot(f, vec3(.333));
    float lobes = noise(vec2(q.x * 3.4, 1.)) * .3 + pow(noise(vec2(q.x * 11., 4.)), 2.) * .3;
    float front = uFoamAmt * 1.76 - (p.y + lobes + (1. - lum) * .07);
    if (uWiped > .5) {
      float x = abs(p.x - .5) * 2.;
      float behind = 1. - smoothstep(uGap - .12, uGap + .02, x);
      float streak = noise(vec2(q.x * 60., q.y * 2.4 - uSettle)) * .7 + noise(vec2(q.x * 17., q.y * 6.)) * .45;
      float keep = streak - .74 - uRinse * .5 - max(0., uSettle - 5.) * .6;
      front = mix(front, keep * .3, behind);
    }
    float shadow = smoothstep(-.07, 0., front) * .3;
    c *= 1. - shadow;
    float a = smoothstep(0., .008, front);
    float rim = smoothstep(0., .07, front);
    c = mix(c, f * mix(.66, 1.06, rim) + .16 * smoothstep(.012, .03, front) * (1. - smoothstep(.03, .07, front)), a);
  }

  /* brushes */
  if (uBrush.x > .5) {
    float g = uGap * .5;
    vec2 off = vec2(.018, .03);
    c *= 1. - max(brushAt(p - off, .5 - g, 0.).a, brushAt(p - off, .5 + g, 2.).a) * .5;
    vec4 l = brushAt(p, .5 - g, 0.), r = brushAt(p, .5 + g, 2.);
    c = c * (1. - l.a) + l.rgb;
    c = c * (1. - r.a) + r.rgb;
  }

  c = mix(c, vec3(1., .985, .95), uFlash);

  /* the car */
  vec4 k = texture(uCock, vec2(slice(p.x, uCockSize.x, uSlice.x, uSlice.y), slice(p.y, uCockSize.y, uSlice.z, uSlice.w)));
  c = c * (1. - k.a) + k.rgb * mix(uCabin, vec3(1.12, 1.09, 1.02), uFlash * .8);

  outColor = vec4(c + (hash(gl_FragCoord.xy + fract(uTime)) - .5) * .018, 1.);
}`;
