import{runShopifyVanillaExperience as V}from"./ol-vendor-host-v1.js";V("velora",(B,x)=>{x.documentElement.classList.add("js-ready"),(()=>{const t=x.getElementById("globeCanvas");if(!t)return;const a=t.getContext("webgl",{antialias:!1,alpha:!0,premultipliedAlpha:!1});if(!a)return;a.clearColor(0,0,0,0),addEventListener("pagehide",()=>{const r=a.getExtension("WEBGL_lose_context");r&&r.loseContext()});const w="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",k=`
precision highp float;
uniform vec2 r; uniform float t; uniform vec2 m;
// Dotted globe: analytic sphere, latitude-balanced dot grid, procedural continents, atmosphere,
// and great-circle data arcs with comet heads (hidden behind the planet), endpoint pulses.
const float PI=3.14159265;
const float F=1.36;   // focal length
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float land(vec3 p){float v=n3(p*2.6+2.)*.55+n3(p*5.2+7.)*.3+n3(p*10.+3.)*.15;return smoothstep(.455,.485,v)*smoothstep(.97,.8,abs(p.y));}
mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
vec3 ll(float la,float lo){la*=PI/180.;lo*=PI/180.;return vec3(cos(la)*sin(lo),sin(la),cos(la)*cos(lo));}
void ends(int k,out vec3 A,out vec3 B){
  if(k==0){A=ll(38.,-110.);B=ll(50.,5.);}
  else if(k==1){A=ll(50.,5.);B=ll(14.,75.);}
  else if(k==2){A=ll(14.,75.);B=ll(-2.,112.);}
  else if(k==3){A=ll(-2.,112.);B=ll(36.,140.);}
  else if(k==4){A=ll(40.,-75.);B=ll(-20.,-48.);}
  else{A=ll(50.,5.);B=ll(-25.,25.);}
}
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);return length(pa-ba*h);}
vec2 proj(vec3 V){return V.xy*F/(3.2-V.z);}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;
  float sa=r.x/r.y;
  vec2 u=uv;
  float rotA=t*.07+(m.x-.5)*.7, tilt=.38+(m.y-.5)*.3;
  mat3 R=rotX(tilt)*rotY(rotA);
  vec3 ro=vec3(0.,0.,3.2), rd=normalize(vec3(u,-F));

  // Transparent background: the page supplies ONE continuous atmosphere.
  // Only the globe, its soft halo and emissive transfer paths produce opacity.
  vec3 col=vec3(0.);
  float alpha=0.;

  float b=dot(ro,rd), c=dot(ro,ro)-1., disc=b*b-c;
  float dmin=length(ro-rd*b);
  // atmosphere halo
  float halo=exp(-max(dmin-1.,0.)*17.)*step(1.,dmin);
  col+=vec3(.15,.89,.62)*halo*.43;
  alpha=max(alpha,halo*.46);
  if(disc>0.){
    // Antialias the actual sphere limb rather than masking a rectangular image.
    alpha=max(alpha,smoothstep(0.,.018,disc));
    float tt=-b-sqrt(disc);
    vec3 pv=ro+rd*tt, po=pv*R;                     // view \u2192 object (v*R = transpose(R)*v)
    float facing=max(dot(pv,-rd),0.);
    float lat=asin(clamp(po.y,-1.,1.)), lon=atan(po.x,po.z);
    const float ROWS=90.;
    float row=floor((lat+PI*.5)/PI*ROWS);
    float latc=(row+.5)/ROWS*PI-PI*.5;
    float cnt=max(1.,floor(2.*ROWS*cos(latc)));
    float li=floor((lon+PI)/(2.*PI)*cnt);
    float lonc=(li+.5)/cnt*2.*PI-PI;
    vec3 dc=vec3(cos(latc)*sin(lonc),sin(latc),cos(latc)*cos(lonc));
    float dotR=PI/ROWS*.3;
    float dm=smoothstep(dotR,dotR*.45,length(po-dc));
    float L=land(dc);
    vec3 base=vec3(.006,.037,.047)+vec3(.025,.25,.18)*pow(1.-facing,2.5);   // dark sphere with blue limb
    vec3 dcol=mix(vec3(.12,.40,.35)*.22,vec3(.53,1.,.78),L);
    col=base+dcol*dm*(.25+.75*facing);
    // a slow scan band of light sweeping across the land
    float scan=exp(-pow(sin(lon*.5-t*.25)*6.,2.));
    col+=vec3(.26,.96,.66)*dm*L*scan*.5;
  }
  // arcs
  for(int k=0;k<6;k++){
    vec3 A,B; ends(k,A,B);
    float ang=acos(clamp(dot(A,B),-1.,1.));
    float ph=fract(t*.16+float(k)*.173)*1.5;            // 0..1 travel, then a pause
    vec2 pv=vec2(0.); float pvis=0.;
    float acc=0.;
    for(int j=0;j<=26;j++){
      float s=float(j)/26.;
      vec3 P=normalize(mix(A,B,s))*(1.+.14*ang*sin(PI*s));
      vec3 V=R*P;
      vec2 sp=proj(V);
      float vis=(V.z>-.05||length(V.xy)>1.)?1.:0.;
      if(j>0){
        float w=smoothstep(ph-.5,ph,s)*step(s,ph)*vis*pvis;
        float d=seg(u,pv,sp);
        acc+=w*(smoothstep(.005,.0,d)*1.1+exp(-d*90.)*.3);
      }
      pv=sp; pvis=vis;
    }
    vec3 ac=mix(vec3(.43,1.,.61),vec3(.20,.89,1.),fract(float(k)*.37));
    col+=ac*acc;
    alpha=max(alpha,clamp(acc*.6,0.,1.));
    // pulses where an arc lands
    vec3 VB=R*B;
    if(VB.z>0.){
      float d=length(u-proj(VB));
      float land_=smoothstep(.85,1.,ph)*smoothstep(1.4,1.,ph);
      float rr=fract(t*.8+float(k))*.045;
      float pulse=(smoothstep(.003,.0,abs(d-rr))*(1.-rr/.045)+smoothstep(.006,.002,d))*(.35+land_);
      col+=ac*pulse;
      alpha=max(alpha,clamp(pulse*.75,0.,1.));
    }
  }
  vec2 q=gl_FragCoord.xy/r;
  col*=1.-.3*dot(q-.5,q-.5);
  col=1.-exp(-col*1.3);
  // Important: RGB can glow outside the sphere, but the rest is transparent.
  // The 3D sphere ends at radius ~.447; gently stop atmospheric alpha
  // before the square canvas boundary at radius .50 to prevent a visible box.
  float canvasFeather=1.-smoothstep(.458,.497,length(uv));
  gl_FragColor=vec4(col,clamp(alpha*canvasFeather,0.,1.));
}
`,R=(r,i)=>{const n=a.createShader(r);return a.shaderSource(n,i),a.compileShader(n),a.getShaderParameter(n,a.COMPILE_STATUS)||console.error(a.getShaderInfoLog(n)),n},h=a.createProgram();a.attachShader(h,R(a.VERTEX_SHADER,w)),a.attachShader(h,R(a.FRAGMENT_SHADER,k)),a.bindAttribLocation(h,0,"p"),a.linkProgram(h),a.useProgram(h),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0);const m=r=>a.getUniformLocation(h,r),E=m("r"),C=m("t"),v=m("m"),y=m("o"),b=(t.dataset.focus||".5,.5").split(",").map(Number),c=.78,F=()=>{const r=/[?&]preview/.test(location.search)?.5:1;t.width=t.clientWidth*c*r,t.height=t.clientHeight*c*r,a.viewport(0,0,t.width,t.height)};new ResizeObserver(F).observe(t),F();let d=.5,g=.5,P=d,A=g,L=!0;addEventListener("pointermove",r=>{const i=t.getBoundingClientRect();P=(r.clientX-i.left)/i.width,A=1-(r.clientY-i.top)/i.height}),new IntersectionObserver(([r])=>L=r.isIntersecting).observe(t);const f=matchMedia("(prefers-reduced-motion: reduce)").matches,p=performance.now(),T=r=>{requestAnimationFrame(T),L&&(d+=(P-d)*.04,g+=(A-g)*.04,a.uniform2f(E,t.width,t.height),a.uniform1f(C,t.time!=null?t.time:f?20:(r-p)/1e3),a.uniform2f(v,d,g),y&&a.uniform2f(y,b[0],b[1]),a.clear(a.COLOR_BUFFER_BIT),a.drawArrays(a.TRIANGLES,0,3),t.dataset.ready||(t.dataset.ready="1",x.getElementById("globeShell").classList.add("gl-ready")))};requestAnimationFrame(T)})(),(()=>{"use strict";const t=(e,o=x)=>o.querySelector(e),a=(e,o=x)=>[...o.querySelectorAll(e)],w=B.matchMedia("(prefers-reduced-motion: reduce)").matches,k=t("#top"),R=t("#heroFrame"),h=t("#siteNav");let m=!1;function E(){m=!1;const e=k.getBoundingClientRect(),o=Math.max(1,k.offsetHeight-innerHeight),s=w?0:Math.min(1,Math.max(0,-e.top/o));R.style.setProperty("--p",s.toFixed(4)),h.classList.toggle("scrolled",scrollY>30)}addEventListener("scroll",()=>{m||(m=!0,requestAnimationFrame(E))},{passive:!0}),addEventListener("resize",()=>requestAnimationFrame(E),{passive:!0}),E();const C=a(".scroll-reveal");if("IntersectionObserver"in B&&!w){const e=new IntersectionObserver(o=>{for(const s of o)s.isIntersecting&&(s.target.classList.add("revealed"),e.unobserve(s.target))},{threshold:.06,rootMargin:"0px 0px 80px 0px"});C.forEach(o=>e.observe(o))}else C.forEach(e=>e.classList.add("revealed"));const v=t("#menuToggle"),y=t("#mobileNav");function b(){y.classList.remove("open"),v.setAttribute("aria-expanded","false"),v.setAttribute("aria-label","Open navigation")}v.addEventListener("click",()=>{const e=!y.classList.contains("open");y.classList.toggle("open",e),v.setAttribute("aria-expanded",String(e)),v.setAttribute("aria-label",e?"Close navigation":"Open navigation")}),a(".mobile-nav a").forEach(e=>e.addEventListener("click",b)),x.addEventListener("keydown",e=>{e.key==="Escape"&&b()});const c=t("#signupModal"),F=t("#signupEmail"),d=t("#signupForm"),g=t("#signupSuccess");function P(){b(),g.classList.remove("show"),d.style.display="block",typeof c.showModal=="function"?(c.showModal(),setTimeout(()=>F.focus(),90)):c.setAttribute("open","")}a("[data-open-signup]").forEach(e=>e.addEventListener("click",P)),t("#modalClose").addEventListener("click",()=>c.close()),c.addEventListener("click",e=>{e.target===c&&c.close()}),d.addEventListener("submit",e=>{e.preventDefault(),d.reportValidity()&&(d.style.display="none",g.classList.add("show"))});const A={USD:1,EUR:1.09,GBP:1.27,SGD:.74,AUD:.66,CAD:.72,PHP:1/57.8,INR:1/84.1,JPY:1/147.3},L=t("#sendAmount"),f=t("#sendCurrency"),p=t("#receiveCurrency"),T=t("#receiveAmount"),r=(e,o)=>new Intl.NumberFormat("en-US",{style:"currency",currency:o,maximumFractionDigits:o==="JPY"?0:2}).format(e);function i(){const e=Math.min(1e5,Math.max(0,parseFloat(L.value)||0)),o=f.value,s=p.value,l=Math.max(.9,e*.005),u=A[o]/A[s],S=Math.max(0,e-l);T.value=new Intl.NumberFormat("en-US",{maximumFractionDigits:s==="JPY"?0:2,minimumFractionDigits:s==="JPY"?0:2}).format(S*u),t("#calcFee").textContent=r(l,o),t("#calcRate").textContent="1 "+o+" \u2248 "+u.toLocaleString("en-US",{maximumFractionDigits:4})+" "+s,t("#calcTotal").textContent=r(S*u,s)}[L,f,p].forEach(e=>e.addEventListener("input",i)),[f,p].forEach(e=>e.addEventListener("change",i)),t("#swapCurrency").addEventListener("click",()=>{const e=f.value,o=p.value;[...f.options].some(s=>s.value===o)||f.add(new Option(o,o)),[...p.options].some(s=>s.value===e)||p.add(new Option(e,e)),f.value=o,p.value=e,i()}),i();const n=e=>{e.classList.remove("refresh"),e.offsetWidth,e.classList.add("refresh")},M=[["01 / GET STARTED","It begins with you.","Enter an amount and choose the currency you want to send. That\u2019s your first step."],["02 / SEE THE DETAILS","Clarity looks good.","Explore an estimated exchange rate and sample transfer fee in one understandable view."],["03 / MAKE YOUR MOVE","Ready when you are.","Review the essentials, choose your recipient, and take the next step with confidence."],["04 / STAY CONNECTED","Keep the good news close.","An example timeline shows how delivery updates and confirmations might work."]];function D(e){a("[data-flow]").forEach((u,S)=>{u.classList.toggle("active",e===S),u.setAttribute("aria-pressed",String(e===S))});const[o,s,l]=M[e];t("#flowEyebrow").textContent=o,t("#flowTitle").textContent=s,t("#flowText").textContent=l,t("#flowProgress").style.width=(e+1)*25+"%",n(t("#flowTitle")),n(t("#flowText"))}a("[data-flow]").forEach(e=>e.addEventListener("click",()=>D(+e.dataset.flow)));const I=[["For the people who matter.","Support someone you love, wherever the day finds them.","Because distance shouldn\u2019t feel difficult.","An approachable way to support the moments that matter."],["Your work deserves to travel.","Get closer to the people and projects that help your ideas go further.","Work without borders.","Imagine a simpler journey for international earnings and payments."],["The world feels more like home.","Stay connected to the places and people that make a new city feel familiar.","Bring your world with you.","One more way to make life across borders feel connected."]];a("[data-story]").forEach(e=>e.addEventListener("click",()=>{const o=+e.dataset.story;a("[data-story]").forEach((s,l)=>{s.classList.toggle("active",o===l),s.setAttribute("aria-pressed",String(o===l))}),t("#storyTitle").textContent=I[o][0],t("#storyCopy").textContent=I[o][1],t("#storyEmphasis").textContent=I[o][2],t("#storyDetail").textContent=I[o][3],n(t("#storyTitle")),n(t("#storyCopy"))}));const O=[["New York to Manila","Different cities. One shared moment."],["London to Mumbai","Make the miles feel a little smaller."],["Singapore to Tokyo","From one good place to another."]];a("[data-route]").forEach(e=>e.addEventListener("click",()=>{const o=+e.dataset.route;a("[data-route]").forEach((s,l)=>{s.classList.toggle("active",o===l),s.setAttribute("aria-pressed",String(o===l))}),t("#routeTitle").textContent=O[o][0],t("#routeText").textContent=O[o][1],n(t("#routeTitle")),n(t("#routeText"))})),a(".faq-q").forEach(e=>e.addEventListener("click",()=>{const o=e.getAttribute("aria-expanded")==="true";a(".faq-q").forEach(s=>{s.setAttribute("aria-expanded","false"),s.nextElementSibling.classList.remove("open")}),o||(e.setAttribute("aria-expanded","true"),e.nextElementSibling.classList.add("open"))})),matchMedia("(hover:hover) and (pointer:fine)").matches&&!w&&a(".transfer-card,.closing-scene,.flow-visual").forEach(e=>{e.addEventListener("pointermove",o=>{const s=e.getBoundingClientRect(),l=(o.clientX-s.left)/s.width-.5,u=(o.clientY-s.top)/s.height-.5;e.style.setProperty("--mx",l.toFixed(3)),e.style.setProperty("--my",u.toFixed(3))})})})()});
