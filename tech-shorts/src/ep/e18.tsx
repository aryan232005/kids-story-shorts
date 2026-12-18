// e18: Pip and the Lantern Promise  (keep your promises: a promise is a promise, even when something fun comes along).
// Pop! Bobo's giant bubble pops on Pip's nose and he calls her to chase bubbles. But Pip promised to help Tula hang
// lanterns for Lantern Night. "Just one bubble" becomes ten... until the sky turns orange. Pip remembers, hops up the
// hill, says sorry, and Tula has saved the high lanterns for her. Bobo comes too ("the bubbles can wait!"), and as the
// stars come out every lantern glows.
// Places (new vs. e16/e17): the bubble meadow in the golden late afternoon -> SUNSET, then Lantern Hill at dusk -> NIGHT.
// Hook: Surprise ("Pop!"). Style: storybook pastel. Music: gentle. FORMAT: 16:9 1920x1080 (wide), feet on GY = 800.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e18.json";
import { episode, useLine, Character, House, Icon, Txt, Bubble, Glyph, Sparkles, Hearts, Cloud, Counter, Move, Shake, Show, Pop, Float, Pulse, ease } from "../kit";
import type { Mood, Pose } from "../kit";

const W = 1920, GY = 800;
const FULL: React.CSSProperties = { position: "absolute", inset: 0, overflow: "visible" };
const T: React.FC<React.ComponentProps<typeof Txt>> = (p) => <Txt maxWidth={1760} {...p} />;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/* ---------- colour of the day: t = 0 golden afternoon, 0.5 sunset, 0.75 dusk, 1 night ---------- */
const KEYS = [0, 0.5, 0.75, 1];
const rgb = (h: string) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
const mix = (a: string, b: string, t: number) => { const A = rgb(a), B = rgb(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp01(t)))).join(",")})`; };
const ramp = (stops: string[], t: number) => {
  const tt = clamp01(t); let k = 0; while (k < KEYS.length - 2 && tt > KEYS[k + 1]) k++;
  return mix(stops[k], stops[k + 1], (tt - KEYS[k]) / (KEYS[k + 1] - KEYS[k]));
};
const night = (t: number) => clamp01((t - 0.62) / 0.33);
const SKY_TOP = ["#7dd3fc", "#fb923c", "#7c3aed", "#1e1b4b"];
const SKY_BOT = ["#fef3c7", "#fde68a", "#f9a8d4", "#3730a3"];
const FAR = ["#86efac", "#a3b85a", "#7c6aa6", "#2e2a6b"];
const HILL = ["#6ee7b7", "#93b04f", "#6d5b9a", "#27235e"];
const NEAR = ["#4ade80", "#7fb24a", "#4d5a8f", "#1f2d5c"];
const LEAF = ["#22c55e", "#4d8f2a", "#3f4f7a", "#1c3150"];
const LEAF2 = ["#16a34a", "#3f7a22", "#33406a", "#162746"];
const BARK = ["#92400e", "#7c3a10", "#5b3a5e", "#3b2a4a"];

const STARS = Array.from({ length: 46 }, (_, i) => [rnd(i) * W, 30 + rnd(i + 99) * 520, 3 + rnd(i + 7) * 5] as const);

const Heavens: React.FC<{ t: number; sunX?: number }> = ({ t, sunX = 1500 }) => {
  const f = useCurrentFrame(); const n = night(t);
  const sunY = lerp(120, 760, clamp01(t / 0.62));
  return (
    <AbsoluteFill>
      <div style={{ ...FULL, background: `linear-gradient(180deg, ${ramp(SKY_TOP, t)} 0%, ${ramp(SKY_BOT, t)} 70%)` }} />
      {t < 0.64 && <div style={{ position: "absolute", left: sunX - 80, top: sunY - 80, width: 160, height: 160, borderRadius: "50%", background: mix("#fde047", "#fb7185", t / 0.6),
        boxShadow: `0 0 0 ${24 + Math.sin(f / 15) * 6}px ${mix("#fef08a", "#fed7aa", t / 0.6)}88, 0 0 120px 40px ${mix("#fef9c3", "#fdba74", t / 0.6)}66` }} />}
      {n > 0 && <svg width={W} height={1080} style={{ ...FULL, opacity: n }}>
        {STARS.map(([x, y, r], i) => { const tw = 0.55 + 0.45 * Math.sin(f / (14 + (i % 5) * 3) + i); return <path key={i} transform={`translate(${x} ${y}) scale(${r / 6})`} d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z" fill="#fef9c3" opacity={tw} />; })}
      </svg>}
      {n > 0.3 && <div style={{ position: "absolute", left: 230, top: 90, width: 130, height: 130, borderRadius: "50%", background: "#fef9c3", opacity: clamp01((n - 0.3) / 0.4),
        boxShadow: "0 0 60px 20px #fef9c355", WebkitMaskImage: "radial-gradient(circle at 75% 35%, transparent 0 46px, black 47px)" }} />}
      {[0, 1, 2].map((i) => <div key={i} style={{ ...FULL, opacity: 1 - n * 0.65 }}><Cloud x={((i * 690 + f * (0.35 + i * 0.12)) % 2400) - 300} y={70 + (i % 2) * 120} scale={0.9 + (i % 2) * 0.35} color={ramp(["#ffffff", "#fed7aa", "#c4b5fd", "#475569"], t)} /></div>)}
    </AbsoluteFill>
  );
};

/* ---------- the little lantern tree (seen far away from the meadow) ---------- */
const MiniTree: React.FC<{ x: number; y: number; t: number; hung?: number; lit?: number }> = ({ x, y, t, hung = 0, lit = 0 }) => {
  const f = useCurrentFrame();
  const spots: [number, number, string][] = [[-46, -40, "#f472b6"], [-22, -34, "#facc15"], [4, -30, "#a78bfa"], [-10, -2, "#fb923c"], [20, 12, "#34d399"], [42, 12, "#f87171"], [54, 4, "#60a5fa"]];
  return (
    <svg width={W} height={1080} style={FULL}>
      <g transform={`translate(${x} ${y})`}>
        <path d="M-8 60 Q-6 20 -4 -10 H4 Q6 20 8 60 Z" fill={ramp(BARK, t)} />
        <circle cx={-30} cy={-46} r={34} fill={ramp(LEAF2, t)} /><circle cx={30} cy={-40} r={32} fill={ramp(LEAF2, t)} /><circle cx={0} cy={-66} r={40} fill={ramp(LEAF, t)} />
        {spots.slice(0, Math.round(hung * spots.length)).map(([sx, sy, c], i) => <g key={i}>
          {lit > 0 && <circle cx={sx} cy={sy + 10} r={18 + Math.sin(f / 9 + i) * 3} fill="#fde68a" opacity={lit * 0.45} />}
          <ellipse cx={sx} cy={sy + 10} rx={7} ry={8} fill={lit > 0 ? mix(c, "#fffbeb", 0.45 * lit) : c} />
        </g>)}
      </g>
    </svg>
  );
};

/* ---------- the bubble meadow ---------- */
const FLOWERS: [number, number, string][] = Array.from({ length: 26 }, (_, i) => [((i * 389) % 1880) + 20, 760 + ((i * 53) % 110), ["#f472b6", "#facc15", "#a78bfa", "#fb7185", "#ffffff"][i % 5]]);
const SoftBush: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={-60} cy={-30} r={55} fill={ramp(LEAF2, t)} /><circle cx={60} cy={-28} r={58} fill={ramp(LEAF2, t)} /><circle cx={0} cy={-60} r={70} fill={ramp(LEAF, t)} />
    <circle cx={-20} cy={-80} r={26} fill="white" opacity={0.18 * (1 - night(t))} />
  </g>
);

/** Wooden sign in the meadow: "Lantern Night". */
const Sign: React.FC<{ x?: number; t: number; glow?: number }> = ({ x = 1640, t, glow = 0 }) => {
  const f = useCurrentFrame(); const dark = night(t) * 0.35;
  return (
    <div style={{ ...FULL, filter: dark ? `brightness(${1 - dark})` : undefined }}>
      <svg width={W} height={1080} style={FULL}>
        <rect x={x - 12} y={430} width={24} height={GY - 420} fill="#92400e" stroke="#5b2a0b" strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: x - 245, top: 300, width: 490, transform: `rotate(${2 + Math.sin(f / 50) * 0.6}deg)`, boxShadow: glow ? `0 0 ${40 * glow}px ${16 * glow}px #fde68a` : undefined, borderRadius: 28 }}>
        <div style={{ background: "linear-gradient(180deg,#d08a4a,#a0522d)", border: "8px solid #5b2a0b", borderRadius: 28, padding: "10px 14px 14px", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 18, marginBottom: 2 }}>
            {["#f472b6", "#facc15", "#a78bfa"].map((c) => <Glyph key={c} name="lantern" size={52} color={c} />)}
          </div>
          <div style={{ fontFamily: "Rubik", fontWeight: 900, fontSize: 58, lineHeight: 1, color: "#fef3c7", WebkitTextStroke: "8px #5b2a0b", paintOrder: "stroke fill", whiteSpace: "nowrap" }}>Lantern Night</div>
        </div>
      </div>
    </div>
  );
};

const Meadow: React.FC<{ t: number; farHung?: number; farLit?: number; sign?: number }> = ({ t, farHung = 0, farLit = 0, sign = 0 }) => {
  const n = night(t);
  return (
    <AbsoluteFill>
      <Heavens t={t} sunX={1190} />
      <svg width={W} height={1080} style={FULL}>
        <path d="M-50 660 Q260 560 620 630 Q900 600 1060 640 V1080 H-50 Z" fill={ramp(FAR, t)} />
        <path d="M900 680 Q1150 470 1330 500 Q1520 530 1700 640 Q1820 610 1970 640 V1080 H900 Z" fill={ramp(HILL, t)} />
      </svg>
      <MiniTree x={1320} y={455} t={t} hung={farHung} lit={farLit} />
      <House x={250} y={705} scale={0.5} color="#fde68a" roof="#ef4444" light={n > 0.5} />
      <svg width={W} height={1080} style={FULL}>
        <path d="M-50 720 Q960 670 1970 720 V1080 H-50 Z" fill={ramp(NEAR, t)} />
        <path d="M-50 1080 Q520 880 900 840 Q1300 812 1970 822 V850 Q1300 845 920 870 Q560 905 160 1080 Z" fill={mix("#fde68a", "#6366f1", n)} opacity={0.45} />
        {FLOWERS.map(([x, y, c], i) => { const cc = mix(c, "#4338ca", n * 0.6); return <g key={i}>{[0, 72, 144, 216, 288].map((an) => <circle key={an} cx={x + Math.cos((an * Math.PI) / 180) * 9} cy={y + Math.sin((an * Math.PI) / 180) * 9} r={8} fill={cc} />)}<circle cx={x} cy={y} r={6} fill={mix("#f59e0b", "#4338ca", n * 0.6)} /></g>; })}
        <SoftBush x={110} y={760} s={0.9} t={t} />
        <SoftBush x={1860} y={770} s={0.8} t={t} />
      </svg>
      <Sign t={t} glow={sign} />
    </AbsoluteFill>
  );
};

/* ---------- soap bubbles ---------- */
const Soap: React.FC<{ x: number; y: number; r: number; op?: number; warm?: number; scale?: number }> = ({ x, y, r, op = 1, warm = 0, scale = 1 }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: op, transform: `scale(${scale})`,
    background: `radial-gradient(circle at 32% 30%, rgba(255,255,255,0.95) 0 ${Math.max(3, r * 0.12)}px, rgba(255,255,255,0.25) ${r * 0.35}px, ${warm ? `rgba(253,230,138,${0.18 + 0.25 * warm})` : "rgba(186,230,253,0.22)"} ${r * 0.75}px, rgba(244,114,182,0.5) ${r}px)`,
    border: `${Math.max(2, r * 0.05)}px solid rgba(255,255,255,0.75)`, boxShadow: warm ? `0 0 ${r * 0.5}px rgba(253,224,71,${0.45 * warm})` : "inset -4px -6px 10px rgba(167,139,250,0.35)" }} />
);

type Pt = [number, number];
/** A stream of bubbles blown from a moving origin (the wand). */
const Stream: React.FC<{ origin: (frame: number) => Pt; from?: number; until?: number; every?: number; life?: number; dir?: Pt; speed?: number; warm?: number; big?: number }> =
  ({ origin, from = 0, until = 1e9, every = 7, life = 110, dir = [-0.5, -1], speed = 3.6, warm = 0, big = 1 }) => {
    const f = useCurrentFrame(); const out: React.ReactNode[] = [];
    const k0 = Math.max(0, Math.floor((f - from - life) / every)), k1 = Math.floor((f - from) / every);
    for (let k = k0; k <= k1; k++) {
      const s = from + k * every; const age = f - s; if (age < 0 || age > life || s > until) continue;
      const [ox, oy] = origin(s); const sp = speed * (0.75 + rnd(k) * 0.5);
      const a = Math.atan2(dir[1], dir[0]) + (rnd(k + 5) - 0.5) * 0.7;
      const x = ox + Math.cos(a) * sp * age + Math.sin(age / 11 + k) * 12, y = oy + Math.sin(a) * sp * age - age * 0.55 + Math.cos(age / 13 + k) * 8;
      const r = (16 + rnd(k + 9) * 30) * big * Math.min(1, 0.4 + age / 14);
      const popP = clamp01((age - (life - 8)) / 8);
      out.push(<Soap key={k} x={x} y={y} r={r} op={(1 - popP) * Math.min(1, age / 5)} scale={1 + popP * 0.25} warm={warm} />);
    }
    return <>{out}</>;
  };

/** Bubbles drifting gently around an area. */
const Drift: React.FC<{ n?: number; box?: [number, number, number, number]; warm?: number; seed?: number }> = ({ n = 7, box = [120, 120, 1800, 640], warm = 0, seed = 1 }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: n }, (_, i) => {
    const k = i + seed * 31; const [x0, y0, x1, y1] = box;
    const x = x0 + rnd(k) * (x1 - x0) + Math.sin(f / 70 + k) * 40;
    const span = y1 - y0, y = y1 - ((rnd(k + 3) * span + f * (0.5 + rnd(k + 4) * 0.5)) % span) + Math.cos(f / 50 + k) * 10;
    return <Soap key={i} x={x} y={y} r={18 + rnd(k + 8) * 26} warm={warm} />;
  })}</>;
};

/** A bubble bursting: a ring of droplets. */
const Burst: React.FC<{ x: number; y: number; at: number; r?: number }> = ({ x, y, at, r = 90 }) => {
  const f = useCurrentFrame(); const p = clamp01((f - at) / 16); if (f < at || p >= 1) return null;
  return <svg width={W} height={1080} style={FULL}>
    <circle cx={x} cy={y} r={r * (0.9 + p * 0.5)} fill="none" stroke="white" strokeWidth={8 * (1 - p)} strokeDasharray="18 22" opacity={1 - p} />
    {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; const d = r * (0.9 + p * 0.9); return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} r={7 * (1 - p)} fill="#bae6fd" />; })}
  </svg>;
};

/** Screen position of the soapy ring of a wand held in the right paw (arm angle `ang`). */
const tip = (x: number, size: number, ang: number, face: "left" | "right" = "right"): Pt => {
  const u = 2.6 * size, top = GY - 270 * u + 10 * size;
  const px = 150 + 80 * Math.sin((ang * Math.PI) / 180), py = 172 + 80 * Math.cos((ang * Math.PI) / 180);
  return [x + (face === "left" ? 100 - px : px - 100) * u, top + py * u];
};

/* ---------- the cast ---------- */
type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: [number, number]; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number] }>;
const Pip: React.FC<Who> = (p) => <Character id="pip" x={560} y={GY} size={0.66} {...p} />;
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={980} y={GY} size={0.76} face="left" {...p} />;
const Tula: React.FC<Who> = (p) => <Character id="tula" x={1465} y={GY} size={0.62} face="left" {...p} />;

/** Bobo waving his bubble wand (arm angle wobbles), with a matching bubble stream. */
const wandAng = (f: number, wave = 1) => 96 + Math.sin(f / 9) * 14 * wave;
const BoboWand: React.FC<{ x?: number; size?: number; mood?: Mood; look?: [number, number]; blow?: boolean; wave?: number; warm?: number; every?: number; jump?: number }> =
  ({ x = 980, size = 0.76, mood = "happy", look = [-1, -0.1], blow = true, wave = 1, warm = 0, every = 7, jump }) => {
    const f = useCurrentFrame();
    return <>
      <Bobo x={x} size={size} mood={mood} look={look} holding="wand" arms={[16, wandAng(f, wave)]} jump={jump} />
      {blow && <Stream origin={(s) => tip(x, size, wandAng(s, wave), "left")} every={every} warm={warm} />}
    </>;
  };

/** Opening picture (line 0, and again at night for the last line): Pip with a giant bubble on her nose, Bobo with his wand. */
const Opening: React.FC<{ t: number; farHung?: number; farLit?: number; popAt?: number; pip?: Who; children?: React.ReactNode }> = ({ t, farHung = 0, farLit = 0, popAt = 1e9, pip = {}, children }) => {
  const f = useCurrentFrame(); const warm = night(t);
  const wob = Math.sin(f / 8) * 4;
  return <>
    <Meadow t={t} farHung={farHung} farLit={farLit} />
    <Pip mood="happy" look={[0.6, 0.1]} {...pip} />
    <BoboWand warm={warm} every={9} />
    <Drift n={6} warm={warm} box={[120, 140, 1250, 640]} />
    {f < popAt && <Soap x={655 + wob} y={545 - wob} r={92} warm={warm} />}
    <Burst x={655} y={545} at={popAt} r={92} />
    {children}
  </>;
};

/* ---------- Lantern Hill ---------- */
const branchY = (x: number) => (x <= 1220 ? 130 + 0.315 * (x - 680) : 330 - 0.2037 * (x - 1280));
type L = { x: number; y: number; c: string };
const LANT: L[] = [
  { x: 720, y: 215, c: "#f472b6" }, { x: 860, y: 245, c: "#facc15" }, { x: 1000, y: 270, c: "#a78bfa" }, // 0-2 the high ones (Pip)
  { x: 1150, y: 430, c: "#fb923c" },                                                                     // 3 Bobo's
  { x: 1330, y: 590, c: "#34d399" }, { x: 1600, y: 590, c: "#f87171" }, { x: 1720, y: 570, c: "#60a5fa" }, // 4-6 the low ones (Tula)
];
const LIT_ORDER = [3, 4, 1, 6, 0, 5, 2];

const Lantern: React.FC<{ x: number; y: number; c: string; lit?: number; s?: number; sway?: number }> = ({ x, y, c, lit = 0, s = 1, sway = 0 }) => {
  const body = lit > 0 ? mix(c, "#fffbeb", 0.35 * lit) : c;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
      <rect x={-18} y={-58} width={36} height={12} rx={4} fill="#7c2d12" />
      <ellipse cx={0} cy={0} rx={46} ry={50} fill={body} stroke={mix(c, "#1e293b", 0.45)} strokeWidth={4} />
      <path d="M-22 -42 Q-36 0 -22 42 M22 -42 Q36 0 22 42 M0 -48 V48" fill="none" stroke={mix(c, "#1e293b", 0.4)} strokeWidth={3} opacity={0.55} />
      <ellipse cx={0} cy={2} rx={20} ry={28} fill={lit > 0 ? "#fef9c3" : "white"} opacity={lit > 0 ? 0.5 + 0.5 * lit : 0.35} />
      <rect x={-18} y={46} width={36} height={12} rx={4} fill="#7c2d12" />
      <path d="M0 58 V74" stroke="#7c2d12" strokeWidth={4} />
      <circle cx={0} cy={78} r={5} fill={mix(c, "#7c2d12", 0.3)} />
    </g>
  );
};

/** All the lanterns (with their strings). hung(i): frame the lantern pops on (-1e9 = already there, 1e9 = not yet). lit(i): 0..1. */
const Lanterns: React.FC<{ hung: (i: number) => number; lit?: (i: number) => number }> = ({ hung, lit = () => 0 }) => {
  const f = useCurrentFrame();
  return <svg width={W} height={1080} style={FULL}>
    {LANT.map((l, i) => {
      const h = hung(i), by = branchY(l.x), on = f >= h, p = on ? clamp01((f - h) / 10) : 0;
      const s = on ? 1 + Math.sin(p * Math.PI) * 0.25 : 1; const sway = Math.sin(f / 30 + i) * 4;
      return <g key={i}>
        <line x1={l.x} y1={by} x2={l.x} y2={on ? l.y - 58 : by + 34} stroke="#44403c" strokeWidth={4} />
        {!on && <path d={`M${l.x} ${by + 34} q 8 6 0 14`} stroke="#44403c" strokeWidth={4} fill="none" />}
        {on && <Lantern x={l.x} y={l.y} c={l.c} lit={lit(i)} s={s * (0.4 + 0.6 * p)} sway={sway} />}
      </g>;
    })}
  </svg>;
};
/** Warm light around lit lanterns (drawn over everything). */
const Glow: React.FC<{ lit: (i: number) => number }> = ({ lit }) => {
  const f = useCurrentFrame();
  return <>{LANT.map((l, i) => { const v = lit(i); if (v <= 0) return null; const r = 120 + Math.sin(f / 10 + i) * 6;
    return <div key={i} style={{ position: "absolute", left: l.x - r, top: l.y - r, width: r * 2, height: r * 2, borderRadius: "50%", mixBlendMode: "screen",
      background: "radial-gradient(circle, rgba(254,240,138,0.6) 0%, rgba(253,186,116,0.28) 35%, transparent 70%)", opacity: v }} />; })}</>;
};

const VILLAGE: [number, string, string][] = [[160, "#fde68a", "#ef4444"], [300, "#bfdbfe", "#2563eb"], [440, "#fbcfe8", "#a855f7"]];
const Hill: React.FC<{ t: number; basket?: number }> = ({ t, basket = 0 }) => {
  const f = useCurrentFrame(); const n = night(t);
  return (
    <AbsoluteFill>
      <Heavens t={t} sunX={360} />
      <svg width={W} height={1080} style={FULL}>
        <path d="M-50 690 Q300 630 640 680 Q760 700 820 730 V1080 H-50 Z" fill={ramp(FAR, t)} />
      </svg>
      {VILLAGE.map(([x, c, r]) => <House key={x} x={x} y={700} scale={0.24} color={c} roof={r} light={n > 0.4} />)}
      <svg width={W} height={1080} style={FULL}>
        <path d="M-50 770 Q520 700 1150 715 Q1650 725 1970 760 V1080 H-50 Z" fill={ramp(NEAR, t)} />
        {Array.from({ length: 22 }, (_, i) => { const x = 40 + i * 88 + rnd(i) * 30, y = 760 + rnd(i + 3) * 80; return <path key={i} d={`M${x} ${y} l-10 -24 M${x} ${y} l0 -30 M${x} ${y} l10 -24`} stroke={ramp(LEAF2, t)} strokeWidth={5} strokeLinecap="round" />; })}
        {/* the lantern tree */}
        <path d="M1195 812 Q1210 560 1222 330 H1282 Q1294 560 1312 812 Z" fill={ramp(BARK, t)} stroke={mix("#5b2a0b", "#1e1b4b", n)} strokeWidth={5} />
        <path d="M1240 360 Q980 230 680 130" stroke={ramp(BARK, t)} strokeWidth={30} fill="none" strokeLinecap="round" />
        <path d="M1260 370 Q1540 290 1830 218" stroke={ramp(BARK, t)} strokeWidth={28} fill="none" strokeLinecap="round" />
        {[[1250, 120, 210], [1060, 150, 150], [1440, 160, 160], [1150, 40, 150], [1360, 50, 150], [880, 105, 95], [1640, 160, 100]].map(([cx, cy, r], i) =>
          <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? ramp(LEAF2, t) : ramp(LEAF, t)} />)}
        <circle cx={1190} cy={60} r={60} fill="white" opacity={0.12 * (1 - n)} />
        {/* basket of lanterns still to hang */}
        {basket > 0 && <g transform="translate(1840 800)">
          {["#f472b6", "#facc15", "#a78bfa", "#fb923c"].slice(0, basket).map((c, i) => <ellipse key={c} cx={-44 + i * 30} cy={-88 - (i % 2) * 14} rx={28} ry={30} fill={c} stroke={mix(c, "#1e293b", 0.45)} strokeWidth={3} />)}
          <path d="M-90 -80 H90 L70 0 H-70 Z" fill="#d97706" stroke="#92400e" strokeWidth={5} strokeLinejoin="round" />
          <path d="M-80 -54 H80 M-74 -28 H74" stroke="#92400e" strokeWidth={4} />
        </g>}
      </svg>
      {n > 0 && <div style={{ ...FULL, background: `radial-gradient(ellipse at 1260px 420px, transparent 0 260px, rgba(15,23,42,${0.18 * n}) 900px)` }} />}
    </AbsoluteFill>
  );
};
/** Soft night tint over the characters (after lanterns are drawn). */
const Tint: React.FC<{ t: number }> = ({ t }) => { const n = night(t); return n > 0 ? <div style={{ ...FULL, background: `rgba(30,27,75,${0.16 * n})` }} /> : null; };

/** Pip's big bunny hop (custom height, so she can reach the high lanterns). */
const hopH = (f: number, at: number, dur = 32, h = 270) => (f >= at && f < at + dur ? Math.sin(((f - at) / dur) * Math.PI) * h : 0);
const Lift: React.FC<{ h: number; children: React.ReactNode }> = ({ h, children }) => <div style={{ ...FULL, transform: `translateY(${-h}px)` }}>{children}</div>;

/* ============================== scenes ============================== */

// 0  "Pop! A giant bubble popped right on Pip's nose!"
const S0 = () => {
  const { at, frame, sec } = useLine(); const p = at("popped");
  return <Opening t={0.1} popAt={p} pip={{ mood: frame >= p + 30 ? "excited" : frame >= p ? "surprised" : "happy", jump: p + 30 }}>
    <Show at={sec(0.05)}><Shake at={sec(0.05)} dur={16} amount={10}><T x={420} y={220} size={130} color="#ec4899" stroke rotate={-6}>POP!</T></Shake></Show>
    <Show at={p}><Shake at={p} dur={14} amount={10}><T x={900} y={250} size={110} color="#0ea5e9" stroke rotate={5}>POP!</T></Shake></Show>
  </Opening>;
};

// 1  Bobo: "Hee hee! Come and chase bubbles with me, Pip!"
const S1 = () => {
  const { at, frame } = useLine();
  return <>
    <Meadow t={0.12} />
    <Pip mood="excited" look={[0.4, -0.6]} jump={at("chase")} />
    <BoboWand mood="excited" every={5} wave={1.4} />
    <Drift n={7} box={[120, 140, 1300, 640]} />
    <Show at={0}><Shake at={0} dur={30} amount={5}><T x={1160} y={190} size={84} color="#2563eb" stroke rotate={4}>Hee hee!</T></Shake></Show>
    <T x={560} y={170} size={92} bg="#0ea5e9" rotate={-3} at={at("chase")}>Chase bubbles!</T>
    {frame >= at("pip") && <Sparkles x={560} y={420} at={at("pip")} spread={160} count={6} />}
  </>;
};

// 2  "Pip wanted to. But she had made a promise."
const S2 = () => {
  const { at, frame } = useLine(); const b = at("but");
  return <>
    <Meadow t={0.14} farHung={2 / 7} />
    <Pip mood={frame >= b ? "thinking" : "excited"} pose={frame >= b ? "think" : "cheer"} look={frame >= b ? [0.9, -0.7] : [0.4, -0.6]} jump={at("wanted")} />
    <BoboWand every={9} />
    <Drift n={5} box={[120, 140, 1300, 640]} />
    <Bubble x={430} y={200} thought tail="down-right" size={70} at={b}><span style={{ display: "flex", gap: 10, alignItems: "center" }}><Glyph name="lantern" size={110} color="#f472b6" /><Glyph name="heart" size={80} color="#f43f5e" /></span></Bubble>
    <Pop at={at("promise")}><T x={1300} y={170} size={100} bg="#db2777" rotate={3}>A promise!</T></Pop>
  </>;
};

// 3  Pip: "I promised to help Tula hang lanterns for Lantern Night."
const S3 = () => {
  const { at, frame } = useLine();
  return <>
    <Meadow t={0.16} farHung={2 / 7} sign={ease(frame, at("lantern"), 14)} />
    <Pip mood="happy" pose={frame >= at("tula") ? "point" : "open"} look={[1, -0.3]} />
    <BoboWand every={11} mood="happy" look={[1, -0.4]} />
    <T x={560} y={170} size={92} bg="#16a34a" rotate={-3} at={at("help")}>Help Tula!</T>
    <Pulse x={1320} y={420} at={at("lanterns")}><Pop at={at("lanterns")}><Icon name="lantern" x={1320} y={330} size={120} color="#f472b6" /></Pop></Pulse>
    <Sparkles x={1660} y={380} at={at("lantern")} spread={260} count={10} />
  </>;
};

// 4  Pip: "But... just one bubble. Then I'll go."
const S4 = () => {
  const { at, frame } = useLine(); const j = at("just");
  return <>
    <Meadow t={0.2} farHung={2 / 7} />
    <Pip mood={frame >= j ? "excited" : "thinking"} pose={frame >= j ? "cheer" : "shrug"} look={frame >= j ? [0.5, -0.8] : [0.6, -0.2]} jump={at("one")} />
    <BoboWand every={10} />
    <Float amp={14}><Soap x={600} y={210} r={80} op={frame >= j ? 1 : 0} /></Float>
    <T x={980} y={170} size={100} bg="#7c3aed" rotate={3} at={at("one")}>Just ONE!</T>
    <T x={1300} y={330} size={66} bg="#64748b" rotate={-2} at={at("go")}>...then I'll go</T>
  </>;
};

// 5  "One bubble became ten. Pip hopped and giggled."
const S5 = () => {
  const { at, frame } = useLine(); const h0 = at("hopped");
  const hops = [h0, h0 + 30, h0 + 60, h0 + 90].filter((k) => k <= frame).pop();
  const px = 520 + Math.sin(Math.max(0, frame - h0) / 30) * 90;
  return <>
    <Meadow t={0.26} farHung={2 / 7} />
    <Pip x={px} mood="excited" pose="cheer" look={[0.4, -0.7]} jump={hops} face={Math.cos(Math.max(0, frame - h0) / 30) >= 0 ? "right" : "left"} />
    <BoboWand every={4} wave={1.6} mood="excited" />
    <Drift n={12} box={[120, 120, 1400, 640]} seed={3} />
    <Counter x={960} y={150} from={1} to={10} at={at("one")} dur={Math.max(20, at("ten") - at("one"))} size={110} color="#0ea5e9" suffix=" bubbles!" />
    <Show at={at("giggled")}><Shake at={at("giggled")} dur={50} amount={6}><T x={400} y={300} size={96} color="#ec4899" stroke rotate={-5}>hee hee!</T></Shake></Show>
  </>;
};

// 6  "Then the sky turned orange. The sun was going down."
const S6 = () => {
  const { at, frame, dur } = useLine(); const t = lerp(0.28, 0.5, ease(frame, at("sky"), Math.max(30, dur - at("sky") - 20)));
  return <>
    <Meadow t={t} farHung={2 / 7} />
    <Pip mood="surprised" look={[0.9, -0.8]} />
    <BoboWand blow={frame < at("orange")} mood="surprised" look={[0.9, -0.8]} wave={0.3} />
    <Drift n={4} box={[120, 140, 1300, 640]} />
    <T x={700} y={180} size={100} bg="#ea580c" rotate={-3} at={at("orange")}>Sunset!</T>
    <Pop at={at("down")}><svg width={W} height={1080} style={FULL}><path d="M1190 260 V380 M1150 340 L1190 380 L1230 340" stroke="white" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
  </>;
};

// 7  Pip: "Oh no! Tula's lanterns! I promised!"
const S7 = () => {
  const { at, frame } = useLine(); const l = at("lanterns");
  return <>
    <Meadow t={0.5} farHung={2 / 7} />
    <Pip mood={frame >= l ? "worried" : "surprised"} pose={frame >= at("promised") ? "point" : "cover"} look={[1, -0.3]} jump={at("oh")} />
    <Bobo mood="surprised" holding="wand" look={[-1, 0]} />
    <Show at={at("oh")}><Shake at={at("oh")} dur={20} amount={12}><T x={560} y={170} size={130} color="#dc2626" stroke rotate={-4}>OH NO!</T></Shake></Show>
    <Pulse x={1320} y={420} at={l} amount={0.12} period={24}><Pop at={l}><div style={{ position: "absolute", left: 1320 - 120, top: 400 - 120, width: 240, height: 240, borderRadius: "50%", border: "10px dashed #fef08a" }} /></Pop></Pulse>
    <T x={1320} y={200} size={80} bg="#f472b6" rotate={3} at={l}>Tula's lanterns!</T>
  </>;
};

// 8  "Up on the hill, Tula was hanging lanterns all alone. Slowly."
const S8 = () => {
  const { at, frame, dur } = useLine(); const t = 0.55;
  const p = ease(frame, at("hanging"), Math.max(40, dur - at("hanging") - 10));
  const done = p >= 0.98;
  return <>
    <Hill t={t} basket={4} />
    <Lanterns hung={(i) => (i === 4 || i === 6 ? -1e9 : i === 5 && done ? frame : 1e9)} />
    <Tula x={1470} face="right" mood="neutral" pose="cheer" look={[0.6, -1]} />
    {!done && <svg width={W} height={1080} style={FULL}><Lantern x={lerp(1560, 1600, p)} y={lerp(650, 590, p)} c={LANT[5].c} sway={Math.sin(frame / 12) * 6} /></svg>}
    <Tint t={t} />
    <T x={600} y={180} size={90} bg="#7c3aed" rotate={-3} at={at("hill")}>Lantern Hill</T>
    <T x={600} y={330} size={84} bg="#64748b" rotate={2} at={at("slowly")}>Slowly...</T>
  </>;
};

const Already = (i: number) => (i === 4 || i === 5 || i === 6 ? -1e9 : 1e9);

// 9  Pip: "Tula, I'm sorry I'm late. I'm here to help now."
const S9 = () => {
  const { at, frame } = useLine(); const t = 0.58; const arrive = 54;
  const hops = [0, 18, 36].filter((k) => k <= frame).pop();
  return <>
    <Hill t={t} basket={4} />
    <Lanterns hung={Already} />
    <Move at={0} dur={arrive} by={[560, 0]}><Pip x={260} mood={frame >= at("help") ? "happy" : "worried"} pose={frame >= at("help") ? "open" : frame >= at("sorry") ? "cover" : "idle"} look={[1, 0]} jump={frame < arrive ? hops : undefined} /></Move>
    <Tula mood={frame >= at("sorry") ? "happy" : "surprised"} look={[-1, -0.2]} />
    <Tint t={t} />
    <T x={820} y={180} size={86} bg="#64748b" rotate={-3} at={at("sorry")}>Sorry I'm late!</T>
    <T x={1100} y={320} size={80} bg="#16a34a" rotate={3} at={at("help")}>Here to help!</T>
  </>;
};

// 10  Tula: "I'm glad you came, Pip. I saved the high ones for you!"
const S10 = () => {
  const { at, frame } = useLine(); const t = 0.62; const h = at("high");
  return <>
    <Hill t={t} basket={3} />
    <Lanterns hung={Already} />
    <Pip x={820} mood={frame >= h ? "excited" : "happy"} look={frame >= h ? [0.2, -1] : [1, -0.1]} jump={at("ones") + 6} />
    <Tula mood="happy" pose={frame >= h ? "point" : "open"} look={frame >= h ? [-0.8, -1] : [-1, -0.1]} holding="lantern" />
    <Hearts x={1400} y={420} at={at("glad")} count={4} />
    <Tint t={t} />
    {[0, 1, 2].map((i) => <Sparkles key={i} x={LANT[i].x} y={branchY(LANT[i].x) + 40} at={h + i * 6} spread={70} count={5} />)}
    <T x={420} y={330} size={90} bg="#db2777" rotate={-3} at={h}>The high ones!</T>
  </>;
};

// 11  "Hop! Hop! Pip hung lantern after lantern."
const S11 = () => {
  const { at, frame } = useLine(); const t = 0.66;
  const h = [at("hop", 1), at("hop", 2), Math.max(at("hop", 2) + 34, at("lantern", 1))];
  const xs = [720, 860, 1000]; const D = 32;
  const done = (i: number) => frame >= h[i] + D / 2;
  // walk between hop spots: before hop k Pip glides to xs[k]
  let x = 640;
  for (let k = 0; k < 3; k++) { const st = k === 0 ? 0 : h[k - 1] + D; x = lerp(k === 0 ? 640 : xs[k - 1], xs[k], ease(frame, st, Math.max(6, Math.min(20, h[k] - st)))); if (frame < h[k] + D) break; }
  const lift = h.reduce((a, s) => a + hopH(frame, s, D), 0);
  const carrying = !done(2);
  return <>
    <Hill t={t} basket={1} />
    <Lanterns hung={(i) => (i < 3 ? h[i] + D / 2 : i === 3 ? 1e9 : -1e9)} />
    <Lift h={lift}><Pip x={x} mood="excited" pose={lift > 20 ? "cheer" : carrying ? "hold" : "cheer"} holding={carrying && lift < 60 ? "lantern" : undefined} look={[0.2, -1]} /></Lift>
    <Tula mood="excited" look={[-1, -0.6]} pose={done(2) ? "cheer" : "idle"} />
    <Tint t={t} />
    {h.slice(0, 2).map((s, i) => <Show key={i} at={s}><Shake at={s} dur={14} amount={8}><T x={380 + i * 330} y={170 + i * 150} size={96} color={i ? "#7c3aed" : "#db2777"} stroke rotate={i ? 5 : -5}>HOP!</T></Shake></Show>)}
    {[0, 1, 2].map((i) => <Sparkles key={i} x={LANT[i].x} y={LANT[i].y} at={h[i] + D / 2} spread={80} count={5} />)}
  </>;
};

// 12  Bobo: "I'll help too! The bubbles can wait!"
const S12 = () => {
  const { at, frame } = useLine(); const t = 0.7; const hp = at("help"); const hang = Math.min(hp + 40, at("bubbles"));
  return <>
    <Hill t={t} />
    <Lanterns hung={(i) => (i === 3 ? hang + 12 : -1e9)} />
    <Move at={0} dur={Math.max(20, hp)} by={[720, 0]}><Bobo x={380} face="right" mood="excited" walk={frame < hp} holding={frame < hang + 12 ? "lantern" : undefined} pose={frame >= hang ? "cheer" : "hold"} look={[0.5, -0.8]} jump={hang} /></Move>
    <Pip x={700} mood="excited" pose="cheer" look={[1, -0.2]} />
    <Tula mood="happy" look={[-1, -0.3]} />
    {/* the wand, put down in the grass */}
    <Pop at={at("bubbles")}><svg width={W} height={1080} style={FULL}><g transform="translate(900 800) rotate(-70)"><rect x={-5} y={-60} width={10} height={64} rx={5} fill="#a855f7" stroke="#6b21a8" strokeWidth={2.5} /><circle cx={0} cy={-78} r={18} fill="#e0f2fe" fillOpacity={0.6} stroke="#a855f7" strokeWidth={7} /></g></svg></Pop>
    <Tint t={t} />
    <T x={1000} y={130} size={84} bg="#2563eb" rotate={-2} at={hp}>I'll help too!</T>
    <T x={560} y={300} size={80} bg="#0ea5e9" rotate={3} at={at("wait")}>Bubbles can wait!</T>
  </>;
};

/** Everyone on Lantern Hill at night. */
const Night: React.FC<{ t: number; lit: (i: number) => number; pip?: Who; bobo?: Who; tula?: Who; children?: React.ReactNode }> = ({ t, lit, pip = {}, bobo = {}, tula = {}, children }) => (
  <>
    <Hill t={t} />
    <Lanterns hung={() => -1e9} lit={lit} />
    <Glow lit={lit} />
    <Pip x={520} mood="happy" look={[0.3, -0.8]} {...pip} />
    <Bobo x={890} size={0.72} mood="happy" look={[-0.2, -0.8]} {...bobo} />
    <Tula mood="happy" look={[-0.6, -0.7]} {...tula} />
    <Tint t={t} />
    {children}
  </>
);

// 13  "As the stars came out, every lantern began to glow."
const S13 = () => {
  const { at, frame } = useLine(); const t = lerp(0.72, 1, ease(frame, 0, Math.max(30, at("stars") + 30)));
  const e = at("every"), g = at("glow");
  const lit = (i: number) => ease(frame, e + LIT_ORDER.indexOf(i) * Math.max(4, (g - e) / 7), 14);
  return <Night t={t} lit={lit} pip={{ mood: frame >= g ? "excited" : "happy", pose: frame >= g ? "cheer" : "idle", jump: g }} bobo={{ mood: frame >= g ? "excited" : "happy", pose: frame >= g ? "cheer" : "idle", jump: g + 6 }} tula={{ mood: frame >= g ? "excited" : "happy", pose: frame >= g ? "cheer" : "idle" }}>
    <Sparkles x={480} y={150} at={at("stars")} spread={260} count={8} color="#fef9c3" />
    <Sparkles x={1250} y={330} at={g} spread={480} count={14} />
    <T x={460} y={360} size={96} color="#facc15" stroke rotate={-4} at={g}>Glow!</T>
  </Night>;
};

// 14  Tula: "A promise is a promise, even when something fun comes along."
const S14 = () => {
  const { at } = useLine();
  return <Night t={1} lit={() => 1} tula={{ pose: "open", look: [-1, -0.3] }} pip={{ look: [1, 0] }} bobo={{ look: [1, 0], face: "right" }}>
    <T x={350} y={125} size={96} bg="#ec4899" rotate={-3} at={at("promise", 1)}>A promise</T>
    <T x={360} y={285} size={88} color="#facc15" stroke rotate={2} at={at("promise", 2)}>is a promise!</T>
    <Hearts x={760} y={460} at={at("fun")} count={5} />
  </Night>;
};

// 15  Bobo: "Little explorers, would YOU chase the bubbles, or keep your promise?"  (the opening picture again, at night: loops into "Pop!")
const S15 = () => {
  const { at, frame } = useLine();
  return <Opening t={1} farHung={1} farLit={1} pip={{ mood: "happy", look: [0.4, -0.3] }}>
    <T x={960} y={105} size={84} bg="#7c3aed" rotate={-2} at={at("you")}>What would YOU do?</T>
    <Pop at={at("bubbles")}><T x={340} y={250} size={64} bg="#0ea5e9" rotate={-3}>Chase bubbles?</T></Pop>
    <Pop at={at("keep")}><T x={1480} y={250} size={64} bg="#db2777" rotate={3}>Keep your promise?</T></Pop>
    {frame >= at("promise") && <Sparkles x={1320} y={420} at={at("promise")} spread={120} count={6} color="#fef9c3" />}
  </Opening>;
};

export default episode({
  id: "e18",
  timing,
  world: "story",
  wide: true,
  accent: "#f472b6",
  flags: { pastel: true },
  thumb: { frame: 2265, title: "Pip's Lantern Promise", sub: "Will she keep it?", side: "left" },
  // vertical (9:16) cut: where to centre the picture on each line (the 16:9 video is unchanged)
  vfocus: [700, 760, 900, 960, 960, 860, 960, 980, 1000, 960, 890, 910, 960, 960, [850, 0.64], [960, 0.58]],
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
