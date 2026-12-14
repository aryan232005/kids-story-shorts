// e15: Mimi and the Little Firefly  (kindness to the small: after the rain, Mimi spots a tiny firefly with wet wings
// blinking in a puddle. Bobo wonders if something so tiny can even be helped; Mimi, who is small too, says small friends
// matter. She slides a leaf under it, sets it on a dry flower, and they wait until it blinks and zooms away. Then the sun
// goes down and the path gets dark: which way is home? Blink... blink... a hundred fireflies! The little firefly came back
// with all its friends, and they glow along the path like tiny lanterns, all the way home.)
// Places (new): a puddly meadow path just after the rain at sunset, then the same path at dusk lit by fireflies.
// Hook: Discovery. Style: storybook pastel. Music: lullaby.
import React from "react";
import { useCurrentFrame } from "remotion";
import timing from "../timing/e15.json";
import {
  episode, useLine, Tree, House, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts, Rain,
  Move, Shake, Show, Pop, ease, shade, GROUND,
} from "../kit";
import type { Mood, Pose } from "../kit";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
type P = [number, number];

/* ---------- helpers ---------- */

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Blend two hex colors (t 0..1). */
const mix = (a: string, b: string, t: number) => {
  const A = hex(a), B = hex(b), k = Math.max(0, Math.min(1, t));
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("");
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/** Screen point of a spot in a character's 200x270 drawing space (feet at x, GROUND). Bobo's explorer body is 1.16x. */
const pt = (x: number, size: number, u: number, v: number, face: "left" | "right" = "right", explorer = false): P => {
  const k = 2.6 * size, top = GROUND - 270 * k + 10 * size;
  if (explorer) { u = 100 + (u - 100) * 1.16; v = 160 + (v - 160) * 1.16; }
  const uu = face === "left" ? 200 - u : u;
  return [x + (uu - 100) * k, top + v * k];
};
/** Where the right paw is for a right-arm angle (deg, 0 = down, + = outward). */
const rightPaw = (x: number, size: number, ang: number, face: "left" | "right" = "right", explorer = false): P => {
  const a = (ang * Math.PI) / 180;
  return pt(x, size, 150 + 52 * Math.sin(a), 172 + 52 * Math.cos(a), face, explorer);
};

/* ---------- the world: a puddly meadow path after the rain (k = 0 sunset ... 1 dusk) ---------- */

const PUDDLE_SKY0 = "#fbcfe8", PUDDLE_SKY1 = "#6d5bd0";

/** A rain puddle that reflects the sky, with rings when something touches it. */
const Puddle: React.FC<{ x: number; y: number; rx: number; ry: number; k?: number; ring?: boolean; ringAt?: number }> = ({ x, y, rx, ry, k = 0, ring = true, ringAt = 0 }) => {
  const f = useCurrentFrame();
  const water = mix(PUDDLE_SKY0, PUDDLE_SKY1, k), deep = mix("#f9a8d4", "#4338ca", k);
  return (
    <svg width={1080} height={1920} style={FULL}>
      <ellipse cx={x} cy={y + 4} rx={rx + 10} ry={ry + 6} fill={mix("#a47b55", "#3b2f4a", k)} />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={deep} />
      <ellipse cx={x - rx * 0.08} cy={y - ry * 0.12} rx={rx * 0.86} ry={ry * 0.7} fill={water} />
      <ellipse cx={x - rx * 0.42} cy={y - ry * 0.32} rx={rx * 0.22} ry={ry * 0.14} fill="white" opacity={0.55} />
      {ring && f >= ringAt && [0, 1, 2].map((i) => {
        const t = (((f - ringAt) / 70 + i / 3) % 1);
        return <ellipse key={i} cx={x} cy={y} rx={rx * (0.12 + 0.7 * t)} ry={ry * (0.12 + 0.7 * t)} fill="none" stroke="white" strokeWidth={4} opacity={0.8 * (1 - t)} />;
      })}
    </svg>
  );
};

type PuddleDef = [number, number, number, number]; // x, y, rx, ry
const PUDDLES: PuddleDef[] = [[600, 1305, 170, 40], [180, 1335, 110, 26], [930, 1220, 90, 20]];

/** The path: a dirt track winding from the front up over the far hill (and, with fork, a second track to the left). */
const Path: React.FC<{ k: number; fork?: boolean }> = ({ k, fork }) => {
  const dirt = mix("#ecc9a0", "#6b5a7e", k), edge = mix("#c99b6d", "#4b3d60", k);
  return (
    <svg width={1080} height={1920} style={FULL}>
      <path d="M-60 1400 C200 1330 420 1300 560 1240 C660 1196 720 1130 770 1066 L800 1066 C780 1140 730 1220 640 1280 C520 1350 260 1420 -60 1500 Z" fill={dirt} stroke={edge} strokeWidth={6} />
      {fork && <path d="M520 1258 C430 1200 320 1150 200 1080 L230 1076 C350 1130 470 1180 600 1232 Z" fill={dirt} stroke={edge} strokeWidth={6} />}
      {[[300, 1360, 16], [470, 1300, 12], [640, 1210, 9], [720, 1130, 7]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.6} fill={edge} opacity={0.7} />)}
    </svg>
  );
};

/** Grass tufts and little flowers along the edges (raindrops on them while it's still wet). */
const Tufts: React.FC<{ k: number; wet?: boolean }> = ({ k, wet }) => {
  const f = useCurrentFrame();
  const g = mix("#65a30d", "#1f4d3a", k), g2 = mix("#84cc16", "#285c45", k);
  const spots: [number, number, number][] = [[60, 1290, 1], [250, 1258, 0.8], [400, 1252, 0.7], [840, 1290, 1], [1000, 1300, 1.1], [720, 1360, 0.9], [120, 1375, 1]];
  return (
    <svg width={1080} height={1920} style={FULL}>
      {spots.map(([x, y, s], i) => {
        const sw = Math.sin(f / 24 + i) * 3;
        return <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${sw})`}>
          {[-24, -10, 4, 18].map((dx, j) => <path key={j} d={`M${dx} 0 Q${dx + (j % 2 ? 10 : -8)} -40 ${dx + (j % 2 ? 16 : -14)} -70`} stroke={j % 2 ? g2 : g} strokeWidth={9} fill="none" strokeLinecap="round" />)}
          {wet && <circle cx={18} cy={-66} r={6} fill="#bae6fd" stroke="white" strokeWidth={2} />}
          {i % 2 === 0 && <g><path d="M-2 0 Q0 -50 6 -88" stroke={g} strokeWidth={5} fill="none" />
            {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={6 + Math.cos((a * Math.PI) / 180) * 10} cy={-92 + Math.sin((a * Math.PI) / 180) * 10} r={8} fill={mix(["#f9a8d4", "#c4b5fd", "#fde68a"][i % 3], "#6b5a9e", k * 0.7)} />)}
            <circle cx={6} cy={-92} r={6} fill={mix("#f59e0b", "#a16207", k)} /></g>}
        </g>;
      })}
    </svg>
  );
};

/** Sky + setting sun + leftover clouds + hills + path + puddles. k: 0 = just after the rain at sunset, 1 = dusk. */
const World: React.FC<{ k?: number; puddles?: PuddleDef[]; fork?: boolean; home?: boolean; tree?: boolean; wet?: boolean }> = ({ k = 0, puddles = PUDDLES, fork, home, tree = true, wet = true }) => {
  const f = useCurrentFrame();
  const top = mix("#f9a8d4", "#1e1b4b", k), bottom = mix("#fed7aa", "#5b3fa0", k);
  return (
    <>
      <div style={{ ...FULL, background: `linear-gradient(180deg, ${top} 0%, ${bottom} 62%)` }} />
      {k > 0.05 && Array.from({ length: 34 }, (_, i) => {
        const x = (i * 263) % 1080, y = (i * 137) % 760 + 60, tw = 0.5 + 0.5 * Math.sin(f / 12 + i);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 6 + (i % 3) * 3, height: 6 + (i % 3) * 3, borderRadius: "50%", background: "#fef9c3", opacity: k * (0.35 + tw * 0.6) }} />;
      })}
      {/* setting sun, behind the far hill */}
      <div style={{ position: "absolute", left: 250 - 100, top: 990 + 300 * k - 100, width: 200, height: 200, borderRadius: "50%", background: "#fb923c", boxShadow: `0 0 0 ${26 + Math.sin(f / 15) * 6}px #fdba7466, 0 0 120px #fdba74`, opacity: 1 - 0.6 * k }} />
      <svg width={1080} height={1920} style={FULL}>
        {[[120, 420, 1.2], [620, 300, 1], [860, 560, 0.8]].map(([cx, cy, s], i) => {
          const x = cx + ((f * (0.25 + i * 0.1)) % 300) - 60;
          return <g key={i} transform={`translate(${x} ${cy}) scale(${s})`} opacity={0.85}>
            <path d="M-110 30 A40 40 0 0 1 -90 -30 A60 60 0 0 1 20 -45 A50 50 0 0 1 100 -5 A32 32 0 0 1 110 30 Z" fill={mix("#fce7f3", "#4c3a7a", k)} />
            <path d="M-100 30 H100" stroke={mix("#f9a8d4", "#3b2a66", k)} strokeWidth={10} strokeLinecap="round" />
          </g>;
        })}
        <path d="M-50 1120 Q200 960 470 1080 Q760 940 1130 1060 V1920 H-50 Z" fill={mix("#9bc77a", "#2b2f5e", k)} />
        <path d={`M-50 ${GROUND - 60} Q300 ${GROUND - 170} 600 ${GROUND - 70} Q860 ${GROUND - 140} 1130 ${GROUND - 80} V1920 H-50 Z`} fill={mix("#a3d977", "#24405a", k)} />
        <rect x={-50} y={GROUND - 20} width={1180} height={700} fill={mix("#86c35a", "#1d3a4a", k)} />
        <path d={`M-50 ${GROUND - 20} Q540 ${GROUND - 50} 1130 ${GROUND - 20}`} fill={mix("#86c35a", "#1d3a4a", k)} />
      </svg>
      {home && <House x={780} y={1080} scale={0.42} color="#fde68a" roof="#f472b6" light={k > 0.5} />}
      {tree && <Tree x={70} y={GROUND - 30} scale={1.05} />}
      <Path k={k} fork={fork} />
      {puddles.map(([x, y, rx, ry], i) => <Puddle key={i} x={x} y={y} rx={rx} ry={ry} k={k} ringAt={i * 23} />)}
      <Tufts k={k} wet={wet && k < 0.5} />
    </>
  );
};

/** Darkness laid over the scene (and the characters) at dusk; glowing things are drawn after it. */
const Night: React.FC<{ k: number }> = ({ k }) => (
  <div style={{ ...FULL, background: "radial-gradient(ellipse at 50% 55%, #1e1b4b 30%, #0f0b2e 100%)", opacity: 0.42 * k }} />
);

/* ---------- the firefly ---------- */

/** A cute firefly, facing us. s = scale (1 = about 120 px), glow 0..1 (its little light), wet = droopy wet wings, fly = flapping. */
const Firefly: React.FC<{ x: number; y: number; s?: number; glow?: number; wet?: boolean; fly?: boolean; look?: P; rot?: number; happy?: boolean }> = ({ x, y, s = 1, glow = 1, wet, fly, look = [0, 0], rot = 0, happy = true }) => {
  const f = useCurrentFrame();
  const flap = fly ? Math.sin(f * 1.3) * 28 : 0;
  const wingTilt = wet ? 38 : -26;
  const tail = mix("#b5ad74", "#fef08a", glow);
  const size = 120 * s;
  return (
    <>
      <div style={{ position: "absolute", left: x - size * 0.95, top: y + size * 0.2 - size * 0.95, width: size * 1.9, height: size * 1.9, borderRadius: "50%",
        background: `radial-gradient(circle, rgba(236,252,160,${0.9 * glow}) 0%, rgba(190,242,100,${0.45 * glow}) 28%, rgba(190,242,100,0) 68%)` }} />
      <svg width={size} height={size} viewBox="0 0 120 120" style={{ position: "absolute", left: x - size / 2, top: y - size / 2, overflow: "visible", transform: `rotate(${rot}deg)` }}>
        {[-1, 1].map((d) => (
          <g key={d} transform={`rotate(${d * (wingTilt + flap)} ${60 + d * 10} 52)`}>
            <ellipse cx={60 + d * 30} cy={50} rx={24} ry={13} fill="white" opacity={wet ? 0.5 : 0.7} stroke="#93c5fd" strokeWidth={2.5} />
            <path d={`M${60 + d * 12} 50 H${60 + d * 48}`} stroke="#bfdbfe" strokeWidth={2} />
            {wet && [0.4, 0.75].map((t) => <ellipse key={t} cx={60 + d * (12 + 36 * t)} cy={62} rx={3.6} ry={5} fill="#7dd3fc" stroke="white" strokeWidth={1.2} />)}
          </g>
        ))}
        <ellipse cx={60} cy={64} rx={15} ry={19} fill="#5b4334" stroke="#2b1d14" strokeWidth={2.5} />
        <path d="M60 48 V80" stroke="#2b1d14" strokeWidth={2} />
        <ellipse cx={60} cy={86} rx={14} ry={13} fill={tail} stroke={mix("#7c7344", "#ca8a04", glow)} strokeWidth={2.5} />
        <ellipse cx={56} cy={82} rx={5} ry={4} fill="white" opacity={0.35 + 0.5 * glow} />
        <path d="M54 26 Q47 12 40 9" stroke="#2b1d14" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        <path d="M66 26 Q73 12 80 9" stroke="#2b1d14" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        <circle cx={40} cy={9} r={3} fill="#2b1d14" /><circle cx={80} cy={9} r={3} fill="#2b1d14" />
        <circle cx={60} cy={38} r={17} fill="#fb923c" stroke="#c2410c" strokeWidth={2.5} />
        {[53, 67].map((ex) => <g key={ex}><circle cx={ex} cy={36} r={5.6} fill="white" stroke="#1e293b" strokeWidth={1.2} />
          <circle cx={ex + look[0] * 1.8} cy={36.5 + look[1] * 1.8} r={3.1} fill="#1e293b" /><circle cx={ex + 1.3 + look[0] * 1.8} cy={35} r={1.1} fill="white" /></g>)}
        <circle cx={49} cy={44} r={2.6} fill="#fda4af" /><circle cx={71} cy={44} r={2.6} fill="#fda4af" />
        {happy ? <path d="M55 44 Q60 49 65 44" stroke="#7f1d1d" strokeWidth={2} fill="none" strokeLinecap="round" />
          : <path d="M56 46 Q60 43 64 46" stroke="#7f1d1d" strokeWidth={2} fill="none" strokeLinecap="round" />}
      </svg>
    </>
  );
};

/** Blinking: 1 most of the time with soft pulses; on = local frame it starts. */
const blinkAt = (f: number, phase = 0, base = 0.55) => base + (1 - base) * (0.5 + 0.5 * Math.sin(f / 9 + phase));

type Bug = { x: number; y: number; s: number; at: number; ph: number };
/** Many fireflies, each popping in at its own frame, blinking and drifting a little. */
const Glows: React.FC<{ bugs: Bug[]; bright?: number }> = ({ bugs, bright = 0 }) => {
  const f = useCurrentFrame();
  return <>{bugs.map((b, i) => {
    if (f < b.at) return null;
    const p = ease(f, b.at, 10);
    const dx = Math.sin(f / 40 + b.ph * 3) * 10, dy = Math.cos(f / 33 + b.ph * 5) * 8;
    return <Firefly key={i} x={b.x + dx} y={b.y + dy} s={b.s * (0.5 + 0.5 * p)} glow={Math.min(1, (blinkAt(f, b.ph * 6, 0.35) + bright) * p)} fly />;
  })}</>;
};

/** A cloud of fireflies over the scene (region in screen px). */
const cloud = (n: number, x0: number, x1: number, y0: number, y1: number, from: number, spread: number, seed = 1, s0 = 0.28, s1 = 0.42): Bug[] =>
  Array.from({ length: n }, (_, i) => ({
    x: lerp(x0, x1, rnd(i + seed * 101)), y: lerp(y0, y1, rnd(i * 3 + seed * 57)), s: lerp(s0, s1, rnd(i * 7 + seed)),
    at: Math.round(from + spread * rnd(i * 11 + seed * 13)), ph: rnd(i * 5 + seed * 3),
  }));

/** Fireflies lined up along both sides of the path, lighting up one after another from the front to the far hill. */
const PATH_PTS: P[] = [[40, 1420], [300, 1345], [470, 1290], [600, 1225], [690, 1155], [760, 1090]];
const along = (t: number): P => {
  const n = PATH_PTS.length - 1, i = Math.min(n - 1, Math.floor(t * n)), u = t * n - i;
  return [lerp(PATH_PTS[i][0], PATH_PTS[i + 1][0], u), lerp(PATH_PTS[i][1], PATH_PTS[i + 1][1], u)];
};
const lanterns = (from: number, to: number): Bug[] => Array.from({ length: 16 }, (_, i) => {
  const t = 0.08 + (i / 15) * 0.9, [x, y] = along(t), side = i % 2 ? 1 : -1, w = lerp(120, 26, t);
  return { x: x + side * w * 0.55, y: y - lerp(70, 22, t) - side * w * 0.12, s: lerp(0.5, 0.2, t), at: Math.round(lerp(from, to, i / 15)), ph: i * 0.37 };
});

/* ---------- small props ---------- */

/** A big leaf held by its stem: stem from (sx, sy), blade pointing along `ang` (deg). */
const Leaf: React.FC<{ sx: number; sy: number; ang: number; len?: number }> = ({ sx, sy, ang, len = 230 }) => (
  <svg width={1080} height={1920} style={FULL}>
    <g transform={`translate(${sx} ${sy}) rotate(${ang})`}>
      <path d={`M0 0 L${len * 0.3} 0`} stroke="#3f6212" strokeWidth={9} strokeLinecap="round" />
      <path d={`M${len * 0.26} 0 C${len * 0.45} ${-len * 0.24} ${len * 0.85} ${-len * 0.2} ${len} 0 C${len * 0.85} ${len * 0.2} ${len * 0.45} ${len * 0.24} ${len * 0.26} 0 Z`} fill="#4ade80" stroke="#15803d" strokeWidth={5} />
      <path d={`M${len * 0.28} 0 L${len * 0.96} 0`} stroke="#15803d" strokeWidth={4} />
      {[0.45, 0.62, 0.79].map((t) => <g key={t}><path d={`M${len * t} 0 L${len * (t + 0.09)} ${-len * 0.1}`} stroke="#15803d" strokeWidth={3} /><path d={`M${len * t} 0 L${len * (t + 0.09)} ${len * 0.1}`} stroke="#15803d" strokeWidth={3} /></g>)}
    </g>
  </svg>
);
/** Point on top of the leaf blade (where the firefly sits). */
const onLeaf = (sx: number, sy: number, ang: number, len = 230): P => {
  const a = (ang * Math.PI) / 180, d = len * 0.62;
  return [sx + Math.cos(a) * d + Math.sin(a) * 26, sy + Math.sin(a) * d - Math.cos(a) * 26];
};

/** A big daisy (the dry flower). Head at (x, y). */
const Daisy: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 120 }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 30) * 2;
  return (
    <svg width={1080} height={1920} style={FULL}>
      <g transform={`rotate(${sw} ${x} ${GROUND})`}>
        <path d={`M${x} ${GROUND} Q${x - 40} ${(GROUND + y) / 2} ${x} ${y}`} stroke="#16a34a" strokeWidth={16} fill="none" />
        <path d={`M${x - 20} ${GROUND - 120} Q${x - 120} ${GROUND - 170} ${x - 150} ${GROUND - 120} Q${x - 90} ${GROUND - 100} ${x - 20} ${GROUND - 120} Z`} fill="#22c55e" stroke="#15803d" strokeWidth={4} />
        {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={x} cy={y - r * 0.6} rx={r * 0.2} ry={r * 0.45} fill="white" stroke="#e2e8f0" strokeWidth={3} transform={`rotate(${i * 30} ${x} ${y})`} />)}
        <circle cx={x} cy={y} r={r * 0.36} fill="#facc15" stroke="#ca8a04" strokeWidth={4} />
        {[[-0.12, -0.1], [0.1, -0.05], [0, 0.12], [-0.15, 0.1], [0.14, 0.13]].map(([dx, dy], i) => <circle key={i} cx={x + dx * r} cy={y + dy * r} r={r * 0.04} fill="#ca8a04" />)}
      </g>
    </svg>
  );
};

/** Water drops flying out of a splash at (x, y). */
const Splash: React.FC<{ x: number; y: number; at: number; big?: boolean }> = ({ x, y, at, big }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + 34) return null;
  const t = (f - at) / 34;
  return (
    <svg width={1080} height={1920} style={FULL}>
      {Array.from({ length: big ? 9 : 7 }, (_, i) => {
        const a = Math.PI * (0.12 + (0.76 * i) / (big ? 8 : 6)), v = (big ? 230 : 170) * (0.7 + 0.3 * rnd(i + x));
        const px = x - Math.cos(a) * v * t, py = y - Math.sin(a) * v * t * 1.3 + 420 * t * t;
        return <ellipse key={i} cx={px} cy={py} rx={9} ry={13} fill="#93c5fd" stroke="white" strokeWidth={3} opacity={1 - t * 0.6} />;
      })}
    </svg>
  );
};

/** Lit windows of the house on the far hill (drawn over the night, so they glow). */
const HomeGlow: React.FC<{ on?: number }> = ({ on = 1 }) => {
  const s = 0.42, x = 780, y = 1080;
  return <>{[x - 75 * s, x + 85 * s].map((wx) => <div key={wx} style={{ position: "absolute", left: wx - 60, top: y - 155 * s - 60, width: 120, height: 120, borderRadius: "50%", background: `radial-gradient(circle, rgba(253,224,71,${0.85 * on}) 0%, rgba(253,224,71,${0.3 * on}) 30%, rgba(253,224,71,0) 70%)` }} />)}</>;
};

/* ---------- the opening picture (reused by the last line for a smooth loop) ---------- */

const OPEN_PUDDLE: PuddleDef = [585, 1300, 220, 52];
const OPEN_FLY: P = [585, 1205];

const Opening: React.FC<{ mimi?: Mood; bobo?: { mood?: Mood; pose?: Pose; look?: P; face?: "left" | "right" }; glow?: number }> = ({ mimi = "surprised", bobo = {}, glow }) => {
  const f = useCurrentFrame();
  return (
    <>
      <World puddles={[OPEN_PUDDLE, [150, 1345, 100, 24]]} />
      <Character id="mimi" x={270} y={GROUND} size={0.92} mood={mimi} pose="point" look={[1, 0.7]} />
      <Character id="bobo" x={850} y={GROUND} size={0.86} face={bobo.face ?? "left"} mood={bobo.mood ?? "surprised"} pose={bobo.pose ?? "idle"} look={bobo.look ?? [-1, 0.7]} />
      <Firefly x={OPEN_FLY[0]} y={OPEN_FLY[1]} s={2.3} wet glow={glow ?? blinkAt(f, 0, 0.35)} happy={false} look={[0, -0.5]} />
    </>
  );
};

/* ---------- scenes ---------- */

// 0  HOOK (Discovery): "Mimi found a tiny light, blinking in a puddle!"
const S0 = () => {
  const { at } = useLine();
  return (
    <>
      <Opening />
      <Txt x={540} y={330} size={104} bg="#db2777" rotate={-3} at={at("light")}>A tiny light!</Txt>
      <Pop at={at("blinking")}><Txt x={540} y={500} size={96} color="#ca8a04" stroke rotate={3}>Blink!</Txt></Pop>
      <Show at={at("blinking")}><Sparkles x={OPEN_FLY[0]} y={OPEN_FLY[1] - 40} at={at("blinking")} spread={120} count={6} color="#fde047" /></Show>
    </>
  );
};

// 1  "Plip, plop. The rain had stopped. Mimi and Bobo were splashing home."
const S1 = () => {
  const { at, frame } = useLine();
  const st = at("stopped"), sp = at("splashing");
  const walkIn = at("mimi") - 10;
  const walking = frame >= walkIn && frame < sp;
  return (
    <>
      <World puddles={[[330, 1320, 150, 36], [780, 1300, 150, 36]]} />
      <Show until={st}><Rain /></Show>
      <Move at={walkIn} dur={sp - walkIn} by={[540, 0]}>
        <Character id="bobo" x={-210} y={GROUND} size={0.86} mood="happy" walk={walking} look={[1, 0.2]} jump={sp} />
      </Move>
      <Move at={walkIn} dur={sp - walkIn} by={[540, 0]}>
        <Character id="mimi" x={240} y={GROUND} size={0.82} mood={frame >= sp ? "excited" : "happy"} walk={walking} look={[1, -0.1]} jump={sp + 6} />
      </Move>
      <Splash x={330} y={1300} at={sp + 20} big />
      <Splash x={780} y={1290} at={sp + 26} big />
      <Show at={at("plip")}><Txt x={260} y={340} size={100} color="#0284c7" stroke rotate={-6}>Plip!</Txt></Show>
      <Show at={at("plop")}><Txt x={800} y={340} size={100} color="#0284c7" stroke rotate={6}>Plop!</Txt></Show>
      <Pop at={sp}><Shake at={sp} dur={20} amount={9}><Txt x={540} y={520} size={118} color="#7c3aed" stroke rotate={-3}>SPLASH!</Txt></Shake></Pop>
    </>
  );
};

// 2  Mimi: "Look, Bobo! A little firefly. Its wings are all wet!"  (close on the puddle)
const S2 = () => {
  const { at, frame } = useLine();
  const f = frame;
  return (
    <>
      <World puddles={[[690, 1270, 260, 62]]} tree={false} />
      <Character id="mimi" x={250} y={GROUND} size={0.98} mood={frame >= at("wet") ? "worried" : "surprised"} pose="point" look={[1, 0.6]} />
      <Firefly x={690} y={1100} s={3.3} wet glow={blinkAt(f, 1, 0.2)} happy={false} look={[-0.6, -0.4]} />
      <Txt x={560} y={330} size={100} bg="#ca8a04" rotate={-3} at={at("firefly")}>Firefly!</Txt>
      <Pop at={at("wet")}><Txt x={560} y={490} size={96} bg="#0284c7" rotate={3}>Wet wings!</Txt></Pop>
      <Pop at={at("wet")}><Icon name="drop" x={880} y={880} size={80} color="#38bdf8" /></Pop>
      <Pop at={at("wet") + 8}><Icon name="drop" x={500} y={900} size={64} color="#38bdf8" /></Pop>
    </>
  );
};

// 3  Bobo: "It's so tiny. Can we even help?"
const S3 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <World puddles={[[540, 1300, 130, 32]]} />
      <Character id="mimi" x={250} y={GROUND} size={0.88} mood="worried" look={[1, 0.6]} />
      <Character id="bobo" x={820} y={GROUND} size={0.95} face="left" mood="thinking" pose={frame >= at("help") ? "shrug" : "think"} look={[-1, 0.7]} />
      <Firefly x={540} y={1250} s={1.25} wet glow={blinkAt(frame, 2, 0.25)} happy={false} />
      <Txt x={540} y={340} size={100} bg="#64748b" rotate={-3} at={at("tiny")}>So tiny...</Txt>
      <Pop at={at("help")}><Icon name="question" x={680} y={620} size={140} color="#facc15" rotate={10} /></Pop>
    </>
  );
};

// 4  Mimi: "I'm small too. Small friends matter!"
const S4 = () => {
  const { at, frame } = useLine();
  const m = at("matter");
  return (
    <>
      <World puddles={[[790, 1300, 130, 32]]} />
      <Character id="mimi" x={420} y={GROUND} size={1.0} mood={frame >= m ? "excited" : "happy"} pose={frame >= m ? "cheer" : "open"} look={[0.2, 0]} jump={m} />
      <Firefly x={790} y={1250} s={1.25} wet glow={blinkAt(frame, 2, 0.3)} look={[-1, -0.4]} />
      <Txt x={420} y={300} size={100} bg="#db2777" rotate={-3} at={at("small")}>Small too!</Txt>
      <Pop at={m}><Txt x={540} y={470} size={104} color="#7c3aed" stroke rotate={3}>Friends matter!</Txt></Pop>
      <Hearts x={540} y={900} at={m} count={5} />
    </>
  );
};

// 5  "Mimi slid a leaf under it. Gently... up it came!"  (a big leaf on its stem, slid under the firefly, then lifted)
const S5 = () => {
  const { at, frame } = useLine();
  const MX = 330, MS = 1.0, PUD: P = [740, 1290];
  const slide = ease(frame, at("slid") - 6, Math.max(12, at("under") - at("slid") + 14));
  const lift = ease(frame, at("up") - 4, 26);
  const arm = lerp(lerp(55, 35, slide), 85, lift);
  const [px, py] = rightPaw(MX, MS, arm);
  // leaf direction: from paw toward the puddle while sliding, almost flat when lifted
  const downAng = (Math.atan2(PUD[1] - 20 - py, PUD[0] - 120 - px) * 180) / Math.PI;
  const ang = lerp(lerp(8, downAng, slide), -6, lift);
  const len = lerp(200, 250, slide);
  const leafTop = onLeaf(px, py, ang, len);
  const fly: P = lift > 0 ? leafTop : [PUD[0], PUD[1] - 30];
  return (
    <>
      <World puddles={[[PUD[0], PUD[1], 160, 38]]} />
      <Character id="mimi" x={MX} y={GROUND} size={MS} mood={frame >= at("up") ? "happy" : "thinking"} arms={[16, arm]} look={lift > 0.5 ? [1, -0.1] : [1, 0.6]} />
      {frame < at("up") && <Firefly x={fly[0]} y={fly[1]} s={1.3} wet glow={blinkAt(frame, 3, 0.3)} happy={false} />}
      <Leaf sx={px} sy={py} ang={ang} len={len} />
      {frame >= at("up") && <Firefly x={fly[0]} y={fly[1] - 44} s={1.3} wet glow={blinkAt(frame, 3, 0.45)} look={[-1, -0.2]} />}
      <Txt x={540} y={330} size={100} bg="#16a34a" rotate={-3} at={at("gently")}>Gently...</Txt>
      <Pop at={at("up")}><Txt x={540} y={490} size={110} color="#ca8a04" stroke rotate={3}>Up it came!</Txt></Pop>
      <Show at={at("up") + 10}><Sparkles x={fly[0]} y={fly[1] - 40} at={at("up") + 10} spread={110} count={5} color="#fde047" /></Show>
    </>
  );
};

// The daisy and where the firefly sits on it.
const DAISY: P = [545, 830];

// 6  "She set it on a dry flower, and they waited."  (drops fall off its wings while they wait)
const S6 = () => {
  const { at, frame } = useLine();
  const w = at("waited");
  const dry = ease(frame, w, 60);
  const drips = frame >= at("set") ? [0, 1, 2].map((i) => {
    const t = ((frame - at("set") - i * 20) % 60) / 60;
    return frame - at("set") - i * 20 < 0 ? null : <ellipse key={i} cx={DAISY[0] + (i - 1) * 36} cy={DAISY[1] + 10 + t * 380} rx={7} ry={10} fill="#7dd3fc" stroke="white" strokeWidth={2} opacity={1 - t} />;
  }) : null;
  return (
    <>
      <World puddles={[[200, 1340, 100, 24], [900, 1320, 90, 22]]} />
      <Daisy x={DAISY[0]} y={DAISY[1]} r={112} />
      <Character id="mimi" x={215} y={GROUND} size={0.88} mood="happy" pose="hold" look={[1, -0.6]} />
      <Character id="bobo" x={875} y={GROUND} size={0.86} face="left" mood="happy" look={[-1, -0.6]} />
      <svg width={1080} height={1920} style={FULL}>{drips}</svg>
      <Firefly x={DAISY[0]} y={DAISY[1] - 56} s={1.45} wet={dry < 0.6} glow={blinkAt(frame, 1, 0.35 + 0.3 * dry)} look={[0, -0.3]} />
      <Txt x={540} y={330} size={100} bg="#f59e0b" rotate={-3} at={at("dry")}>Dry flower</Txt>
      <Pop at={w}><Txt x={540} y={480} size={100} color="#64748b" stroke rotate={2}>Wait...</Txt></Pop>
    </>
  );
};

// 7  "Blink, blink! The firefly flew up, did a happy loop, and zoomed away."
const S7 = () => {
  const { at, frame } = useLine();
  const b1 = at("blink"), b2 = at("blink", 2), up = at("flew"), lp = at("loop"), zm = at("zoomed");
  const glow = frame < b1 ? 0.5 : (frame - b1 < 10 || (frame >= b2 && frame - b2 < 10)) ? 1 : 0.75;
  let x = DAISY[0], y = DAISY[1] - 56;
  if (frame >= up) { const t = ease(frame, up, Math.max(10, lp - up)); y = lerp(DAISY[1] - 56, 740, t); }
  if (frame >= lp) { const t = Math.min(1, (frame - lp) / 36), a = Math.PI / 2 + t * Math.PI * 2; x = DAISY[0] + Math.cos(a) * 120; y = 620 + Math.sin(a) * 120; }
  if (frame >= zm) { const t = ease(frame, zm, 36); x = lerp(DAISY[0], 1180, t); y = lerp(740, 150, t); }
  const trail = frame >= lp ? Array.from({ length: 6 }, (_, i) => i) : [];
  return (
    <>
      <World puddles={[[200, 1340, 100, 24], [900, 1320, 90, 22]]} wet={false} />
      <Daisy x={DAISY[0]} y={DAISY[1]} r={112} />
      <Character id="mimi" x={215} y={GROUND} size={0.88} mood={frame >= lp ? "excited" : "happy"} pose={frame >= zm ? "wave" : frame >= lp ? "cheer" : "idle"} look={[1, -0.8]} />
      <Character id="bobo" x={875} y={GROUND} size={0.86} face="left" mood={frame >= lp ? "excited" : "happy"} pose={frame >= zm ? "wave" : "idle"} look={[-1, -0.8]} jump={lp} />
      <svg width={1080} height={1920} style={FULL}>
        {trail.map((i) => <circle key={i} cx={x - (frame >= zm ? 40 : 0) * (i + 1)} cy={y + (frame >= zm ? 18 : 0) * (i + 1) + (frame < zm ? 0 : 0)} r={14 - i * 2} fill="#fef08a" opacity={frame >= zm ? 0.7 - i * 0.1 : 0} />)}
      </svg>
      <Firefly x={x} y={y} s={1.45} glow={glow} fly={frame >= up} look={[0.5, -0.3]} />
      <Show at={b1}><Shake at={b1} dur={14} amount={6}><Txt x={540} y={300} size={104} color="#ca8a04" stroke rotate={-3}>Blink, blink!</Txt></Shake></Show>
      <Pop at={zm}><Txt x={540} y={460} size={100} bg="#7c3aed" rotate={-4}>Zoom!</Txt></Pop>
    </>
  );
};

// 8  "But soon the sun was gone, and the path got dark."  (the sky goes from sunset to dusk)
const S8 = () => {
  const { at, frame } = useLine();
  const k = ease(frame, at("soon"), Math.max(30, at("dark") - at("soon") + 10));
  return (
    <>
      <World k={k} />
      <Character id="mimi" x={360} y={GROUND} size={0.9} mood={frame >= at("dark") ? "worried" : "neutral"} look={[-0.6, -0.5]} />
      <Character id="bobo" x={700} y={GROUND} size={0.9} face="left" mood={frame >= at("dark") ? "worried" : "neutral"} look={[-1, -0.3]} />
      <Night k={k} />
      <Txt x={540} y={330} size={100} bg="#f97316" rotate={-3} at={at("sun")} out={at("dark") - 4}>Bye, sun!</Txt>
      <Pop at={at("dark")}><Txt x={540} y={330} size={110} color="#c4b5fd" stroke rotate={2}>Dark...</Txt></Pop>
    </>
  );
};

// 9  Bobo: "Hmm. Which way is home?"  (the path splits in two; Mimi and Bobo hold paws: their right paws meet at x≈610)
const S9 = () => {
  const { at, frame } = useLine();
  const look: P = Math.floor(frame / 30) % 2 ? [1, -0.2] : [-1, -0.2];
  return (
    <>
      <World k={1} fork />
      <Character id="mimi" x={400} y={GROUND} size={0.9} mood="worried" arms={[16, 50]} look={[1, -0.2]} />
      <Character id="bobo" x={850} y={GROUND} size={0.9} face="left" mood="thinking" arms={[16, 50]} look={look} />
      <Night k={1} />
      <Bubble x={540} y={520} thought tail="down-left" at={at("home")}><Glyph name="house" size={120} color="#f472b6" /></Bubble>
      <Txt x={540} y={300} size={100} bg="#4f46e5" rotate={-3} at={at("which")}>Which way?</Txt>
    </>
  );
};

// 10  "Then something blinked. Then another. Then a hundred more!"
const BIG_CLOUD = [...cloud(34, 70, 1010, 400, 640, 0, 34, 3), ...cloud(12, 60, 1020, 1170, 1260, 0, 34, 4, 0.22, 0.32)];
const S10 = () => {
  const { at, frame } = useLine();
  const h = at("hundred");
  const many = BIG_CLOUD.map((b) => ({ ...b, at: b.at + h }));
  const wow = frame >= h;
  return (
    <>
      <World k={1} />
      <Character id="mimi" x={360} y={GROUND} size={0.9} mood={wow ? "excited" : "surprised"} look={wow ? [0, -0.9] : frame >= at("another") ? [-1, -0.6] : [1, -0.6]} pose={wow ? "cheer" : "idle"} />
      <Character id="bobo" x={700} y={GROUND} size={0.9} face="left" mood={wow ? "excited" : "surprised"} look={wow ? [0, -0.9] : frame >= at("another") ? [1, -0.6] : [-1, -0.6]} jump={h + 6} />
      <Night k={1} />
      <Glows bugs={[{ x: 820, y: 620, s: 0.5, at: at("something"), ph: 0 }, { x: 230, y: 700, s: 0.5, at: at("another"), ph: 0.5 }, ...many]} />
      <Pop at={at("something")}><Txt x={790} y={460} size={84} color="#fde047" stroke rotate={6}>Blink!</Txt></Pop>
      <Pop at={at("another")}><Txt x={290} y={540} size={84} color="#fde047" stroke rotate={-6}>Blink!</Txt></Pop>
      <Pop at={h}><Shake at={h} dur={18} amount={8}><Txt x={540} y={300} size={110} bg="#ca8a04" rotate={-2}>100 more!</Txt></Shake></Pop>
    </>
  );
};

// 11  "The little firefly came back, with all its friends!"
const FRIENDS = [...cloud(26, 70, 1010, 400, 640, -40, 1, 5), ...cloud(10, 60, 1020, 1170, 1260, -40, 1, 6, 0.22, 0.32)];
const S11 = () => {
  const { at, frame } = useLine();
  const bk = at("came");
  const t = ease(frame, bk - 10, 40);
  const x = lerp(1150, 560, t), y = lerp(250, 760, t) + Math.sin(frame / 10) * 10;
  return (
    <>
      <World k={1} />
      <Character id="mimi" x={330} y={GROUND} size={0.92} mood={frame >= at("back") ? "excited" : "surprised"} look={[1, -0.8]} pose={frame >= at("friends") ? "wave" : "idle"} jump={at("back")} />
      <Character id="bobo" x={780} y={GROUND} size={0.92} face="left" mood="excited" look={[-1, -0.8]} />
      <Night k={1} />
      <Glows bugs={FRIENDS} />
      <Firefly x={x} y={y} s={1.5} glow={blinkAt(frame, 0, 0.75)} fly look={[-0.6, 0.4]} />
      <Txt x={540} y={300} size={100} bg="#db2777" rotate={-3} at={at("back")}>It came back!</Txt>
      <Pop at={at("friends")}><Txt x={540} y={460} size={96} color="#fde047" stroke rotate={3}>With friends!</Txt></Pop>
      <Hearts x={560} y={700} at={at("friends")} count={4} />
    </>
  );
};

// 12  "They glowed along the path like tiny lanterns, all the way home."
const S12 = () => {
  const { at, frame } = useLine();
  const g = at("glowed"), hm = at("home");
  const lamps = lanterns(g, hm);
  const walk = frame < hm + 20;
  return (
    <>
      <World k={1} home />
      <Move at={g} dur={hm - g + 20} by={[300, -40]}>
        <Character id="bobo" x={100} y={GROUND + 60} size={0.66} mood="happy" walk={walk} look={[1, -0.4]} />
        <Character id="mimi" x={390} y={GROUND + 60} size={0.62} mood="excited" walk={walk} look={[1, -0.4]} />
      </Move>
      <Night k={1} />
      <HomeGlow on={ease(frame, hm, 16)} />
      <Glows bugs={lamps} />
      <Glows bugs={cloud(12, 120, 980, 420, 900, -30, 1, 9, 0.22, 0.3)} />
      <Pop at={at("lanterns")}><Txt x={540} y={300} size={100} bg="#ca8a04" rotate={-3}>Like lanterns!</Txt></Pop>
      <Pop at={hm}><Txt x={540} y={460} size={96} color="#fde047" stroke rotate={3}>All the way home!</Txt></Pop>
    </>
  );
};

// 13  Bobo: "Wow! Tiny friends make a big glow!"
const S13 = () => {
  const { at, frame } = useLine();
  const big = ease(frame, at("glow") - 6, 20);
  return (
    <>
      <World k={1} home />
      <Character id="bobo" x={330} y={GROUND} size={0.95} mood="excited" pose={frame >= at("wow") ? "cheer" : "idle"} look={[1, -0.6]} jump={at("wow")} />
      <Character id="mimi" x={770} y={GROUND} size={0.88} face="left" mood="happy" look={[-1, -0.6]} />
      <Night k={1} />
      <HomeGlow />
      <Glows bugs={[...cloud(24, 70, 1010, 560, 660, -40, 1, 11), ...cloud(10, 60, 1020, 1170, 1260, -40, 1, 12, 0.22, 0.32)]} bright={0.5 * big} />
      <Firefly x={560} y={760} s={1.4 + 0.3 * big} glow={1} fly look={[-0.5, 0.3]} />
      <Txt x={540} y={300} size={104} bg="#7c3aed" rotate={-3} at={at("wow")}>Wow!</Txt>
      <Pop at={at("big")}><Txt x={540} y={470} size={110} color="#fde047" stroke rotate={3}>Big glow!</Txt></Pop>
    </>
  );
};

// 14  The lesson: "Big or small, everyone matters. A little kindness shines so bright!"
const S14 = () => {
  const { at, frame } = useLine();
  const shine = ease(frame, at("shines") - 4, 24);
  return (
    <>
      <World k={1} home />
      <Character id="bobo" x={300} y={GROUND} size={0.95} mood="happy" look={[1, -0.5]} />
      <Character id="mimi" x={780} y={GROUND} size={0.85} face="left" mood="happy" pose={frame >= at("kindness") ? "cheer" : "idle"} look={[-1, -0.5]} />
      <Night k={1} />
      <HomeGlow />
      <Glows bugs={[...cloud(22, 70, 1010, 600, 680, -40, 1, 13), ...cloud(10, 60, 1020, 1170, 1260, -40, 1, 14, 0.22, 0.32)]} bright={0.6 * shine} />
      <Firefly x={545} y={860} s={1.2 + 0.25 * shine} glow={1} fly look={[0, 0.3]} />
      <Txt x={540} y={300} size={104} bg="#db2777" rotate={-2} at={at("big")}>Big or small,</Txt>
      <Pop at={at("everyone")}><Hearts x={540} y={760} at={at("everyone")} count={4} /></Pop>
      <Pop at={at("kindness")}><Txt x={540} y={480} size={100} color="#fde047" stroke rotate={-2}>Kindness shines!</Txt></Pop>
      <Hearts x={540} y={1000} at={at("kindness")} count={5} />
    </>
  );
};

// 15  Bobo asks the viewers, back on the opening picture (loops into "Mimi found a tiny light, blinking in a puddle!").
const S15 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Opening mimi="happy" bobo={{ mood: "excited", pose: frame >= at("you") ? "point" : frame >= at("explorers") ? "wave" : "idle", look: [0, 0.1] }} />
      <Txt x={540} y={330} size={104} bg="#7c3aed" rotate={-3} at={at("you")}>And YOU?</Txt>
      <Pop at={at("tiny")}><Txt x={540} y={490} size={92} color="#db2777" stroke rotate={3}>Tiny friend?</Txt></Pop>
    </>
  );
};

export default episode({
  id: "e15",
  timing,
  world: "story",
  accent: "#facc15",
  flags: { pastel: true },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
