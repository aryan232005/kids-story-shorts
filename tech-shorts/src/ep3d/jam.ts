// Munnu and the Jam Mystery in 3D: the places, props and acting helpers shared by the long video (x18) and the Short (e34).
// Places: Granny's kitchen (its floor is at y 40, high above the world) and the garden by her cottage (y 0) on a windy, then rainy evening.
import { faces, poses, lerp, smooth, ramp, clamp, type Pose, type walk } from "../kit3d/anim";
import type { Beat, Cam, Put, Shot, Thing } from "../kit3d/movie";
import type { ToonState } from "../kit3d/toon";
import type { V3 } from "../kit3d/sdf";
import type { WorldSpec } from "../kit3d/world";
import { basket, house } from "../kit3d/things";
import { casement, chair, clothesline, egg, jamPot, kitchen, magnifier, prints, roomDoor, scarfNest, shelf, shellCap, splat, stove, washing, woollyHat } from "../kit3d/kitchen";
import { A, glide, type FK, type PK } from "./strongest";

/** Kitchen floor height. */
export const Y = 40;
export type Cast = Record<string, ToonState>; type P = Parameters<NonNullable<Shot["fx"]>>[1];
const up = (v: V3): V3 => [v[0], v[1] + Y, v[2]];
/** Kitchen camera: same as glide(), heights measured from the floor. */
export const kg = (p0: V3, p1: V3, a0: V3, a1: V3 = a0, o: Partial<Cam> = {}) => glide(up(p0), up(p1), up(a0), up(a1), { range: 2, blur: 0.006, ...o });
/** Kitchen close-up of a face at x, y, z from D away; sx = camera to the side. */
export const kc = (x: number, y: number, z: number, D = 6, sx = 0.4, o: Partial<Cam> = {}) => kg([x + sx, y + 0.15, z + D], [x + sx * 0.5, y + 0.08, z + D * 0.88], [x, y, z], undefined, { range: 1.6, blur: 0.007, ...o });
/** A character in the kitchen (up = height above the floor). */
export const K = (b: Beat, x: number, z: number, yaw: number, f: FK = "happy", p: PK = "idle", { up = 0, ...o }: ToonState & { up?: number } = {}): ToonState => ({ x, z, y: Y + 0.02 + up, yaw, face: faces(b.t, typeof f === "string" ? [[0, f]] : f), body: poses(b.t, Array.isArray(p) ? p : [[0, p]]), ...o });
/** A kitchen character that walks: turn = how much they turn towards the camera. */
export const KW = (b: Beat, k: ReturnType<typeof walk>, turn = 0, f: FK = "happy", p: PK = "idle", o: ToonState & { up?: number } = {}): ToonState => { const s = K(b, k.x, k.z, 0, f, p, o); return { ...s, ...k, yaw: k.yaw + turn * k.stepAmt ** 0.3 }; };
export const GW = (b: Beat, k: ReturnType<typeof walk>, turn = 0, f: FK = "happy", p: PK = "idle", o: ToonState & { up?: number } = {}): ToonState => ({ ...A(b, k.x, k.z, 0, f, p, o), ...k, yaw: k.yaw + turn * k.stepAmt ** 0.3 });
export const pose = (l: number[], r: number[], o: Partial<Pose> = {}): Pose => ({ lx: l[0], ly: l[1], lz: l[2], rx: r[0], ry: r[1], rz: r[2], hx: 0, hy: 0, hz: 0, lean: 0, twist: 0, wave: 0, crouch: 0, ...o });
/** Both paws around something in front of the tummy. */
export const carry = pose([0.1, -0.42, 0.84], [0.1, -0.42, 0.84], { lean: -0.06 });
/** Lens in front of the right eye. */
export const look = pose([0.32, -0.88, 0.14], [0.02, 0.3, 0.9], { hx: 0.05, lean: 0.1 });
/** Something carried in both paws: size = the character's size, out = how far in front, h = height. */
export const inArms = (s: ToonState, size: number, h = 0.52, out = 0.62, o: Partial<Put> = {}): Put => { const y = s.yaw ?? 0; return { abs: true, x: (s.x ?? 0) + Math.sin(y) * out * size, z: (s.z ?? 0) + Math.cos(y) * out * size, y: (s.y ?? 0) + h * size + 0.03 * Math.abs(Math.cos(s.phase ?? 0)) * (s.stepAmt ?? 0), yaw: y, ...o }; };
/** Lens held up by Bobo (right paw), a bit in front of his eye. */
export const lensAt = (s: ToonState, k = 1): Put => { const y = s.yaw ?? 0, c = Math.cos(y), n = Math.sin(y), dx = 0.27, dz = 0.92; return { abs: true, x: (s.x ?? 0) + (c * dx + n * dz) * k, z: (s.z ?? 0) + (-n * dx + c * dz) * k, y: (s.y ?? 0) + 1.56 * k, yaw: y, scale: 1.12 * k }; };

// Where things stand in the kitchen
export const WIN: V3 = [-1.9, 2.55, -3.38], SHELF: V3 = [2.0, 2.72, -3.06], POT: V3 = [1.1, 2.72, -3.0], NEST: V3 = [1.1, 0, -1.9], MOVED: V3 = [2.55, 0, -1.75], CHAIR: V3 = [3.35, 0, -2.5], STOVE: V3 = [5.5, 0, -2.7], HAT: V3 = [4.35, 0, -1.2], SPLAT: V3 = [1.15, 0.03, -1.75], DOOR: V3 = [-5.1, 0, -3.36];
const at = (v: V3, o: Partial<Put> = {}): Put => ({ abs: true, x: v[0], y: Y + v[1], z: v[2], ...o });
export const put = at; export const away = false as const;
export const things: Record<string, Thing> = {
  room: { make: () => kitchen(), home: at([0, 0, 0]) }, window: { make: casement, home: at(WIN, { k: 0 }) }, door: { make: roomDoor, home: at(DOOR, { k: 0 }) }, shelf: { make: shelf, home: at(SHELF, { k: 0 }) }, stove: { make: stove, home: at(STOVE, { yaw: -0.22 }) }, chair: { make: () => chair(), home: at(CHAIR, { yaw: -0.25, k: 0 }) },
  pot: { make: jamPot }, basket: { make: () => basket() }, egg: { make: egg }, hat: { make: () => woollyHat(), home: at(HAT, { yaw: 0.3 }) }, scarf: { make: () => scarfNest() }, splat: { make: () => splat(1) }, splat2: { make: () => splat(3) }, cap: { make: shellCap }, lens: { make: magnifier }, wash: { make: washing },
  prints: { make: () => prints([[1.95, -0.85], [2.5, -0.25], [3.2, -0.15], [3.8, -0.7]], 0.27), home: undefined },
  house: { make: () => house("#ffe59a", "#e02f4f"), home: { x: 5.2, z: -3.4, yaw: -0.3, scale: 1.45 } }, line: { make: clothesline, home: { x: 0.3, z: -3.2, k: 0.5 } },
};
/** The kitchen at each part of the story. */
export const before = (o: Record<string, Put | false> = {}): Record<string, Put | false> => ({ pot: at(POT), basket: at(NEST, { scale: 1.05 }), egg: at([NEST[0], 0.17, NEST[2]], { scale: 1.25 }), ...o });
/** Jam pot on the floor, basket empty, egg hidden in the hat, window open. */
export const after = (b: Beat, o: Record<string, Put | false> = {}): Record<string, Put | false> => ({ pot: at([0.55, 0.3, -1.95], { roll: 1.5, yaw: 0.5 }), splat: at(SPLAT, { scale: 1, k: 1 }), splat2: at([0.1, 0.025, -0.85], { scale: 0.3, k: 1 }), basket: at([MOVED[0] - 0.05, 0.5, MOVED[2] - 0.55], { pitch: 1.2, yaw: -0.15, scale: 1.05 }), chair: at(CHAIR, { yaw: -0.25, k: 1 }), window: at(WIN, { k: 0.72 + 0.16 * Math.sin(b.gt * 1.3) }), prints: at([0, 0, 0], { k: 1 }), ...tucked(), ...o });
/** Egg asleep in the woolly hat with the green scarf. */
export const tucked = (k = 0, roll = 0): Record<string, Put | false> => ({ hat: at(HAT, { yaw: 0.3 }), scarf: at(HAT, { yaw: 0.3 }), egg: at([HAT[0], 0.28, HAT[2]], { scale: 1.25, k, roll }) });
/** Everybody is in the garden: no kitchen. */
export const outside: Record<string, Put | false> = { room: away, window: away, door: away, shelf: away, stove: away, chair: away, hat: away };
/** In the kitchen the garden things are far below anyway. */
export const stars = (b: Beat, p: P, t: number, a: V3, n = 22, kind: "star" | "heart" = "star") => p.burst(b.t - t, { at: a, n, kind, color: kind === "star" ? ["#ffe45c", "#ff9ad5", "#9ee7ff", "#ffffff"] : ["#ff5f9e", "#ff9ad5", "#ffd1e8"], size: 0.065, speed: 1.6, up: 2.0, g: 2.4, life: 1.3, glow: 1.3 });
export const jamBurst = (b: Beat, p: P, t: number, a: V3, n = 60, big = 1) => p.burst(b.t - t, { at: a, n, color: ["#e8275f", "#f5467c", "#d81e50"], size: 0.065 * big, speed: 2.3 * big, up: 3.4 * big, g: 7.5, life: 1.0, seed: 5 });
/** Little tears at Munnu's eyes. */
export const tears = (b: Beat, p: P, s: ToonState, size = 0.82, t0 = 0) => { const y = s.yaw ?? 0; for (const q of [-1, 1]) for (let i = 0; i < 4; i++) p.burst((b.t - t0 - i * 0.55 - (q > 0 ? 0.25 : 0)), { at: [(s.x ?? 0) + (Math.cos(y) * q * 0.22 + Math.sin(y) * 0.52) * size, (s.y ?? 0) + 1.42 * size, (s.z ?? 0) + (-Math.sin(y) * q * 0.22 + Math.cos(y) * 0.52) * size], n: 1, color: "#9fdcff", size: 0.042, speed: 0.05, up: 0.1, g: 1.6, life: 0.9, spread: 0.0, seed: 3 + i }); };
export const wind = (b: Beat, p: P, k = 1) => p.gust(b.gt, { at: [-1.0, Y + 1.9, -1.4], w: 8, h: 2.4, n: 14, leaves: 12, speed: 7, k });
export { A, lerp, smooth, ramp, clamp };

export const world: WorldSpec = { seed: 23, path: [[-26, 3.4], [-12, 3.8], [-5, 4.3], [0, 4.1], [5, 3.9], [12, 4.4], [26, 3]], pathW: 0.75,
  trees: [[-4.6, -1.9, 1.5, "#e5262f"], [-9.5, -7, 1.6], [0.5, -17, 2], [7.5, -19, 2.1], [-6.5, -18, 1.8], [-15, -12, 1.9], [-20, -3, 1.8], [11.5, -9, 1.7], [17, -5, 1.9], [20, -15, 2.2], [13, -22, 2]],
  bushes: [[-7.6, -2.4, 1.1], [8.8, -2.6, 1.15, "#e11d48"], [2.6, -5.2, 1.0], [-2.0, -5.4, 1.0], [9.4, -1.0, 0.8]], fence: [[-2.6, -4.3, 2.8, -4.5]], grassAt: [[0, 2.4, 9], [-8, 3, 5], [8, 3, 5]], grass: 30000, flowers: 150, rocks: [[-7.4, 1.5, 0.8], [7.4, 1.9, 0.9]], clouds: 14 };
