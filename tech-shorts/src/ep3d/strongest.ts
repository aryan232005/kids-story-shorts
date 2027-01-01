// Pip and the Strongest of All in 3D: the places, props and acting helpers shared by the long video (x17) and the Short (e33).
// Places: Granny's garden (x 0), the sunny hill (x -15, 2.4 high), the foot of the Big Blue Mountain (x 15). Old Mountain is a character, so each shot says where he stands.
import { faces, poses, lerp, smooth, ramp, clamp, type FaceName, type PoseName, type Pose } from "../kit3d/anim";
import type { Beat, Cam, Put, Thing } from "../kit3d/movie";
import type { ToonState } from "../kit3d/toon";
import { DOORS } from "../kit3d/toon";
import type { V3 } from "../kit3d/sdf";
import type { WorldSpec } from "../kit3d/world";
import { basket, boulder, flower, hole, house, mound, pottedTree, rockBasket, sapling, shovel, wateringCan, windmill } from "../kit3d/things";

export const HX = -15, HH = 2.4, MX = 15, MZ = -8;
export const mix3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
/** Camera that glides from p0 to p1 (and looks from a0 to a1) during the shot. */
export const glide = (p0: V3, p1: V3, a0: V3, a1: V3 = a0, o: Partial<Cam> = {}) => ({ t, d }: Beat): Cam => ({ pos: mix3(p0, p1, smooth(t / d)), at: mix3(a0, a1, smooth(t / d)), ...o });
/** Time of a word, counted from the start of this shot. */
export const w = (b: Beat, word: string, n = 1) => b.at(word, n) - (b.lt - b.t);
export type FK = FaceName | [number, FaceName][]; export type PK = PoseName | Pose | [number, PoseName | Pose][];
/** A character standing on the ground. up = height above it (jumps). */
export const A = (b: Beat, x: number, z: number, yaw: number, f: FK = "happy", p: PK = "idle", { up = 0, ...o }: ToonState & { up?: number } = {}): ToonState => ({ x, z, y: b.w.h(x, z) + up, yaw, face: faces(b.t, typeof f === "string" ? [[0, f]] : f), body: poses(b.t, Array.isArray(p) ? p : [[0, p]]), ...o });
/** A character in the sky: f = face, k = size. */
export const S = (b: Beat, x: number, y: number, z: number, k: number, f: FK = "happy", o: ToonState = {}): ToonState => ({ x, y, z, scale: k, yaw: 0, face: faces(b.t, typeof f === "string" ? [[0, f]] : f), ...o });
/** Old Mountain with his foot on the ground. */
export const mount = (b: Beat, f: FK = "happy", o: ToonState = {}, x = MX, z = MZ, k = 5): ToonState => S(b, x, 0.95 * k - 0.25, z, k, f, { look: [0, -0.35], ...o });
/** World place just in front of burrow i, d units out. */
export const door = (i: number, d = 0.6, x = MX, z = MZ, k = 5): [number, number] => { const [dx] = DOORS[i], zz = Math.abs(dx) > 0.8 ? 0.86 : 0.98; return [x + dx * k + Math.sign(dx) * d * 0.35, z + zz * k + d]; };
/** Two paws shovelling earth, fast. */
export const digPose = (t: number): Pose => { const q = Math.sin(t * 17), r = -q; return { lx: 0.28, ly: -0.72 + 0.34 * q, lz: 0.72 - 0.2 * q, rx: 0.28, ry: -0.72 + 0.34 * r, rz: 0.72 - 0.2 * r, hx: 0.12, hy: 0, hz: 0.03 * q, lean: 0.62, twist: 0.1 * q, wave: 0, crouch: 0.12 }; };
/** Arms around the shovel's handle. */
export const grip: Pose = { lx: -0.05, ly: 0.02, lz: 0.9, rx: -0.02, ry: -0.3, rz: 0.88, hx: 0, hy: 0, hz: 0, lean: -0.08, twist: 0, wave: 0, crouch: 0.03 };
/** Where the two hands meet in the "hold" pose. */
export const held = (s: ToonState, size: number, up = 0, fwd = 0): Put => { const yaw = s.yaw ?? 0, f = 0.62 * size + fwd; return { abs: true, x: (s.x ?? 0) + Math.sin(yaw) * f, z: (s.z ?? 0) + Math.cos(yaw) * f, y: (s.y ?? 0) + 0.66 * size + up, yaw }; };
export const chk = clamp, rp = ramp;

// Granny's garden
export const SH: V3 = [-2.5, 0, 0.1], CAN: V3 = [-3.6, 0, 0.5], POT: V3 = [1.9, 0, -0.1], ROCKS: V3 = [3.5, 0, 0.2], PL: V3 = [1.0, 0, 1.35];
const away = false as const;
export const things: Record<string, Thing> = {
  house: { make: () => house("#ffe59a", "#e02f4f"), home: { x: 5.9, z: -3.2, yaw: -0.3, scale: 1.3 } }, shovel: { make: shovel, home: { x: SH[0], z: SH[2], y: -0.12, yaw: 0.25, roll: 0.1 } }, can: { make: () => wateringCan(), home: { x: CAN[0], z: CAN[2], yaw: 0.3 } },
  pot: { make: pottedTree, home: { x: POT[0], z: POT[2] } }, rocks: { make: rockBasket, home: { x: ROCKS[0], z: ROCKS[2], scale: 1.15 } }, tree: { make: sapling }, mound: { make: mound }, hole: { make: hole }, boulder: { make: () => boulder(0.85) }, basket: { make: () => basket(["#e5262f", "#f0443f", "#e5262f", "#f59e0b", "#e5262f"]) },
  mill: { make: windmill, home: { x: HX - 7.5, z: -9, scale: 1.1, yaw: 0.35 } }, f0: { make: () => flower("#ff7eb6", 1.0) }, f1: { make: () => flower("#ffffff", 0.8) }, f2: { make: () => flower("#b78bff", 1.1) }, f3: { make: () => flower("#ff9f45", 0.9) }, f4: { make: () => flower("#ff6b81", 0.75) },
};
/** The evening garden: no pot, the shovel put away. */
export const noPot = { pot: away };
export const world: WorldSpec = { seed: 11, hills: [[HX, -0.5, 9.5, HH]], path: [[-26, 2.6], [HX - 4, 2.9], [HX + 4, 3.4], [-7, 3.9], [0, 3.7], [6, 3.9], [10, 3.3], [MX, 2.7], [21, 3.2], [28, 4]], pathW: 0.75, bare: [[PL[0], PL[2], 1.0, 0.7]],
  trees: [[-5.6, -3.2, 1.35, "#e5262f"], [-1, -19, 2], [5, -22, 2.1], [-6, -20, 1.8], [-22.5, -16, 1.9], [-27, -9, 1.9], [-8.3, -9, 1.3], [1.2, -11, 1.3], [26, -3, 1.7], [28, -12, 2], [22, -20, 2.2], [13, -24, 2], [32, 5, 2], [-29, 3, 1.7]],
  bushes: [[-7.4, -1.6, 1.1], [8.6, -2.6, 1.1], [3.6, -3.6, 0.95, "#e11d48"], [-3.4, -3.9, 0.9], [9.1, -1.2, 0.8], [21.6, -2.0, 1.3], [8.4, -4.6, 1.2], [22.8, -0.8, 1]], fence: [[-4.4, -2.6, 2.6, -2.9]],
  grassAt: [[0, 2.4, 8], [HX, 1.5, 8], [MX, 3, 8], [-7.5, 3, 4], [7.5, 3, 4]], grass: 44000, flowers: 260, rocks: [[-8.2, 1.3, 0.8], [8, 1.5, 0.9], [18.9, 1.2, 0.9], [11.4, 0.9, 1]], clouds: 14 };
