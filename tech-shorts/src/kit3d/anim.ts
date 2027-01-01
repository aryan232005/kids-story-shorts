// Acting helpers. Everything is a pure function of time (seconds), so any frame can be drawn on its own.
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => { t = clamp(t); return t * t * t * (t * (6 * t - 15) + 10); };
/** 0 -> 1 between times a and b, eased. */
export const ramp = (t: number, a: number, b: number) => smooth((t - a) / (b - a));
/** ease with a little overshoot, for lively pose changes. */
export const back = (t: number, s = 1.4) => { t = clamp(t) - 1; return t * t * ((s + 1) * t + s) + 1; };
export type Nums = Record<string, number>;
export const mix = <T extends Nums>(a: T, b: T, t: number): T => { const o = {} as Nums; for (const k in a) o[k] = lerp(a[k], b[k], t); return o as T; };
/** Keyframes [[time, value], ...]: holds each value, then moves to the next one starting at its time, taking `d` seconds. */
export function track<T extends Nums>(t: number, keys: [number, T][], d = 0.32, ease: (x: number) => number = back): T {
  let v = keys[0][1]; for (let i = 1; i < keys.length; i++) if (t > keys[i][0]) v = mix(v, keys[i][1], ease((t - keys[i][0]) / d)); return v;
}
/** Smooth path through numbers: [[time, value], ...]. */
export function key(t: number, ks: [number, number][], ease = smooth) {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) return lerp(ks[i - 1][1], ks[i][1], ease((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0])));
  return ks[ks.length - 1][1];
}

export type Face = { smile: number; open: number; wide: number; brow: number; tilt: number; lid: number; pupil: number };
export const FACES = {
  happy: { smile: 0.8, open: 0, wide: 1, brow: 0.1, tilt: 0, lid: 0, pupil: 1 },
  neutral: { smile: 0.3, open: 0, wide: 0.8, brow: 0, tilt: 0, lid: 0.05, pupil: 1 },
  excited: { smile: 0.8, open: 0.62, wide: 1.08, brow: 0.5, tilt: 0.1, lid: -0.1, pupil: 1.05 },
  sad: { smile: -0.65, open: 0, wide: 0.75, brow: 0.05, tilt: -0.55, lid: 0.22, pupil: 1.05 },
  worried: { smile: -0.55, open: 0.06, wide: 0.78, brow: 0.25, tilt: -0.6, lid: 0, pupil: 0.95 },
  surprised: { smile: 0, open: 0.72, wide: 0.52, brow: 0.8, tilt: 0, lid: -0.15, pupil: 0.84 },
  angry: { smile: -0.35, open: 0, wide: 0.8, brow: -0.35, tilt: 0.55, lid: 0.18, pupil: 0.95 },
  thinking: { smile: 0.05, open: 0, wide: 0.65, brow: 0.2, tilt: -0.2, lid: 0.1, pupil: 1 },
  sleepy: { smile: 0.4, open: 0, wide: 0.75, brow: -0.05, tilt: -0.2, lid: 0.9, pupil: 1 },
  joy: { smile: 0.95, open: 0.5, wide: 1.1, brow: 0.45, tilt: 0.05, lid: 1, pupil: 1 },
} satisfies Record<string, Face>;
export type FaceName = keyof typeof FACES;

/** Hands: x = outwards, y = up, z = forwards, measured from the shoulder in arm lengths. Head in radians. lean = body forward. */
export type Pose = { lx: number; ly: number; lz: number; rx: number; ry: number; rz: number; hx: number; hy: number; hz: number; lean: number; twist: number; wave: number; crouch: number };
const P = (l: number[], r: number[], o: Partial<Pose> = {}): Pose => ({ lx: l[0], ly: l[1], lz: l[2], rx: r[0], ry: r[1], rz: r[2], hx: 0, hy: 0, hz: 0, lean: 0, twist: 0, wave: 0, crouch: 0, ...o });
const D = [0.32, -0.88, 0.14];
export const POSES = {
  idle: P(D, D), wave: P(D, [0.86, 0.5, 0.3], { wave: 1, hz: -0.1 }), cheer: P([0.72, 0.72, 0.12], [0.72, 0.72, 0.12], { hx: -0.12, lean: -0.05 }),
  point: P(D, [0.62, 0.02, 0.78], { hz: 0.05, lean: 0.05 }), pointL: P([0.62, 0.02, 0.78], D, { hz: -0.05, lean: 0.05 }), pointUp: P(D, [0.55, 0.8, 0.3], { hx: -0.2, hz: -0.05 }),
  open: P([0.78, -0.22, 0.55], [0.78, -0.22, 0.55], { hx: -0.04 }), shrug: P([0.85, -0.05, 0.35], [0.85, -0.05, 0.35], { hz: 0.14 }),
  hold: P([0.02, -0.42, 0.86], [0.02, -0.42, 0.86]), think: P([0.0, -0.55, 0.7], [-0.12, 0.12, 0.95], { hz: 0.14, hx: 0.04 }),
  cover: P([-0.12, 0.2, 0.95], [-0.12, 0.2, 0.95], { hx: 0.08, lean: 0.06 }), push: P([0.1, 0.02, 1.0], [0.1, 0.02, 1.0], { lean: 0.42, hx: -0.3, crouch: 0.08 }),
  proud: P([0.62, -0.62, -0.1], [0.62, -0.62, -0.1], { hx: -0.12, lean: -0.08 }), droop: P([0.2, -0.95, 0.2], [0.2, -0.95, 0.2], { hx: 0.24, lean: 0.12, crouch: 0.03 }),
  fly: P([1, 0, 0], [1, 0, 0]),
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof POSES;
export const faces = (t: number, ks: [number, FaceName][], d = 0.22) => track<Face>(t, ks.map(([a, n]) => [a, FACES[n]]), d, smooth);
export const poses = (t: number, ks: [number, PoseName | Pose][], d = 0.42) => track<Pose>(t, ks.map(([a, n]) => [a, typeof n === "string" ? POSES[n] : n]), d);

/** Walk along points [[time, x, z], ...]; the feet match the distance, so they don't slide. Returns position, heading and step phase. */
export function walk(t: number, ks: [number, number, number][], stride = 0.42, endYaw?: number) {
  let dist = 0, x = ks[0][1], z = ks[0][2], yaw = Math.atan2(ks[1][1] - ks[0][1], ks[1][2] - ks[0][2]), sp = 0;
  for (let i = 1; i < ks.length; i++) {
    const [t0, x0, z0] = ks[i - 1], [t1, x1, z1] = ks[i]; const L = Math.hypot(x1 - x0, z1 - z0);
    const ez = (q: number) => { q = clamp(q); const e = 0.14; const v = 1 / (1 - e); return q < e ? (v * q * q) / (2 * e) : q > 1 - e ? 1 - (v * (1 - q) * (1 - q)) / (2 * e) : v * (q - e / 2); };
    const q = ez((t - t0) / (t1 - t0)); if (t >= t0) { x = x0 + (x1 - x0) * q; z = z0 + (z1 - z0) * q; if (L > 0.01) { const y1 = Math.atan2(x1 - x0, z1 - z0); let dy = y1 - yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI; yaw += dy * ramp(t, t0 - 0.01, t0 + 0.3); } dist += L * q; if (t < t1 && L > 0.01) sp = clamp((ez((t + 0.05 - t0) / (t1 - t0)) - ez((t - 0.05 - t0) / (t1 - t0))) * L / 0.1 / 0.7); }
  }
  const last = ks[ks.length - 1][0]; if (endYaw !== undefined) { let dy = endYaw - yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI; yaw += dy * ramp(t, last - 0.12, last + 0.38); }
  return { x, z, yaw, phase: (dist / stride) * Math.PI, stepAmt: sp, stride };
}
/** a jump: height at time t, starting at t0, lasting d. */
export const jump = (t: number, t0: number, h = 0.35, d = 0.5) => { const q = (t - t0) / d; return q > 0 && q < 1 ? 4 * h * q * (1 - q) : 0; };
export const hops = (t: number, t0: number, n = 3, h = 0.22, d = 0.4) => { let y = 0; for (let i = 0; i < n; i++) y += jump(t, t0 + i * d, h * (1 - i * 0.12), d * 0.92); return y; };

/** Mouth shapes from the spoken word: which letters are being said right now. */
export function viseme(now: number, words: { spoken: string; s: number; e: number }[]) {
  for (const w of words) if (now >= w.s - 0.02 && now <= w.e + 0.03) {
    const ls = w.spoken.toLowerCase().replace(/[^a-z]/g, "").match(/[aeiouy]+|[^aeiouy]+/g) ?? ["a"]; const q = clamp((now - w.s) / Math.max(0.05, w.e - w.s), 0, 0.999) * ls.length; const i = Math.floor(q), f = q - i;
    const shape = (g?: string): [number, number] => !g ? [0.05, 1] : /[aeiouy]/.test(g) ? (/[ou]/.test(g[0]) ? [0.62, 0.62] : /a/.test(g[0]) ? [0.85, 0.95] : [0.5, 1.1]) : /[mbp]/.test(g) ? [0, 0.85] : /[fvw]/.test(g) ? [0.14, 0.8] : [0.24, 0.92];
    const a = shape(ls[i]), b = shape(ls[i + 1]); const k = smooth((f - 0.45) / 0.55); return { open: lerp(a[0], b[0], k), wide: lerp(a[1], b[1], k), amt: clamp((now - w.s + 0.05) / 0.06) * clamp((w.e + 0.06 - now) / 0.07) };
  }
  return { open: 0, wide: 1, amt: 0 };
}
