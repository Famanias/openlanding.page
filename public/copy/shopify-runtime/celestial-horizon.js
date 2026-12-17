import*as Co from"./ol-vendor-react-19.js";import{createRoot as So}from"./ol-vendor-react-19.js";import{useCallback as de,useState as fe,useSyncExternalStore as mo}from"./ol-vendor-react-19.js";import{useRef as Xa,useState as Zt,useSyncExternalStore as Qt}from"./ol-vendor-react-19.js";import*as We from"./ol-vendor-three-186.js";import{Canvas as Yt}from"./ol-vendor-r3f-9.js";var st={minNdcX:-.92,maxNdcX:.06,minNdcY:-.52,maxNdcY:.56},Q={x:0,y:.15,z:12.5},oe={x:.35,y:-.1,z:-6.5};function re(u){let e=u>>>0;return()=>{e=e+1831565813>>>0;let a=Math.imul(e^e>>>15,1|e);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}function T(u,e,a){return Math.max(e,Math.min(a,u))}function y(u,e,a,l){let d=T(l,0,.1);return u+(e-u)*(1-Math.exp(-a*d))}function da(u,e,a=st){let l=(a.minNdcX+a.maxNdcX)*.5,d=(a.minNdcY+a.maxNdcY)*.5,t=(a.maxNdcX-a.minNdcX)*.55,o=(a.maxNdcY-a.minNdcY)*.55,r=(u-l)/t,s=(e-d)/o,f=r*r+s*s;if(f<=.65)return .32;if(f>=1.55)return 1;let i=(f-.65)/.9;return .32+.68*(i*i*(3-2*i))}var ua=[[.95,.97,1],[.78,.88,1],[1,.94,.84],[.86,.92,1],[1,.84,.68]];function fa(u,e=104729){let a=re(e),l=new Float32Array(u*3),d=new Float32Array(u*3),t=new Float32Array(u),o=new Float32Array(u);for(let r=0;r<u;r++){let s=r*3,f=a()<.36,i,n,c=-18-a()*18;if(f){let C=a()*2-1,w=(a()+a()-1)*7.5;i=C*26+4+w*.65,n=C*11.5-.5+w}else i=(a()*2-1)*36,n=(a()*2-1)*21;l[s]=i,l[s+1]=n,l[s+2]=c;let p=T(i/22,-1.5,1.5),L=T(n/12.5,-1.5,1.5),h=da(p,L),m=ua[Math.floor(a()*ua.length)],I=(.45+Math.pow(a(),2.2)*.55)*(.55+.45*h);d[s]=m[0]*I,d[s+1]=m[1]*I,d[s+2]=m[2]*I;let g=1.15+Math.pow(a(),5.5)*4.4;t[r]=g*(.68+.32*h),o[r]=a()*Math.PI*2}return{positions:l,colors:d,sizes:t,phases:o,count:u}}function ia(u,e=77317){let a=re(e),l=new Float32Array(u*3),d=new Float32Array(u*3),t=new Float32Array(u),o=new Float32Array(u),r=new Float32Array(u);for(let s=0;s<u;s++){let f=s*3,n=a()<.62?-1.5+a()*14.5:-13+a()*25,c=(a()*2-1)*8.2,p=-4.5+a()*9.5;l[f]=n,l[f+1]=c,l[f+2]=p;let L=T(n/11.5,-1.2,1.2),h=T(c/6.8,-1.2,1.2),m=da(L,h),I=a()<.32,g=(.35+a()*.45)*(.48+.52*m);I?(d[f]=.96*g,d[f+1]=.78*g,d[f+2]=.58*g):(d[f]=.62*g,d[f+1]=.82*g,d[f+2]=.98*g),t[s]=(3.2+Math.pow(a(),2.4)*9.5)*(.7+.3*m),o[s]=.14+a()*.34,r[s]=a()*Math.PI*2}return{positions:l,colors:d,sizes:t,speeds:o,phases:r,count:u}}function na(u=51923){let e=re(u),a=[],l=26;for(let t=0;t<l;t++){let r=-.75+t/(l-1)*2.15+(e()-.5)*.16,s=5.4+e()*3.8,f=4.9+Math.cos(r)*s*1.15,i=-.9+Math.sin(r)*s*.42+(e()-.5)*1.1,n=-7.2+Math.sin(r*1.3)*3.2-e()*2.2;if(f<.8&&i>-2.5&&i<3.5)continue;let c=.065+Math.pow(e(),2.4)*.22,p=.16+e()*.18;a.push({position:{x:f,y:i,z:n},rotation:{x:e()*Math.PI*2,y:e()*Math.PI*2,z:e()*Math.PI*2},scale:{x:c*(.75+e()*.6),y:c*(.65+e()*.5),z:c*(.75+e()*.55)},spinSpeed:(.04+e()*.1)*(e()<.5?1:-1),bobAmplitude:.05+e()*.11,phase:e()*Math.PI*2,tint:[p*.9,p*1,p*1.2],layer:"midground"})}return[{pos:{x:7.4,y:-3.55,z:2.3},scale:{x:.58,y:.36,z:.44},rot:{x:.4,y:.9,z:-.35}},{pos:{x:8.6,y:2.85,z:1.4},scale:{x:.32,y:.24,z:.28},rot:{x:1.1,y:.3,z:.7}},{pos:{x:4.5,y:-4.45,z:3.1},scale:{x:.28,y:.19,z:.24},rot:{x:.2,y:1.4,z:.5}}].forEach((t,o)=>{a.push({position:t.pos,rotation:t.rot,scale:t.scale,spinSpeed:o%2===0?.028:-.022,bobAmplitude:.08+o*.02,phase:o*2.1,tint:[.07,.09,.14],layer:"foreground"})}),a}function Ye(u){let e=T(u.aspect||1.7777777777777777,.45,2.8),a=T((1.35-e)/.85,0,1),l=u.parallaxEnabled?T(u.pointerX,-1,1):0,d=u.parallaxEnabled?T(u.pointerY,-1,1):0,t=u.motionEnabled?Math.sin(u.elapsedTime*.14)*.24:0,o=u.motionEnabled?Math.cos(u.elapsedTime*.11)*.14:0,r=u.motionEnabled?Math.sin(u.elapsedTime*.09)*.18:0,s=T(u.dragOffsetX,-4.5,4.5),f=T(u.dragOffsetY,-2.5,2.5),i=T(u.zoomOffset,-3.5,5.5),n={x:Q.x+a*2.3+l*.95+t+s,y:Q.y-a*.35+d*.55+o+f,z:Q.z+a*3.8+r+i},c={x:oe.x+a*2.5+l*.22+s*.18,y:oe.y-a*.45+d*.14+f*.15,z:oe.z};return{position:n,lookAt:c}}function J(u,e,a,l){if(!l)return{x:0,y:0};let d=T(e,-1,1),t=T(a,-1,1);return{x:d*u*.65,y:t*u*.4}}var Qe={strength:.52,radius:.74,threshold:.58};function ca(u,e){let a=T(u?.strength??Qe.strength,0,2),l=T(u?.radius??Qe.radius,0,1.2),d=T(u?.threshold??Qe.threshold,0,1.5),t=e?.isSoftwareGl?.5:1,o=Math.max(64,Math.round((e?.width??1440)*t)),r=Math.max(64,Math.round((e?.height??900)*t));return{strength:a,radius:l,threshold:d,passWidth:o,passHeight:r}}import*as b from"./ol-vendor-three-186.js";var ie=null;function pa(){if(typeof document>"u")return!1;if(ie!==null)return ie;try{let e=document.createElement("canvas").getContext("webgl2");if(!e)return ie=!0,!0;let a=e.getExtension("WEBGL_debug_renderer_info"),l=a?a.UNMASKED_RENDERER_WEBGL:e.RENDERER,d=String(e.getParameter(l)??"");return e.getExtension("WEBGL_lose_context")?.loseContext(),ie=/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(d),ie}catch{return ie=!1,!1}}function Be(u,e){let a=re(u),l=new Uint8Array(512),d=new Float32Array(256);for(let o=0;o<256;o++)l[o]=o,d[o]=a();for(let o=255;o>0;o--){let r=Math.floor(a()*(o+1)),s=l[o];l[o]=l[r],l[r]=s}for(let o=0;o<256;o++)l[o+256]=l[o];let t=(o,r)=>{let f=(o%e+e)%e&255,i=r%256+256&255;return d[l[l[f]+i&255]]};return(o,r)=>{let s=Math.floor(o),f=Math.floor(r),i=o-s,n=r-f,c=i*i*(3-2*i),p=n*n*(3-2*n),L=t(s,f),h=t(s+1,f),m=t(s,f+1),I=t(s+1,f+1);return L+(h-L)*c+(m-L)*p+(L-h-m+I)*c*p}}function ne(u,e,a,l=4){let d=0,t=.5,o=1;for(let r=0;r<l;r++)d+=t*u(e*o,a*o),o*=2,t*=.5;return d}function ma(u=4){let l=document.createElement("canvas");l.width=1024,l.height=512;let d=l.getContext("2d"),t=d.createImageData(1024,512),o=document.createElement("canvas");o.width=1024,o.height=512;let r=o.getContext("2d"),s=r.createImageData(1024,512),f=document.createElement("canvas");f.width=1024,f.height=512;let i=f.getContext("2d"),n=i.createImageData(1024,512),c=Be(4093,12),p=Be(9187,24),L=[[0,[9,15,30]],[.2,[16,29,54]],[.38,[26,49,82]],[.56,[48,82,118]],[.72,[96,128,154]],[.86,[166,178,188]],[.95,[206,194,178]],[1,[228,222,212]]],h=k=>{let A=Math.max(0,Math.min(1,k));for(let _=0;_<L.length-1;_++){let[H,D]=L[_],[N,F]=L[_+1];if(A>=H&&A<=N){let X=(A-H)/(N-H);return[D[0]+(F[0]-D[0])*X,D[1]+(F[1]-D[1])*X,D[2]+(F[2]-D[2])*X]}}return L[L.length-1][1]};for(let k=0;k<512;k++){let A=k/512,_=Math.sin(A*Math.PI),H=(A-.5)*Math.PI;for(let D=0;D<1024;D++){let N=D/1024,F=(k*1024+D)*4,X=ne(c,N*12,A*10,4),ke=ne(p,N*24+X*2.1,A*22,4),Xe=A*11.5+Math.sin(H*5)*.18+(X-.5)*.48*_+(ke-.5)*.16,ra=.5+.28*Math.sin(Xe*Math.PI*1.6)+.14*Math.cos(Xe*Math.PI*3.8+X*2.2)+.08*Math.sin(Xe*Math.PI*7.5),la=ne(p,N*24+X*3.4,A*34+ke*.9,3),sa=Math.max(0,Math.min(1,ra*.72+la*.34-(1-_)*.3)),[ot,rt,lt]=h(sa);t.data[F]=Math.round(ot),t.data[F+1]=Math.round(rt),t.data[F+2]=Math.round(lt),t.data[F+3]=255;let Ke=Math.round(Math.max(0,Math.min(255,(la*.65+ra*.35)*255)));s.data[F]=Ke,s.data[F+1]=Ke,s.data[F+2]=Ke,s.data[F+3]=255;let Ze=Math.round(Math.max(135,Math.min(242,(.58+sa*.34)*255)));n.data[F]=Ze,n.data[F+1]=Ze,n.data[F+2]=Ze,n.data[F+3]=255}}d.putImageData(t,0,0),r.putImageData(s,0,0),i.putImageData(n,0,0);let m=document.createElement("canvas");m.width=768,m.height=384;let I=m.getContext("2d"),g=I.createImageData(768,384),C=Be(15823,16);for(let k=0;k<384;k++){let A=k/384,_=Math.pow(Math.sin(A*Math.PI),.75);for(let H=0;H<768;H++){let D=H/768,N=(k*768+H)*4,F=ne(C,D*16,A*12,4),X=ne(C,D*16+F*2.8,A*22,4),ke=Math.max(0,Math.min(1,(X-.48)*2.15))*_;g.data[N]=222,g.data[N+1]=236,g.data[N+2]=252,g.data[N+3]=Math.round(ke*105)}}I.putImageData(g,0,0);let w=Math.max(1,Math.min(u,8)),v=new b.CanvasTexture(l);v.colorSpace=b.SRGBColorSpace,v.wrapS=b.RepeatWrapping,v.wrapT=b.ClampToEdgeWrapping,v.anisotropy=w;let S=new b.CanvasTexture(o);S.wrapS=b.RepeatWrapping,S.wrapT=b.ClampToEdgeWrapping,S.anisotropy=w;let O=new b.CanvasTexture(f);O.wrapS=b.RepeatWrapping,O.wrapT=b.ClampToEdgeWrapping,O.anisotropy=w;let M=new b.CanvasTexture(m);return M.colorSpace=b.SRGBColorSpace,M.wrapS=b.RepeatWrapping,M.wrapT=b.ClampToEdgeWrapping,M.anisotropy=w,{albedoMap:v,bumpMap:S,roughnessMap:O,cloudMap:M,dispose:()=>{v.dispose(),S.dispose(),O.dispose(),M.dispose()}}}function ha(u=4){let l=document.createElement("canvas");l.width=512,l.height=256;let d=l.getContext("2d"),t=d.createImageData(512,256),o=document.createElement("canvas");o.width=512,o.height=256;let r=o.getContext("2d"),s=r.createImageData(512,256),f=Be(31247,10),i=re(88421),n=Array.from({length:28},()=>({u:i(),v:.16+i()*.68,r:.015+Math.pow(i(),2.4)*.052,depth:.12+i()*.18}));for(let h=0;h<256;h++){let m=h/256;for(let I=0;I<512;I++){let g=I/512,C=(h*512+I)*4,w=ne(f,g*10,m*6.5,4)*.68+.24;for(let M=0;M<n.length;M++){let k=n[M],A=Math.abs(g-k.u);A>.5&&(A=1-A);let _=(m-k.v)*.55,H=Math.sqrt(A*A+_*_)/k.r;if(H<1.35)if(H<.88){let D=1-H/.88*(H/.88);w-=D*k.depth}else{let D=Math.sin((H-.88)/.47*Math.PI);w+=D*k.depth*.28}}let v=Math.max(.12,Math.min(.95,w)),S=56+v*92;t.data[C]=Math.round(S*.9),t.data[C+1]=Math.round(S*.96),t.data[C+2]=Math.round(S*1.1),t.data[C+3]=255;let O=Math.round(v*255);s.data[C]=O,s.data[C+1]=O,s.data[C+2]=O,s.data[C+3]=255}}d.putImageData(t,0,0),r.putImageData(s,0,0);let c=Math.max(1,Math.min(u,8)),p=new b.CanvasTexture(l);p.colorSpace=b.SRGBColorSpace,p.wrapS=b.RepeatWrapping,p.wrapT=b.ClampToEdgeWrapping,p.anisotropy=c;let L=new b.CanvasTexture(o);return L.wrapS=b.RepeatWrapping,L.wrapT=b.ClampToEdgeWrapping,L.anisotropy=c,{albedoMap:p,bumpMap:L,dispose:()=>{p.dispose(),L.dispose()}}}function La(u=2026){let e=new b.IcosahedronGeometry(1,2),a=e.attributes.position,l=re(u),d=Array.from({length:6},()=>({x:(l()-.5)*2,y:(l()-.5)*2,z:(l()-.5)*2,freq:1.5+l()*2.2,amp:.08+l()*.14})),t=new b.Vector3;for(let o=0;o<a.count;o++){t.fromBufferAttribute(a,o);let r=1;for(let s=0;s<d.length;s++){let f=d[s],i=t.x*f.x+t.y*f.y+t.z*f.z;r+=Math.sin(i*f.freq)*f.amp}r=Math.max(.62,Math.min(1.34,r)),t.multiplyScalar(r),a.setXYZ(o,t.x,t.y,t.z)}return e.computeVertexNormals(),e}import{useEffect as V,useMemo as W,useRef as G}from"./ol-vendor-react-19.js";import*as x from"./ol-vendor-three-186.js";import{useFrame as le,useThree as Ue}from"./ol-vendor-r3f-9.js";import{Float as ut}from"./ol-vendor-r3f-9.js";var xa=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ia=`
  varying vec2 vUv;
  uniform float uTime;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    // Linear-space deep nocturnal zenith (encodes via OutputPass sRGB to velvety #04070f)
    vec3 deepVoid = vec3(0.0014, 0.0025, 0.0072);
    vec3 midIndigo = vec3(0.0045, 0.0105, 0.029);
    vec3 horizonSlate = vec3(0.012, 0.031, 0.074);
    vec3 subtleWarmGlow = vec3(0.048, 0.026, 0.016);

    // Asymmetric radial lift behind the right-hand planet
    vec2 planetCenter = vec2(0.71, 0.43);
    float distPlanet = length((vUv - planetCenter) * vec2(1.15, 0.85));
    float horizonLift = smoothstep(0.95, 0.08, distPlanet);

    // Gentle diagonal deep-space sheen
    float verticalGrad = smoothstep(1.0, 0.0, vUv.y);
    vec3 col = mix(deepVoid, midIndigo, verticalGrad * 0.42 + horizonLift * 0.48);
    col = mix(col, horizonSlate, pow(max(1e-5, horizonLift), 1.8) * 0.55);

    // Whisper of distant warm stellar twilight near the upper-right limb
    float limbDist = length((vUv - vec2(0.62, 0.54)) * vec2(1.3, 1.0));
    col += subtleWarmGlow * smoothstep(0.55, 0.02, limbDist) * 0.34;

    // Preserve a calm, extra-dark velvet pocket in the left text-safe hero zone
    float safeZoneMask = smoothstep(0.62, 0.16, vUv.x) * smoothstep(0.95, 0.32, abs(vUv.y - 0.52) * 2.0);
    col = mix(col, deepVoid * 0.85, safeZoneMask * 0.65);

    // Subtle anti-banding dither
    float dither = (hash12(gl_FragCoord.xy + fract(uTime * 0.001)) - 0.5) / 512.0;
    gl_FragColor = vec4(max(vec3(0.0), col + dither), 1.0);
  }
`,ga=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ca=`
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform float uOpacity;
  uniform float uSeed;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 centered = vUv * 2.0 - 1.0;
    float radial = length(centered * vec2(0.88, 1.08));
    // Smooth elliptical feather so plane edges are completely invisible
    float edgeMask = smoothstep(1.0, 0.08, radial);

    float slowT = uTime * 0.022;
    vec2 p = vUv * 2.4 + vec2(uSeed * 3.1, uSeed * 1.7);

    // Subtle two-stage domain warp for organic cosmic gas filaments
    vec2 q = vec2(
      fbm(p + vec2(slowT, -slowT * 0.4)),
      fbm(p + vec2(5.2 - slowT * 0.5, 1.3 + slowT * 0.3))
    );
    float f = fbm(p + 1.95 * q + vec2(slowT * 0.35, 0.0));

    float cloudDensity = smoothstep(0.22, 0.84, f) * edgeMask;
    float filament = smoothstep(0.38, 0.85, q.x * 0.55 + f * 0.45);
    float coreLift = pow(max(1e-5, smoothstep(0.42, 0.92, f)), 1.45) * edgeMask;

    // Gentle HDR luminance lift in glowing nebula filaments so UnrealBloomPass creates an ethereal aura
    vec3 color = mix(uColorPrimary, uColorSecondary, filament) * (1.28 + coreLift * 1.45);
    float alpha = clamp(cloudDensity * uOpacity, 0.0, 0.88);

    if (alpha < 0.002) discard;
    gl_FragColor = vec4(color, alpha);
  }
`,De=`
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Je=`
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  uniform vec3 uLightDir;
  uniform vec3 uDayColor;
  uniform vec3 uTwilightColor;
  uniform float uIntensity;
  uniform float uPower;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    vec3 normal = normalize(vWorldNormal);
    vec3 lightDir = normalize(uLightDir);

    float ndotv = max(0.0, dot(normal, viewDir));
    float fresnel = pow(max(1e-5, 1.0 - ndotv), uPower);

    float sunDot = dot(normal, lightDir);
    float daySide = smoothstep(-0.22, 0.62, sunDot);
    float twilightOffset = (sunDot - 0.06) * 3.4;
    float twilightBand = exp(-(twilightOffset * twilightOffset));

    vec3 scatterColor = mix(uDayColor, uTwilightColor, twilightBand * 0.52);
    float visibility = 0.06 + daySide * 0.94;
    float alpha = fresnel * visibility * uIntensity;

    gl_FragColor = vec4(scatterColor * (1.12 + fresnel * 1.05), alpha);
  }
`,Sa=`
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  uniform vec3 uLightDir;
  uniform vec3 uDayColor;
  uniform vec3 uTwilightColor;
  uniform float uIntensity;
  uniform float uPower;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    // For BackSide spheres, outward normal points AWAY from viewDir;
    // -dot(normal, viewDir) is 0 at the silhouette edge and increases inward.
    float inward = clamp(dot(-normalize(vWorldNormal), viewDir), 0.0, 1.0);
    float softFalloff = pow(max(1e-5, inward), uPower);

    vec3 lightDir = normalize(uLightDir);
    float sunDot = dot(normalize(vWorldNormal), lightDir);
    float daySide = smoothstep(-0.35, 0.65, sunDot);
    float twilightOffset = (sunDot - 0.02) * 2.8;
    float twilightBand = exp(-(twilightOffset * twilightOffset));

    vec3 glowColor = mix(uDayColor, uTwilightColor, twilightBand * 0.45);
    float alpha = softFalloff * (0.1 + 0.9 * daySide) * uIntensity;

    if (alpha < 0.002) discard;
    gl_FragColor = vec4(glowColor, alpha);
  }
`,wa=`
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  void main() {
    vLocalPos = position;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Pa=`
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  uniform float uInnerRadius;
  uniform float uOuterRadius;
  uniform vec3 uPlanetCenter;
  uniform float uPlanetRadius;
  uniform vec3 uLightDir;
  uniform float uTime;

  void main() {
    float r = length(vLocalPos.xy);
    float t = (r - uInnerRadius) / max(0.0001, (uOuterRadius - uInnerRadius));
    if (t < 0.0 || t > 1.0) discard;

    // Soft inner & outer radial taper
    float innerFade = smoothstep(0.0, 0.16, t);
    float outerFade = smoothstep(1.0, 0.82, t);

    // Multi-frequency concentric ice & dust ringlets
    float bandA = 0.5 + 0.5 * sin(t * 46.0 + 0.6);
    float bandB = 0.5 + 0.5 * sin(t * 112.0 - 1.4);
    float bandC = 0.5 + 0.5 * cos(t * 19.0);

    // Prominent Cassini-style orbital division around t = 0.62
    float cassiniGap = 1.0 - smoothstep(0.055, 0.012, abs(t - 0.62)) * 0.88;
    // Secondary fine Encke-style division near outer rim
    float enckeGap = 1.0 - smoothstep(0.022, 0.005, abs(t - 0.82)) * 0.7;

    float ringDensity =
      (0.36 + 0.34 * bandA + 0.18 * bandB + 0.14 * bandC) *
      innerFade *
      outerFade *
      cassiniGap *
      enckeGap;

    // Subtle azimuthal shimmer so rings feel crystalline rather than flat plastic
    float angle = atan(vLocalPos.y, vLocalPos.x);
    float shimmer = 0.92 + 0.08 * sin(angle * 3.0 + t * 8.0 + uTime * 0.08);

    // Analytical ray-sphere shadow cast by the planet onto the back half of the ring
    vec3 rayDir = normalize(uLightDir);
    vec3 oc = vWorldPos - uPlanetCenter;
    float b = dot(oc, rayDir);
    float shadowFactor = 1.0;
    if (b < 0.0) {
      vec3 closest = oc - rayDir * b;
      float distToAxis = length(closest);
      shadowFactor = smoothstep(uPlanetRadius * 0.95, uPlanetRadius * 1.06, distToAxis);
    }

    vec3 innerIce = vec3(0.56, 0.74, 0.92);
    vec3 midChampagne = vec3(0.86, 0.78, 0.7);
    vec3 outerSlate = vec3(0.46, 0.58, 0.78);

    vec3 ringColor = mix(innerIce, midChampagne, smoothstep(0.15, 0.58, t));
    ringColor = mix(ringColor, outerSlate, smoothstep(0.62, 0.95, t));

    vec3 litColor = ringColor * mix(0.12, 1.15, shadowFactor) * shimmer;
    float alpha = clamp(ringDensity * 0.66, 0.0, 0.74);

    if (alpha < 0.01) discard;
    gl_FragColor = vec4(litColor, alpha);
  }
`,va=`
  attribute float aSize;
  attribute float aPhase;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = color;
    vTwinkle = 0.78 + 0.22 * sin(uTime * 0.85 + aPhase);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float depthScale = 28.0 / max(8.0, -mvPosition.z);
    gl_PointSize = clamp(aSize * depthScale * uPixelRatio, 1.2, 9.5);
    gl_Position = projectionMatrix * mvPosition;
  }
`,ba=`
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    float core = smoothstep(0.36, 0.03, dist);
    float halo = exp(-dist * dist * 16.0) * 0.52;
    float alpha = clamp((core + halo) * vTwinkle, 0.0, 1.0);

    // Push bright pinpoint star cores slightly into HDR (>1.0) so bloom creates crisp ethereal halos
    gl_FragColor = vec4(vColor * (1.28 + core * 1.15), alpha);
  }
`,Ma=`
  attribute float aSize;
  attribute float aSpeed;
  attribute float aPhase;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = color;
    vec3 pos = position;

    // Calm orbital buoyancy and horizontal drift
    float t = uTime * aSpeed;
    pos.x += sin(t * 0.65 + aPhase) * 0.45;
    pos.y += cos(t * 0.52 + aPhase * 1.3) * 0.36;
    pos.z += sin(t * 0.35 + aPhase * 0.7) * 0.22;

    vAlpha = 0.42 + 0.44 * (0.5 + 0.5 * sin(uTime * 0.55 + aPhase));

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float depthScale = 16.0 / max(3.5, -mvPosition.z);
    gl_PointSize = clamp(aSize * depthScale * uPixelRatio, 2.2, 22.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,Ta=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    // Luminous pinpoint inside soft atmospheric bokeh halo with subtle HDR shimmer
    float bokeh = pow(max(1e-5, 1.0 - dist * 2.0), 2.1);
    float core = smoothstep(0.24, 0.0, dist) * 0.62;
    float alpha = clamp((bokeh * 0.78 + core) * vAlpha, 0.0, 0.94);
    if (alpha < 0.005) discard;

    gl_FragColor = vec4(vColor * (1.32 + core * 0.9), alpha);
  }
`;import{Fragment as dt,jsx as P,jsxs as q}from"./ol-vendor-react-19.js";var j=new x.Vector3(-.88,.43,.2).normalize(),ce=new x.Vector3(5.25,-.68,-6.5),ge=3.22,K=new x.Object3D,Fe=new x.Color;function Aa({timeRef:u}){let e=W(()=>new x.ShaderMaterial({uniforms:{uTime:{value:0}},vertexShader:xa,fragmentShader:Ia,depthWrite:!1,depthTest:!1}),[]);return V(()=>()=>e.dispose(),[e]),le(()=>{e.uniforms.uTime.value=u.current}),q("mesh",{position:[.4,0,-38],renderOrder:-10,frustumCulled:!1,children:[P("planeGeometry",{args:[128,76,1,1]}),P("primitive",{object:e,attach:"material"})]})}function ya({parallaxEnabled:u,pointerRef:e,timeRef:a}){let l=G(null),d=Ue(r=>r.gl),{geometry:t,material:o}=W(()=>{let r=fa(2200,104729),s=new x.BufferGeometry;s.setAttribute("position",new x.BufferAttribute(r.positions,3)),s.setAttribute("color",new x.BufferAttribute(r.colors,3)),s.setAttribute("aSize",new x.BufferAttribute(r.sizes,1)),s.setAttribute("aPhase",new x.BufferAttribute(r.phases,1));let f=new x.ShaderMaterial({uniforms:{uTime:{value:0},uPixelRatio:{value:d.getPixelRatio()}},vertexShader:va,fragmentShader:ba,transparent:!0,depthWrite:!1,blending:x.AdditiveBlending,vertexColors:!0});return{geometry:s,material:f}},[d]);return V(()=>()=>{t.dispose(),o.dispose()},[t,o]),le((r,s)=>{if(o.uniforms.uTime.value=a.current,o.uniforms.uPixelRatio.value=d.getPixelRatio(),l.current){let f=J(-.32,e.current.x,e.current.y,u);l.current.position.x=y(l.current.position.x,f.x,3.2,s),l.current.position.y=y(l.current.position.y,f.y,3.2,s)}}),P("group",{ref:l,children:P("points",{geometry:t,material:o,frustumCulled:!1})})}var Ee=[{id:"deep-sapphire-veil",position:[5.4,2.2,-24],size:[42,26],rotationZ:-.16,depthFactor:-.22,primary:"#163566",secondary:"#2d6fa3",opacity:.64,seed:1.4},{id:"celestial-teal-band",position:[2.6,-2.5,-19.5],size:[36,20],rotationZ:.2,depthFactor:-.08,primary:"#153b60",secondary:"#3782a6",opacity:.52,seed:4.8},{id:"indigo-horizon-mist",position:[-4.2,-4.6,-16],size:[30,17],rotationZ:-.09,depthFactor:.08,primary:"#232757",secondary:"#374c8a",opacity:.36,seed:7.2},{id:"twilight-amber-whisper",position:[2.4,1.5,-13.5],size:[22,15],rotationZ:.28,depthFactor:.2,primary:"#35456d",secondary:"#d48d59",opacity:.34,seed:11.6}];function Ra({parallaxEnabled:u,wireframe:e,pointerRef:a,timeRef:l}){let d=G([]),t=W(()=>Ee.map(o=>new x.ShaderMaterial({uniforms:{uTime:{value:0},uColorPrimary:{value:new x.Color(o.primary)},uColorSecondary:{value:new x.Color(o.secondary)},uOpacity:{value:o.opacity},uSeed:{value:o.seed}},vertexShader:ga,fragmentShader:Ca,transparent:!0,depthWrite:!1,blending:x.AdditiveBlending,wireframe:!1})),[]);return V(()=>{t.forEach(o=>{o.wireframe=e})},[t,e]),V(()=>()=>{t.forEach(o=>o.dispose())},[t]),le((o,r)=>{for(let s=0;s<Ee.length;s++){let f=Ee[s];t[s].uniforms.uTime.value=l.current;let i=d.current[s];if(i){let n=J(f.depthFactor,a.current.x,a.current.y,u);i.position.x=y(i.position.x,f.position[0]+n.x,3,r),i.position.y=y(i.position.y,f.position[1]+n.y,3,r)}}}),P("group",{children:Ee.map((o,r)=>q("mesh",{ref:s=>{d.current[r]=s},position:o.position,rotation:[0,0,o.rotationZ],renderOrder:-5+r,children:[P("planeGeometry",{args:[o.size[0],o.size[1],12,8]}),P("primitive",{object:t[r],attach:"material"})]},o.id))})}function ka({motionEnabled:u,parallaxEnabled:e,wireframe:a,pointerRef:l,timeRef:d}){let t=G(null),o=G(null),r=G(null),s=G(null),f=Ue(L=>L.gl),i=W(()=>ma(f.capabilities.getMaxAnisotropy()),[f]),n=W(()=>new x.ShaderMaterial({uniforms:{uLightDir:{value:j.clone()},uDayColor:{value:new x.Color("#7bc9ff")},uTwilightColor:{value:new x.Color("#f0b07a")},uIntensity:{value:1.05},uPower:{value:3.1}},vertexShader:De,fragmentShader:Je,transparent:!0,depthWrite:!1,blending:x.AdditiveBlending,side:x.FrontSide}),[]),c=W(()=>new x.ShaderMaterial({uniforms:{uLightDir:{value:j.clone()},uDayColor:{value:new x.Color("#5bb2f5")},uTwilightColor:{value:new x.Color("#e29a62")},uIntensity:{value:.72},uPower:{value:3.4}},vertexShader:De,fragmentShader:Sa,transparent:!0,depthWrite:!1,blending:x.AdditiveBlending,side:x.BackSide}),[]),p=W(()=>new x.ShaderMaterial({uniforms:{uInnerRadius:{value:4.05},uOuterRadius:{value:6.45},uPlanetCenter:{value:ce.clone()},uPlanetRadius:{value:ge},uLightDir:{value:j.clone()},uTime:{value:0}},vertexShader:wa,fragmentShader:Pa,transparent:!0,depthWrite:!1,side:x.DoubleSide}),[]);return V(()=>{n.wireframe=a,c.wireframe=a,p.wireframe=a},[n,c,p,a]),V(()=>()=>{i.dispose(),n.dispose(),c.dispose(),p.dispose()},[i,n,c,p]),le((L,h)=>{let m=d.current;if(p.uniforms.uTime.value=m,t.current){let I=J(.48,l.current.x,l.current.y,e),g=u?Math.sin(m*.28)*.14:0,C=ce.x+I.x,w=ce.y+I.y+g;t.current.position.x=y(t.current.position.x,C,3.6,h),t.current.position.y=y(t.current.position.y,w,3.6,h),p.uniforms.uPlanetCenter.value.copy(t.current.position)}if(o.current&&(o.current.rotation.y=.65+m*.022),r.current&&(r.current.rotation.y=1.2+m*.034),s.current){let I=.85+m*.075;s.current.position.set(Math.cos(I)*6.05,Math.sin(I)*6.05,.06)}}),q("group",{ref:t,position:[ce.x,ce.y,ce.z],rotation:[.28,-.22,-.38],children:[q("mesh",{ref:o,children:[P("sphereGeometry",{args:[ge,64,48]}),P("meshStandardMaterial",{color:"#ffffff",map:i.albedoMap,bumpMap:a?null:i.bumpMap,bumpScale:a?0:.045,roughnessMap:i.roughnessMap,roughness:.88,metalness:.06,wireframe:a})]}),q("mesh",{ref:r,children:[P("sphereGeometry",{args:[ge*1.014,48,36]}),P("meshStandardMaterial",{color:"#e8f3ff",map:i.cloudMap,transparent:!0,opacity:.68,roughness:.94,metalness:0,depthWrite:!1,wireframe:a})]}),q("mesh",{renderOrder:3,children:[P("sphereGeometry",{args:[ge*1.032,48,36]}),P("primitive",{object:n,attach:"material"})]}),q("mesh",{renderOrder:2,children:[P("sphereGeometry",{args:[ge*1.24,40,32]}),P("primitive",{object:c,attach:"material"})]}),q("group",{rotation:[Math.PI*.42,.08,.16],children:[q("mesh",{renderOrder:4,children:[P("ringGeometry",{args:[4.05,6.45,96,6]}),P("primitive",{object:p,attach:"material"})]}),q("mesh",{ref:s,position:[6.05,0,.06],children:[P("sphereGeometry",{args:[.095,18,14]}),P("meshStandardMaterial",{color:"#9cb0c9",roughness:.82,metalness:.1,wireframe:a})]})]})]})}function Ba({motionEnabled:u,parallaxEnabled:e,wireframe:a,pointerRef:l,timeRef:d}){let t=G(null),o=G(null),r=Ue(i=>i.gl),s=W(()=>ha(r.capabilities.getMaxAnisotropy()),[r]),f=W(()=>new x.ShaderMaterial({uniforms:{uLightDir:{value:j.clone()},uDayColor:{value:new x.Color("#9ac5ee")},uTwilightColor:{value:new x.Color("#c9b196")},uIntensity:{value:.48},uPower:{value:3.6}},vertexShader:De,fragmentShader:Je,transparent:!0,depthWrite:!1,blending:x.AdditiveBlending}),[]);return V(()=>{f.wireframe=a},[f,a]),V(()=>()=>{s.dispose(),f.dispose()},[s,f]),le((i,n)=>{let c=d.current;if(t.current){let p=J(.18,l.current.x,l.current.y,e);t.current.position.x=y(t.current.position.x,1.95+p.x,3.2,n),t.current.position.y=y(t.current.position.y,3.85+p.y,3.2,n)}o.current&&(o.current.rotation.y=.4+c*.015)}),P("group",{ref:t,position:[1.95,3.85,-14.8],children:q(ut,{speed:u?.85:0,rotationIntensity:0,floatIntensity:u?.22:0,floatingRange:[-.1,.1],children:[q("mesh",{ref:o,children:[P("sphereGeometry",{args:[.64,36,28]}),P("meshStandardMaterial",{color:"#ffffff",map:s.albedoMap,bumpMap:a?null:s.bumpMap,bumpScale:a?0:.03,roughness:.94,metalness:.04,wireframe:a})]}),q("mesh",{children:[P("sphereGeometry",{args:[.675,28,22]}),P("primitive",{object:f,attach:"material"})]})]})})}function Da({motionEnabled:u,parallaxEnabled:e,wireframe:a,pointerRef:l,timeRef:d}){let t=G(null),o=G(null),r=G(null),s=G(null),{geometry:f,midground:i,foreground:n}=W(()=>{let c=na(51923);return{geometry:La(2026),midground:c.filter(p=>p.layer==="midground"),foreground:c.filter(p=>p.layer==="foreground")}},[]);return V(()=>()=>f.dispose(),[f]),V(()=>{t.current&&(i.forEach((c,p)=>{Fe.setRGB(c.tint[0],c.tint[1],c.tint[2]),t.current.setColorAt(p,Fe)}),t.current.instanceColor&&(t.current.instanceColor.needsUpdate=!0)),o.current&&(n.forEach((c,p)=>{Fe.setRGB(c.tint[0],c.tint[1],c.tint[2]),o.current.setColorAt(p,Fe)}),o.current.instanceColor&&(o.current.instanceColor.needsUpdate=!0))},[i,n]),le((c,p)=>{let L=d.current;if(r.current){let h=J(.34,l.current.x,l.current.y,e);r.current.position.x=y(r.current.position.x,h.x,3.2,p),r.current.position.y=y(r.current.position.y,h.y,3.2,p)}if(s.current){let h=J(1.15,l.current.x,l.current.y,e);s.current.position.x=y(s.current.position.x,h.x,4.2,p),s.current.position.y=y(s.current.position.y,h.y,4.2,p)}if(t.current){for(let h=0;h<i.length;h++){let m=i[h],I=u?Math.sin(L*.4+m.phase)*m.bobAmplitude:0;K.position.set(m.position.x,m.position.y+I,m.position.z),K.rotation.set(m.rotation.x+L*m.spinSpeed*.6,m.rotation.y+L*m.spinSpeed,m.rotation.z),K.scale.set(m.scale.x,m.scale.y,m.scale.z),K.updateMatrix(),t.current.setMatrixAt(h,K.matrix)}t.current.instanceMatrix.needsUpdate=!0}if(o.current){for(let h=0;h<n.length;h++){let m=n[h],I=u?Math.sin(L*.35+m.phase)*m.bobAmplitude:0;K.position.set(m.position.x,m.position.y+I,m.position.z),K.rotation.set(m.rotation.x+L*m.spinSpeed*.5,m.rotation.y+L*m.spinSpeed,m.rotation.z),K.scale.set(m.scale.x,m.scale.y,m.scale.z),K.updateMatrix(),o.current.setMatrixAt(h,K.matrix)}o.current.instanceMatrix.needsUpdate=!0}}),q(dt,{children:[P("group",{ref:r,children:P("instancedMesh",{ref:t,args:[f,void 0,i.length],frustumCulled:!1,children:P("meshStandardMaterial",{color:"#657b99",roughness:.9,metalness:.1,wireframe:a})})}),P("group",{ref:s,children:P("instancedMesh",{ref:o,args:[f,void 0,n.length],frustumCulled:!1,children:P("meshStandardMaterial",{color:"#31415a",roughness:.94,metalness:.08,wireframe:a})})})]})}function Fa({parallaxEnabled:u,pointerRef:e,timeRef:a}){let l=G(null),d=Ue(r=>r.gl),{geometry:t,material:o}=W(()=>{let r=ia(150,77317),s=new x.BufferGeometry;s.setAttribute("position",new x.BufferAttribute(r.positions,3)),s.setAttribute("color",new x.BufferAttribute(r.colors,3)),s.setAttribute("aSize",new x.BufferAttribute(r.sizes,1)),s.setAttribute("aSpeed",new x.BufferAttribute(r.speeds,1)),s.setAttribute("aPhase",new x.BufferAttribute(r.phases,1));let f=new x.ShaderMaterial({uniforms:{uTime:{value:0},uPixelRatio:{value:d.getPixelRatio()}},vertexShader:Ma,fragmentShader:Ta,transparent:!0,depthWrite:!1,blending:x.AdditiveBlending,vertexColors:!0});return{geometry:s,material:f}},[d]);return V(()=>()=>{t.dispose(),o.dispose()},[t,o]),le((r,s)=>{if(o.uniforms.uTime.value=a.current,o.uniforms.uPixelRatio.value=d.getPixelRatio(),l.current){let f=J(.88,e.current.x,e.current.y,u);l.current.position.x=y(l.current.position.x,f.x,3.8,s),l.current.position.y=y(l.current.position.y,f.y,3.8,s)}}),P("group",{ref:l,children:P("points",{geometry:t,material:o,renderOrder:6,frustumCulled:!1})})}import{useEffect as me,useRef as Ce}from"./ol-vendor-react-19.js";import*as Oe from"./ol-vendor-three-186.js";import{useFrame as Lt,useThree as xt}from"./ol-vendor-r3f-9.js";import{BackSide as ft,BoxGeometry as it,InstancedMesh as nt,Mesh as se,MeshLambertMaterial as ct,MeshStandardMaterial as Ea,PointLight as pt,Scene as mt,Object3D as ht}from"./ol-vendor-three-186.js";var He=class extends mt{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new it;e.deleteAttribute("uv");let a=new Ea({side:ft}),l=new Ea,d=new pt(16777215,900,28,2);d.position.set(.418,16.199,.3),this.add(d);let t=new se(e,a);t.position.set(-.757,13.219,.717),t.scale.set(31.713,28.305,28.591),this.add(t);let o=new nt(e,l,6),r=new ht;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),o.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),o.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),o.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),o.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),o.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),o.setMatrixAt(5,r.matrix),this.add(o);let s=new se(e,pe(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let f=new se(e,pe(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let i=new se(e,pe(17));i.position.set(14.904,12.198,-1.832),i.scale.set(.15,4.265,6.331),this.add(i);let n=new se(e,pe(43));n.position.set(-.462,8.89,14.52),n.scale.set(4.38,5.441,.088),this.add(n);let c=new se(e,pe(20));c.position.set(3.235,11.486,-12.541),c.scale.set(2.5,2,.1),this.add(c);let p=new se(e,pe(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(a=>{a.isMesh&&(e.add(a.geometry),e.add(a.material))});for(let a of e)a.dispose()}};function pe(u){return new ct({color:0,emissive:16777215,emissiveIntensity:u})}var Y=new Oe.Vector3(oe.x,oe.y,oe.z);function Ua({motionEnabled:u,parallaxEnabled:e,wireframe:a,resetTrigger:l,isSoftwareGl:d,pointerRef:t,timeRef:o}){let{camera:r,gl:s,scene:f,size:i,invalidate:n}=xt(),c=Ce({x:0,y:0,zoom:0}),p=Ce(!1),L=Ce({x:0,y:0}),h=Ce(l),m=Ce(!1);return me(()=>{let I=new Oe.PMREMGenerator(s),g=I.fromScene(new He,.04);return f.environment=g.texture,f.environmentIntensity=.14,I.dispose(),()=>{f.environment=null,g.dispose()}},[s,f]),me(()=>{if(!m.current){let I=i.width/Math.max(1,i.height),g=Ye({aspect:I,pointerX:0,pointerY:0,dragOffsetX:0,dragOffsetY:0,zoomOffset:0,elapsedTime:0,motionEnabled:!1,parallaxEnabled:!1});r.position.set(g.position.x,g.position.y,g.position.z),Y.set(g.lookAt.x,g.lookAt.y,g.lookAt.z),r.lookAt(Y),m.current=!0,n()}},[r,i.width,i.height,n]),me(()=>{l!==h.current&&(h.current=l,c.current.x=0,c.current.y=0,c.current.zoom=0,t.current.x=0,t.current.y=0,n())},[l,t,n]),me(()=>{n()},[u,e,a,i.width,i.height,n]),me(()=>{let I=s.domElement,g=S=>{let O=S.clientX/Math.max(1,window.innerWidth)*2-1,M=-(S.clientY/Math.max(1,window.innerHeight)*2-1);if(t.current.x=T(O,-1,1),t.current.y=T(M,-1,1),p.current){let k=(S.clientX-L.current.x)/Math.max(1,window.innerWidth),A=(S.clientY-L.current.y)/Math.max(1,window.innerHeight);L.current.x=S.clientX,L.current.y=S.clientY,c.current.x=T(c.current.x-k*7.5,-4.5,4.5),c.current.y=T(c.current.y+A*5.2,-2.5,2.5)}d&&n()},C=S=>{S.button===0&&(p.current=!0,L.current.x=S.clientX,L.current.y=S.clientY)},w=()=>{p.current=!1},v=S=>{S.preventDefault(),c.current.zoom=T(c.current.zoom+S.deltaY*.0035,-3.5,5.5),d&&n()};return window.addEventListener("pointermove",g,{passive:!0}),I.addEventListener("pointerdown",C),window.addEventListener("pointerup",w),I.addEventListener("wheel",v,{passive:!1}),()=>{window.removeEventListener("pointermove",g),I.removeEventListener("pointerdown",C),window.removeEventListener("pointerup",w),I.removeEventListener("wheel",v)}},[s,t,d,n]),me(()=>{if(!d)return;let I=!1,g=0,C=()=>{if(I)return;let w=s.getContext();if(w&&typeof w.fenceSync=="function"){let v=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);w.flush();let S=()=>{if(I){v&&w.deleteSync(v);return}(v?w.getSyncParameter(v,w.SYNC_STATUS):w.SIGNALED)===w.UNSIGNALED?g=window.setTimeout(S,8):(v&&w.deleteSync(v),g=window.setTimeout(()=>{!I&&u&&(n(),C())},85))};g=window.setTimeout(S,8)}else g=window.setTimeout(()=>{!I&&u&&(n(),C())},100)};return u&&(n(),C()),()=>{I=!0,window.clearTimeout(g)}},[d,u,s,n]),Lt((I,g)=>{let C=T(g,0,.08);u&&(o.current+=C);let w=i.width/Math.max(1,i.height),v=Ye({aspect:w,pointerX:t.current.x,pointerY:t.current.y,dragOffsetX:c.current.x,dragOffsetY:c.current.y,zoomOffset:c.current.zoom,elapsedTime:o.current,motionEnabled:u,parallaxEnabled:e}),S=3.8;r.position.x=y(r.position.x,v.position.x,S,C),r.position.y=y(r.position.y,v.position.y,S,C),r.position.z=y(r.position.z,v.position.z,S,C),Y.x=y(Y.x,v.lookAt.x,S,C),Y.y=y(Y.y,v.lookAt.y,S,C),Y.z=y(Y.z,v.lookAt.z,S,C),r.lookAt(Y),d&&!u&&Math.abs(r.position.x-v.position.x)+Math.abs(r.position.y-v.position.y)+Math.abs(r.position.z-v.position.z)>.015&&window.setTimeout(()=>n(),60)}),null}import{useEffect as aa,useMemo as Na}from"./ol-vendor-react-19.js";import*as Ie from"./ol-vendor-three-186.js";import{useFrame as Nt,useThree as Wt}from"./ol-vendor-r3f-9.js";import{HalfFloatType as vt,NoBlending as bt,Timer as Mt,Vector2 as qa,WebGLRenderTarget as Tt}from"./ol-vendor-three-186.js";var he={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};import{ShaderMaterial as Oa,UniformsUtils as Pt}from"./ol-vendor-three-186.js";import{BufferGeometry as It,Float32BufferAttribute as Ha,OrthographicCamera as gt,Mesh as Ct}from"./ol-vendor-three-186.js";var z=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},St=new gt(-1,1,1,-1,0,1),je=class extends It{constructor(){super(),this.setAttribute("position",new Ha([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ha([0,2,0,0,2,0],2))}},wt=new je,$=class{constructor(e){this._mesh=new Ct(wt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,St)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Le=class extends z{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof Oa?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Pt.clone(e.uniforms),this.material=new Oa({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new $(this.material)}render(e,a,l){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=l.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Se=class extends z{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,l){let d=e.getContext(),t=e.state;t.buffers.color.setMask(!1),t.buffers.depth.setMask(!1),t.buffers.color.setLocked(!0),t.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),t.buffers.stencil.setTest(!0),t.buffers.stencil.setOp(d.REPLACE,d.REPLACE,d.REPLACE),t.buffers.stencil.setFunc(d.ALWAYS,o,4294967295),t.buffers.stencil.setClear(r),t.buffers.stencil.setLocked(!0),e.setRenderTarget(l),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),t.buffers.color.setLocked(!1),t.buffers.depth.setLocked(!1),t.buffers.color.setMask(!0),t.buffers.depth.setMask(!0),t.buffers.stencil.setLocked(!1),t.buffers.stencil.setFunc(d.EQUAL,1,4294967295),t.buffers.stencil.setOp(d.KEEP,d.KEEP,d.KEEP),t.buffers.stencil.setLocked(!0)}},qe=class extends z{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ge=class{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){let l=e.getSize(new qa);this._width=l.width,this._height=l.height,a=new Tt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vt}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Le(he),this.copyPass.material.blending=bt,this.timer=new Mt}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let a=this.renderer.getRenderTarget(),l=!1;for(let d=0,t=this.passes.length;d<t;d++){let o=this.passes[d];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(d),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,l),o.needsSwap){if(l){let r=this.renderer.getContext(),s=this.renderer.state.buffers.stencil;s.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),s.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Se!==void 0&&(o instanceof Se?l=!0:o instanceof qe&&(l=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){let a=this.renderer.getSize(new qa);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;let l=this._width*this._pixelRatio,d=this._height*this._pixelRatio;this.renderTarget1.setSize(l,d),this.renderTarget2.setSize(l,d);for(let t=0;t<this.passes.length;t++)this.passes[t].setSize(l,d)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};import{Color as At}from"./ol-vendor-three-186.js";var ze=class extends z{constructor(e,a,l=null,d=null,t=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=l,this.clearColor=d,this.clearAlpha=t,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new At}render(e,a,l){let d=e.autoClear;e.autoClear=!1;let t,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(t=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:l),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(t),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=d}};import{AdditiveBlending as Rt,Color as za,HalfFloatType as $e,MeshBasicMaterial as kt,ShaderMaterial as _e,UniformsUtils as _a,Vector2 as ee,Vector3 as we,WebGLRenderTarget as ea}from"./ol-vendor-three-186.js";import{Color as yt}from"./ol-vendor-three-186.js";var Ga={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new yt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var xe=class u extends z{constructor(e,a=1,l,d){super(),this.strength=a,this.radius=l,this.threshold=d,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new za(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let t=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ea(t,o,{type:$e,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let i=0;i<this.nMips;i++){let n=new ea(t,o,{type:$e,depthBuffer:!1});n.texture.name="UnrealBloomPass.h"+i,n.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(n);let c=new ea(t,o,{type:$e,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+i,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),t=Math.round(t/2),o=Math.round(o/2)}let r=Ga;this.highPassUniforms=_a.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=d,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _e({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];t=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let i=0;i<this.nMips;i++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[i])),this.separableBlurMaterials[i].uniforms.invSize.value=new ee(1/t,1/o),t=Math.round(t/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;let f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new we(1,1,1),new we(1,1,1),new we(1,1,1),new we(1,1,1),new we(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_a.clone(he.uniforms),this.blendMaterial=new _e({uniforms:this.copyUniforms,vertexShader:he.vertexShader,fragmentShader:he.fragmentShader,premultipliedAlpha:!0,blending:Rt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new za,this._oldClearAlpha=1,this._basic=new kt,this._fsQuad=new $(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,a){let l=Math.round(e/2),d=Math.round(a/2);this.renderTargetBright.setSize(l,d);for(let t=0;t<this.nMips;t++)this.renderTargetsHorizontal[t].setSize(l,d),this.renderTargetsVertical[t].setSize(l,d),this.separableBlurMaterials[t].uniforms.invSize.value=new ee(1/l,1/d),l=Math.round(l/2),d=Math.round(d/2)}render(e,a,l,d,t){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),t&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=l.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=l.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let s=0;s<this.nMips;s++)this._fsQuad.material=this.separableBlurMaterials[s],this.separableBlurMaterials[s].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[s].uniforms.direction.value=u.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[s]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[s].uniforms.colorTexture.value=this.renderTargetsHorizontal[s].texture,this.separableBlurMaterials[s].uniforms.direction.value=u.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[s]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[s];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,t&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(l),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let a=[],l=e/3;for(let o=0;o<e;o++)a.push(.39894*Math.exp(-.5*o*o/(l*l))/l);let d=[],t=[];for(let o=1;o<e;o+=2){let r=a[o],s=o+1<e?a[o+1]:0,f=r+s;d.push((o*r+(o+1)*s)/f),t.push(f)}return new _e({defines:{KERNEL_PAIRS:d.length},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},centerWeight:{value:a[0]},gaussianOffsets:{value:d},gaussianWeights:{value:t}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new _e({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};xe.BlurDirectionX=new ee(1,0);xe.BlurDirectionY=new ee(0,1);import{ColorManagement as Bt,RawShaderMaterial as Dt,UniformsUtils as Ft,LinearToneMapping as Et,ReinhardToneMapping as Ut,CineonToneMapping as Ht,AgXToneMapping as Ot,ACESFilmicToneMapping as qt,NeutralToneMapping as Gt,CustomToneMapping as zt,SRGBTransfer as _t}from"./ol-vendor-three-186.js";var Pe={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ne=class extends z{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ft.clone(Pe.uniforms),this.material=new Dt({name:Pe.name,uniforms:this.uniforms,vertexShader:Pe.vertexShader,fragmentShader:Pe.fragmentShader}),this._fsQuad=new $(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,l){this.uniforms.tDiffuse.value=l.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Bt.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Et?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ut?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ht?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ot?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Gt?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===zt&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Vt={uniforms:{tDiffuse:{value:null}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    float sanitizeChannel(float v) {
      if (!(v >= 0.0 && v <= 65504.0)) return 0.0;
      return min(v, 32.0);
    }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float a = (c.a >= 0.0 && c.a <= 1.0) ? c.a : 1.0;
      gl_FragColor = vec4(
        sanitizeChannel(c.r),
        sanitizeChannel(c.g),
        sanitizeChannel(c.b),
        a
      );
    }
  `};function Wa({enabled:u,isSoftwareGl:e,bloomConfig:a}){let{gl:l,scene:d,camera:t,size:o,invalidate:r}=Wt(),s=Na(()=>ca(a,{width:o.width,height:o.height,isSoftwareGl:e}),[a,o.width,o.height,e]),f=Na(()=>{let i=l.getPixelRatio(),n=Math.max(1,Math.floor(o.width*i)),c=Math.max(1,Math.floor(o.height*i)),p=new Ie.WebGLRenderTarget(n,c,{type:Ie.HalfFloatType,samples:e?0:4}),L=new Ge(l,p);L.setPixelRatio(i),L.setSize(o.width,o.height);let h=new ze(d,t),m=new Le(Vt),I=new xe(new Ie.Vector2(s.passWidth,s.passHeight),s.strength,s.radius,s.threshold),g=new Ne;return L.addPass(h),L.addPass(m),L.addPass(I),L.addPass(g),{composer:L,renderPass:h,sanitizePass:m,bloomPass:I,outputPass:g,renderTarget:p}},[l,d,t,e]);return aa(()=>{let i=l.getPixelRatio();f.composer.setPixelRatio(i),f.composer.setSize(o.width,o.height),f.bloomPass.resolution.set(s.passWidth,s.passHeight),r()},[f,l,o.width,o.height,s.passWidth,s.passHeight,r]),aa(()=>{f.sanitizePass.enabled=u,f.bloomPass.enabled=u,f.bloomPass.strength=s.strength,f.bloomPass.radius=s.radius,f.bloomPass.threshold=s.threshold,r()},[f,u,s.strength,s.radius,s.threshold,r]),aa(()=>()=>{f.sanitizePass.dispose(),f.bloomPass.dispose(),f.outputPass.dispose(),f.renderPass.dispose(),f.composer.dispose(),f.renderTarget.dispose()},[f]),Nt(()=>{f.composer.render()},1),null}import{motion as Xt,AnimatePresence as Kt}from"./ol-vendor-motion-14.js";import{jsx as B,jsxs as ue}from"./ol-vendor-react-19.js";function Va({visible:u}){return B(Kt,{children:u&&B(Xt.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.22,ease:[.16,1,.3,1]},"aria-label":"Text-safe hero zone guide","data-testid":"text-safe-zone-overlay",className:"pointer-events-none fixed inset-0 z-10 flex items-center",children:B("div",{className:"mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-16",children:ue("div",{className:"relative max-w-[580px] rounded-xl border border-dashed border-sky-300/40 bg-slate-950/30 p-7 sm:p-10",children:[B("span",{className:"absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-sky-300/80 rounded-tl-xl"}),B("span",{className:"absolute -right-px -top-px h-4 w-4 border-r-2 border-t-2 border-sky-300/80 rounded-tr-xl"}),B("span",{className:"absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-sky-300/80 rounded-bl-xl"}),B("span",{className:"absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-sky-300/80 rounded-br-xl"}),ue("div",{className:"mb-6 flex items-center justify-between gap-4 text-xs text-sky-200/90 font-mono tabular-nums",children:[B("span",{children:"Text-Safe Hero Zone"}),B("span",{className:"text-slate-400",children:"Max 580px \xB7 Left 52% Clear"})]}),ue("div",{className:"space-y-4",children:[B("div",{className:"h-3 w-28 rounded-sm bg-sky-200/20"}),ue("div",{className:"space-y-2.5",children:[B("div",{className:"h-9 w-full rounded-sm bg-slate-100/18"}),B("div",{className:"h-9 w-4/5 rounded-sm bg-slate-100/15"})]}),ue("div",{className:"space-y-2 pt-2",children:[B("div",{className:"h-3.5 w-11/12 rounded-sm bg-slate-200/12"}),B("div",{className:"h-3.5 w-3/4 rounded-sm bg-slate-200/10"})]}),ue("div",{className:"flex items-center gap-3 pt-4",children:[B("div",{className:"h-10 w-36 rounded-md border border-sky-200/35 bg-sky-200/15"}),B("div",{className:"h-10 w-28 rounded-md border border-white/15 bg-white/5"})]})]}),ue("div",{className:"mt-6 flex items-center gap-2 text-xs text-slate-400",children:[B("span",{children:"High-contrast dark field"}),B("span",{"aria-hidden":"true",children:"\xB7"}),B("span",{children:"Focal planet balanced right"})]})]})})},"text-safe-zone-overlay")})}import{jsx as E,jsxs as Ka}from"./ol-vendor-react-19.js";var Jt=()=>()=>{};function Za({motionEnabled:u=!0,parallaxEnabled:e=!0,bloomEnabled:a=!0,bloomConfig:l,wireframe:d=!1,showSafeZone:t=!1,resetTrigger:o=0,className:r="",children:s}){let f=Qt(Jt,pa,()=>null),[i,n]=Zt(!1),c=Xa({x:0,y:0}),p=Xa(0),L=[j.x*24,j.y*24,j.z*24];return Ka("div",{"data-testid":"space-hero-background","data-motion":u?"on":"off","data-parallax":e?"on":"off","data-bloom":a?"on":"off","data-wireframe":d?"on":"off","data-safe-zone":t?"on":"off","data-webgl-mode":f===null?"init":f?"software":"hardware",className:`relative h-full w-full overflow-hidden bg-[#04070f] select-none ${r}`,children:[E("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(ellipse 68% 62% at 72% 52%, rgba(28, 56, 98, 0.42) 0%, rgba(10, 18, 38, 0.55) 45%, rgba(4, 7, 15, 1) 100%)"}}),E("div",{className:"absolute inset-0",children:f!==null&&!i&&Ka(Yt,{frameloop:f?"demand":"always",dpr:f?1:[1,2],camera:{fov:38,near:.1,far:120,position:[Q.x,Q.y,Q.z]},gl:{antialias:!f,powerPreference:"high-performance",alpha:!1,stencil:!1},onCreated:({gl:h})=>{h.outputColorSpace=We.SRGBColorSpace,h.toneMapping=We.ACESFilmicToneMapping,h.toneMappingExposure=1.08,h.setClearColor("#04070f",1);let m=h.domElement,I=C=>{C.preventDefault(),n(!0)},g=()=>{n(!1)};m.addEventListener("webglcontextlost",I,!1),m.addEventListener("webglcontextrestored",g,!1)},children:[E("fogExp2",{attach:"fog",args:["#050a16",.014]}),E("directionalLight",{position:L,intensity:3.05,color:"#fff0d8"}),E("hemisphereLight",{args:["#356099","#040710",.22]}),E("directionalLight",{position:[14,-10,-14],intensity:.42,color:"#4f95de"}),E(Ua,{motionEnabled:u,parallaxEnabled:e,wireframe:d,resetTrigger:o,isSoftwareGl:f,pointerRef:c,timeRef:p}),E(Aa,{timeRef:p}),E(ya,{motionEnabled:u,parallaxEnabled:e,wireframe:d,pointerRef:c,timeRef:p}),E(Ra,{motionEnabled:u,parallaxEnabled:e,wireframe:d,pointerRef:c,timeRef:p}),E(Ba,{motionEnabled:u,parallaxEnabled:e,wireframe:d,pointerRef:c,timeRef:p}),E(ka,{motionEnabled:u,parallaxEnabled:e,wireframe:d,pointerRef:c,timeRef:p}),E(Da,{motionEnabled:u,parallaxEnabled:e,wireframe:d,pointerRef:c,timeRef:p}),E(Fa,{motionEnabled:u,parallaxEnabled:e,wireframe:d,pointerRef:c,timeRef:p}),E(Wa,{enabled:a,isSoftwareGl:f,bloomConfig:l})]})}),E("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0",style:{background:"linear-gradient(90deg, rgba(4, 7, 15, 0.54) 0%, rgba(4, 7, 15, 0.24) 44%, rgba(4, 7, 15, 0) 72%)"}}),E(Va,{visible:t}),s?E("div",{className:"relative z-10 h-full w-full pointer-events-none",children:s}):null]})}import{useEffect as no}from"./ol-vendor-react-19.js";import{motion as co,AnimatePresence as po}from"./ol-vendor-motion-14.js";import{forwardRef as $t,createElement as eo}from"./ol-vendor-react-19.js";var Qa=u=>u.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ve=(...u)=>u.filter((e,a,l)=>!!e&&e.trim()!==""&&l.indexOf(e)===a).join(" ").trim();import{forwardRef as jt,createElement as Ja}from"./ol-vendor-react-19.js";var Ya={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var ja=jt(({color:u="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:l,className:d="",children:t,iconNode:o,...r},s)=>Ja("svg",{ref:s,...Ya,width:e,height:e,stroke:u,strokeWidth:l?Number(a)*24/Number(e):a,className:Ve("lucide",d),...r},[...o.map(([f,i])=>Ja(f,i)),...Array.isArray(t)?t:[t]]));var U=(u,e)=>{let a=$t(({className:l,...d},t)=>eo(ja,{ref:t,iconNode:e,className:Ve(`lucide-${Qa(u)}`,l),...d}));return a.displayName=`${u}`,a};var ao=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],ve=U("ChevronDown",ao);var to=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],be=U("ChevronUp",to);var oo=[["line",{x1:"22",x2:"2",y1:"6",y2:"6",key:"15w7dq"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18",key:"1ip48p"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22",key:"a2lnyx"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22",key:"8vb6jd"}]],Me=U("Frame",oo);var ro=[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]],ae=U("Grid2x2",ro);var lo=[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]],Te=U("MousePointer2",lo);var so=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],Ae=U("Pause",so);var uo=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],ye=U("Play",uo);var fo=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Re=U("RotateCcw",fo);var io=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],te=U("Sparkles",io);import{Fragment as $a,jsx as R,jsxs as Z}from"./ol-vendor-react-19.js";function et({motionEnabled:u,parallaxEnabled:e,bloomEnabled:a,wireframe:l,showSafeZone:d,collapsed:t,onToggleMotion:o,onToggleParallax:r,onToggleBloom:s,onToggleWireframe:f,onToggleSafeZone:i,onResetCamera:n,onToggleCollapsed:c}){no(()=>{let L=h=>{h.target instanceof HTMLInputElement||h.target instanceof HTMLTextAreaElement||h.key.toLowerCase()==="h"&&!h.metaKey&&!h.ctrlKey&&!h.altKey&&c()};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[c]);let p=L=>`inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[40px] px-2.5 sm:px-3.5 py-2 rounded-lg text-xs font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80 ${L?"bg-sky-400/18 text-sky-100 border border-sky-300/35":"bg-white/[0.04] text-slate-300 border border-white/[0.08] hover:bg-white/[0.09] hover:text-slate-100"}`;return Z("aside",{"aria-label":"Scene controls",className:"fixed bottom-3 sm:bottom-4 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center max-w-[96vw]",children:[R("button",{type:"button",onClick:c,"aria-expanded":!t,"aria-label":t?"Show controls":"Hide controls",className:"mb-1.5 sm:mb-2 inline-flex items-center gap-1.5 min-h-[30px] sm:min-h-[32px] px-3 py-1 rounded-md text-xs font-medium text-slate-300 hover:text-slate-100 bg-[#080d1a]/90 border border-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80",children:t?Z($a,{children:[R(be,{className:"h-3.5 w-3.5","aria-hidden":"true"}),R("span",{children:"Show Controls"})]}):Z($a,{children:[R(ve,{className:"h-3.5 w-3.5","aria-hidden":"true"}),R("span",{children:"Hide Controls"})]})}),R(po,{initial:!1,children:!t&&Z(co.div,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},exit:{opacity:0,y:14},transition:{duration:.2,ease:[.16,1,.3,1]},className:"flex flex-nowrap items-center gap-1.5 sm:gap-2 overflow-x-auto max-w-[96vw] rounded-xl border border-white/10 bg-[#080d1a]/92 p-1.5 sm:p-2 shadow-[0_18px_48px_rgba(0,0,0,0.55)]",children:[Z("button",{type:"button",onClick:o,"aria-pressed":u,"aria-label":"Motion",className:p(u),children:[u?R(Ae,{className:"h-3.5 w-3.5 text-sky-300","aria-hidden":"true"}):R(ye,{className:"h-3.5 w-3.5 text-slate-400","aria-hidden":"true"}),R("span",{children:"Motion"})]}),Z("button",{type:"button",onClick:r,"aria-pressed":e,"aria-label":"Parallax",className:p(e),children:[R(Te,{className:`h-3.5 w-3.5 ${e?"text-sky-300":"text-slate-400"}`,"aria-hidden":"true"}),R("span",{children:"Parallax"})]}),Z("button",{type:"button",onClick:s,"aria-pressed":a,"aria-label":"Bloom",className:p(a),children:[R(te,{className:`h-3.5 w-3.5 ${a?"text-sky-300":"text-slate-400"}`,"aria-hidden":"true"}),R("span",{children:"Bloom"})]}),Z("button",{type:"button",onClick:f,"aria-pressed":l,"aria-label":"Wireframe",className:p(l),children:[R(ae,{className:`h-3.5 w-3.5 ${l?"text-sky-300":"text-slate-400"}`,"aria-hidden":"true"}),R("span",{children:"Wireframe"})]}),Z("button",{type:"button",onClick:i,"aria-pressed":d,"aria-label":"Safe Area",className:p(d),children:[R(Me,{className:`h-3.5 w-3.5 ${d?"text-sky-300":"text-slate-400"}`,"aria-hidden":"true"}),R("span",{className:"hidden sm:inline",children:"Safe Area"}),R("span",{className:"sm:hidden",children:"Safe"})]}),R("div",{"aria-hidden":"true",className:"hidden sm:block h-6 w-px bg-white/10 mx-0.5"}),Z("button",{type:"button",onClick:n,"aria-label":"Reset Camera",className:"inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[40px] px-2.5 sm:px-3.5 py-2 rounded-lg text-xs font-medium tracking-[0.01em] text-slate-200 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.1] hover:text-white whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80",children:[R(Re,{className:"h-3.5 w-3.5 text-slate-300","aria-hidden":"true"}),R("span",{className:"hidden sm:inline",children:"Reset Camera"}),R("span",{className:"sm:hidden",children:"Reset"})]})]},"scene-debug-dock-bar")})]})}import{jsx as at,jsxs as xo}from"./ol-vendor-react-19.js";function ho(u){if(typeof window>"u"||!window.matchMedia)return()=>{};let e=window.matchMedia("(prefers-reduced-motion: reduce)");return e.addEventListener("change",u),()=>e.removeEventListener("change",u)}function Lo(){return typeof window>"u"||!window.matchMedia?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches}function tt(){let u=mo(ho,Lo,()=>!1),[e,a]=fe(null),[l,d]=fe(null),[t,o]=fe(!0),[r,s]=fe(!1),[f,i]=fe(!1),[n,c]=fe(0),[p,L]=fe(!1),h=e??!u,m=l??!u,I=de(()=>{a(M=>!(M??!u))},[u]),g=de(()=>{d(M=>!(M??!u))},[u]),C=de(()=>{o(M=>!M)},[]),w=de(()=>{s(M=>!M)},[]),v=de(()=>{i(M=>!M)},[]),S=de(()=>{c(M=>M+1)},[]),O=de(()=>{L(M=>!M)},[]);return xo("main",{className:"relative h-dvh w-screen overflow-hidden bg-[#04070f]",children:[at(Za,{motionEnabled:h,parallaxEnabled:m,bloomEnabled:t,wireframe:r,showSafeZone:f,resetTrigger:n}),at(et,{motionEnabled:h,parallaxEnabled:m,bloomEnabled:t,wireframe:r,showSafeZone:f,collapsed:p,onToggleMotion:I,onToggleParallax:g,onToggleBloom:C,onToggleWireframe:w,onToggleSafeZone:v,onResetCamera:S,onToggleCollapsed:O})]})}import{jsx as Io}from"./ol-vendor-react-19.js";function ta(){return Io(tt,{})}import{jsx as go}from"./ol-vendor-react-19.js";function oa(){return go(ta,{})}import{mountShopifyReactExperience as wo}from"./ol-vendor-host-v1.js";wo(oa,{slug:"celestial-horizon",React:Co,createRoot:So});
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/chevron-down.js:
lucide-react/dist/esm/icons/chevron-up.js:
lucide-react/dist/esm/icons/frame.js:
lucide-react/dist/esm/icons/grid-2x2.js:
lucide-react/dist/esm/icons/mouse-pointer-2.js:
lucide-react/dist/esm/icons/pause.js:
lucide-react/dist/esm/icons/play.js:
lucide-react/dist/esm/icons/rotate-ccw.js:
lucide-react/dist/esm/icons/sparkles.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.475.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
