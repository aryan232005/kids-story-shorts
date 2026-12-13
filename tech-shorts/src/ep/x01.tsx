// x01: Bobo the Story Explorer, Episode 1: "The Little Seed That Never Gave Up"  (16:9 long video, ~5 min)
// Script by Aryan (words unchanged; his signature greeting added as line 0). Lesson: great things take time, patience and care.
// Bobo finds a tiny golden seed by an old tree, Rocky the rabbit says a tree from it is impossible, Bobo plants it,
// waits (nothing... nothing...), remembers Granny's words, shelters it through a storm, a sprout appears, and months later
// it is a huge blossom tree with butterflies, birds and all the animals of the forest under it.
// Frame: 1920x1080. Feet stand on GY = 800. Captions own y 846-1046. The garden patch is at PX = 1180.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/x01.json";
import {
  episode, useLine, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts, Tree, Bush, Cloud,
  Move, Shake, Show, Pop, Float, ease,
} from "../kit";
import type { Mood, Pose } from "../kit";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const W = 1920, GY = 800, PX = 1180;
type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: [number, number]; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; specs: "eyes" | "head" }>;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={720} y={GY} size={0.8} {...p} />;
const Rocky: React.FC<Who> = (p) => <Character id="rocky" x={400} y={GY} size={0.72} {...p} />;

/* ============================== the forest ============================== */

export type Time = "day" | "morning" | "sunset";
const SKIES: Record<Time, [string, string]> = { day: ["#7dd3fc", "#e0f2fe"], morning: ["#fdba74", "#fef3c7"], sunset: ["#fb923c", "#fde68a"] };

const FLOWERS: [number, number, string][] = Array.from({ length: 22 }, (_, i) => [((i * 389) % 1880) + 20, 770 + ((i * 53) % 90), ["#f472b6", "#facc15", "#a78bfa", "#fb7185", "#ffffff"][i % 5]]);

/** The big old tree where Bobo finds the seed. */
const OldTree: React.FC<{ x?: number; glint?: number }> = ({ x = 1560, glint = 0 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={W} height={1080} style={FULL}>
      <g transform={`translate(${x} 0)`}>
        <circle cx={-60} cy={170} r={170} fill="#15803d" /><circle cx={110} cy={150} r={160} fill="#16a34a" /><circle cx={20} cy={60} r={140} fill="#22c55e" />
        <circle cx={-170} cy={250} r={110} fill="#166534" /><circle cx={210} cy={260} r={110} fill="#15803d" />
        <path d="M-90 790 Q-60 600 -70 420 Q-80 330 -30 300 L50 300 Q100 330 90 420 Q80 600 120 790 Z" fill="#7c2d12" stroke="#431407" strokeWidth={6} />
        <path d="M-120 800 Q-100 770 -60 760 M150 800 Q130 770 90 760" stroke="#7c2d12" strokeWidth={26} strokeLinecap="round" />
        <path d="M-30 420 Q-40 520 -20 620 M40 380 Q60 480 40 560" stroke="#9a3412" strokeWidth={8} fill="none" strokeLinecap="round" />
        <ellipse cx={20} cy={520} rx={26} ry={40} fill="#431407" />
        {glint > 0 && <g opacity={glint}>
          <circle cx={-190} cy={772} r={40 + Math.sin(f / 6) * 6} fill="#fde68a" opacity={0.45} />
          <path d={`M-190 742 L-182 764 L-160 772 L-182 780 L-190 802 L-198 780 L-220 772 L-198 764 Z`} fill="white" transform={`rotate(${f * 2} -190 772)`} />
        </g>}
      </g>
    </svg>
  );
};

/** Wide heavy rain. */
const Rain: React.FC<{ amount?: number }> = ({ amount = 1 }) => {
  const f = useCurrentFrame(); if (amount <= 0) return null;
  return (
    <div style={{ ...FULL, opacity: amount }}>
      {Array.from({ length: 120 }, (_, i) => {
        const x = ((i * 167) % 2100) - 100 + ((f * 6) % 60), y = ((f * 26 + i * 211) % 1200) - 120;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 6, height: 46, borderRadius: 3, background: "#bfdbfe", opacity: 0.8, transform: "rotate(16deg)" }} />;
      })}
    </div>
  );
};

/** Wind streaks blowing across. */
const Wind: React.FC<{ amount?: number }> = ({ amount = 1 }) => {
  const f = useCurrentFrame(); if (amount <= 0) return null;
  return (
    <svg width={W} height={1080} style={{ ...FULL, opacity: amount }}>
      {Array.from({ length: 9 }, (_, i) => {
        const x = ((f * 28 + i * 331) % 2600) - 500, y = 120 + ((i * 97) % 600);
        return <path key={i} d={`M${x} ${y} q 90 -26 180 0 t 180 0`} stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} />;
      })}
      {Array.from({ length: 6 }, (_, i) => {
        const x = ((f * 20 + i * 400) % 2300) - 200, y = 200 + ((i * 131) % 500) + Math.sin(f / 8 + i) * 40;
        return <ellipse key={`l${i}`} cx={x} cy={y} rx={18} ry={9} fill={i % 2 ? "#84cc16" : "#f59e0b"} transform={`rotate(${f * 6 + i * 40} ${x} ${y})`} />;
      })}
    </svg>
  );
};

type PlotProps = { x?: number; g?: number; bloom?: number; hole?: number; seedIn?: boolean; mound?: number; leaves?: number; leavesOut?: number; shelter?: number; wet?: boolean; sway?: number };
const BLOSSOMS = Array.from({ length: 40 }, (_, i) => { const a = i * 2.399, r = Math.sqrt((i + 0.5) / 40); return [Math.cos(a) * r, Math.sin(a) * r * 0.8] as const; });

/** The garden patch and whatever grows in it. g: 0 nothing, 0.05-0.3 sprout, 0.3-1 sapling to big tree. */
const Plot: React.FC<PlotProps> = ({ x = PX, g = 0, bloom = 0, hole = 0, seedIn, mound = 0, leaves = 0, leavesOut = 0, shelter = 0, wet, sway = 0 }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 7) * sway;
  let plant: React.ReactNode = null;
  if (g >= 0.05 && g < 0.3) {
    const s = clamp01((g - 0.05) / 0.25), h = 26 + 90 * s, k = 0.5 + 0.9 * s;
    plant = <g transform={`rotate(${sw * 4} ${x} ${GY + 6})`}>
      <path d={`M${x} ${GY + 6} V${GY - h}`} stroke="#16a34a" strokeWidth={8 + 6 * s} strokeLinecap="round" />
      <path d={`M${x} ${GY - h + 8} q ${-40 * k} ${4 * k} ${-52 * k} ${-30 * k} q ${36 * k} ${-8 * k} ${52 * k} ${30 * k} Z`} fill="#4ade80" stroke="#15803d" strokeWidth={3} />
      <path d={`M${x} ${GY - h + 2} q ${40 * k} ${0} ${56 * k} ${-34 * k} q ${-40 * k} ${-6 * k} ${-56 * k} ${34 * k} Z`} fill="#4ade80" stroke="#15803d" strokeWidth={3} />
    </g>;
  } else if (g >= 0.3) {
    const u = clamp01((g - 0.3) / 0.7), th = 90 + 360 * u, tw = 14 + 54 * u, r = 56 + 214 * u, cy = GY - th - r * 0.25;
    plant = <g transform={`rotate(${sw * 2} ${x} ${GY + 6})`}>
      <path d={`M${x - tw / 2} ${GY + 8} Q${x - tw * 0.3} ${GY - th * 0.5} ${x - tw * 0.25} ${GY - th} H${x + tw * 0.25} Q${x + tw * 0.3} ${GY - th * 0.5} ${x + tw / 2} ${GY + 8} Z`} fill="#92400e" stroke="#78350f" strokeWidth={4} />
      {u > 0.4 && <><path d={`M${x} ${GY - th * 0.8} L${x - r * 0.6} ${cy + r * 0.15}`} stroke="#92400e" strokeWidth={tw * 0.3} strokeLinecap="round" /><path d={`M${x} ${GY - th * 0.75} L${x + r * 0.6} ${cy + r * 0.2}`} stroke="#92400e" strokeWidth={tw * 0.3} strokeLinecap="round" /></>}
      <circle cx={x - r * 0.72} cy={cy + r * 0.3} r={r * 0.6} fill="#16a34a" />
      <circle cx={x + r * 0.72} cy={cy + r * 0.3} r={r * 0.62} fill="#16a34a" />
      <circle cx={x} cy={cy} r={r} fill="#22c55e" />
      <circle cx={x - r * 0.3} cy={cy - r * 0.45} r={r * 0.5} fill="#4ade80" opacity={0.7} />
      {bloom > 0 && BLOSSOMS.map(([bx, by], i) => {
        const p = clamp01(bloom * 40 - i); if (p <= 0) return null;
        const fx = x + bx * r * 1.25, fy = cy + by * r * 1.05 + r * 0.1, fr = (10 + 8 * u) * p;
        return <g key={i}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={fx + Math.cos((a * Math.PI) / 180) * fr * 0.7} cy={fy + Math.sin((a * Math.PI) / 180) * fr * 0.7} r={fr * 0.6} fill={i % 3 ? "#f9a8d4" : "#fbcfe8"} />)}<circle cx={fx} cy={fy} r={fr * 0.35} fill="#fde047" /></g>;
      })}
    </g>;
  }
  const sh = ease(f, -1000, 1) * shelter;
  const drop = (1 - shelter) * -320;
  return (
    <svg width={W} height={1080} style={FULL}>
      <ellipse cx={x} cy={GY + 14} rx={150} ry={30} fill="#a16207" />
      <ellipse cx={x} cy={GY + 10} rx={130} ry={22} fill={wet ? "#78350f" : "#92400e"} />
      {wet && <><ellipse cx={x - 230} cy={GY + 40} rx={70} ry={14} fill="#93c5fd" opacity={0.8} /><ellipse cx={x + 250} cy={GY + 30} rx={50} ry={11} fill="#93c5fd" opacity={0.8} /></>}
      {hole > 0 && <g opacity={hole}><ellipse cx={x} cy={GY + 10} rx={46} ry={13} fill="#451a03" /><path d={`M${x + 70} ${GY + 14} Q${x + 100} ${GY - 22} ${x + 130} ${GY + 14} Z`} fill="#78350f" /></g>}
      {seedIn && hole > 0 && mound < 0.5 && <ellipse cx={x} cy={GY + 6} rx={10} ry={14} fill="#c8902e" stroke="#7c4a12" strokeWidth={3} />}
      {mound > 0 && <path d={`M${x - 70} ${GY + 14} Q${x} ${GY + 14 - 46 * mound} ${x + 70} ${GY + 14} Z`} fill="#78350f" />}
      {plant}
      {leaves > 0 && [[-50, -4, "#f59e0b", -20], [10, -14, "#84cc16", 15], [55, -2, "#ea580c", 40], [-10, 4, "#a16207", -50]].map(([dx, dy, c, rot], i) => {
        const o = leavesOut * (i % 2 ? 1 : -1);
        return <ellipse key={i} cx={x + (dx as number) + o * 170} cy={GY + (dy as number) + leavesOut * 20} rx={34} ry={15} fill={c as string} stroke="#78350f" strokeWidth={2}
          transform={`rotate(${(rot as number) + o * 40} ${x + (dx as number) + o * 170} ${GY + (dy as number)})`} opacity={leaves * (1 - leavesOut * 0.9)} />;
      })}
      {shelter > 0 && sh >= 0 && <g transform={`translate(0 ${drop})`}>
        <rect x={x - 150} y={GY - 120} width={18} height={134} fill="#92400e" /><rect x={x + 132} y={GY - 120} width={18} height={134} fill="#92400e" />
        <path d={`M${x - 200} ${GY - 100} L${x} ${GY - 230} L${x + 200} ${GY - 100} L${x + 184} ${GY - 82} L${x} ${GY - 200} L${x - 184} ${GY - 82} Z`} fill="#b45309" stroke="#78350f" strokeWidth={5} strokeLinejoin="round" />
        {[-1, 1].map((s) => [0.35, 0.7].map((t) => <line key={`${s}${t}`} x1={x + s * 200 * t} y1={GY - 230 + 130 * t} x2={x + s * (200 * t - 14)} y2={GY - 230 + 130 * t + 22} stroke="#78350f" strokeWidth={4} />))}
      </g>}
    </svg>
  );
};

/** The whole forest clearing. storm 0..1 darkens the sky; wind 0..1 bends the trees. */
export const World: React.FC<{ time?: Time; storm?: number; wind?: number; scroll?: number; oldTree?: boolean; glint?: number; plot?: PlotProps; sun?: boolean }> =
  ({ time = "day", storm = 0, wind = 0, scroll = 0, oldTree, glint, plot, sun = true }) => {
    const f = useCurrentFrame(); const [a, b] = SKIES[time];
    const bend = wind * (6 + Math.sin(f / 5) * 4);
    return (
      <AbsoluteFill>
        <div style={{ ...FULL, background: `linear-gradient(180deg, ${a} 0%, ${b} 75%)` }} />
        {sun && <div style={{ position: "absolute", left: 1560, top: time === "morning" ? 210 : 90, width: 160, height: 160, borderRadius: "50%", opacity: 1 - storm,
          background: time === "day" ? "#fde047" : "#fb923c", boxShadow: `0 0 0 ${22 + Math.sin(f / 15) * 6}px ${time === "day" ? "#fef08a88" : "#fed7aa99"}` }} />}
        {[0, 1, 2, 3].map((i) => <Cloud key={i} x={((i * 560 + f * (0.5 + i * 0.15)) % 2300) - 260} y={50 + (i % 2) * 110} scale={0.9 + (i % 2) * 0.4} color={storm > 0.3 ? "#94a3b8" : undefined} />)}
        <div style={{ ...FULL, background: "linear-gradient(180deg, #1e293b 0%, #475569 80%)", opacity: storm * 0.85 }} />
        {storm > 0 && [0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: i * 420 - 120 + Math.sin(f / 30 + i) * 20, top: -60 - (1 - storm) * 260 + (i % 2) * 40, width: 560, height: 230, borderRadius: 120, background: i % 2 ? "#334155" : "#475569", opacity: storm }} />)}
        <svg width={W} height={1080} style={FULL}>
          <path d="M-50 650 Q300 520 700 620 Q1100 520 1500 610 Q1750 560 1970 620 V1080 H-50 Z" fill={storm > 0.5 ? "#4d7c0f" : "#86efac"} />
        </svg>
        {[[90, "round"], [330, "pine"], [560, "round"], [1720, "pine"], [1880, "round"], [-120, "pine"]].map(([x, k], i) => {
          const xx = ((((x as number) - scroll) % 2200) + 2200) % 2200 - 140;
          return <div key={i} style={{ ...FULL, transform: `skewX(${-bend}deg)`, transformOrigin: `${xx}px 720px` }}><Tree x={xx} y={735} scale={0.78 + (i % 2) * 0.12} kind={k as "round" | "pine"} /></div>;
        })}
        <svg width={W} height={1080} style={FULL}>
          <path d="M-50 720 Q960 676 1970 720 V1080 H-50 Z" fill={storm > 0.5 ? "#16a34a" : "#4ade80"} />
          <path d="M-50 1080 Q500 860 860 820 Q1300 790 1970 800 V830 Q1300 820 880 850 Q520 890 120 1080 Z" fill="#fde68a" opacity={0.55} />
          {FLOWERS.map(([x, y, c], i) => { const xx = ((((x - scroll * 1.3) % W) + W) % W); return <g key={i}>{[0, 72, 144, 216, 288].map((an) => <circle key={an} cx={xx + Math.cos((an * Math.PI) / 180) * 9} cy={y + Math.sin((an * Math.PI) / 180) * 9} r={8} fill={c} />)}<circle cx={xx} cy={y} r={6} fill="#f59e0b" /></g>; })}
        </svg>
        <Bush x={((((260 - scroll) % 2200) + 2200) % 2200) - 140} y={760} scale={0.7} berries="#ef4444" />
        {oldTree && <OldTree glint={glint} />}
        {plot && <Plot {...plot} />}
      </AbsoluteFill>
    );
  };

/* ============================== little helpers ============================== */

/** Music notes floating up from a point. */
export const Notes: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <>{[0, 1, 2, 3].map((i) => {
    const t = ((f - at) / 60 + i / 4) % 1;
    return <svg key={i} width={70} height={70} viewBox="0 0 40 40" style={{ position: "absolute", left: x + i * 50 - 60 + Math.sin(t * 7 + i) * 30, top: y - t * 260, opacity: Math.sin(t * Math.PI) }}>
      <path d="M14 30 V8 L32 4 V26" stroke={["#db2777", "#7c3aed", "#0284c7", "#ea580c"][i]} strokeWidth={4} fill="none" /><ellipse cx={10} cy={30} rx={6} ry={5} fill={["#db2777", "#7c3aed", "#0284c7", "#ea580c"][i]} /><ellipse cx={28} cy={26} rx={6} ry={5} fill={["#db2777", "#7c3aed", "#0284c7", "#ea580c"][i]} />
    </svg>;
  })}</>;
};

/** Butterflies fluttering around a centre point. */
export const Butterflies: React.FC<{ cx: number; cy: number; at?: number; n?: number; spread?: number }> = ({ cx, cy, at = 0, n = 6, spread = 320 }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  const p = ease(f, at, 30);
  return <>{Array.from({ length: n }, (_, i) => {
    const a = f / 70 + (i * Math.PI * 2) / n, r = spread * (0.6 + 0.4 * Math.sin(f / 50 + i)) * p;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a * 1.3) * r * 0.45, flap = 0.25 + 0.75 * Math.abs(Math.sin(f / 3 + i));
    const c = ["#f472b6", "#facc15", "#60a5fa", "#a78bfa", "#fb923c", "#34d399"][i % 6];
    return <svg key={i} width={100} height={81} viewBox="0 0 64 52" style={{ position: "absolute", left: x - 50, top: y - 40, opacity: p }}>
      <g transform={`translate(32 26) scale(${flap} 1) translate(-32 -26)`}><ellipse cx={18} cy={18} rx={16} ry={14} fill={c} /><ellipse cx={46} cy={18} rx={16} ry={14} fill={c} /><ellipse cx={20} cy={38} rx={11} ry={10} fill={c} opacity={0.85} /><ellipse cx={44} cy={38} rx={11} ry={10} fill={c} opacity={0.85} /></g>
      <rect x={29} y={10} width={6} height={34} rx={3} fill="#334155" />
    </svg>;
  })}</>;
};

/** A little round bird (sitting in a nest when `nest`). */
export const Bird: React.FC<{ x: number; y: number; color?: string; nest?: boolean; at?: number; flyFrom?: [number, number] }> = ({ x, y, color = "#60a5fa", nest, at = 0, flyFrom }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  const p = flyFrom ? ease(f, at, 40) : 1;
  const bx = flyFrom ? flyFrom[0] + (x - flyFrom[0]) * p : x, by = flyFrom ? flyFrom[1] + (y - flyFrom[1]) * p - Math.sin(p * Math.PI) * 60 : y;
  const flap = p < 1 ? Math.sin(f / 2) * 14 : 0;
  return (
    <svg width={120} height={110} viewBox="0 0 120 110" style={{ position: "absolute", left: bx - 60, top: by - 70, overflow: "visible" }}>
      {nest && p >= 1 && <><path d="M10 74 Q60 112 110 74 Z" fill="#a16207" stroke="#78350f" strokeWidth={4} /><path d="M18 78 Q60 96 102 78" stroke="#78350f" strokeWidth={3} fill="none" /></>}
      <ellipse cx={60} cy={56} rx={30} ry={24} fill={color} />
      <path d={`M48 50 Q36 ${36 - flap} 22 ${48 - flap} Q36 60 48 58 Z`} fill={color} stroke="#1e3a8a" strokeWidth={2} />
      <circle cx={74} cy={48} r={5} fill="#1e293b" /><path d="M88 52 L100 56 L88 60 Z" fill="#f97316" />
    </svg>
  );
};

/** Wooden title sign: "Bobo the Story Explorer". */
export const TitleSign: React.FC<{ x?: number; y?: number; scale?: number; at?: number }> = ({ x = 1380, y = 330, scale = 1, at }) => (
  <Pop at={at} from="up">
    <div style={{ position: "absolute", left: x - 360 * scale, top: y - 190 * scale, width: 720 * scale, transform: `rotate(-3deg)` }}>
      <div style={{ background: "linear-gradient(180deg,#c2783a,#92400e)", border: `${10 * scale}px solid #5b2a0b`, borderRadius: 34 * scale, padding: `${18 * scale}px ${20 * scale}px ${26 * scale}px`, textAlign: "center", boxShadow: "0 14px 0 rgba(0,0,0,0.18)" }}>
        <div style={{ fontFamily: "Rubik", fontWeight: 900, fontSize: 150 * scale, lineHeight: 1, color: "#fde047", WebkitTextStroke: `${12 * scale}px #1e3a8a`, paintOrder: "stroke fill" }}>Bobo</div>
        <div style={{ fontFamily: "Rubik", fontWeight: 900, fontSize: 66 * scale, lineHeight: 1.05, color: "white", WebkitTextStroke: `${9 * scale}px #5b2a0b`, paintOrder: "stroke fill" }}>the Story Explorer</div>
      </div>
    </div>
  </Pop>
);

/** A little calendar page. */
export const Cal: React.FC<{ x: number; y: number; label: string; at?: number; color?: string }> = ({ x, y, label, at, color = "#ef4444" }) => (
  <Pop at={at} from="down">
    <div style={{ position: "absolute", left: x - 150, top: y - 110, width: 300, borderRadius: 26, overflow: "hidden", background: "white", border: "6px solid #334155", boxShadow: "0 10px 0 rgba(0,0,0,0.15)", textAlign: "center", fontFamily: "Rubik", fontWeight: 900 }}>
      <div style={{ background: color, height: 52 }} />
      <div style={{ fontSize: 76, color: "#334155", padding: "10px 0 16px" }}>{label}</div>
    </div>
  </Pop>
);

/** A soft round "close-up" window that magnifies something (seed in a paw, etc). */
const Lens: React.FC<{ x: number; y: number; r?: number; at?: number; children: React.ReactNode }> = ({ x, y, r = 170, at, children }) => (
  <Pop at={at}>
    <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: "radial-gradient(circle,#fffbeb 0%,#fde68a 100%)", border: "12px solid #92400e", boxShadow: "0 12px 0 rgba(0,0,0,0.15)", overflow: "hidden" }}>
      <div style={{ position: "relative", width: r * 2, height: r * 2 }}>{children}</div>
    </div>
  </Pop>
);

/** The golden seed, glowing. */
const Seed: React.FC<{ x: number; y: number; size?: number; at?: number; glow?: number }> = ({ x, y, size = 120, at, glow = 0.6 }) => {
  const f = useCurrentFrame(); if (at !== undefined && f < at) return null;
  return <>
    <div style={{ position: "absolute", left: x - size, top: y - size, width: size * 2, height: size * 2, borderRadius: "50%", background: "radial-gradient(circle,#fef9c3cc 0%,#fde68a55 45%,transparent 70%)", opacity: glow * (0.8 + 0.2 * Math.sin(f / 8)) }} />
    <Icon name="seed" x={x} y={y} size={size} color="#c8902e" at={at} rotate={Math.sin(f / 20) * 6} />
  </>;
};

/** Close-up of the garden patch: the world scaled around the patch. */
export const Close: React.FC<{ to?: number; at?: number; dur?: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ to = 1.8, at = 0, dur = 30, cx = PX, cy = GY - 80, children }) => {
  const f = useCurrentFrame(); const s = 1 + (to - 1) * ease(f, at, dur);
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: `${cx}px ${cy}px` }}>{children}</AbsoluteFill>;
};

/* ============================== scenes ============================== */

// 0  Bobo: "Hello, my little explorers! Bobo is back with another magical story. Are you ready? Let's begin!"
const S0 = () => {
  const { at, sec, frame } = useLine();
  return <>
    <World />
    <TitleSign at={sec(0.05)} />
    <Bobo x={560} size={0.9} mood="excited" pose={frame >= at("ready") ? "cheer" : "wave"} look={[0.2, 0.3]} at={sec(0.05)} jump={at("begin")} />
    <Txt x={1380} y={640} size={70} bg="#2563eb" rotate={2} at={at("explorers")}>Hello, little explorers!</Txt>
    <Pop at={at("ready")}><Icon name="question" x={860} y={230} size={120} color="#facc15" rotate={12} /></Pop>
    <Sparkles x={560} y={300} at={at("begin")} spread={300} count={10} />
  </>;
};

// 1  "Have you ever seen something so tiny that nobody believed it could become something BIG?"
const S1 = () => {
  const { at, frame } = useLine();
  const big = ease(frame, at("big"), 24);
  return <>
    <World />
    <div style={{ ...FULL, opacity: 0.25 + 0.5 * big }}><Plot g={0.3 + 0.7 * big} bloom={big} /></div>
    <Seed x={PX} y={GY - 60} size={150 + 30 * Math.sin(frame / 15)} at={0} />
    <Txt x={PX - 520} y={330} size={96} bg="#8b5cf6" rotate={-4} at={at("tiny")}>So tiny...</Txt>
    <Show at={at("big")}><Shake at={at("big")} dur={20} amount={10}><Txt x={PX + 470} y={300} size={130} color="#16a34a" stroke rotate={4}>BIG?</Txt></Shake></Show>
    <Sparkles x={PX} y={GY - 40} at={0} spread={120} />
  </>;
};

// 2  "Well, today, I am going to tell you a magical story about a tiny little seed, a big dream, and a very special bear named BOBO!"
const S2 = () => {
  const { at, sec } = useLine();
  return <>
    <World />
    <Show until={at("seed")}><Pop at={sec(0.05)}><Float amp={10}><Icon name="book" x={960} y={430} size={300} color="#3b82f6" /></Float></Pop></Show>
    <Sparkles x={960} y={430} at={sec(0.05)} spread={220} />
    <Txt x={960} y={130} size={74} bg="#db2777" at={at("today")}>The Little Seed That Never Gave Up</Txt>
    <Pop at={at("seed")}><div><Seed x={380} y={430} size={150} /></div></Pop>
    <Txt x={380} y={620} size={64} bg="#a16207" at={at("seed")}>a tiny seed</Txt>
    <Bubble x={960} y={420} thought tail="none" at={at("dream")}><Glyph name="blossomtree" size={190} /></Bubble>
    <Txt x={960} y={640} size={64} bg="#0ea5e9" at={at("dream")}>a big dream</Txt>
    <Bobo x={1520} size={0.75} mood="excited" pose="wave" at={at("bear")} jump={at("bobo")} look={[-0.3, 0.3]} />
    <Show at={at("bobo")}><Shake at={at("bobo")} dur={18} amount={8}><Txt x={1520} y={230} size={110} color="#2563eb" stroke rotate={-3}>BOBO!</Txt></Shake></Show>
  </>;
};

// 3  "One beautiful morning, Bobo was walking through the forest, singing happily."  (the forest scrolls past)
const S3 = () => {
  const { at, frame } = useLine();
  return <>
    <World scroll={frame * 3} />
    <Bobo x={900} mood="happy" walk look={[1, 0]} />
    <Notes x={1000} y={300} at={at("singing")} />
    <Txt x={500} y={200} size={80} bg="#f59e0b" rotate={-3} at={at("morning")}>One morning...</Txt>
  </>;
};

// 4  Bobo: "La la la! What a beautiful day!"
const S4 = () => {
  const { at, frame } = useLine();
  return <>
    <World scroll={240} />
    <Bobo x={900} size={0.85} mood="excited" pose={frame >= at("beautiful") ? "cheer" : "wave"} look={[0, -0.3]} jump={at("day")} />
    <Notes x={1020} y={300} at={0} />
    <Txt x={540} y={260} size={110} color="#db2777" stroke rotate={-5} at={at("la")}>La la la!</Txt>
    <Butterflies cx={900} cy={330} at={at("beautiful")} n={3} spread={260} />
  </>;
};

// 5  Bobo: "I wonder what exciting adventure is waiting for me today!"
const S5 = () => {
  const { at } = useLine();
  return <>
    <World scroll={240} />
    <Bobo x={760} size={0.85} mood="thinking" pose="think" look={[0.6, -0.7]} />
    <Bubble x={1220} y={290} thought tail="down-left" size={80} at={at("wonder")}>Adventure?</Bubble>
    <Pop at={at("adventure")}><Icon name="star" x={1500} y={170} size={110} color="#facc15" /></Pop>
    <Sparkles x={1220} y={290} at={at("adventure")} spread={260} />
  </>;
};

// 6  "Suddenly, something shiny caught his attention near an old tree."
const S6 = () => {
  const { at, frame } = useLine();
  const shiny = at("shiny");
  return <>
    <World oldTree glint={ease(frame, shiny, 12)} />
    <Bobo x={640} mood={frame >= shiny ? "surprised" : "happy"} look={frame >= shiny ? [1, 0.4] : [0.2, 0]} />
    <Show at={shiny}><Shake at={shiny} dur={18} amount={8}><Txt x={1370} y={560} size={96} color="#ca8a04" stroke rotate={-4}>Sparkle!</Txt></Shake></Show>
    <Txt x={1010} y={200} size={72} bg="#64748b" at={at("old")}>the old tree</Txt>
  </>;
};

// 7  Bobo: "Oh! What's that?"
const S7 = () => {
  const { at } = useLine();
  return <>
    <World oldTree glint={1} />
    <Bobo x={760} size={0.85} mood="surprised" pose="point" look={[1, 0.5]} jump={at("oh")} />
    <Pop at={at("whats")}><Icon name="question" x={1260} y={420} size={170} color="#facc15" rotate={10} /></Pop>
    <Txt x={760} y={170} size={100} color="#ea580c" stroke rotate={-4} at={at("oh")}>Oh!</Txt>
  </>;
};

// 8  "It was a tiny little golden-brown seed!"  (close-up)
const S8 = () => {
  const { at } = useLine();
  return <>
    <Close to={2.2} cx={1370} cy={760} dur={40}><World oldTree glint={0.6} /></Close>
    <Seed x={960} y={520} size={260} />
    <Sparkles x={960} y={520} at={at("goldenbrown")} spread={260} count={10} />
    <Txt x={960} y={170} size={96} bg="#a16207" rotate={-2} at={at("seed")}>A golden seed!</Txt>
  </>;
};

// 9  "Bobo picked up the little seed and looked at it carefully."
const S9 = () => {
  const { at, frame } = useLine();
  return <>
    <World oldTree />
    <Bobo x={760} size={0.9} mood={frame >= at("looked") ? "thinking" : "happy"} pose="point" holding={frame >= at("picked") ? "seed" : undefined} look={[1, 0.2]} />
    <Lens x={1250} y={330} r={160} at={at("carefully")}><Seed x={160} y={160} size={190} glow={0.3} /></Lens>
  </>;
};

// 10  Bobo: "Hmm! You are so tiny! I wonder what you could become?"
const S10 = () => {
  const { at } = useLine();
  return <>
    <World oldTree />
    <Bobo x={700} size={0.9} mood="thinking" pose="point" holding="seed" look={[1, 0]} />
    <Txt x={700} y={150} size={90} color="#7c3aed" stroke at={at("hmm")}>Hmm...</Txt>
    <Bubble x={1200} y={330} thought tail="down-left" at={at("become")}><span style={{ display: "flex", gap: 20, alignItems: "center" }}><Glyph name="seed" size={90} color="#c8902e" />?<Glyph name="question" size={90} color="#facc15" /></span></Bubble>
    <Txt x={1200} y={560} size={70} bg="#8b5cf6" at={at("tiny")}>So tiny!</Txt>
  </>;
};

// 11  "Just then, his friend Rocky the rabbit came hopping along."
const S11 = () => {
  const { at, frame } = useLine();
  const r = at("rocky");
  const hops = [0, 1, 2, 3].map((k) => r + k * 24);
  const hop = hops.filter((h) => frame >= h).pop();
  return <>
    <World />
    <Bobo x={1150} size={0.85} mood="surprised" pose="hold" holding="seed" face="left" look={[-1, 0]} />
    <Move at={r - 6} dur={100} by={[620, 0]}><Rocky x={-120} mood="happy" jump={hop} look={[1, 0]} /></Move>
    <Txt x={700} y={170} size={90} bg="#71717a" rotate={-3} at={r}>Rocky the rabbit!</Txt>
  </>;
};

// 12  Rocky: "Hey, Bobo! What are you looking at?"
const S12 = () => {
  const { at } = useLine();
  return <>
    <World />
    <Rocky x={560} mood="happy" pose="wave" look={[1, -0.2]} />
    <Bobo x={1150} size={0.85} mood="happy" pose="hold" holding="seed" face="left" look={[-1, 0.1]} />
    <Txt x={560} y={170} size={96} bg="#71717a" rotate={-3} at={at("hey")}>Hey, Bobo!</Txt>
    <Pop at={at("looking")}><Icon name="question" x={850} y={300} size={110} color="#facc15" /></Pop>
  </>;
};

// 13  Bobo: "Look, Rocky! I found a seed."
const S13 = () => {
  const { at } = useLine();
  return <>
    <World />
    <Rocky x={560} mood="surprised" look={[1, 0.3]} />
    <Bobo x={1100} size={0.85} mood="excited" pose="point" holding="seed" face="left" look={[-1, 0.3]} jump={at("found")} />
    <Lens x={830} y={250} r={130} at={at("seed")}><Seed x={130} y={130} size={150} glow={0.3} /></Lens>
    <Txt x={1100} y={140} size={84} bg="#2563eb" at={at("look")}>Look!</Txt>
  </>;
};

// 14  Bobo: "I'm going to plant it and grow the biggest, most beautiful tree in the forest!"
const S14 = () => {
  const { at, frame } = useLine();
  return <>
    <World />
    <Rocky x={420} mood="surprised" look={[1, -0.2]} />
    <Bobo x={850} size={0.88} mood="excited" pose={frame >= at("biggest") ? "cheer" : "hold"} holding="seed" look={[0.6, -0.6]} jump={at("tree")} />
    <Bubble x={1420} y={330} thought tail="down-left" at={at("plant")}><Glyph name="blossomtree" size={frame >= at("biggest") ? 260 : 160} /></Bubble>
    <Show at={at("biggest")}><Shake at={at("biggest")} dur={18} amount={8}><Txt x={1420} y={620} size={96} color="#16a34a" stroke rotate={-3}>The BIGGEST tree!</Txt></Shake></Show>
    <Sparkles x={1420} y={330} at={at("beautiful")} spread={260} />
  </>;
};

// 15  "Rocky started laughing."  (a friendly giggle)
const S15 = () => {
  const { at, frame } = useLine();
  const wob = frame >= at("laughing") ? Math.sin(frame / 3) * 5 : 0;
  return <>
    <World />
    <div style={{ ...FULL, transform: `rotate(${wob}deg)`, transformOrigin: `520px ${GY}px` }}><Rocky x={520} size={0.75} mood="excited" pose="cover" look={[1, -0.2]} /></div>
    <Bobo x={1150} size={0.85} mood="surprised" pose="hold" holding="seed" face="left" look={[-1, 0]} />
    <Show at={at("laughing")}><Shake at={at("laughing")} dur={40} amount={6}><Txt x={560} y={170} size={100} color="#71717a" stroke rotate={-5}>Ha ha ha!</Txt></Shake></Show>
  </>;
};

// 16  Rocky: "A tree? From that tiny seed? Oh, Bobo! That's impossible!"
const S16 = () => {
  const { at } = useLine();
  return <>
    <World />
    <Rocky x={520} size={0.75} mood="excited" pose="shrug" look={[1, -0.2]} />
    <Bobo x={1150} size={0.85} mood="neutral" pose="hold" holding="seed" face="left" look={[-1, 0]} />
    <Pop at={at("tree")}><Icon name="blossomtree" x={300} y={230} size={190} /></Pop>
    <Pop at={at("tiny")}><Icon name="seed" x={760} y={260} size={80} color="#c8902e" /></Pop>
    <Show at={at("impossible")}><Shake at={at("impossible")} dur={18} amount={8}><Txt x={600} y={480} size={100} bg="#71717a" rotate={-3}>Impossible!</Txt></Shake></Show>
  </>;
};

// 17  "Bobo looked at the seed and smiled."
const S17 = () => {
  const { at, frame } = useLine();
  return <>
    <World />
    <Rocky x={420} size={0.72} mood="happy" look={[1, -0.2]} />
    <Bobo x={1000} size={0.95} mood={frame >= at("smiled") ? "happy" : "neutral"} pose="point" holding="seed" look={[1, 0.5]} />
    <Sparkles x={1220} y={430} at={at("seed")} spread={110} />
    <Hearts x={1000} y={260} at={at("smiled")} count={3} />
  </>;
};

// 18  Bobo: "Maybe it's tiny today, but who knows what it can become tomorrow?"
const S18 = () => {
  const { at } = useLine();
  return <>
    <World />
    <Rocky x={340} size={0.72} mood="thinking" look={[1, -0.2]} />
    <Bobo x={760} size={0.9} mood="happy" pose="hold" holding="seed" look={[0.6, -0.4]} />
    <Pop at={at("today")}><div><Seed x={1180} y={330} size={110} /></div></Pop>
    <Txt x={1180} y={500} size={66} bg="#a16207" at={at("today")}>Today</Txt>
    <Pop at={at("tomorrow")}><Icon name="blossomtree" x={1600} y={300} size={300} /></Pop>
    <Txt x={1600} y={540} size={66} bg="#16a34a" at={at("tomorrow")}>Tomorrow?</Txt>
    <Pop at={at("tomorrow")}><Txt x={1390} y={330} size={110} color="#475569">→</Txt></Pop>
  </>;
};

// 19  "Bobo found a nice sunny spot, dug a little hole, and gently placed the seed inside."
const S19 = () => {
  const { at, frame } = useLine();
  const dug = at("dug"), placed = at("placed");
  const digging = frame >= dug && frame < placed;
  const dig = digging ? Math.sin(frame / 4) * 10 : 0;
  return <>
    <World plot={{ hole: ease(frame, dug, 20), seedIn: frame >= placed + 12 }} />
    <svg width={W} height={1080} style={{ ...FULL, opacity: 0.35 * ease(frame, at("sunny"), 20) }}><path d={`M1500 120 L1620 160 L${PX + 140} ${GY} L${PX - 140} ${GY} Z`} fill="#fef08a" /></svg>
    <div style={{ ...FULL, transform: `translateY(${dig}px)` }}><Bobo x={920} mood="happy" pose="point" holding={frame >= placed ? "seed" : "trowel"} look={[1, 0.7]} /></div>
    {frame >= placed && frame < placed + 14 && <Icon name="seed" x={PX} y={GY - 90 + 90 * ease(frame, placed, 12)} size={60} color="#c8902e" />}
    <Txt x={PX} y={200} size={80} bg="#f59e0b" rotate={-3} at={at("sunny")}>A sunny spot!</Txt>
    <Show at={dug} until={placed}><Txt x={PX + 330} y={520} size={80} color="#92400e" stroke rotate={6}>Dig, dig!</Txt></Show>
  </>;
};

// 20  "He covered it with soft soil and poured a little water."
const S20 = () => {
  const { at, frame } = useLine();
  const pour = at("poured");
  const watering = frame >= pour;
  return <>
    <World plot={{ hole: 1 - ease(frame, at("covered"), 16), mound: ease(frame, at("covered"), 16) }} />
    <Bobo x={940} mood="happy" pose="point" holding={watering ? "wateringcan" : "trowel"} look={[1, 0.7]} />
    {watering && Array.from({ length: 8 }, (_, i) => { const t = ((frame - pour) / 22 + i / 8) % 1; return <div key={i} style={{ position: "absolute", left: 1150 + i * 6 + t * 20, top: 600 + t * 190, width: 14, height: 22, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#38bdf8", opacity: 1 - t * 0.5 }} />; })}
    <Txt x={PX + 300} y={250} size={80} bg="#92400e" rotate={4} at={at("soil")}>Soft soil</Txt>
    <Txt x={PX + 330} y={400} size={80} bg="#0284c7" rotate={-3} at={at("water")}>A little water</Txt>
  </>;
};

// 21  Bobo: "There you go, little seed! Grow big and strong. I'll take care of you every day!"
const S21 = () => {
  const { at, frame } = useLine();
  return <>
    <World plot={{ mound: 1 }} />
    <Bobo x={880} size={0.85} mood="excited" pose={frame >= at("grow") ? "cheer" : "open"} look={[1, 0.6]} jump={at("strong")} />
    <Txt x={PX + 300} y={250} size={96} color="#16a34a" stroke rotate={-3} at={at("grow")}>Grow big!</Txt>
    <Hearts x={PX} y={GY - 60} at={at("care")} count={5} />
    <Txt x={PX + 280} y={430} size={70} bg="#ec4899" at={at("every")}>Every day!</Txt>
  </>;
};

// 22  "The next morning, Bobo came running back."
const S22 = () => {
  const { at, frame } = useLine();
  const run = at("running");
  return <>
    <World time="morning" plot={{ mound: 1 }} />
    <Cal x={420} y={230} label="Day 1" at={at("next")} color="#f59e0b" />
    <Move at={run - 10} dur={50} by={[820, 0]}><Bobo x={60} mood="excited" walk={frame < run + 40} look={[1, 0.3]} /></Move>
    <Txt x={1000} y={160} size={84} bg="#f97316" rotate={-2} at={at("morning")}>The next morning...</Txt>
  </>;
};

// 23  Bobo: "Good morning, little seed! Are you ready to grow?"
const S23 = () => {
  const { at } = useLine();
  return <>
    <World time="morning" plot={{ mound: 1 }} />
    <Bobo x={880} size={0.85} mood="excited" pose="wave" look={[1, 0.6]} />
    <Txt x={PX + 260} y={250} size={84} bg="#f97316" rotate={3} at={at("good")}>Good morning!</Txt>
    <Pop at={at("ready")}><Icon name="question" x={PX} y={560} size={110} color="#facc15" /></Pop>
  </>;
};

// 24  "But nothing happened."
const S24 = () => {
  const { at, frame } = useLine();
  return <>
    <World time="morning" plot={{ mound: 1 }} />
    <Bobo x={880} size={0.85} mood={frame >= at("nothing") ? "neutral" : "excited"} look={[1, 0.7]} />
    <Txt x={PX} y={560} size={110} color="#64748b" stroke at={at("nothing")}>. . .</Txt>
    <Txt x={PX + 120} y={260} size={84} bg="#64748b" rotate={-2} at={at("happened")}>Nothing!</Txt>
  </>;
};

// 25  "The second day... nothing."
const S25 = () => {
  const { at } = useLine();
  return <>
    <World plot={{ mound: 1 }} />
    <Bobo x={880} size={0.85} mood="neutral" pose="think" look={[1, 0.7]} />
    <Cal x={420} y={230} label="Day 2" at={at("second")} />
    <Txt x={PX + 120} y={330} size={84} bg="#64748b" rotate={2} at={at("nothing")}>Nothing...</Txt>
  </>;
};

// 26  "The third day... still nothing!"
const S26 = () => {
  const { at, frame } = useLine();
  return <>
    <World plot={{ mound: 1 }} />
    <Bobo x={880} size={0.85} mood={frame >= at("still") ? "worried" : "neutral"} pose="shrug" look={[1, 0.7]} />
    <Cal x={420} y={230} label="Day 3" at={at("third")} />
    <Show at={at("still")}><Shake at={at("still")} dur={20} amount={8}><Txt x={PX + 150} y={330} size={96} color="#64748b" stroke rotate={-3}>Still nothing!</Txt></Shake></Show>
  </>;
};

// 27  "Bobo started feeling sad."
const S27 = () => {
  const { at, frame } = useLine();
  const s = ease(frame, at("sad"), 30);
  return <>
    <World plot={{ mound: 1 }} />
    <div style={{ ...FULL, background: "#1e3a8a", opacity: 0.18 * s }} />
    <Bobo x={880} size={0.85} mood={frame >= at("sad") ? "sad" : "worried"} look={[1, 0.8]} />
    <Pop at={at("sad")}><Float amp={8}><svg width={260} height={200} viewBox="0 0 260 200" style={{ position: "absolute", left: 750, top: 70 }}><path d="M40 110 A40 40 0 0 1 50 40 A55 55 0 0 1 150 30 A45 45 0 0 1 225 65 A28 28 0 0 1 225 110 Z" fill="#94a3b8" />{[70, 120, 170].map((x, i) => <path key={x} d={`M${x} ${130 + ((frame / 2 + i * 10) % 50)} q 6 12 0 18 q -6 -6 0 -18 Z`} fill="#60a5fa" />)}</svg></Float></Pop>
  </>;
};

// 28  Bobo: "Oh dear! Maybe Rocky was right. Maybe this seed will never grow."
const S28 = () => {
  const { at } = useLine();
  return <>
    <World plot={{ mound: 1 }} />
    <div style={{ ...FULL, background: "#1e3a8a", opacity: 0.18 }} />
    <Bobo x={800} size={0.9} mood="sad" pose="shrug" look={[0.6, 0.5]} />
    <Bubble x={1360} y={280} thought tail="down-left" size={66} at={at("rocky")}><span style={{ display: "flex", alignItems: "center", gap: 16 }}><Glyph name="seed" size={80} color="#c8902e" /> Impossible?</span></Bubble>
    <Txt x={800} y={130} size={84} color="#475569" stroke at={at("dear")}>Oh dear...</Txt>
  </>;
};

// 29  "But then Bobo remembered something his grandmother once told him:"
const S29 = () => {
  const { at, frame } = useLine();
  const m = ease(frame, at("remembered"), 30);
  return <>
    <World plot={{ mound: 1 }} />
    <Bobo x={640} size={0.9} mood={frame >= at("remembered") ? "thinking" : "sad"} pose="think" look={[0.7, -0.7]} />
    <div style={{ position: "absolute", left: 980, top: 70, width: 800, height: 560, borderRadius: 260, background: "radial-gradient(ellipse,#fef3c7 0%,#fde68a 70%,#fcd34d 100%)", border: "10px solid white", opacity: m, transform: `scale(${0.6 + 0.4 * m})`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -560, top: -180, width: W, height: 1080, transform: "scale(0.75)", transformOrigin: "960px 600px" }}>
        <Character id="granny" x={940} y={GY} size={0.85} mood="happy" pose="wave" specs="eyes" look={[0, 0.3]} at={at("grandmother")} />
      </div>
    </div>
    <Txt x={1380} y={700} size={72} bg="#db2777" at={at("grandmother")}>Granny!</Txt>
    <Sparkles x={1380} y={350} at={at("remembered")} spread={330} color="#fde68a" count={9} />
  </>;
};

/** Granny's memory: a warm golden glow, Granny and little Bobo by a flower. */
const Memory: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ filter: "sepia(0.25) saturate(1.1)" }}>
    <World time="sunset" sun />
    {children}
    <div style={{ ...FULL, background: "radial-gradient(ellipse at 50% 45%, transparent 50%, #fef3c7 85%)" }} />
  </AbsoluteFill>
);

// 30  Granny: "Wonderful things take time, little one. Never stop caring just because you cannot see the results."
const S30 = () => {
  const { at } = useLine();
  return <>
    <Memory>
      <Character id="granny" x={760} y={GY} size={0.9} mood="happy" pose="open" specs="eyes" look={[1, 0.4]} />
      <Character id="bobo" x={1180} y={GY} size={0.6} mood="happy" face="left" look={[-1, -0.4]} />
      <Hearts x={960} y={380} at={at("caring")} count={5} />
    </Memory>
    <Txt x={960} y={130} size={86} bg="#db2777" at={at("time")}>Wonderful things take time</Txt>
    <Txt x={1500} y={330} size={70} bg="#16a34a" rotate={3} at={at("caring")}>Never stop caring</Txt>
  </>;
};

// 31  "Days passed, and Bobo continued watering the soil."  (days tick by)
const S31 = () => {
  const { at, frame, dur } = useLine();
  const day = 4 + Math.min(5, Math.floor(ease(frame, at("days"), dur - at("days")) * 6));
  const sunA = (frame / 50) % (Math.PI * 2);
  return <>
    <World plot={{ mound: 1 }} sun={false} />
    <div style={{ position: "absolute", left: 960 + Math.cos(sunA) * 700 - 60, top: 420 - Math.abs(Math.sin(sunA)) * 360 - 60, width: 120, height: 120, borderRadius: "50%", background: "#fde047", boxShadow: "0 0 0 18px #fef08a88" }} />
    <Bobo x={940} mood="happy" pose="point" holding="wateringcan" look={[1, 0.7]} />
    {frame >= at("watering") && Array.from({ length: 8 }, (_, i) => { const t = ((frame) / 22 + i / 8) % 1; return <div key={i} style={{ position: "absolute", left: 1150 + i * 6 + t * 20, top: 600 + t * 190, width: 14, height: 22, borderRadius: "50%", background: "#38bdf8", opacity: 1 - t * 0.5 }} />; })}
    <Cal x={360} y={230} label={`Day ${day}`} at={at("days")} />
  </>;
};

// 32  "One afternoon, dark clouds filled the sky."
const S32 = () => {
  const { at, frame } = useLine();
  const st = ease(frame, at("dark"), 50);
  return <>
    <World storm={st} plot={{ mound: 1 }} />
    <Bobo x={880} mood={frame >= at("clouds") ? "worried" : "happy"} look={[0.3, -1]} holding="wateringcan" pose="hold" />
    <Txt x={480} y={300} size={84} bg="#475569" rotate={-3} at={at("clouds")}>Dark clouds!</Txt>
  </>;
};

// 33  "WHOOSH! The wind started blowing."
const S33 = () => {
  const { at, frame } = useLine();
  const w = ease(frame, at("whoosh"), 10);
  const wob = Math.sin(frame / 4) * 4 * w;
  return <>
    <World storm={1} wind={w} plot={{ mound: 1 }} />
    <Wind amount={w} />
    <div style={{ ...FULL, transform: `rotate(${wob}deg)`, transformOrigin: `880px ${GY}px` }}><Bobo x={880} mood="surprised" pose="cover" look={[-0.5, -0.3]} /></div>
    <Show at={at("whoosh")}><Shake at={at("whoosh")} dur={40} amount={12}><Txt x={960} y={220} size={150} color="#0ea5e9" stroke rotate={-6}>WHOOSH!</Txt></Shake></Show>
  </>;
};

// 34  "Rain poured down heavily!"
const S34 = () => {
  const { at, frame } = useLine();
  return <>
    <World storm={1} wind={0.6} plot={{ mound: 1, wet: true }} />
    <Rain amount={ease(frame, at("rain") - 10, 14)} />
    <Bobo x={880} mood="worried" pose="cover" look={[1, 0.8]} />
    <Show at={at("heavily")}><Shake at={at("heavily")} dur={30} amount={10}><Txt x={960} y={220} size={130} color="#2563eb" stroke rotate={4}>SPLISH SPLASH!</Txt></Shake></Show>
  </>;
};

// 35  "Bobo rushed to protect the little patch of soil with a small wooden shelter."
const S35 = () => {
  const { at, frame } = useLine();
  const sh = ease(frame, at("shelter"), 20);
  return <>
    <World storm={1} wind={0.4} plot={{ mound: 1, wet: true, shelter: sh }} />
    <Rain />
    <Move at={at("rushed") - 6} dur={30} by={[480, 0]}><Bobo x={300} mood="worried" walk={frame < at("rushed") + 30} look={[1, 0.5]} /></Move>
    <Txt x={PX} y={200} size={90} bg="#b45309" rotate={-3} at={at("shelter")}>A little shelter!</Txt>
  </>;
};

// 36  Bobo: "Don't worry, little seed! I'm here for you!"
const S36 = () => {
  const { at } = useLine();
  return <>
    <World storm={1} wind={0.3} plot={{ mound: 1, wet: true, shelter: 1 }} />
    <Rain amount={0.8} />
    <Bobo x={880} size={0.88} mood="happy" pose="open" look={[1, 0.6]} />
    <Hearts x={PX} y={GY - 120} at={at("here")} count={5} />
    <Txt x={PX + 150} y={220} size={90} color="#db2777" stroke rotate={-3} at={at("here")}>I'm here for you!</Txt>
  </>;
};

// 37  "The next morning, Bobo came to check."
const S37 = () => {
  const { at, frame } = useLine();
  return <>
    <World time="morning" plot={{ mound: 1, wet: true, shelter: 1, leaves: 1 }} />
    <Move at={at("bobo") - 6} dur={45} by={[700, 0]}><Bobo x={180} mood="happy" walk={frame < at("bobo") + 40} look={[1, 0.4]} /></Move>
    <Txt x={700} y={170} size={84} bg="#f97316" at={at("next")}>The next morning...</Txt>
  </>;
};

// 38  "He gently moved the wet leaves aside."  (close on the patch)
const S38 = () => {
  const { at, frame } = useLine();
  return <>
    <Close to={1.7} cx={PX - 120} cy={GY - 60} dur={40}>
      <World time="morning" plot={{ mound: 1, wet: true, leaves: 1, leavesOut: ease(frame, at("moved"), 40) }} />
      <Bobo x={880} mood="thinking" pose="point" look={[1, 0.8]} />
    </Close>
    <Txt x={960} y={150} size={84} bg="#a16207" at={at("gently")}>Gently, gently...</Txt>
  </>;
};

// 39  "And suddenly..."  (a drumroll moment, very close on the soil)
const S39 = () => {
  const { at, frame } = useLine();
  return <>
    <Close to={2.6} cx={PX} cy={GY - 10} at={0} dur={50}><World time="morning" plot={{ mound: 1, wet: true }} /></Close>
    <Sparkles x={960} y={600} at={at("suddenly")} spread={200} count={8} />
    <Txt x={960} y={220} size={110} color="#7c3aed" stroke at={at("suddenly")}>And suddenly...</Txt>
    <div style={{ ...FULL, boxShadow: `inset 0 0 ${200 + Math.sin(frame / 6) * 30}px rgba(15,23,42,0.35)` }} />
  </>;
};

// 40  Bobo: "WAIT! WHAT IS THAT?"
const S40 = () => {
  const { at } = useLine();
  return <>
    <World time="morning" plot={{ mound: 1, wet: true, g: 0.07 }} />
    <Bobo x={860} size={0.95} mood="surprised" pose="point" look={[1, 0.8]} jump={at("wait")} />
    <Show at={at("wait")}><Shake at={at("wait")} dur={20} amount={12}><Txt x={1300} y={240} size={150} color="#ea580c" stroke rotate={-5}>WAIT!</Txt></Shake></Show>
    <Pop at={at("what")}><Icon name="question" x={PX + 30} y={560} size={130} color="#facc15" /></Pop>
  </>;
};

// 41  "A tiny green sprout was peeking out of the soil!"  (close-up)
const S41 = () => {
  const { at, frame } = useLine();
  const g = 0.05 + 0.1 * ease(frame, at("sprout"), 30);
  return <>
    <Close to={2.4} cx={PX} cy={GY - 30}><World time="morning" plot={{ mound: 1, wet: true, g, sway: 1 }} /></Close>
    <Sparkles x={960} y={480} at={at("sprout")} spread={240} count={10} color="#4ade80" />
    <Txt x={960} y={160} size={110} bg="#16a34a" rotate={-2} at={at("sprout")}>A tiny sprout!</Txt>
  </>;
};

// 42  "Bobo jumped with excitement."
const S42 = () => {
  const { at, frame } = useLine();
  const j = at("jumped");
  return <>
    <World time="morning" plot={{ mound: 1, g: 0.15, sway: 1 }} />
    <Bobo x={860} size={0.9} mood="excited" pose="cheer" look={[0.5, -0.2]} jump={[j, j + 26, j + 52, j + 78].filter((k) => k <= frame).pop()} />
    <Sparkles x={860} y={300} at={at("excitement")} spread={320} count={10} />
    <Txt x={420} y={250} size={100} color="#ea580c" stroke rotate={-5} at={j}>Boing!</Txt>
  </>;
};

// 43  Bobo: "YAAAAAY! You did it! You finally grew!"
const S43 = () => {
  const { at, frame } = useLine();
  return <>
    <World time="morning" plot={{ mound: 1, g: 0.15, sway: 1 }} />
    <Bobo x={860} size={0.92} mood="excited" pose="cheer" look={[1, 0.6]} jump={frame >= at("grew") ? at("grew") : at("did")} />
    <Show at={at("yaaay")}><Shake at={at("yaaay")} dur={30} amount={12}><Txt x={960} y={200} size={160} color="#db2777" stroke rotate={-4}>YAAAAAY!</Txt></Shake></Show>
    <Sparkles x={PX} y={GY - 60} at={at("did")} spread={260} count={10} color="#4ade80" />
    <Hearts x={PX} y={GY - 120} at={at("grew")} count={5} />
  </>;
};

// 44  "Rocky the rabbit came running."
const S44 = () => {
  const { at, frame } = useLine();
  const r = at("running");
  return <>
    <World time="morning" plot={{ mound: 1, g: 0.15, sway: 1 }} />
    <Bobo x={860} size={0.88} mood="happy" look={[-1, 0]} face="left" />
    <Move at={at("rocky") - 6} dur={50} by={[640, 0]}><Rocky x={-180} mood="surprised" walk={frame < r + 40} look={[1, 0.2]} /></Move>
    <Txt x={500} y={170} size={84} bg="#71717a" rotate={-3} at={r}>Zoom!</Txt>
  </>;
};

// 45  Rocky: "Wow! It really grew! Bobo, you were right!"
const S45 = () => {
  const { at, frame } = useLine();
  return <>
    <World time="morning" plot={{ mound: 1, g: 0.18, sway: 1 }} />
    <Rocky x={1500} size={0.75} mood={frame >= at("grew") ? "excited" : "surprised"} pose={frame >= at("right") ? "cheer" : "point"} face="left" look={[-1, 0.6]} jump={at("wow")} />
    <Bobo x={760} size={0.88} mood="happy" look={[1, 0]} />
    <Txt x={1500} y={170} size={110} color="#71717a" stroke rotate={4} at={at("wow")}>WOW!</Txt>
    <Txt x={1500} y={330} size={70} bg="#16a34a" at={at("right")}>You were right!</Txt>
  </>;
};

// 46  "Bobo smiled proudly."
const S46 = () => {
  const { at } = useLine();
  return <>
    <World time="morning" plot={{ mound: 1, g: 0.18, sway: 1 }} />
    <Rocky x={1500} size={0.75} mood="happy" face="left" look={[-1, 0]} />
    <Bobo x={760} size={0.95} mood="happy" pose="cheer" look={[0.4, -0.3]} />
    <Sparkles x={760} y={300} at={at("proudly")} spread={300} count={9} />
    <Pop at={at("proudly")}><Icon name="star" x={760} y={150} size={120} color="#facc15" /></Pop>
  </>;
};

// 47  Bobo: "See, Rocky? Sometimes we just need to believe and give things time!"
const S47 = () => {
  const { at } = useLine();
  return <>
    <World time="morning" plot={{ mound: 1, g: 0.18, sway: 1 }} />
    <Rocky x={1500} size={0.75} mood="happy" face="left" look={[-1, 0]} />
    <Bobo x={760} size={0.9} mood="happy" pose="open" look={[1, -0.1]} />
    <Txt x={760} y={160} size={80} bg="#8b5cf6" rotate={-3} at={at("believe")}>Believe...</Txt>
    <Pop at={at("time")}><Icon name="clock" x={1180} y={300} size={150} color="#0ea5e9" /></Pop>
    <Txt x={1180} y={460} size={76} bg="#0ea5e9" rotate={3} at={at("time")}>...and time!</Txt>
  </>;
};

// 48  "Weeks turned into months."  (calendar pages fly; the plant grows a little)
const S48 = () => {
  const { at, frame, dur } = useLine();
  const g = 0.18 + 0.2 * ease(frame, 0, dur);
  const pages = ["Week 1", "Week 2", "Week 3", "Month 1", "Month 2", "Month 3"];
  const k = Math.min(pages.length - 1, Math.floor(ease(frame, at("weeks"), dur - at("weeks")) * pages.length));
  return <>
    <World plot={{ mound: 1, g }} sun={false} />
    <div style={{ position: "absolute", left: 960 + Math.cos(frame / 12) * 700 - 60, top: 400 - Math.abs(Math.sin(frame / 12)) * 340 - 60, width: 120, height: 120, borderRadius: "50%", background: "#fde047" }} />
    <div style={{ position: "absolute", left: 380 - 150, top: 230 - 110 }}><Cal key={k} x={150} y={110} label={pages[k]} at={0} color={k >= 3 ? "#8b5cf6" : "#ef4444"} /></div>
    <Txt x={1500} y={260} size={84} bg="#8b5cf6" rotate={3} at={at("months")}>Months later...</Txt>
  </>;
};

// 49  "Bobo continued watering the little plant."
const S49 = () => {
  const { at, frame, dur } = useLine();
  const g = 0.38 + 0.08 * ease(frame, 0, dur);
  return <>
    <World plot={{ mound: 1, g }} />
    <Bobo x={880} mood="happy" pose="point" holding="wateringcan" look={[1, 0.4]} />
    {frame >= at("watering") && Array.from({ length: 8 }, (_, i) => { const t = (frame / 22 + i / 8) % 1; return <div key={i} style={{ position: "absolute", left: 1100 + i * 6 + t * 20, top: 600 + t * 190, width: 14, height: 22, borderRadius: "50%", background: "#38bdf8", opacity: 1 - t * 0.5 }} />; })}
    <Txt x={500} y={220} size={80} bg="#0284c7" rotate={-3} at={at("plant")}>Little plant!</Txt>
  </>;
};

// 50  "He protected it from strong winds, gave it care, and watched it grow taller and taller."
const S50 = () => {
  const { at, frame } = useLine();
  const w = frame >= at("protected") && frame < at("care") ? 1 : 0;
  const g = 0.46 + 0.24 * ease(frame, at("watched"), 80);
  return <>
    <World plot={{ mound: 1, g, sway: w * 1.5 }} wind={w * 0.6} />
    <Wind amount={w * 0.8} />
    <Bobo x={880} mood={w ? "worried" : "happy"} pose={w ? "open" : frame >= at("watched") ? "cheer" : "hold"} look={[1, -0.4]} />
    <Hearts x={PX} y={500} at={at("care")} count={4} />
    <Show at={at("taller")}><Shake at={at("taller")} dur={20} amount={8}><Txt x={1600} y={250} size={84} color="#16a34a" stroke rotate={-4}>Taller and taller!</Txt></Shake></Show>
    <Txt x={430} y={220} size={76} bg="#475569" at={at("winds")}>Strong winds</Txt>
  </>;
};

// 51  "One beautiful morning, something magical happened!"
const S51 = () => {
  const { at, frame } = useLine();
  const glow = ease(frame, at("magical"), 30);
  return <>
    <World time="morning" plot={{ mound: 1, g: 0.7 + 0.1 * glow }} />
    <div style={{ ...FULL, background: "radial-gradient(circle at 61% 45%, #fef9c3 0%, transparent 55%)", opacity: glow }} />
    <Bobo x={700} mood="surprised" look={[1, -0.6]} />
    <Sparkles x={PX} y={350} at={at("magical")} spread={420} count={12} />
    <Txt x={500} y={170} size={96} color="#7c3aed" stroke rotate={-4} at={at("magical")}>Magic!</Txt>
  </>;
};

// 52  "The little plant had become a magnificent tree!"
const S52 = () => {
  const { at, frame } = useLine();
  const g = 0.8 + 0.2 * ease(frame, at("become"), 40);
  return <>
    <World time="morning" plot={{ mound: 1, g }} />
    <Bobo x={560} size={0.75} mood="excited" pose="cheer" look={[1, -1]} jump={at("magnificent")} />
    <Sparkles x={PX} y={300} at={at("tree")} spread={420} count={12} />
    <Txt x={620} y={150} size={84} bg="#16a34a" rotate={-3} at={at("magnificent")}>A magnificent tree!</Txt>
  </>;
};

// 53  "Its branches were covered with beautiful pink flowers."
const S53 = () => {
  const { at, frame } = useLine();
  return <>
    <World plot={{ g: 1, bloom: ease(frame, at("covered"), 70) }} />
    <Bobo x={560} size={0.75} mood="excited" look={[1, -1]} />
    <Txt x={480} y={170} size={92} bg="#ec4899" rotate={-3} at={at("pink")}>Pink flowers!</Txt>
    <Sparkles x={PX} y={250} at={at("flowers")} spread={330} color="#f9a8d4" count={10} />
  </>;
};

/** The finished blossom tree with its nests (birds land at `birds`). */
const BigTree: React.FC<{ birds?: number; butterflies?: number; time?: Time }> = ({ birds, butterflies, time }) => (
  <>
    <World time={time} plot={{ g: 1, bloom: 1, sway: 0.3 }} />
    {birds !== undefined && <><Bird x={PX - 200} y={330} color="#60a5fa" nest at={birds} flyFrom={[-100, 120]} /><Bird x={PX + 210} y={300} color="#facc15" nest at={birds + 20} flyFrom={[2000, 80]} /><Bird x={PX + 30} y={170} color="#f472b6" nest at={birds + 40} flyFrom={[1000, -100]} /></>}
    {butterflies !== undefined && <Butterflies cx={PX} cy={330} at={butterflies} n={7} spread={420} />}
  </>
);

// 54  "Colourful butterflies danced around it, and little birds built their nests in its branches."
const S54 = () => {
  const { at } = useLine();
  return <>
    <BigTree butterflies={at("butterflies")} birds={at("birds")} />
    <Bobo x={460} size={0.75} mood="excited" look={[1, -0.8]} />
    <Txt x={420} y={170} size={80} bg="#8b5cf6" rotate={-3} at={at("butterflies")}>Butterflies!</Txt>
    <Txt x={1700} y={500} size={76} bg="#0ea5e9" rotate={3} at={at("nests")}>Birds' nests!</Txt>
  </>;
};

/** Everyone under the tree. */
const Gathering: React.FC<{ at?: number; time?: Time; bobo?: Who; rocky?: Who }> = ({ at = -1000, time, bobo = {}, rocky = {} }) => (
  <>
    <BigTree birds={-1000} butterflies={0} time={time} />
    <Character id="tula" x={220} y={GY + 10} size={0.5} mood="happy" look={[1, -0.3]} at={at} />
    <Character id="pip" x={420} y={GY} size={0.56} mood="excited" look={[1, -0.3]} at={at + 8} />
    <Bobo x={700} size={0.8} mood="happy" look={[1, -0.3]} {...bobo} />
    <Rocky x={1440} size={0.66} mood="happy" face="left" look={[-1, -0.3]} {...rocky} />
    <Character id="fizz" x={1620} y={GY} size={0.58} mood="excited" face="left" look={[-1, -0.3]} at={at + 16} />
    <Character id="mimi" x={1785} y={GY + 10} size={0.5} mood="happy" face="left" look={[-1, -0.3]} at={at + 24} />
  </>
);

// 55  "All the animals gathered around."
const S55 = () => {
  const { at } = useLine();
  return <>
    <Gathering at={at("animals")} />
    <Txt x={960} y={1000 - 880} size={84} bg="#f59e0b" at={at("gathered")}>Everyone came!</Txt>
  </>;
};

// 56  Rocky: "Bobo! Look what your little seed has become!"
const S56 = () => {
  const { at } = useLine();
  return <>
    <Gathering rocky={{ pose: "point", mood: "excited", jump: at("bobo") }} />
    <Txt x={1440} y={130} size={76} bg="#71717a" rotate={3} at={at("look")}>Look, Bobo!</Txt>
  </>;
};

// 57  Bobo: "It's even more beautiful than I imagined!"
const S57 = () => {
  const { at } = useLine();
  return <>
    <Gathering bobo={{ mood: "excited", pose: "cheer", jump: at("imagined") }} />
    <Hearts x={700} y={300} at={at("beautiful")} count={5} />
    <Txt x={500} y={130} size={84} bg="#ec4899" rotate={-3} at={at("beautiful")}>So beautiful!</Txt>
  </>;
};

// 58  "And guess what?"
const S58 = () => {
  const { at } = useLine();
  return <>
    <Gathering bobo={{ mood: "happy", look: [0, 0.4], pose: "wave" }} />
    <Pop at={at("guess")}><Icon name="question" x={960} y={170} size={160} color="#facc15" /></Pop>
    <Txt x={500} y={140} size={90} color="#7c3aed" stroke rotate={-4} at={at("what")}>Guess what?</Txt>
  </>;
};

// 59  "The tree gave shade to tired animals, shelter to little birds, and happiness to everyone in the forest."
const S59 = () => {
  const { at } = useLine();
  return <>
    <BigTree birds={-1000} butterflies={0} />
    <div style={{ position: "absolute", left: 820, top: 760, width: 760, height: 90, borderRadius: "50%", background: "#166534", opacity: 0.25 }} />
    <Character id="tula" x={1000} y={GY + 10} size={0.55} mood="sleepy" look={[0, 0.4]} />
    <Bobo x={500} size={0.78} mood="happy" look={[1, -0.3]} />
    <Txt x={300} y={150} size={66} bg="#16a34a" at={at("shade")}>Shade</Txt>
    <Txt x={960} y={60 + 40} size={66} bg="#0ea5e9" at={at("shelter")}>Shelter</Txt>
    <Txt x={1660} y={150} size={66} bg="#ec4899" at={at("happiness")}>Happiness</Txt>
    <Hearts x={1600} y={500} at={at("happiness")} count={5} />
  </>;
};

// 60  "Bobo realised that one tiny seed, with a little patience and lots of care, could make a BIG difference."
const S60 = () => {
  const { at } = useLine();
  return <>
    <BigTree birds={-1000} />
    <Bobo x={460} size={0.8} mood="thinking" pose="think" look={[0.5, -0.6]} />
    <div style={{ ...FULL, background: "rgba(255,255,255,0.35)" }} />
    <Pop at={at("tiny")}><div><Seed x={760} y={300} size={110} /></div></Pop>
    <Txt x={1020} y={190} size={66} bg="#8b5cf6" at={at("patience")}>+ patience</Txt>
    <Txt x={1020} y={310} size={66} bg="#ec4899" at={at("care")}>+ care</Txt>
    <Show at={at("big")}><Shake at={at("big")} dur={20} amount={10}><Txt x={1520} y={260} size={110} color="#16a34a" stroke rotate={-4}>= BIG!</Txt></Shake></Show>
  </>;
};

// 61  "And so, little friends, Bobo learned a very important lesson."
const S61 = () => {
  const { at } = useLine();
  return <>
    <Gathering bobo={{ holding: "book", pose: "hold", mood: "happy", look: [0, 0.4] }} />
    <Txt x={960} y={120} size={96} bg="#2563eb" at={at("lesson")}>Lesson time!</Txt>
    <Sparkles x={760} y={500} at={at("important")} spread={160} />
  </>;
};

/** A calm "talking to you" frame for the lesson lines: soft blossom tree behind, Bobo close. */
const Lesson: React.FC<{ bobo?: Who; children?: React.ReactNode }> = ({ bobo = {}, children }) => (
  <>
    <BigTree butterflies={0} />
    <div style={{ ...FULL, background: "rgba(255,255,255,0.25)" }} />
    <Bobo x={480} size={0.9} mood="happy" look={[0.3, 0.4]} {...bobo} />
    {children}
  </>
);

// 62  "Sometimes, our dreams may seem small."
const S62 = () => {
  const { at, frame } = useLine();
  return <Lesson bobo={{ pose: "think", mood: "thinking" }}>
    <Bubble x={1280} y={330} thought tail="down-left" at={at("dreams")}><Glyph name="star" size={frame >= at("small") ? 90 : 160} color="#facc15" /></Bubble>
    <Txt x={1280} y={600} size={76} bg="#8b5cf6" at={at("small")}>Small dreams</Txt>
  </Lesson>;
};

// 63  "Sometimes, we may not see results immediately."
const S63 = () => {
  const { at } = useLine();
  return <Lesson bobo={{ pose: "shrug", mood: "neutral" }}>
    <Pop at={at("results")}><Icon name="clock" x={1280} y={330} size={220} color="#0ea5e9" /></Pop>
    <Txt x={1280} y={590} size={76} bg="#475569" at={at("immediately")}>Not right away...</Txt>
  </Lesson>;
};

// 64  "But if we keep trying, stay patient, and never give up, wonderful things can happen!"
const S64 = () => {
  const { at } = useLine();
  return <Lesson bobo={{ pose: "cheer", mood: "excited", jump: at("wonderful") }}>
    <Txt x={1300} y={150} size={76} bg="#f59e0b" rotate={-2} at={at("trying")}>Keep trying</Txt>
    <Txt x={1300} y={290} size={76} bg="#0ea5e9" rotate={2} at={at("patient")}>Stay patient</Txt>
    <Txt x={1300} y={430} size={76} bg="#16a34a" rotate={-2} at={at("never")}>Never give up</Txt>
    <Sparkles x={1300} y={300} at={at("wonderful")} spread={380} count={12} />
  </Lesson>;
};

// 65  Bobo: "Hey, little explorers! Do you have a dream?"  (to the viewer)
const S65 = () => {
  const { at } = useLine();
  return <Lesson bobo={{ x: 760, size: 1.0, pose: "wave", mood: "excited", look: [0, 0.5] }}>
    <Txt x={760} y={110} size={84} bg="#2563eb" at={at("explorers")}>Hey, little explorers!</Txt>
    <Bubble x={1420} y={330} thought tail="down-left" at={at("dream")}><span style={{ display: "flex", gap: 18 }}><Glyph name="star" size={110} color="#facc15" /><Glyph name="rocket" size={110} color="#ef4444" /><Glyph name="blossomtree" size={110} /></span></Bubble>
  </Lesson>;
};

// 66  Bobo: "Remember, don't give up just because something takes time."
const S66 = () => {
  const { at } = useLine();
  return <Lesson bobo={{ x: 760, size: 1.0, pose: "open", look: [0, 0.5] }}>
    <Pop at={at("time")}><Icon name="clock" x={1420} y={300} size={180} color="#0ea5e9" /></Pop>
    <Txt x={1420} y={520} size={80} bg="#db2777" rotate={3} at={at("give")}>Don't give up!</Txt>
  </Lesson>;
};

// 67  Bobo: "Keep learning, keep trying, and keep believing in yourself!"
const S67 = () => {
  const { at } = useLine();
  return <Lesson bobo={{ x: 760, size: 1.0, pose: "cheer", mood: "excited", look: [0, 0.5], jump: at("believing") }}>
    <Pop at={at("learning")}><Icon name="book" x={1260} y={230} size={150} color="#3b82f6" /></Pop>
    <Pop at={at("trying")}><Icon name="trowel" x={1500} y={230} size={150} color="#94a3b8" /></Pop>
    <Pop at={at("believing")}><Icon name="heart" x={1740} y={230} size={150} color="#f43f5e" /></Pop>
    <Txt x={1500} y={450} size={80} bg="#7c3aed" at={at("yourself")}>Believe in yourself!</Txt>
  </Lesson>;
};

// 68  "So, what did we learn today?"
const S68 = () => {
  const { at } = useLine();
  return <>
    <Gathering bobo={{ mood: "thinking", pose: "think" }} rocky={{ mood: "thinking" }} />
    <Pop at={at("learn")}><Icon name="question" x={960} y={200} size={200} color="#facc15" /></Pop>
  </>;
};

// 69  Bobo: "Great things take time!"  (the big lesson sticker)
const S69 = () => {
  const { at } = useLine();
  return <>
    <Gathering bobo={{ mood: "excited", pose: "cheer", jump: at("time") }} rocky={{ pose: "cheer", jump: at("time") + 8 }} />
    <Txt x={960} y={110} size={100} bg="#ec4899" at={at("great")}>Great things</Txt>
    <Txt x={960} y={270} size={120} bg="#16a34a" rotate={-2} at={at("time")}>TAKE TIME!</Txt>
    <Hearts x={960} y={550} at={at("time")} count={7} />
  </>;
};

// 70  "And that's the end of today's magical adventure!"
const S70 = () => {
  const { at } = useLine();
  return <>
    <Gathering time="sunset" bobo={{ pose: "wave" }} />
    <Txt x={960} y={160} size={130} color="#ea580c" stroke at={at("end")}>The End</Txt>
    <Sparkles x={960} y={160} at={at("adventure")} spread={330} />
  </>;
};

// 71  "If you enjoyed this story, don't forget to LIKE, SUBSCRIBE, and come back for another adventure with me!"
const S71 = () => {
  const { at } = useLine();
  return <>
    <World time="sunset" />
    <Bobo x={480} size={0.9} mood="excited" pose="wave" look={[0.3, 0.4]} />
    <TitleSign x={1320} y={260} scale={0.8} />
    <Pop at={at("like")}><div style={{ position: "absolute", left: 1000, top: 520, display: "flex", alignItems: "center", gap: 12, background: "#f43f5e", borderRadius: 50, padding: "14px 34px", fontFamily: "Rubik", fontWeight: 900, fontSize: 62, color: "white", border: "6px solid white" }}><Glyph name="heart" size={70} color="white" />Like</div></Pop>
    <Pop at={at("subscribe")}><div style={{ position: "absolute", left: 1330, top: 520, display: "flex", alignItems: "center", gap: 12, background: "#2563eb", borderRadius: 50, padding: "14px 34px", fontFamily: "Rubik", fontWeight: 900, fontSize: 62, color: "white", border: "6px solid white" }}><Glyph name="bell" size={70} color="#facc15" />Subscribe</div></Pop>
  </>;
};

// 72  Bobo: "Bye-bye, little explorers! See you in our next magical story!"
const S72 = () => {
  const { at } = useLine();
  return <>
    <World time="sunset" />
    <TitleSign x={1380} y={330} />
    <Bobo x={560} size={0.9} mood="excited" pose="wave" look={[0.2, 0.3]} jump={at("next")} />
    <Txt x={1380} y={640} size={76} bg="#2563eb" rotate={2} at={at("byebye")}>Bye-bye, explorers!</Txt>
    <Sparkles x={1380} y={330} at={at("magical")} spread={380} count={10} />
  </>;
};

export default episode({
  id: "x01",
  timing,
  world: "story",
  wide: true,
  accent: "#facc15",
  flags: {},
  musicVolume: 0.1,
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30,
    S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59, S60,
    S61, S62, S63, S64, S65, S66, S67, S68, S69, S70, S71, S72],
});
