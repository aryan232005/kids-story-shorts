// Story props and little effects. Every prop is hidden until a shot asks for it in fx().
import * as THREE from "three";
import { smooth, clamp } from "./anim";
import type { V3 } from "./sdf";

const rnd = (i: number, k: number) => { const q = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return q - Math.floor(q); };
export type Burst = { at: V3; n?: number; color?: string | string[]; speed?: number; up?: number; g?: number; size?: number; life?: number; spread?: number; kind?: "ball" | "star" | "heart"; seed?: number; glow?: number };
export class Props {
  group = new THREE.Group(); private rope?: THREE.InstancedMesh; private pools: Record<string, THREE.InstancedMesh> = {}; private n: Record<string, number> = {}; private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private p = new THREE.Vector3(); private s = new THREE.Vector3(); private c = new THREE.Color();
  constructor(scene: THREE.Scene) {
    scene.add(this.group); const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.2832 + Math.PI / 2, r = i % 2 ? 0.42 : 1; i ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const heart = new THREE.Shape(); heart.moveTo(0, -0.9); heart.bezierCurveTo(-1.5, 0.1, -0.8, 1.1, 0, 0.42); heart.bezierCurveTo(0.8, 1.1, 1.5, 0.1, 0, -0.9);
    const ex = { depth: 0.3, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 3 }; const G: Record<string, THREE.BufferGeometry> = { ball: new THREE.SphereGeometry(1, 10, 8), star: new THREE.ExtrudeGeometry(star, ex), heart: new THREE.ExtrudeGeometry(heart, ex) };
    for (const k in G) { const m = new THREE.InstancedMesh(G[k], new THREE.MeshStandardMaterial({ roughness: 0.4 }), 260); m.setColorAt(0, new THREE.Color()); m.frustumCulled = false; m.castShadow = k === "ball"; this.pools[k] = m; this.group.add(m); }
  }
  begin() { for (const k in this.pools) this.n[k] = 0; if (this.rope) this.rope.visible = false; }
  end() { for (const k in this.pools) { const m = this.pools[k]; m.count = this.n[k]; m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; m.instanceColor!.needsUpdate = true; } }
  /** A puff of drops / stars / hearts that started t seconds ago. */
  burst(t: number, o: Burst) {
    const { n = 24, color = "#fff", speed = 1.6, up = 2.2, g = 5, size = 0.05, life = 1.1, spread = 0.1, kind = "ball", seed = 1, glow = 1 } = o; if (t < 0 || t > life * 1.3) return; const m = this.pools[kind];
    for (let i = 0; i < n && this.n[kind] < 260; i++) { const a = rnd(i, seed) * 6.283, r = 0.3 + 0.7 * rnd(i, seed + 1), L = life * (0.7 + 0.6 * rnd(i, seed + 2)); if (t > L) continue; const u = up * (0.5 + 0.7 * rnd(i, seed + 3)); const k = size * (0.6 + 0.8 * rnd(i, seed + 4)) * Math.min(1, t * 12) * smooth((1 - t / L) * 2.4);
      this.p.set(o.at[0] + Math.cos(a) * (spread + r * speed * t), o.at[1] + u * t - 0.5 * g * t * t, o.at[2] + Math.sin(a) * (spread + r * speed * t) * 0.8); if (kind === "ball") this.p.y = Math.max(this.p.y, 0.02); this.e.set(rnd(i, 7) * 0.6, rnd(i, 8) * 1.2 - 0.6 + t * 2, t * 2 + i); this.M.compose(this.p, this.q.setFromEuler(this.e), this.s.setScalar(k)); const id = this.n[kind]++; m.setMatrixAt(id, this.M); m.setColorAt(id, this.c.set(Array.isArray(color) ? color[i % color.length] : color).multiplyScalar(glow)); }
  }
  /** An old rope net thrown over somebody. cut 0 = whole, 1 = fallen open on the ground. */
  net(at: V3, t: number, o: { R?: number; H?: number; cut?: number; wob?: number } = {}) {
    const { R = 1.1, H = 2.4, cut = 0, wob = 1 } = o, A = 18, B = 9; if (!this.rope) { this.rope = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0125, 0.0125, 1, 6), new THREE.MeshStandardMaterial({ color: "#e8d9b8", roughness: 0.95 }), A * B * 2 + 60); this.rope.castShadow = true; this.rope.frustumCulled = false; this.group.add(this.rope); }
    this.rope.visible = true; const N = (i: number, j: number) => { const a = ((i + (j & 1) * 0.5) / A) * 6.283, v = j / B, k = ((i % A) + A) % A; const c = Math.cos(v * 1.5); const front = 0.5 + 0.5 * Math.cos(a - Math.PI / 2); const q = smooth(clamp(cut * 1.7 - (1 - front) * 0.45 - v * 0.2)); const n1 = rnd(k, j) - 0.5, n2 = rnd(k, j + 40) - 0.5; const w = wob * 0.03 * Math.sin(t * 6 + k * 1.3 + j * 0.9);
      const r = R * Math.pow(c, 0.5) * (1 + 0.09 * n1) + 0.1 * (j === 0 ? 1 + n2 : 0) + w; const y = H * Math.pow(Math.sin(v * 1.5), 0.92) * (1 + 0.05 * n2) + w * 0.5; const r2 = R * (1.0 + 0.45 * (1 - v)) + n1 * 0.3; const y2 = 0.03 + Math.abs(n2) * 0.1; const rr = r + (r2 - r) * q; return new THREE.Vector3(at[0] + Math.cos(a) * rr, at[1] + y + (y2 - y) * q * q, at[2] + Math.sin(a) * rr * (1 - 0.15 * q)); };
    let id = 0; const U = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(); const seg = (a: THREE.Vector3, b: THREE.Vector3, k = 1) => { d.copy(b).sub(a); const L = d.length(); this.p.copy(a).add(b).multiplyScalar(0.5); this.q.setFromUnitVectors(U, d.divideScalar(L)); this.rope!.setMatrixAt(id++, this.M.compose(this.p, this.q, this.s.set(k, L * 1.03, k))); };
    for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = N(i, j); const o1 = j & 1 ? 1 : 0; seg(a, N(i + o1 - 1, j + 1)); seg(a, N(i + o1, j + 1)); } for (let i = 0; i < A; i++) seg(N(i, 0), N(i + 1, 0), 1.7); this.rope.count = id; this.rope.instanceMatrix.needsUpdate = true;
  }
}
