// Soft clay modelling: shapes are blended together (smooth union) and turned into one smooth mesh with painted vertex colours.
// ell() = ellipsoid, cap() = tapered capsule, box() = rounded box. `k` = how softly a shape melts into the others.
import * as THREE from "three";

export type V3 = [number, number, number];
export type Prim = { d: (x: number, y: number, z: number) => number; k: number; sub?: boolean; lo: V3; hi: V3 };

const rotM = (r: V3) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...r)).invert().elements;
export const ell = (c: V3, r: V3 | number, k = 0.08, rot?: V3): Prim => {
  const [a, b, e] = typeof r === "number" ? [r, r, r] : r; const m = rot && rotM(rot); const R = rot ? Math.max(a, b, e) : 0;
  return { k, lo: [c[0] - (R || a), c[1] - (R || b), c[2] - (R || e)], hi: [c[0] + (R || a), c[1] + (R || b), c[2] + (R || e)], d: (x, y, z) => {
    let px = x - c[0], py = y - c[1], pz = z - c[2];
    if (m) { const qx = m[0] * px + m[4] * py + m[8] * pz, qy = m[1] * px + m[5] * py + m[9] * pz; pz = m[2] * px + m[6] * py + m[10] * pz; px = qx; py = qy; }
    const ax = px / a, ay = py / b, az = pz / e, k0 = Math.sqrt(ax * ax + ay * ay + az * az);
    const bx = ax / a, by = ay / b, bz = az / e, k1 = Math.sqrt(bx * bx + by * by + bz * bz);
    return k1 < 1e-9 ? -Math.min(a, b, e) : (k0 * (k0 - 1)) / k1;
  } };
};
export const cap = (a: V3, b: V3, ra: number, rb = ra, k = 0.06): Prim => {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = dx * dx + dy * dy + dz * dz || 1e-9; const R = Math.max(ra, rb);
  return { k, lo: [0, 1, 2].map((i) => Math.min(a[i], b[i]) - R) as V3, hi: [0, 1, 2].map((i) => Math.max(a[i], b[i]) + R) as V3, d: (x, y, z) => {
    const px = x - a[0], py = y - a[1], pz = z - a[2]; const h = Math.max(0, Math.min(1, (px * dx + py * dy + pz * dz) / L));
    return Math.hypot(px - dx * h, py - dy * h, pz - dz * h) - (ra + (rb - ra) * h);
  } };
};
export const box = (c: V3, r: V3, round = 0.04, k = 0.03): Prim => ({ k, lo: [c[0] - r[0], c[1] - r[1], c[2] - r[2]], hi: [c[0] + r[0], c[1] + r[1], c[2] + r[2]], d: (x, y, z) => {
  const qx = Math.abs(x - c[0]) - r[0] + round, qy = Math.abs(y - c[1]) - r[1] + round, qz = Math.abs(z - c[2]) - r[2] + round;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - round;
} });
export const cut = (p: Prim): Prim => ({ ...p, sub: true });
export const mirror = (f: (s: 1 | -1) => Prim | Prim[]): Prim[] => [f(-1), f(1)].flat();

export type Field = (x: number, y: number, z: number) => number;
export const field = (ps: Prim[]): Field => (x, y, z) => {
  let d = 1e9;
  for (const p of ps) {
    const e = p.d(x, y, z), k = p.k;
    if (p.sub) { const h = Math.max(k - Math.abs(d + e), 0) / k; d = Math.max(d, -e) + h * h * k * 0.25; }
    else if (d > 1e8) d = e;
    else { const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * 0.25; }
  }
  return d;
};
export const normalAt = (f: Field, x: number, y: number, z: number, e = 0.004): V3 => {
  const a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(a, b, c) || 1;
  return [a / l, b / l, c / l];
};
/** Front surface depth: walk from z=+far towards -z until the surface is hit. */
export const frontZ = (f: Field, x: number, y: number, far = 1.6): number | null => {
  let z = far; for (let i = 0; i < 90; i++) { const d = f(x, y, z); if (d < 0.0006) return z; z -= Math.max(d * 0.85, 0.0008); if (z < -0.4) return null; } return z;
};

export type Paint = (p: V3, n: V3) => THREE.Color;
/** Paint = a base colour with soft ellipsoid patches on top. soft: 0.05 = crisp edge, 0.5 = airbrushed. */
export type Patch = { c: V3; r: V3; color: string; soft?: number; a?: number };
export const paint = (base: string, patches: Patch[] = []): Paint => {
  const b = new THREE.Color(base), ps = patches.map((q) => ({ ...q, col: new THREE.Color(q.color) })); const out = new THREE.Color();
  return ([x, y, z]) => {
    out.copy(b);
    for (const q of ps) {
      const l = Math.hypot((x - q.c[0]) / q.r[0], (y - q.c[1]) / q.r[1], (z - q.c[2]) / q.r[2]); const s = q.soft ?? 0.12;
      let t = Math.max(0, Math.min(1, (1 + s - l) / (2 * s))); t = t * t * (3 - 2 * t) * (q.a ?? 1); if (t > 0) out.lerp(q.col, t);
    }
    return out;
  };
};

/** Blend the shapes and mesh them (surface nets), with smooth normals, painted colours and baked soft shading in the creases. */
export function sculpt(ps: Prim[], color: Paint | string, res = 48, ao = 0.55): THREE.BufferGeometry {
  const f = field(ps), pt = typeof color === "string" ? paint(color) : color;
  const lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9];
  for (const p of ps) if (!p.sub) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p.lo[i]); hi[i] = Math.max(hi[i], p.hi[i]); }
  const size = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]), h = size / res, pad = h * 2.5;
  const n = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i] + 2 * pad) / h) + 1); const [nx, ny, nz] = n;
  const g = new Float32Array(nx * ny * nz); const X = (i: number) => lo[0] - pad + i * h, Y = (i: number) => lo[1] - pad + i * h, Z = (i: number) => lo[2] - pad + i * h;
  for (let k = 0, q = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++, q++) g[q] = f(X(i), Y(j), Z(k));
  const id = new Int32Array(nx * ny * nz).fill(-1); const pos: number[] = [], nor: number[] = [], colr: number[] = [], idx: number[] = [];
  const at = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const v: number[] = []; let neg = 0; for (let c = 0; c < 8; c++) { const w = g[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]; v.push(w); if (w < 0) neg++; }
    if (neg === 0 || neg === 8) continue;
    let sx = 0, sy = 0, sz = 0, m = 0;
    for (const [a, b] of E) if (v[a] < 0 !== v[b] < 0) { const t = v[a] / (v[a] - v[b]);
      sx += (a & 1) + ((b & 1) - (a & 1)) * t; sy += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t; sz += (a >> 2) + ((b >> 2) - (a >> 2)) * t; m++; }
    let x = X(i) + (sx / m) * h, y = Y(j) + (sy / m) * h, z = Z(k) + (sz / m) * h; let N = normalAt(f, x, y, z, h * 0.4);
    const d = Math.max(-0.7 * h, Math.min(0.7 * h, f(x, y, z))); x -= N[0] * d; y -= N[1] * d; z -= N[2] * d; N = normalAt(f, x, y, z, h * 0.35);
    let occ = 0; for (const [r, w] of [[0.05, 1.1], [0.12, 0.8], [0.22, 0.5]]) occ += Math.max(0, r - f(x + N[0] * r, y + N[1] * r, z + N[2] * r)) / r * w;
    const c = pt([x, y, z], N), s = 1 - ao * Math.min(1, occ * 0.75);
    id[at(i, j, k)] = pos.length / 3; pos.push(x, y, z); nor.push(...N); colr.push(c.r * s, c.g * (s * 0.97 + 0.03 * s * s), c.b * s);
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? idx.push(a, c, b, a, d, c) : idx.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const v = g[at(i, j, k)] < 0;
    if (v !== g[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !v);
    if (v !== g[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !v);
    if (v !== g[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !v);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(colr, 3)); geo.setIndex(idx);
  return geo;
}
