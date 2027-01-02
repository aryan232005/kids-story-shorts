// The Hoppleberry Hill cast in 3D: same characters, colours and outfits as src/cast.json, sculpted as soft rounded toys on one shared rig.
//   const deer = toon("deer"); scene.add(deer.root); deer.pose(t, { x, z, yaw, face: FACES.happy, body: POSES.wave })
// Units: 1 = about half a character. Standard character = 2.1 tall, feet at y 0, facing +z.
import * as THREE from "three";
import castJson from "../cast.json";
import { shade } from "../kit/theme";
import { FACES, POSES, clamp, lerp, type Face, type Pose } from "./anim";
import { plush, eyeMaterial, mouthMaterial, gloss } from "./materials";
import { ell, cap, box, cut, mirror, field, frontZ, normalAt, paint, sculpt as sculptFull, type Paint, type Patch, type Prim, type V3 } from "./sdf";

/** Mesh detail of the characters (1 = finest). 0.74 looks the same on screen and draws almost twice as fast. */
const DETAIL = 0.74;
const sculpt: typeof sculptFull = (p, c, res = 48, ao) => sculptFull(p, c, Math.max(14, Math.round(res * DETAIL)), ao);

export type ToonState = {
  x?: number; y?: number; z?: number; yaw?: number; pitch?: number; roll?: number; scale?: number;
  face?: Face; body?: Pose; look?: [number, number]; head?: V3;
  phase?: number; stepAmt?: number; stride?: number;       // from walk()
  talk?: { open: number; wide: number; amt: number }; flap?: number; squash?: number; kick?: number; blink?: boolean; spin?: number; sit?: number;
  /** ears: 0 = up, 1 = hanging down sad. gust: 0..1 = ears streaming in the wind (towards +x, or -x when negative). */
  ears?: number; gust?: number;
  /** jam 1 = sticky red jam on nose, cheeks, paws and tummy. bare = the scarf is off. */ jam?: number; bare?: boolean;
};
type Member = { species?: string; color: string; accent?: string; stripes?: string; shell?: string; outfit?: string; accessory?: string };
const CAST = castJson as unknown as Record<string, Member>;
/** Heights of the cast next to each other (1 = Bobo). */
export const SIZE: Record<string, number> = { chutki: 0.5, tinku: 0.5, kaalu: 0.72, tula: 0.86, kachu: 0.7, mimi: 0.88, billu: 0.9, squirrel: 0.75, granny: 1.18, hansa: 0.95, neela: 0.95, garju: 1.35, gajra: 1.7, auntie: 1.6, gullu: 1.15, magru: 1.2, dholu: 1.15, thoku: 1.05, pip: 0.88, rocky: 0.86, munnu: 0.82, gosling: 0.4 };

const HIP = 0.5, NECK = 1.12, HR = 0.56, ARM = 0.56, SH: V3 = [0.33, 0.97, 0.03];
const v = (a: V3) => new THREE.Vector3(...a);

/** Bendy limb: a tube that is re-shaped every frame. */
class Limb {
  mesh: THREE.Mesh; private pos: THREE.BufferAttribute; private nor: THREE.BufferAttribute; private n: number; private S = 14; private rows: [number, number, number][] = [];
  constructor(mat: THREE.Material, private rad: (t: number) => number, col: (t: number) => THREE.Color, R = 12) {
    for (let i = 4; i >= 1; i--) this.rows.push([0, -Math.sin((i / 4) * 1.5), Math.cos((i / 4) * 1.5)]);
    for (let i = 0; i <= R; i++) this.rows.push([i / R, 0, 1]);
    for (let i = 1; i <= 4; i++) this.rows.push([1, Math.sin((i / 4) * 1.5), Math.cos((i / 4) * 1.5)]);
    this.n = this.rows.length; const N = this.n * this.S; const g = new THREE.BufferGeometry(); const c = new Float32Array(N * 3), idx: number[] = [];
    this.rows.forEach(([t], i) => { const q = col(t); for (let j = 0; j < this.S; j++) c.set([q.r, q.g, q.b], (i * this.S + j) * 3); });
    for (let i = 0; i < this.n - 1; i++) for (let j = 0; j < this.S; j++) { const a = i * this.S + j, b = i * this.S + ((j + 1) % this.S); idx.push(a, b, a + this.S, b, b + this.S, a + this.S); }
    this.pos = new THREE.BufferAttribute(new Float32Array(N * 3), 3); this.nor = new THREE.BufferAttribute(new Float32Array(N * 3), 3);
    g.setAttribute("position", this.pos); g.setAttribute("normal", this.nor); g.setAttribute("color", new THREE.BufferAttribute(c, 3)); g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
  }
  update(a: THREE.Vector3, c: THREE.Vector3, b: THREE.Vector3) {
    const p = new THREE.Vector3(), T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(), q = new THREE.Vector3(); let first = true;
    this.rows.forEach(([t, ax, rr], i) => {
      const u = 1 - t; p.set(0, 0, 0).addScaledVector(a, u * u).addScaledVector(c, 2 * u * t).addScaledVector(b, t * t);
      T.set(0, 0, 0).addScaledVector(a, -2 * u).addScaledVector(c, 2 * u - 2 * t).addScaledVector(b, 2 * t).normalize();
      if (first) { N.set(Math.abs(T.x) < 0.8 ? 1 : 0, 0, Math.abs(T.x) < 0.8 ? 0 : 1); first = false; }
      N.addScaledVector(T, -N.dot(T)).normalize(); B.crossVectors(T, N); const r = this.rad(t); p.addScaledVector(T, ax * r);
      for (let j = 0; j < this.S; j++) { const w = (j / this.S) * Math.PI * 2, k = i * this.S + j; q.copy(N).multiplyScalar(Math.cos(w)).addScaledVector(B, Math.sin(w));
        this.pos.setXYZ(k, p.x + q.x * r * rr, p.y + q.y * r * rr, p.z + q.z * r * rr); q.multiplyScalar(rr).addScaledVector(T, ax); this.nor.setXYZ(k, q.x, q.y, q.z); }
    });
    this.pos.needsUpdate = this.nor.needsUpdate = true;
  }
}
/** 2-bone reach: control point of a soft bend from a to b with total length L. */
function bend(a: THREE.Vector3, b: THREE.Vector3, L: number, pole: THREE.Vector3) {
  const d = b.clone().sub(a); let l = d.length(); if (l > L * 0.985) { b.copy(a).addScaledVector(d, (L * 0.985) / l); d.copy(b).sub(a); l = d.length(); }
  const h = Math.sqrt(Math.max(0, L * L - l * l)) / 2; const n = d.normalize(); const p = pole.clone().addScaledVector(n, -pole.dot(n)).normalize();
  return a.clone().add(b).multiplyScalar(0.5).addScaledVector(p, h * 1.7);
}

type Part = { geo?: THREE.BufferGeometry; mat?: THREE.Material; at: V3; rot?: V3; child?: THREE.Object3D };
type Ear = Part & { sway: V3; side: number };
type Recipe = {
  head: Prim[]; headPaint: Paint; headRes?: number; eye: { x: number; y: number; r: V3; iris?: string }; mouth?: { y: number; w: number; h?: number }; brow?: string; browY?: number;
  parts?: Part[]; ears?: Ear[]; torso: Prim[]; torsoPaint: Paint; torsoParts?: Part[];
  arm: { r: number; r2: number; col: (t: number) => string; hand: string }; leg: { r: number; col: string; foot: string }; bird?: boolean; tail?: Part & { sway: number }; tube?: { pts: V3[]; r: number; color: string; tuft?: string };
  /** Only a face, no body: sun, cloud, wind, mountain. still = hardly sways. */ only?: boolean; still?: boolean; headMat?: THREE.Material; browK?: number; spin?: Part[];
  beak?: { up: THREE.BufferGeometry; low: THREE.BufferGeometry; at: V3; mat: THREE.Material };
};
const HEAD_BASE = (r = HR): Prim[] => [ell([0, 0.02, 0], [r * 1.03, r * 0.95, r * 0.93], 0.1), ...mirror((s) => ell([s * 0.25, -0.17, 0.2], [0.26, 0.23, 0.24], 0.16))];
const BLUSH = (y = -0.13, x = 0.36, c = "#fb7185"): Patch[] => [-1, 1].map((s) => ({ c: [s * x, y, 0.4], r: [0.115, 0.08, 0.2], color: c, soft: 0.85, a: 0.3 }));
const TORSO = (w = 0.39, h = 0.43, d = 0.34): Prim[] => [ell([0, 0.76, 0], [w, h, d], 0.12), ell([0, 0.62, 0.03], [w * 1.03, h * 0.72, d * 1.05], 0.16), cap([0, 1.0, 0], [0, 1.18, 0], 0.2, 0.18, 0.12)];
const BELLY = (c: string, y = 0.68): Patch => ({ c: [0, y, 0.34], r: [0.25, 0.32, 0.26], color: c, soft: 0.16 });
const stick = (a: V3, b: V3, r: number, color: string, rough = 0.6) => { const A = v(a), B = v(b), m = new THREE.Mesh(new THREE.CapsuleGeometry(r, A.distanceTo(B), 4, 8), gloss(color, rough)); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); m.castShadow = true; return m; };
const ballMesh = (r: V3 | number, color: string, rough = 0.25) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), gloss(color, rough)); typeof r === "number" ? m.scale.setScalar(r) : m.scale.set(...r); m.castShadow = true; return m; };
const curveTube = (pts: V3[], r: number, r2: number, color: string) => { const C = new THREE.CatmullRomCurve3(pts.map(v)); const g = new THREE.TubeGeometry(C, 40, 1, 12); const P = g.attributes.position as THREE.BufferAttribute; const q = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i <= 40; i++) { C.getPointAt(i / 40, c); const rr = lerp(r, r2, i / 40) * (i === 40 ? 0.02 : 1); for (let j = 0; j <= 12; j++) { const k = i * 13 + j; q.fromBufferAttribute(P, k).sub(c).multiplyScalar(rr).add(c); P.setXYZ(k, q.x, q.y, q.z); } }
  const m = new THREE.Mesh(g, plush({ vertex: false, color, fuzz: 0.3 })); m.castShadow = true; return m; };

/** Hexagon plates with dark grooves between them. */
const shellPaint = (base: string, plate: string): Paint => { const a = new THREE.Color(shade(base, -0.42)), b = new THREE.Color(plate), d = new THREE.Color(shade(base, 0.05)), o = new THREE.Color(); const S = 0.21;
  return ([x, y]) => { let best = 9, second = 9; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const cx = (i + (j & 1) / 2) * S * 1.732 * 0.75, cy = 0.8 + j * S * 1.125; const l = Math.hypot(x - cx, y - cy); if (l < best) { second = best; best = l; } else if (l < second) second = l; }
    const e = second - best; const g = clamp((e - 0.014) / 0.02), r = clamp((e - 0.045) / 0.05); return o.copy(a).lerp(d, g * g * (3 - 2 * g)).lerp(b, r * r * (3 - 2 * r) * 0.85); }; };

/** Lit from inside a little, so the sky friends stay bright and soft. */
const glowy = (e: string, k: number, fuzz = 0.25, rough = 0.85) => { const m = plush({ fuzz, rough }); m.emissive.set(e); m.emissiveIntensity = k; return m; };
const halo = (color: string, size: number, k: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(color) }, k: { value: k } }, vertexShader: "varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 u; uniform vec3 c; uniform float k; void main(){ float d=max(0.,1.-length(u)); gl_FragColor=vec4(c*d*d*k,1.); }" })); m.userData.noShadow = true; return m; };
/** Mister Sun, Miss Cloud, Mister Wind and Old Mountain: a face without a body. Their y is the middle of the face (Old Mountain: 0.95 x scale above the ground). */
function skyRecipe(id: string): Recipe | null {
  const none = { torso: [] as Prim[], torsoPaint: paint("#fff"), arm: { r: 0.1, r2: 0.1, col: () => "#fff", hand: "#fff" }, leg: { r: 0.1, col: "#fff", foot: "#fff" }, only: true }; const eye = { x: 0.2, y: 0.05, r: [0.125, 0.155, 0.1] as V3 };
  if (id === "sun") { const ray = sculpt([cap([0, 0, 0], [0, 0.26, 0], 0.115, 0.02, 0.02)], paint("#ff9d1c", [{ c: [0, 0.3, 0], r: [0.2, 0.2, 0.2], color: "#ffc53a", soft: 0.9 }]), 26, 0), rm = glowy("#ff8a00", 0.35, 0.1); const ring = new THREE.Group(); for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.2832, m = new THREE.Mesh(ray, rm); m.position.set(Math.sin(a) * 0.69, Math.cos(a) * 0.69, 0); m.rotation.z = -a; m.scale.setScalar(i % 2 ? 0.8 : 1.05); ring.add(m); }
    return { ...none, head: [ell([0, 0, 0], [0.57, 0.56, 0.46], 0.1), ...mirror((s) => ell([s * 0.28, -0.14, 0.2], [0.2, 0.17, 0.2], 0.16))], headPaint: paint("#ffd027", [{ c: [-0.15, 0.3, 0.3], r: [0.3, 0.2, 0.3], color: "#ffe873", soft: 0.9 }, ...BLUSH(-0.13, 0.35, "#ff6a3d")]), headMat: glowy("#ffb400", 0.38, 0.12), eye: { ...eye, iris: "#6b3410" }, mouth: { y: -0.17, w: 0.19 }, brow: "#d97706", parts: [{ child: halo("#ffc94d", 3.4, 0.75), at: [0, 0, -0.5] }], spin: [{ child: ring, at: [0, 0, -0.08] }] }; }
  if (id === "cloud") return { ...none, head: [ell([0, -0.02, 0], [0.55, 0.47, 0.42], 0.1), ell([-0.56, -0.06, -0.04], [0.4, 0.37, 0.34], 0.09), ell([0.58, -0.04, -0.04], [0.42, 0.39, 0.34], 0.09), ell([-0.3, 0.33, -0.1], [0.34, 0.31, 0.28], 0.08), ell([0.24, 0.42, -0.1], [0.38, 0.34, 0.3], 0.08), ell([-0.96, -0.16, -0.06], [0.29, 0.27, 0.25], 0.08), ell([1.0, -0.15, -0.06], [0.3, 0.28, 0.25], 0.08), ell([0, -0.3, 0], [0.9, 0.17, 0.32], 0.14)], headPaint: paint("#f7fbff", [{ c: [0, -0.5, 0], r: [1.6, 0.17, 1], color: "#c9dcf2", soft: 0.9 }, ...BLUSH(-0.12, 0.35, "#ff7fa6")]), headMat: glowy("#a9c6e6", 0.3, 0.35), headRes: 84, eye, mouth: { y: -0.17, w: 0.17 }, brow: "#8fa6c4" };
  if (id === "wind") { const swirl = (pts: V3[], r: number) => curveTube(pts, r, 0.012, "#b4e4ff"); const streams = new THREE.Group(); streams.add(swirl([[-0.3, 0.2, -0.12], [-0.8, 0.34, -0.2], [-1.25, 0.2, -0.16], [-1.6, 0.34, -0.1], [-1.75, 0.55, -0.1], [-1.55, 0.66, -0.1], [-1.45, 0.52, -0.1]], 0.13), swirl([[-0.35, -0.05, -0.1], [-0.9, -0.02, -0.14], [-1.5, -0.14, -0.1], [-2.05, 0.02, -0.06], [-2.2, 0.22, -0.06], [-2.02, 0.3, -0.06]], 0.15), swirl([[-0.25, -0.3, -0.1], [-0.75, -0.36, -0.14], [-1.2, -0.46, -0.1], [-1.55, -0.4, -0.08], [-1.68, -0.24, -0.08], [-1.5, -0.2, -0.08]], 0.11)); streams.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined; if (m) { m.emissive.set("#7cc8f0"); m.emissiveIntensity = 0.35; } });
    return { ...none, head: [ell([0, 0, 0], [0.5, 0.5, 0.44], 0.1), ...mirror((s) => ell([s * 0.3, -0.17, 0.2], [0.25, 0.22, 0.24], 0.1)), cap([0.0, 0.42, 0], [-0.16, 0.62, 0], 0.16, 0.12, 0.1), cap([-0.16, 0.62, 0], [-0.4, 0.66, 0], 0.12, 0.08, 0.08), cap([-0.4, 0.66, 0], [-0.5, 0.52, 0], 0.08, 0.04, 0.05), cap([0.12, 0.42, 0], [0.16, 0.6, 0], 0.11, 0.04, 0.08)], headPaint: paint("#9ed8fb", [{ c: [0, 0.62, 0], r: [0.8, 0.22, 0.6], color: "#eefaff", soft: 0.8 }, ...BLUSH(-0.15, 0.36, "#6fb7f5")]), headMat: glowy("#5db4ea", 0.16, 0.2), headRes: 64, eye: { ...eye, iris: "#1d4a7a" }, mouth: { y: -0.2, w: 0.17 }, brow: "#5aa9dc", torsoParts: [], tail: { geo: new THREE.BufferGeometry(), at: [0, 0, 0], sway: 0 }, parts: [{ child: streams, at: [0, 0, 0] }] }; }
  if (id === "mountain") {
    const head: Prim[] = [cap([0, -0.95, 0], [0, 0.98, 0], 1.16, 0.1, 0.1), cap([0.62, -0.95, 0.35], [0.1, 0.72, 0.06], 0.5, 0.08, 0.2), cap([-0.66, -0.95, 0.3], [-0.12, 0.66, 0.06], 0.5, 0.08, 0.2), cap([1.05, -0.95, -0.25], [0.86, 0.12, -0.2], 0.52, 0.09, 0.14), cap([-1.1, -0.95, -0.2], [-0.92, -0.06, -0.2], 0.5, 0.09, 0.14), ell([0, -0.16, 0.5], [0.58, 0.48, 0.36], 0.34), ...mirror((s) => ell([s * 0.3, -0.32, 0.66], [0.2, 0.16, 0.18], 0.2)), cut(box([0, -1.97, 0], [4, 1, 4], 0.01, 0.03))];
    const stone = new THREE.Color("#6d8fc7"), deep = new THREE.Color("#4c6ba6"), snow = new THREE.Color("#ffffff"), moss = new THREE.Color("#68a552"), out = new THREE.Color(); const sm = THREE.MathUtils.smoothstep;
    const headPaint: Paint = ([x, y, z]) => { const a = Math.atan2(x, z), w = Math.sin(a * 5 + 1) * 0.07 + Math.sin(a * 11) * 0.045; const face = Math.hypot(x / 0.62, (y + 0.15) / 0.5) < 1 && z > 0; out.copy(stone).lerp(deep, face ? 0 : 0.55 * (0.5 + 0.5 * Math.sin(a * 9 + y * 5 + Math.sin(y * 9)))); out.lerp(snow, sm(y, 0.44 + w, 0.5 + w)); if (!face) out.lerp(moss, 1 - sm(y + Math.sin(a * 7) * 0.06, -0.86, -0.68)); const q = Math.min(Math.hypot((x - 0.37) / 0.13, (y + 0.24) / 0.085), Math.hypot((x + 0.37) / 0.13, (y + 0.24) / 0.085)); if (z > 0) out.lerp(new THREE.Color("#ff8fb0"), 0.42 * (1 - sm(q, 0.3, 1.2))); return out; };
    const hf = field(head); const doors: Part[] = DOORS.map(([x, r]) => { const y = -0.95 + r * 0.86, z = frontZ(hf, x, y, 2.4)!; const n = normalAt(hf, x, y, z); const g = new THREE.Group(); const hole = new THREE.Mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshBasicMaterial({ color: "#1d120c" })); hole.position.z = 0.012; const rim = new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.17, 12, 44), plush({ vertex: false, color: "#a8713f", fuzz: 0.8, scale: 1.4 })); rim.position.z = 0.0; g.add(hole, rim); return { child: g, at: [x + n[0] * 0.02, y, z + 0.035], rot: [0, Math.atan2(n[0], n[2]) * 0.9, 0] as V3 }; });
    return { ...none, head, headPaint, headMat: plush({ fuzz: 0.55, scale: 0.32, rough: 0.95 }), headRes: 150, still: true, eye: { x: 0.2, y: -0.06, r: [0.115, 0.14, 0.1], iris: "#22406e" }, mouth: { y: -0.31, w: 0.18 }, brow: "#4f9a45", browK: 1.7, browY: 0.215, parts: doors };
  }
  return null;
}
/** Old Mountain's burrows: [x, radius] in face units (times his scale = world units). */
export const DOORS: [number, number][] = [[-0.98, 0.13], [-0.56, 0.16], [0.56, 0.16], [0.98, 0.13]];

function recipe(id: string): Recipe {
  const sky = skyRecipe(id); if (sky) return sky;
  const c = CAST[id], sp = c.species ?? "bunny", col = id === "rocky" ? "#a3a8b8" : c.color, /* Rocky: his pale grey washes out to white in warm light */ dark = shade(col, -0.35), light = shade(col, 0.62), pink = "#f9a8b8";
  const eye = { x: 0.205, y: 0.03, r: [0.152, 0.182, 0.1] as V3 };
  const limb = { arm: { r: 0.115, r2: 0.095, col: () => col, hand: col }, leg: { r: 0.135, col, foot: dark } };
  const nose = (y: number, z: number, r: V3, color: string): Part => ({ child: ballMesh(r, color, 0.22), at: [0, y, z] });
  const base: Recipe = { head: HEAD_BASE(), headPaint: paint(col, BLUSH()), eye, mouth: { y: -0.2, w: 0.2 }, torso: TORSO(), torsoPaint: paint(col, [BELLY(light)]), brow: shade(col, -0.62), ...limb };
  const ear = (g: THREE.BufferGeometry, at: V3, rot: V3, s: number, sway: V3 = [0.12, 0, 0.1]): Ear => ({ geo: g, at, rot, side: s, sway });

  switch (sp) {
    case "bear": {
      const ex = c.outfit === "explorer", snout = ex ? "#f3dcc0" : light;
      const eg = sculpt([ell([0, 0.05, 0], [0.18, 0.18, 0.085])], paint(col, [{ c: [0, 0.05, 0.09], r: [0.115, 0.115, 0.07], color: ex ? "#f6c1b0" : light, soft: 0.12 }]), 26);
      const r: Recipe = { ...base, head: [...HEAD_BASE(ex ? 0.585 : HR), ell([0, -0.17, 0.44], [0.2, 0.145, 0.17], 0.08)], headPaint: paint(col, [{ c: [0, -0.17, 0.56], r: [0.225, 0.16, 0.2], color: snout, soft: 0.07 }, ...BLUSH(-0.12, 0.39)]),
        eye: ex ? { x: 0.215, y: 0.055, r: [0.166, 0.198, 0.1], iris: "#7c3f12" } : eye, mouth: { y: -0.235, w: 0.17, h: 0.13 },
        parts: [nose(-0.085, 0.6, [0.07, 0.05, 0.045], "#3b2314")], ears: [-1, 1].map((s) => ear(eg, [s * 0.4, 0.4, -0.02], [0, s * 0.25, -s * 0.5], s, [0.04, 0, 0.04])),
        tail: { geo: sculpt([ell([0, 0, 0], 0.1)], col, 16), at: [0, 0.55, -0.36], sway: 0.1 } };
      if (ex) {
        const H = "#2563eb", HD = "#1e3a8a", PK = "#facc15", PD = "#a16207";
        r.parts!.push({ geo: sculpt([cap([0, 0.5, 0.1], [-0.05, 0.64, 0.16], 0.055, 0.012, 0.05), cap([0, 0.5, 0.1], [0.02, 0.68, 0.14], 0.06, 0.012, 0.05), cap([0.02, 0.5, 0.1], [0.1, 0.62, 0.15], 0.05, 0.012, 0.05)], col, 26), at: [0, 0.04, 0] });
        r.torso = [...TORSO(0.4, 0.42, 0.35), cap([-0.2, 1.08, -0.02], [0.2, 1.08, -0.02], 0.15, 0.15, 0.1), ell([0, 1.05, -0.24], [0.33, 0.2, 0.16], 0.1), ell([0, 0.42, 0.0], [0.37, 0.07, 0.32], 0.05)];
        r.torsoPaint = paint(H, [{ c: [0, 0.4, 0], r: [0.5, 0.07, 0.5], color: HD, soft: 0.1 }, { c: [0, 0.62, 0.4], r: [0.25, 0.13, 0.2], color: "#1d4ed8", soft: 0.06 }]);
        r.arm = { r: 0.13, r2: 0.12, col: (t) => (t > 0.86 ? HD : H), hand: col }; r.leg = { r: 0.14, col, foot: dark };
        const strap = (s: number) => curveTube([[s * 0.2, 1.13, -0.2], [s * 0.235, 1.16, 0.02], [s * 0.25, 1.0, 0.255], [s * 0.3, 0.8, 0.27], [s * 0.36, 0.64, 0.1], [s * 0.3, 0.6, -0.2]], 0.045, 0.045, PK);
        const f = field(r.torso), bz = frontZ(f, 0.13, 0.86)!; const badge = new THREE.Group(); badge.add(Object.assign(ballMesh([0.085, 0.085, 0.022], PK, 0.5)));
        const pad = (x: number, y: number, w: number, h: number) => { const m = ballMesh([w, h, 0.012], PD, 0.5); m.position.set(x, y, 0.018); badge.add(m); }; pad(0, -0.02, 0.034, 0.028); [-0.045, -0.016, 0.016, 0.045].forEach((x, i) => pad(x, i % 3 ? 0.04 : 0.022, 0.013, 0.015));
        const str = (s: number) => { const g = new THREE.Group(); g.add(stick([s * 0.07, 1.06, 0.33], [s * 0.085, 0.93, 0.355], 0.012, "#ffffff")); const b = ballMesh(0.022, "#ffffff"); b.position.set(s * 0.086, 0.915, 0.36); g.add(b); return g; };
        r.torsoParts = [{ child: strap(-1), at: [0, 0, 0] }, { child: strap(1), at: [0, 0, 0] }, { child: badge, at: [0.13, 0.86, bz + 0.005], rot: [-0.1, 0.35, 0] }, { child: str(-1), at: [0, 0, 0] }, { child: str(1), at: [0, 0, 0] },
          { geo: sculpt([box([0, 0.02, 0], [0.31, 0.33, 0.15], 0.11), box([0, -0.12, -0.14], [0.2, 0.14, 0.08], 0.06, 0.03), cap([-0.06, 0.34, 0], [0.06, 0.34, 0], 0.035, 0.035, 0.03)], paint(PK, [{ c: [0, -0.12, -0.2], r: [0.21, 0.15, 0.1], color: "#fde047", soft: 0.05 }, { c: [0, 0.03, -0.2], r: [0.2, 0.012, 0.1], color: PD, soft: 0.4 }]), 36), mat: plush({ fuzz: 0.25 }), at: [0, 0.8, -0.44] }];
        r.tail = undefined;
      }
      if (c.outfit === "shawl") {
        const ring = (s: number) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.016, 10, 40), gloss("#dc2626", 0.3)); m.position.set(s * 0.21, 0.02, 0.56); m.rotation.y = s * 0.25; return m; };
        const g = new THREE.Group(); g.add(ring(-1), ring(1), stick([-0.04, 0.03, 0.6], [0.04, 0.03, 0.6], 0.014, "#dc2626", 0.3)); r.parts!.push({ child: g, at: [0, 0, 0.02] });
        r.torso = [...TORSO(0.43, 0.44, 0.37), ell([0, 1.0, 0], [0.45, 0.17, 0.4], 0.04), cap([0.12, 0.96, 0.33], [0.2, 0.68, 0.38], 0.075, 0.06, 0.03)];
        r.torsoPaint = paint(col, [BELLY(light), { c: [0, 1.02, 0], r: [0.62, 0.17, 0.6], color: "#f9a8d4", soft: 0.05 }, { c: [0.17, 0.82, 0.4], r: [0.1, 0.24, 0.12], color: "#f9a8d4", soft: 0.05 }]);
        r.arm = { ...r.arm, col: (t) => (t < 0.3 ? "#f9a8d4" : col) };
      }
      return r;
    }
    case "mouse": {
      const eg = sculpt([ell([0, 0.26, 0], [0.31, 0.31, 0.06]), cap([0, 0, 0], [0, 0.1, 0], 0.07, 0.07, 0.08)], paint(col, [{ c: [0, 0.27, 0.07], r: [0.215, 0.215, 0.065], color: "#fbcfe8", soft: 0.12 }]), 36);
      const wh = new THREE.Group(); for (const s of [-1, 1]) for (const k of [0, 1, 2]) wh.add(stick([s * 0.17, -0.14 - k * 0.035, 0.53], [s * 0.46, -0.06 - k * 0.085, 0.5], 0.0045, "#8b7d76"));
      return { ...base, head: [...HEAD_BASE(), ell([0, -0.15, 0.44], [0.17, 0.12, 0.17], 0.12)], headPaint: paint(col, [{ c: [0, -0.18, 0.56], r: [0.2, 0.13, 0.2], color: light, soft: 0.12 }, ...BLUSH()]), mouth: { y: -0.215, w: 0.15, h: 0.12 },
        parts: [nose(-0.095, 0.605, [0.055, 0.043, 0.04], "#f472b6"), { child: wh, at: [0, 0, 0] }], ears: [-1, 1].map((s) => ear(eg, [s * 0.37, 0.33, -0.04], [-0.1, s * 0.15, -s * 0.62], s, [0.08, 0, 0.07])),
        tube: { pts: [[0, 0.5, -0.3], [0.1, 0.34, -0.6], [0.34, 0.42, -0.72], [0.42, 0.75, -0.62], [0.3, 0.92, -0.6]], r: 0.04, color: "#f9a8d4" }, leg: { r: 0.12, col, foot: "#f3b6c4" }, arm: { ...limb.arm, hand: "#f6c4cf" } };
    }
    case "deer": {
      const eg = sculpt([ell([0.27, 0, 0], [0.3, 0.13, 0.06]), cap([0, 0, 0], [0.12, 0, 0], 0.06, 0.09, 0.06)], paint(col, [{ c: [0.27, 0, 0.07], r: [0.21, 0.07, 0.07], color: pink, soft: 0.14 }]), 34); const eL = eg.clone().scale(-1, 1, 1); if (eL.index) { const ix = eL.index.array as Uint32Array; for (let i = 0; i < ix.length; i += 3) { const q = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = q; } }
      const spots: Patch[] = [[-0.33, 0.95, 0.16], [-0.37, 0.76, 0.1], [0.33, 0.95, 0.16], [0.37, 0.75, 0.1], [-0.36, 0.56, 0.12], [0.36, 0.55, 0.12], [-0.2, 0.92, -0.26], [0.2, 0.9, -0.26], [0, 0.78, -0.34], [-0.25, 0.68, -0.27], [0.25, 0.66, -0.27], [0, 1.0, -0.26], [-0.05, 0.56, -0.35]].map((p, i) => ({ c: p as V3, r: Array(3).fill(0.052 + (i % 3) * 0.008) as V3, color: "#fffaf0", soft: 0.2 }));
      return { ...base, head: [...HEAD_BASE(), ell([0, -0.17, 0.43], [0.2, 0.14, 0.18], 0.1), ...mirror((s) => cap([s * 0.17, 0.48, 0.02], [s * 0.2, 0.62, 0.0], 0.06, 0.055, 0.03))],
        headPaint: paint(col, [{ c: [0, -0.2, 0.54], r: [0.24, 0.15, 0.22], color: light, soft: 0.12 }, ...[-1, 1].map((s) => ({ c: [s * 0.2, 0.62, 0] as V3, r: [0.1, 0.09, 0.1] as V3, color: dark, soft: 0.12 })), { c: [0, 0.42, 0.33], r: [0.1, 0.2, 0.2], color: shade(col, -0.16), soft: 0.6 }, ...BLUSH()]), headRes: 58,
        mouth: { y: -0.235, w: 0.17, h: 0.13 }, parts: [nose(-0.09, 0.6, [0.065, 0.046, 0.045], "#5b3420")], ears: [-1, 1].map((s) => ({ ...ear(s > 0 ? eg : eL, [s * 0.47, 0.2, -0.03], [0, -s * 0.25, s * 0.3], s, [0, 0.12, 0.1]) })),
        torsoPaint: paint(col, [BELLY(light), ...spots]), tail: { geo: sculpt([ell([0, 0, 0], [0.09, 0.12, 0.09])], paint(col, [{ c: [0, -0.05, -0.04], r: [0.1, 0.11, 0.1], color: "#ffffff", soft: 0.2 }]), 20), at: [0, 0.66, -0.37], rot: [0.6, 0, 0], sway: 0.35 } };
    }
    case "turtle": {
      const sh = c.shell ?? "#a16207", shl = c.shell ? shade(c.shell, 0.3) : "#ca8a04";
      return { ...base, head: [ell([0, 0.02, 0], [0.55, 0.53, 0.51], 0.1), ...mirror((s) => ell([s * 0.23, -0.15, 0.2], [0.27, 0.22, 0.24], 0.16)), ell([0, -0.16, 0.38], [0.22, 0.14, 0.18], 0.14)], headPaint: paint(col, [...BLUSH(), ...[[-0.2, 0.46, 0.1], [0.05, 0.53, 0.0], [0.27, 0.42, 0.05], [0.12, 0.46, 0.22], [-0.05, 0.47, -0.2]].map((p) => ({ c: p as V3, r: [0.06, 0.05, 0.06] as V3, color: shade(col, -0.22), soft: 0.3 }))]),
        parts: [-1, 1].map((s) => ({ child: ballMesh([0.012, 0.009, 0.008], shade(col, -0.6), 0.6), at: [s * 0.035, -0.1, 0.57] as V3 })), mouth: { y: -0.215, w: 0.18, h: 0.13 },
        torso: TORSO(0.36, 0.42, 0.3), torsoPaint: paint(col, []), torsoParts: [
          { geo: sculpt([ell([0, 0.8, -0.1], [0.53, 0.52, 0.42], 0.05), cut(box([0, 0.8, 0.45], [0.8, 0.8, 0.42], 0.02, 0.06)), cap([-0.02, 0.8, 0], [0.02, 0.8, 0], 0.01, 0.01, 0.01)], shellPaint(sh, shl), 64), mat: plush({ fuzz: 0.35, rough: 0.5 }), at: [0, 0, -0.03] },
          { child: (() => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.055, 14, 56), plush({ vertex: false, color: shade(sh, 0.18), fuzz: 0.3, rough: 0.5 })); m.castShadow = true; return m; })(), at: [0, 0.8, -0.03] },
          { geo: sculpt([ell([0, 0.74, 0.17], [0.31, 0.38, 0.2])], paint("#e9b949", [{ c: [0, 0.78, 0.37], r: [0.14, 0.15, 0.1], color: "#ca8a04", soft: 0.07 }, { c: [0, 0.78, 0.37], r: [0.11, 0.12, 0.1], color: "#eec765", soft: 0.07 }]), 36), mat: plush({ fuzz: 0.25, rough: 0.6 }), at: [0, 0, 0] }],
        tail: { geo: sculpt([cap([0, 0, 0], [0, -0.05, -0.16], 0.07, 0.02)], col, 18), at: [0, 0.45, -0.3], sway: 0.2 }, leg: { r: 0.14, col, foot: shade(col, -0.18) } };
    }
    case "crow": case "goose": {
      const crow = sp === "crow", bk = crow ? c.accent ?? "#f59e0b" : "#f97316"; const mat = plush({ vertex: true, fuzz: 0.15, rough: 0.45 });
      const wing = (() => { const ps: Prim[] = [ell([0.24, 0, 0], [0.28, 0.13, 0.055], 0.05)]; for (let i = 0; i < 5; i++) ps.push(cap([0.2 + i * 0.035, -0.02 - i * 0.012, 0], [0.34 + i * 0.065, -0.3 + i * 0.062, 0], 0.06, 0.035, 0.022)); return sculpt(ps, paint(col, [{ c: [0.42, -0.2, 0], r: [0.3, 0.15, 0.2], color: shade(col, crow ? -0.25 : -0.12), soft: 0.5 }]), 46); })();
      return { ...base, bird: true, head: [ell([0, 0.02, 0], [0.55, 0.52, 0.51], 0.1), ...mirror((s) => ell([s * 0.22, -0.13, 0.2], [0.26, 0.22, 0.24], 0.16)), ...(crow ? [cap([-0.06, 0.48, 0.02], [-0.16, 0.68, -0.06], 0.06, 0.018, 0.05), cap([0, 0.5, 0.02], [0.0, 0.74, -0.08], 0.065, 0.018, 0.05), cap([0.06, 0.48, 0.02], [0.17, 0.66, -0.06], 0.06, 0.018, 0.05)] : [cap([0, 0.5, 0], [0.05, 0.66, -0.05], 0.06, 0.02, 0.05)])],
        headPaint: paint(col, [...(crow ? [{ c: [0, 0.05, 0.5] as V3, r: [0.4, 0.27, 0.3] as V3, color: shade(col, 0.14), soft: 0.5 }] : []), ...BLUSH(-0.15, 0.37)]), headRes: 56, mouth: undefined, brow: crow ? "#cbd5e1" : shade(col, -0.5),
        beak: { up: sculpt([cap([0, 0.01, 0], [0, -0.035, 0.27], 0.105, 0.022, 0.03), cut(box([0, -0.2, 0.15], [0.3, 0.19, 0.4], 0.01, 0.02))], bk, 30), low: sculpt([cap([0, -0.02, 0], [0, -0.03, 0.2], 0.085, 0.022, 0.03), cut(box([0, 0.19, 0.15], [0.3, 0.2, 0.4], 0.01, 0.02))], shade(bk, -0.12), 28), at: [0, -0.11, 0.47], mat },
        torso: TORSO(0.38, 0.42, 0.35), torsoPaint: paint(col, [BELLY(shade(col, crow ? 0.28 : 0.6))]), arm: { r: 0.05, r2: 0.05, col: () => col, hand: col }, leg: { r: 0.045, col: bk, foot: bk },
        torsoParts: [-1, 1].map((s) => ({ geo: s > 0 ? wing : flipX(wing), at: [s * 0.33, 0.99, 0] as V3 })), 
        tail: { geo: sculpt([-0.22, 0, 0.22].map((a) => cap([a * 0.3, 0, 0], [a, -0.06, -0.36], 0.07, 0.05, 0.03)), shade(col, -0.12), 34), at: [0, 0.6, -0.28], sway: 0.08 } };
    }
    case "bunny": {
      const eg = sculpt([ell([0, 0.36, 0], [0.135, 0.4, 0.065]), cap([0, 0, 0], [0, 0.1, 0], 0.08, 0.08, 0.06)], paint(col, [{ c: [0, 0.37, 0.075], r: [0.075, 0.3, 0.06], color: "#fecdd3", soft: 0.14 }]), 46);
      const fl = new THREE.Group(); if (c.accessory === "flower") { for (let i = 0; i < 5; i++) { const p = ballMesh([0.055, 0.055, 0.025], "#f472b6", 0.6); p.position.set(Math.cos(i * 1.257) * 0.065, Math.sin(i * 1.257) * 0.065, 0); fl.add(p); } const m = ballMesh(0.04, "#facc15", 0.5); m.position.z = 0.02; fl.add(m); }
      return { ...base, head: [...HEAD_BASE(), ell([0, -0.15, 0.42], [0.17, 0.115, 0.15], 0.12)], headPaint: paint(col, [{ c: [0, -0.2, 0.54], r: [0.2, 0.12, 0.2], color: light, soft: 0.18 }, ...BLUSH()]), mouth: { y: -0.215, w: 0.16, h: 0.12 },
        parts: [nose(-0.105, 0.575, [0.042, 0.032, 0.03], "#f43f5e"), { child: fl, at: [0.28, 0.46, 0.3], rot: [-0.6, 0.4, 0] }], ears: [-1, 1].map((s) => ear(eg, [s * 0.21, 0.44, -0.04], [-0.08, s * 0.12, -s * 0.16], s, [0.22, 0, 0.12])),
        tail: { geo: sculpt([ell([0, 0, 0], 0.13), ell([0.05, 0.06, -0.04], 0.08), ell([-0.06, 0.02, -0.05], 0.08)], "#ffffff", 22), at: [0, 0.6, -0.37], sway: 0.1 } };
    }
    case "cat": case "fox": case "jackal": case "squirrel": {
      const big = sp === "jackal" ? 1.5 : sp === "fox" ? 1.15 : sp === "squirrel" ? 0.8 : 1;
      const eg = sculpt([cap([0, 0, 0], [0, 0.27 * big, 0], 0.15, 0.03, 0.03), ell([0, 0.05, 0], [0.17, 0.14, 0.09], 0.06)].map((p) => p), paint(col, [{ c: [0, 0.1 * big, 0.12], r: [0.085, 0.17 * big, 0.09], color: pink, soft: 0.14 }, ...(sp === "fox" ? [{ c: [0, 0.3, 0] as V3, r: [0.1, 0.08, 0.1] as V3, color: "#7c2d12", soft: 0.2 }] : [])]), 36);
      const st = c.stripes; const stripes: Patch[] = st ? [[0, 0.5, 0.2, 0.03, 0.16], [-0.12, 0.48, 0.2, 0.026, 0.12], [0.12, 0.48, 0.2, 0.026, 0.12]].map(([x, y, z, w, h]) => ({ c: [x, y, z] as V3, r: [w, h, 0.25] as V3, color: st, soft: 0.2 })) : [];
      const wh = new THREE.Group(); if (sp === "cat") for (const s of [-1, 1]) for (const k of [0, 1]) wh.add(stick([s * 0.17, -0.15 - k * 0.04, 0.53], [s * 0.45, -0.11 - k * 0.09, 0.48], 0.005, "#6b5b4a"));
      const white = sp === "fox" ? "#ffffff" : light; const tailP: V3[] = sp === "cat" ? [[0, 0.5, -0.3], [0.08, 0.4, -0.58], [0.2, 0.62, -0.78], [0.2, 0.95, -0.74], [0.3, 1.12, -0.66]] : [];
      return { ...base, head: [...HEAD_BASE(), ell([0, -0.16, 0.42], [0.17, 0.115, sp === "fox" || sp === "jackal" ? 0.23 : 0.15], 0.12)], headPaint: paint(col, [...(sp === "cat" ? [{ c: [0, -0.2, 0.54] as V3, r: [0.2, 0.12, 0.2] as V3, color: light, soft: 0.18 }] : [{ c: [0, -0.24, 0.5] as V3, r: [0.42, 0.21, 0.34] as V3, color: white, soft: 0.12 }]), ...stripes, ...BLUSH()]),
        mouth: { y: -0.225, w: 0.16, h: 0.12 }, parts: [nose(-0.105, sp === "fox" || sp === "jackal" ? 0.645 : 0.575, [0.048, 0.036, 0.034], sp === "cat" ? "#f472b6" : "#2b1a14"), { child: wh, at: [0, 0, 0] }], ears: [-1, 1].map((s) => ear(eg, [s * 0.31, 0.37, -0.02], [-0.05, s * 0.2, -s * 0.36], s, [0.06, 0, 0.05])),
        torsoPaint: paint(col, [BELLY(white)]), ...(sp === "cat" ? { tube: { pts: tailP, r: 0.065, color: st ?? shade(col, -0.18) } } : { tail: { geo: sculpt(sp === "squirrel" ? [cap([0, 0, 0], [0, 0.35, -0.24], 0.1, 0.2, 0.1), ell([0, 0.66, -0.2], [0.2, 0.28, 0.2], 0.14), ell([0, 0.88, -0.02], 0.13, 0.12)] : [cap([0, 0, 0], [0, 0.05, -0.3], 0.07, 0.17, 0.08), cap([0, 0.05, -0.3], [0, 0.42, -0.52], 0.17, 0.04, 0.1)], paint(col, [{ c: [0, 0.42, -0.52], r: [0.2, 0.17, 0.2], color: sp === "fox" ? "#ffffff" : light, soft: 0.2 }]), 38), at: [0, 0.52, -0.3], sway: 0.25 } }) };
    }
    case "mongoose": {
      const tip = c.accent ?? dark, cream = "#fff1d8"; const eg = sculpt([ell([0, 0.05, 0], [0.175, 0.155, 0.075])], paint(col, [{ c: [0, 0.05, 0.085], r: [0.11, 0.095, 0.065], color: pink, soft: 0.12 }]), 28);
      return { ...base, head: [...HEAD_BASE(0.555), ell([0, -0.155, 0.43], [0.165, 0.118, 0.22], 0.12), cap([0, 0.48, 0.1], [-0.07, 0.62, 0.15], 0.055, 0.012, 0.05), cap([0, 0.48, 0.1], [0.05, 0.64, 0.12], 0.055, 0.012, 0.05)], headPaint: paint(col, [{ c: [0, -0.23, 0.5], r: [0.42, 0.21, 0.36], color: cream, soft: 0.13 }, { c: [0, 0.5, 0.1], r: [0.14, 0.42, 0.5], color: shade(col, -0.28), soft: 0.55 }, ...BLUSH()]),
        mouth: { y: -0.225, w: 0.16, h: 0.12 }, parts: [nose(-0.1, 0.645, [0.056, 0.042, 0.038], "#4a2618")], ears: [-1, 1].map((s) => ear(eg, [s * 0.42, 0.33, -0.03], [0, s * 0.3, -s * 0.72], s, [0.05, 0, 0.05])), torsoPaint: paint(col, [BELLY(cream)]), leg: { r: 0.13, col, foot: tip },
        tail: { geo: sculpt([cap([0, 0, 0], [0.24, -0.06, -0.3], 0.08, 0.13, 0.08), cap([0.24, -0.06, -0.3], [0.6, 0.1, -0.42], 0.13, 0.17, 0.1), cap([0.6, 0.1, -0.42], [0.82, 0.6, -0.34], 0.17, 0.05, 0.1)], paint(col, [{ c: [0.81, 0.6, -0.34], r: [0.3, 0.3, 0.3], color: tip, soft: 0.25 }]), 46), at: [0, 0.5, -0.26], sway: 0.25 } };
    }
    case "elephant": {
      const eg = sculpt([ell([0.27, 0, 0], [0.33, 0.37, 0.08], 0.05), cap([0, 0.05, 0], [0.1, 0.05, 0], 0.09, 0.09, 0.08)], paint(col, [{ c: [0.29, -0.01, 0.09], r: [0.23, 0.27, 0.07], color: pink, soft: 0.14 }]), 48);
      const rings: Patch[] = [[-0.2, 0.6], [-0.3, 0.64], [-0.4, 0.65], [-0.5, 0.67]].map(([y, z]) => ({ c: [0, y, z + 0.06] as V3, r: [0.16, 0.012, 0.2] as V3, color: shade(col, -0.2), soft: 0.6 }));
      const trunk = sculpt([cap([0, -0.05, 0.42], [0, -0.24, 0.58], 0.15, 0.115, 0.05), cap([0, -0.24, 0.58], [0, -0.45, 0.61], 0.115, 0.09, 0.05), cap([0, -0.45, 0.61], [0.03, -0.57, 0.72], 0.09, 0.075, 0.05), cap([0.03, -0.57, 0.72], [0.05, -0.52, 0.85], 0.075, 0.068, 0.04)], paint(col, [...rings, { c: [0.05, -0.5, 0.92], r: [0.06, 0.06, 0.04], color: "#fecdd3", soft: 0.2 }]), 46);
      const flowers = new THREE.Group(); if (c.accent) { for (let i = 0; i < 17; i++) { const a = (i / 16 - 0.5) * 3.5, x = Math.sin(a) * 0.42, z = Math.cos(a) * 0.4, y = 1.02 - 0.16 * Math.max(0, Math.cos(a)); const b = ballMesh([0.055, 0.05, 0.05], c.accent, 0.7); b.position.set(x, y, z); const d = ballMesh(0.02, "#facc15", 0.6); d.position.set(x * 1.1, y + 0.01, z * 1.11); flowers.add(b, d); } const q = ballMesh([0.06, 0.07, 0.045], "#f472b6", 0.6); q.position.set(0, 0.77, 0.43); flowers.add(q); }
      return { ...base, headPaint: paint(col, BLUSH(-0.12, 0.4)), eye: { x: 0.235, y: 0.06, r: [0.142, 0.17, 0.1] }, mouth: { y: -0.27, w: 0.27, h: 0.12 }, parts: [{ geo: trunk, at: [0, 0, 0] }], ears: [-1, 1].map((s) => ({ ...ear(s > 0 ? eg : flipX(eg), [s * 0.44, 0.07, -0.08], [0, -s * 0.3, 0], s, [0, 0.16, 0.07]) })),
        torso: TORSO(0.43, 0.45, 0.38), torsoPaint: paint(col, [BELLY(shade(col, 0.45))]), torsoParts: [{ child: flowers, at: [0, 0, 0] }], tube: { pts: [[0, 0.55, -0.34], [0.06, 0.48, -0.5], [0.12, 0.34, -0.58]], r: 0.032, color: col, tuft: dark }, leg: { r: 0.165, col, foot: shade(col, -0.1) }, arm: { r: 0.13, r2: 0.12, col: () => col, hand: col } };
    }
    case "monkey": {
      const face = "#f3d9b8", eg = sculpt([ell([0.06, 0, 0], [0.19, 0.19, 0.07])], paint(col, [{ c: [0.07, 0, 0.07], r: [0.115, 0.12, 0.06], color: face, soft: 0.12 }]), 28); const dot = (x: number): Part => ({ child: ballMesh([0.016, 0.012, 0.01], "#3b2314", 0.5), at: [x, -0.09, 0.585] });
      const gl = new THREE.Group(); if (id === "kapi") { for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.018, 10, 40), gloss("#111827", 0.25)); m.position.set(s * 0.21, 0.03, 0.55); m.rotation.y = s * 0.25; gl.add(m); } gl.add(stick([-0.035, 0.04, 0.6], [0.035, 0.04, 0.6], 0.016, "#111827", 0.25)); }
      return { ...base, head: [...HEAD_BASE(), ell([0, -0.17, 0.4], [0.24, 0.15, 0.18], 0.12), cap([0, 0.5, 0.06], [-0.07, 0.66, 0.1], 0.055, 0.014, 0.05), cap([0, 0.5, 0.06], [0.05, 0.69, 0.08], 0.055, 0.014, 0.05)], headPaint: paint(col, [...[-1, 1].map((s) => ({ c: [s * 0.18, 0.02, 0.45] as V3, r: [0.235, 0.25, 0.3] as V3, color: face, soft: 0.06 })), { c: [0, -0.19, 0.5], r: [0.32, 0.2, 0.3], color: face, soft: 0.06 }, ...BLUSH()]),
        mouth: { y: -0.215, w: 0.2, h: 0.13 }, parts: [dot(-0.035), dot(0.035), { child: gl, at: [0, 0, 0.02] }], ears: [-1, 1].map((s) => ear(s > 0 ? eg : flipX(eg), [s * 0.5, 0.0, -0.02], [0, -s * 0.2, 0], s, [0, 0.08, 0.05])),
        torsoPaint: paint(col, [BELLY(face)]), tube: { pts: [[0, 0.5, -0.32], [0.16, 0.36, -0.6], [0.42, 0.5, -0.66], [0.52, 0.86, -0.56], [0.42, 1.12, -0.5], [0.26, 1.08, -0.5], [0.27, 0.94, -0.52], [0.38, 0.96, -0.54]], r: 0.052, color: col }, arm: { r: 0.1, r2: 0.085, col: () => col, hand: face }, leg: { r: 0.12, col, foot: face } };
    }
    case "croc": {
      const lt = shade(col, 0.55), sp2 = shade(col, -0.18); const spike = (x: number, y: number, z: number, h: number, dz = 0): Prim => cap([x, y, z], [x, y + h, z + dz], 0.055, 0.012, 0.03);
      const tail = sculpt([cap([0, 0, 0], [0, -0.2, -0.45], 0.25, 0.17, 0.08), cap([0, -0.2, -0.45], [0.06, -0.33, -0.85], 0.17, 0.1, 0.08), cap([0.06, -0.33, -0.85], [0.2, -0.36, -1.15], 0.1, 0.03, 0.06), spike(0, 0.2, -0.12, 0.12, -0.05), spike(0, 0.06, -0.33, 0.12, -0.05), spike(0.01, -0.06, -0.55, 0.11, -0.05), spike(0.05, -0.18, -0.76, 0.09, -0.05)], paint(col, [{ c: [0, -0.42, -0.5], r: [0.2, 0.17, 0.7], color: lt, soft: 0.1 }]), 60);
      return { ...base, head: [ell([0, 0, -0.02], [0.52, 0.44, 0.45], 0.1), ell([0, -0.17, 0.42], [0.36, 0.18, 0.34], 0.14), ...mirror((s) => ell([s * 0.2, 0.29, 0.14], [0.2, 0.23, 0.19], 0.08)), ...mirror((s) => ell([s * 0.1, -0.03, 0.68], [0.065, 0.045, 0.06], 0.04)), spike(0, 0.44, -0.14, 0.13), spike(-0.14, 0.38, -0.18, 0.1), spike(0.14, 0.38, -0.18, 0.1)], headRes: 62,
        headPaint: paint(col, [{ c: [0, -0.33, 0.5], r: [0.42, 0.13, 0.45], color: lt, soft: 0.1 }, { c: [0, 0.2, -0.3], r: [0.4, 0.35, 0.2], color: sp2, soft: 0.4 }, ...BLUSH(-0.09, 0.38)]), eye: { x: 0.2, y: 0.27, r: [0.142, 0.165, 0.1], iris: "#3f6212" }, browY: 0.185, mouth: { y: -0.2, w: 0.29, h: 0.13 }, parts: [-1, 1].map((s) => ({ child: ballMesh([0.016, 0.012, 0.012], shade(col, -0.65), 0.6), at: [s * 0.1, -0.005, 0.735] as V3 })),
        torso: TORSO(0.41, 0.44, 0.36), torsoPaint: paint(col, [BELLY(lt), ...[0.52, 0.64, 0.76, 0.88].map((y) => ({ c: [0, y, 0.4] as V3, r: [0.21, 0.01, 0.2] as V3, color: shade(col, 0.28), soft: 0.5 }))]), tail: { geo: tail, at: [0, 0.52, -0.2], sway: 0.14 }, leg: { r: 0.15, col, foot: shade(col, -0.16) } };
    }
    case "donkey": {
      const mane = "#57534e", muz = "#f1eeea"; const eg = sculpt([ell([0, 0.36, 0], [0.125, 0.42, 0.07]), cap([0, 0, 0], [0, 0.1, 0], 0.08, 0.08, 0.06)], paint(col, [{ c: [0, 0.34, 0.08], r: [0.07, 0.29, 0.06], color: "#fecdd3", soft: 0.14 }, { c: [0, 0.8, 0], r: [0.2, 0.17, 0.2], color: mane, soft: 0.15 }]), 46); const dot = (s: number): Part => ({ child: ballMesh([0.022, 0.03, 0.014], "#78716c", 0.6), at: [s * 0.08, -0.08, 0.635] });
      return { ...base, head: [...HEAD_BASE(), ell([0, -0.17, 0.42], [0.27, 0.17, 0.22], 0.12)], headPaint: paint(col, [{ c: [0, -0.2, 0.52], r: [0.31, 0.19, 0.28], color: muz, soft: 0.08 }, ...BLUSH(-0.08, 0.4)]), mouth: { y: -0.225, w: 0.21, h: 0.13 },
        parts: [dot(-1), dot(1), { geo: sculpt([cap([0, 0.46, 0.12], [-0.12, 0.6, 0.2], 0.08, 0.02, 0.05), cap([0, 0.48, 0.1], [0.0, 0.7, 0.16], 0.09, 0.02, 0.05), cap([0.02, 0.46, 0.12], [0.13, 0.6, 0.2], 0.08, 0.02, 0.05), ell([0, 0.44, -0.12], [0.1, 0.16, 0.2], 0.06), ell([0, 0.24, -0.38], [0.09, 0.2, 0.14], 0.06)], mane, 40), at: [0, 0, 0] }], ears: [-1, 1].map((s) => ear(eg, [s * 0.25, 0.4, -0.05], [-0.06, s * 0.15, -s * 0.24], s, [0.2, 0, 0.3])),
        tube: { pts: [[0, 0.56, -0.33], [0.06, 0.46, -0.52], [0.14, 0.3, -0.6]], r: 0.032, color: col, tuft: mane }, leg: { r: 0.13, col, foot: mane } };
    }
    case "lion": {
      const mc = c.accent ?? "#c2560c", ring: Prim[] = [ell([0, 0.0, -0.14], [0.6, 0.6, 0.3], 0.08)]; for (let i = 0; i < 15; i++) { const a = (i / 15) * Math.PI * 2 + 0.1; ring.push(ell([Math.sin(a) * 0.6, Math.cos(a) * 0.6, -0.08], [0.17, 0.17, 0.16], 0.035)); } for (let i = 0; i < 11; i++) { const a = (i / 11) * Math.PI * 2; ring.push(ell([Math.sin(a) * 0.46, Math.cos(a) * 0.46, -0.32], [0.2, 0.2, 0.18], 0.04)); }
      const petals: Patch[] = Array.from({ length: 15 }, (_, i) => { const a = (i / 15) * Math.PI * 2 + 0.1; return { c: [Math.sin(a) * 0.64, Math.cos(a) * 0.64, 0.02] as V3, r: [0.11, 0.11, 0.14] as V3, color: shade(mc, 0.22), soft: 0.7 }; });
      const eg = sculpt([ell([0, 0.04, 0], [0.15, 0.15, 0.075])], paint(col, [{ c: [0, 0.04, 0.08], r: [0.09, 0.09, 0.06], color: light, soft: 0.12 }]), 26);
      return { ...base, head: [...HEAD_BASE(0.53), ell([0, -0.17, 0.42], [0.22, 0.14, 0.18], 0.1)], headPaint: paint(col, [{ c: [0, -0.2, 0.54], r: [0.26, 0.16, 0.22], color: light, soft: 0.08 }, ...BLUSH()]), mouth: { y: -0.235, w: 0.2, h: 0.14 }, brow: "#7c2d12",
        parts: [{ geo: sculpt(ring, paint(mc, petals), 72), at: [0, 0, 0] }, nose(-0.095, 0.585, [0.08, 0.05, 0.045], "#7c2d12")], ears: [-1, 1].map((s) => ear(eg, [s * 0.38, 0.43, 0.06], [0, s * 0.2, -s * 0.5], s, [0.04, 0, 0.04])), torso: TORSO(0.41, 0.44, 0.35), tube: { pts: [[0, 0.52, -0.32], [0.2, 0.4, -0.6], [0.42, 0.55, -0.66], [0.46, 0.86, -0.6]], r: 0.045, color: col, tuft: mc }, leg: { r: 0.145, col, foot: shade(col, -0.12) } };
    }
    case "beaver": {
      const belt = c.accent ?? "#92400e", pd = "#6b4a2e"; const eg = sculpt([ell([0, 0.03, 0], [0.12, 0.12, 0.07])], paint(col, [{ c: [0, 0.03, 0.07], r: [0.07, 0.07, 0.05], color: dark, soft: 0.14 }]), 24);
      const teeth = new THREE.Group(); for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.045, 4, 10), gloss("#ffffff", 0.3)); m.scale.set(1, 1, 0.5); m.position.set(s * 0.032, -0.25, 0.585); teeth.add(m); }
      const lines: Patch[] = []; for (let i = -3; i <= 3; i++) { lines.push({ c: [i * 0.085, 0, -0.42], r: [0.009, 0.2, 0.5], color: "#4a301b", soft: 0.5 }, { c: [0, 0, -0.42 + i * 0.1], r: [0.4, 0.2, 0.009], color: "#4a301b", soft: 0.5 }); }
      const B = new THREE.Group(); const rg = new THREE.Mesh(new THREE.TorusGeometry(0.435, 0.048, 10, 48), plush({ vertex: false, color: belt, fuzz: 0.15, rough: 0.55 })); rg.rotation.x = Math.PI / 2; rg.scale.set(1.0, 0.92, 1.3); rg.position.y = 0.55; B.add(rg); const bu = ballMesh([0.06, 0.055, 0.025], "#facc15", 0.25); bu.position.set(0, 0.55, 0.45); const po = ballMesh([0.085, 0.095, 0.06], shade(belt, 0.12), 0.6); po.position.set(-0.24, 0.5, 0.38); const hm = stick([0.25, 0.4, 0.41], [0.25, 0.62, 0.42], 0.018, "#d6a36a"); const hh = stick([0.19, 0.62, 0.43], [0.31, 0.62, 0.4], 0.032, "#64748b", 0.3); B.add(bu, po, hm, hh);
      return { ...base, head: [...HEAD_BASE(), ell([0, -0.17, 0.42], [0.22, 0.15, 0.18], 0.12)], headPaint: paint(col, [{ c: [0, -0.2, 0.54], r: [0.25, 0.16, 0.22], color: light, soft: 0.12 }, ...BLUSH()]), mouth: { y: -0.215, w: 0.17, h: 0.11 }, parts: [nose(-0.085, 0.59, [0.075, 0.052, 0.046], "#3b2414"), { child: teeth, at: [0, 0, 0] }], ears: [-1, 1].map((s) => ear(eg, [s * 0.37, 0.4, -0.02], [0, s * 0.25, -s * 0.55], s, [0.04, 0, 0.04])),
        torso: TORSO(0.41, 0.44, 0.36), torsoParts: [{ child: B, at: [0, 0, 0] }], tail: { geo: sculpt([ell([0, 0, -0.42], [0.26, 0.05, 0.36], 0.03), cap([0, 0, 0], [0, 0, -0.16], 0.1, 0.07, 0.05)], paint(pd, lines), 54), at: [0, 0.4, -0.28], rot: [0.42, 0, 0], sway: 0.12 }, leg: { r: 0.14, col, foot: "#5b3a22" } };
    }
    default: return base;
  }
}
const flipX = (g: THREE.BufferGeometry) => { const m = g.clone().scale(-1, 1, 1); const ix = (m.index!.array as Uint32Array).slice(); for (let i = 0; i < ix.length; i += 3) { const q = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = q; } m.setIndex(new THREE.BufferAttribute(ix, 1)); return m; };

/** A soft scarf around the neck. */
const scarf = (color: string) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.075, 12, 40), plush({ vertex: false, color, fuzz: 0.6 })); m.rotation.x = Math.PI / 2 - 0.12; m.scale.set(1, 1, 1.05); m.position.set(0, 1.1, 0.02); const e = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.2, 6, 12), plush({ vertex: false, color, fuzz: 0.6 })); e.scale.z = 0.5; e.position.set(0.12, 0.93, 0.31); e.rotation.set(-0.12, 0, 0.18); g.add(m, e); return g; };
const SCARF: Record<string, string> = { moti: "#f472b6", neela: "#60a5fa", munnu: "#1fa564" };

export class Toon {
  root = new THREE.Group(); private tilt = new THREE.Group(); private hips = new THREE.Group(); torso = new THREE.Group(); headPivot = new THREE.Group(); head = new THREE.Group();
  private arms: { limb: Limb; hand: THREE.Group; s: number }[] = []; private legs: { limb: Limb; foot: THREE.Group; s: number }[] = []; private wings: THREE.Object3D[] = [];
  private eyes: { g: THREE.Group; up: THREE.Object3D; low: THREE.Object3D }[] = []; private eyeU; private mouth?: ReturnType<typeof mouthMaterial>; private brows: { m: THREE.Object3D; y: number; s: number }[] = [];
  private wrap?: THREE.Object3D; private jam: THREE.Object3D[] = [];
  private ears: { g: THREE.Group; e: Ear }[] = []; private tail?: { g: THREE.Object3D; sway: number; rx: number }; private low?: THREE.Object3D; private only = false; private still = false; private spins: THREE.Object3D[] = []; private eyeZ: number; private seed: number; readonly bird: boolean; size: number;
  constructor(public id: string) {
    const r = recipe(id); this.only = !!r.only; this.still = !!r.still; this.eyeZ = r.eye.r[2]; const fur = plush({ fuzz: 0.75 }); this.seed = [...id].reduce((a, ch) => a + ch.charCodeAt(0), 0); this.bird = !!r.bird; this.size = SIZE[id] ?? 1;
    const add = (p: THREE.Object3D, q: Part) => { const o = q.child ?? new THREE.Mesh(q.geo!, q.mat ?? fur); o.position.set(...q.at); if (q.rot) o.rotation.set(...q.rot); o.traverse((m) => { if ((m as THREE.Mesh).isMesh) { m.castShadow = m.receiveShadow = !m.userData.noShadow; } }); p.add(o); return o; };
    this.root.add(this.tilt); this.tilt.add(this.hips); this.hips.position.y = HIP; this.hips.add(this.torso); this.torso.add(this.headPivot); this.headPivot.position.y = NECK - HIP; this.headPivot.add(this.head); this.head.position.y = 0.43;
    const T = new THREE.Group(); T.position.y = -HIP; this.torso.add(T);
    if (!r.only) add(T, { geo: sculpt(r.torso, r.torsoPaint, 52), at: [0, 0, 0] }); (r.torsoParts ?? []).forEach((p) => { const o = add(T, p); if (r.bird) this.wings.push(o); }); if (SCARF[id]) this.wrap = add(T, { child: scarf(SCARF[id]), at: [0, 0, 0] });
    add(this.head, { geo: sculpt(r.head, r.headPaint, r.headRes ?? 56), mat: r.headMat, at: [0, 0, 0] }); (r.spin ?? []).forEach((p) => this.spins.push(add(this.head, p))); (r.parts ?? []).forEach((p) => add(this.head, p));
    for (const e of r.ears ?? []) { const g = new THREE.Group(); g.position.set(...e.at); const q = new THREE.Group(); q.rotation.set(...(e.rot ?? [0, 0, 0])); add(q, { ...e, at: [0, 0, 0], rot: undefined }); g.add(q); this.head.add(g); this.ears.push({ g, e }); }
    const hf = field(r.head); const headCol = r.headPaint;
    // eyes: glossy ball, eyelids with a soft lash line, brow
    const em = eyeMaterial(r.eye.iris); this.eyeU = em.u; const sph = new THREE.SphereGeometry(1, 40, 28), lidG = new THREE.SphereGeometry(1.07, 36, 16, 0, Math.PI * 2, 0, Math.PI / 2), lash = new THREE.TorusGeometry(1.075, 0.045, 8, 40, Math.PI);
    for (const s of [-1, 1]) {
      const ex = s * r.eye.x, z = frontZ(hf, ex, r.eye.y)!; const g = new THREE.Group(); g.position.set(ex, r.eye.y, z - r.eye.r[2] * 0.55); const n = normalAt(hf, ex, r.eye.y, z); g.rotation.set(-Math.asin(clamp(n[1], -1, 1)) * 0.6, Math.atan2(n[0], n[2]) * 0.62, 0); g.scale.set(...r.eye.r);
      const b = new THREE.Mesh(sph, em.m); g.add(b); const lc = headCol([ex, r.eye.y + 0.17, z], [0, 0, 1]).clone().multiplyScalar(0.93); const lm = new THREE.MeshStandardMaterial({ color: lc, roughness: 0.8, side: THREE.DoubleSide });
      const up = new THREE.Group(), low = new THREE.Group(); up.add(new THREE.Mesh(lidG, lm)); const L = new THREE.Mesh(lash, gloss("#2a1a14", 0.7)); L.rotation.x = Math.PI / 2; up.add(L); const lo = new THREE.Mesh(lidG, lm); lo.rotation.x = Math.PI; low.add(lo); g.add(up, low);
      this.head.add(g); this.eyes.push({ g, up, low });
      const by = r.eye.y + (r.browY ?? r.eye.r[1] + 0.095), bz = frontZ(hf, ex * 1.02, by) ?? 0.4; const br = new THREE.Mesh(sculpt([cap([-0.07, -0.012, 0], [-0.03, 0.006, 0.004], 0.013, 0.018, 0.03), cap([-0.03, 0.006, 0.004], [0.03, 0.006, 0.004], 0.018, 0.018, 0.03), cap([0.03, 0.006, 0.004], [0.07, -0.012, 0], 0.018, 0.013, 0.03)], r.brow ?? "#4a3728", 26, 0), plush({ fuzz: 0.3 })); const bg = new THREE.Group(); bg.position.set(ex * 1.03, by, bz + 0.006); const bn = normalAt(hf, ex, by, bz); bg.rotation.set(-Math.asin(clamp(bn[1], -1, 1)), Math.atan2(bn[0], bn[2]), 0, "YXZ"); const bq = new THREE.Group(); br.scale.setScalar(r.browK ?? 1); bq.add(br); bg.add(bq); this.head.add(bg); this.brows.push({ m: bq, y: 0, s });
    }
    if (r.mouth) { // a patch that hugs the face
      const { y, w, h = 0.15 } = r.mouth, A = 34, B = 22; const pos: number[] = [], nor: number[] = [], muv: number[] = [], idx: number[] = [];
      for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const mx = (i / A) * 2 - 1, my = (j / B) * 2.3 - 1.5, px = mx * w, py = y + my * h; const pz = frontZ(hf, px, py) ?? 0.2; const n = normalAt(hf, px, py, pz); pos.push(px + n[0] * 0.004, py + n[1] * 0.004, pz + n[2] * 0.004); nor.push(...n); muv.push(mx, my); }
      for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = j * (A + 1) + i; idx.push(a, a + 1, a + A + 1, a + 1, a + A + 2, a + A + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("muv", new THREE.Float32BufferAttribute(muv, 2)); g.setIndex(idx);
      this.mouth = mouthMaterial(); const m = new THREE.Mesh(g, this.mouth.m); m.renderOrder = 2; this.head.add(m);
    }
    if (r.beak) { const b = new THREE.Group(); b.position.set(...r.beak.at); const mk = (g: THREE.BufferGeometry) => { const m = new THREE.Mesh(g, r.beak!.mat); m.castShadow = true; return m; }; b.add(mk(r.beak.up)); this.low = mk(r.beak.low); b.add(this.low); this.head.add(b); }
    const C = (s: string) => new THREE.Color(s); const handG = r.bird ? null : sculpt([ell([0, -0.02, 0], [0.115, 0.125, 0.095], 0.05), cap([-0.05, 0.0, 0.05], [-0.075, -0.045, 0.075], 0.042, 0.036, 0.05)], r.arm.hand, 24);
    if (r.only) { this.head.position.y = 0; this.headPivot.position.y = 0; return; }
    for (const s of [-1, 1]) {
      if (!r.bird) { const limb = new Limb(fur, (t) => lerp(r.arm.r, r.arm.r2, t), (t) => C(r.arm.col(t))); const hand = new THREE.Group(); add(hand, { geo: s > 0 ? handG! : flipX(handG!), at: [0, 0, 0] }); T.add(limb.mesh, hand); this.arms.push({ limb, hand, s }); }
      const leg = new Limb(fur, (t) => lerp(r.leg.r * 1.08, r.leg.r * 0.92, t), () => C(r.leg.col)); const foot = new THREE.Group();
      add(foot, { geo: r.bird ? sculpt([cap([0, 0, -0.02], [0, -0.03, 0.17], 0.035, 0.026, 0.03), cap([0, 0, 0], [0.1, -0.03, 0.13], 0.035, 0.024, 0.03), cap([0, 0, 0], [-0.1, -0.03, 0.13], 0.035, 0.024, 0.03), cap([0, 0, 0], [0, -0.03, -0.1], 0.03, 0.022, 0.03)], r.leg.foot, 26) : sculpt([ell([0, 0, 0.055], [0.145, 0.105, 0.2], 0.05), cut(box([0, -0.29, 0], [0.5, 0.2, 0.5], 0.01, 0.03))], r.leg.foot, 26), at: [0, 0, 0] });
      this.tilt.add(leg.mesh, foot); this.legs.push({ limb: leg, foot, s });
    }
    if (id === "munnu") { const blob = (o: THREE.Object3D, at: V3, r0: V3) => { const m = ballMesh(r0, "#e8275f", 0.12); m.position.set(...at); o.add(m); this.jam.push(m); }; for (const [x, y, k] of [[0.27, -0.16, 1], [-0.3, -0.09, 0.75], [0.19, -0.27, 0.6]] as V3[]) blob(this.head, [x, y, frontZ(hf, x, y)! - 0.004], [0.085 * k, 0.07 * k, 0.026]); blob(this.head, [0.01, -0.07, 0.655], [0.062, 0.04, 0.034]); const tf = field(r.torso); for (const [x, y, k] of [[-0.1, 0.72, 1.1], [0.07, 0.6, 0.7]] as V3[]) blob(T, [x, y, frontZ(tf, x, y)! - 0.004], [0.085 * k, 0.075 * k, 0.024]); for (const { hand } of this.arms) blob(hand, [0, -0.035, 0.015], [0.12, 0.118, 0.1]); }
    if (r.tail) { const g = new THREE.Group(); add(g, { geo: r.tail.geo, at: [0, 0, 0] }); g.position.set(...r.tail.at); if (r.tail.rot) g.rotation.set(...r.tail.rot); T.add(g); this.tail = { g, sway: r.tail.sway, rx: r.tail.rot?.[0] ?? 0 }; }
    if (r.tube) { const g = new THREE.Group(); g.add(curveTube(r.tube.pts, r.tube.r, r.tube.r * 0.45, r.tube.color)); if (r.tube.tuft) { const e = r.tube.pts[r.tube.pts.length - 1], m = ballMesh([0.075, 0.1, 0.075], r.tube.tuft, 0.8); m.position.set(...e); g.add(m); } T.add(g); this.tail = { g, sway: 0.09, rx: 0 }; }
  }
  /** Set the character for time t (seconds). */
  pose(t: number, s: ToonState) {
    const f = s.face ?? FACES.happy, b = s.body ?? POSES.idle, sd = this.seed; const k = (s.scale ?? 1) * this.size; const st = s.stepAmt ?? 0, ph = s.phase ?? 0;
    this.root.position.set(s.x ?? 0, s.y ?? 0, s.z ?? 0); this.root.rotation.set(0, s.yaw ?? 0, 0); this.root.scale.setScalar(k);
    if (this.wrap) this.wrap.visible = !s.bare; for (const m of this.jam) m.visible = !!s.jam;
    this.tilt.rotation.set(s.pitch ?? 0, s.spin ?? 0, s.roll ?? 0); const sit = s.sit ?? 0;
    const br = Math.sin(t * 2.1 + sd), sq = 1 + (s.squash ?? 0) + br * 0.009; const bob = st * (0.045 * Math.abs(Math.cos(ph)) - 0.02), sway = Math.sin(t * 0.9 + sd) * 0.018;
    this.hips.position.set(Math.sin(ph) * 0.03 * st, HIP + bob - b.crouch - 0.012 - sit * 0.3, 0); this.torso.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
    this.torso.rotation.set(b.lean + 0.05 * st, b.twist + Math.sin(ph) * 0.11 * st, sway + Math.sin(ph) * 0.055 * st);
    const talk = s.talk?.amt ?? 0, op = (s.talk?.open ?? 0) * talk; const hd = s.head ?? [0, 0, 0];
    this.headPivot.rotation.set(b.hx + hd[0] - b.lean * 0.35 + Math.sin(t * 1.3 + sd) * 0.018 - op * 0.05 + Math.sin(ph * 2) * 0.03 * st, b.hy + hd[1] - Math.sin(ph) * 0.08 * st + Math.sin(t * 0.7 + sd * 2) * 0.03, b.hz + hd[2] + Math.sin(t * 1.05 + sd * 3) * 0.022 - Math.sin(ph) * 0.04 * st + Math.sin(t * 5.1) * 0.03 * talk, "YXZ");
    // face
    const cyc = (t + (sd % 13) * 0.37) % (2.7 + (sd % 5) * 0.25); const bl = s.blink === false ? 0 : cyc < 0.17 ? Math.sin((cyc / 0.17) * Math.PI) : 0; const lid = clamp(Math.max(f.lid, bl), -0.2, 1);
    const [lx, ly] = s.look ?? [Math.sin(t * 0.8 + sd) * 0.12, 0]; this.eyeU.look.value.set(clamp(lx, -1, 1), clamp(ly, -1, 1)); this.eyeU.pupil.value = f.pupil;
    const shut = lerp(0.42, -0.4, clamp((f.smile - 0.7) / 0.2) * clamp((f.lid - 0.5) / 0.5)); // closed eyes: a soft line, or happy arches when laughing
    for (const e of this.eyes) { e.g.scale.z = this.eyeZ * (1 - 0.5 * clamp(lid));  e.up.rotation.x = lerp(-0.86, shut, lid); e.low.rotation.x = lerp(1.05, shut - 0.03, clamp(lid) ** 2); }
    for (const w of this.brows) { w.m.position.y = f.brow * 0.05 + op * 0.012 - bl * 0.012; w.m.rotation.z = w.s * f.tilt * 0.62; }
    if (this.mouth) { const u = this.mouth.u, o = lerp(f.open, Math.max(op, f.open * 0.3), talk); u.open.value = o; u.smile.value = f.smile * (1 - 0.35 * o); u.wide.value = lerp(f.wide, s.talk?.wide ?? 1, talk * 0.8); }
    if (this.low) this.low.rotation.x = 0.03 + 0.55 * Math.max(op, f.open * 0.6 * (1 - talk));
    if (this.only) { const q = this.still ? 0.06 : 1, h = this.headPivot.rotation; h.set(h.x * q, h.y * q, h.z * q, "YXZ"); this.hips.position.set(0, this.still ? 0 : Math.sin(t * 1.1 + sd) * 0.03, 0); this.torso.rotation.set(0, 0, 0); if (this.still) this.torso.scale.set(1, 1 + br * 0.004 + op * 0.006, 1); this.spins.forEach((o) => (o.rotation.z = t * 0.22)); return; }
    // ears and tail follow through a moment later
    for (const { g, e } of this.ears) { const q = Math.sin(t * 1.7 + sd + e.side) * 0.35 + Math.cos(ph * 2 - 0.9) * st + op * 0.3; const droop = Math.max(0, -f.smile) * 0.9 - f.brow * 0.25; g.rotation.set(-q * e.sway[0], q * e.sway[1] * e.side, -e.side * (q * e.sway[2] + droop * 0.28)); const dr = s.ears ?? 0, gu = s.gust ?? 0; if (dr) { g.rotation.z -= e.side * dr * 1.75; g.rotation.x += dr * 0.25; } if (gu) g.rotation.z = lerp(g.rotation.z, -Math.sign(gu) * (1.0 + 0.22 * Math.sin(t * 19 + e.side)) , Math.abs(gu)); }
    if (this.tail) { this.tail.g.rotation.y = Math.sin(t * (f.smile > 0.7 ? 7 : 2.4) + sd) * this.tail.sway * (0.6 + 0.4 * f.smile) + Math.sin(ph) * 0.15 * st; }
    // arms (inside the torso)
    for (const { limb, hand, s: sg } of this.arms) {
      const S = new THREE.Vector3(sg * SH[0], SH[1], SH[2]); const R = sg > 0; let hx = R ? b.rx : b.lx, hy = R ? b.ry : b.ly, hz = R ? b.rz : b.lz; const free = clamp(1 - Math.abs(hy + 0.88) * 3);
      const sw = -Math.sin(ph) * sg * st * free; hz += sw * 0.62; hy += Math.abs(sw) * 0.1; if (R && b.wave > 0.01) { hx += Math.sin(t * 11) * 0.24 * b.wave; hy += Math.cos(t * 11) * 0.05 * b.wave; }
      if (talk && free > 0.4) { hz += 0.18 * talk; hy += (0.16 + 0.07 * Math.sin(t * 6 + sg)) * talk; } hy += Math.sin(t * 2.1 + sd + sg) * 0.014;
      const H = new THREE.Vector3(sg * hx, hy, hz).multiplyScalar(ARM).add(S); const c = bend(S, H, ARM, new THREE.Vector3(sg * 0.8, -0.55, -0.45)); limb.update(S, c, H);
      const dir = H.clone().sub(c).normalize(); hand.position.copy(H).addScaledVector(dir, 0.05); hand.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
    }
    if (this.bird) this.wings.forEach((w, i) => { const sg = i ? 1 : -1; const fl = s.flap ?? 0; const R = sg > 0; const y = R ? b.ry : b.ly; const rest = lerp(-1.15, 0.75, clamp((y + 0.88) / 1.6)); const wv = R ? Math.sin(t * 11) * 0.3 * b.wave : 0; const a = lerp(rest + wv - (talk ? Math.sin(t * 6) * 0.06 : 0), 0.1 + Math.sin(t * 21) * 0.75, fl); w.rotation.set(lerp(0.12, 0, fl), 0, sg * a); });
    // legs and feet: planted while on the ground
    const h = this.hips.position, air = (s.flap ?? 0) > 0.5; const stride = (s.stride ?? 0.42) / k;
    for (const { limb, foot, s: sg } of this.legs) {
      let q = ((ph / Math.PI + (sg > 0 ? 0 : 1)) % 2) / 2; if (q < 0) q += 1; let fz = 0, fy = 0, pt = 0; // stance 0..0.5 back to front, swing 0.5..1
      if (st > 0.001) { if (q < 0.5) { fz = lerp(0.5, -0.5, q * 2) * stride; pt = q < 0.08 ? -0.35 * (1 - q / 0.08) : q > 0.4 ? ((q - 0.4) / 0.1) * 0.5 : 0; } else { const w = (q - 0.5) * 2; const e = w * w * (3 - 2 * w); fz = lerp(-0.5, 0.5, e) * stride; fy = Math.sin(w * Math.PI) * 0.15; pt = lerp(0.5, -0.35, e); } }
      const kick = s.kick ?? 0; const A = new THREE.Vector3(sg * (0.165 + 0.02 * (1 - st)), 0.1 + (fy + Math.max(0, pt) * 0.05) * st, fz * st + 0.01);
      if (air) A.set(sg * 0.12, 0.2, -0.16); if (sit) A.lerp(new THREE.Vector3(sg * 0.2, 0.13, 0.42), sit); if (kick) { A.y += Math.sin(t * 9 + sg * 1.6) * 0.09 * kick; A.z += Math.cos(t * 9 + sg * 1.6) * 0.16 * kick + 0.1 * kick; }
      const S = new THREE.Vector3(h.x + sg * 0.155, h.y + 0.02, 0); const c = bend(S, A, 0.44, new THREE.Vector3(sg * 0.25, 0, 1)); limb.update(S, c, A);
      foot.position.copy(A); foot.position.y -= 0.01; foot.rotation.set(air ? 0.9 : pt * st - sit * 1.1, sg * 0.16 * (1 - st * 0.6), 0);
    }
  }
}
export const toon = (id: string) => new Toon(id);
