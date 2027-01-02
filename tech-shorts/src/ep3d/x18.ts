// x18 in 3D (16:9): Munnu and the Jam Mystery, the full story (Panchatantra: the loyal mongoose, told kindly). Places and props: jam.ts.
import timing from "../timing/x18.json";
import type { Timing } from "../kit/timing";
import { hops, jump, walk, type Pose } from "../kit3d/anim";
import type { Beat, Cam, Movie3D, Put, Shot } from "../kit3d/movie";
import type { ToonState } from "../kit3d/toon";
import { glide, w, type FK, type PK } from "./strongest";
import { A, CHAIR, GW, HAT, K, KW, MOVED, NEST, POT, SHELF, SPLAT, WIN, DOOR, Y, after, away, before, carry, clamp, inArms, jamBurst, kc, kg, lensAt, lerp, look, outside, pose, put, ramp, smooth, stars, tears, things, tucked, wind, world, type Cast } from "./jam";

const far: Partial<Cam> = { range: 7, blur: 0.0035, span: 9 };
type Puts = Record<string, Put | false>;
/** Basket with the egg in it, standing (or carried) at x, y, z. */
const nest = (x: number, y: number, z: number, yaw = 0, roll = 0): Puts => ({ basket: put([x, y, z], { scale: 1.05, yaw, roll }), egg: put([x, y + 0.17, z], { scale: 1.25, yaw, roll }) });
const nestIn = (s: ToonState, size: number, h = 0.3, out = 0.72): Puts => { const p = inArms(s, size, h, out); return { basket: { ...p, scale: 1.05 }, egg: { ...p, y: p.y! + 0.17, scale: 1.25 } }; };
const M = (b: Beat, x: number, z: number, yaw: number, f: FK = "happy", p: PK = "idle", o: ToonState & { up?: number } = {}) => K(b, x, z, yaw, f, p, o);
/** Munnu after the jam: sticky, and his scarf is in the hat. */
const J = (b: Beat, x: number, z: number, yaw: number, f: FK = "sad", p: PK = "idle", o: ToonState & { up?: number } = {}) => K(b, x, z, yaw, f, p, { jam: 1, bare: true, ...o });
const GJ = (b: Beat, x: number, z: number, yaw: number, f: FK = "sad", p: PK = "idle", o: ToonState & { up?: number } = {}) => A(b, x, z, yaw, f, p, { jam: 1, bare: true, ...o });
const cu = (x: number, y: number, z: number, D = 6, sx = 0.4, o: Partial<Cam> = {}) => glide([x + sx, y + 0.15, z + D], [x + sx * 0.5, y + 0.08, z + D * 0.87], [x, y, z], undefined, { range: 1.5, blur: 0.008, ...o });
const gust = (b: Beat, p: Parameters<NonNullable<Shot["fx"]>>[1], k = 1, h = 3.4) => p.gust(b.gt, { at: [0, 2.3, 0.6], w: 12, h, n: 20, leaves: 20, speed: 7, k });
const rain = (b: Beat, p: Parameters<NonNullable<Shot["fx"]>>[1], k = 1) => p.rain(b.gt, { at: [-1, 0, -1.2], w: 17, d: 6, n: 260, k });
const lid = (q: number): Pose => pose([0.3, 0.1 + 0.1 * q, 0.9], [0.3, 0.1 - 0.1 * q, 0.9], { lean: 0.15 });
const shy = pose([0.05, -0.5, 0.75], [0.05, -0.5, 0.75], { hx: 0.22, lean: 0.08, crouch: 0.02 }), heart = pose([0.32, -0.88, 0.14], [-0.3, -0.12, 0.85], { hx: -0.05 });
const arms = pose([0.34, -0.2, 0.9], [0.34, -0.2, 0.9], { lean: 0.16 }), cross = pose([-0.35, -0.3, 0.72], [-0.35, -0.22, 0.78], { hx: 0.04 }), cheeks = pose([0.12, 0.42, 0.72], [0.12, 0.42, 0.72]);
const wet = (s: Shot): Shot => ({ time: "eve", dim: () => 0.35, put: () => outside, ...s, fx: (b, p) => { rain(b, p); s.fx?.(b, p); } });
const windy = (s: Shot, k = 0.8): Shot => ({ time: "sunset", dim: () => 0.3, put: () => ({ ...outside, line: { x: 0.3, z: -3.2, k } }), ...s, fx: (b, p) => { gust(b, p, k); s.fx?.(b, p); } });

// ---------- hook and hello
const L0: Shot[] = [
  { cam: kg([1.9, 2.0, 7.4], [1.5, 1.8, 6.2], [0.6, 1.35, -0.9], undefined, { range: 3, blur: 0.004 }), act: (b) => ({ munnu: J(b, 0.95, -0.55, -0.05, "worried", [[0, "open"], [1.3, "shrug"]], { look: [-0.35, 0.2] }), bobo: K(b, -1.35, 0.1, 0.35, "thinking", [[0, "open"], [1.1, "think"]], { look: [0.4, 0] }) }), put: (b) => after(b) },
  { from: (at) => at("blamed") - 0.08, cam: kc(0.95, 1.3, -0.5, 4.6, 0.5, { blur: 0.009, range: 1.1 }), act: (b) => ({ munnu: J(b, 0.95, -0.55, 0.1, [[0, "worried"], [1.2, "sad"]], [[0, "open"], [1.3, shy]], { look: [0.05, 0.25 - 0.6 * ramp(b.t, 1.2, 1.8)], head: [0, 0.1 * Math.sin(b.t * 2), 0] }) }), put: (b) => after(b) },
];
const L1: Shot[] = [
  windy({ cam: glide([0.2, 1.9, 10.6], [-0.2, 1.8, 9.0], [-0.5, 1.7, 1.6], undefined, { range: 2.4 }), act: (b) => ({ bobo: GW(b, walk(b.t, [[-0.4, 3.0, 1.0], [1.1, -0.6, 1.9]], 0.46, 0.1), 0.45, "excited", [[0, "idle"], [0.95, "wave"]]) }) }, 0.5),
  windy({ from: (at) => at("bobo") - 0.08, cam: cu(-0.5, 1.5, 1.9, 5.6, -0.5), act: (b) => ({ bobo: A(b, -0.6, 1.9, 0, "excited", [[0, "proud"], [1.1, "open"], [2.0, "pointUp"]], { look: [0, 0], up: jump(b.t, 0.1, 0.12, 0.35) }) }) }, 0.5),
  windy({ from: (at) => at("are") - 0.08, cam: cu(-0.5, 1.6, 1.9, 7.6, 0.8), act: (b) => ({ bobo: A(b, -0.6, 1.9, 0.1, "excited", [[0, "point"], [w(b, "let's") - 0.1, "cheer"]], { look: [0, 0], up: hops(b.t, w(b, "let's"), 2, 0.3) }) }), fx: (b, p) => stars(b, p, w(b, "let's"), [-0.6, 2.2, 1.6]) }, 0.5),
];
const L2: Shot[] = [
  windy({ cam: cu(-0.3, 1.55, 1.9, 6.4, 0.6), act: (b) => ({ bobo: A(b, -0.6, 1.9, 0.1, "happy", [[0, "open"], [1.3, "pointUp"], [2.2, "open"]], { look: [0, 0] }) }) }, 0.5),
  windy({ from: (at) => at("little") - 0.1, cam: glide([0.9, 1.5, 8.6], [0.5, 1.45, 7.4], [0.2, 1.35, 1.6], undefined, { range: 1.8 }), act: (b) => { const k = walk(b.t, [[0, 3.6, 1.1], [1.1, 1.05, 1.8]], 0.38, -0.05); return { bobo: A(b, -1.0, 1.7, 0.45, "excited", [[0, "pointL"], [0.6, "open"]], { look: [0.7, -0.15] }), munnu: GW(b, k, 0.5, [[0, "happy"], [1.1, "excited"]], [[0, "idle"], [1.15, "wave"]], { up: hops(b.t, 0, 3, 0.14, 0.36) + jump(b.t, 1.35, 0.25) }) }; } }, 0.5),
];
const L3: Shot = windy({ cam: glide([-7.5, 4.6, 14.5], [-0.5, 2.9, 13.6], [-1.5, 2.6, -2], [0.6, 2.4, -2], far), act: () => ({}) }, 0.8);
const L4: Shot[] = [
  windy({ cam: glide([-2.6, 1.7, 7.6], [-3.4, 1.9, 7.0], [-4.3, 4.1, -2], undefined, { range: 5, blur: 0.003 }), act: () => ({}), dim: (b) => 0.3 + 0.2 * ramp(b.t, 0.5, 2) }, 1),
  windy({ from: (at) => at("and") - 0.05, cam: glide([3.4, 1.5, 8.4], [4.4, 1.9, 9.2], [4.3, 3.0, -3], [4.6, 3.3, -3], { range: 6, blur: 0.003 }), act: () => ({}), dim: (b) => 0.5 + 0.35 * ramp(b.t, 0, 2.2) }, 1),
];
// ---------- Hansa's egg
const L5: Shot[] = [
  { cam: kg([-3.0, 1.9, 4.6], [-3.5, 1.85, 2.8], [-4.9, 1.6, -3.3], undefined, { range: 2.4, blur: 0.004 }), act: () => ({}), put: (b) => ({ ...before({ basket: away, egg: away }), door: put(DOOR, { k: 0.012 * Math.max(0, Math.sin(b.t * 17)) * (b.t < 1.4 ? 1 : 0) }) }) },
  { from: (at) => at("who") - 0.1, cam: kg([-1.6, 1.9, 7.6], [-1.9, 1.85, 6.6], [-2.0, 1.6, 0.2], undefined, { range: 2 }), act: (b) => ({ bobo: K(b, -2.9, 0.4, -0.7, "surprised", [[0, "idle"], [0.4, "open"]], { look: [-0.8, 0.1] }), granny: K(b, -1.1, 0, -0.6, "surprised", "hold", { look: [-0.7, 0] }) }), put: () => before({ basket: away, egg: away }) },
];
const hin = (b: Beat, o: ToonState = {}) => KW(b, walk(b.t, [[0.15, -4.95, -2.9], [1.7, -4.0, -0.9]], 0.34, 0.35), 0.1, "happy", "hold", o);
const L6: Shot = { cam: kg([-3.1, 1.9, 6.8], [-3.3, 1.8, 5.2], [-4.2, 1.45, -1.8], undefined, { range: 3, blur: 0.005 }), act: (b) => ({ hansa: hin(b) }), put: (b) => ({ ...before(), ...nestIn(hin(b), 0.95, 0.42, 0.66), door: put(DOOR, { k: ramp(b.t, 0, 0.6) * 0.95 }) }), fx: (b, p) => wind(b, p, 0.3) };
const L7: Shot = { cam: kg([-3.3, 2.0, 4.6], [-3.4, 1.9, 3.7], [-3.85, 1.0, -0.5], undefined, { range: 1.3, blur: 0.008 }), act: (b) => ({ hansa: K(b, -4.45, -0.9, 0.7, "happy", "hold", { look: [0.4, -0.7], head: [0.2, 0, 0] }) }), put: (b) => ({ ...before(), ...nest(-3.6, 0, -0.35, 0.1, 0.03 * Math.sin(b.t * 3)) }), fx: (b, p) => stars(b, p, w(b, "one"), [-3.6, Y + 1.1, -0.2], 16) };
const trio = (b: Beat, o: Cast = {}): Cast => ({ hansa: K(b, -4.1, -0.3, 0.6), granny: K(b, -1.6, -0.2, -0.6, "happy", "hold"), ...o });
const low = () => ({ ...before(), ...nest(-2.95, 0, 0.1) });
const L8: Shot[] = [
  { cam: kc(-4.0, 1.45, -0.2, 5.2, 0.9), act: (b) => trio(b, { hansa: K(b, -4.1, -0.3, 0.45, [[0, "happy"], [0.8, "worried"]], [[0, "open"], [1.4, "hold"]], { look: [0.5, 0.1] }) }), put: low },
  { from: (at) => at("may") - 0.08, cam: kg([-2.4, 1.9, 8.2], [-2.6, 1.8, 7.2], [-2.8, 1.45, -0.1], undefined, { range: 2 }), act: (b) => trio(b, { hansa: K(b, -4.1, -0.3, 0.7, "thinking", "open", { look: [0.6, 0.1] }), granny: K(b, -1.6, -0.2, -0.65, "happy", [[0, "idle"], [0.5, "hold"]], { look: [-0.5, -0.2] }) }), put: low },
];
const L9: Shot = { cam: kc(-1.7, 1.85, -0.1, 5.4, -0.6), act: (b) => ({ granny: K(b, -1.6, -0.2, -0.35, "happy", [[0, "open"], [1.3, "proud"], [1.9, "open"]], { look: [-0.3, 0] }) }), put: low };
const L10: Shot[] = [
  { cam: kc(-4.0, 1.5, -0.2, 5.4, 0.5), act: (b) => ({ hansa: K(b, -4.1, -0.3, 0.4, "excited", [[0, "open"], [1.1, "wave"]], { look: [0.4, 0], up: jump(b.t, 0.1, 0.15, 0.4) }) }), put: low },
  windy({ from: (at) => at("i'll", 2) - 0.1, cam: ({ t }) => ({ pos: [1.5 - t * 0.6, 2.3, 11.5], at: [1.9 - t * 1.5, 3.6, -0.5], range: 4, blur: 0.005 }), act: (b) => ({ hansa: A(b, 3.0 - b.t * 1.9, -0.4, -1.1, "excited", "fly", { up: 2.0 + b.t * 0.55 + 0.12 * Math.sin(b.t * 9), flap: 1, pitch: 0.25 }) }) }),
];
const L11: Shot = { cam: kg([0.6, 2.0, 5.6], [0.5, 1.8, 4.6], [0.6, 1.1, -1.6], undefined, { range: 1.8 }), act: (b) => { const q = ramp(b.t, 0.35, 1.3); return { bobo: K(b, -0.2, -1.25, 1.1, "happy", [[0, carry], [0.4, pose([0.1, -0.7, 0.75], [0.1, -0.7, 0.75], { lean: 0.4, crouch: 0.14 })], [1.6, "hold"]], { look: [0.3, -0.6], head: [0.1 * q, 0, 0] }) }; }, put: (b) => { const q = ramp(b.t, 0.35, 1.3); return { ...before(), ...nest(lerp(0.7, NEST[0], q), lerp(0.75, 0, q), lerp(-1.25, NEST[2], q), 0.2) }; } };
// ---------- Munnu
const L12: Shot = { cam: kg([-1.1, 1.6, 7.4], [-0.9, 1.5, 6.2], [-1.4, 1.25, 0.2], [-0.8, 1.25, 0], { range: 2 }), act: (b) => ({ munnu: KW(b, walk(b.t, [[0, -4.2, 0.4], [1.9, -1.35, 0.1]], 0.36, 0.25), -0.5, [[0, "happy"], [1.9, "excited"]], [[0, "idle"], [1.95, "wave"]], { up: hops(b.t, 0.1, 4, 0.1, 0.42) }), bobo: K(b, -0.05, -0.7, -0.6, "excited", [[0, "idle"], [0.7, "wave"]], { look: [-0.7, -0.1] }) }), put: () => before() };
const L13: Shot[] = [
  { cam: kg([1.7, 1.6, 3.4], [1.6, 1.5, 2.7], [0.75, 1.0, -1.7], undefined, { range: 1.4, blur: 0.007 }), act: (b) => ({ munnu: M(b, 0.3, -1.45, 0.85, "surprised", [[0, cheeks], [0.9, "open"]], { look: [0.4, -0.5], head: [0.12, 0, 0], up: jump(b.t, 0.05, 0.2, 0.4) }) }), put: () => before() },
  { from: (at) => at("is") - 0.08, cam: kg([0.3, 2.0, 4.0], [0.2, 1.9, 3.3], [0.25, 1.15, -1.7], undefined, { range: 1.4 }), act: (b) => ({ munnu: M(b, 0.25, -1.35, 0.25, "thinking", [[0, "think"], [0.9, "pointL"]], { look: [0.3, 0.3], head: [-0.05, 0, 0.1 * Math.sin(b.t * 2.5)] }), bobo: K(b, -1.3, -1.1, 0.7, "happy", "idle", { look: [0.6, -0.2] }) }), put: () => before() },
];
const L14: Shot = { cam: kg([-0.4, 1.8, 5.2], [-0.5, 1.7, 4.4], [-0.55, 1.4, -1.1], undefined, { range: 1.6 }), act: (b) => ({ bobo: K(b, -1.3, -1.0, 0.45, "excited", [[0, "cheer"], [0.6, "open"], [1.5, "pointUp"]], { look: [0.5, -0.1], up: jump(b.t, 0, 0.2, 0.4) }), munnu: M(b, 0.25, -1.3, -0.5, [[0, "happy"], [1.3, "excited"]], [[0, "idle"], [1.4, "cheer"]], { look: [-0.5, 0.2], up: hops(b.t, 1.5, 2, 0.14) }) }), put: () => before() };
const L15: Shot = { cam: kg([2.5, 1.35, 1.5], [2.3, 1.25, 1.0], [0.85, 0.85, -1.75], undefined, { range: 1.2, blur: 0.008 }), act: (b) => ({ munnu: M(b, 0.35, -1.5, 1.0, "happy", [[0, pose([0.2, -0.75, 0.6], [0.3, -0.6, 0.7], { lean: 0.35, crouch: 0.1 })], [1.5, pose([0.2, -0.75, 0.6], [0.7, 0.3, 0.5], { lean: 0.25, crouch: 0.08, wave: 1 })]], { look: [0.3, -0.5], head: [0.1, 0, 0] }) }), put: (b) => ({ ...before(), ...nest(NEST[0], 0, NEST[2], 0, 0.02 * Math.sin(b.t * 4)) }), fx: (b, p) => stars(b, p, w(b, "munnu"), [1.0, Y + 1.0, -1.7], 10, "heart") };
// ---------- the rain, and a promise
const L16: Shot[] = [
  { cam: kg([-1.6, 2.5, 2.9], [-1.7, 2.5, 1.9], [-1.9, 2.5, -3.3], undefined, { range: 2.5, blur: 0.004 }), act: () => ({}), put: (b) => ({ ...before(), window: put(WIN, { k: 0.02 + 0.02 * Math.sin(b.t * 9) }) }) },
  windy({ from: (at) => at("plip") - 0.1, time: "eve", dim: () => 0.3, cam: glide([0.9, 1.7, 6.0], [0.5, 1.7, 5.2], [0.3, 1.6, -3.2], undefined, { range: 2.4 }), act: () => ({}), fx: (b, p) => rain(b, p, 0.45) }, 0.7),
];
const L17: Shot[] = [
  { cam: kc(-2.6, 1.85, 0.1, 5.0, 0.5), act: (b) => ({ granny: K(b, -2.7, 0, 0.15, "surprised", [[0, cheeks], [1.0, "open"]], { look: [-0.5, 0.2], up: jump(b.t, 0, 0.12, 0.35) }) }), put: () => before() },
  { from: (at) => at("bobo") - 0.08, cam: kg([-2.2, 2.0, 7.8], [-2.5, 1.9, 7.0], [-2.6, 1.55, -0.4], undefined, { range: 2.4 }), act: (b) => ({ granny: KW(b, walk(b.t, [[0.5, -3.0, 0], [2.6, -4.7, -1.8]], 0.46), 0.7, "worried", [[0, "wave"], [0.9, "idle"]]), bobo: K(b, -1.1, 0.1, -0.5, "surprised", [[0, "idle"], [0.5, "pointUp"]], { look: [-0.6, 0.1], up: jump(b.t, 0.4, 0.18, 0.4) }) }), put: (b) => ({ ...before(), door: put(DOOR, { k: ramp(b.t, 0.8, 1.6) * 0.9 }) }) },
];
const L18: Shot[] = [
  { cam: kg([0.0, 1.8, 5.6], [-0.1, 1.7, 4.7], [-0.3, 1.35, -0.9], undefined, { range: 1.7 }), act: (b) => ({ bobo: K(b, -1.15, -0.8, 0.75, [[0, "worried"], [0.8, "happy"]], [[0, "open"], [0.9, "point"]], { look: [0.5, -0.25] }), munnu: M(b, 0.5, -1.0, -0.55, "happy", "idle", { look: [-0.4, 0.3] }) }), put: () => before() },
  { from: (at) => at("we'll") - 0.08, cam: kc(-1.15, 1.55, -0.7, 4.8, -0.5), act: (b) => ({ bobo: K(b, -1.15, -0.8, 0.1, "happy", [[0, "pointL"], [0.9, "open"]], { look: [0.5, 0] }) }), put: () => before() },
];
const L19: Shot[] = [
  { cam: kc(0.45, 1.25, -0.9, 4.3, 0.5), act: (b) => ({ munnu: M(b, 0.4, -1.0, -0.1, "happy", [[0, heart], [1.0, "proud"]], { look: [-0.3, 0.3], up: jump(b.t, 0.05, 0.12, 0.35) }) }), put: () => before() },
  { from: (at) => at("i") + 0.9, cam: kg([1.6, 1.5, 3.6], [1.4, 1.4, 2.8], [0.75, 1.05, -1.5], undefined, { range: 1.4 }), act: (b) => ({ munnu: M(b, 0.3, -1.3, 0.35, "excited", [[0, "open"], [0.8, heart]], { look: [0, 0.1], head: [0, 0.16 * Math.sin(b.t * 5) * (1 - ramp(b.t, 1.3, 1.6)), 0] }) }), put: () => before() },
];
const sing = (b: Beat, f: FK = "happy", yaw = 0.25, o: ToonState = {}) => M(b, 0.15, -1.35, yaw, f, pose([0.3, -0.7, 0.45], [0.5, -0.62, 0.45]), { sit: 1, roll: 0.07 * Math.sin(b.gt * 2.2), head: [-0.04, 0, 0.1 * Math.sin(b.gt * 2.2)], ...o });
const notes = (b: Beat, p: Parameters<NonNullable<Shot["fx"]>>[1]) => { for (let i = 0; i < 4; i++) p.burst((b.t + i * 0.45) % 1.8, { at: [0.5, Y + 1.5, -1.3], n: 2, kind: i % 2 ? "heart" : "star", color: ["#ffd35c", "#ff9ad5", "#9ee7ff"], size: 0.06, speed: 0.5, up: 1.1, g: 0.3, life: 1.5, seed: i * 7, glow: 1.3 }); };
const L20: Shot = { cam: kg([0.0, 2.1, 7.4], [0.3, 1.7, 5.4], [0.5, 1.25, -1.5], undefined, { range: 2.4, blur: 0.005 }), act: (b) => ({ munnu: sing(b) }), put: (b) => ({ ...before(), ...nest(NEST[0], 0, NEST[2], 0, 0.03 * Math.sin(b.gt * 2.2)) }), fx: notes };
const L21: Shot = { cam: kg([1.0, 1.25, 2.7], [0.9, 1.15, 2.1], [0.55, 0.95, -1.5], undefined, { range: 1.2, blur: 0.008 }), act: (b) => ({ munnu: sing(b, [[0, "happy"], [1.5, "joy"]], 0.35, { look: [0.5, -0.3] }) }), put: (b) => ({ ...before(), ...nest(NEST[0], 0, NEST[2], 0, 0.03 * Math.sin(b.gt * 2.2)) }), fx: notes };
// ---------- the wind
const L22: Shot = windy({ time: "eve", dim: () => 0.4, cam: glide([-3.2, 2.2, 12.2], [-1.0, 2.4, 11.0], [-0.6, 2.9, -2.5], [0.4, 2.8, -2.5], far), act: () => ({}), fx: (b, p) => { rain(b, p, 0.9); p.gust(b.gt + 3, { at: [0, 4, 1.5], w: 13, h: 3, n: 24, leaves: 24, speed: 9 }); } }, 1.25);
const open = (b: Beat, t: number): Put => put(WIN, { k: 1.15 * smooth((b.t - t) / 0.22) + 0.12 * Math.exp(-Math.max(0, b.t - t) * 3) * Math.sin(Math.max(0, b.t - t) * 16) });
const L23: Shot = { cam: ({ t, d }) => { const s = 0.05 * Math.exp(-Math.max(0, t - 0.15) * 2.5) * Math.sin(t * 40); return { pos: [-1.5 + s, Y + 2.3 + s, lerp(3.6, 2.6, smooth(t / d))], at: [-1.9, Y + 2.35, -3.3], range: 3, blur: 0.004 }; }, act: () => ({}), put: (b) => ({ ...before(), window: open(b, 0.1) }), fx: (b, p) => p.gust(b.gt, { at: [-1.7, Y + 2.3, -1.2], w: 6, h: 2.2, n: 18, leaves: 16, speed: 8, k: ramp(b.t, 0.1, 0.4) }) };
const blown = (b: Beat): Puts => ({ ...before(), window: put(WIN, { k: 1.05 + 0.1 * Math.sin(b.gt * 2) }) });
const L24: Shot[] = [
  { cam: kg([-0.6, 2.2, 3.2], [-0.9, 2.3, 2.8], [-1.9, 2.4, -3.2], undefined, { range: 3, blur: 0.004 }), act: () => ({}), put: blown, fx: (b, p) => wind(b, p) },
  { from: (at) => at("the", 2) - 0.08, cam: kg([2.9, 2.9, 0.9], [2.7, 2.9, 0.4], [2.5, 2.95, -3.1], undefined, { range: 1.6 }), act: () => ({}), put: (b) => ({ ...blown(b), shelf: put(SHELF, { k: 1 }) }), fx: (b, p) => wind(b, p, 0.6) },
];
/** The jam pot rocking on the shelf; e = how near the edge. */
const rock = (b: Beat, a = 1, e = 0): Puts => { const q = Math.sin(b.gt * 6.2); return { ...blown(b), shelf: put(SHELF, { k: 0.5 }), pot: put([POT[0] + 0.05 * q * a, POT[1] + 0.03 * Math.abs(q) * a, POT[2] + 0.16 * e], { roll: -0.17 * q * a, pitch: 0.1 * e }) }; };
const L25: Shot = { cam: kg([0.2, 1.1, 2.2], [0.5, 1.3, 0.9], [1.1, 2.9, -3.0], undefined, { range: 2, blur: 0.005 }), act: () => ({}), put: (b) => rock(b, ramp(b.t, w(b, "big") - 0.4, w(b, "wobble"))), fx: (b, p) => wind(b, p, 0.7) };
const L26: Shot = { cam: kg([1.3, 2.75, 0.2], [1.2, 2.85, -0.7], [1.1, 3.05, -3.0], undefined, { range: 1.2, blur: 0.007 }), act: () => ({}), put: (b) => rock(b, 1.25, b.t / b.d), fx: (b, p) => { for (let i = 0; i < 4; i++) p.burst(b.t - i * 0.5 - 0.2, { at: [1.1, Y + 3.45, -2.9], n: 3, color: "#e8275f", size: 0.035, speed: 0.5, up: 0.9, g: 6, life: 0.8, seed: i }); } };
const L27: Shot[] = [
  { cam: kc(0.15, 1.1, -1.2, 4.0, -0.4), act: (b) => ({ munnu: sing(b, [[0, "happy"], [0.35, "surprised"]], 0.2, { roll: 0, head: [-0.34, 0.2, 0], look: [0.35, 0.95] }) }), put: (b) => rock(b, 1, 1) },
  { from: (at) => at("the") - 0.08, cam: kg([0.3, 1.5, 4.6], [0.4, 1.6, 4.0], [0.85, 1.75, -2.5], undefined, { range: 3, blur: 0.004 }), act: (b) => ({ munnu: M(b, -0.1, -1.5, 0.7, "surprised", [[0, "open"], [0.7, "pointUp"]], { head: [-0.3, 0.1, 0], look: [0.3, 0.9], up: jump(b.t, 0.05, 0.25, 0.4) }) }), put: (b) => rock(b, 1.1, 1) },
];
const L28: Shot = { cam: kg([2.2, 1.4, 1.9], [2.0, 1.3, 1.2], [0.8, 1.05, -1.8], undefined, { range: 1.3 }), act: (b) => ({ munnu: M(b, 0.3, -1.6, 0.8, [[0, "surprised"], [1.0, "angry"]], [[0, cheeks], [0.8, arms]], { look: [0.3, -0.2], up: jump(b.t, 0, 0.15, 0.35) }) }), put: (b) => rock(b, 1.2, 1) };
const shove = (b: Beat, t0: number, t1: number) => { const q = clamp((b.t - t0) / (t1 - t0)); const x = lerp(NEST[0], MOVED[0], smooth(q)); const s = Math.sin(b.t * 17) * (q < 1 ? 1 : 0); return { x, s, q }; };
const L29: Shot[] = [
  { cam: kg([1.0, 1.5, 4.0], [1.5, 1.4, 3.6], [1.0, 1.1, -1.8], undefined, { range: 1.8 }), act: (b) => { const k = shove(b, 0.2, 5); return { munnu: M(b, k.x - 0.82, -1.75, 1.45, "angry", pose([0.1, -0.25, 1], [0.1, -0.25, 1], { lean: 0.45 + 0.03 * k.s, hx: -0.25, crouch: 0.08 }), { phase: b.t * 9, stepAmt: 0.7, stride: 0.3 }) }; }, put: (b) => { const k = shove(b, 0.2, 5); return { ...rock(b, 1.3, 1), ...nest(k.x, 0, NEST[2] + 0.1, 0, 0.03 * k.s) }; } },
  { from: (at) => at("push") - 0.1, cam: kg([2.9, 1.3, 2.8], [3.1, 1.3, 2.6], [1.9, 1.05, -1.8], undefined, { range: 1.5 }), act: (b) => { const k = shove(b, 0, 0.9); return { munnu: M(b, lerp(NEST[0], MOVED[0], 0.3 + 0.7 * smooth(k.q)) - 0.82, -1.75, 1.3, [[0, "angry"], [0.95, "worried"]], [[0, pose([0.1, -0.25, 1], [0.1, -0.25, 1], { lean: 0.5, hx: -0.25, crouch: 0.1 })], [0.95, "idle"]], { phase: b.t * 11, stepAmt: k.q < 1 ? 0.8 : 0, stride: 0.34 }) }; }, put: (b) => { const k = shove(b, 0, 0.9); return { ...rock(b, 1.4, 1), ...nest(lerp(NEST[0], MOVED[0], 0.3 + 0.7 * smooth(k.q)), 0, NEST[2] + 0.1) }; }, fx: (b, p) => p.burst(b.t - 0.1, { at: [1.6, Y + 0.1, -1.5], n: 14, color: ["#e9dcc0", "#cfc2a2"], size: 0.045, speed: 1.2, up: 0.8, g: 2.5, life: 0.7 }) },
];
const mid = (b: Beat): Puts => ({ ...after(b), ...nest(MOVED[0], 0, MOVED[2]), ...{ hat: put(HAT, { yaw: 0.3 }), scarf: away, prints: away } });
const L30: Shot = { cam: ({ t, d }) => { return { pos: [1.5, Y + 1.9, lerp(5.6, 4.9, smooth(t / d))], at: [1.35, Y + 1.5, -2], range: 3, blur: 0.004 }; }, act: (b) => { const s = w(b, "splat"); const hit = b.t > s; return { munnu: M(b, 1.78, -1.55, hit ? 0.2 : -0.5, [[0, "surprised"], [s + 0.9, "worried"]], [[0, "idle"], [0.3, "cover"], [s, "cheer"], [s + 0.8, "open"]], { jam: hit ? 1 : 0, look: [-0.5, hit ? -0.2 : 0.9], head: hit ? [0, 0, 0] : [-0.3, 0, 0], up: jump(b.t, s, 0.35, 0.45) }) }; },
  put: (b) => { const s = w(b, "splat"), q = clamp((b.t - s + 0.5) / 0.5), g = q * q; const P0 = rock(b, 1.5, 1).pot as Put; const k = smooth((b.t - s) / 0.25); return { ...blown(b), ...nest(MOVED[0], 0, MOVED[2]), pot: q <= 0 ? P0 : put([lerp(1.1, 0.55, q), lerp(POT[1], 0.3, g) + (q >= 1 ? 0.25 * Math.abs(Math.sin(Math.min(1, (b.t - s) / 0.35) * Math.PI)) : 0), lerp(-2.84, -1.95, q)], { roll: lerp(0, 1.5, q), yaw: 0.5 * q }), splat: k > 0 ? put(SPLAT, { scale: 1, k }) : away, splat2: k > 0 ? put([0.1, 0.025, -0.85], { scale: 0.3, k }) : away, chair: put(CHAIR, { yaw: -0.25, k }) }; }, fx: (b, p) => { jamBurst(b, p, w(b, "splat"), [1.0, Y + 0.4, -1.7]); jamBurst(b, p, w(b, "splat") + 0.06, [1.3, Y + 0.5, -1.5], 50, 1.25); } };
const L31: Shot[] = [
  { cam: kg([1.2, 1.9, 1.7], [1.1, 1.6, 1.3], [1.0, 0.25, -1.6], undefined, { range: 1.6, blur: 0.006 }), act: () => ({}), put: mid },
  { from: (at) => at("jam", 2) - 0.08, cam: kg([2.9, 1.5, 1.5], [3.0, 1.4, 1.0], [3.35, 0.95, -2.4], undefined, { range: 1.4 }), act: () => ({}), put: mid },
  { from: (at) => at("jam", 3) - 0.08, cam: kc(1.75, 1.25, -1.3, 3.5, 0.3, { range: 1 }), act: (b) => ({ munnu: M(b, 1.78, -1.4, 0.05, [[0, "surprised"], [0.9, "happy"]], "idle", { jam: 1, look: [0.0 + 0.1 * Math.sin(b.t * 8), -0.75], head: [0.05, 0, 0.12 * Math.sin(b.t * 4)] }) }), put: mid },
];
const L32: Shot = { cam: kg([2.9, 1.7, 2.2], [2.7, 1.5, 1.4], [2.3, 0.95, -1.7], undefined, { range: 1.4 }), act: (b) => ({ munnu: M(b, 1.62, -1.55, 0.95, [[0, "worried"], [1.2, "happy"]], [[0, arms], [1.3, "hold"]], { jam: 1, look: [0.4, -0.5], head: [0.1, 0, 0] }) }), put: mid, fx: (b, p) => stars(b, p, w(b, "safe"), [2.55, Y + 1.0, -1.6], 20) };
const L33: Shot[] = [
  { cam: kc(1.75, 1.3, -1.1, 4.2, 0.5), act: (b) => ({ munnu: M(b, 1.7, -1.2, 0.15, [[0, "joy"], [0.8, "worried"]], [[0, pose([0.3, -0.85, 0.15], [0.1, 0.55, 0.65])], [0.8, cross]], { jam: 1, roll: b.t > 0.9 ? 0.02 * Math.sin(b.t * 38) : 0, look: [-0.4, 0] }) }), put: mid, fx: (b, p) => wind(b, p, 0.7) },
  { from: (at) => at("you") - 0.08, cam: kg([2.8, 1.3, 1.6], [2.6, 1.2, 1.1], [2.15, 0.95, -1.7], undefined, { range: 1.3 }), act: (b) => ({ munnu: M(b, 1.62, -1.6, 0.95, "thinking", [[0, "think"], [0.9, "open"]], { jam: 1, look: [0.4, -0.3] }) }), put: mid },
];
const L34: Shot[] = [
  { cam: kg([4.0, 1.9, 4.0], [4.1, 1.8, 3.2], [4.5, 0.95, -1.8], undefined, { range: 2.2, blur: 0.005 }), act: (b) => ({ munnu: KW(b, walk(b.t, [[0.2, 2.3, -0.8], [1.7, 3.5, -0.7]], 0.34, 0.9), -0.7, [[0, "thinking"], [1.5, "excited"]], [[0, "idle"], [1.7, "open"]], { jam: 1, look: [0.5, -0.4] }) }), put: mid },
  { from: (at) => at("granny's") - 0.08, cam: kg([4.5, 1.9, 1.9], [4.4, 1.5, 1.2], [4.35, 0.4, -1.2], undefined, { range: 1.3, blur: 0.007 }), act: () => ({}), put: mid, fx: (b, p) => stars(b, p, 0.5, [4.35, Y + 0.8, -1.0], 12) },
];
const tuckPose = pose([0.12, -0.55, 0.85], [0.12, -0.55, 0.85], { lean: 0.42, crouch: 0.12 });
const empty = (b: Beat, o: Puts = {}): Puts => ({ ...after(b), ...o });
const stand = { basket: put(MOVED, { scale: 1.05 }), prints: away };
const L35: Shot[] = [
  { cam: kg([4.2, 1.7, 2.9], [4.2, 1.5, 2.2], [3.95, 0.9, -1.1], undefined, { range: 1.3 }), act: (b) => ({ munnu: M(b, 3.5, -0.95, 1.15, "happy", tuckPose, { jam: 1, look: [0.2, -0.6] }) }), put: (b) => { const q = smooth((b.t - 0.15) / 0.9); return empty(b, { ...stand, scarf: away, egg: put([lerp(3.95, HAT[0], q), lerp(0.95, 0.28, q), lerp(-0.95, HAT[2], q)], { scale: 1.25 }) }); } },
  { from: (at) => at("with") - 0.08, cam: kg([4.5, 1.7, 1.5], [4.4, 1.45, 1.0], [4.15, 0.65, -1.15], undefined, { range: 1.2, blur: 0.007 }), act: (b) => ({ munnu: J(b, 3.5, -0.95, 1.1, "happy", tuckPose, { look: [0.2, -0.6], roll: 0.03 * Math.sin(b.t * 6) }) }), put: (b) => { const q = smooth((b.t - 0.1) / 0.7); return empty(b, { ...stand, scarf: put([lerp(3.9, HAT[0], q), lerp(0.55, 0, q), lerp(-1.0, HAT[2], q)], { yaw: 0.3 }) }); } },
];
const L36: Shot = { cam: kg([3.3, 1.4, 3.1], [3.4, 1.3, 2.4], [3.85, 1.0, -1.0], undefined, { range: 1.3 }), act: (b) => ({ munnu: J(b, 3.4, -0.85, 0.4, [[0, "happy"], [1.3, "joy"]], [[0, "proud"], [0.9, "hold"]], { look: [0.3, -0.1] }) }), put: (b) => empty(b, { basket: stand.basket }), fx: (b, p) => stars(b, p, w(b, "snug"), [4.3, Y + 1.0, -1.0], 14, "heart") };
// ---------- Bobo sees the mess
const bin = (b: Beat) => KW(b, walk(b.t, [[0.5, -4.9, -2.7], [1.9, -3.7, -0.7]], 0.46, 0.5), 0.1, "happy", carry);
const L37: Shot = { cam: kg([-2.7, 1.9, 6.4], [-3.0, 1.8, 5.2], [-4.1, 1.5, -1.6], undefined, { range: 3, blur: 0.005 }), act: (b): Cast => (b.t > 0.35 ? { bobo: bin(b) } : {}), put: (b) => empty(b, { door: put(DOOR, { k: 0.95 * ramp(b.t, 0, 1.0) }), ...(b.t > 0.35 ? { wash: inArms(bin(b), 1, 0.42, 0.78) } : {}) }) };
const shock = (b: Beat, x = -1.6) => K(b, x, 0.1, 0.5, "surprised", [[0, "idle"], [0.15, cheeks]], { look: [0.6, -0.35], up: jump(b.t, 0.05, 0.15, 0.35) });
const washDown = { wash: put([-3.3, 0, 0.2], { yaw: 0.4 }) };
const L38: Shot[] = [
  { cam: kg([-0.6, 2.1, 3.4], [0.1, 1.8, 2.4], [0.9, 0.3, -1.7], undefined, { range: 2, blur: 0.005 }), act: () => ({}), put: (b) => empty(b) },
  { from: (at) => at("he", 2) - 0.08, cam: kc(-1.55, 1.55, 0.2, 4.8, 0.6), act: (b) => ({ bobo: shock(b) }), put: (b) => empty(b, washDown) },
];
const L39: Shot[] = [
  { cam: kg([-0.3, 1.9, 5.2], [0.0, 1.8, 4.4], [0.4, 1.3, -0.7], undefined, { range: 3, blur: 0.004 }), act: (b) => ({ bobo: KW(b, walk(b.t, [[0, -1.6, 0.1], [0.9, -0.7, -0.2]], 0.42, 0.7), -0.75, "worried", "idle", { look: [0.6, -0.3] }) }), put: (b) => empty(b, washDown) },
  { from: (at) => at("it") - 0.1, cam: kg([2.2, 1.5, 1.4], [2.35, 1.25, 0.5], [2.5, 0.45, -2.1], undefined, { range: 1.2, blur: 0.007 }), act: () => ({}), put: (b) => empty(b, { basket: put([MOVED[0] - 0.05, 0.5, MOVED[2] - 0.55], { pitch: 1.2 + 0.03 * Math.sin(b.t * 2), yaw: -0.15, scale: 1.05 }) }) },
];
// the two of them, either side of the jam
const Bb: [number, number] = [-1.1, -0.1], Mm: [number, number] = [0.95, -0.45];
const L40: Shot[] = [
  { cam: kg([-0.1, 1.9, 6.2], [0.0, 1.8, 5.4], [0.0, 1.4, -0.5], undefined, { range: 2 }), act: (b) => ({ bobo: K(b, ...Bb, 0.75, [[0, "surprised"], [0.7, "angry"]], [[0, "open"], [0.7, "point"]], { look: [0.5, -0.2], up: jump(b.t, 0, 0.12, 0.3) }), munnu: J(b, ...Mm, -0.5, [[0, "happy"], [0.5, "surprised"]], [[0, "wave"], [0.5, "idle"]], { look: [-0.4, 0.3] }) }), put: (b) => empty(b, washDown) },
  { from: (at) => at("eat") - 0.1, cam: kc(-1.0, 1.55, 0, 4.4, 0.8), act: (b) => ({ bobo: K(b, ...Bb, 0.4, "angry", [[0, "point"], [0.9, "proud"]], { look: [0.4, -0.2] }) }), put: (b) => empty(b, washDown) },
];
const L41: Shot = { cam: kc(0.95, 1.3, -0.4, 4.2, -0.6), act: (b) => ({ munnu: J(b, ...Mm, -0.25, "worried", [[0, "open"], [0.9, "shrug"]], { look: [-0.35, 0.3], head: [0, 0.14 * Math.sin(b.t * 7) * (1 - ramp(b.t, 0.8, 1)), 0] }) }), put: (b) => empty(b) };
const L42: Shot[] = [
  { cam: kg([0.9, 2.0, 4.0], [0.5, 1.9, 3.6], [-0.6, 1.5, -0.3], undefined, { range: 1.8 }), act: (b) => ({ bobo: K(b, ...Bb, 0.5, "worried", [[0, "open"], [0.9, "shrug"]], { look: [0.4, -0.2] }) }), put: (b) => empty(b, washDown) },
  { from: (at) => at("you") - 0.08, cam: kc(-1.0, 1.55, 0, 4.2, -0.5), act: (b) => ({ bobo: K(b, ...Bb, 0.25, "angry", [[0, "point"], [1.0, cross]], { look: [0.35, -0.15] }) }), put: (b) => empty(b, washDown) },
];
const L43: Shot = { cam: kc(0.95, 1.25, -0.4, 3.9, 0.4, { range: 1.1 }), act: (b) => ({ munnu: J(b, ...Mm, -0.15, [[0, "worried"], [1.0, "sad"]], [[0, "open"], [1.1, shy]], { look: [-0.25, 0.3 - 0.7 * ramp(b.t, 1.0, 1.6)] }) }), put: (b) => empty(b) };
const L44: Shot = { cam: kg([0.1, 2.0, 7.2], [0.0, 1.95, 6.6], [0.0, 1.4, -0.4], undefined, { range: 2.4 }), act: (b) => ({ bobo: K(b, -1.5, 0, lerp(0.6, -0.55, smooth((b.t - 0.2) / 0.6)), "angry", [[0, "idle"], [0.3, cross]], { look: [-0.3, 0] }), munnu: J(b, 1.15, -0.45, -0.5, "sad", [[0, "open"], [0.8, "droop"]], { look: [-0.5, 0.1] }) }), put: (b) => empty(b, washDown) };
const L45: Shot = { cam: kc(0.95, 1.22, -0.4, 3.4, -0.25, { range: 0.9, blur: 0.009 }), act: (b) => ({ munnu: J(b, ...Mm, 0.0, "sad", shy, { look: [0, -0.35], blink: false }) }), put: (b) => empty(b), fx: (b, p) => tears(b, p, J(b, ...Mm, 0), 0.82, 0.4) };
// under the apple tree
const TX = -3.2, TZ = 0.1;
const sitT = (b: Beat, f: FK = "sad", p: PK = shy, o: ToonState = {}) => GJ(b, TX, TZ, 0.25, f, p, { sit: 1, ...o });
const L46: Shot[] = [
  { cam: kg([-1.6, 2.0, 6.8], [-2.2, 1.9, 6.2], [-2.6, 1.4, -0.8], [-3.4, 1.4, -1.4], { range: 3, blur: 0.005 }), act: (b) => ({ munnu: KW(b, walk(b.t, [[0, -2.0, -0.4], [2.2, -4.7, -2.5]], 0.28), 0.5, "sad", "droop", { jam: 1, bare: true, look: [0, -0.5] }) }), put: (b) => empty(b, { door: put(DOOR, { k: 0.95 }) }) },
  wet({ from: (at) => at("and") - 0.1, cam: glide([-1.2, 2.2, 10.8], [-1.9, 1.9, 8.8], [-2.8, 1.8, 0], undefined, { range: 3, blur: 0.005 }), act: (b) => ({ munnu: sitT(b) }) }),
];
// ---------- Granny looks closer
const gin = (b: Beat) => KW(b, walk(b.t, [[0, -4.8, -2.2], [1.6, -3.2, -0.3]], 0.44, 0.6), 0.1, [[0, "happy"], [1.3, "surprised"]], [[0, "hold"], [1.5, "open"]], { look: [0.6 * Math.sin(b.t * 2.5), -0.1] });
const L47: Shot = { cam: kg([-2.4, 2.1, 6.6], [-2.5, 2.0, 5.8], [-3.5, 1.65, -1.2], [-3.0, 1.65, -0.6], { range: 2.6 }), act: (b) => ({ granny: gin(b) }), put: (b) => empty(b, { door: put(DOOR, { k: 0.95 * (1 - ramp(b.t, 1.4, 2.2)) }) }) };
const Gg: [number, number] = [-2.9, -0.3], Bg: [number, number] = [-1.1, 0];
const L48: Shot[] = [
  { cam: kc(-2.8, 1.85, -0.2, 5.0, 0.5), act: (b) => ({ granny: K(b, ...Gg, 0.3, "thinking", [[0, "think"], [1.1, "open"]], { look: [0.5, -0.1] }) }), put: (b) => empty(b) },
  { from: (at) => at("did") - 0.08, cam: kg([-1.9, 1.9, 6.8], [-1.9, 1.85, 6.0], [-1.95, 1.55, -0.2], undefined, { range: 2 }), act: (b) => ({ granny: K(b, ...Gg, 0.75, "thinking", [[0, "open"], [1.1, "hold"]], { look: [0.5, -0.2] }), bobo: K(b, ...Bg, -0.45, [[0, "angry"], [0.8, "surprised"]], [[0, cross], [0.9, "idle"]], { look: [-0.5, 0.3] }) }), put: (b) => empty(b) },
];
const L49: Shot[] = [
  { cam: kc(-1.1, 1.5, 0.1, 4.4, -0.5), act: (b) => ({ bobo: K(b, ...Bg, -0.1, "worried", shy, { look: [-0.3, -0.3] }) }), put: (b) => empty(b) },
  { from: (at) => at("but") - 0.08, cam: kg([-1.2, 2.2, 6.2], [-0.8, 2.1, 5.4], [0.1, 1.2, -0.9], undefined, { range: 3, blur: 0.004 }), act: (b) => ({ bobo: K(b, ...Bg, 0.9, "worried", [[0, "point"], [0.8, "open"]], { look: [0.5, -0.3] }) }), put: (b) => empty(b) },
];
const L50: Shot = { cam: kc(-2.8, 1.9, -0.2, 4.8, -0.5), act: (b) => ({ granny: K(b, ...Gg, 0.2, "happy", [[0, "pointUp"], [1.5, "open"]], { look: [0.4, -0.15] }) }), put: (b) => empty(b) };
const det = (b: Beat, x: number, z: number, yaw: number, f: FK = "thinking", o: ToonState & { up?: number } = {}) => K(b, x, z, yaw, f, look, o);
const L51: Shot = { cam: kc(-0.95, 1.6, 0.3, 4.4, 0.5), act: (b) => { const t = w(b, "took"); return { bobo: K(b, -1.0, 0.2, 0.15, [[0, "thinking"], [t + 0.3, "excited"]], [[0, "think"], [t, look]], { look: [0.1, 0.05] }) }; }, put: (b) => { const t = w(b, "took"), q = smooth((b.t - t) / 0.4); const s = K(b, -1.0, 0.2, 0.15); const l = lensAt(s); return empty(b, q > 0 ? { lens: { ...l, y: l.y! - 0.9 * (1 - q), scale: 1.12 * (0.3 + 0.7 * q) } } : {}); }, fx: (b, p) => stars(b, p, w(b, "magnifying") + 0.1, [-0.7, Y + 1.9, 1.0], 10) };
const L52: Shot[] = [
  { cam: kg([-0.2, 2.0, 3.6], [-0.5, 2.1, 2.9], [-1.3, 2.05, -2.2], undefined, { range: 3.4, blur: 0.004 }), act: (b) => ({ bobo: det(b, -0.35, -1.5, -0.95, "surprised", { look: [-0.5, 0.4], head: [-0.1, 0, 0] }) }), put: (b) => empty(b, { lens: lensAt(det(b, -0.35, -1.5, -0.95)), window: put(WIN, { k: 1 }) }), fx: (b, p) => wind(b, p, 0.6) },
  { from: (at) => at("the", 2) - 0.08, cam: kg([-1.5, 2.3, 2.0], [-1.6, 2.35, 1.3], [-1.9, 2.4, -3.3], undefined, { range: 3, blur: 0.004 }), act: () => ({}), put: (b) => empty(b, { window: put(WIN, { k: 1.1 }) }), fx: (b, p) => p.gust(b.gt, { at: [-1.7, Y + 2.3, -1.4], w: 6, h: 2.2, n: 16, leaves: 14, speed: 8 }) },
];
const L53: Shot[] = [
  { cam: kg([0.4, 1.0, 1.9], [0.7, 0.9, 1.3], [0.75, 0.45, -1.9], undefined, { range: 1.5 }), act: () => ({}), put: (b) => empty(b) },
  { from: (at) => at("fell") - 0.08, cam: kg([0.7, 1.4, 4.0], [0.7, 1.5, 3.5], [0.9, 2.05, -2.2], undefined, { range: 3.4, blur: 0.004 }), act: (b) => ({ bobo: K(b, -0.45, -1.1, 0.75, "surprised", [[0, "pointUp"]], { look: [0.4, 0.8], head: [-0.25, 0.1, 0] }) }), put: (b) => empty(b) },
];
const L54: Shot[] = [
  { cam: kc(-0.9, 1.9, -0.2, 4.8, 0.6), act: (b) => ({ granny: K(b, -1.0, -0.3, 0.55, "happy", [[0, "think"], [0.9, "point"]], { look: [0.5, -0.5] }) }), put: (b) => empty(b) },
  { from: (at) => at("those") - 0.08, cam: kg([2.4, 2.2, 2.3], [2.8, 1.9, 1.9], [2.9, 0.1, -0.4], undefined, { range: 1.6, blur: 0.005 }), act: () => ({}), put: (b) => empty(b) },
];
const L55: Shot = { cam: ({ t, d }) => { const q = smooth(t / d); return { pos: [lerp(0.9, 2.4, q), Y + 2.3, 3.5], at: [lerp(1.3, 2.7, q), Y + 0.95, -0.9], range: 2.4, blur: 0.005 }; }, act: (b) => ({ bobo: KW(b, walk(b.t, [[0.1, -0.3, -0.7], [3.4, 1.55, -0.75]], 0.3), -0.5, "thinking", pose([0.32, -0.88, 0.14], [0.02, 0.05, 0.95], { hx: 0.25, lean: 0.25 }), { look: [0.1, -0.6] }) }), put: (b) => { const s = KW(b, walk(b.t, [[0.1, -0.3, -0.7], [3.4, 1.55, -0.75]], 0.3), -0.5); const l = lensAt(s); return empty(b, { lens: { ...l, y: l.y! - 0.28, pitch: 0.3 } }); }, fx: (b, p) => { for (let i = 0; i < 3; i++) stars(b, p, w(b, "pat", i + 1), [2.1 + i * 0.6, Y + 0.15, -0.25], 5); } };
const L56: Shot = { cam: ({ t, d }) => { const q = smooth(t / d); return { pos: [lerp(2.6, 4.1, q), Y + lerp(2.0, 1.75, q), lerp(2.6, 2.3, q)], at: [lerp(2.9, 4.55, q), Y + lerp(0.5, 0.85, q), lerp(-1.1, -1.8, q)], range: 2.4, blur: 0.005 }; }, act: () => ({}), put: (b) => empty(b) };
const L57: Shot = { cam: kg([4.0, 1.9, 3.0], [4.1, 1.55, 2.0], [4.2, 0.95, -1.3], undefined, { range: 1.6 }), act: (b) => ({ bobo: K(b, 3.25, -1.35, 0.9, [[0, "thinking"], [w(b, "egg") - 0.15, "excited"]], [[0, pose([0.3, -0.7, 0.4], [0.3, -0.7, 0.4], { lean: 0.3 })], [w(b, "egg") - 0.15, "open"]], { look: [0.3, -0.6], head: [0.1, 0, 0] }) }), put: (b) => empty(b), fx: (b, p) => stars(b, p, w(b, "egg"), [4.35, Y + 1.0, -1.0], 22) };
const L58: Shot = { cam: kg([4.55, 1.7, 1.2], [4.4, 1.35, 0.5], [4.35, 0.55, -1.2], undefined, { range: 1.1, blur: 0.007 }), act: () => ({}), put: (b) => empty(b, tucked(0, 0.03 * Math.sin(b.t * 2.5))) };
const L59: Shot[] = [
  { cam: kc(3.2, 1.55, -1.0, 4.4, -0.5), act: (b) => ({ bobo: K(b, 3.1, -1.1, 0.1, [[0, "surprised"], [1.3, "worried"]], [[0, cheeks], [1.2, "open"]], { look: [0.3, 0] }) }), put: (b) => empty(b) },
  { from: (at) => at("he") - 0.08, cam: kg([3.5, 1.7, 3.6], [3.6, 1.6, 2.9], [3.7, 1.25, -1.2], undefined, { range: 1.6 }), act: (b) => ({ bobo: K(b, 3.1, -1.1, 0.5, "surprised", [[0, "point"], [0.9, heart]], { look: [0.4, -0.5] }) }), put: (b) => empty(b) },
];
const L60: Shot = { cam: kc(2.9, 1.5, -0.6, 4.2, 0.4, { range: 1.1 }), act: (b) => ({ bobo: K(b, 2.9, -0.7, 0.0, "sad", [[0, "idle"], [0.4, heart]], { look: [0, -0.5 * ramp(b.t, 0.4, 1)], head: [0.14 * ramp(b.t, 0.4, 1.1), 0, 0] }) }), put: (b) => empty(b) };
const L61: Shot[] = [
  { cam: kg([2.1, 1.9, 5.8], [2.2, 1.8, 5.0], [2.2, 1.5, -0.6], undefined, { range: 1.8 }), act: (b) => ({ bobo: K(b, 2.9, -0.7, -0.3, "sad", "droop", { look: [-0.2, -0.4] }), granny: K(b, 1.3, -0.6, 0.6, "worried", "hold", { look: [0.5, -0.2] }) }), put: (b) => empty(b) },
  { from: (at) => at("and") - 0.08, cam: kc(2.85, 1.5, -0.6, 3.9, -0.3, { range: 1.1 }), act: (b) => ({ bobo: K(b, 2.9, -0.7, -0.05, "sad", [[0, "shrug"], [1.0, shy]], { look: [0, -0.1] }) }), put: (b) => empty(b), fx: (b, p) => tears(b, p, K(b, 2.9, -0.7, -0.05), 1, 0.9) },
];
const L62: Shot = { cam: kg([1.9, 2.0, 5.4], [1.8, 1.9, 4.8], [1.9, 1.65, -0.6], undefined, { range: 1.8 }), act: (b) => ({ granny: K(b, 1.3, -0.6, 0.35, "happy", [[0, "pointL"], [1.3, "open"]], { look: [0.4, -0.1] }), bobo: K(b, 2.9, -0.7, -0.55, [[0, "sad"], [1.5, "happy"]], [[0, "droop"], [1.5, "proud"]], { look: [-0.5, 0.3], up: jump(b.t, 1.6, 0.12, 0.35) }) }), put: (b) => empty(b) };
// ---------- sorry, in the rain
const run = (b: Beat) => GW(b, walk(b.t, [[-0.5, 4.2, 0.9], [3.2, -1.2, 1.3]], 0.62), 0.6, "worried", "idle", { up: 0 });
const L63: Shot = wet({ cam: ({ t }) => ({ pos: [3.3 - t * 1.4, 1.9, 9.4], at: [2.8 - t * 1.45, 1.6, 0.8], range: 2.6, blur: 0.005 }), act: (b) => ({ bobo: run(b) }), fx: (b, p) => { const s = run(b); for (const word of ["splish", "splash", "splish"]) { const t = w(b, word, word === "splish" && p ? 1 : 1); p.burst(b.t - t, { at: [s.x!, 0.12, s.z! + 0.2], n: 18, color: ["#a9d8ff", "#e6f5ff"], size: 0.05, speed: 1.3, up: 2.2, g: 6, life: 0.7 }); } p.burst(b.t - w(b, "splish", 2), { at: [s.x!, 0.12, s.z! + 0.2], n: 18, color: ["#a9d8ff", "#e6f5ff"], size: 0.05, speed: 1.3, up: 2.2, g: 6, life: 0.7, seed: 4 }); } });
const L64: Shot = wet({ cam: glide([-2.2, 2.0, 8.8], [-2.9, 1.3, 5.2], [-3.0, 1.6, 0], [-3.1, 1.15, 0.1], { range: 2.4, blur: 0.006 }), act: (b) => ({ munnu: sitT(b, "sad", shy, { look: [0, -0.5] }) }) });
const Bt: [number, number] = [-1.65, 0.6];
const L65: Shot[] = [
  wet({ cam: glide([-2.1, 1.8, 7.4], [-2.2, 1.7, 6.4], [-2.35, 1.35, 0.3], undefined, { range: 1.8 }), act: (b) => ({ bobo: GW(b, walk(b.t, [[-0.3, -0.4, 1.0], [0.6, Bt[0], Bt[1]]], 0.5, -0.8), 0.2, "worried", [[0, "idle"], [0.6, "open"]], { look: [-0.5, -0.4] }), munnu: sitT(b, [[0, "sad"], [0.8, "surprised"]], shy, { look: [0.4, 0.4], yaw: 0.45 }) }) }),
  wet({ from: (at) => at("i") + 0.9, cam: cu(-1.7, 1.5, 0.6, 4.4, -0.5), act: (b) => ({ bobo: A(b, ...Bt, -0.3, "sad", [[0, "open"], [0.8, heart]], { look: [-0.4, -0.3] }) }) }),
];
const L66: Shot[] = [
  wet({ cam: cu(-1.7, 1.5, 0.6, 4.6, 0.5), act: (b) => ({ bobo: A(b, ...Bt, -0.25, "worried", [[0, heart], [1.3, "open"]], { look: [-0.35, -0.3] }) }) }),
  wet({ from: (at) => at("will") - 0.08, cam: glide([-3.9, 1.5, 5.4], [-3.7, 1.45, 4.7], [-2.7, 1.2, 0.3], undefined, { range: 1.6 }), act: (b) => ({ bobo: A(b, ...Bt, -0.85, "happy", pose([0.3, -0.5, 0.75], [0.3, -0.3, 0.85], { lean: 0.28, crouch: 0.14 }), { look: [-0.3, -0.3] }), munnu: sitT(b, [[0, "sad"], [0.9, "thinking"]], shy, { look: [0.5, 0.4], yaw: 0.6 }) }) }),
];
const L67: Shot[] = [
  wet({ cam: cu(-3.15, 1.05, 0.2, 3.8, 0.4, { range: 1.1 }), act: (b) => ({ munnu: sitT(b, [[0, "sad"], [0.9, "neutral"]], [[0, pose([0.3, -0.7, 0.4], [0.05, 0.2, 0.85])], [0.9, "hold"]], { look: [0.4, 0.3], yaw: 0.3 }) }) }),
  wet({ from: (at) => at("then") - 0.1, cam: glide([-2.1, 1.8, 7.0], [-2.3, 1.7, 6.2], [-2.45, 1.45, 0.3], undefined, { range: 1.8 }), act: (b) => ({ munnu: GJ(b, TX, TZ + 0.1, 0.4, [[0, "surprised"], [1.1, "excited"]], [[0, "pointUp"], [0.7, "push"], [1.5, "cheer"]], { look: [0.3, 0.3], up: jump(b.t, 1.5, 0.2, 0.4) }), bobo: A(b, ...Bt, -0.7, [[0, "surprised"], [1.3, "excited"]], [[0, cheeks], [1.3, "open"]], { look: [-0.4, -0.2] }) }) }),
];
const L68: Shot = wet({ cam: cu(-1.8, 1.55, 0.6, 5.2, -0.6), act: (b) => ({ bobo: A(b, ...Bt, -0.35, "excited", [[0, "point"], [1.3, "cheer"]], { look: [-0.35, -0.2], up: hops(b.t, 1.3, 2, 0.25) }), munnu: GJ(b, TX + 0.1, TZ + 0.2, 0.45, [[0, "surprised"], [0.9, "happy"]], [[0, "idle"], [1.3, "hold"]], { look: [0.4, 0.3] }) }), fx: (b, p) => stars(b, p, w(b, "best"), [-1.8, 2.4, 0.6]) });
const L69: Shot = wet({ cam: glide([-2.2, 1.7, 6.6], [-2.35, 1.5, 4.9], [-2.4, 1.3, 0.4], undefined, { range: 1.6 }), act: (b) => { const q = smooth(b.t / 0.55), s = 0.03 * Math.sin(b.t * 5) * ramp(b.t, 0.6, 0.9); return { bobo: A(b, lerp(-1.5, -1.9, q), 0.35, -0.75, [[0, "excited"], [0.6, "joy"]], arms, { roll: s, look: [0, 0] }), munnu: GJ(b, lerp(-3.2, -2.74, q), 0.62, 0.7, [[0, "excited"], [0.6, "joy"]], arms, { roll: -s }) }; }, fx: (b, p) => { stars(b, p, 0.55, [-2.35, 2.2, 0.5], 22, "heart"); stars(b, p, 1.5, [-2.35, 2.2, 0.5], 16, "heart"); } });
// ---------- tap, tap, crack
const late = (b: Beat, o: Puts = {}): Puts => ({ ...after(b), basket: away, window: put(WIN, { k: 0 }), ...o });
const ring = (b: Beat, o: Cast = {}): Cast => ({ hansa: K(b, 5.35, -1.1, -0.55, "happy", "hold", { look: [-0.4, -0.5] }), munnu: J(b, 3.3, -0.85, 0.65, "happy", "idle", { look: [0.3, -0.5] }), bobo: K(b, 2.0, -1.0, 0.65, "happy", "idle", { look: [0.5, -0.4] }), granny: K(b, 0.75, -1.6, 0.6, "happy", "hold", { look: [0.5, -0.2] }), ...o });
const fluff = (b: Beat, p: Parameters<NonNullable<Shot["fx"]>>[1]) => p.burst((b.t + 0.2) % 1.7, { at: [5.0, Y + 1.5, -0.7], n: 10, color: ["#ffffff", "#f4f7ff"], size: 0.055, speed: 0.6, up: 0.9, g: 0.9, life: 1.6, glow: 1.15 });
const L70: Shot = { cam: kg([2.8, 2.2, 8.0], [3.1, 2.0, 6.8], [3.2, 1.45, -1.1], undefined, { range: 2.6 }), act: (b) => ring(b, { hansa: KW(b, walk(b.t, [[0, 6.3, 0.2], [1.1, 5.35, -1.0]], 0.34, -0.5), 0.3, "excited", "open") }), put: (b) => late(b), fx: fluff };
const shakeEgg = (b: Beat, ts: number[]) => ts.reduce((a, t) => a + (b.t > t ? 0.16 * Math.exp(-(b.t - t) * 7) * Math.sin((b.t - t) * 34) : 0), 0);
const L71: Shot[] = [
  { cam: kg([4.5, 1.5, 1.3], [4.4, 1.3, 0.7], [4.35, 0.65, -1.2], undefined, { range: 1.2, blur: 0.007 }), act: () => ({}), put: (b) => late(b, tucked(0.001, shakeEgg(b, [w(b, "tap"), w(b, "tap", 2), w(b, "tap", 3)]))) },
  { from: (at) => at("what") - 0.1, cam: kg([3.7, 1.7, 4.2], [3.7, 1.6, 3.6], [3.3, 1.35, -1.0], undefined, { range: 2 }), act: (b) => ring(b, { munnu: J(b, 3.3, -0.85, 0.6, "surprised", cheeks, { look: [0.3, -0.5] }), bobo: K(b, 2.0, -1.0, 0.6, "surprised", "open", { look: [0.5, -0.4] }) }), put: (b) => late(b, tucked(0.05, shakeEgg(b, [0.4, 0.9]))) },
];
const L72: Shot = { cam: kg([4.6, 1.5, 0.9], [4.45, 1.25, 0.1], [4.35, 0.72, -1.2], undefined, { range: 1.1, blur: 0.007 }), act: () => ({}), put: (b) => late(b, tucked(lerp(0.1, 0.95, ramp(b.t, 0.05, b.d * 0.8)), shakeEgg(b, [0.1, 0.55, 1.0, 1.4]))), fx: (b, p) => { for (const t of [0.15, 1.1]) p.burst(b.t - t, { at: [4.35, Y + 0.85, -1.0], n: 9, color: "#fffaf0", size: 0.028, speed: 0.9, up: 1.5, g: 5, life: 0.7, seed: t * 10 }); } };
const baby = (b: Beat, y = 0.34, f: FK = "happy", o: ToonState = {}) => K(b, HAT[0], HAT[2], 0, f, "idle", { ...o, up: y });
const hatch = (b: Beat, o: Puts = {}) => late(b, { ...tucked(1), ...o });
const L73: Shot = { cam: kg([4.5, 1.5, 1.6], [4.4, 1.35, 1.0], [4.35, 0.95, -1.2], undefined, { range: 1.2, blur: 0.006 }), act: (b) => ({ gosling: baby(b, lerp(-0.25, 0.34, smooth((b.t - 0.05) / 0.3)) + 0.03 * Math.abs(Math.sin(b.t * 6)), [[0, "surprised"], [1.0, "excited"]], { look: [0.2 * Math.sin(b.t * 4), 0.1], yaw: 0.25 * Math.sin(b.t * 2.5) }) }), put: (b) => { const y = lerp(-0.25, 0.34, smooth((b.t - 0.05) / 0.3)) + 0.03 * Math.abs(Math.sin(b.t * 6)); return hatch(b, { cap: put([HAT[0], y + 0.73, HAT[2]], { yaw: 0.25 * Math.sin(b.t * 2.5), roll: 0.12 + 0.04 * Math.sin(b.t * 5), scale: 1.15 }) }); }, fx: (b, p) => { stars(b, p, 0.1, [4.35, Y + 1.1, -1.0], 26); p.burst(b.t - 0.05, { at: [4.35, Y + 0.8, -1.0], n: 14, color: "#fffaf0", size: 0.035, speed: 1.1, up: 2, g: 5, life: 0.8 }); } };
const hug = (b: Beat, q = 1): Cast => ({ munnu: J(b, 3.25, -0.5, 0.25, q < 1 ? [[0, "surprised"], [0.6, "happy"]] : "happy", pose([0.55, -0.72, 0.45], [0.05, -0.62, 0.72]), { sit: 1, look: [0.35, -0.45], head: [0.08, 0.1, 0.1] }), gosling: K(b, lerp(4.2, 3.72, q), lerp(-0.4, -0.12, q), lerp(-1.1, -0.7, q), q < 1 ? "excited" : "joy", "idle", { roll: 0.14 * q, up: q < 1 ? 0.06 * Math.abs(Math.sin(b.t * 14)) : 0, phase: b.t * 14, stepAmt: q < 1 ? 1 : 0, stride: 0.14 }) });
const L74: Shot[] = [
  { cam: kg([4.1, 1.5, 2.6], [4.0, 1.4, 2.0], [3.9, 0.95, -0.9], undefined, { range: 1.4 }), act: (b) => ({ munnu: J(b, 3.35, -0.85, 0.7, [[0, "surprised"], [1.0, "happy"]], [[0, cheeks], [1.0, "hold"]], { look: [0.3, -0.3] }), gosling: baby(b, 0.34, "surprised", { yaw: -0.7, look: [-0.3, 0.5], head: [-0.15, 0, 0.1 * Math.sin(b.t * 3)] }) }), put: (b) => hatch(b) },
  { from: (at) => at("and") - 0.05, cam: kg([3.6, 1.25, 3.2], [3.55, 1.1, 2.5], [3.45, 0.8, -0.3], undefined, { range: 1.3 }), act: (b) => hug(b, smooth(b.t / 0.8)), put: (b) => hatch(b), fx: (b, p) => stars(b, p, 0.9, [3.6, Y + 1.6, 0], 18, "heart") },
];
const L75: Shot[] = [
  { cam: kc(5.15, 1.5, -0.7, 4.6, -0.6), act: (b) => ({ hansa: K(b, 5.2, -0.8, -0.3, "happy", [[0, "open"], [1.0, "hold"]], { look: [-0.4, -0.3], head: [0.12 * ramp(b.t, 0.3, 0.7), 0, 0] }) }), put: (b) => hatch(b) },
  { from: (at) => at("you", 2) - 0.08, cam: kg([4.0, 1.8, 5.0], [4.0, 1.7, 4.4], [4.0, 1.15, -0.5], undefined, { range: 1.8 }), act: (b) => ({ ...hug(b), hansa: K(b, 5.1, -0.7, -0.75, "happy", "hold", { look: [-0.4, -0.4] }) }), put: (b) => hatch(b) },
];
const L76: Shot = { cam: kg([3.3, 1.15, 2.6], [3.35, 1.05, 2.0], [3.45, 0.85, -0.3], undefined, { range: 1.1, blur: 0.008 }), act: (b) => hug(b), put: (b) => hatch(b), fx: (b, p) => stars(b, p, w(b, "knew"), [3.6, Y + 1.6, 0], 12, "heart") };
const swish = (b: Beat, o = 0): Pose => { const q = Math.sin(b.t * 8 + o); return pose([0.3 + 0.3 * q, -0.72, 0.7], [0.3 - 0.3 * q, -0.72, 0.7], { lean: 0.5, crouch: 0.16, twist: 0.12 * q }); };
const L77: Shot = { cam: kg([0.6, 2.3, 6.4], [0.9, 2.1, 5.4], [0.9, 0.95, -1.0], undefined, { range: 2.8, blur: 0.005 }), act: (b) => ({ bobo: K(b, -0.45, -1.2, 0.75, "happy", swish(b), { look: [0.2, -0.5] }), munnu: M(b, 2.4, -0.9, -0.75, "happy", swish(b, 1.5), { look: [-0.2, -0.5] }), granny: K(b, 1.0, -2.5, 0.1, "happy", swish(b, 3), { look: [0, -0.5] }) }), put: (b) => { const k = 1 - 0.85 * ramp(b.t, 0.3, b.d - 0.3); return { ...before(), egg: away, basket: put([2.2, 0, -2.75], { scale: 1.05 }), hat: put(HAT, { yaw: 0.3 }), scarf: away, splat: put(SPLAT, { scale: 1, k }) }; }, fx: (b, p) => { for (let i = 0; i < 9; i++) p.burst(b.t - i * 0.35, { at: [0.4 + (i % 3) * 0.7, Y + 0.25, -1.1], n: 12, color: ["#ffffff", "#dff4ff", "#ffe3f0"], size: 0.05, speed: 0.8, up: 1.3, g: 1.8, life: 1.0, seed: i * 5 }); } };
// ---------- goodbye
const clean = (o: Puts = {}): Puts => ({ ...before(), egg: away, basket: put([3.1, 0, -1.9], { scale: 1.05 }), hat: put(HAT, { yaw: 0.3 }), scarf: away, ...o });
const fam = (b: Beat, o: Cast = {}): Cast => ({ bobo: K(b, -0.95, 0.5, 0.1, "happy"), munnu: M(b, 0.75, 0.55, -0.1, "happy"), gosling: K(b, 1.6, 0.95, -0.2, "happy"), granny: K(b, -2.7, -0.2, 0.25, "happy", "hold"), hansa: K(b, 2.6, -0.1, -0.3, "happy", "hold"), ...o });
const L78: Shot[] = [
  { cam: kc(-0.85, 1.55, 0.6, 5.0, 0.5), act: (b) => ({ bobo: K(b, -0.95, 0.5, 0.1, "happy", [[0, "open"], [1.6, "pointUp"], [2.8, heart]], { look: [0, 0] }) }), put: () => clean() },
  { from: (at) => at("don't") - 0.08, cam: kg([-0.1, 1.9, 7.2], [-0.1, 1.8, 6.4], [0.0, 1.5, 0.5], undefined, { range: 2 }), act: (b) => ({ bobo: K(b, -0.85, 0.5, 0.35, "happy", [[0, "open"], [1.0, arms]], { look: [0.4, -0.1] }), munnu: M(b, 0.75, 0.55, -0.35, "happy", [[0, "idle"], [0.9, arms]], { look: [-0.4, 0.2] }), gosling: K(b, 1.6, 0.9, -0.4, "happy") }), put: () => clean(), fx: (b, p) => stars(b, p, 1.0, [0, Y + 2.3, 0.6], 16, "heart") },
];
const L79: Shot[] = [
  { cam: kg([-0.6, 1.8, 7.0], [-0.5, 1.7, 5.8], [-0.4, 1.5, 0.6], undefined, { range: 2 }), act: (b) => ({ bobo: K(b, -0.95, 0.6, 0.1, "excited", [[0, "open"], [1.4, "point"]], { look: [0, 0] }), munnu: M(b, 0.6, 0.5, -0.15, "thinking", "think", { look: [-0.2, 0.5] }) }), put: () => clean() },
  { from: (at) => at("before") - 0.1, cam: kc(-0.3, 1.5, 0.6, 7.2, 0.6, { range: 2 }), act: (b) => fam(b, { bobo: K(b, -0.95, 0.6, 0.05, "happy", [[0, "think"], [0.9, "open"]], { look: [0, 0] }), munnu: M(b, 0.6, 0.6, -0.05, "happy", [[0, "think"], [0.8, "hold"]], { look: [0, 0] }) }), put: () => clean() },
];
const L80: Shot = { cam: kg([0, 1.9, 7.4], [0, 2.2, 9.0], [0, 1.5, 0.3], [0, 1.65, 0], { range: 4, blur: 0.004 }), act: (b) => fam(b, { bobo: K(b, -0.95, 0.6, 0.05, "excited", [[0, "wave"]], { look: [0, 0], up: hops(b.t, w(b, "see"), 3, 0.2) }), munnu: M(b, 0.75, 0.65, -0.05, "excited", "wave", { look: [0, 0], up: hops(b.t, w(b, "see") + 0.15, 3, 0.2) }), gosling: K(b, 1.6, 1.0, -0.15, "excited", "cheer", { up: hops(b.t, 0.3, 6, 0.14, 0.34) }), granny: K(b, -2.7, -0.2, 0.2, "happy", "wave", { look: [0, 0] }), hansa: K(b, 2.7, -0.1, -0.2, "happy", "wave", { look: [0, 0] }) }), put: () => clean(), fx: (b, p) => { stars(b, p, 0.3, [0, Y + 2.8, 0.4], 26); stars(b, p, 1.9, [0, Y + 2.8, 0.4], 26, "heart"); } };

const lines: (Shot | Shot[])[] = [L0, L1, L2, L3, L4, L5, L6, L7, L8, L9, L10, L11, L12, L13, L14, L15, L16, L17, L18, L19, L20, L21, L22, L23, L24, L25, L26, L27, L28, L29, L30, L31, L32, L33, L34, L35, L36, L37, L38, L39, L40, L41, L42, L43, L44, L45, L46, L47, L48, L49, L50, L51, L52, L53, L54, L55, L56, L57, L58, L59, L60, L61, L62, L63, L64, L65, L66, L67, L68, L69, L70, L71, L72, L73, L74, L75, L76, L77, L78, L79, L80];
export default { id: "x18", timing: timing as unknown as Timing, wide: true, world, things, time: "lamp", cast: ["bobo", "munnu", "granny", "hansa", "gosling"], lines, accent: "#ffe14d",
  titles: [{ line: 1, from: 0.6, to: 3.4, text: "Bobo the Story Explorer", plaque: true }, { line: 2, from: 0.4, to: 2.9, text: "A Panchatantra Tale", plaque: true }, { line: 2, from: 3.3, to: 6.1, text: "Munnu and the Jam Mystery", size: 84 }, { line: 23, from: 0.1, to: 1.1, text: "WHOOSH!" }, { line: 30, from: 0.95, to: 2.3, text: "SPLAT!" }, { line: 72, from: 0.05, to: 1.3, text: "CRACK!" }, { line: 79, from: 0.9, to: 5.4, text: "What could YOU ask?" }] } as Movie3D;
