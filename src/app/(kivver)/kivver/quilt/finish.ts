import { DepthTexture, HalfFloatType, Mesh, NearestFilter, OrthographicCamera, PlaneGeometry, RGBAFormat, Scene, ShaderMaterial, UnsignedByteType, UnsignedIntType, Vector2, Vector3, WebGLRenderTarget, type PerspectiveCamera, type WebGLRenderer } from "three";

const QUAD = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const DEPTH = /* glsl */ `
uniform sampler2D tDepth; uniform vec2 uClip;
float far(vec2 p){ float d = texture2D(tDepth, p).x; return uClip.x * uClip.y / (uClip.y - d * (uClip.y - uClip.x)); }
`;

/**
 * The last touch on faster machines: soft dirt in the creases (from the depth of the picture) and the short
 * focus of a lens held close to something small.
 */
export function finisher(renderer: WebGLRenderer) {
  const sharp = new WebGLRenderTarget(4, 4, { type: HalfFloatType, format: RGBAFormat, samples: 4 });
  sharp.depthTexture = new DepthTexture(4, 4, UnsignedIntType);
  sharp.depthTexture.minFilter = sharp.depthTexture.magFilter = NearestFilter;
  const small = new WebGLRenderTarget(4, 4, { type: UnsignedByteType, depthBuffer: false });
  const flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const shared = { tDepth: { value: sharp.depthTexture }, uClip: { value: new Vector2(0.1, 90) }, uSize: { value: new Vector2() }, uTan: { value: new Vector2() } };
  const creases = new ShaderMaterial({
    uniforms: shared, vertexShader: QUAD, depthTest: false, depthWrite: false, toneMapped: false,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; uniform vec2 uSize, uTan; ${DEPTH}
      vec3 at(vec2 p){ float z = far(p); return vec3((p * 2. - 1.) * uTan * z, -z); }
      void main(){
        vec3 p = at(vUv); vec2 px = 1. / uSize;
        vec3 r = at(vUv + vec2(px.x, 0.)) - p, l = p - at(vUv - vec2(px.x, 0.)), u = at(vUv + vec2(0., px.y)) - p, d = p - at(vUv - vec2(0., px.y));
        vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d));
        float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
        float reach = .13 + .012 * -p.z, sum = 0.;
        vec2 grow = reach / (-p.z * uTan * 2.);
        for (int i = 0; i < 14; i++) {
          float k = (float(i) + noise) / 14., a = (float(i) + noise) * 2.39996;
          vec3 v = at(vUv + vec2(cos(a), sin(a)) * grow * k) - p;
          float len = length(v) + 1e-4;
          sum += max(0., dot(n, v / len) - .12) * smoothstep(reach * 2.4, reach * .4, len);
        }
        gl_FragColor = vec4(vec3(clamp(1. - sum / 14. * 2.1, 0., 1.)), 1.);
      }`,
  });
  const uniforms = { ...shared, tSharp: { value: sharp.texture }, tCrease: { value: small.texture }, uFocus: { value: new Vector3() }, uFog: { value: new Vector2() } };
  const develop = new ShaderMaterial({
    uniforms, vertexShader: QUAD, depthTest: false, depthWrite: false,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; uniform sampler2D tSharp, tCrease; uniform vec2 uSize; uniform vec3 uFocus; uniform vec2 uFog; ${DEPTH}
      float crease(vec2 p, float z){
        vec2 px = 2. / uSize; float sum = 0., w = 0.;
        for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) {
          vec2 q = p + (vec2(float(x), float(y)) + .5) * px;
          float k = exp(-abs(far(q) - z) * 9.) + 1e-4; sum += texture2D(tCrease, q).r * k; w += k;
        }
        return sum / w;
      }
      // How far out of focus, in parts of the height of the picture.
      float blur(float z){ float off = z - uFocus.x; return clamp(uFocus.y * (max(0., abs(off) - uFocus.z)) / z, 0., .0125); }
      void main(){
        float z = far(vUv), own = blur(z);
        vec3 c = texture2D(tSharp, vUv).rgb; float w = 1.;
        if (uFocus.y > 0.) {
          float turn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2831;
          vec2 shape = vec2(uSize.y / uSize.x, 1.);
          float widest = max(own, .004);
          for (int i = 0; i < 26; i++) {
            float r = sqrt((float(i) + .5) / 26.) * widest, a = float(i) * 2.39996 + turn;
            vec2 q = vUv + vec2(cos(a), sin(a)) * r * shape;
            float zq = far(q), b = blur(zq);
            // Something sharp in front must not leak into the blur behind it.
            float k = smoothstep(r - .0012, r + .0004, zq > z + .05 ? min(b, own) : b);
            c += min(texture2D(tSharp, q).rgb, vec3(3.)) * k; w += k;
          }
        }
        c /= w;
        // Nothing is dirty in the haze.
        float ao = mix(crease(vUv, z), 1., smoothstep(uFog.x, uFog.y, z));
        c *= mix(vec3(.34, .22, .36), vec3(1.), ao);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const quad = new Mesh(new PlaneGeometry(2, 2), creases);
  quad.frustumCulled = false;
  const stage = new Scene().add(quad);
  let w = 0, h = 0;
  const size = new Vector2();
  return {
    draw(scene: Scene, camera: PerspectiveCamera, focus: { at: number; strength: number; deep: number; haze: [number, number] }) {
      renderer.getDrawingBufferSize(size);
      if (size.x !== w || size.y !== h) {
        w = size.x; h = size.y;
        sharp.setSize(w, h);
        small.setSize(Math.ceil(w / 2), Math.ceil(h / 2));
      }
      const tan = Math.tan((camera.fov * Math.PI) / 360);
      shared.uTan.value.set(tan * camera.aspect, tan);
      shared.uClip.value.set(camera.near, camera.far);
      uniforms.uFocus.value.set(focus.at, focus.strength, focus.deep);
      uniforms.uFog.value.set(...focus.haze);
      renderer.setRenderTarget(sharp);
      renderer.render(scene, camera);
      renderer.setRenderTarget(small);
      shared.uSize.value.set(small.width, small.height);
      quad.material = creases;
      renderer.render(stage, flat);
      renderer.setRenderTarget(null);
      shared.uSize.value.set(w, h);
      quad.material = develop;
      renderer.render(stage, flat);
    },
    dispose() {
      sharp.depthTexture?.dispose();
      sharp.dispose();
      small.dispose();
      creases.dispose();
      develop.dispose();
      quad.geometry.dispose();
    },
  };
}
