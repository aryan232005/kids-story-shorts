// e34 in 3D (9:16): Munnu and the Jam Mystery, the Short. Same places, props and film rules as x18 (see jam.ts).
import timing from "../timing/e34.json";
import type { Timing } from "../kit/timing";
import { jump, hops, walk } from "../kit3d/anim";
import type { Beat, Movie3D, Put, Shot } from "../kit3d/movie";
import type { ToonState } from "../kit3d/toon";
import { glide, w, type FK, type PK } from "./strongest";
import { A, CHAIR, DOOR, GW, HAT, K, KW, MOVED, NEST, POT, SPLAT, WIN, Y, after, away, before, clamp, jamBurst, kg, lensAt, lerp, look, outside, pose, put, ramp, smooth, stars, tears, things, tucked, wind, world } from "./jam";

type Puts = Record<string, Put | false>;
const J = (b: Beat, x: number, z: number, yaw: number, f: FK = "sad", p: PK = "idle", o: ToonState & { up?: number } = {}) => K(b, x, z, yaw, f, p, { jam: 1, bare: true, ...o });
const nest = (x: number, z: number, roll = 0): Puts => ({ basket: put([x, 0, z], { scale: 1.05, roll }), egg: put([x, 0.17, z], { scale: 1.25, roll }) });
const cheeks = pose([0.12, 0.42, 0.72], [0.12, 0.42, 0.72]), shy = pose([0.05, -0.5, 0.75], [0.05, -0.5, 0.75], { hx: 0.22, lean: 0.08 }), heart = pose([0.32, -0.88, 0.14], [-0.3, -0.12, 0.85], { hx: -0.05 }), cross = pose([-0.35, -0.3, 0.72], [-0.35, -0.22, 0.78]), arms = pose([0.34, -0.2, 0.9], [0.34, -0.2, 0.9], { lean: 0.16 });
const late = (b: Beat, o: Puts = {}): Puts => ({ ...after(b), basket: away, window: put(WIN, { k: 0 }), ...o });

// 0  Bobo: "Who made this big, jammy mess? Can you guess?"
const L0: Shot[] = [
  { cam: kg([0.75, 2.9, 9.0], [0.72, 2.6, 7.6], [0.68, 1.2, -1.0], undefined, { range: 3, blur: 0.004 }), act: (b) => ({ bobo: K(b, 0.35, -0.35, 0.35, [[0, "surprised"], [1.1, "excited"]], [[0, cheeks], [0.7, "open"]], { look: [0.3, -0.5 * (1 - ramp(b.t, 0.9, 1.2))], up: jump(b.t, 0.05, 0.18, 0.35) }) }), put: (b) => after(b) },
  { from: (at) => at("can") - 0.05, cam: kg([0.9, 1.9, 6.2], [0.75, 1.8, 5.4], [0.5, 1.45, -0.3], undefined, { range: 1.6, blur: 0.007 }), act: (b) => ({ bobo: K(b, 0.35, -0.35, 0.08, "excited", [[0, "open"], [0.35, "point"]], { look: [0, 0], up: jump(b.t, 0.3, 0.14, 0.35) }) }), put: (b) => after(b) },
];
// 1  Bobo: "A Panchatantra tale: the jam mystery!"
const L1: Shot[] = [
  { cam: kg([-0.9, 1.9, 7.2], [-0.8, 1.8, 6.2], [-0.8, 1.45, 0.3], undefined, { range: 1.8 }), act: (b) => ({ bobo: K(b, -0.8, 0.3, 0.05, "excited", [[0, "open"], [1.1, "pointUp"]], { look: [0, 0] }) }), put: (b) => after(b) },
  { from: (at) => at("the") - 0.08, cam: kg([-0.7, 1.9, 6.4], [-0.65, 1.85, 5.6], [-0.65, 1.5, 0.3], undefined, { range: 1.6 }), act: (b) => ({ bobo: K(b, -0.8, 0.3, 0.1, "thinking", look, { look: [0.1, 0.05], up: jump(b.t, 0.05, 0.12, 0.3) }) }), put: (b) => after(b, { lens: lensAt(K(b, -0.8, 0.3, 0.1, "happy", "idle", { up: jump(b.t, 0.05, 0.12, 0.3) })) }), fx: (b, p) => stars(b, p, 0.3, [-0.5, Y + 2.3, 0.9], 16) },
];
// 2  "Little Munnu had promised to guard a goose's egg."
const L2: Shot = { cam: kg([0.9, 1.8, 7.0], [0.75, 1.5, 5.2], [0.62, 1.15, -1.6], undefined, { range: 2 }), act: (b) => ({ munnu: K(b, 0.2, -1.3, 0.3, [[0, "happy"], [1.6, "joy"]], [[0, "proud"], [0.9, pose([0.3, -0.7, 0.45], [0.55, -0.6, 0.45])]], { look: [0.3, -0.2 * ramp(b.t, 0.9, 1.2)], roll: 0.05 * Math.sin(b.t * 3), up: jump(b.t, 0.1, 0.14, 0.35) }) }), put: () => before(), fx: (b, p) => stars(b, p, 1.5, [0.7, Y + 1.7, -1.3], 14, "heart") };
// 3  "But when Bobo came back, the basket was empty!"
const L3: Shot[] = [
  { cam: kg([-3.3, 1.9, 7.2], [-3.6, 1.8, 6.0], [-4.1, 1.5, -1.5], undefined, { range: 2.6 }), act: (b) => ({ bobo: KW(b, walk(b.t, [[0, -4.8, -2.3], [1.1, -3.8, -0.7]], 0.46, 0.5), 0.1, [[0, "happy"], [0.9, "surprised"]], [[0, "wave"], [0.9, cheeks]]) }), put: (b) => after(b, { door: put(DOOR, { k: 0.95 * ramp(b.t, 0, 0.3) }) }) },
  { from: (at) => at("the") - 0.08, cam: kg([2.1, 2.2, 3.9], [2.25, 1.7, 2.2], [2.3, 0.5, -2.0], undefined, { range: 2, blur: 0.006 }), act: () => ({}), put: (b) => after(b) },
];
const Bb: [number, number] = [-0.35, -0.2], Mm: [number, number] = [1.05, -0.5];
// 4  Bobo: "Munnu! You ate the jam, and lost the egg!"
const L4: Shot[] = [
  { cam: kg([0.4, 2.1, 11.0], [0.4, 2.0, 9.8], [0.35, 1.45, -0.3], undefined, { range: 2 }), act: (b) => ({ bobo: K(b, ...Bb, 0.7, [[0, "surprised"], [0.5, "angry"]], [[0, "open"], [0.5, "point"]], { look: [0.5, -0.2], up: jump(b.t, 0, 0.12, 0.3) }), munnu: J(b, ...Mm, -0.5, [[0, "happy"], [0.5, "surprised"]], [[0, "wave"], [0.6, "idle"]], { look: [-0.4, 0.3] }) }), put: (b) => after(b) },
  { from: (at) => at("and") - 0.08, cam: kg([0.1, 1.9, 5.8], [-0.1, 1.85, 5.0], [-0.3, 1.5, -0.2], undefined, { range: 1.5, blur: 0.007 }), act: (b) => ({ bobo: K(b, ...Bb, 0.35, "angry", [[0, "point"], [0.8, cross]], { look: [0.4, -0.2] }) }), put: (b) => after(b) },
];
// 5  Munnu: "No, Bobo! I..."
const L5: Shot = { cam: kg([0.8, 1.7, 5.4], [0.9, 1.55, 4.5], [1.05, 1.15, -0.5], undefined, { range: 1.3, blur: 0.008 }), act: (b) => ({ munnu: J(b, ...Mm, -0.15, [[0, "worried"], [1.0, "sad"]], [[0, "open"], [1.0, shy]], { look: [-0.3, 0.3 - 0.7 * ramp(b.t, 1.0, 1.4)], head: [0, 0.16 * Math.sin(b.t * 8) * (1 - ramp(b.t, 0.7, 0.9)), 0] }) }), put: (b) => after(b) };
// 6  "But Bobo didn't listen. So Munnu walked away, very sad."
const L6: Shot[] = [
  { cam: kg([0.35, 2.1, 10.4], [0.35, 2.0, 9.8], [0.3, 1.4, -0.3], undefined, { range: 2 }), act: (b) => ({ bobo: K(b, -0.45, -0.1, lerp(0.5, -0.5, smooth((b.t - 0.2) / 0.5)), "angry", cross, { look: [-0.3, 0] }), munnu: J(b, ...Mm, -0.45, "sad", "droop", { look: [-0.4, 0.1] }) }), put: (b) => after(b) },
  { from: (at) => at("so") - 0.08, time: "eve", dim: () => 0.35, cam: glide([-1.9, 1.9, 8.6], [-2.2, 1.6, 6.8], [-2.4, 1.35, 0.5], [-2.7, 1.25, 0.5], { range: 2 }), act: (b) => { const s = GW(b, walk(b.t, [[-0.4, -1.5, 0.7], [2.4, -3.0, 0.6]], 0.28), 0.75, "sad", "droop", { look: [0, -0.5], jam: 1, bare: true }); return { munnu: s }; }, put: () => outside, fx: (b, p) => p.rain(b.gt, { at: [-1.5, 0, -1.6], w: 12, d: 6, n: 220 }) },
];
// 7  "Then Bobo saw some little red paw prints."
const L7: Shot[] = [
  { cam: kg([1.3, 1.9, 6.0], [1.3, 1.85, 5.2], [1.2, 1.45, -0.4], undefined, { range: 1.7 }), act: (b) => ({ bobo: K(b, 1.15, -0.5, 0.35, [[0, "thinking"], [0.7, "surprised"]], [[0, "think"], [0.5, look]], { look: [0.3, -0.3] }) }), put: (b) => { const q = smooth((b.t - 0.45) / 0.35), l = lensAt(K(b, 1.15, -0.5, 0.35)); return after(b, q > 0 ? { lens: { ...l, y: l.y! - 0.9 * (1 - q), scale: 1.12 * (0.3 + 0.7 * q) } } : {}); } },
  { from: (at) => at("little") - 0.1, cam: kg([2.6, 3.3, 3.6], [2.9, 2.9, 2.9], [2.9, 0.15, -0.6], undefined, { range: 2, blur: 0.004 }), act: () => ({}), put: (b) => after(b) },
];
// 8  "Pat, pat, pat, all the way to Granny's woolly hat."
const go = (b: Beat) => KW(b, walk(b.t, [[0, 0.7, -0.75], [3.0, 2.75, -1.1]], 0.32), -0.6, "thinking", pose([0.32, -0.88, 0.14], [0.02, 0.05, 0.95], { hx: 0.25, lean: 0.25 }), { look: [0.2, -0.6] });
const L8: Shot = { cam: ({ t, d }) => { const q = smooth(t / d); return { pos: [lerp(1.5, 3.5, q), Y + lerp(2.5, 2.3, q), lerp(8.0, 8.0, q)], at: [lerp(1.3, 3.35, q), Y + lerp(1.05, 0.95, q), -0.8], range: 2.6, blur: 0.004 }; }, act: (b) => ({ bobo: go(b) }), put: (b) => { const l = lensAt(go(b)); return after(b, { lens: { ...l, y: l.y! - 0.28, pitch: 0.3 } }); }, fx: (b, p) => { for (let i = 0; i < 3; i++) stars(b, p, w(b, "pat", i + 1), [2.0 + i * 0.6, Y + 0.15, -0.25], 6); } };
// 9  "And inside the hat was the egg, safe and warm!"
const L9: Shot[] = [
  { cam: kg([3.8, 2.1, 7.2], [3.8, 1.8, 6.0], [3.72, 1.2, -1.2], undefined, { range: 1.8 }), act: (b) => ({ bobo: K(b, 3.25, -1.3, 0.7, [[0, "thinking"], [0.9, "excited"]], [[0, pose([0.3, -0.7, 0.4], [0.3, -0.7, 0.4], { lean: 0.3 })], [0.9, cheeks]], { look: [0.35, -0.6], head: [0.1, 0, 0], up: jump(b.t, 1.0, 0.18, 0.35) }) }), put: (b) => after(b) },
  { from: (at) => at("egg") - 0.08, cam: kg([4.5, 2.1, 2.9], [4.4, 1.6, 1.7], [4.35, 0.6, -1.2], undefined, { range: 1.3, blur: 0.007 }), act: () => ({}), put: (b) => after(b, tucked(0, 0.03 * Math.sin(b.t * 2.5))), fx: (b, p) => stars(b, p, 0.15, [4.35, Y + 1.1, -1.0], 22) },
];
// 10  "The wind had knocked the jam pot down, and Munnu had saved the egg!"   (what really happened)
const L10: Shot[] = [
  { cam: kg([0.6, 2.3, 8.2], [0.8, 2.3, 7.6], [0.85, 1.95, -2.2], undefined, { range: 3, blur: 0.004 }), act: (b) => { const t1 = w(b, "down"), q = smooth(clamp((b.t - 0.7) / 0.7)), hit = b.t > t1; const x = lerp(NEST[0], MOVED[0] - 0.55, q); return { munnu: K(b, x - 0.82, -1.7, hit ? 0.3 : 1.35, [[0, "surprised"], [0.6, "angry"], [t1, "surprised"]], [[0, "pointUp"], [0.5, pose([0.1, -0.25, 1], [0.1, -0.25, 1], { lean: 0.45, hx: -0.25, crouch: 0.08 })], [t1, "cheer"]], { jam: hit ? 1 : 0, phase: b.t * 11, stepAmt: q > 0 && q < 1 ? 0.8 : 0, stride: 0.34 }) }; },
    put: (b) => { const t1 = w(b, "down"), q = smooth(clamp((b.t - 0.7) / 0.7)), f = clamp((b.t - t1 + 0.45) / 0.45), g = f * f, k = smooth((b.t - t1) / 0.25), r = Math.sin(b.t * 7); return { ...before(), ...nest(lerp(NEST[0], MOVED[0] - 0.55, q), -1.75, 0.03 * Math.sin(b.t * 17) * (q > 0 && q < 1 ? 1 : 0)), window: put(WIN, { k: 1.05 + 0.1 * Math.sin(b.gt * 2) }), pot: f <= 0 ? put([POT[0] + 0.05 * r, POT[1] + 0.03 * Math.abs(r), POT[2] + 0.16], { roll: -0.17 * r, pitch: 0.08 }) : put([lerp(1.1, 0.2, f), lerp(POT[1], 0.3, g), lerp(-2.84, -2.25, f)], { roll: lerp(0, 1.5, f), yaw: 0.5 * f }), splat: k > 0 ? put([0.55, 0.03, -2.0], { scale: 0.85, k }) : away, chair: put(CHAIR, { yaw: -0.25, k }) }; },
    fx: (b, p) => { wind(b, p, 1); jamBurst(b, p, w(b, "down"), [0.5, Y + 0.4, -1.9], 60); } },
  { from: (at) => at("and") - 0.05, cam: kg([3.9, 2.0, 6.0], [3.85, 1.7, 5.0], [3.8, 1.0, -1.0], undefined, { range: 1.5 }), act: (b) => ({ munnu: J(b, 3.4, -0.9, 0.55, [[0, "happy"], [1.3, "joy"]], [[0, pose([0.12, -0.55, 0.85], [0.12, -0.55, 0.85], { lean: 0.3, crouch: 0.08 })], [1.0, "hold"]], { look: [0.3, -0.4] }) }), put: (b) => after(b, { basket: away }), fx: (b, p) => stars(b, p, w(b, "saved"), [4.1, Y + 1.5, -0.9], 18, "heart") },
];
// 11  Bobo: "I'm so sorry, Munnu. I should have asked you first."
const TX = -3.1, rain: Shot["fx"] = (b, p) => p.rain(b.gt, { at: [-2, 0, -1.6], w: 12, d: 6, n: 220 });
const L11: Shot[] = [
  { time: "eve", dim: () => 0.35, cam: glide([-2.3, 2.0, 10.6], [-2.4, 1.85, 9.6], [-2.4, 1.4, 0.4], undefined, { range: 1.8 }), act: (b) => ({ bobo: GW(b, walk(b.t, [[-0.4, -0.6, 1.0], [0.5, -1.75, 0.6]], 0.5, -0.8), 0.2, "worried", [[0, "idle"], [0.5, heart]], { look: [-0.5, -0.4] }), munnu: A(b, TX, 0.1, 0.45, [[0, "sad"], [0.8, "surprised"]], shy, { sit: 1, jam: 1, bare: true, look: [0.4, 0.4] }) }), put: () => outside, fx: rain },
  { time: "eve", dim: () => 0.35, from: (at) => at("asked") - 0.1, cam: glide([-2.3, 1.8, 8.6], [-2.35, 1.7, 7.6], [-2.3, 1.4, 0.45], undefined, { range: 1.6 }), act: (b) => { const q = smooth(b.t / 0.55), s = 0.03 * Math.sin(b.t * 5); return { bobo: A(b, lerp(-1.5, -1.95, q), 0.35, -0.75, [[0, "happy"], [0.5, "joy"]], arms, { roll: s }), munnu: A(b, lerp(-3.1, -2.79, q), 0.62, 0.7, [[0, "happy"], [0.5, "joy"]], arms, { roll: -s, jam: 1, bare: true }) }; }, put: () => outside, fx: (b, p) => { rain!(b, p); stars(b, p, 0.4, [-2.4, 2.4, 0.5], 22, "heart"); } },
];
// 12  "Crack! Peep, peep! And guess who got the first cuddle?"
const hug = (b: Beat, q = 1): Record<string, ToonState> => ({ munnu: J(b, 3.25, -0.5, 0.25, q < 1 ? [[0, "surprised"], [0.6, "happy"]] : "happy", pose([0.55, -0.72, 0.45], [0.05, -0.62, 0.72]), { sit: 1, look: [0.35, -0.45], head: [0.08, 0.1, 0.1] }), gosling: K(b, lerp(4.0, 3.72, q), lerp(-0.3, -0.12, q), lerp(-1.1, -0.7, q), q < 1 ? "excited" : "joy", "idle", { roll: 0.14 * q, up: q < 1 ? 0.06 * Math.abs(Math.sin(b.t * 14)) : 0, phase: b.t * 14, stepAmt: q < 1 ? 1 : 0, stride: 0.14 }) });
const popY = (b: Beat) => lerp(-0.25, 0.34, smooth((b.t - w(b, "peep") + 0.1) / 0.25)) + 0.03 * Math.abs(Math.sin(b.t * 6));
const L12: Shot[] = [
  { cam: kg([4.5, 1.8, 3.2], [4.4, 1.6, 2.3], [4.35, 0.9, -1.2], undefined, { range: 1.3, blur: 0.006 }), act: (b): Record<string, ToonState> => (b.t > w(b, "peep") - 0.12 ? { gosling: K(b, HAT[0], HAT[2], 0.25 * Math.sin(b.t * 2.5), "excited", "idle", { up: popY(b), look: [0.2 * Math.sin(b.t * 4), 0.1] }) } : {}), put: (b) => { const t1 = w(b, "peep") - 0.12; return b.t < t1 ? late(b, tucked(lerp(0.2, 0.95, clamp(b.t / t1)), 0.07 * Math.sin(b.t * 30))) : late(b, { ...tucked(1), cap: put([HAT[0], popY(b) + 0.73, HAT[2]], { yaw: 0.25 * Math.sin(b.t * 2.5), roll: 0.12 + 0.04 * Math.sin(b.t * 5), scale: 1.15 }) }); }, fx: (b, p) => { stars(b, p, w(b, "peep"), [4.35, Y + 1.2, -1.0], 26); p.burst(b.t - w(b, "peep") + 0.1, { at: [4.35, Y + 0.8, -1.0], n: 14, color: "#fffaf0", size: 0.035, speed: 1.1, up: 2, g: 5, life: 0.8 }); } },
  { from: (at) => at("and") - 0.05, cam: kg([3.7, 1.8, 6.4], [3.62, 1.5, 5.2], [3.55, 0.95, -0.3], undefined, { range: 1.5 }), act: (b) => hug(b, smooth(b.t / 0.8)), put: (b) => late(b, tucked(1)), fx: (b, p) => { stars(b, p, 0.85, [3.6, Y + 1.7, 0], 20, "heart"); stars(b, p, 1.6, [3.6, Y + 1.7, 0], 14, "heart"); } },
];
const clean = (o: Puts = {}): Puts => ({ ...before(), egg: away, basket: put([2.3, 0, -2.7], { scale: 1.05 }), hat: put(HAT, { yaw: 0.3 }), ...o });
// 13  Bobo: "Before you blame a friend, stop and ask."
const L13: Shot = { cam: kg([0.15, 1.95, 10.6], [0.15, 1.9, 9.6], [0.12, 1.45, 0.4], undefined, { range: 2 }), act: (b) => ({ bobo: K(b, -0.55, 0.3, 0.2, "happy", [[0, "open"], [w(b, "stop") - 0.1, "pointUp"], [w(b, "ask") - 0.05, arms]], { look: [0.1, 0] }), munnu: K(b, 0.85, 0.4, -0.25, "happy", [[0, "hold"], [w(b, "ask"), arms]], { look: [-0.3, 0.2] }) }), put: () => clean(), fx: (b, p) => stars(b, p, w(b, "ask"), [0.1, Y + 2.4, 0.5], 18, "heart") };
// 14  Bobo: "So, next time you see a mess... what will YOU ask?"
const L14: Shot[] = [
  { cam: kg([0.15, 1.95, 10.8], [0.15, 1.9, 10.2], [0.12, 1.45, 0.4], undefined, { range: 2 }), act: (b) => ({ bobo: K(b, -0.55, 0.4, 0.1, "thinking", [[0, "open"], [1.1, "think"]], { look: [0, 0.1] }), munnu: K(b, 0.8, 0.5, -0.1, "thinking", "think", { look: [-0.1, 0.5] }), gosling: K(b, 0.14, 1.0, 0, "happy", "idle") }), put: () => clean() },
  { from: (at) => at("what") - 0.08, cam: kg([0.15, 1.9, 10.4], [0.15, 1.85, 9.6], [0.12, 1.45, 0.5], undefined, { range: 2 }), act: (b) => ({ bobo: K(b, -0.55, 0.5, 0.05, "excited", [[0, "open"], [w(b, "you", 2) - 0.1, "point"]], { look: [0, 0], up: jump(b.t, w(b, "you", 2), 0.16, 0.4) }), munnu: K(b, 0.8, 0.5, -0.08, "excited", [[0, "open"], [0.6, "cheer"]], { look: [0, 0], up: hops(b.t, 0.6, 2, 0.16) }), gosling: K(b, 0.14, 1.0, 0, "excited", "cheer", { up: hops(b.t, 0.4, 4, 0.14, 0.34) }) }), put: () => clean(), fx: (b, p) => stars(b, p, w(b, "you", 2), [0.1, Y + 2.6, 0.5], 26) },
];
export default { id: "e34", timing: timing as unknown as Timing, world, things, time: "lamp", cast: ["bobo", "munnu", "gosling"], lines: [L0, L1, L2, L3, L4, L5, L6, L7, L8, L9, L10, L11, L12, L13, L14], accent: "#ffe14d",
  titles: [{ line: 0, from: 0.15, to: 3.3, text: "WHO DID IT?" }, { line: 1, from: 0.3, to: 2.2, text: "A Panchatantra Tale", plaque: true }, { line: 12, from: 0.02, to: 1.1, text: "CRACK!" }, { line: 14, from: 1.3, text: "What will YOU ask?" }] } as Movie3D;
