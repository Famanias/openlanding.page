import*as Wt from"./ol-vendor-react-19.js";import{createRoot as Vt}from"./ol-vendor-react-19.js";import{useCallback as ma,useState as Be}from"./ol-vendor-react-19.js";import{useEffect as wt,useMemo as fa,useRef as yt,useState as Le}from"./ol-vendor-react-19.js";import*as _e from"./ol-vendor-three-186.js";import{Canvas as bt}from"./ol-vendor-r3f-9.js";import{useCallback as gt,useEffect as ye,useRef as ae,useState as qa}from"./ol-vendor-react-19.js";import*as D from"./ol-vendor-three-186.js";import{useFrame as Ct,useThree as St}from"./ol-vendor-r3f-9.js";import{BackSide as Na,BoxGeometry as Xa,InstancedMesh as _a,Mesh as de,MeshLambertMaterial as Ka,MeshStandardMaterial as ga,PointLight as Ya,Scene as Za,Object3D as Ja}from"./ol-vendor-three-186.js";var He=class extends Za{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let o=new Xa;o.deleteAttribute("uv");let a=new ga({side:Na}),r=new ga,t=new Ya(16777215,900,28,2);t.position.set(.418,16.199,.3),this.add(t);let l=new de(o,a);l.position.set(-.757,13.219,.717),l.scale.set(31.713,28.305,28.591),this.add(l);let d=new _a(o,r,6),s=new Ja;s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),s.updateMatrix(),d.setMatrixAt(0,s.matrix),s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),s.updateMatrix(),d.setMatrixAt(1,s.matrix),s.position.set(6.167,.857,7.803),s.rotation.set(0,.561,0),s.scale.set(3.927,6.285,3.687),s.updateMatrix(),d.setMatrixAt(2,s.matrix),s.position.set(-2.017,.018,6.124),s.rotation.set(0,.333,0),s.scale.set(2.002,4.566,2.064),s.updateMatrix(),d.setMatrixAt(3,s.matrix),s.position.set(2.291,-.756,-2.621),s.rotation.set(0,-.286,0),s.scale.set(1.546,1.552,1.496),s.updateMatrix(),d.setMatrixAt(4,s.matrix),s.position.set(-2.193,-.369,-5.547),s.rotation.set(0,.516,0),s.scale.set(3.875,3.487,2.986),s.updateMatrix(),d.setMatrixAt(5,s.matrix),this.add(d);let i=new de(o,ce(50));i.position.set(-16.116,14.37,8.208),i.scale.set(.1,2.428,2.739),this.add(i);let f=new de(o,ce(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let u=new de(o,ce(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let c=new de(o,ce(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);let L=new de(o,ce(20));L.position.set(3.235,11.486,-12.541),L.scale.set(2.5,2,.1),this.add(L);let n=new de(o,ce(100));n.position.set(0,20,0),n.scale.set(1,.1,1),this.add(n)}dispose(){let o=new Set;this.traverse(a=>{a.isMesh&&(o.add(a.geometry),o.add(a.material))});for(let a of o)a.dispose()}};function ce(e){return new Ka({color:0,emissive:16777215,emissiveIntensity:e})}import{useEffect as ya,useMemo as Ie,useRef as qe}from"./ol-vendor-react-19.js";import*as V from"./ol-vendor-three-186.js";import{useFrame as Qa}from"./ol-vendor-r3f-9.js";var F={motionEnabled:!0,parallaxEnabled:!0,scrollProgress:0,ditherEnabled:!0,halftoneEnabled:!0,wireframe:!1,ditherIntensity:.72,ditherResolution:1,halftoneScale:.88,contrast:1.24,grainIntensity:.14,accentIntensity:.92,fogDensity:.0135,quality:"auto"};function pe(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let a=Math.imul(o^o>>>15,1|o);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}function xe(e,o,a){return Math.max(o,Math.min(a,e))}function $(e,o,a){return e+(o-e)*a}function Ca(e){let o=xe(e.aspect||1.7777777777777777,.35,3),a=xe(e.scrollProgress,0,1),r=xe((1.15-o)/.65,0,1),t=$(-2.6,-.4,r),l=$(3.4,3.2,r),d=$(34.5,46,r),s=$(2,4.4,r),i=$(9.4,11.2,r),f=0,u=$(39,48,r),c=a*3.8,L=-a*3.4,n=a*2.4,m=e.parallaxEnabled&&!e.isTouchDevice,x=m?xe(e.pointerX,-1,1):0,S=m?xe(e.pointerY,-1,1):0,M=x*.85,h=-S*.48,I=x*.22,w=-S*.14,C=[$(0,6.2,r),$(0,11,r),0],A=$(1,.85,r);return{position:[t+M,l+c+h,d+L],lookAt:[s+I,i+n+w,f],fov:u,planetOffset:C,planetScale:A}}function Sa(e,o,a){return e!=="auto"?e:a?"medium":o<640?"low":o<1024?"medium":"high"}function wa(e,o){return o||e==="low"?1:e==="medium"?1.5:2}import{jsx as fe,jsxs as Ue}from"./ol-vendor-react-19.js";var ja=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,$a=`
precision highp float;

uniform float uTime;
uniform float uFogDensity;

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
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

void main() {
  // Subtle slowly drifting atmospheric clouds
  vec2 drift = vec2(uTime * 0.008, uTime * 0.0025);
  float mist = fbm(vUv * vec2(4.6, 3.2) + drift);
  float fineMist = fbm(vUv * vec2(10.0, 7.0) - drift * 0.65);

  // Because the sky backdrop spans wider than the viewport for parallax margin,
  // map the visible camera frame roughly onto u in [0.18..0.82], v in [0.22..0.78]
  vec2 screenApprox = vec2(
    clamp((vUv.x - 0.18) / 0.64, 0.0, 1.0),
    clamp((vUv.y - 0.22) / 0.56, 0.0, 1.0)
  );

  // Deep near-black across left 38%, transitioning softly through misty charcoal
  // around the ringed planet to luminous aged-paper haze in upper-right
  float diag = screenApprox.x * 0.88 + screenApprox.y * 0.36 - 0.42;
  float skyGrad = smoothstep(0.02, 0.82, diag);

  // Keep left 35-40% dark negative space for hero typography
  float leftMask = smoothstep(0.24, 0.58, screenApprox.x);

  // Bright upper-right atmospheric bloom behind foreground towers
  float rightGlow = exp(-length((screenApprox - vec2(0.88, 0.80)) * vec2(1.5, 1.35)) * 2.15) * 0.72;
  // Soft atmospheric mist halo framing the ringed planet
  float planetHalo = exp(-length((screenApprox - vec2(0.52, 0.68)) * vec2(2.0, 1.8)) * 2.3) * 0.28;

  float fogBoost = clamp((uFogDensity - 0.008) * 14.0, -0.05, 0.24);

  float tone = 0.018 + skyGrad * leftMask * 0.62 + rightGlow + planetHalo;
  tone += (mist - 0.48) * (0.12 + fogBoost * 0.22) * (0.16 + leftMask * 0.84);
  tone += (fineMist - 0.5) * 0.035;

  // Deepen lower-left abyss smoothly
  float bottomLeftFade = smoothstep(0.08, 0.62, screenApprox.x + screenApprox.y * 0.46);
  tone *= mix(0.18, 1.0, bottomLeftFade);

  tone = clamp(tone, 0.012, 0.94);

  gl_FragColor = vec4(vec3(tone, tone, tone * 0.96), 1.0);
}
`,ba=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Pa=`
precision highp float;

uniform float uTime;
uniform float uOpacity;
uniform float uSpeed;
uniform float uSeed;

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

void main() {
  vec2 p = vUv * vec2(5.0, 2.8) + vec2(uTime * uSpeed + uSeed, uTime * 0.004);
  float n = noise(p) * 0.65 + noise(p * 2.1 + 3.7) * 0.35;

  // Concentrate haze toward middle-right horizon, stay subtle on left text-safe side
  float horiz = smoothstep(0.22, 0.72, vUv.x);
  float vert = smoothstep(0.0, 0.35, vUv.y) * (1.0 - smoothstep(0.65, 1.0, vUv.y));

  float alpha = smoothstep(0.32, 0.85, n) * horiz * vert * uOpacity;
  if (alpha < 0.005) discard;

  float shade = mix(0.28, 0.72, vUv.x);
  gl_FragColor = vec4(vec3(shade, shade, shade * 0.96), alpha);
}
`;function Je({motionEnabled:e,fogDensity:o,qualityTier:a}){let r=qe(null),t=qe(null),l=qe(null),d=qe(null),s=Ie(()=>new V.ShaderMaterial({uniforms:{uTime:{value:0},uFogDensity:{value:o}},vertexShader:ja,fragmentShader:$a,depthWrite:!1,fog:!1}),[]),i=Ie(()=>new V.ShaderMaterial({uniforms:{uTime:{value:0},uOpacity:{value:.22},uSpeed:{value:.018},uSeed:{value:1.7}},vertexShader:ba,fragmentShader:Pa,transparent:!0,depthWrite:!1,fog:!1}),[]),f=Ie(()=>new V.ShaderMaterial({uniforms:{uTime:{value:0},uOpacity:{value:.26},uSpeed:{value:-.011},uSeed:{value:8.3}},vertexShader:ba,fragmentShader:Pa,transparent:!0,depthWrite:!1,fog:!1}),[]),u=a==="low"?65:a==="medium"?110:165,{dustGeometry:c,dustMeta:L}=Ie(()=>{let m=pe(909101),x=new Float32Array(u*3),S=new Float32Array(u*3),M=new Float32Array(u*2);for(let I=0;I<u;I++){let w=m()<.82,C=w?-2+m()*26:-18+m()*16,A=-4+m()*28,g=w?-16+m()*28:-25-m()*35;if(x[I*3]=C,x[I*3+1]=A,x[I*3+2]=g,w&&m()<.14)S[I*3]=.66,S[I*3+1]=.95,S[I*3+2]=.23;else{let P=w?.55+m()*.35:.22+m()*.25;S[I*3]=P,S[I*3+1]=P,S[I*3+2]=P*.95}M[I*2]=(m()-.3)*.28,M[I*2+1]=.08+m()*.22}let h=new V.BufferGeometry;return h.setAttribute("position",new V.BufferAttribute(x,3)),h.setAttribute("color",new V.BufferAttribute(S,3)),{dustGeometry:h,dustMeta:M}},[u]),n=Ie(()=>new V.PointsMaterial({size:.16,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.68,depthWrite:!1}),[]);return ya(()=>{r.current&&(r.current.uniforms.uFogDensity.value=o);let m=V.MathUtils.clamp(o/.0145,.15,2.4);t.current&&(t.current.uniforms.uOpacity.value=.18*m),l.current&&(l.current.uniforms.uOpacity.value=.24*m)},[o]),ya(()=>()=>{s.dispose(),i.dispose(),f.dispose(),c.dispose(),n.dispose()},[s,i,f,c,n]),Qa((m,x)=>{if(!e)return;let S=Math.min(x,.05);if(r.current&&(r.current.uniforms.uTime.value+=S),t.current&&(t.current.uniforms.uTime.value+=S),l.current&&(l.current.uniforms.uTime.value+=S),d.current){let M=d.current.geometry.attributes.position,h=M.array;for(let I=0;I<u;I++){let w=I*3;h[w]+=L[I*2]*S,h[w+1]+=L[I*2+1]*S,h[w+1]>24.5&&(h[w+1]=-4),h[w]>25&&(h[w]=-2),h[w]<-19&&(h[w]=22)}M.needsUpdate=!0}}),Ue("group",{name:"atmosphere-layer",children:[Ue("mesh",{position:[14,24,-125],renderOrder:-10,children:[fe("planeGeometry",{args:[280,175]}),fe("primitive",{object:s,ref:r,attach:"material"})]}),Ue("mesh",{position:[10,12,-58],renderOrder:3,children:[fe("planeGeometry",{args:[125,65]}),fe("primitive",{object:f,ref:l,attach:"material"})]}),Ue("mesh",{position:[10,8,-16],renderOrder:5,children:[fe("planeGeometry",{args:[76,42]}),fe("primitive",{object:i,ref:t,attach:"material"})]}),fe("points",{ref:d,geometry:c,material:n,frustumCulled:!1})]})}import{useEffect as Qe,useMemo as ie,useRef as me}from"./ol-vendor-react-19.js";import*as U from"./ol-vendor-three-186.js";import{useFrame as et}from"./ol-vendor-r3f-9.js";import{jsx as Y,jsxs as te}from"./ol-vendor-react-19.js";var je=`
varying vec3 vNormalWorld;
varying vec3 vLocalPos;
varying vec3 vWorldPos;

void main() {
  vLocalPos = position;
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,$e=`
precision highp float;

uniform vec3 uLightDir;
uniform float uTime;
uniform float uOpacity;
uniform float uBaseDark;
uniform float uAtmosphereFade;

varying vec3 vNormalWorld;
varying vec3 vLocalPos;
varying vec3 vWorldPos;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
        mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
        mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 L = normalize(uLightDir);
  vec3 V = normalize(cameraPosition - vWorldPos);

  // Rotate sample coordinates very slowly for subtle planetary drift
  float ang = uTime * 0.012;
  float ca = cos(ang);
  float sa = sin(ang);
  vec3 sp = normalize(vLocalPos);
  vec3 rotPos = vec3(sp.x * ca - sp.z * sa, sp.y, sp.x * sa + sp.z * ca);

  // Gas giant equatorial bands + fine stormy variation
  float bands = sin(rotPos.y * 14.0 + noise(rotPos * 4.0) * 1.4) * 0.5 + 0.5;
  float detail = noise(rotPos * 9.0) * 0.5 + noise(rotPos * 18.0) * 0.25;
  float albedo = mix(0.76, 1.0, bands * 0.65 + detail * 0.35);

  // Stark crescent illumination from upper-right
  float ndotl = dot(N, L);
  float terminator = smoothstep(-0.22, 0.72, ndotl);
  // Bright sunlit upper-right rim crescent
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.4) * smoothstep(-0.15, 0.5, ndotl);

  float shade = mix(uBaseDark, 0.92 * albedo, terminator);
  shade += rim * 0.36;

  // Atmospheric separation fading planet slightly into distant sky haze
  shade = mix(shade, 0.36, uAtmosphereFade);

  vec3 col = vec3(shade, shade, shade * 0.97);
  gl_FragColor = vec4(col, uOpacity);
}
`,va=`
varying vec3 vLocalPos;
varying vec3 vWorldPos;

void main() {
  vLocalPos = position;
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,Aa=`
precision highp float;

uniform float uInnerRadius;
uniform float uOuterRadius;
uniform float uTime;
uniform float uOpacity;
uniform vec3 uPlanetCenter;
uniform float uPlanetRadius;
uniform vec3 uLightDir;

varying vec3 vLocalPos;
varying vec3 vWorldPos;

void main() {
  float r = length(vLocalPos.xy);
  float t = clamp((r - uInnerRadius) / max(0.001, uOuterRadius - uInnerRadius), 0.0, 1.0);

  // Delicate multi-band concentric ring structure matching the reference illustration:
  // thin inner arc, subtle translucent mid ring, wide Cassini gap, razor-crisp outer rings
  float innerBand  = smoothstep(0.03, 0.05, t) * (1.0 - smoothstep(0.08, 0.11, t)) * 0.85;
  float midBand    = smoothstep(0.22, 0.26, t) * (1.0 - smoothstep(0.40, 0.44, t)) * 0.34;
  float outerBand1 = smoothstep(0.64, 0.67, t) * (1.0 - smoothstep(0.71, 0.74, t)) * 0.92;
  float outerBand2 = smoothstep(0.84, 0.87, t) * (1.0 - smoothstep(0.92, 0.95, t)) * 0.88;

  // Fine concentric ringlets
  float angle = atan(vLocalPos.y, vLocalPos.x) + uTime * 0.014;
  float ringlets = 0.82 + 0.18 * sin(t * 110.0) * (0.85 + 0.15 * sin(angle * 3.0));

  float density = (innerBand + midBand + outerBand1 + outerBand2) * ringlets;

  // Soft planet shadow across the back-left arc of the rings
  vec3 rel = vWorldPos - uPlanetCenter;
  vec3 L = normalize(uLightDir);
  float proj = dot(rel, L);
  float perpDist = length(rel - L * proj);
  float shadowMask = 1.0;
  if (proj < 0.0) {
    shadowMask = smoothstep(uPlanetRadius * 0.86, uPlanetRadius * 1.08, perpDist);
  }

  float brightness = mix(0.32, 0.95, shadowMask);
  float alpha = clamp(density * uOpacity * mix(0.45, 1.0, shadowMask), 0.0, 0.95);

  if (alpha < 0.02) discard;

  gl_FragColor = vec4(vec3(brightness, brightness, brightness * 0.96), alpha);
}
`;function ea({motionEnabled:e,wireframe:o,fogDensity:a,offset:r=[0,0,0],scale:t=1}){let l=me(null),d=me(null),s=me(null),i=me(null),f=ie(()=>new U.Vector3(7.4+r[0],30.8+r[1],-85+r[2]),[r]),u=ie(()=>new U.Vector3(.86,.34,.36).normalize(),[]),c=ie(()=>new U.ShaderMaterial({uniforms:{uLightDir:{value:u},uTime:{value:0},uOpacity:{value:1},uBaseDark:{value:.14},uAtmosphereFade:{value:.1}},vertexShader:je,fragmentShader:$e,depthWrite:!0,fog:!1}),[u]),L=ie(()=>new U.ShaderMaterial({uniforms:{uInnerRadius:{value:14.8},uOuterRadius:{value:26.8},uTime:{value:0},uOpacity:{value:.92},uPlanetCenter:{value:f.clone()},uPlanetRadius:{value:11.4*t},uLightDir:{value:u}},vertexShader:va,fragmentShader:Aa,transparent:!0,side:U.DoubleSide,depthWrite:!1,fog:!1}),[u]),n=ie(()=>new U.ShaderMaterial({uniforms:{uLightDir:{value:u},uTime:{value:0},uOpacity:{value:.98},uBaseDark:{value:.14},uAtmosphereFade:{value:.06}},vertexShader:je,fragmentShader:$e,fog:!1}),[u]),m=ie(()=>new U.ShaderMaterial({uniforms:{uLightDir:{value:new U.Vector3(.6,.5,.4).normalize()},uTime:{value:0},uOpacity:{value:.36},uBaseDark:{value:.32},uAtmosphereFade:{value:.56}},vertexShader:je,fragmentShader:$e,transparent:!0,depthWrite:!1,fog:!1}),[]),x=ie(()=>new U.ShaderMaterial({uniforms:{uInnerRadius:{value:10.6},uOuterRadius:{value:14.8},uTime:{value:0},uOpacity:{value:.3},uPlanetCenter:{value:new U.Vector3(48,44,-96)},uPlanetRadius:{value:8.6},uLightDir:{value:u}},vertexShader:va,fragmentShader:Aa,transparent:!0,side:U.DoubleSide,depthWrite:!1,fog:!1}),[u]),S=me(null),M=me(null);return Qe(()=>{let h=[d.current,s.current,i.current,S.current,M.current];for(let I of h)I&&(I.wireframe=o)},[o]),Qe(()=>{let h=U.MathUtils.clamp(a*9.5,.04,.38);d.current&&(d.current.uniforms.uAtmosphereFade.value=h),s.current&&(s.current.uniforms.uPlanetCenter.value.copy(f),s.current.uniforms.uPlanetRadius.value=11.4*t)},[a,f,t]),Qe(()=>()=>{c.dispose(),L.dispose(),n.dispose(),m.dispose(),x.dispose()},[c,L,n,m,x]),et((h,I)=>{if(!e)return;let w=Math.min(I,.05);d.current&&(d.current.uniforms.uTime.value+=w),s.current&&(s.current.uniforms.uTime.value+=w),i.current&&(i.current.uniforms.uTime.value+=w),l.current&&d.current&&(l.current.rotation.z=.16+Math.sin(d.current.uniforms.uTime.value*.05)*.008)}),te("group",{name:"celestial-system",children:[te("group",{position:[f.x,f.y,f.z],scale:t,children:[te("mesh",{renderOrder:1,children:[Y("sphereGeometry",{args:[11.4,48,36]}),Y("primitive",{object:c,ref:d,attach:"material"})]}),te("mesh",{ref:l,rotation:[1.3,-.09,.16],renderOrder:2,children:[Y("ringGeometry",{args:[14.8,26.8,128,4]}),Y("primitive",{object:L,ref:s,attach:"material"})]}),te("mesh",{position:[6.8,14.4,3],renderOrder:2,children:[Y("sphereGeometry",{args:[1.45,24,18]}),Y("primitive",{object:n,ref:i,attach:"material"})]})]}),te("group",{position:[47+r[0]*.4,44.5+r[1]*.4,-96],children:[te("mesh",{renderOrder:0,children:[Y("sphereGeometry",{args:[8.6,32,24]}),Y("primitive",{object:m,ref:S,attach:"material"})]}),te("mesh",{rotation:[.55,-.35,-.4],renderOrder:0,children:[Y("ringGeometry",{args:[10.6,14.8,72,2]}),Y("primitive",{object:x,ref:M,attach:"material"})]})]})]})}import{useEffect as Ve,useMemo as Z,useRef as re}from"./ol-vendor-react-19.js";import*as v from"./ol-vendor-three-186.js";import{useFrame as nt}from"./ol-vendor-r3f-9.js";import*as B from"./ol-vendor-three-186.js";import{BufferAttribute as at,BufferGeometry as tt,Float32BufferAttribute as uo,InstancedBufferAttribute as so,InterleavedBuffer as fo,InterleavedBufferAttribute as io,TriangleFanDrawMode as no,TriangleStripDrawMode as co,TrianglesDrawMode as po,Vector3 as mo}from"./ol-vendor-three-186.js";function Ra(e,o=!1){let a=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),t=new Set(Object.keys(e[0].morphAttributes)),l={},d={},s=e[0].morphTargetsRelative,i=new tt,f=0;for(let u=0;u<e.length;++u){let c=e[u],L=0;if(a!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let n in c.attributes){if(!r.has(n))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+n+'" attribute exists among all geometries, or in none of them.'),null;l[n]===void 0&&(l[n]=[]),l[n].push(c.attributes[n]),L++}if(L!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(s!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let n in c.morphAttributes){if(!t.has(n))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;d[n]===void 0&&(d[n]=[]),d[n].push(c.morphAttributes[n])}if(o){let n;if(a)n=c.index.count;else if(c.attributes.position!==void 0)n=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;i.addGroup(f,n,u),f+=n}}if(a){let u=0,c=[];for(let L=0;L<e.length;++L){let n=e[L].index;for(let m=0;m<n.count;++m)c.push(n.getX(m)+u);u+=e[L].attributes.position.count}i.setIndex(c)}for(let u in l){let c=Ma(l[u]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;i.setAttribute(u,c)}for(let u in d){let c=d[u][0].length;if(c!==0){i.morphAttributes=i.morphAttributes||{},i.morphAttributes[u]=[];for(let L=0;L<c;++L){let n=[];for(let x=0;x<d[u].length;++x)n.push(d[u][x][L]);let m=Ma(n);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;i.morphAttributes[u].push(m)}}}return i}function Ma(e){let o,a,r,t=-1,l=0;for(let f=0;f<e.length;++f){let u=e[f];if(o===void 0&&(o=u.array.constructor),o!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(a===void 0&&(a=u.itemSize),a!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=u.normalized),r!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(t===-1&&(t=u.gpuType),t!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;l+=u.count*a}let d=new o(l),s=new at(d,a,r),i=0;for(let f=0;f<e.length;++f){let u=e[f];if(u.isInterleavedBufferAttribute){let c=i/a;for(let L=0,n=u.count;L<n;L++)for(let m=0;m<a;m++){let x=u.getComponent(L,m);s.setComponent(L+c,m,x)}}else d.set(u.array,i);i+=u.count*a}return t!==void 0&&(s.gpuType=t),s}var ka=new B.Matrix4,Oe=new B.Quaternion,Ge=new B.Euler,ze=new B.Vector3,We=new B.Vector3;function aa(e,o,a,r=0){let t=e.index?e.toNonIndexed():e.clone();e.dispose(),t.applyMatrix4(o),t.attributes.normal||t.computeVertexNormals();let l=t.attributes.position.count;if(!t.attributes.uv){let u=new Float32Array(l*2);t.setAttribute("uv",new B.BufferAttribute(u,2))}let d=new Float32Array(l*3),s=Math.min(1,Math.max(0,a)),i=Math.min(1,Math.max(0,a+r)),f=Math.min(1,Math.max(0,a*.96));for(let u=0;u<l;u++)d[u*3]=s,d[u*3+1]=i,d[u*3+2]=f;return t.setAttribute("color",new B.BufferAttribute(d,3)),t}function ta(e,o,a,r,t=0,l=0,d=0){return ze.set(o,a,r),Ge.set(t,l,d),Oe.setFromEuler(Ge),We.set(1,1,1),ka.compose(ze,Oe,We),new B.Matrix4().multiplyMatrices(e,ka)}function p(e,o,a,r,t,l,d,s,i=.85,f=0,u=0,c=0,L=0){let n=new B.BoxGeometry(a,r,t),m=ta(o,l,d,s,f,u,c);e.push(aa(n,m,i,L))}function z(e,o,a,r,t,l,d,s,i,f=.8,u=0,c=0,L=0){let n=new B.CylinderGeometry(a,r,t,l),m=ta(o,d,s,i,u,c,L);e.push(aa(n,m,f))}function ot(e,o,a,r,t,l,d,s,i,f,u,c=.9){let L=new B.SphereGeometry(a,r,t);L.scale(i,f,u);let n=ta(o,l,d,s);e.push(aa(L,n,c))}function oe(e,o,a,r,t,l,d,s,i,f=.09,u=.35,c,L=0,n){let m=l*.5,x=d*.5,S=r+s*.5,M=[[-m,-x],[m,-x],[-m,x],[m,x]];for(let[g,k]of M)p(e,o,f,s,f,a+g,S,t+k,u);let h=s/i,I=Math.hypot(l,h),w=Math.atan2(h,l),C=Math.hypot(d,h),A=Math.atan2(h,d);for(let g=0;g<=i;g++){let k=r+g*h;if(p(e,o,l,f*.85,f*.85,a,k,t+x,u),p(e,o,l,f*.85,f*.85,a,k,t-x,u),p(e,o,f*.85,f*.85,d,a-m,k,t,u),p(e,o,f*.85,f*.85,d,a+m,k,t,u),g<i){let P=k+h*.5,b=c&&n&&L>0&&n()<L,T=b?c:e,R=b?f*.72:f*.68;p(T,o,I,R,R,a,P,t+x,u,0,0,w),p(T,o,I,R,R,a,P,t+x,u,0,0,-w),p(T,o,R,R,C,a-m,P,t,u,A,0,0),p(e,o,R,R,C,a+m,P,t,u,-A,0,0)}}}function Ba(e,o,a,r,t,l,d=!0){let f=r+l*.5,u=Math.max(4,Math.floor(l/.65));if(d){p(e,o,.045,l,.045,a-.24*.5,f,t,.25),p(e,o,.045,l,.045,a+.24*.5,f,t,.25);for(let c=0;c<u;c++){let L=r+.3+c*(l/u);p(e,o,.24,.045*.8,.045*.8,a,L,t,.25)}}else{p(e,o,.045,l,.045,a,f,t-.24*.5,.25),p(e,o,.045,l,.045,a,f,t+.24*.5,.25);for(let c=0;c<u;c++){let L=r+.3+c*(l/u);p(e,o,.045*.8,.045*.8,.24,a,L,t,.25)}}}function G(e,o,a,r){let t=new B.Vector3(o,a,r).applyMatrix4(e);return[t.x,t.y,t.z]}function ee(e,o){let a=new B.Matrix4;return ze.set(e[0],e[1],e[2]),Ge.set(0,o,0),Oe.setFromEuler(Ge),We.set(1,1,1),a.compose(ze,Oe,We),a}function rt(e,o){let a=[7.4,-9.8,5.2],r=-.64,t=ee(a,r);p(e.main,t,4.7,14.8,4.9,0,7.4,0,.9),p(e.dark,t,2.2,7.6,2.6,-2,3.2,1.5,.16,0,0,-.22),p(e.main,t,2.8,5.8,3.3,-1.85,11.2,1.5,.72),p(e.dark,t,2.92,.35,3.42,-1.85,14.1,1.5,.14),p(e.dark,t,2.92,.35,3.42,-1.85,8.3,1.5,.14);for(let l=0;l<5;l++){let d=8.4+l*1.15;p(e.dark,t,.24,.56,4,2.32,d,0,.1);for(let s=-4;s<=4;s++){let i=s*.42;p(e.main,t,.28,.62,.14,2.34,d,i,.96),o()<.28&&e.windows.push({position:G(t,2.48,d,i+.21),rotationY:r+Math.PI*.5,width:.26,height:.4,phase:o()*Math.PI*2,speed:.18+o()*.35,isGreen:o()<.2})}}oe(e.scaffold,t,.1,1.2,2.66,2.5,.42,7.2,3,.075,.32,e.accent,.24,o),p(e.accent,t,.06,12.2,.06,-2.38,7.2,2.46,1),p(e.accent,t,.05,5.4,.05,-3.26,11.2,3.16,1),p(e.accent,t,.06,9.8,.06,.35,6.2,2.52,1),e.washes.push({position:G(t,.1,4.6,2.56),rotation:[0,r,0],width:2.3,height:11.5,intensity:.85,phase:.4},{position:G(t,-2.44,11.2,1.5),rotation:[0,r-Math.PI*.5,0],width:2.2,height:7,intensity:.72,phase:1.9}),z(e.main,t,1.32,1.42,8.6,14,0,19,0,.86);for(let l=0;l<6;l++){let d=15.6+l*1.35;z(e.dark,t,1.56,1.56,.28,14,0,d,0,.2)}for(let[l,d]of[[-1.35,.85],[1.35,.85],[1.48,-.45],[-1.35,-.85]])z(e.dark,t,.19,.19,8.4,8,l,19,d,.3);oe(e.scaffold,t,-2.05,14.8,.15,1.1,2.2,8.4,6,.085,.34,e.accent,.16,o),oe(e.scaffold,t,2.05,14.8,.15,1.1,2.2,8.4,6,.085,.45),Ba(e.scaffold,t,-1.48,14.8,1.58,8.4,!0),p(e.accent,t,.08,7.6,.08,-1.48,18.8,1.38,1),e.washes.push({position:G(t,-.45,16.5,1.65),rotation:[0,r,0],width:2.5,height:7.4,intensity:.92,phase:2.7}),p(e.main,t,4.9,19.8,5,0,33.1,0,.94),p(e.dark,t,5.15,.78,5.25,0,23.4,0,.14),p(e.main,t,2.1,15,.68,1.1,32.5,2.65,.86),p(e.dark,t,.52,16.5,.42,-.2,32.8,2.56,.14),p(e.dark,t,.28,4.8,2.8,2.42,27.6,.2,.12),z(e.main,t,1.02,1.02,.4,16,2.48,27.6,.2,.96,0,0,Math.PI*.5),z(e.dark,t,.64,.64,.48,16,2.52,27.6,.2,.08,0,0,Math.PI*.5);for(let l=0;l<4;l++){let d=31.2+l*2.2;p(e.dark,t,.2,.26,4.6,2.46,d,0,.18),p(e.main,t,.42,1.4,1.5,2.58,d+.9,-1,.98),o()<.5&&e.windows.push({position:G(t,2.58,d+.3,1.25),rotationY:r+Math.PI*.5,width:1,height:.2,phase:o()*Math.PI*2,speed:.22+o()*.25,isGreen:!1})}return p(e.accent,t,.065,14.5,.065,-2.46,30.8,2.48,1),p(e.accent,t,4.4,.055,.055,-.2,23.02,2.56,1),e.washes.push({position:G(t,-2.5,29.4,1.6),rotation:[0,r-Math.PI*.5,0],width:1.6,height:10.5,intensity:.72,phase:4.1}),{id:"tower-d-hero-megastructure",buildingClass:"scaffolding_tower",position:a,rotationY:r,width:5,height:43,depth:5.2,layer:"foreground"}}function lt(e,o){let a=[3.6,-8.5,-3.6],r=-.66,t=ee(a,r);p(e.main,t,3.1,26,3.5,0,13,0,.94),p(e.dark,t,2.5,.6,2.9,-.1,26.25,0,.2),p(e.main,t,1.7,13.4,2.6,2.1,15.6,-.2,1),p(e.dark,t,1.76,.28,2.68,2.1,8.85,-.2,.14);for(let l=0;l<6;l++){let d=5.5+l*3.3;p(e.dark,t,.1,.14,3.54,1.55,d,0,.22)}p(e.dark,t,.22,17.5,.38,1.52,16.2,1.05,.14),p(e.accent,t,1.9,.055,.055,-.5,17.4,1.76,1),p(e.accent,t,.055,7.6,.055,-1.56,5.8,1.76,1),e.washes.push({position:G(t,-1.62,6.2,1.1),rotation:[0,r-Math.PI*.5,0],width:1.4,height:7.2,intensity:.65,phase:.9});for(let l=0;l<10;l++)o()<.65&&e.windows.push({position:G(t,2.96,10.5+l*1.15,-.2+(o()-.5)*1.2),rotationY:r+Math.PI*.5,width:.55,height:.16,phase:o()*Math.PI*2,speed:.16+o()*.28,isGreen:o()<.16});return{id:"tower-c-brutalist-monolith",buildingClass:"brutalist_monolith",position:a,rotationY:r,width:4.4,height:26.6,depth:3.6,layer:"midground"}}function ut(e,o){let a=[17.2,-9.8,5.4],r=-.56,t=ee(a,r);p(e.main,t,3.8,31.5,4.1,0,15.75,0,.84),p(e.dark,t,3.2,2.4,3.4,-.1,32.7,0,.18),p(e.main,t,1.4,3,1.5,.9,32.5,-.8,.92),z(e.scaffold,t,.035,.12,7.5,6,-1.1,37.2,.6,.35),z(e.scaffold,t,.025,.08,5.2,6,.4,36.2,-.5,.35),p(e.scaffold,t,1.4,.07,.07,-1.1,36.2,.6,.35),oe(e.scaffold,t,-.1,1.5,2.32,3.85,.5,12.5,4,.072,.3,e.accent,.45,o),oe(e.scaffold,t,-2.16,13.5,.6,.62,2.5,12,5,.068,.32,e.accent,.38,o);for(let l of[14.2,18.8,23.6,27.4])p(e.dark,t,4.4,.3,4.6,-.15,l,.15,.15);Ba(e.scaffold,t,-2.02,2,2.08,24,!0),p(e.accent,t,.055,27,.055,-1.94,15.2,2.08,1),p(e.accent,t,3.9,.048,.048,0,14.2,2.44,1),p(e.accent,t,3.9,.048,.048,0,8,2.44,1),p(e.accent,t,.06,6.2,.06,1.94,24.8,1.45,1),e.washes.push({position:G(t,-2.02,11.4,1.35),rotation:[0,r-Math.PI*.5,0],width:1.7,height:14.5,intensity:.72,phase:3.3},{position:G(t,1.98,24.8,.5),rotation:[0,r+Math.PI*.5,0],width:1.5,height:6.5,intensity:.78,phase:5.1});for(let l=0;l<12;l++)o()<.5&&e.windows.push({position:G(t,1.94,15+l*1.25,(o()-.5)*2.6),rotationY:r+Math.PI*.5,width:.75,height:.18,phase:o()*Math.PI*2,speed:.15+o()*.3,isGreen:o()<.3});return{id:"tower-f-scaffolding-megatower",buildingClass:"scaffolding_tower",position:a,rotationY:r,width:4.5,height:38,depth:4.8,layer:"foreground"}}function st(e,o){let a=[13.2,-8.2,-1.6],r=-.52,t=ee(a,r);p(e.main,t,3.1,13.5,3,0,6.75,0,.9),p(e.main,t,2.65,7.2,2.7,-.15,16.5,0,.94),p(e.main,t,2.75,2.6,2.75,.1,13.8,.1,.96,0,0,-.18),ot(e.main,t,1.65,20,16,1.05,18.6,.35,.95,1.32,1,1),z(e.dark,t,1.54,1.54,.22,16,1.05,18.5,.35,.2,.2,0,-.35),p(e.main,t,1.08,6.6,2.2,-.82,22.9,0,.92),p(e.main,t,.88,5.8,2,.65,22.5,-.1,.98);for(let l=0;l<4;l++)p(e.dark,t,2.2,.24,.24,0,10.2+l*1.45,1.45,.16);for(let l=0;l<6;l++)o()<.6&&e.windows.push({position:G(t,1.42,9.8+l*1.35,.5),rotationY:r+Math.PI*.5,width:.65,height:.16,phase:o()*Math.PI*2,speed:.2+o()*.25,isGreen:!1});return{id:"tower-e-sculptural-dome",buildingClass:"sculptural_dome_tower",position:a,rotationY:r,width:3.6,height:26.4,depth:3.2,layer:"midground"}}function dt(e,o){let a=[-1.8,-7.8,-12.5],r=-.26,t=ee(a,r);p(e.main,t,2,9.5,2,0,4.75,0,.8),p(e.dark,t,2.9,.65,2.8,0,9.6,0,.18),p(e.scaffold,t,3.2,.22,3.1,0,10.1,0,.32),p(e.main,t,1.55,6.2,1.55,0,13,0,.88),p(e.dark,t,.22,4.8,1.15,.72,13.1,0,.16),p(e.main,t,1,1.6,1,0,16.9,0,.9),p(e.dark,t,.65,1.1,.65,0,18.2,0,.25),z(e.scaffold,t,.03,.14,6.4,8,0,21.8,0,.45),z(e.scaffold,t,.02,.06,3.8,6,-.55,19.6,.2,.4),p(e.scaffold,t,1.35,.07,.07,0,20.4,0,.45),p(e.scaffold,t,.85,.07,.07,0,22.1,0,.45),oe(e.scaffold,t,-1.15,4,.2,.45,1.2,8.5,5,.065,.3);for(let l=0;l<5;l++)o()<.6&&e.windows.push({position:G(t,.82,10.8+l*1.05,0),rotationY:r+Math.PI*.5,width:.42,height:.16,phase:o()*Math.PI*2,speed:.15+o()*.2,isGreen:!1});return{id:"tower-a-antenna-spire",buildingClass:"antenna_spire",position:a,rotationY:r,width:3.2,height:25,depth:3.1,layer:"midground"}}function ft(e,o){let a=[];{let r=[.9,-8.2,-9.4],t=-.58,l=ee(r,t);p(e.main,l,2.35,17.4,2.4,0,8.7,0,.88),p(e.dark,l,1.5,1.2,1.6,.1,17.9,0,.2),z(e.scaffold,l,.03,.06,3.2,6,.5,19.8,-.3,.4),z(e.dark,l,.16,.16,15,8,-1.24,7.8,.55,.24),z(e.dark,l,.14,.14,13.5,8,-1.24,7,-.35,.24),p(e.accent,l,.055,10.5,.055,-1.2,8.2,1.22,1),e.washes.push({position:G(l,-.4,9.2,1.26),rotation:[0,t,0],width:2,height:9.2,intensity:.84,phase:1.4}),a.push({id:"tower-b-industrial-monolith",buildingClass:"industrial_monolith",position:r,rotationY:t,width:2.4,height:19.5,depth:2.4,layer:"midground"})}{let r=[11.6,-9.8,10.4],t=-.58,l=ee(r,t);p(e.main,l,3.3,10.8,3.1,0,5.4,0,.96),p(e.main,l,2.4,2.2,2.4,-.2,11.4,-.1,1),p(e.dark,l,3.42,.5,3.22,0,9.6,0,.12);for(let d=0;d<5;d++)p(e.dark,l,.24,.32,2.6,1.64,4.2+d*1.15,0,.1);oe(e.scaffold,l,-1.85,1,1.2,.5,.9,8.2,5,.055,.28,e.accent,.42,o),p(e.accent,l,.05,9.2,.05,-1.68,5.5,1.58,1),a.push({id:"foreground-bunker-housing",buildingClass:"industrial_monolith",position:r,rotationY:t,width:3.4,height:12.5,depth:3.2,layer:"foreground"})}{let r=[21.2,-9.8,1.2],t=-.28,l=ee(r,t);p(e.main,l,4.4,34,4.6,0,17,0,.8),p(e.dark,l,4.55,.6,4.75,0,22,0,.18),p(e.dark,l,4.55,.6,4.75,0,14,0,.18),oe(e.scaffold,l,-2.35,4,.4,.7,2.4,20,8,.09,.3),a.push({id:"tower-g-right-flank",buildingClass:"industrial_monolith",position:r,rotationY:t,width:4.5,height:34,depth:4.6,layer:"midground"})}return a}function it(e,o){let a=[];for(let t=0;t<28;t++){let d=-5.8+t/27*44+(o()-.5)*2.8,s=-19-o()*34,i=Math.min(1,Math.max(.18,(d+7)/18)),f=(1.6+o()*3.2)*(.75+i*.45),u=1.8+o()*3,c=(7.5+o()*19.5)*i,L=-9.5,n=-.15-o()*.35,m=ee([d,L,s],n),x=.24+o()*.22;if(p(e.distant,m,f,c,u,0,c*.5,0,x),o()<.65){let S=f*(.48+o()*.3),M=1.6+o()*4.2;p(e.distant,m,S,M,u*.65,(o()-.5)*f*.25,c+M*.5,0,x*.9)}if(o()<.4){let S=2.2+o()*4.8;z(e.distant,m,.04,.09,S,5,(o()-.5)*f*.4,c+S*.5,0,x*.85)}a.push({id:`distant-silhouette-${t}`,buildingClass:"distant_silhouette",position:[d,L,s],rotationY:n,width:f,height:c,depth:u,layer:"distant"})}return a}function ge(e){if(e.length===0)return new B.BufferGeometry;let o=Ra(e,!1);for(let a of e)a.dispose();if(!o)throw new Error("Failed to merge procedural city geometries.");return o.computeBoundingSphere(),o.computeBoundingBox(),o}function Ta(e=204907){let o=pe(e),a={main:[],dark:[],scaffold:[],accent:[],distant:[],windows:[],washes:[]},r=[];return r.push(rt(a,o)),r.push(lt(a,o)),r.push(ut(a,o)),r.push(st(a,o)),r.push(dt(a,o)),r.push(...ft(a,o)),r.push(...it(a,o)),{mainGeometry:ge(a.main),darkDetailGeometry:ge(a.dark),scaffoldGeometry:ge(a.scaffold),accentGeometry:ge(a.accent),distantGeometry:ge(a.distant),animatedWindows:a.windows,greenWashPlanes:a.washes,buildings:r}}import{jsx as N,jsxs as Da}from"./ol-vendor-react-19.js";var ct=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,pt=`
precision highp float;

uniform float uTime;
uniform float uIntensity;
uniform float uPhase;

varying vec2 vUv;

void main() {
  // Soft vertical-biased architectural floodlight falloff (dithered into dots in post)
  vec2 centered = vUv - vec2(0.5, 0.48);
  float radial = length(centered * vec2(2.15, 1.45));
  float mask = exp(-radial * radial * 2.8) * smoothstep(1.0, 0.15, radial);

  // Slow organic industrial light pulse traveling subtly along tower seams
  float sweep = 0.78 + 0.22 * sin(vUv.y * 5.0 - uTime * 0.65 + uPhase);
  float alpha = clamp(mask * sweep * uIntensity * 0.72, 0.0, 0.92);

  if (alpha < 0.01) discard;

  // Pure saturated acid-green signal so the post-processing pass isolates it cleanly
  vec3 acidGreen = vec3(0.42, 0.98, 0.14);
  gl_FragColor = vec4(acidGreen, alpha);
}
`;function mt(){if(typeof document>"u")return null;let e=512,o=document.createElement("canvas");o.width=e,o.height=e;let a=o.getContext("2d");if(!a)return null;let r=pe(77312);a.fillStyle="#e5e3d8",a.fillRect(0,0,e,e),a.strokeStyle="rgba(20, 22, 18, 0.28)",a.lineWidth=2;let t=8,l=4;for(let s=0;s<t;s++){let i=s/t*e;a.beginPath(),a.moveTo(0,i),a.lineTo(e,i),a.stroke();for(let f=0;f<l;f++){let u=f/l*e,c=Math.floor(205+(r()-.5)*34);a.fillStyle=`rgba(${c}, ${c}, ${c-8}, 0.35)`,a.fillRect(u+2,i+2,e/l-4,e/t-4)}}for(let s=0;s<l;s++){let i=s/l*e;a.beginPath(),a.moveTo(i,0),a.lineTo(i,e),a.stroke()}a.strokeStyle="rgba(15, 17, 13, 0.55)";for(let s=0;s<14;s++){a.lineWidth=.8+r()*1.4;let i=r()*e,f=r()*e;a.beginPath(),a.moveTo(i,f);let u=4+Math.floor(r()*5);for(let c=0;c<u;c++)i+=(r()-.5)*44,f+=12+r()*34,a.lineTo(i,f);a.stroke()}for(let s=0;s<1600;s++){let i=r()*e,f=r()*e,u=r()<.65;a.fillStyle=u?"rgba(20, 22, 18, 0.14)":"rgba(250, 248, 238, 0.16)",a.fillRect(i,f,1+r()*3,1+r()*6)}let d=new v.CanvasTexture(o);return d.wrapS=v.RepeatWrapping,d.wrapT=v.RepeatWrapping,d.repeat.set(2,4),d.colorSpace=v.SRGBColorSpace,d.needsUpdate=!0,d}var Ce=new v.Object3D,Se=new v.Color;function oa({motionEnabled:e,wireframe:o,accentIntensity:a}){let r=Z(()=>Ta(204907),[]),t=Z(()=>mt(),[]),l=re(null),d=re(null),s=re([]),i=re(0),f=Z(()=>new v.MeshStandardMaterial({color:16777215,map:t,vertexColors:!0,roughness:.88,metalness:.12,envMapIntensity:.22}),[t]),u=Z(()=>new v.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.65,metalness:.28,envMapIntensity:.18}),[]),c=Z(()=>new v.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.52,metalness:.4,envMapIntensity:.34}),[]),L=Z(()=>new v.MeshStandardMaterial({color:16777215,vertexColors:!0,roughness:.96,metalness:.05,envMapIntensity:.12}),[]),n=Z(()=>new v.MeshBasicMaterial({color:new v.Color(5439262),transparent:!0,opacity:.92}),[]),m=Z(()=>new v.PlaneGeometry(1,1),[]),x=Z(()=>new v.MeshBasicMaterial({color:16777215,transparent:!0,opacity:.9,side:v.DoubleSide}),[]),S=Z(()=>r.greenWashPlanes.map(C=>new v.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:C.intensity*a},uPhase:{value:C.phase}},vertexShader:ct,fragmentShader:pt,transparent:!0,depthWrite:!1,blending:v.AdditiveBlending,side:v.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),[r.greenWashPlanes]);Ve(()=>{let C=l.current;C&&(r.animatedWindows.forEach((A,g)=>{Ce.position.set(A.position[0],A.position[1],A.position[2]),Ce.rotation.set(0,A.rotationY,0),Ce.scale.set(A.width,A.height,1),Ce.updateMatrix(),C.setMatrixAt(g,Ce.matrix),Se.setRGB(.15,.15,.14),C.setColorAt(g,Se)}),C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0),C.computeBoundingSphere())},[r.animatedWindows]);let M=re(null),h=re(null),I=re(null),w=re(null);return Ve(()=>{let C=[M.current,h.current,I.current,w.current];for(let A of C)A&&(A.wireframe=o)},[o]),Ve(()=>{d.current&&(d.current.opacity=v.MathUtils.clamp(a*.9,0,1),d.current.visible=a>.02),s.current.forEach((C,A)=>{C&&r.greenWashPlanes[A]&&(C.uniforms.uIntensity.value=r.greenWashPlanes[A].intensity*a)})},[a,r.greenWashPlanes]),Ve(()=>()=>{r.mainGeometry.dispose(),r.darkDetailGeometry.dispose(),r.scaffoldGeometry.dispose(),r.accentGeometry.dispose(),r.distantGeometry.dispose(),m.dispose(),x.dispose(),f.dispose(),u.dispose(),c.dispose(),L.dispose(),n.dispose(),t?.dispose(),S.forEach(C=>C.dispose())},[r,m,x,f,u,c,L,n,t,S]),nt((C,A)=>{let g=e?Math.min(A,.05):0;i.current+=g;let k=i.current;for(let b=0;b<s.current.length;b++){let T=s.current[b];T&&(T.uniforms.uTime.value=k)}if(d.current&&a>.02){let b=.88+.12*Math.sin(k*.85);d.current.opacity=v.MathUtils.clamp(a*.9*b,0,1)}let P=l.current;if(P&&r.animatedWindows.length>0){for(let b=0;b<r.animatedWindows.length;b++){let T=r.animatedWindows[b],R=Math.sin(k*T.speed+T.phase),_=v.MathUtils.smoothstep(R,.58,.92);if(T.isGreen&&a>.05){let q=_*.92*Math.min(1.2,a);Se.setRGB(q*.45,q,q*.16)}else{let q=.06+_*.82;Se.setRGB(q,q,q*.94)}P.setColorAt(b,Se)}P.instanceColor&&(P.instanceColor.needsUpdate=!0)}}),Da("group",{name:"megacity-skyline",children:[N("mesh",{geometry:r.mainGeometry,children:N("primitive",{object:f,ref:M,attach:"material"})}),N("mesh",{geometry:r.darkDetailGeometry,children:N("primitive",{object:u,ref:h,attach:"material"})}),N("mesh",{geometry:r.scaffoldGeometry,children:N("primitive",{object:c,ref:I,attach:"material"})}),N("mesh",{geometry:r.distantGeometry,children:N("primitive",{object:L,ref:w,attach:"material"})}),N("mesh",{geometry:r.accentGeometry,children:N("primitive",{object:n,ref:d,attach:"material"})}),r.greenWashPlanes.map((C,A)=>Da("mesh",{position:C.position,rotation:C.rotation,renderOrder:6,children:[N("planeGeometry",{args:[C.width,C.height]}),N("primitive",{object:S[A],ref:g=>{s.current[A]=g},attach:"material"})]},`wash-${A}`)),r.animatedWindows.length>0&&N("instancedMesh",{ref:l,args:[m,x,r.animatedWindows.length],frustumCulled:!1})]})}import{useEffect as Ea,useRef as we}from"./ol-vendor-react-19.js";import*as J from"./ol-vendor-three-186.js";import{useFrame as Lt,useThree as ht}from"./ol-vendor-r3f-9.js";var ra=new J.Vector3,la=new J.Vector3,ua=new J.Vector3(1.9,9.8,0);function sa({parallaxEnabled:e,scrollProgress:o,resetCameraToken:a,onPlanetTransform:r}){let{size:t}=ht(),l=we({x:0,y:0}),d=we({x:0,y:0}),s=we(!1),i=we(!1),f=we(-1);return Ea(()=>{if(typeof window>"u")return;s.current=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window&&window.innerWidth<900;let u=L=>{if(L.pointerType==="touch")return;let n=L.clientX/Math.max(1,window.innerWidth)*2-1,m=L.clientY/Math.max(1,window.innerHeight)*2-1;l.current.x=J.MathUtils.clamp(n,-1,1),l.current.y=J.MathUtils.clamp(m,-1,1)},c=()=>{l.current.x=0,l.current.y=0};return window.addEventListener("pointermove",u,{passive:!0}),document.addEventListener("pointerleave",c),()=>{window.removeEventListener("pointermove",u),document.removeEventListener("pointerleave",c)}},[]),Ea(()=>{a>0&&(l.current.x=0,l.current.y=0)},[a]),Lt((u,c)=>{let L=Math.min(c,.05),n=t.width/Math.max(1,t.height),m=u.camera,x=1-Math.exp(-5.2*L),S=e&&!s.current?l.current.x:0,M=e&&!s.current?l.current.y:0;d.current.x+=(S-d.current.x)*x,d.current.y+=(M-d.current.y)*x;let h=Ca({aspect:n,pointerX:d.current.x,pointerY:d.current.y,scrollProgress:o,parallaxEnabled:e,isTouchDevice:s.current});if(r&&Math.abs(n-f.current)>.015&&(f.current=n,r(h.planetOffset,h.planetScale)),ra.set(h.position[0],h.position[1],h.position[2]),la.set(h.lookAt[0],h.lookAt[1],h.lookAt[2]),!i.current)m.position.copy(ra),ua.copy(la),i.current=!0;else{let I=1-Math.exp(-6.5*L);m.position.lerp(ra,I),ua.lerp(la,I)}m instanceof J.PerspectiveCamera&&Math.abs(m.fov-h.fov)>.05&&(m.fov=J.MathUtils.lerp(m.fov,h.fov,1-Math.exp(-8*L)),m.updateProjectionMatrix()),m.lookAt(ua)}),null}import*as Ne from"./ol-vendor-three-186.js";var Fa=`
// 45-degree rotated halftone screening returning a binary-ish smooth dot coverage
// value in [0, 1] for an input luminance in [0, 1].
float computeHalftoneScreen(vec2 fragCoord, float luminance, float scale, float resolutionScale) {
  // Cell spacing in screen pixels (~3.2px at scale=1.0 for refined print screen tone)
  float cellSize = max(2.0, 3.25 * scale * resolutionScale);

  // Rotate coordinates by 45 degrees (classic offset print / manga tone angle)
  const float c = 0.70710678;
  const float s = 0.70710678;
  vec2 rotCoord = vec2(
    fragCoord.x * c - fragCoord.y * s,
    fragCoord.x * s + fragCoord.y * c
  );

  vec2 cellUv = fract(rotCoord / cellSize) - 0.5;
  float dist = length(cellUv);

  // Dual-polarity print halftone:
  // In dark tones (<0.5), small bright dots grow on dark ink;
  // In bright tones (>=0.5), small dark dots shrink on aged-paper stock.
  float clampedLuma = clamp(luminance, 0.0, 1.0);
  float aa = 0.095;

  if (clampedLuma < 0.5) {
    float dotRadius = sqrt(clampedLuma * 2.0) * 0.45;
    return 1.0 - smoothstep(dotRadius - aa, dotRadius + aa, dist);
  } else {
    float holeRadius = sqrt((1.0 - clampedLuma) * 2.0) * 0.45;
    return smoothstep(holeRadius - aa, holeRadius + aa, dist);
  }
}

// Coarser secondary halftone strictly for acid-green light fadeouts so green glow
// dissolves into printed dots rather than smooth neon bloom.
float computeAccentHalftone(vec2 fragCoord, float greenStrength, float scale, float resolutionScale) {
  float cellSize = max(1.8, 2.9 * scale * resolutionScale);
  const float c = 0.8660254; // 30-degree secondary ink plate angle
  const float s = 0.5;
  vec2 rotCoord = vec2(
    fragCoord.x * c - fragCoord.y * s,
    fragCoord.x * s + fragCoord.y * c
  );
  vec2 cellUv = fract(rotCoord / cellSize) - 0.5;
  float dist = length(cellUv);
  float radius = sqrt(clamp(greenStrength, 0.0, 1.0)) * 0.5;
  return 1.0 - smoothstep(radius - 0.095, radius + 0.095, dist);
}
`;var xt=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,It=`
precision highp float;

uniform sampler2D tDiffuse;
uniform vec2 uResolution;
uniform float uTime;
uniform float uDitherEnabled;
uniform float uHalftoneEnabled;
uniform float uDitherIntensity;
uniform float uDitherResolution;
uniform float uHalftoneScale;
uniform float uContrast;
uniform float uGrainIntensity;
uniform float uAccentIntensity;

varying vec2 vUv;

// Exact 8x8 Bayer ordered dithering matrix normalized to [0, 1]
float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x / 2.0 + a.y * a.y * 0.75);
}

float bayer4(vec2 a) {
  return bayer2(0.5 * a) * 0.25 + bayer2(a);
}

float bayer8(vec2 a) {
  return bayer4(0.5 * a) * 0.25 + bayer2(a);
}

// Stable screen-space monochromatic paper grain (zero rapid TV-static flickering)
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float paperGrain(vec2 fragCoord) {
  float fine = hash12(floor(fragCoord));
  float fiber = hash12(floor(fragCoord * vec2(0.45, 1.35)) + 17.3);
  return mix(fine, fiber, 0.35) - 0.5;
}

${Fa}

// Map scalar tone [0, 1] onto the curated 5-stop monochrome print palette
vec3 sampleMonochromePalette(float tone) {
  const vec3 cNearBlack = vec3(0.039, 0.043, 0.035); // #0A0B09
  const vec3 cCharcoal  = vec3(0.137, 0.145, 0.125); // #232520
  const vec3 cDarkGray  = vec3(0.314, 0.322, 0.290); // #50524A
  const vec3 cAgedPaper = vec3(0.827, 0.816, 0.729); // #D3D0BA
  const vec3 cBoneWhite = vec3(0.933, 0.922, 0.847); // #EEEBD8

  float t = clamp(tone, 0.0, 1.0);
  if (t < 0.24) {
    return mix(cNearBlack, cCharcoal, t / 0.24);
  } else if (t < 0.50) {
    return mix(cCharcoal, cDarkGray, (t - 0.24) / 0.26);
  } else if (t < 0.82) {
    return mix(cDarkGray, cAgedPaper, (t - 0.50) / 0.32);
  } else {
    return mix(cAgedPaper, cBoneWhite, (t - 0.82) / 0.18);
  }
}

void main() {
  vec2 fragCoord = vUv * uResolution;

  // Sample scene render target
  vec4 raw = texture2D(tDiffuse, vUv);

  // Subtle screen-print ink plate registration offset (~0.75px) on acid-green channel
  vec2 regOffset = vec2(0.75, -0.5) / max(uResolution, vec2(1.0));
  vec4 shifted = texture2D(tDiffuse, clamp(vUv + regOffset, 0.0, 1.0));

  // Separate acid-green illumination independently from grayscale architecture
  float greenRaw = max(0.0, raw.g - max(raw.r * 0.72, raw.b * 1.25));
  float greenShifted = max(0.0, shifted.g - max(shifted.r * 0.72, shifted.b * 1.25));
  float greenSignal = clamp(max(greenRaw, greenShifted * 0.82) * 1.65 * uAccentIntensity, 0.0, 1.25);

  // Grayscale luminance from neutral architecture + planet + sky
  // Subtract green contribution slightly so monochrome structure stays crisp underneath
  vec3 neutralRgb = vec3(raw.r, min(raw.g, max(raw.r, raw.b) * 1.05 + 0.02), raw.b);
  float luma = dot(neutralRgb, vec3(0.299, 0.587, 0.114));

  // Contrast curve tuned for high-contrast sci-fi ink-and-paper illustration
  luma = clamp((luma - 0.44) * uContrast + 0.44, 0.0, 1.0);
  luma = pow(luma, 1.08);

  // Subtle dark editorial shading across left 35% negative space so hero text stays razor crisp
  float leftShadow = mix(0.32, 1.0, smoothstep(0.05, 0.46, vUv.x + vUv.y * 0.22));
  luma *= leftShadow;

  // Paper grain added subtly before dithering for authentic lithograph texture
  float grain = paperGrain(fragCoord) * uGrainIntensity;
  float workingLuma = clamp(luma + grain * 0.48, 0.0, 1.0);

  // Effective tone begins as continuous grayscale
  float finalTone = workingLuma;

  // 1. 8x8 Ordered Bayer Dithering across 5-level print quantization
  if (uDitherEnabled > 0.5) {
    vec2 ditherCoord = floor(fragCoord / max(1.0, uDitherResolution));
    float bayer = bayer8(ditherCoord) - 0.5;
    float levels = 4.0; // 5 discrete tonal stops (0..4)
    float quantized = floor(clamp(workingLuma + bayer * (0.82 / levels), 0.0, 0.9999) * levels + 0.5) / levels;
    finalTone = mix(workingLuma, quantized, clamp(uDitherIntensity, 0.0, 1.0));
  }

  // 2. Rotated 45-degree Halftone Dot Screening
  if (uHalftoneEnabled > 0.5) {
    float dotVal = computeHalftoneScreen(fragCoord, workingLuma, uHalftoneScale, uDitherResolution);
    // Keep deep shadows rich near-black; apply halftone across dark-mid to highlight tones
    float midtoneWeight = smoothstep(0.065, 0.22, workingLuma) * (1.0 - smoothstep(0.92, 0.995, workingLuma) * 0.35);
    float halftoneMix = 0.58 * midtoneWeight;
    float screened = mix(finalTone, dotVal, halftoneMix);
    finalTone = mix(finalTone, screened, clamp(0.42 + uDitherIntensity * 0.58, 0.0, 1.0));
  }

  // Map scalar tone to our strict monochrome palette
  vec3 color = sampleMonochromePalette(finalTone);

  // Subtle tactile paper grain overlay on top of palette
  color += vec3(grain * 0.22, grain * 0.22, grain * 0.18);

  // 3. Selective Acid-Green Architectural Illumination (#A8F23A)
  if (greenSignal > 0.015) {
    const vec3 cAcidGreen = vec3(0.659, 0.949, 0.227); // #A8F23A
    const vec3 cAcidDeep  = vec3(0.28, 0.54, 0.08);

    float gMask = greenSignal;
    if (uHalftoneEnabled > 0.5 || uDitherEnabled > 0.5) {
      float gDot = computeAccentHalftone(fragCoord, greenSignal, uHalftoneScale, uDitherResolution);
      vec2 dCoord = floor(fragCoord / max(1.0, uDitherResolution));
      float gBayer = step(bayer8(dCoord), greenSignal * 1.08);
      float pattern = uHalftoneEnabled > 0.5 ? mix(gBayer, gDot, 0.72) : gBayer;
      // Preserve fine crisp edges on intense thin seams (>0.82), dither soft washes cleanly
      float coreLine = smoothstep(0.82, 0.98, greenSignal);
      gMask = max(coreLine, pattern * smoothstep(0.03, 0.14, greenSignal));
    }

    vec3 greenInk = mix(cAcidDeep, cAcidGreen, smoothstep(0.18, 0.80, greenSignal));
    color = mix(color, greenInk, clamp(gMask * 0.88, 0.0, 0.92));
  }

  // Subtle dark editorial vignette framing bottom-left shadow depth
  vec2 vigUv = vUv - vec2(0.62, 0.52);
  float vig = 1.0 - smoothstep(0.50, 1.12, length(vigUv * vec2(1.08, 0.96))) * 0.34;
  color *= vig;

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;function Ha(){return new Ne.ShaderMaterial({uniforms:{tDiffuse:{value:null},uResolution:{value:new Ne.Vector2(1440,900)},uTime:{value:0},uDitherEnabled:{value:1},uHalftoneEnabled:{value:1},uDitherIntensity:{value:.78},uDitherResolution:{value:1},uHalftoneScale:{value:1.05},uContrast:{value:1.18},uGrainIntensity:{value:.16},uAccentIntensity:{value:1.05}},vertexShader:xt,fragmentShader:It,depthTest:!1,depthWrite:!1})}import{Fragment as Ua,jsx as X,jsxs as Oa}from"./ol-vendor-react-19.js";function da({settings:e,qualityTier:o,isSoftwareGl:a,isVisible:r,resetCameraToken:t,onStatsUpdate:l}){let{gl:d,size:s,invalidate:i}=St(),[f,u]=qa({offset:[0,0,0],scale:1}),c=gt((g,k)=>{u(P=>Math.abs(P.offset[0]-g[0])<.05&&Math.abs(P.offset[1]-g[1])<.05&&Math.abs(P.scale-k)<.005?P:{offset:g,scale:k})},[]),L=ae(e),n=ae(l),m=ae(r);ye(()=>{L.current=e,n.current=l,m.current=r},[e,l,r]);let x=ae(null),[S,M]=qa(null);ye(()=>{let g=new D.WebGLRenderTarget(1,1,{minFilter:D.LinearFilter,magFilter:D.LinearFilter,format:D.RGBAFormat,type:D.UnsignedByteType,depthBuffer:!0,stencilBuffer:!1}),k=new D.Scene,P=new D.OrthographicCamera(-1,1,1,-1,0,1),b=Ha(),T=new D.PlaneGeometry(2,2),R=new D.Mesh(T,b);R.frustumCulled=!1,k.add(R);let _=d.getPixelRatio(),q=Math.max(1,Math.floor(s.width*_)),K=Math.max(1,Math.floor(s.height*_));g.setSize(q,K),b.uniforms.uResolution.value.set(q,K),x.current={rt:g,postScene:k,postCamera:P,postMaterial:b,quadGeo:T};let E=new D.PMREMGenerator(d),Q=new He,j=E.fromScene(Q,.04);Q.dispose(),E.dispose();let ne=window.requestAnimationFrame(()=>{M(j.texture),i()});return()=>{window.cancelAnimationFrame(ne),M(null),j.dispose(),g.dispose(),b.dispose(),T.dispose(),x.current=null}},[d]),ye(()=>{let g=x.current;if(!g)return;let k=d.getPixelRatio(),P=Math.max(1,Math.floor(s.width*k)),b=Math.max(1,Math.floor(s.height*k));g.rt.setSize(P,b),g.postMaterial.uniforms.uResolution.value.set(P,b),i()},[d,s.width,s.height,i]),ye(()=>{i()},[e,o,t,i]);let h=ae(null),I=ae(!1);ye(()=>()=>{h.current!==null&&(window.clearTimeout(h.current),h.current=null)},[]);let w=ae(0),C=ae(0),A=ae(0);return Ct((g,k)=>{if(!m.current)return;let P=x.current;if(!P)return;let b=L.current,T=Math.min(k,.1);b.motionEnabled&&(A.current+=T);let R=P.postMaterial.uniforms;R.tDiffuse.value=P.rt.texture,R.uTime.value=A.current,R.uDitherEnabled.value=b.ditherEnabled?1:0,R.uHalftoneEnabled.value=b.halftoneEnabled?1:0,R.uDitherIntensity.value=b.ditherIntensity,R.uDitherResolution.value=b.ditherResolution,R.uHalftoneScale.value=b.halftoneScale,R.uContrast.value=b.contrast,R.uGrainIntensity.value=b.grainIntensity,R.uAccentIntensity.value=b.accentIntensity,g.gl.setRenderTarget(P.rt),g.gl.clear(),g.gl.render(g.scene,g.camera);let _=g.gl.info.render.calls,q=g.gl.info.render.triangles;g.gl.setRenderTarget(null),g.gl.render(P.postScene,P.postCamera),w.current+=1;let K=performance.now();if(C.current===0)C.current=K;else if(K-C.current>=400){let E=(K-C.current)/1e3,Q=Math.round(w.current/Math.max(.001,E));w.current=0,C.current=K,n.current?.({fps:Q,drawCalls:_+1,triangles:q+2})}if(a&&b.motionEnabled&&!I.current){I.current=!0;let E=g.gl.getContext(),Q=()=>{I.current=!1,m.current&&L.current.motionEnabled&&i()};if(typeof WebGL2RenderingContext<"u"&&E instanceof WebGL2RenderingContext){let j=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);E.flush();let ne=()=>{(j?E.getSyncParameter(j,E.SYNC_STATUS):E.SIGNALED)===E.UNSIGNALED?h.current=window.setTimeout(ne,8):(j&&E.deleteSync(j),h.current=window.setTimeout(Q,85))};h.current=window.setTimeout(ne,8)}else h.current=window.setTimeout(Q,110)}},1),Oa(Ua,{children:[X("color",{attach:"background",args:["#0a0b09"]}),S&&X("primitive",{object:S,attach:"environment"}),X("fogExp2",{attach:"fog",args:["#111310",e.fogDensity]}),X("directionalLight",{position:[54,20,14],intensity:4.2,color:"#faf7eb"}),X("hemisphereLight",{args:["#585a52","#060705",.14]}),X("directionalLight",{position:[24,30,-24],intensity:1.15,color:"#e4e2d0"}),e.accentIntensity>.05&&Oa(Ua,{children:[X("pointLight",{position:[5.2,4.8,6.6],color:"#7aff24",intensity:6.5*e.accentIntensity,distance:12,decay:2}),X("pointLight",{position:[14.8,10.2,7.2],color:"#7aff24",intensity:5*e.accentIntensity,distance:11,decay:2})]}),X(Je,{motionEnabled:e.motionEnabled,fogDensity:e.fogDensity,qualityTier:o}),X(ea,{motionEnabled:e.motionEnabled,wireframe:e.wireframe,fogDensity:e.fogDensity,offset:f.offset,scale:f.scale}),X(oa,{motionEnabled:e.motionEnabled,wireframe:e.wireframe,accentIntensity:e.accentIntensity}),X(sa,{parallaxEnabled:e.parallaxEnabled,scrollProgress:e.scrollProgress,resetCameraToken:t,onPlanetTransform:c})]})}import{jsx as Xe}from"./ol-vendor-react-19.js";function Pt(){if(typeof document>"u")return{supported:!0,isSoftware:!1};try{let e=document.createElement("canvas"),o=e.getContext("webgl2")||e.getContext("webgl");if(!o)return{supported:!1,isSoftware:!0};let a=o.getExtension("WEBGL_debug_renderer_info"),r=a?a.UNMASKED_RENDERER_WEBGL:o.RENDERER,t=String(o.getParameter(r)||"");return o.getExtension("WEBGL_lose_context")?.loseContext(),{supported:!0,isSoftware:/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(t)}}catch{return{supported:!1,isSoftware:!0}}}function ia({motionEnabled:e=F.motionEnabled,parallaxEnabled:o=F.parallaxEnabled,scrollProgress:a=F.scrollProgress,ditherEnabled:r=F.ditherEnabled,halftoneEnabled:t=F.halftoneEnabled,wireframe:l=F.wireframe,ditherIntensity:d=F.ditherIntensity,ditherResolution:s=F.ditherResolution,halftoneScale:i=F.halftoneScale,contrast:f=F.contrast,grainIntensity:u=F.grainIntensity,accentIntensity:c=F.accentIntensity,fogDensity:L=F.fogDensity,quality:n=F.quality,resetCameraToken:m=0,onStatsUpdate:x,className:S=""}){let M=yt(null),[h,I]=Le(!1),[w,C]=Le({supported:!0,isSoftware:!1}),[A,g]=Le(!1),[k,P]=Le(!1),[b,T]=Le(!0),[R,_]=Le(1440);wt(()=>{let se=window.matchMedia("(prefers-reduced-motion: reduce)"),Te=window.requestAnimationFrame(()=>{I(!0),C(Pt()),_(window.innerWidth),P(se.matches)}),De=Ze=>P(Ze.matches);se.addEventListener("change",De);let Ee=()=>_(window.innerWidth);window.addEventListener("resize",Ee,{passive:!0});let Fe=()=>{T(!document.hidden)};document.addEventListener("visibilitychange",Fe);let Ye=null;return M.current&&typeof IntersectionObserver<"u"&&(Ye=new IntersectionObserver(Ze=>{let Ia=Ze[0];Ia&&T(Ia.isIntersecting&&!document.hidden)},{threshold:.02}),Ye.observe(M.current)),()=>{window.cancelAnimationFrame(Te),se.removeEventListener("change",De),window.removeEventListener("resize",Ee),document.removeEventListener("visibilitychange",Fe),Ye?.disconnect()}},[]);let q=e&&!k,K=o&&!k,E=fa(()=>Sa(n,R,w.isSoftware),[n,R,w.isSoftware]),Q=fa(()=>wa(E,w.isSoftware),[E,w.isSoftware]),j=fa(()=>({motionEnabled:q,parallaxEnabled:K,scrollProgress:a,ditherEnabled:r,halftoneEnabled:t,wireframe:l,ditherIntensity:d,ditherResolution:s,halftoneScale:i,contrast:f,grainIntensity:u,accentIntensity:c,fogDensity:L,quality:n}),[q,K,a,r,t,l,d,s,i,f,u,c,L,n]),ne=!b||w.isSoftware?"demand":"always";return Xe("div",{ref:M,"data-testid":"dither-city-canvas-container","data-state":A?"context-lost":h?"ready":"initializing","data-dither":r?"on":"off","data-halftone":t?"on":"off","data-wireframe":l?"on":"off","data-motion":q?"on":"off",className:`fixed inset-0 w-full h-full bg-[#0A0B09] overflow-hidden select-none ${S}`,children:h&&w.supported&&!A?Xe(bt,{frameloop:ne,dpr:[1,Q],camera:{position:[-2.6,3.4,34.5],fov:39,near:.5,far:300},gl:{antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!0,toneMapping:_e.ACESFilmicToneMapping,toneMappingExposure:1.05},onCreated:({gl:se})=>{se.outputColorSpace=_e.SRGBColorSpace;let Te=se.domElement,De=Fe=>{Fe.preventDefault(),g(!0)},Ee=()=>{g(!1)};Te.addEventListener("webglcontextlost",De,!1),Te.addEventListener("webglcontextrestored",Ee,!1)},style:{width:"100%",height:"100%",display:"block"},children:Xe(da,{settings:j,qualityTier:E,isSoftwareGl:w.isSoftware,isVisible:b,resetCameraToken:m,onStatsUpdate:x})}):Xe("div",{"aria-hidden":"true",className:"w-full h-full bg-gradient-to-tr from-[#0A0B09] via-[#171915] to-[#2e302a]"})})}import{motion as Ht,AnimatePresence as qt}from"./ol-vendor-motion-14.js";import{forwardRef as At,createElement as Mt}from"./ol-vendor-react-19.js";var Ga=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ke=(...e)=>e.filter((o,a,r)=>!!o&&o.trim()!==""&&r.indexOf(o)===a).join(" ").trim();import{forwardRef as vt,createElement as Wa}from"./ol-vendor-react-19.js";var za={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var Va=vt(({color:e="currentColor",size:o=24,strokeWidth:a=2,absoluteStrokeWidth:r,className:t="",children:l,iconNode:d,...s},i)=>Wa("svg",{ref:i,...za,width:o,height:o,stroke:e,strokeWidth:r?Number(a)*24/Number(o):a,className:Ke("lucide",t),...s},[...d.map(([f,u])=>Wa(f,u)),...Array.isArray(l)?l:[l]]));var W=(e,o)=>{let a=At(({className:r,...t},l)=>Mt(Va,{ref:l,iconNode:o,className:Ke(`lucide-${Ga(e)}`,r),...t}));return a.displayName=`${e}`,a};var Rt=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],be=W("ArrowUpRight",Rt);var kt=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Pe=W("ChevronDown",kt);var Bt=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],ve=W("ChevronUp",Bt);var Tt=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Ae=W("EyeOff",Tt);var Dt=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Me=W("Eye",Dt);var Et=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Re=W("RotateCcw",Et);var Ft=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],ke=W("SlidersHorizontal",Ft);import{Fragment as na,jsx as O,jsxs as le}from"./ol-vendor-react-19.js";function ca({visible:e,onToggleVisible:o,onPrimaryAction:a}){return le(na,{children:[le("header",{className:"fixed top-0 left-0 right-0 z-20 flex items-center justify-between gap-4 px-5 py-4 sm:px-10 sm:py-6 bg-gradient-to-b from-[#0A0B09]/85 via-[#0A0B09]/35 to-transparent pointer-events-none",children:[le("div",{className:"pointer-events-auto flex items-center gap-2.5 text-[11px] sm:text-xs tracking-[0.2em] text-[#D3D0BA] uppercase font-mono whitespace-nowrap shrink-0",children:[O("span",{children:"OpenLanding"}),O("span",{"aria-hidden":"true",className:"text-[#50524A]",children:"/"}),O("span",{className:"text-[#EEEBD8]",children:"Sector 09"})]}),O("button",{type:"button",onClick:o,"aria-pressed":!e,"aria-label":e?"Hide hero overlay to inspect scenery":"Show hero overlay",className:"pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-mono tracking-wider text-[#EEEBD8] bg-[#0A0B09]/90 border border-[#D3D0BA]/30 hover:border-[#A8F23A] hover:text-[#A8F23A] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8F23A]",children:e?le(na,{children:[O(Ae,{className:"w-3.5 h-3.5","aria-hidden":"true"}),O("span",{children:"Hide Overlay"})]}):le(na,{children:[O(Me,{className:"w-3.5 h-3.5","aria-hidden":"true"}),O("span",{children:"Show Overlay"})]})})]}),O(qt,{children:e&&O(Ht.main,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},exit:{opacity:0,y:8},transition:{duration:.22,ease:[.16,1,.3,1]},className:"fixed inset-y-0 left-0 z-10 flex flex-col justify-center w-full max-w-[38rem] px-6 sm:px-10 md:px-14 pointer-events-none",children:le("div",{className:"pointer-events-auto max-w-md sm:max-w-lg rounded-none bg-[#0A0B09]/55 sm:bg-transparent p-5 sm:p-0 border border-[#D3D0BA]/15 sm:border-0",children:[O("p",{className:"font-mono text-xs tracking-[0.2em] text-[#D3D0BA]/80 mb-4",children:"Procedural WebGL Megastructure Canvas"}),le("h1",{className:"font-display font-black tracking-tight text-[#EEEBD8] leading-[0.94] text-[clamp(2.75rem,6.2vw,5.25rem)]",style:{fontFamily:"var(--font-doto), monospace"},children:["DITHER",O("span",{className:"text-[#A8F23A]",children:"//"}),"CITY"]}),O("p",{className:"mt-5 font-mono text-sm sm:text-[15px] leading-relaxed text-[#D3D0BA] max-w-[38ch]",children:"Monolithic brutalist towers, orbital ring horizons, and real-time Bayer screen-tone shading built for atmospheric web surfaces."}),O("div",{className:"mt-8 flex flex-wrap items-center gap-4",children:le("button",{type:"button",onClick:a,className:"inline-flex items-center gap-2.5 px-5 py-3 text-xs sm:text-sm font-mono font-semibold tracking-wider text-[#0A0B09] bg-[#A8F23A] hover:bg-[#EEEBD8] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EEEBD8]",children:[O("span",{children:"Inspect Shader Controls"}),O(be,{className:"w-4 h-4","aria-hidden":"true"})]})})]})})})]})}import{motion as Ut,AnimatePresence as Ot}from"./ol-vendor-motion-14.js";import{jsx as y,jsxs as H}from"./ol-vendor-react-19.js";function he({label:e,active:o,onClick:a}){return H("button",{type:"button",onClick:a,"aria-pressed":o,className:`flex items-center justify-between gap-2 px-2.5 py-2 text-[11px] font-mono border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#A8F23A] ${o?"bg-[#A8F23A]/15 border-[#A8F23A] text-[#EEEBD8]":"bg-[#141612] border-[#50524A]/60 text-[#D3D0BA]/75 hover:border-[#D3D0BA]/60"}`,children:[y("span",{children:e}),y("span",{className:o?"text-[#A8F23A] font-semibold":"text-[#50524A]",children:o?"ON":"OFF"})]})}function ue({id:e,label:o,value:a,min:r,max:t,step:l,displayValue:d,onChange:s}){return H("div",{className:"flex flex-col gap-1.5",children:[H("div",{className:"flex items-center justify-between text-[11px] font-mono",children:[y("label",{htmlFor:e,className:"text-[#D3D0BA]",children:o}),y("span",{className:"tabular-nums text-[#EEEBD8]",children:d})]}),y("input",{id:e,type:"range",min:r,max:t,step:l,value:a,onChange:i=>s(parseFloat(i.target.value)),className:"dither-slider w-full cursor-pointer"})]})}function pa({open:e,onToggleOpen:o,settings:a,onUpdateSettings:r,heroVisible:t,onToggleHeroVisible:l,onResetCamera:d,stats:s}){let i=["auto","high","medium","low"];return H("aside",{"aria-label":"Scene inspection controls",className:"fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-10 z-30 flex flex-col items-end pointer-events-none",children:[y(Ot,{children:e&&H(Ut.div,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},exit:{opacity:0,y:10},transition:{duration:.18,ease:[.16,1,.3,1]},className:"pointer-events-auto mb-2 w-full sm:w-[680px] max-w-[calc(100vw-2rem)] max-h-[68vh] overflow-y-auto bg-[#0A0B09]/95 border border-[#50524A] p-4 sm:p-5 text-[#EEEBD8]",children:[H("div",{className:"flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-[#50524A]/50",children:[H("div",{className:"flex items-center gap-4 text-[11px] font-mono tabular-nums text-[#D3D0BA]",children:[H("span",{children:["FPS ",y("strong",{className:"text-[#A8F23A]",children:s.fps})]}),y("span",{"aria-hidden":"true",className:"text-[#50524A]",children:"/"}),H("span",{children:["Draw Calls ",y("strong",{className:"text-[#EEEBD8]",children:s.drawCalls})]}),y("span",{"aria-hidden":"true",className:"text-[#50524A]",children:"/"}),H("span",{children:["Triangles"," ",y("strong",{className:"text-[#EEEBD8]",children:s.triangles.toLocaleString()})]})]}),H("button",{type:"button",onClick:d,className:"inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono text-[#EEEBD8] bg-[#181A16] border border-[#50524A] hover:border-[#A8F23A] hover:text-[#A8F23A] transition-colors cursor-pointer whitespace-nowrap",children:[y(Re,{className:"w-3 h-3","aria-hidden":"true"}),y("span",{children:"Reset Camera"})]})]}),H("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4",children:[y(he,{label:"Ambient Motion",active:a.motionEnabled,onClick:()=>r({motionEnabled:!a.motionEnabled})}),y(he,{label:"Mouse Parallax",active:a.parallaxEnabled,onClick:()=>r({parallaxEnabled:!a.parallaxEnabled})}),y(he,{label:"Dither Shader",active:a.ditherEnabled,onClick:()=>r({ditherEnabled:!a.ditherEnabled})}),y(he,{label:"Halftone Screen",active:a.halftoneEnabled,onClick:()=>r({halftoneEnabled:!a.halftoneEnabled})}),y(he,{label:"Wireframe",active:a.wireframe,onClick:()=>r({wireframe:!a.wireframe})}),y(he,{label:"Hero Overlay",active:t,onClick:l})]}),H("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 mb-4",children:[y(ue,{id:"slider-accent",label:"Green Accent Intensity",value:a.accentIntensity,min:0,max:2,step:.05,displayValue:a.accentIntensity.toFixed(2),onChange:f=>r({accentIntensity:f})}),y(ue,{id:"slider-dither-res",label:"Dither Resolution",value:a.ditherResolution,min:.7,max:2.4,step:.05,displayValue:`${a.ditherResolution.toFixed(2)}x`,onChange:f=>r({ditherResolution:f})}),y(ue,{id:"slider-dither-strength",label:"Dither Strength",value:a.ditherIntensity,min:0,max:1,step:.02,displayValue:`${Math.round(a.ditherIntensity*100)}%`,onChange:f=>r({ditherIntensity:f})}),y(ue,{id:"slider-halftone-scale",label:"Halftone Dot Scale",value:a.halftoneScale,min:.6,max:2,step:.05,displayValue:a.halftoneScale.toFixed(2),onChange:f=>r({halftoneScale:f})}),y(ue,{id:"slider-contrast",label:"Contrast",value:a.contrast,min:.8,max:1.7,step:.02,displayValue:a.contrast.toFixed(2),onChange:f=>r({contrast:f})}),y(ue,{id:"slider-grain",label:"Paper Grain",value:a.grainIntensity,min:0,max:.45,step:.01,displayValue:`${Math.round(a.grainIntensity*100)}%`,onChange:f=>r({grainIntensity:f})}),y(ue,{id:"slider-fog",label:"Fog Density",value:a.fogDensity,min:.002,max:.038,step:.001,displayValue:a.fogDensity.toFixed(3),onChange:f=>r({fogDensity:f})}),y(ue,{id:"slider-scroll",label:"Scroll Camera Preview",value:a.scrollProgress,min:0,max:1,step:.01,displayValue:`${Math.round(a.scrollProgress*100)}%`,onChange:f=>r({scrollProgress:f})})]}),H("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#50524A]/50",children:[y("span",{className:"text-[11px] font-mono text-[#D3D0BA]",children:"Render Quality"}),y("div",{className:"flex items-center gap-1",children:i.map(f=>y("button",{type:"button",onClick:()=>r({quality:f}),"aria-pressed":a.quality===f,className:`px-2.5 py-1 text-[11px] font-mono uppercase border transition-colors cursor-pointer whitespace-nowrap ${a.quality===f?"bg-[#A8F23A] text-[#0A0B09] border-[#A8F23A] font-semibold":"bg-[#141612] text-[#D3D0BA] border-[#50524A]/60 hover:border-[#D3D0BA]"}`,children:f},f))})]})]})}),H("button",{type:"button",onClick:o,"aria-expanded":e,"aria-label":e?"Collapse scene inspector":"Expand scene inspector",className:"pointer-events-auto inline-flex items-center gap-3 px-3.5 py-2 text-xs font-mono text-[#EEEBD8] bg-[#0A0B09]/92 border border-[#50524A] hover:border-[#A8F23A] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8F23A]",children:[y(ke,{className:"w-3.5 h-3.5 text-[#A8F23A]","aria-hidden":"true"}),y("span",{children:"Inspector"}),y("span",{"aria-hidden":"true",className:"text-[#50524A]",children:"/"}),H("span",{className:"tabular-nums text-[#D3D0BA]",children:[s.fps," fps"]}),y("span",{"aria-hidden":"true",className:"hidden sm:inline text-[#50524A]",children:"\xB7"}),H("span",{className:"hidden sm:inline tabular-nums text-[#D3D0BA]",children:[s.drawCalls," calls"]}),e?y(Pe,{className:"w-3.5 h-3.5 text-[#D3D0BA]","aria-hidden":"true"}):y(ve,{className:"w-3.5 h-3.5 text-[#D3D0BA]","aria-hidden":"true"})]})]})}import{jsx as La,jsxs as Gt}from"./ol-vendor-react-19.js";function ha(){let[e,o]=Be(F),[a,r]=Be(!0),[t,l]=Be(!1),[d,s]=Be(0),[i,f]=Be({fps:0,drawCalls:0,triangles:0}),u=ma(n=>{o(m=>({...m,...n}))},[]),c=ma(()=>{o(n=>({...n,scrollProgress:0})),s(n=>n+1)},[]),L=ma(n=>{f(n)},[]);return Gt("div",{className:"relative w-screen h-screen overflow-hidden bg-[#0A0B09]",children:[La(ia,{motionEnabled:e.motionEnabled,parallaxEnabled:e.parallaxEnabled,scrollProgress:e.scrollProgress,ditherEnabled:e.ditherEnabled,halftoneEnabled:e.halftoneEnabled,wireframe:e.wireframe,ditherIntensity:e.ditherIntensity,ditherResolution:e.ditherResolution,halftoneScale:e.halftoneScale,contrast:e.contrast,grainIntensity:e.grainIntensity,accentIntensity:e.accentIntensity,fogDensity:e.fogDensity,quality:e.quality,resetCameraToken:d,onStatsUpdate:L}),La(ca,{visible:a,onToggleVisible:()=>r(n=>!n),onPrimaryAction:()=>l(!0)}),La(pa,{open:t,onToggleOpen:()=>l(n=>!n),settings:e,onUpdateSettings:u,heroVisible:a,onToggleHeroVisible:()=>r(n=>!n),onResetCamera:c,stats:i})]})}import{jsx as zt}from"./ol-vendor-react-19.js";function xa(){return zt(ha,{})}import{mountShopifyReactExperience as Nt}from"./ol-vendor-host-v1.js";Nt(xa,{slug:"dither-city",React:Wt,createRoot:Vt});
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/arrow-up-right.js:
lucide-react/dist/esm/icons/chevron-down.js:
lucide-react/dist/esm/icons/chevron-up.js:
lucide-react/dist/esm/icons/eye-off.js:
lucide-react/dist/esm/icons/eye.js:
lucide-react/dist/esm/icons/rotate-ccw.js:
lucide-react/dist/esm/icons/sliders-horizontal.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.475.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
