// Animated cast members (src/cast.json). Drawn in code, so they are 100% original and consistent.
//   <Character id="pip" x={360} y={1250} mood="happy" pose="wave" />
// x, y = where the FEET stand (ground is usually y≈1250). size 1 ≈ 700 px tall incl. ears, ~520 px wide.
// The mouth moves automatically while the character's own line is being spoken.
import React, { useContext } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import castJson from "../cast.json";
import { LineContext } from "./timing";
import { springIn, ease } from "./motion";
import { ICONS } from "./icons";
import { shade } from "./theme";

type CastMember = { name: string; species?: string; color: string; voice: string; outfit?: "explorer" | "shawl"; accessory?: "flower"; shell?: string; accent?: string; stripes?: string };
export const CAST = castJson as unknown as Record<string, CastMember>;

export type Mood = "happy" | "sad" | "surprised" | "angry" | "worried" | "sleepy" | "excited" | "thinking" | "neutral";
export type Pose = "idle" | "wave" | "cheer" | "point" | "shrug" | "open" | "hold" | "think" | "cover";

const ARMS: Record<Pose, [number, number]> = { // degrees, 0 = hanging down, + = outward
  idle: [16, 16], wave: [18, 150], cheer: [150, 150], point: [16, 95], shrug: [115, 115], open: [70, 70], hold: [16, 60], think: [16, 135], cover: [160, 160],
};

export const Character: React.FC<{
  id: string; x: number; y: number; size?: number; mood?: Mood; pose?: Pose; face?: "left" | "right";
  holding?: string; look?: [number, number]; walk?: boolean; talk?: boolean; at?: number; out?: number; jump?: number;
  /** optional round glasses: "eyes" = worn, "head" = pushed up on top of the head. */
  specs?: "eyes" | "head"; specsColor?: string;
  /** optional: custom arm angles [left, right] in degrees (overrides pose), hide both arms (draw your own), tilt ears outward (deg). */
  arms?: [number, number]; noArms?: boolean; earTilt?: number;
  /** optional knitted scarf around the neck (color), e.g. scarf="#a855f7". */
  scarf?: string;
  /** optional rain boots (color), a floppy sun hat (color) and a fluffy towel over the shoulders (color). */
  boots?: string; hat?: string; towel?: string;
  /** optional: a different fur colour (e.g. the blue jackal) and a leafy crown with flowers on the head. */
  tint?: string; crown?: boolean;
  /** cats: a puffed-up tail (0..1, e.g. when grumpy). */
  puff?: number;
  /** lions: a wet, droopy mane (0..1, after a splash). */
  wet?: number;
  /** a blob of paint on the nose (color), e.g. paint="#3b82f6"; noTail hides the tail (draw your own). */
  paint?: string; noTail?: boolean;
}> = ({ id, x, y, size = 1, mood = "happy", pose = "idle", face = "right", holding, look = [0, 0], walk, talk, at, out, jump, specs, specsColor = "#dc2626", arms, noArms, earTilt = 0, scarf, boots, hat, towel, tint, crown, puff = 0, wet = 0, paint, noTail }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const ctx = useContext(LineContext);
  const c = CAST[id]; if (!c) return <div style={{ position: "absolute", left: x - 150, top: y - 200, color: "red", fontSize: 50 }}>no cast "{id}"</div>;
  const species = c.species ?? "bunny", col = tint ?? c.color, dark = shade(col, -0.35), light = shade(col, 0.55);
  // Outfits: "explorer" = Bobo's blue hoodie + yellow backpack + paw badge; "shawl" = Granny's pink shawl.
  const explorer = c.outfit === "explorer", shawl = c.outfit === "shawl";
  const HOOD = "#2563eb", HOOD_D = "#1e3a8a", PACK = "#facc15", PACK_D = "#a16207";

  // entrance / exit
  const p = at === undefined ? 1 : f < at ? 0 : springIn(f, fps, at, 160);
  const o = (at === undefined ? 1 : Math.min(1, (f - at) / 4)) * (out === undefined ? 1 : 1 - ease(f, out, 8));
  if (o <= 0) return null;

  // talking: open the mouth during this character's words (or forced with talk)
  let mouth = 0;
  if (ctx) {
    const now = (ctx.from + f) / fps;
    const mine = talk || (ctx.line as { speaker?: string }).speaker === id;
    if (mine) for (const w of ctx.line.words) if (now >= w.s && now <= w.e) { mouth = 0.35 + 0.65 * Math.abs(Math.sin(((now - w.s) / Math.max(0.08, w.e - w.s)) * Math.PI * 1.6)); break; }
  }
  // blink every ~3 s, offset per character
  const seed = id.split("").reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const cyc = (f + seed * 7) % (170 + (seed % 40));
  const blink = mood === "sleepy" ? 1 : cyc < 5 ? 1 - Math.abs(cyc - 2.5) / 2.5 : 0;
  // body motion
  const breathe = 1 + Math.sin((f + seed) / 16) * 0.012;
  const bob = walk ? -Math.abs(Math.sin(f / 7)) * 18 : mouth > 0 ? -mouth * 5 : 0;
  const hop = jump !== undefined && f >= jump && f < jump + 24 ? -Math.sin(((f - jump) / 24) * Math.PI) * 120 : 0;
  const step = walk ? Math.sin(f / 7) * 9 : 0;
  const [la, ra0] = arms ?? ARMS[pose]; const ra = pose === "wave" && !arms ? ra0 + Math.sin(f / 5) * 18 : ra0;

  const W = 200 * 2.6 * size, H = 270 * 2.6 * size;
  const [lx, ly] = look;
  const eye = (cx: number) => explorer ? (
    <g>
      <ellipse cx={cx} cy={106} rx={17} ry={20 * (1 - blink * 0.92)} fill="white" stroke="#1e293b" strokeWidth={3} />
      {blink < 0.5 && <>
        <circle cx={cx + 2 + lx * 5} cy={108 + ly * 5} r={mood === "surprised" ? 10 : 13} fill="#7c3f12" />
        <circle cx={cx + 2 + lx * 5} cy={108 + ly * 5} r={mood === "surprised" ? 6 : 8} fill="#1e293b" />
        <circle cx={cx + 7 + lx * 5} cy={102 + ly * 5} r={4.8} fill="white" />
        <circle cx={cx - 3 + lx * 5} cy={114 + ly * 5} r={2.2} fill="white" />
      </>}
    </g>
  ) : (
    <g>
      <ellipse cx={cx} cy={102} rx={15} ry={17 * (1 - blink * 0.92)} fill="white" stroke="#1e293b" strokeWidth={3} />
      {blink < 0.5 && <>
        <circle cx={cx + 3 + lx * 5} cy={104 + ly * 5} r={mood === "surprised" ? 7 : 9} fill="#1e293b" />
        <circle cx={cx + 6 + lx * 5} cy={99 + ly * 5} r={3.2} fill="white" />
      </>}
    </g>
  );
  const brow = (cx: number, side: -1 | 1) => {
    const tilt = { angry: 18, sad: -16, worried: -20, surprised: 0, thinking: side === 1 ? -14 : 6 } as Record<string, number>;
    const t = tilt[mood]; if (t === undefined) return null;
    const lift = mood === "surprised" ? -10 : 0;
    return <line x1={cx - 13} y1={80 + lift} x2={cx + 13} y2={80 + lift} stroke={species === "crow" ? "#cbd5e1" : "#1e293b"} strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * -side} ${cx} ${80 + lift})`} />;
  };
  const mouthEl = () => explorer ? <g transform="translate(100 143) scale(0.82) translate(-100 -132)">{mouthInner()}</g> : species === "elephant" ? <g transform="translate(100 150) scale(1.8 1.25) translate(-100 -132)">{mouthInner()}</g> : species === "donkey" ? <g transform="translate(100 144) scale(1.15 1) translate(-100 -132)">{mouthInner()}</g> : species === "lion" ? <g transform="translate(100 146) scale(1.3 1.2) translate(-100 -132)">{mouthInner()}</g> : species === "croc" ? <g><g transform="translate(100 156) scale(2.3 1.15) translate(-100 -132)">{mouthInner()}</g>{mouth === 0 && (mood === "happy" || mood === "neutral" || mood === "thinking") && [[0.2, 1], [0.35, 1], [0.65, 1], [0.8, 1]].map(([t]) => { const tx = 63.2 + 73.6 * t, ty = (mood === "happy" ? 151.4 + 41.4 * t * (1 - t) : 153); return <path key={t} d={`M${tx - 4.5} ${ty - 1} L${tx} ${ty + 7} L${tx + 4.5} ${ty - 1} Z`} fill="white" stroke={dark} strokeWidth={1.5} strokeLinejoin="round" />; })}</g> : mouthInner();
  const mouthInner = () => {
    if (mouth > 0) return <g><ellipse cx={100} cy={132} rx={13} ry={4 + 12 * mouth} fill="#7f1d1d" /><ellipse cx={100} cy={136 + 6 * mouth} rx={8} ry={3 + 3 * mouth} fill="#fb7185" /></g>;
    switch (mood) {
      case "sad": case "worried": return <path d="M86 138 Q100 126 114 138" fill="none" stroke="#1e293b" strokeWidth={4.5} strokeLinecap="round" />;
      case "surprised": return <ellipse cx={100} cy={134} rx={9} ry={12} fill="#7f1d1d" />;
      case "angry": return <path d="M88 134 H112" stroke="#1e293b" strokeWidth={5} strokeLinecap="round" />;
      case "excited": return <path d="M82 126 Q100 152 118 126 Z" fill="#7f1d1d" stroke="#1e293b" strokeWidth={3} strokeLinejoin="round" />;
      case "sleepy": case "neutral": case "thinking": return <path d="M90 132 Q100 137 110 132" fill="none" stroke="#1e293b" strokeWidth={4.5} strokeLinecap="round" />;
      default: return <path d="M84 128 Q100 146 116 128" fill="none" stroke="#1e293b" strokeWidth={4.5} strokeLinecap="round" />;
    }
  };
  const arm = (sx: number, ang: number, side: -1 | 1) => species === "goose" || species === "crow" ? (
    <g transform={`rotate(${ang * -side} ${sx} 172)`}>
      <path d={`M${sx - 14} 168 Q${sx - 20} 214 ${sx} 236 Q${sx + 20} 214 ${sx + 14} 168 Z`} fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${sx - 8} 206 l8 10 l8 -10 M${sx - 8} 192 l8 10 l8 -10`} fill="none" stroke={shade(col, -0.2)} strokeWidth={2.5} strokeLinecap="round" />
    </g>
  ) : (
    <g transform={`rotate(${ang * -side} ${sx} 172)`}>
      <rect x={sx - 11} y={168} width={22} height={58} rx={11} fill={explorer ? HOOD : col} stroke={explorer ? HOOD_D : dark} strokeWidth={3} />
      {explorer && <><rect x={sx - 12} y={208} width={24} height={8} rx={4} fill={HOOD_D} /><circle cx={sx} cy={224} r={11} fill={col} stroke={dark} strokeWidth={3} /></>}
      {side === 1 && holding && ICONS[holding] && <g transform={`translate(${sx - 24} ${214}) scale(0.48)`}>{ICONS[holding]({ c: colorFor(holding), d: shade(colorFor(holding), -0.42), l: shade(colorFor(holding), 0.78) })}</g>}
    </g>
  );

  const ears = () => {
    switch (species) {
      case "bunny": return <g>{[74, 126].map((ex, i) => <g key={ex} transform={`rotate(${(i ? 1 : -1) * (8 + Math.sin(f / 20 + i) * 3 + earTilt)} ${ex} 60)`}><ellipse cx={ex} cy={18} rx={17} ry={48} fill={col} stroke={dark} strokeWidth={3} /><ellipse cx={ex} cy={22} rx={8} ry={34} fill="#fecdd3" /></g>)}</g>;
      case "bear": return <g>{[48, 152].map((ex) => <g key={ex}><circle cx={ex} cy={56} r={22} fill={col} stroke={dark} strokeWidth={3} /><circle cx={ex} cy={56} r={explorer ? 12 : 11} fill={explorer ? "#f6c1b0" : light} /></g>)}</g>;
      case "fox": return <g>{[56, 144].map((ex, i) => <path key={ex} d={i ? "M124 62 L156 14 L166 74 Z" : "M76 62 L44 14 L34 74 Z"} fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" />)}</g>;
      case "squirrel": return <g>{[60, 140].map((ex, i) => <g key={ex}><ellipse cx={ex} cy={52} rx={15} ry={22} fill={col} stroke={dark} strokeWidth={3} transform={`rotate(${i ? 18 : -18} ${ex} 52)`} /><ellipse cx={ex} cy={56} rx={7} ry={12} fill="#fecdd3" transform={`rotate(${i ? 18 : -18} ${ex} 56)`} /><path d={`M${ex - 4} 32 L${ex + (i ? 10 : -10)} 18 L${ex + 4} 32 Z`} fill={dark} /></g>)}</g>;
      case "deer": return <g>{[0, 1].map((i) => <g key={i}><ellipse cx={i ? 172 : 28} cy={84} rx={30} ry={13} fill={col} stroke={dark} strokeWidth={3} transform={`rotate(${i ? -24 : 24} ${i ? 172 : 28} 84)`} /><ellipse cx={i ? 172 : 28} cy={84} rx={18} ry={6} fill="#fecdd3" transform={`rotate(${i ? -24 : 24} ${i ? 172 : 28} 84)`} /><ellipse cx={i ? 118 : 82} cy={44} rx={7} ry={9} fill={dark} /></g>)}</g>;
      case "cat": return <g>{[0, 1].map((i) => <g key={i} transform={`rotate(${(i ? 1 : -1) * earTilt} ${i ? 132 : 68} 62)`}><path d={i ? "M126 58 L152 26 L160 76 Z" : "M74 58 L48 26 L40 76 Z"} fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" /><path d={i ? "M132 60 L148 40 L152 70 Z" : "M68 60 L52 40 L48 70 Z"} fill="#fecdd3" /></g>)}</g>;
      case "jackal": return <g>{[0, 1].map((i) => <g key={i} transform={`rotate(${(i ? 1 : -1) * earTilt} ${i ? 132 : 68} 60)`}><path d={i ? "M118 58 L150 -14 L168 70 Z" : "M82 58 L50 -14 L32 70 Z"} fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" /><path d={i ? "M128 58 L148 8 L158 64 Z" : "M72 58 L52 8 L42 64 Z"} fill="#fecdd3" opacity={0.9} /></g>)}</g>;
      case "mouse": return <g>{[0, 1].map((i) => <g key={i} transform={`rotate(${(i ? 1 : -1) * (6 + Math.sin(f / 22 + i) * 3 + earTilt)} ${i ? 140 : 60} 70)`}><circle cx={i ? 150 : 50} cy={50} r={36} fill={col} stroke={dark} strokeWidth={3} /><circle cx={i ? 150 : 50} cy={52} r={23} fill="#fbcfe8" /></g>)}</g>;
      case "elephant": return <g>{[0, 1].map((i) => <g key={i} transform={`rotate(${(i ? 1 : -1) * (Math.sin(f / 18 + i * 0.7) * 6 + earTilt)} ${i ? 150 : 50} 96)`}><path d={i ? "M140 70 Q206 40 212 110 Q214 170 150 158 Q132 120 140 70 Z" : "M60 70 Q-6 40 -12 110 Q-14 170 50 158 Q68 120 60 70 Z"} fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" /><path d={i ? "M150 82 Q194 66 196 112 Q196 148 158 144 Q146 116 150 82 Z" : "M50 82 Q6 66 4 112 Q4 148 42 144 Q54 116 50 82 Z"} fill="#fbcfe8" opacity={0.85} /></g>)}</g>;
      case "monkey": return <g>{[0, 1].map((i) => <g key={i} transform={`rotate(${(i ? 1 : -1) * earTilt} ${i ? 150 : 50} 104)`}><circle cx={i ? 166 : 34} cy={104} r={25} fill={col} stroke={dark} strokeWidth={3} /><circle cx={i ? 166 : 34} cy={104} r={14} fill="#f3c9a8" /></g>)}</g>;
      case "croc": return null;
      case "donkey": return <g>{[0, 1].map((i) => { const ex = i ? 126 : 74; const droop = mood === "sad" || mood === "worried" ? 66 : 0; const ang = (i ? 1 : -1) * (12 + droop + Math.sin(f / 20 + i) * 3 + earTilt); return <g key={i} transform={`rotate(${ang} ${ex} 58)`}><path d={`M${ex - 19} 60 Q${ex - 24} -6 ${ex} -54 Q${ex + 24} -6 ${ex + 19} 60 Z`} fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" /><path d={`M${ex - 9} 52 Q${ex - 12} 2 ${ex} -30 Q${ex + 12} 2 ${ex + 9} 52 Z`} fill="#fecdd3" /><path d={`M${ex - 14} -22 Q${ex} -66 ${ex + 14} -22 Q${ex} -30 ${ex - 14} -22 Z`} fill={shade(col, -0.5)} /></g>; })}</g>;
      case "lion": { const mane = c.accent ?? "#c2560c", md = shade(mane, -0.35), ml = shade(mane, 0.25);
        const tuft = (k: number, n: number, R: number, r: number, fill: string) => { const a = (k / n) * Math.PI * 2 + Math.sin(f / 26 + k) * 0.03; const down = Math.max(0, Math.sin(a)); const rr = R - wet * 10; const cx = 100 + Math.cos(a) * rr * (1 - wet * 0.18), cy = 106 + Math.sin(a) * rr + wet * (14 + down * 22);
          return <ellipse key={fill + k} cx={cx} cy={cy} rx={r * (1 - wet * 0.3)} ry={r * (1 + wet * 0.55)} fill={fill} stroke={md} strokeWidth={3} transform={`rotate(${(a * 180) / Math.PI - 90} ${cx} ${cy})`} />; };
        return <g>{Array.from({ length: 16 }, (_, k) => tuft(k, 16, 78, 28, mane))}{Array.from({ length: 14 }, (_, k) => tuft(k + 0.5, 14, 66, 22, ml))}
          {[0, 1].map((i) => <g key={i} transform={`rotate(${(i ? 1 : -1) * (earTilt + wet * 30)} ${i ? 140 : 60} 58)`}><circle cx={i ? 140 : 60} cy={50} r={18} fill={col} stroke={dark} strokeWidth={3} /><circle cx={i ? 140 : 60} cy={51} r={9} fill="#fecdd3" /></g>)}</g>; }
      case "beaver": return <g>{[0, 1].map((i) => <g key={i}><circle cx={i ? 146 : 54} cy={58} r={17} fill={col} stroke={dark} strokeWidth={3} /><circle cx={i ? 146 : 54} cy={58} r={8} fill={dark} /></g>)}</g>;
      case "crow": return <g>{[[-16, -22], [0, -30], [16, -20]].map(([dx, h], i) => <path key={i} d={`M${100 + dx - 7} 48 Q${100 + dx * 1.6} ${48 + h - 8} ${100 + dx * 1.3 + 4} ${48 + h} Q${100 + dx + 8} ${40 + h / 2} ${100 + dx + 7} 48 Z`} fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" transform={`rotate(${Math.sin(f / 14 + i) * 4} ${100 + dx} 48)`} />)}</g>;
      case "goose": return <path d="M92 44 Q90 22 102 30 Q106 14 112 34 Q118 26 114 46 Z" fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" />;
      default: return null;
    }
  };
  const tail = () => {
    const sw = Math.sin(f / 14) * 6;
    if (species === "fox") return <g transform={`rotate(${sw} 140 220)`}><path d="M140 222 C190 220 205 160 182 140 C176 176 160 196 136 200 Z" fill={col} stroke={dark} strokeWidth={3} /><path d="M182 140 C192 150 192 164 186 172 C180 160 178 150 182 140 Z" fill="white" /></g>;
    if (species === "jackal") return <g transform={`rotate(${sw} 138 222)`}><path d="M136 226 C176 232 206 206 212 166 C214 146 204 128 196 120 C196 150 180 176 150 196 C140 202 134 210 136 226 Z" fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" /><path d="M196 120 C206 128 214 146 212 166 C204 160 198 146 196 120 Z" fill={shade(col, -0.55)} stroke={dark} strokeWidth={2} /></g>;
    if (species === "cat") { const td = `M142 226 C178 226 176 ${176 + sw} 188 ${150 + sw}`; const tw = 13 + puff * 24;
      return <g>{puff > 0 && <path d={td} fill="none" stroke={dark} strokeWidth={tw + 6} strokeLinecap="round" strokeDasharray="5 7" />}<path d={td} fill="none" stroke={c.stripes ? col : dark} strokeWidth={tw} strokeLinecap="round" />
        {c.stripes && <path d={td} fill="none" stroke={c.stripes} strokeWidth={tw} strokeDasharray="9 11" strokeDashoffset={-6} />}</g>; }
    if (species === "squirrel") return <g transform={`rotate(${sw * 0.7} 140 230)`}><path d="M132 236 C196 240 214 170 188 120 C176 92 140 84 128 108 C150 104 168 118 164 140 C158 170 130 186 126 210 Z" fill={col} stroke={dark} strokeWidth={3} /><path d="M176 124 C190 150 186 190 160 212" stroke={light} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} /></g>;
    if (species === "deer") return <ellipse cx={150} cy={196} rx={11} ry={14} fill="white" stroke={dark} strokeWidth={2} />;
    if (species === "crow") return <g transform={`rotate(${sw * 0.5} 140 216)`}>{[-14, 0, 14].map((a) => <path key={a} d="M136 206 Q176 196 200 214 Q178 228 136 226 Z" fill={shade(col, -0.12)} stroke={dark} strokeWidth={3} strokeLinejoin="round" transform={`rotate(${a} 136 216)`} />)}</g>;
    if (species === "goose") return <g transform={`rotate(${sw * 0.5} 146 214)`}><path d="M140 200 L182 186 L172 204 L188 210 L168 222 L140 230 Z" fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" /></g>;
    if (species === "mouse") return <path d={`M140 228 C188 236 214 ${200 + sw} 196 ${160 + sw} C188 ${144 + sw} 204 ${130 + sw} 214 ${136 + sw}`} fill="none" stroke="#f9a8d4" strokeWidth={6} strokeLinecap="round" />;
    if (species === "elephant") return <g transform={`rotate(${sw} 146 222)`}><path d="M146 222 Q170 226 178 246" fill="none" stroke={dark} strokeWidth={6} strokeLinecap="round" /><path d="M172 242 l8 14 l6 -12 Z" fill={dark} /></g>;
    if (species === "monkey") return <g transform={`rotate(${sw * 0.8} 140 226)`}><path d="M138 228 C196 236 222 186 204 152 C192 128 160 136 166 160 C170 176 190 172 188 158" fill="none" stroke={dark} strokeWidth={15} strokeLinecap="round" /><path d="M138 228 C196 236 222 186 204 152 C192 128 160 136 166 160 C170 176 190 172 188 158" fill="none" stroke={col} strokeWidth={9} strokeLinecap="round" /></g>;
    if (species === "croc") return <g transform={`rotate(${sw * 0.5} 140 230)`}><path d="M132 240 C180 250 224 240 248 210 C220 218 182 218 144 204 Z" fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" />{[[172, 220], [200, 222], [226, 216]].map(([tx, ty]) => <path key={tx} d={`M${tx - 9} ${ty} L${tx} ${ty - 14} L${tx + 9} ${ty - 2} Z`} fill={shade(col, -0.15)} stroke={dark} strokeWidth={2} strokeLinejoin="round" />)}</g>;
    if (species === "donkey") return <g transform={`rotate(${sw} 142 222)`}><path d="M142 222 Q178 226 184 258" fill="none" stroke={dark} strokeWidth={6} strokeLinecap="round" /><path d="M177 248 Q186 240 195 250 Q199 272 184 282 Q171 274 177 248 Z" fill="#57534e" stroke={dark} strokeWidth={2} strokeLinejoin="round" /></g>;
    if (species === "lion") { const mane = c.accent ?? "#c2560c"; return <g transform={`rotate(${sw} 140 226)`}><path d={`M138 230 C180 238 200 ${214 + wet * 30} 198 ${178 + wet * 40}`} fill="none" stroke={dark} strokeWidth={12} strokeLinecap="round" /><path d={`M138 230 C180 238 200 ${214 + wet * 30} 198 ${178 + wet * 40}`} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" /><ellipse cx={198} cy={168 + wet * 46} rx={13} ry={18 + wet * 6} fill={mane} stroke={shade(mane, -0.35)} strokeWidth={3} transform={`rotate(${-10 + wet * 20} 198 ${168 + wet * 46})`} /></g>; }
    if (species === "beaver") return <g transform={`rotate(${sw * 0.4} 138 238)`}><ellipse cx={188} cy={236} rx={50} ry={25} fill="#6b4a2e" stroke="#3b2414" strokeWidth={3} transform="rotate(-24 188 236)" /><path d="M160 232 L210 212 M168 246 L222 224 M176 214 L196 256 M196 206 L214 246" stroke="#4a3220" strokeWidth={2.5} strokeLinecap="round" /></g>;
    if (species === "bunny") return <circle cx={152} cy={222} r={14} fill="white" stroke={dark} strokeWidth={2} />;
    return null;
  };
  const bodyEl = species === "turtle"
    ? <g><ellipse cx={100} cy={204} rx={70} ry={50} fill={c.shell ?? "#a16207"} stroke={c.shell ? shade(c.shell, -0.4) : "#713f12"} strokeWidth={4} />
        <path d="M60 196 L80 176 H120 L140 196 L120 216 H80 Z" fill={c.shell ? shade(c.shell, 0.3) : "#ca8a04"} stroke={c.shell ? shade(c.shell, -0.4) : "#713f12"} strokeWidth={3} />
        {c.shell && [[48, 210], [152, 210], [100, 172]].map(([sx, sy]) => <circle key={sx} cx={sx} cy={sy} r={8} fill={shade(c.shell!, 0.3)} stroke={shade(c.shell!, -0.4)} strokeWidth={2} />)}
        <ellipse cx={100} cy={240} rx={60} ry={14} fill={light} /></g>
    : explorer
    ? <g>
        <ellipse cx={100} cy={200} rx={56} ry={56} fill={HOOD} stroke={HOOD_D} strokeWidth={3} />
        <path d="M70 222 Q100 214 130 222 L126 246 Q100 252 74 246 Z" fill="#1d4ed8" stroke={HOOD_D} strokeWidth={2.5} />
        <line x1={100} y1={160} x2={100} y2={252} stroke={HOOD_D} strokeWidth={3} />
        <path d="M78 150 Q74 180 54 202" stroke={PACK} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M122 150 Q126 180 146 202" stroke={PACK} strokeWidth={10} fill="none" strokeLinecap="round" />
        <circle cx={112} cy={186} r={11} fill={PACK} stroke={PACK_D} strokeWidth={2.5} />
        <ellipse cx={112} cy={189} rx={4.5} ry={3.6} fill={PACK_D} />
        {[[106, 182], [110, 179], [114, 179], [118, 182]].map(([tx, ty]) => <circle key={tx} cx={tx} cy={ty} r={1.8} fill={PACK_D} />)}
      </g>
    : species === "crow"
    ? <g><ellipse cx={100} cy={204} rx={56} ry={54} fill={col} stroke={dark} strokeWidth={3} /><ellipse cx={100} cy={214} rx={32} ry={34} fill={shade(col, 0.28)} />
        {[[88, 206], [100, 220], [112, 206]].map(([fx, fy]) => <path key={fx * fy} d={`M${fx - 8} ${fy} q8 8 16 0`} fill="none" stroke={shade(col, 0.5)} strokeWidth={3} strokeLinecap="round" />)}
        <path d="M66 176 Q78 168 90 176" stroke={shade(col, 0.45)} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} /></g>
    : species === "goose"
    ? <g><ellipse cx={100} cy={204} rx={60} ry={54} fill={col} stroke={dark} strokeWidth={3} />
        {[[84, 214], [100, 226], [116, 214], [100, 202]].map(([fx, fy]) => <path key={fx * fy} d={`M${fx - 9} ${fy} q9 9 18 0`} fill="none" stroke={shade(col, -0.18)} strokeWidth={3} strokeLinecap="round" />)}
        {c.accent && <path d="M62 160 Q100 180 138 160 L140 172 Q100 194 60 172 Z" fill={c.accent} stroke={shade(c.accent, -0.35)} strokeWidth={3} strokeLinejoin="round" />}
      </g>
    : <g><ellipse cx={100} cy={200} rx={56} ry={56} fill={col} stroke={dark} strokeWidth={3} /><ellipse cx={100} cy={212} rx={34} ry={36} fill={light} />
        {species === "croc" && [184, 200, 216, 232].map((by) => <path key={by} d={`M${100 - 30 + Math.abs(by - 208) * 0.4} ${by} H${130 - Math.abs(by - 208) * 0.4}`} stroke={shade(col, 0.15)} strokeWidth={3} strokeLinecap="round" />)}
        {species === "cat" && c.stripes && [[-1, 182], [-1, 204], [-1, 226], [1, 182], [1, 204], [1, 226]].map(([sd, sy]) => <path key={sd * sy} d={`M${100 + sd * 56} ${sy} q${-sd * 14} 4 ${-sd * 22} 12`} stroke={c.stripes} strokeWidth={6} fill="none" strokeLinecap="round" />)}
        {species === "beaver" && <g><rect x={44} y={222} width={112} height={16} rx={7} fill={c.accent ?? "#92400e"} stroke="#5b2a0b" strokeWidth={3} /><rect x={92} y={220} width={16} height={20} rx={3} fill="#facc15" stroke="#a16207" strokeWidth={2.5} /><rect x={58} y={226} width={20} height={24} rx={4} fill={shade(c.accent ?? "#92400e", 0.2)} stroke="#5b2a0b" strokeWidth={2.5} /><path d="M126 214 L130 250" stroke="#f59e0b" strokeWidth={6} strokeLinecap="round" /><path d="M130 250 l-2 6" stroke="#1e293b" strokeWidth={3} /><rect x={122} y={226} width={22} height={22} rx={4} fill={shade(c.accent ?? "#92400e", 0.2)} stroke="#5b2a0b" strokeWidth={2.5} /></g>}
        {species === "deer" && [[62, 178], [72, 200], [138, 180], [130, 204], [60, 222], [142, 226]].map(([sx, sy]) => <circle key={sx * sy} cx={sx} cy={sy} r={5} fill="white" opacity={0.9} />)}
        {species === "elephant" && c.accent && <g>{Array.from({ length: 9 }, (_, k) => { const t = k / 8, gx = 52 + t * 96, gy = 166 + Math.sin(t * Math.PI) * 26; return <g key={k}><circle cx={gx} cy={gy} r={8} fill={c.accent} stroke="#a3a3a3" strokeWidth={1.5} /><circle cx={gx} cy={gy} r={2.6} fill="#fde047" /></g>; })}<path d="M98 196 l2 18 M104 194 l2 16" stroke="#16a34a" strokeWidth={3} /><circle cx={100} cy={216} r={7} fill="#f472b6" /></g>}
        {shawl && <><path d="M44 170 Q100 196 156 170 L162 192 Q100 222 38 192 Z" fill="#f9a8d4" stroke="#db2777" strokeWidth={3} strokeLinejoin="round" />
          <path d="M126 196 L140 244 L156 240 L150 190 Z" fill="#f9a8d4" stroke="#db2777" strokeWidth={3} strokeLinejoin="round" />
          {[142, 148, 154].map((tx) => <line key={tx} x1={tx} y1={242} x2={tx + 1} y2={252} stroke="#db2777" strokeWidth={3} strokeLinecap="round" />)}
          {[60, 84, 108].map((dx) => <circle key={dx} cx={dx + 8} cy={190 + (dx === 84 ? 6 : 2)} r={3.5} fill="white" />)}</>}
      </g>;
  // Behind the body: the yellow backpack peeking out on the back side; behind the head: the hood.
  const packEl = explorer && <g><rect x={22} y={150} width={46} height={92} rx={16} fill={PACK} stroke={PACK_D} strokeWidth={3} /><rect x={26} y={200} width={20} height={26} rx={6} fill="#fde047" stroke={PACK_D} strokeWidth={2.5} /></g>;
  const hoodEl = explorer && <g><path d="M38 150 Q40 106 70 96 L130 96 Q160 106 162 150 Q100 176 38 150 Z" fill={HOOD} stroke={HOOD_D} strokeWidth={3} />
  </g>;
  const stringsEl = explorer && <g><path d="M90 158 L88 180 M110 158 L112 180" stroke="white" strokeWidth={3} strokeLinecap="round" /><circle cx={88} cy={182} r={3} fill="white" /><circle cx={112} cy={182} r={3} fill="white" /></g>;

  return (
    <div style={{ position: "absolute", left: x - W / 2, top: y - H + 10 * size, width: W, height: H, opacity: o,
      transform: `translateY(${(bob + hop) * size}px) scale(${0.3 + 0.7 * p})`, transformOrigin: "50% 100%" }}>
      <svg width={W} height={H} viewBox="0 0 200 270" style={{ overflow: "visible", transform: face === "left" ? "scaleX(-1)" : undefined }}>
        <ellipse cx={100} cy={262} rx={62} ry={9} fill="rgba(30,41,59,0.18)" transform={`scale(${1 - hop / 400} 1)`} style={{ transformOrigin: "100px 262px" }} />
        {!noTail && tail()}
        {species === "goose" || species === "crow" ? [76 - step, 124 + step].map((fx, i) => <path key={i} d={`M${fx - 22} 262 L${fx} 240 L${fx + 22} 262 Q${fx} 254 ${fx - 22} 262 Z`} fill={species === "crow" ? (c.accent ?? "#f59e0b") : "#f97316"} stroke={species === "crow" ? shade(c.accent ?? "#f59e0b", -0.4) : "#c2410c"} strokeWidth={3} strokeLinejoin="round" />)
          : <><ellipse cx={76 - step} cy={252} rx={22} ry={12} fill={dark} />
        <ellipse cx={124 + step} cy={252} rx={22} ry={12} fill={dark} /></>}
        <g transform={`scale(1 ${breathe})`} style={{ transformOrigin: "100px 260px" }}>
          {packEl}
          {!noArms && arm(50, la, -1)}
          {hoodEl}
          {bodyEl}
          {stringsEl}
          {!noArms && arm(150, ra, 1)}
          <g transform={pose === "think" ? "rotate(-6 100 110)" : undefined}><g transform={explorer ? "translate(100 160) scale(1.16) translate(-100 -160)" : undefined}>
            {ears()}
            {explorer && <path d="M86 46 Q88 26 96 40 Q100 20 106 40 Q114 26 114 46 Z" fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" />}
            <circle cx={100} cy={102} r={62} fill={species === "turtle" ? col : col} stroke={dark} strokeWidth={3} />
            {species === "fox" && <path d="M64 118 Q100 168 136 118 Q118 104 100 116 Q82 104 64 118 Z" fill="white" />}
            {species === "deer" && <ellipse cx={100} cy={130} rx={26} ry={18} fill={light} />}
            {species === "beaver" && <><ellipse cx={100} cy={130} rx={34} ry={23} fill={light} /><ellipse cx={100} cy={115} rx={12} ry={8} fill="#3b2414" /><ellipse cx={96} cy={112} rx={4} ry={2.4} fill="white" opacity={0.8} /></>}
            {species === "donkey" && <><path d="M78 54 Q80 30 90 44 Q94 22 101 42 Q108 22 112 44 Q122 30 122 56 Q100 46 78 54 Z" fill="#57534e" stroke={dark} strokeWidth={2.5} strokeLinejoin="round" />
              <ellipse cx={100} cy={136} rx={40} ry={29} fill="#ece7e4" stroke={dark} strokeWidth={2.5} />
              {[[87, 126], [113, 126]].map(([nx, ny]) => <ellipse key={nx} cx={nx} cy={ny} rx={4.5} ry={3.2} fill="#44403c" />)}</>}
            {species === "monkey" && <g fill="#f3d9b8"><circle cx={80} cy={100} r={27} /><circle cx={120} cy={100} r={27} /><ellipse cx={100} cy={130} rx={40} ry={27} /><path d="M88 42 Q90 22 98 36 Q102 16 108 36 Q116 24 114 44 Z" fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" /></g>}
            {species === "croc" && <>{[[100, 46], [84, 52], [116, 52]].map(([rx, ry]) => <path key={rx} d={`M${rx - 7} ${ry + 6} L${rx} ${ry - 8} L${rx + 7} ${ry + 6} Z`} fill={shade(col, -0.15)} stroke={dark} strokeWidth={2} strokeLinejoin="round" />)}
              {[[100, 64], [86, 72], [114, 72]].map(([sx, sy]) => <ellipse key={sx} cx={sx} cy={sy} rx={7} ry={5} fill={shade(col, 0.22)} />)}
              <path d="M44 128 Q40 104 70 108 Q100 112 130 108 Q160 104 156 128 L154 170 Q150 192 100 194 Q50 192 46 170 Z" fill={shade(col, 0.26)} stroke={dark} strokeWidth={3} strokeLinejoin="round" />
              <path d="M58 122 Q100 128 142 122" stroke={shade(col, 0.45)} strokeWidth={4} fill="none" strokeLinecap="round" />
              {[[88, 120], [112, 120]].map(([nx, ny]) => <g key={nx}><circle cx={nx} cy={ny} r={7} fill={shade(col, 0.1)} stroke={dark} strokeWidth={2} /><ellipse cx={nx} cy={ny} rx={3} ry={2.2} fill={dark} /></g>)}</>}
            {species === "jackal" && <><path d="M62 120 Q100 172 138 120 Q120 110 100 118 Q80 110 62 120 Z" fill={light} /><path d="M70 76 Q78 66 90 72 M130 76 Q122 66 110 72" stroke={shade(col, -0.2)} strokeWidth={4} fill="none" strokeLinecap="round" /></>}
            {species === "lion" && <><ellipse cx={100} cy={132} rx={34} ry={22} fill={light} /><path d="M86 112 Q100 106 114 112 Q110 124 100 127 Q90 124 86 112 Z" fill="#7c2d12" stroke="#431407" strokeWidth={2.5} strokeLinejoin="round" />{[-1, 1].map((s3) => <g key={s3} fill={shade(col, -0.3)}>{[[16, 134], [24, 128], [24, 140]].map(([dx, dy]) => <circle key={dx * dy} cx={100 + s3 * dx} cy={dy} r={2.4} />)}</g>)}</>}
            {species === "squirrel" && <><ellipse cx={100} cy={130} rx={24} ry={16} fill={light} /><path d="M96 138 V146 M104 138 V146" stroke="white" strokeWidth={5} /></>}
            {c.accessory === "flower" && <g>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={126 + Math.cos((a * Math.PI) / 180) * 9} cy={46 + Math.sin((a * Math.PI) / 180) * 9} r={8} fill="#f472b6" stroke="#db2777" strokeWidth={1.5} />)}<circle cx={126} cy={46} r={6} fill="#fde047" /></g>}
            {species === "bear" && <ellipse cx={100} cy={explorer ? 134 : 128} rx={explorer ? 25 : 28} ry={explorer ? 17 : 20} fill={explorer ? "#f3dcc0" : light} />}
            {species === "cat" && c.stripes && <g stroke={c.stripes} strokeWidth={6} fill="none" strokeLinecap="round"><path d="M100 42 V62" /><path d="M84 46 Q86 56 82 64" /><path d="M116 46 Q114 56 118 64" />{[-1, 1].map((sd) => <g key={sd}><path d={`M${100 + sd * 62} ${92} h${-sd * 16}`} /><path d={`M${100 + sd * 61} ${106} h${-sd * 13}`} /></g>)}</g>}
            {species === "cat" && <g stroke="#1e293b" strokeWidth={2.4} strokeLinecap="round">{[-1, 1].map((s) => <g key={s}><line x1={100 + s * 22} y1={124} x2={100 + s * 56} y2={116} /><line x1={100 + s * 22} y1={130} x2={100 + s * 56} y2={134} /></g>)}</g>}
            {species === "mouse" && <><ellipse cx={100} cy={126} rx={26} ry={18} fill={light} /><g stroke="#1e293b" strokeWidth={2.2} strokeLinecap="round">{[-1, 1].map((s2) => <g key={s2}><line x1={100 + s2 * 20} y1={120} x2={100 + s2 * 58} y2={110} /><line x1={100 + s2 * 20} y1={126} x2={100 + s2 * 60} y2={128} /></g>)}</g></>}
            {eye(78)}{eye(122)}
            {brow(78, -1)}{brow(122, 1)}
            {species === "croc" && [78, 122].map((cx) => <path key={cx} d={`M${cx - 25} 95 C${cx - 26} 62 ${cx + 26} 62 ${cx + 25} 95 Q${cx} 84 ${cx - 25} 95 Z`} fill={shade(col, -0.06)} stroke={dark} strokeWidth={3} strokeLinejoin="round" />)}
            {explorer
              ? <><ellipse cx={60} cy={130} rx={13} ry={8} fill="#fb7185" opacity={0.55} /><ellipse cx={140} cy={130} rx={13} ry={8} fill="#fb7185" opacity={0.55} />
</>
              : <><circle cx={62} cy={124} r={10} fill="#fb7185" opacity={0.38} />
                  <circle cx={138} cy={124} r={10} fill="#fb7185" opacity={0.38} />
                  {species !== "goose" && species !== "crow" && species !== "mouse" && species !== "elephant" && species !== "croc" && species !== "monkey" && species !== "donkey" && species !== "lion" && species !== "beaver" && <ellipse cx={100} cy={118} rx={species === "bear" ? 9 : 6} ry={species === "bear" ? 6 : 4.5} fill="#1e293b" />}</>}
            {species === "crow" ? (() => { const bk = c.accent ?? "#f59e0b", bd = shade(bk, -0.42); return <g>
                <path d={`M88 ${126 + mouth * 6} L112 ${126 + mouth * 6} L100 ${150 + mouth * 9} Z`} fill={shade(bk, -0.12)} stroke={bd} strokeWidth={3} strokeLinejoin="round" />
                <path d="M82 120 Q100 106 118 120 L100 142 Z" fill={bk} stroke={bd} strokeWidth={3} strokeLinejoin="round" />
                <circle cx={94} cy={118} r={2.2} fill={bd} /><circle cx={106} cy={118} r={2.2} fill={bd} />
              </g>; })() : species === "goose" ? <g>
                <path d={`M76 ${128 + mouth * 4} Q100 ${148 + mouth * 14} 124 ${128 + mouth * 4} Q100 ${136 + mouth * 8} 76 ${128 + mouth * 4} Z`} fill="#ea580c" stroke="#9a3412" strokeWidth={3} strokeLinejoin="round" />
                <path d="M74 124 Q100 104 126 124 Q100 136 74 124 Z" fill="#fb923c" stroke="#9a3412" strokeWidth={3} strokeLinejoin="round" />
                <circle cx={92} cy={118} r={2.5} fill="#9a3412" /><circle cx={108} cy={118} r={2.5} fill="#9a3412" />
              </g> : mouthEl()}
            {species === "beaver" && <g><path d={`M91 ${126 + mouth * 2} h18 v14 q0 4 -4 4 h-10 q-4 0 -4 -4 Z`} fill="white" stroke="#1e293b" strokeWidth={2.5} strokeLinejoin="round" /><line x1={100} y1={127 + mouth * 2} x2={100} y2={144 + mouth * 2} stroke="#1e293b" strokeWidth={2} /></g>}
            {species === "monkey" && <><ellipse cx={95} cy={119} rx={3} ry={2.4} fill="#1e293b" /><ellipse cx={105} cy={119} rx={3} ry={2.4} fill="#1e293b" /></>}
            {species === "mouse" && <><ellipse cx={100} cy={116} rx={9} ry={7} fill="#f472b6" stroke="#be185d" strokeWidth={2} /><circle cx={97} cy={114} r={2.2} fill="white" /></>}
            {species === "elephant" && <Trunk col={col} dark={dark} lift={mouth > 0 ? mouth * 8 : 0} sway={Math.sin(f / 15 + seed) * 4} />}
            {explorer && <><path d="M91 121 Q100 116 109 121 Q109 130 100 133 Q91 130 91 121 Z" fill="#3b2314" /><ellipse cx={96.5} cy={121.5} rx={3.2} ry={1.8} fill="white" opacity={0.85} /></>}
            {paint && <g><ellipse cx={100} cy={118} rx={14} ry={11} fill={paint} stroke={shade(paint, -0.35)} strokeWidth={2.5} /><ellipse cx={95} cy={114} rx={4} ry={2.5} fill="white" opacity={0.7} /><path d="M108 126 q2 8 -1 12" stroke={paint} strokeWidth={5} strokeLinecap="round" fill="none" /></g>}
            {specs && <Specs on={specs} color={specsColor} />}
            {hat && <SunHat color={hat} />}
            {crown && <LeafCrown />}
            {mood === "sleepy" && <text x={150} y={40} fontSize={30} fontWeight={900} fill="#64748b" fontFamily="Rubik">z</text>}
          </g></g>
          {scarf && <Scarf color={scarf} sway={Math.sin(f / 12 + seed) * 5} />}
          {towel && <Towel color={towel} />}
        </g>
        {boots && [76 - step, 124 + step].map((bx, i) => <Boot key={i} x={bx} color={boots} />)}
      </svg>
    </div>
  );
};

/** An elephant's trunk hanging from the middle of the face, its tip curling up a little (200x270 head space). */
const Trunk: React.FC<{ col: string; dark: string; lift?: number; sway?: number }> = ({ col, dark, lift = 0, sway = 0 }) => (
  <g transform={`rotate(${sway} 100 112)`}>
    <path d={`M86 108 Q84 150 90 178 Q96 ${200 - lift} ${114 + lift * 0.6} ${198 - lift * 1.4} Q128 ${192 - lift * 1.4} 124 ${180 - lift} Q110 ${184 - lift} 108 168 Q108 140 114 108 Z`} fill={col} stroke={dark} strokeWidth={3} strokeLinejoin="round" />
    {[140, 156, 170].map((ty) => <path key={ty} d={`M90 ${ty} q9 5 18 0`} fill="none" stroke={dark} strokeWidth={2.2} strokeLinecap="round" opacity={0.6} />)}
  </g>
);

/** A lumpy hand-knitted scarf in the character's 200x270 space: a collar under the chin plus one hanging end with fringe. */
const Scarf: React.FC<{ color: string; sway: number }> = ({ color, sway }) => {
  const d = shade(color, -0.35), l = shade(color, 0.45);
  return (
    <g>
      <g transform={`rotate(${sway} 122 186)`}>
        <path d="M110 182 L136 180 L142 248 L116 250 Z" fill={color} stroke={d} strokeWidth={3} strokeLinejoin="round" />
        {[200, 222].map((yy) => <path key={yy} d={`M${113 + (yy - 182) * 0.05} ${yy} L${138 + (yy - 182) * 0.09} ${yy - 1}`} stroke={l} strokeWidth={6} />)}
        {[118, 125, 132, 139].map((fx) => <line key={fx} x1={fx} y1={249} x2={fx + 1} y2={262} stroke={d} strokeWidth={3} strokeLinecap="round" />)}
      </g>
      <path d="M46 158 Q100 194 154 158 L158 182 Q100 218 42 182 Z" fill={color} stroke={d} strokeWidth={3} strokeLinejoin="round" />
      {[[56, 172], [78, 184], [100, 190], [122, 184], [144, 172]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={9} ry={11} fill={i % 2 ? l : shade(color, 0.15)} stroke={d} strokeWidth={2} />)}
    </g>
  );
};

/** A crown of green leaves and little flowers on top of the head (200x270 space). */
const LeafCrown: React.FC = () => (
  <g>
    {[-60, -40, -20, 0, 20, 40, 60].map((a, i) => <ellipse key={a} cx={100 + Math.sin((a * Math.PI) / 180) * 56} cy={50 - Math.cos((a * Math.PI) / 180) * 14} rx={11} ry={24} fill={i % 2 ? "#22c55e" : "#4ade80"} stroke="#15803d" strokeWidth={3} transform={`rotate(${a * 0.9} ${100 + Math.sin((a * Math.PI) / 180) * 56} ${50 - Math.cos((a * Math.PI) / 180) * 14})`} />)}
    <path d="M44 58 Q100 40 156 58" stroke="#a16207" strokeWidth={7} fill="none" strokeLinecap="round" />
    {[[62, 50, "#f472b6"], [100, 40, "#fde047"], [138, 50, "#f472b6"]].map(([fx, fy, fc]) => <g key={fx as number}>{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={(fx as number) + Math.cos((r * Math.PI) / 180) * 7} cy={(fy as number) + Math.sin((r * Math.PI) / 180) * 7} r={6.5} fill={fc as string} stroke="#be185d" strokeWidth={1.2} />)}<circle cx={fx as number} cy={fy as number} r={5} fill="#fb923c" /></g>)}
  </g>
);

/** A floppy sun hat on top of the head (200x270 space). */
const SunHat: React.FC<{ color: string }> = ({ color }) => {
  const d = shade(color, -0.35);
  return (
    <g transform="rotate(-6 100 50)">
      <ellipse cx={100} cy={52} rx={86} ry={18} fill={color} stroke={d} strokeWidth={3} />
      <path d="M58 52 Q60 6 100 6 Q140 6 142 52 Z" fill={color} stroke={d} strokeWidth={3} strokeLinejoin="round" />
      <path d="M60 42 Q100 52 140 42 L141 52 Q100 60 59 52 Z" fill="#f472b6" />
      <circle cx={132} cy={46} r={8} fill="#fde047" stroke="#ca8a04" strokeWidth={2} />
    </g>
  );
};

/** A fluffy striped towel over the shoulders (200x270 space). */
const Towel: React.FC<{ color: string }> = ({ color }) => {
  const d = shade(color, -0.3), l = shade(color, 0.5);
  return (
    <g>
      <path d="M36 156 Q100 196 164 156 L170 238 Q152 248 138 238 L134 190 Q100 208 66 190 L62 238 Q48 248 30 238 Z" fill={color} stroke={d} strokeWidth={3} strokeLinejoin="round" />
      <path d="M33 214 L64 214 M136 214 L168 214" stroke={l} strokeWidth={8} />
      <path d="M44 170 Q100 200 156 170" stroke={l} strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** A shiny rain boot on one foot (200x270 space, x = foot centre). */
const Boot: React.FC<{ x: number; color: string }> = ({ x, color }) => {
  const d = shade(color, -0.35);
  return (
    <g>
      <path d={`M${x - 16} 228 H${x + 14} V250 Q${x + 34} 250 ${x + 34} 262 H${x - 20} Z`} fill={color} stroke={d} strokeWidth={3} strokeLinejoin="round" />
      <rect x={x - 19} y={224} width={36} height={9} rx={4} fill={shade(color, 0.3)} stroke={d} strokeWidth={2.5} />
      <path d={`M${x - 9} 236 V248`} stroke="white" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

/** Round glasses in the character's 200x270 head space. */
const Specs: React.FC<{ on: "eyes" | "head"; color: string }> = ({ on, color }) => {
  const head = on === "head";
  const cy = head ? 44 : 103, r = head ? 19 : 23, dx = head ? 21 : 23;
  return (
    <g transform={head ? "rotate(-4 100 44)" : undefined}>
      {!head && <><path d={`M${100 - dx - r} ${cy - 4} L40 ${cy - 10}`} stroke={color} strokeWidth={5} strokeLinecap="round" /><path d={`M${100 + dx + r} ${cy - 4} L160 ${cy - 10}`} stroke={color} strokeWidth={5} strokeLinecap="round" /></>}
      {[-1, 1].map((s) => <g key={s}>
        <circle cx={100 + s * dx} cy={cy} r={r} fill="#e0f2fe" fillOpacity={head ? 0.75 : 0.28} stroke={color} strokeWidth={6} />
        <path d={`M${100 + s * dx - r * 0.5} ${cy - r * 0.35} Q${100 + s * dx - r * 0.2} ${cy - r * 0.65} ${100 + s * dx + r * 0.15} ${cy - r * 0.6}`} fill="none" stroke="white" strokeWidth={4} strokeLinecap="round" />
      </g>)}
      <path d={`M${100 - dx + r} ${cy} Q100 ${cy - 9} ${100 + dx - r} ${cy}`} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

const PROP_COLORS: Record<string, string> = { strawberry: "#ef4444", apple: "#ef4444", carrot: "#f97316", honey: "#f59e0b", cookie: "#d97706", cake: "#f472b6", ball: "#3b82f6",
  balloon: "#ec4899", wand: "#a855f7", flower: "#f472b6", star: "#facc15", gift: "#a855f7", book: "#3b82f6", kite: "#14b8a6", umbrella: "#6366f1", heart: "#f43f5e", key: "#eab308", acorn: "#a16207", basket: "#d97706", snowflake: "#38bdf8", sunflower: "#facc15", boot: "#ef4444", kiwi: "#a16207", spoon: "#cbd5e1", potato: "#d6a35c", hamper: "#d97706", frosting: "#60a5fa", crayon: "#ec4899", mitten: "#ef4444", glasses: "#dc2626", pillow: "#a78bfa", gem: "#67e8f9", pebble: "#94a3b8", seed: "#c8902e", wateringcan: "#38bdf8", trowel: "#94a3b8", sprout: "#4ade80", bell: "#facc15", redball: "#ef4444" };
export const colorFor = (name: string) => PROP_COLORS[name] ?? "#3b82f6";
