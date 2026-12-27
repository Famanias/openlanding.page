import * as THREE from "three";
import { buildCladding, CLADDING_STYLES, type CladdingStyle } from "./cladding";
import { buildGarden } from "./garden";
import { Kit, type Bucket } from "./kit";
import { lightAt, type Light } from "./light";
import { EAVE, FF, GF, INNER, MAIN, OUTER, WALL, WING } from "./plan";
import { COVERS, roofState, under, type RoofState } from "./roof";
import { COVERING_STYLES, gutterPiece, pieces, rafterPiece, ridgePiece, Roofing, SKYLIGHTS, skylightPiece, type CoveringStyle, type Motion } from "./roofing";
import { buildRooms } from "./rooms";
import { buildShell, chimneyCap, FRAME, frenchLeaf, frontDoor, julietRail, PINK, WHEN, type Counts } from "./shell";
import { dress, glassMaterial, ROOF_GLSL, setRoofUniforms, setRoomGlow, sharedUniforms } from "./surface";

const BASE = "/templates/hoick";
/** Listed in full, so that the single-file download finds them all. */
const FILES = {
  oak: `${BASE}/oakfloor.webp`,
  brick: `${BASE}/brick.webp`,
  grass: `${BASE}/grass.webp`,
  timber: `${BASE}/timber.webp`,
  walnut: `${BASE}/walnut.webp`,
  paving: `${BASE}/paving.webp`,
  linen: `${BASE}/linen.webp`,
  osb: `${BASE}/osb.webp`,
  stone: `${BASE}/stone.webp`,
  shake: `${BASE}/slate.webp`,
  bark: `${BASE}/bark.webp`,
  rug: `${BASE}/rug.webp`,
  rug2: `${BASE}/rug2.webp`,
  art1: `${BASE}/art1.webp`,
  art2: `${BASE}/art2.webp`,
  art3: `${BASE}/art3.webp`,
  art4: `${BASE}/art4.webp`,
  art5: `${BASE}/art5.webp`,
  leaves: `${BASE}/leaves.webp`,
  shrub: `${BASE}/shrub.webp`,
  hydrangea: `${BASE}/hydrangea.webp`,
  lavender: `${BASE}/lavender.webp`,
  grasses: `${BASE}/grasses.webp`,
  treeline: `${BASE}/treeline.webp`,
} as const;
type Picture = keyof typeof FILES;

/** Metres per repeat. */
const SIZES: Record<string, number> = { oak: 1.35, brick: 0.9, chimney: 0.9, "clad-brick": 0.9, timber: 0.9, frame: 0.9, walnut: 0.8, paving: 2.6, linen: 0.3, osb: 1.1, stone: 1.6, bark: 0.6, "clad-cedar": 0.7, "clad-lap": 1, "clad-batten": 0.8 };

/**
 * The shadow under the lip of each lap board. From afar the lines are thinner than a pixel, so the shader
 * takes the average over the pixel and they fade out evenly instead of flickering.
 */
const LAP = /* glsl */ `
if(vSurf.y<.01){ float x=(vPlace.y-.2)/.165; float w=max(fwidth(x),.0001); float a=x-w*.5,b=x+w*.5;
  float dark=((floor(b)*.13+max(fract(b)-.87,0.))-(floor(a)*.13+max(fract(a)-.87,0.)))/w; diffuseColor.rgb*=1.-.66*clamp(dark,0.,1.); }
`;

/** Once the tiles are on, the boards under them are covered with black felt. */
const UNDERLAY = "if(abs(vSurf.y-.03)<.012) diffuseColor.rgb*=mix(1.,.1,uTiled);";

type Recipe = { map?: Picture; bump?: number; bumpMap?: Picture; card?: boolean; defines?: Record<string, string>; double?: boolean; house?: boolean };
const HOUSE = { HOUSE: "" };
const RECIPES: Record<string, Recipe> = {
  solid: {},
  oak: { map: "oak", bump: 0.6 },
  timber: { map: "timber" },
  frame: { map: "timber", defines: { UNDER_ROOF: "" } },
  osb: { map: "osb", bump: 1, defines: { UNDER_ROOF: "" } },
  walnut: { map: "walnut", bump: 0.4 },
  paving: { map: "paving", bump: 1.4 },
  linen: { map: "linen", bump: 1.2 },
  curtain: { map: "linen", double: true },
  stone: { map: "stone" },
  bark: { map: "bark", bump: 3 },
  chimney: { map: "brick", bump: -3, defines: { CHIMNEY: "" } },
  rug: { map: "rug", bump: 1.5 },
  rug2: { map: "rug2", bump: 2 },
  art1: { map: "art1" },
  art2: { map: "art2" },
  art3: { map: "art3" },
  art4: { map: "art4" },
  art5: { map: "art5" },
  deck: { map: "osb" },
  foliage: { double: true },
  leaves: { map: "leaves", card: true, defines: { RUSTLE: "" }, house: false },
  shrub: { map: "shrub", card: true, defines: { RUSTLE: "" }, house: false },
  hydrangea: { map: "hydrangea", card: true, defines: { SWAY: "" }, house: false },
  lavender: { map: "lavender", card: true, defines: { SWAY: "" }, house: false },
  grasses: { map: "grasses", card: true, defines: { SWAY: "" }, house: false },
  "clad-lap": { bumpMap: "timber", bump: 0.5, defines: { UNDER_ROOF: "", CLAD: "" } },
  "clad-batten": { bumpMap: "timber", bump: 1, defines: { UNDER_ROOF: "", CLAD: "" } },
  "clad-brick": { map: "brick", bump: -3, defines: { UNDER_ROOF: "", CLAD: "" } },
  "clad-cedar": { map: "timber", bump: 1.5, defines: { UNDER_ROOF: "", CLAD: "" } },
  shake: { map: "shake", bump: 2 },
};

export type Quality = { ratio: number; shadow: number; tufts: number };
export const QUALITY: Quality[] = [
  { ratio: 1.75, shadow: 4096, tufts: 1 },
  { ratio: 1.25, shadow: 2048, tufts: 0.6 },
  { ratio: 1, shadow: 1536, tufts: 0.25 },
  { ratio: 0.75, shadow: 1024, tufts: 0 },
];

export type Choice = { roof: RoofState; covering: CoveringStyle; coveringBefore: CoveringStyle; cladding: CladdingStyle; claddingBefore: CladdingStyle; claddingSwap: number };
export type Frame = {
  eye: THREE.Vector3;
  look: THREE.Vector3;
  fov: number;
  /** Moves the picture inside its frame, as a share of its size. */
  shift: [number, number];
  time: number;
  choice: Choice;
  motion: Motion;
  /** Height of the section cut. Above 20 there is none. */
  cut: number;
  strings: number;
  door: number;
  balcony: number;
  /** 0 outside, 1 indoors: the eye gets used to the dark. */
  inside: number;
  wind: number;
};
export type Takeoff = Counts & { tiles: number; rafters: number; boards: Record<CladdingStyle, number>; string: number };
export type HouseScene = Awaited<ReturnType<typeof createHouse>>;

function geometryOf(b: Bucket) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(b.position, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(b.normal, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
  g.setAttribute("color", new THREE.Float32BufferAttribute(b.color, 3));
  g.setAttribute("aSurf", new THREE.Float32BufferAttribute(b.surf, 4));
  g.setAttribute("aPivot", new THREE.Float32BufferAttribute(b.pivot, 3));
  g.setAttribute("aBuild", new THREE.Float32BufferAttribute(b.build, 4));
  g.setIndex(b.index);
  return g;
}

const WHITE = new THREE.Color(1, 1, 1);

/** Lets the browser breathe between the big steps, so that the page stays usable while the house is made. */
const breathe = () => new Promise<void>((done) => setTimeout(done));

type Start = { small: boolean; choice: Choice };

/** Makes the house. When that fails halfway, what was made so far is given back. */
export async function createHouse(canvas: HTMLCanvasElement, start: Start) {
  const disposables: { dispose(): void }[] = [];
  try {
    return await build(canvas, start, disposables);
  } catch (error) {
    for (const d of disposables) d.dispose();
    throw error;
  }
}

async function build(canvas: HTMLCanvasElement, start: Start, disposables: { dispose(): void }[]) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, stencil: true, powerPreference: "high-performance" });
  disposables.push(renderer);
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.06, 160);

  const loader = new THREE.TextureLoader();
  const loads = await Promise.allSettled(
      (Object.keys(FILES) as Picture[]).map(async (name) => {
        const t = await loader.loadAsync(FILES[name]);
        disposables.push(t);
        t.colorSpace = THREE.SRGBColorSpace;
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        return [name, t] as const;
      }),
  );
  const pictures = Object.fromEntries(
    loads.map((l) => {
      if (l.status === "rejected") throw l.reason;
      return l.value;
    }),
  ) as Record<Picture, THREE.Texture>;

  /* ---- modelling ---- */
  const kit = new Kit(SIZES);
  const counts = buildShell(kit);
  await breathe();
  const lamps = buildRooms(kit);
  await breathe();
  const boards = {} as Record<CladdingStyle, number>;
  for (const style of CLADDING_STYLES) boards[style] = buildCladding(kit, style);
  await breathe();
  buildGarden(kit);
  julietRail(kit, -4.2, -2.6);
  await breathe();

  const u = sharedUniforms(lamps);
  const sky = { uTopColor: { value: new THREE.Color() }, uEdgeColor: { value: new THREE.Color() }, uGlowColor: { value: new THREE.Color() }, uSun: { value: new THREE.Vector3(0, 1, 0) } };
  const glass = glassMaterial(u, sky);
  disposables.push(glass);
  const show = Object.fromEntries(CLADDING_STYLES.map((s) => [s, { uShow: { value: s === start.choice.cladding ? 1 : 0 }, uHide: { value: 0 } }])) as Record<CladdingStyle, { uShow: { value: number }; uHide: { value: number } }>;

  const tiled = { value: 1 };
  const made = new Map<string, { material: THREE.Material; depth: THREE.Material }>();
  function materialFor(name: string, more: Record<string, string> = {}) {
    const key = name + Object.keys(more).join();
    let m = made.get(key);
    if (m) return m;
    const r = RECIPES[name];
    const map = r.map ? pictures[r.map] : null;
    const defines = { ...(r.house === false ? {} : HOUSE), ...r.defines, ...more };
    const body = name === "clad-lap" ? LAP : name === "deck" ? UNDERLAY : "";
    const uniforms: Record<string, { value: unknown }> = name === "deck" ? { uTiled: tiled } : name.startsWith("clad-") ? show[name.slice(5) as CladdingStyle] : {};
    const side = r.card || r.double ? THREE.DoubleSide : THREE.FrontSide;
    const material = new THREE.MeshStandardMaterial({ vertexColors: true, map, side, bumpMap: r.bump ? (r.bumpMap ? pictures[r.bumpMap] : map) : null, bumpScale: r.bump ?? 1, alphaTest: r.card ? 0.42 : 0, alphaToCoverage: Boolean(r.card) });
    const depth = new THREE.MeshDepthMaterial({ map: r.card ? map : null, alphaTest: r.card ? 0.42 : 0, side: r.card || r.double ? THREE.DoubleSide : THREE.FrontSide });
    m = { material: dress(material, u, { defines, uniforms, body }), depth: dress(depth, u, { defines, uniforms }) };
    made.set(key, m);
    disposables.push(material, depth);
    return m;
  }

  function meshesOf(source: Kit, parent: THREE.Object3D) {
    const out = new Map<string, THREE.Mesh>();
    for (const [name, bucket] of source.buckets) {
      if (name === "poche" || name === "contact") continue;
      const g = geometryOf(bucket);
      disposables.push(g);
      const isGlass = name === "glass";
      const m = isGlass ? null : materialFor(name);
      const mesh = new THREE.Mesh(g, isGlass ? glass : m!.material);
      mesh.frustumCulled = false;
      if (m) {
        mesh.customDepthMaterial = m.depth;
        mesh.castShadow = mesh.receiveShadow = true;
        // Walls first, garden last, so that what they hide is never shaded.
        mesh.renderOrder = name.startsWith("clad-") ? 0 : RECIPES[name].house === false ? 2 : 1;
      } else mesh.renderOrder = 3;
      parent.add(mesh);
      out.set(name, mesh);
    }
    return out;
  }
  const parts = meshesOf(kit, scene);
  await breathe();

  /* ---- soft shadows where things stand ---- */
  const contactGeometry = geometryOf(kit.buckets.get("contact")!);
  const contact = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    uniforms: { uCut: u.uCut, uClock: u.uClock },
    vertexShader: "attribute vec4 aBuild; attribute vec2 aSize; uniform float uClock; varying vec2 vUv; varying vec2 vSize; varying vec3 vP; varying float vK; void main(){ vUv=uv; vSize=aSize; vP=position; vK=clamp((uClock-aBuild.x-.3)/.4,0.,1.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    // `uv` counts in soft edges from the middle, so the falloff has the same width on every side.
    fragmentShader: "uniform float uCut; varying vec2 vUv; varying vec2 vSize; varying vec3 vP; varying float vK; void main(){ if(vP.y>uCut) discard; vec2 e=clamp((vSize-abs(vUv))*.5,0.,1.); e=e*e*(3.-2.*e); gl_FragColor=vec4(0.02,0.015,0.01,.62*e.x*e.y*vK); }",
  });
  // The corner values are constant per quad, so the size travels in its own attribute.
  {
    const uv = contactGeometry.getAttribute("uv") as THREE.BufferAttribute;
    const size = new Float32Array(uv.count * 2);
    for (let i = 0; i < uv.count; i++) size.set([Math.abs(uv.getX(i)), Math.abs(uv.getY(i))], i * 2);
    contactGeometry.setAttribute("aSize", new THREE.BufferAttribute(size, 2));
  }
  const contactMesh = new THREE.Mesh(contactGeometry, contact);
  contactMesh.renderOrder = 1;
  contactMesh.frustumCulled = false;
  scene.add(contactMesh);
  disposables.push(contactGeometry, contact);

  /* ---- roof ---- */
  const instanced = (source: Kit, name: string, max: number, more: Record<string, string> = {}) => {
    const m = materialFor(name, { TILE: "", ...more });
    const g = geometryOf(source.buckets.get(name)!);
    disposables.push(g);
    const mesh = new THREE.InstancedMesh(g, m.material, max);
    mesh.customDepthMaterial = m.depth;
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };
  const ridgeMesh = instanced(ridgePiece(), "solid", 160);
  ridgeMesh.setColorAt(0, new THREE.Color());
  const rafterMesh = instanced(rafterPiece(), "timber", 160, { RAFTER: "" });
  const roofing = new Roofing((style, max) => instanced(pieces(style), style === "shingle" ? "shake" : "solid", max), Roofing.slot(ridgeMesh), Roofing.slot(rafterMesh));
  const deck = new THREE.Mesh(roofing.deck, materialFor("deck").material);
  deck.customDepthMaterial = materialFor("deck").depth;
  deck.castShadow = deck.receiveShadow = true;
  deck.frustumCulled = false;
  scene.add(deck);
  disposables.push(roofing.deck);

  const group = (source: Kit) => {
    const g = new THREE.Group();
    meshesOf(source, g);
    scene.add(g);
    return g;
  };
  const cap = new Kit(SIZES);
  chimneyCap(cap);
  const chimneyTop = group(cap);
  const skylights = SKYLIGHTS.map(() => group(skylightPiece()));
  const gutters = COVERS.flatMap((c) => [0, 1].map(() => ({ c, g: group(gutterPiece()) })));
  const pipeOn = (list: (readonly [number, number, number, 1 | -1])[]) => {
    const pipes = new Kit(SIZES);
    pipes.arrive(WHEN.trim + 0.1, 0, 0.4, 0).look({ color: FRAME, rough: 0.4, metal: 0.5 });
    for (const [x, z, top, s] of list) {
      const reach = (top === EAVE[0] ? 0.45 : 0.4) * s;
      pipes.bar("solid", [x, 0.06, z + 0.115 * s], [x, top - 0.42, z + 0.115 * s], 0.036, 0.036, 12).bar("solid", [x, top - 0.43, z + 0.115 * s], [x, top - 0.02, z + reach], 0.036, 0.036, 12);
      for (const y of [0.7, 2.1, top - 0.8]) pipes.box("solid", [x - 0.05, y, z + 0.04 * s], [x + 0.05, y + 0.03, z + 0.155 * s]);
    }
    return group(pipes);
  };
  const frontPipes = pipeOn([[MAIN.x0 + 0.1, MAIN.z1, EAVE[0], 1], [MAIN.x1 - 0.1, MAIN.z1, EAVE[0], 1], [WING.x1 - 0.1, WING.z1, EAVE[1], 1]]);
  const backPipes = pipeOn([[MAIN.x1 - 0.1, MAIN.z0, EAVE[0], -1]]);

  /* ---- doors that open ---- */
  const doorKit = new Kit(SIZES);
  frontDoor(doorKit);
  const door = group(doorKit);
  door.position.set(-0.85, GF, MAIN.z1 - 0.04);
  const leaves = ([1, -1] as const).map((side) => {
    const k = new Kit(SIZES);
    frenchLeaf(k, side);
    const g = group(k);
    g.position.set(side > 0 ? -4.13 : -2.67, FF, MAIN.z1 - 0.06);
    return { side, g };
  });

  /* ---- ground, meadow, far trees ---- */
  const ground = new THREE.CircleGeometry(62, 96).rotateX(-Math.PI / 2);
  {
    const n = ground.getAttribute("position").count;
    const p = ground.getAttribute("position");
    const uv = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) uv.set([p.getX(i) / 1.7, p.getZ(i) / 1.7], i * 2);
    ground.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    ground.setAttribute("color", new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3));
    const surf = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) surf[i * 4] = 0.96;
    ground.setAttribute("aSurf", new THREE.BufferAttribute(surf, 4));
    ground.setAttribute("aPivot", p);
    ground.setAttribute("aBuild", new THREE.BufferAttribute(new Float32Array(n * 4).fill(-20), 4));
  }
  const haze = { uHaze: { value: new THREE.Color() } };
  const lawn = dress(new THREE.MeshStandardMaterial({ vertexColors: true, map: pictures.grass }), u, {
    defines: { GROUND: "" },
    uniforms: haze,
    // The lawn is mown in stripes around the house and turns into meadow further out.
    body: /* glsl */ `
      vec2 g=vPlace.xz;
      vec3 far=texture2D(map,g*.073).rgb;
      diffuseColor.rgb=mix(diffuseColor.rgb,far*1.15,.42);
      float lot=1.-smoothstep(12.5,17.,max(abs(g.x-2.),abs(g.y)*.92));
      diffuseColor.rgb*=1.+lot*.13*(smoothstep(-.12,.12,sin((g.x+g.y*.12)*3.7))-.5);
      diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.12,1.,.8),diffuseColor.rgb,lot*.7+.3);
    `,
  });
  lawn.onBeforeCompile = ((inner) => (shader: THREE.WebGLProgramParametersWithUniforms, r: THREE.WebGLRenderer) => {
    inner.call(lawn, shader, r);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uHaze;")
      .replace("#include <opaque_fragment>", "outgoingLight=mix(outgoingLight,uHaze,smoothstep(18.,60.,length(vPlace.xz))*.8);\n#include <opaque_fragment>");
  })(lawn.onBeforeCompile);
  const groundMesh = new THREE.Mesh(ground, lawn);
  groundMesh.receiveShadow = true;
  groundMesh.renderOrder = 4;
  scene.add(groundMesh);
  disposables.push(ground, lawn);

  const ring = new THREE.CylinderGeometry(58, 58, 13.4, 96, 1, true);
  const far = pictures.treeline;
  far.repeat.set(2, 1);
  const treeline = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    uniforms: { map: { value: far }, uTint: { value: new THREE.Color() }, uHaze: haze.uHaze },
    vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "uniform sampler2D map; uniform vec3 uTint; uniform vec3 uHaze; varying vec2 vUv; void main(){ vec4 t=texture2D(map,vec2(vUv.x*2.,vUv.y)); vec3 c=mix(t.rgb*uTint,uHaze,.26+.6*pow(1.-vUv.y,2.2)); gl_FragColor=vec4(c,t.a); \n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }",
  });
  const treelineMesh = new THREE.Mesh(ring, treeline);
  treelineMesh.position.y = 6.2;
  scene.add(treelineMesh);
  disposables.push(ring, treeline);

  /* ---- grass that stands up, near the house ---- */
  const TUFTS = start.small ? 5000 : 16000;
  const tuftKit = new Kit();
  tuftKit.arrive(-10).look({ color: "#FFFFFF", rough: 0.9 });
  for (let i = 0; i < 6; i++) {
    const t = i * 2.4;
    const [c, s] = [Math.cos(t), Math.sin(t)];
    const [x, z] = [Math.cos(t * 1.7) * 0.035, Math.sin(t * 1.7) * 0.035];
    const h = 0.05 + (i % 3) * 0.016;
    tuftKit.flat("solid", [[x - s * 0.005, 0, z + c * 0.005], [x + s * 0.005, 0, z - c * 0.005], [x + c * 0.02, h, z + s * 0.02]], [[0, 0], [1, 0], [0.5, 1]], [c * 0.25, 1, s * 0.25]);
  }
  const tufts = new THREE.InstancedMesh(geometryOf(tuftKit.buckets.get("solid")!), dress(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide }), u, { defines: { SWAY: "", GROUND: "" } }), TUFTS);
  {
    let seed = 5;
    const roll = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const m = new THREE.Matrix4();
    const c = new THREE.Color();
    const busy = (x: number, z: number) =>
      (x > -5.7 && x < 5.6 && z > -3.9 && z < 5.1) || (x > 5.3 && x < 13.4 && z > -3.4 && z < 3.1) || (x > -1.4 && x < 1.05 && z > 5) || (x > -5.2 && x < -1.7 && z < -3.7 && z > -6.5);
    for (let i = 0; i < TUFTS; ) {
      // Thicker in front, where the camera is.
      const x = -11 + roll() * 26;
      const z = roll() < 0.8 ? 2.4 + roll() ** 1.1 * 12.5 : -9 + roll() * 12;
      if (busy(x, z)) continue;
      const k = 0.7 + roll() * 0.8;
      m.makeRotationY(roll() * 6.3).scale(new THREE.Vector3(k, k * (0.8 + roll() * 0.5), k)).setPosition(x, -0.004, z);
      tufts.setMatrixAt(i, m);
      tufts.setColorAt(i, c.setRGB(0.09 + roll() * 0.05, 0.2 + roll() * 0.08, 0.028 + roll() * 0.02));
      i++;
    }
  }
  tufts.receiveShadow = true;
  tufts.renderOrder = 3;
  tufts.frustumCulled = false;
  scene.add(tufts);
  disposables.push(tufts.geometry, tufts.material as THREE.Material);

  /* ---- the section cut: solid colour wherever a wall is sliced ---- */
  const slicer = (side: THREE.Side, op: THREE.StencilOp) =>
    new THREE.ShaderMaterial({
      side,
      colorWrite: false,
      depthWrite: false,
      depthTest: false,
      stencilWrite: true,
      stencilFunc: THREE.AlwaysStencilFunc,
      stencilFail: op,
      stencilZFail: op,
      stencilZPass: op,
      uniforms: { uCut: u.uCut },
      vertexShader: "varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: "uniform float uCut; varying vec3 vP; void main(){ if(vP.y>uCut) discard; gl_FragColor=vec4(1.); }",
    });
  const pocheGeometry = new THREE.BufferGeometry();
  {
    const b = kit.buckets.get("poche")!;
    // Walls stop at the roof here too, so the cut never shows wall above it.
    pocheGeometry.setAttribute("position", new THREE.Float32BufferAttribute(b.position, 3));
    pocheGeometry.setIndex(b.index);
  }
  const slice = new THREE.Group();
  const backs = slicer(THREE.BackSide, THREE.IncrementWrapStencilOp);
  const fronts = slicer(THREE.FrontSide, THREE.DecrementWrapStencilOp);
  for (const g of [pocheGeometry, roofing.deck])
    for (const m of [backs, fronts]) {
      const mesh = new THREE.Mesh(g, m);
      mesh.renderOrder = 6;
      mesh.frustumCulled = false;
      slice.add(mesh);
    }
  const inkGeometry = new THREE.PlaneGeometry(18, 10).rotateX(-Math.PI / 2);
  // A point of the cut that lies above the roof is never inside the house, whatever the count says.
  const ink = new THREE.ShaderMaterial({
    stencilWrite: true, stencilFunc: THREE.NotEqualStencilFunc, stencilRef: 0, stencilFail: THREE.ZeroStencilOp, stencilZFail: THREE.ZeroStencilOp, stencilZPass: THREE.ZeroStencilOp,
    uniforms: { uCut: u.uCut, uProfile: u.uProfile, uKnee: u.uKnee, uCover: u.uCover, uTop: u.uTop, uStart: u.uStart, uSkylight: u.uSkylight },
    vertexShader: "varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",
    fragmentShader: `varying vec3 vP; uniform float uCut; ${ROOF_GLSL}
      void main(){ float top=vP.x<5.56?underAt(0,vP.xz):underAt(1,vP.xz); if(vP.x>=5.56&&vP.x<5.86) top=max(top,underAt(0,vP.xz)); if(uCut>top+.245) discard; gl_FragColor=vec4(.941,.118,.486,1.); }`,
  });
  const inkMesh = new THREE.Mesh(inkGeometry, ink);
  inkMesh.renderOrder = 7;
  slice.add(inkMesh);
  slice.visible = false;
  scene.add(slice);

  // Soft leaf edges leave the canvas slightly see-through, and the sky of the page would shine in. This
  // pass makes every point solid that has anything drawn on it. It runs before glass and far trees.
  const solidGeometry = new THREE.PlaneGeometry(2, 2);
  const solid = new THREE.ShaderMaterial({
    depthFunc: THREE.GreaterDepth,
    depthWrite: false,
    blending: THREE.CustomBlending,
    blendSrc: THREE.ZeroFactor,
    blendDst: THREE.OneFactor,
    blendSrcAlpha: THREE.OneFactor,
    blendDstAlpha: THREE.OneFactor,
    vertexShader: "void main(){ gl_Position=vec4(position.xy,.999999,1.); }",
    fragmentShader: "void main(){ gl_FragColor=vec4(0.,0.,0.,1.); }",
  });
  const solidMesh = new THREE.Mesh(solidGeometry, solid);
  solidMesh.renderOrder = 20;
  solidMesh.frustumCulled = false;
  scene.add(solidMesh);
  disposables.push(solidGeometry, solid);
  disposables.push(pocheGeometry, inkGeometry, ink, backs, fronts);

  /* ---- string lines on the empty lot ---- */
  const lineKit = new Kit();
  let string = 0;
  const line = (x0: number, z0: number, x1: number, z1: number, y: number, at: number, thick = 0.017) => {
    const length = Math.hypot(x1 - x0, z1 - z0);
    string += length;
    lineKit.arrive(at).bar("solid", [x0, y, z0], [x1, y, z1], thick, thick, 6);
  };
  lineKit.room(0).look({ color: PINK, rough: 0.6 });
  {
    let k = 0;
    const box = (r: { x0: number; x1: number; z0: number; z1: number }, out: number, y: number) => {
      const [x0, x1, z0, z1] = [r.x0 - out, r.x1 + out, r.z0 - out, r.z1 + out];
      const over = out ? 0.7 : 0;
      line(x0 - over, z0, x1 + over, z0, y, 0.02 * k++);
      line(x0 - over, z1, x1 + over, z1, y, 0.02 * k++);
      line(x0, z0 - over, x0, z1 + over, y, 0.02 * k++);
      line(x1, z0 - over, x1, z1 + over, y, 0.02 * k++);
      if (!out) return;
      for (const x of [x0, x1]) for (const z of [z0, z1]) for (const [dx, dz] of [[over * Math.sign(x - (r.x0 + r.x1) / 2), 0], [0, over * Math.sign(z - (r.z0 + r.z1) / 2)]]) lineKit.look({ color: "#D9AE79", rough: 0.8 }).box("solid", [x + dx - 0.025, -0.1, z + dz - 0.025], [x + dx + 0.025, y + 0.14, z + dz + 0.025], { bevel: 0.005 }).look({ color: PINK, rough: 0.6 });
    };
    box(MAIN, 0.55, 0.34);
    box({ ...WING, x0: MAIN.x1 + 0.56 }, 0.55, 0.34);
    box(MAIN, 0, 0.07);
    box(WING, 0, 0.07);
    const inner = MAIN.x0 + WALL;
    for (const w of [...OUTER, ...INNER].filter((v) => v.y0 < 1)) {
      const d = w.out ? w.at - w.out * WALL : w.at;
      const from = Math.max(w.a, w.along === "x" ? inner : -3.6);
      let a = from;
      const holes = w.openings.filter((o) => o.y0 < GF + 1.2 && o.y1 > GF + 1.2).sort((p, q) => p.a - q.a);
      for (const o of [...holes, null]) {
        const b = o ? o.a : Math.min(w.b, w.along === "x" ? 9.8 : 3.6);
        if (b > a) {
          if (w.along === "x") line(a, d, b, d, 0.07, 0.3 + 0.01 * k++);
          else line(d, a, d, b, 0.07, 0.3 + 0.01 * k++);
        }
        if (o) a = o.b;
      }
    }
  }
  const strings = new THREE.Group();
  meshesOf(lineKit, strings);
  strings.traverse((o) => ((o as THREE.Mesh).receiveShadow = false));
  scene.add(strings);

  /* ---- sun and sky ---- */
  const sun = new THREE.DirectionalLight(0xffffff, 1);
  sun.castShadow = true;
  sun.shadow.normalBias = 0.022;
  sun.shadow.bias = -0.00025;
  sun.shadow.radius = 2.2;
  const s = sun.shadow.camera;
  s.left = -17;
  s.right = 17;
  s.top = 15;
  s.bottom = -15;
  s.near = 1;
  s.far = 90;
  sun.target.position.set(1.5, 2, 0);
  scene.add(sun, sun.target);

  const domeScene = new THREE.Scene();
  const dome = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: { ...sky, uFloor: { value: new THREE.Color() }, uPower: { value: 1 } },
    vertexShader: "varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `uniform vec3 uTopColor,uEdgeColor,uGlowColor,uFloor,uSun; uniform float uPower; varying vec3 vD;
      void main(){ vec3 d=normalize(vD); vec3 c=mix(uEdgeColor,uTopColor,pow(max(d.y,0.),.5));
        c+=uGlowColor*pow(max(dot(d,uSun),0.),14.)*1.6*uPower; c=mix(c,uFloor,1.-smoothstep(-.08,.02,d.y)); gl_FragColor=vec4(c,1.); }`,
  });
  const domeGeometry = new THREE.SphereGeometry(10, 32, 24);
  domeScene.add(new THREE.Mesh(domeGeometry, dome));
  const pmrem = new THREE.PMREMGenerator(renderer);
  let environment: THREE.WebGLRenderTarget | null = null;
  let environmentHour = -99;
  disposables.push(dome, domeGeometry, pmrem);

  let light: Light = lightAt(10);
  let litHour = -99;
  let width = 1;
  let height = 1;
  let level = 0;
  let shadowKey = "";
  let laidKey = "";
  const takeoff: Takeoff = { ...counts, boards, string, tiles: 0, rafters: 0 };

  function setTime(hour: number) {
    if (Math.abs(hour - litHour) < 0.002) return;
    litHour = hour;
    light = lightAt(hour);
    sky.uTopColor.value.copy(light.top);
    sky.uEdgeColor.value.copy(light.edge);
    sky.uGlowColor.value.copy(light.glow);
    sky.uSun.value.set(...light.sun);
    glass.uniforms.uSunPower.value = Math.min(1, light.sunPower / 3) * (light.height > 0 ? 1 : 0);
    dome.uniforms.uPower.value = light.height > -6 ? Math.min(1, light.sunPower / 2 + 0.25) : 0.1;
    (dome.uniforms.uFloor.value as THREE.Color).setRGB(0.07, 0.1, 0.045).multiplyScalar(0.4 + light.sunPower * 0.5);
    sun.color.copy(light.sunColor);
    sun.intensity = light.sunPower;
    sun.position.set(...light.sun).multiplyScalar(42).add(sun.target.position);
    u.uLamps.value = light.lamps;
    u.uSkyIn.value.copy(light.edge).lerp(light.top, 0.3).lerp(WHITE, 0.35).multiplyScalar(1.35 * light.sky);
    setRoomGlow(u, lamps);
    haze.uHaze.value.copy(light.edge).multiplyScalar(0.35 + light.sky * 0.62);
    (treeline.uniforms.uTint.value as THREE.Color).copy(light.sunColor).multiplyScalar(0.16 + light.sunPower * 0.2).lerp(light.edge, 0.25);
    if (Math.abs(hour - environmentHour) > 0.12 || !environment) {
      environmentHour = hour;
      const next = pmrem.fromScene(domeScene, 0, 0.1, 50);
      environment?.dispose();
      environment = next;
      scene.environment = next.texture;
    }
    scene.environmentIntensity = 0.9 + light.sky * 0.62;
  }

  function applyRoof(f: Frame) {
    const { roof } = f.choice;
    setRoofUniforms(u, roof);
    roofing.lay(roof, f.choice.covering, f.choice.coveringBefore, f.motion);
    takeoff.tiles = roofing.counts.tiles;
    takeoff.rafters = roofing.counts.rafters;
    // The chimney always clears the roof around it.
    const highest = Math.max(COVERS[0].eave + roof.height * 0.62, under(roof, COVERS[0], -5.8, 0), under(roof, COVERS[0], -5.8, 0.5), under(roof, COVERS[0], -5.8, -0.5));
    u.uChimney.value = highest + 1.15;
    chimneyTop.position.y = u.uChimney.value;
    skylights.forEach((g, i) => {
      const { y, tilt } = Roofing.skylight(roof, SKYLIGHTS[i]);
      g.position.set(SKYLIGHTS[i], y + 0.02, 1.2);
      g.rotation.x = tilt;
      u.uSkylight.value = Math.cos(tilt);
    });
    gutters.forEach(({ c, g }, i) => {
      const front = i % 2 === 0;
      const high = roof.line[front ? 4 : 0] * roof.height * c.scale;
      g.visible = high < 0.35;
      g.position.set((c.x0 + c.x1) / 2, c.eave + 0.13 + high, c.z + (c.half + 0.066) * (front ? 1 : -1));
      g.scale.set(c.x1 - c.x0 - 0.02, 1, 1);
    });
    frontPipes.visible = roof.line[4] * roof.height < 0.35;
    backPipes.visible = roof.line[0] * roof.height < 0.35;
  }

  const project = new THREE.Vector3();
  const api = {
    takeoff,
    /** A spare point for callers that ask where something is on the screen. */
    point: new THREE.Vector3(),
    get light() {
      return light;
    },
    get level() {
      return level;
    },
    resize(w: number, h: number) {
      width = w;
      height = h;
      const q = QUALITY[level];
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.ratio));
      renderer.setSize(w, h, false);
    },
    setLevel(n: number) {
      level = Math.min(Math.max(n, 0), QUALITY.length - 1);
      const q = QUALITY[level];
      const size = start.small ? Math.min(q.shadow, 2048) : q.shadow;
      if (sun.shadow.mapSize.x !== size) {
        sun.shadow.mapSize.set(size, size);
        sun.shadow.map?.dispose();
        sun.shadow.map = null;
        shadowKey = "";
      }
      tufts.count = Math.round(TUFTS * q.tufts);
      api.resize(width, height);
    },
    /** Pixels from the top left corner of a point in the world, and whether it lies in front of the camera. */
    toScreen(p: THREE.Vector3) {
      project.copy(p).project(camera);
      return { x: ((project.x + 1) / 2) * width, y: ((1 - project.y) / 2) * height, front: project.z < 1 };
    },
    /** Where the edge of the sky lies on the screen, in pixels from the top. */
    horizon() {
      camera.getWorldDirection(project);
      const flat = Math.hypot(project.x, project.z);
      if (flat < 0.05) return project.y < 0 ? -height : 2 * height;
      project.set(camera.position.x + (project.x / flat) * 1000, camera.position.y, camera.position.z + (project.z / flat) * 1000).project(camera);
      return ((1 - project.y) / 2) * height;
    },
    turn() {
      camera.getWorldDirection(project);
      return Math.atan2(project.x, -project.z);
    },
    render(f: Frame) {
      const { choice, motion } = f;
      setTime(f.time);
      const r = choice.roof;
      const laid = [r.height, r.hip, r.knee, ...r.line, choice.covering, choice.coveringBefore, motion.swap, motion.stir > 0.001 ? motion.phase : 0, Math.min(Math.max(motion.clock, WHEN.rafters), WHEN.tiles + 1.7)].join();
      if (laid !== laidKey) {
        laidKey = laid;
        applyRoof(f);
      }
      u.uClock.value = motion.clock;
      u.uCut.value = f.cut;
      u.uOpen.value = f.cut < 20 ? Math.min(1, (10.6 - f.cut) / 3) : motion.clock < WHEN.plaster ? 1 : 0;
      u.uSway.value.set(performance.now() / 1000, f.wind);
      u.uFlicker.value = 0.85 + Math.sin(performance.now() / 90) * 0.06 + Math.sin(performance.now() / 37) * 0.05;
      u.uBuilt.value = Math.min(1, Math.max(0, (motion.clock - WHEN.boards) / 1));
      tiled.value = Math.min(1, Math.max(0, (motion.clock - WHEN.tiles) / 0.6));
      const cutting = f.cut < 20;
      const building = motion.clock < WHEN.cladding + 1;
      for (const style of CLADDING_STYLES) {
        const now = style === choice.cladding;
        const was = style === choice.claddingBefore && choice.claddingSwap < 1;
        show[style].uShow.value = now ? (was ? 1 : choice.claddingBefore === choice.cladding || choice.claddingSwap >= 1 ? 1 : choice.claddingSwap) : 1;
        show[style].uHide.value = !now && was ? choice.claddingSwap : 0;
        if (motion.clock < WHEN.cladding + 1) show[style].uShow.value = now ? Math.max(0, motion.clock - WHEN.cladding) : 1;
        parts.get(`clad-${style}`)!.visible = (now || was) && motion.clock > WHEN.cladding;
      }
      parts.get("frame")!.visible = building || cutting;
      parts.get("osb")!.visible = building || cutting || choice.claddingSwap < 1;
      rafterMesh.visible = motion.clock > WHEN.rafters;
      deck.visible = motion.clock > WHEN.deck;
      ridgeMesh.visible = motion.clock > WHEN.tiles + 0.8;
      slice.visible = cutting;
      inkMesh.position.set(2.2, Math.min(f.cut, 19), -0.4);
      strings.visible = f.strings > 0.5;
      tufts.visible = tufts.count > 0;
      door.rotation.y = f.door * 1.75;
      for (const { side, g } of leaves) g.rotation.y = side * f.balcony * 1.65;
      glass.uniforms.uInside.value = f.inside;

      camera.position.copy(f.eye);
      camera.fov = f.fov;
      camera.aspect = width / height;
      camera.near = f.inside > 0.01 ? 0.06 : 0.3;
      if (f.shift[0] || f.shift[1]) camera.setViewOffset(width, height, f.shift[0] * width, f.shift[1] * height, width, height);
      else camera.clearViewOffset();
      camera.up.set(0, 1, 0);
      camera.lookAt(f.look);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      renderer.toneMappingExposure = (0.86 + (1 - light.sky) * 0.32) * (1 + f.inside * (0.75 - light.lamps * 0.32));

      const key = `${laid}|${f.time.toFixed(3)}|${motion.clock.toFixed(3)}|${f.cut.toFixed(3)}|${f.door.toFixed(3)}|${f.balcony.toFixed(3)}|${choice.cladding}|${choice.claddingSwap.toFixed(2)}|${level}`;
      renderer.shadowMap.needsUpdate = key !== shadowKey;
      shadowKey = key;
      renderer.render(scene, camera);
    },
    /** Milliseconds for one full frame, measured to the end. */
    time(f: Frame) {
      const gl = renderer.getContext();
      const pixel = new Uint8Array(4);
      shadowKey = "";
      const began = performance.now();
      api.render(f);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      return performance.now() - began;
    },
    compile: () => renderer.compileAsync(scene, camera),
    dispose() {
      environment?.dispose();
      sun.shadow.map?.dispose();
      for (const d of disposables) d.dispose();
    },
  };
  // Every covering is laid once, so that a first change doesn't have to build its shaders.
  for (const style of COVERING_STYLES) roofing.tiles[style].mesh.visible = true;
  setRoofUniforms(u, roofState("gable"));
  setTime(10);
  api.setLevel(start.small ? 1 : 0);
  return api;
}
