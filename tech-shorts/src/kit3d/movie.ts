// A 3D episode: a world, a cast and a list of camera shots per script line. movie.frame(seconds) draws any moment of it.
import * as THREE from "three";
import type { Timing } from "../kit/timing";
import { toon, type Toon, type ToonState } from "./toon";
import { World, type TimeName, type WorldSpec } from "./world";
import { Film } from "./render";
import { Props } from "./props";
import { viseme } from "./anim";
import type { V3 } from "./sdf";

export type Cam = { pos: V3; at: V3; fov?: number; focus?: V3; blur?: number; range?: number; span?: number; roll?: number };
/** t = seconds since this shot started, lt = seconds since the line started, d = shot length, at("word") = when a word is said (lt). */
export type Beat = { t: number; lt: number; d: number; gt: number; at: (word: string, n?: number) => number; w: World };
export type Shot = { from?: number | ((at: Beat["at"]) => number); time?: TimeName; moon?: V3; cam: (b: Beat) => Cam; act: (b: Beat) => Record<string, ToonState>; fx?: (b: Beat, p: Props) => void };
export type Movie3D = { id: string; timing: Timing; wide?: boolean; world: WorldSpec; cast: string[];
  /** Extra story props: add meshes to the scene once, and return a function that moves or hides them every frame. */
  set?: (scene: THREE.Scene, w: World) => void | ((b: Beat) => void);
  lines: (Shot | Shot[])[]; time?: TimeName; lift?: number; titles?: { line: number; from: number; to?: number; text: string; plaque?: boolean; size?: number; top?: number }[]; accent?: string; musicVolume?: number };
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, "");

export class Movie {
  scene = new THREE.Scene(); film: Film; world: World; toons: Record<string, Toon> = {}; props: Props; cam: THREE.PerspectiveCamera;
  constructor(public def: Movie3D, public w: number, public h: number, canvas?: HTMLCanvasElement, res = 1) {
    this.film = new Film(w, h, canvas, res); this.world = new World(def.world, this.scene, this.film.renderer); this.props = new Props(this.scene); this.cam = new THREE.PerspectiveCamera(30, w / h, 0.4, 260);
    for (const id of def.cast) { const c = toon(id); this.scene.add(c.root); this.toons[id] = c; }
    this.onFrame = def.set?.(this.scene, this.world) || undefined;
  }
  frame(gt: number) {
    const L = this.def.timing.lines; let i = 0; L.forEach((l, k) => { if (k > 0 && gt >= l.s) i = k; }); const line = L[i], s0 = i ? line.s : 0, end = i + 1 < L.length ? L[i + 1].s : this.def.timing.total + 0.4; const lt = gt - s0;
    const at: Beat["at"] = (word, n = 1) => { const q = norm(word); let k = 0; for (const x of line.words) if (norm(x.shown) === q && ++k === n) return x.s - s0; for (const x of line.words) if (norm(x.shown).startsWith(q) && ++k >= n) return x.s - s0; throw new Error(`line ${i}: no word "${word}"`); };
    const list = [this.def.lines[i]].flat(); const st = list.map((s) => (typeof s.from === "function" ? s.from(at) : s.from ?? 0)); let k = 0; st.forEach((a, j) => { if (lt >= a) k = j; }); const shot = list[k]; const b: Beat = { t: lt - st[k], lt, d: (st[k + 1] ?? end - s0) - st[k], gt, at, w: this.world };
    const tm = shot.time ?? this.def.time ?? "day"; if (tm !== this.cur) { this.world.time(tm); this.cur = tm; } this.world.moonAt(shot.moon ?? [0.3, 0.4, -0.86]);
    const A = shot.act(b); const now = gt; for (const id in this.toons) { const c = this.toons[id], a = A[id]; c.root.visible = !!a; if (!a) continue; const mine = line.speaker === id; c.pose(gt, mine && !a.talk ? { ...a, talk: viseme(now, line.words) } : a); }
    this.onFrame?.(b); this.props.begin(); shot.fx?.(b, this.props); this.props.end();
    const c = shot.cam(b), cam = this.cam; const hx = (Math.sin(gt * 0.7) + Math.sin(gt * 1.13 + 2)) * 0.006, hy = (Math.sin(gt * 0.83 + 1) + Math.sin(gt * 1.31)) * 0.005; cam.fov = c.fov ?? 30; cam.position.set(c.pos[0] + hx, c.pos[1] + hy, c.pos[2]); cam.up.set(Math.sin(c.roll ?? 0), Math.cos(c.roll ?? 0), 0); cam.lookAt(...c.at);
    const lift = this.def.lift ?? (this.def.wide ? 0.05 : 0.09); cam.setViewOffset(this.w, this.h, 0, Math.round(lift * this.h), this.w, this.h); cam.updateMatrixWorld();
    const f = new THREE.Vector3(...(c.focus ?? c.at)); this.world.update(gt, cam, f, c.span ?? 6); this.film.renderer.info.reset(); this.film.draw(this.scene, cam, this.world, { focus: f.clone().sub(cam.position).dot(cam.getWorldDirection(new THREE.Vector3())), range: c.range, blur: c.blur ?? 0.006 });
  }
  private cur?: TimeName; private onFrame?: (b: Beat) => void;
}
