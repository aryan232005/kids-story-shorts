// The channel intro that opens every long video: Watermelon Kids' watermelon buddy jumps in, the wooden
// "Watermelon Kids" sign drops, the letters pop, the watermelon peeks over the sign and gives a thumbs up.
// 1920x1080, 60 fps, 7 s, tagline "Stories for kids · Let's have fun and learn!", with its own jingle + sound effects (scripts/make-intro-audio.py -> public/intro/intro-music.wav).
//   Render:  node scripts/make-intro.mjs   ->  assets/intro/intro.mp4   (scripts/add-intro.mjs puts it in front of every xNN)
// The sound-effect times in make-intro-audio.py match the frames below (60 fps): keep them in sync.
import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts } from "../kit/Episode";
import { FONT } from "../kit/theme";

export const INTRO_FRAMES = 420; // 7 s
const W = 1920, H = 1080, GY = 930;
const FULL: React.CSSProperties = { position: "absolute", inset: 0, overflow: "visible" };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------------- background ---------------- */

const Rays: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={W} height={H} style={FULL}>
      <g transform={`translate(960 560) rotate(${f * 0.25})`} opacity={0.22}>
        {Array.from({ length: 16 }, (_, i) => <path key={i} d="M0 0 L-90 -1300 L90 -1300 Z" fill="white" transform={`rotate(${i * 22.5})`} />)}
      </g>
    </svg>
  );
};

const Cloud: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={260 * s} height={120 * s} viewBox="0 0 260 120">
    <path d="M40 110 A40 40 0 0 1 50 38 A58 58 0 0 1 155 26 A46 46 0 0 1 228 62 A26 26 0 0 1 226 110 Z" fill="white" />
    <path d="M60 110 H210" stroke="#e0f2fe" strokeWidth={10} strokeLinecap="round" />
  </svg>
);

const Flower: React.FC<{ x: number; y: number; c: string; s?: number }> = ({ x, y, c, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 18 + x) * 6})`}>
      <path d="M0 0 V40" stroke="#16a34a" strokeWidth={6} />
      {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 15} cy={Math.sin((a * Math.PI) / 180) * 15} r={13} fill={c} />)}
      <circle r={10} fill="#facc15" />
    </g>
  );
};

const Scenery: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{ ...FULL, background: "linear-gradient(180deg, #38bdf8 0%, #7dd3fc 40%, #e0f2fe 72%, #fef9c3 100%)" }} />
      <Rays />
      <div style={{ position: "absolute", left: 1600, top: 70, width: 190, height: 190, borderRadius: "50%", background: "#fde047", boxShadow: `0 0 0 ${26 + Math.sin(f / 10) * 6}px #fef08a99` }} />
      <Cloud x={120 + f * 0.6} y={90} s={1.2} />
      <Cloud x={1150 - f * 0.4} y={180} s={0.9} />
      <Cloud x={620 + f * 0.3} y={40} s={0.7} />
      <svg width={W} height={H} style={FULL}>
        <path d="M-50 760 Q300 600 700 720 Q1100 590 1500 700 Q1750 640 1980 690 V1100 H-50 Z" fill="#86efac" />
        {/* round trees on the far hill */}
        {[[180, 700, 1], [1700, 690, 1.1], [1450, 705, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x={-14} y={-90} width={28} height={100} fill="#92400e" />
          <circle cy={-150} r={90} fill="#22c55e" /><circle cx={-60} cy={-110} r={60} fill="#16a34a" /><circle cx={60} cy={-110} r={62} fill="#16a34a" />
        </g>)}
        <path d={`M-50 ${GY - 120} Q500 ${GY - 210} 960 ${GY - 140} Q1400 ${GY - 200} 1980 ${GY - 130} V1100 H-50 Z`} fill="#4ade80" />
        {/* white picket fence */}
        {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${1180 + i * 60} ${GY - 120} v-110 l18 -22 l18 22 v110 Z`} fill="white" stroke="#cbd5e1" strokeWidth={3} />)}
        <rect x={1170} y={GY - 200} width={790} height={16} rx={6} fill="white" />
        <rect x={1170} y={GY - 160} width={790} height={16} rx={6} fill="white" />
        {/* sandy path */}
        <path d={`M-50 ${GY + 10} Q960 ${GY - 40} 1980 ${GY + 10} V1100 H-50 Z`} fill="#fcd9a0" />
        <path d={`M-50 ${GY + 90} Q960 ${GY + 50} 1980 ${GY + 90} V1100 H-50 Z`} fill="#4ade80" />
        {[[90, GY - 80, "#f472b6"], [260, GY - 100, "#a78bfa"], [420, GY - 70, "#fb7185"], [1250, GY - 90, "#f472b6"], [1420, GY - 70, "#fde047"], [1600, GY - 95, "#a78bfa"], [1790, GY - 75, "#fb7185"], [150, GY + 120, "#fde047"], [600, GY + 130, "#f472b6"], [1350, GY + 125, "#a78bfa"], [1820, GY + 120, "#f472b6"]]
          .map(([x, y, c], i) => <Flower key={i} x={x as number} y={y as number} c={c as string} />)}
      </svg>
    </>
  );
};

/* ---------------- the watermelon buddy ---------------- */

type MelonProps = { x: number; y: number; s?: number; rot?: number; squash?: number; armL?: number; armR?: number; wink?: boolean; legs?: boolean; thumb?: boolean; look?: [number, number] };
/** Watermelon buddy. (x, y) = between the feet; s = scale (1 ≈ 520 px tall). Arms: degrees from hanging down, + = up/out. */
const Melon: React.FC<MelonProps> = ({ x, y, s = 1, rot = 0, squash = 0, armL = 30, armR = 30, wink, legs = true, thumb, look = [0, 0] }) => {
  const cy = -230, r = 150;
  const arm = (side: -1 | 1, a: number) => {
    const sx = side * 138, sy = cy + 20, rad = (a * Math.PI) / 180, len = 120;
    const hx = sx + side * Math.sin(rad) * len, hy = sy + Math.cos(rad) * len;
    return <g key={side}>
      <path d={`M${sx} ${sy} Q${(sx + hx) / 2 + side * 20} ${(sy + hy) / 2 + 10} ${hx} ${hy}`} stroke="#1f2937" strokeWidth={14} fill="none" strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy}) rotate(${side * (a - 40)})`}>
        <circle r={36} fill="white" stroke="#334155" strokeWidth={5} />
        {thumb && side === 1
          ? <ellipse cx={4} cy={-40} rx={14} ry={24} fill="white" stroke="#334155" strokeWidth={5} />
          : [-20, 0, 20].map((d) => <ellipse key={d} cx={d} cy={-30} rx={11} ry={16} fill="white" stroke="#334155" strokeWidth={4} />)}
        <path d="M-18 6 Q0 14 18 6" stroke="#cbd5e1" strokeWidth={4} fill="none" />
      </g>
    </g>;
  };
  const eye = (side: -1 | 1) => {
    const ex = side * 48, ey = cy - 25;
    if (wink && side === 1) return <path key={side} d={`M${ex - 28} ${ey + 4} Q${ex} ${ey - 22} ${ex + 28} ${ey + 4}`} stroke="#1e293b" strokeWidth={9} fill="none" strokeLinecap="round" />;
    return <g key={side}>
      <ellipse cx={ex} cy={ey} rx={32} ry={38} fill="white" stroke="#1e293b" strokeWidth={5} />
      <circle cx={ex + look[0] * 8} cy={ey + 4 + look[1] * 8} r={20} fill="#3b2314" />
      <circle cx={ex + look[0] * 8} cy={ey + 4 + look[1] * 8} r={11} fill="#0f172a" />
      <circle cx={ex + look[0] * 8 + 8} cy={ey - 6 + look[1] * 8} r={7} fill="white" />
    </g>;
  };
  return (
    <svg width={W} height={H} style={FULL}>
      <g transform={`translate(${x} ${y}) scale(${s * (1 + squash * 0.12)} ${s * (1 - squash * 0.12)})`}>
        {legs && <>
          <ellipse cx={0} cy={4} rx={130} ry={18} fill="#166534" opacity={0.25} />
          {[-1, 1].map((sd) => <g key={sd}>
            <path d={`M${sd * 48} ${cy + r - 30} L${sd * 52} -26`} stroke="#1f2937" strokeWidth={16} strokeLinecap="round" />
            <path d={`M${sd * 52 - 40} -2 Q${sd * 52 - 40} -44 ${sd * 52} -42 Q${sd * 52 + 48} -42 ${sd * 52 + 50} -6 Z`} fill="#ef4444" stroke="#7f1d1d" strokeWidth={5} />
            <rect x={sd * 52 - 44} y={-10} width={98} height={14} rx={7} fill="white" stroke="#7f1d1d" strokeWidth={4} />
            <path d={`M${sd * 52 - 14} -32 l18 -6`} stroke="white" strokeWidth={5} strokeLinecap="round" />
          </g>)}
        </>}
        <g transform={`rotate(${rot} 0 ${cy})`}>
          {arm(-1, armL)}{arm(1, armR)}
          {/* stem + leaf */}
          <path d={`M0 ${cy - r + 6} q-6 -40 18 -60 q22 -16 30 4`} stroke="#4d7c0f" strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d={`M14 ${cy - r - 44} q50 -40 96 -10 q-40 40 -96 10 Z`} fill="#22c55e" stroke="#15803d" strokeWidth={5} />
          {/* rind, stripes, flesh */}
          <circle cx={0} cy={cy} r={r} fill="#16a34a" stroke="#14532d" strokeWidth={6} />
          {[-110, -60, 0, 60, 110].map((dx, i) => <path key={i} d={`M${dx * 0.9} ${cy - r + 8} Q${dx * 1.25} ${cy} ${dx * 0.9} ${cy + r - 8}`} stroke="#14532d" strokeWidth={14} fill="none" opacity={0.7} />)}
          <circle cx={0} cy={cy + 6} r={124} fill="#bef264" />
          <circle cx={0} cy={cy + 8} r={114} fill="#f0fdf4" />
          <circle cx={0} cy={cy + 10} r={104} fill="#fb7185" />
          <circle cx={-30} cy={cy - 20} r={70} fill="#fda4af" opacity={0.5} />
          {[[-70, 40], [-40, 70], [10, 80], [60, 60], [80, 20], [-85, -10], [75, -45]].map(([sx, sy], i) => <ellipse key={i} cx={sx} cy={cy + sy} rx={6} ry={9} fill="#3b1d1d" transform={`rotate(${sx * 0.6} ${sx} ${cy + sy})`} />)}
          {/* face */}
          {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 72} ${cy - 78} Q${sd * 48} ${cy - 96} ${sd * 22} ${cy - 80}`} stroke="#3b1d1d" strokeWidth={8} fill="none" strokeLinecap="round" />)}
          {eye(-1)}{eye(1)}
          <ellipse cx={-82} cy={cy + 22} rx={20} ry={13} fill="#f43f5e" opacity={0.6} />
          <ellipse cx={82} cy={cy + 22} rx={20} ry={13} fill="#f43f5e" opacity={0.6} />
          <path d={`M-48 ${cy + 22} Q0 ${cy + 100} 48 ${cy + 22} Z`} fill="#7f1d1d" stroke="#3b1d1d" strokeWidth={5} strokeLinejoin="round" />
          <path d={`M-22 ${cy + 60} Q0 ${cy + 44} 22 ${cy + 60} Q0 ${cy + 78} -22 ${cy + 60} Z`} fill="#fb7185" />
          <path d={`M-36 ${cy + 26} H36`} stroke="white" strokeWidth={8} strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};

/* ---------------- the sign ---------------- */

const SX = 1110, SY = 640, SW = 1000, SH = 400; // sign centre and size

const Board: React.FC = () => (
  <svg width={W} height={H} style={FULL}>
    <defs>
      <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f59e0b" /><stop offset="1" stopColor="#d97706" /></linearGradient>
    </defs>
    <rect x={SX - SW / 2 - 8} y={SY - SH / 2 + 12} width={SW + 16} height={SH} rx={46} fill="#78350f" opacity={0.35} />
    <rect x={SX - SW / 2} y={SY - SH / 2} width={SW} height={SH} rx={44} fill="url(#wood)" stroke="#92400e" strokeWidth={14} />
    {[0.33, 0.66].map((k) => <path key={k} d={`M${SX - SW / 2 + 20} ${SY - SH / 2 + SH * k} H${SX + SW / 2 - 20}`} stroke="#b45309" strokeWidth={6} opacity={0.6} />)}
    {[[-380, -110], [250, 40], [-120, 120], [420, -60]].map(([dx, dy], i) => <path key={i} d={`M${SX + dx} ${SY + dy} q40 -10 80 0`} stroke="#b45309" strokeWidth={5} fill="none" opacity={0.6} />)}
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <circle key={i} cx={SX + sx * (SW / 2 - 34)} cy={SY + sy * (SH / 2 - 34)} r={11} fill="#78350f" />)}
  </svg>
);

const Star: React.FC<{ x: number; y: number; s: number; c: string; rot?: number }> = ({ x, y, s, c, rot = 0 }) => (
  <svg style={{ position: "absolute", left: x - 50 * s, top: y - 50 * s, overflow: "visible", transform: `rotate(${rot}deg)` }} width={100 * s} height={100 * s} viewBox="0 0 100 100">
    <path d="M50 4 L62 36 L96 38 L70 59 L79 93 L50 74 L21 93 L30 59 L4 38 L38 36 Z" fill={c} stroke="#a16207" strokeWidth={5} strokeLinejoin="round" />
  </svg>
);

const Letter: React.FC<{ ch: string; at: number; size: number; color: string; stroke: string }> = ({ ch, at, size, color, stroke }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const p = f < at ? 0 : spring({ frame: f - at, fps, config: { damping: 9, stiffness: 180 } });
  const wob = f >= at ? Math.sin((f - at) / 9) * 3 : 0;
  return (
    <span style={{ display: "inline-block", transform: `translateY(${(1 - p) * 60}px) scale(${p}) rotate(${wob}deg)`, opacity: Math.min(1, p * 3), position: "relative" }}>
      <span style={{ position: "absolute", left: 0, top: 0, color: stroke, WebkitTextStroke: `${size * 0.2}px ${stroke}`, paintOrder: "stroke fill", transform: `translateY(${size * 0.06}px)` }}>{ch}</span>
      <span style={{ position: "relative", color, WebkitTextStroke: `${size * 0.11}px white`, paintOrder: "stroke fill" }}>{ch}</span>
    </span>
  );
};

/* ---------------- the tagline ribbon (under the sign) ---------------- */

const TAG1 = 234, TAG2 = 258; // 3.9 s and 4.3 s (pops in make-intro-audio.py)
const Tagline: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  if (f < TAG1) return null;
  const p1 = spring({ frame: f - TAG1, fps, config: { damping: 10, stiffness: 160 } });
  const p2 = f < TAG2 ? 0 : spring({ frame: f - TAG2, fps, config: { damping: 9, stiffness: 160 } });
  const bob = Math.sin(f / 14) * 4;
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: 940 + bob, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, fontFamily: FONT, fontWeight: 900 }}>
      <div style={{ transform: `scale(${p1}) rotate(-2deg)`, fontSize: 58, color: "white", background: "#7c3aed", borderRadius: 999, padding: "8px 34px", border: "7px solid white", boxShadow: "0 10px 24px rgba(30,27,75,0.3)", whiteSpace: "nowrap" }}>Stories for kids</div>
      <div style={{ transform: `scale(${p2}) rotate(2deg)`, fontSize: 64, color: "#facc15", WebkitTextStroke: "14px #1e1b4b", paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: "0 6px 0 #1e1b4b" }}>Let's have fun and learn!</div>
    </div>
  );
};

/* ---------------- the intro ---------------- */

const KIDS = ["#2563eb", "#16a34a", "#f59e0b", "#9333ea"];

export const Intro: React.FC = () => {
  useFonts();
  const f = useCurrentFrame(); const { fps } = useVideoConfig();

  // 1) watermelon jumps in on an arc, spinning (0-0.6 s), lands with a squash (boing at 0.62 s)
  const LAND = 37, LX = 900;
  const inP = interpolate(f, [0, LAND], [0, 1], clamp);
  let mx = lerp(-260, LX, inP), my = GY - Math.sin(inP * Math.PI) * 420 * (1 - inP * 0.3), rot = lerp(-360, 0, inP);
  const squash = f >= LAND && f < LAND + 22 ? Math.sin(((f - LAND) / 22) * Math.PI) * Math.exp(-(f - LAND) / 14) * 2 : 0;
  // 2) hops to the left when the sign drops (1.4 s), 3) jumps behind the sign and peeks over it (3.4-3.6 s)
  const HOP = 84, LEFT = 290;
  if (f >= HOP) { const t = interpolate(f, [HOP, HOP + 20], [0, 1], clamp); mx = lerp(LX, LEFT, t); my = GY - Math.sin(t * Math.PI) * 160; rot = 0; }
  const PEEK = 204, PEEKX = SX, PEEKY = SY - SH / 2 + 170; // feet hidden behind the sign, face above its top edge
  const peeking = f >= PEEK;
  if (peeking) {
    const t = interpolate(f, [PEEK, PEEK + 16], [0, 1], clamp);
    mx = lerp(LEFT, PEEKX, t); my = lerp(GY, PEEKY, t) - Math.sin(t * Math.PI) * 360;
  }
  const wave = Math.sin(f / 4) * 25;
  const armR = f < LAND ? 150 : peeking ? (f >= 250 ? 160 + wave * 0.3 : 5) : f < HOP ? 140 + wave : 40;
  const armL = f < LAND ? 150 : peeking ? 5 : 30;
  const wink = (f >= 60 && f < 74) || f >= 262;
  const breathe = Math.sin(f / 12) * 0.015;

  // sign drops from the top (1.4 s) and lands with a thud (1.8 s)
  const DROP = 84, THUD = 108;
  const sp = f < DROP ? 0 : spring({ frame: f - DROP, fps, config: { damping: 11, stiffness: 120 } });
  const signY = lerp(-1150, 0, sp);
  const shake = f >= THUD && f < THUD + 14 ? Math.sin((f - THUD) * 2.4) * (14 - (f - THUD)) : 0;

  // ending: gentle push-in, then a white flash into the story
  const zoom = interpolate(f, [300, INTRO_FRAMES], [1, 1.08], clamp);
  const white = interpolate(f, [INTRO_FRAMES - 18, INTRO_FRAMES - 2], [0, 1], clamp);

  const melon = <Melon x={mx} y={my} s={peeking ? 1.25 : 1.2} rot={rot} squash={squash} armL={armL} armR={armR} wink={wink} thumb={f >= 250} look={peeking ? [0, 0.2] : [0.6, 0]} legs={!peeking || f < PEEK + 6} />;

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#7dd3fc" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom + breathe * 0})`, transformOrigin: "960px 560px" }}>
        <Scenery />
        {/* melon behind the sign once it peeks; in front of the scene before */}
        {peeking && melon}
        <div style={{ ...FULL, transform: `translate(${shake}px, ${signY}px)` }}>
          {/* the sign's posts */}
          <svg width={W} height={H} style={FULL}>
            {[-1, 1].map((sd) => <rect key={sd} x={SX + sd * 340 - 22} y={SY + SH / 2 - 10} width={44} height={GY - SY - SH / 2 + 40} fill="#92400e" stroke="#78350f" strokeWidth={6} />)}
          </svg>
          <Board />
          <div style={{ position: "absolute", left: SX - SW / 2, top: SY - SH / 2 + 26, width: SW, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 1, letterSpacing: -2 }}>
            {"Watermelon".split("").map((ch, i) => <Letter key={i} ch={ch} at={120 + Math.round(i * 4.2)} size={150} color="#ef4444" stroke="#7f1d1d" />)}
          </div>
          <div style={{ position: "absolute", left: SX - SW / 2, top: SY - SH / 2 + 180, width: SW, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 200, lineHeight: 1 }}>
            {"Kids".split("").map((ch, i) => <Letter key={i} ch={ch} at={171 + Math.round(i * 7.2)} size={200} color={KIDS[i]} stroke="#1e1b4b" />)}
          </div>
          {[[SX - SW / 2 + 90, SY + 110, 0.9, "#facc15"], [SX + SW / 2 - 90, SY + 110, 0.9, "#facc15"]].map(([x, y, s, c], i) => {
            const p = f < 190 ? 0 : spring({ frame: f - 190 - i * 5, fps, config: { damping: 8 } });
            return <Star key={i} x={x as number} y={y as number} s={(s as number) * p} c={c as string} rot={f * 2} />;
          })}
          {/* flowers at the foot of the sign */}
          <svg width={W} height={H} style={FULL}>
            {[[SX - 470, SY + 210, "#f472b6"], [SX - 410, SY + 225, "#fde047"], [SX - 350, SY + 215, "#a78bfa"], [SX + 360, SY + 215, "#fb7185"], [SX + 420, SY + 228, "#fde047"], [SX + 480, SY + 212, "#f472b6"]]
              .map(([x, y, c], i) => <Flower key={i} x={x as number} y={y as number} c={c as string} s={1.2} />)}
          </svg>
        </div>
        {!peeking && melon}
        {/* when peeking, the gloves hold the top edge of the sign */}
        {peeking && <svg width={W} height={H} style={FULL}>
          {(f < 250 ? [-1, 1] : [-1]).map((sd) => <g key={sd} transform={`translate(${SX + sd * 195} ${SY - SH / 2 + 4})`}>
            <circle r={34} fill="white" stroke="#334155" strokeWidth={5} />
            {[-18, 0, 18].map((d) => <ellipse key={d} cx={d} cy={-10} rx={10} ry={15} fill="white" stroke="#334155" strokeWidth={4} />)}
          </g>)}
        </svg>}
        {/* sparkle burst + heart when it peeks */}
        {f >= PEEK + 10 && Array.from({ length: 10 }, (_, i) => {
          const t = interpolate(f, [PEEK + 10, PEEK + 50], [0, 1], clamp), a = (i / 10) * Math.PI * 2;
          return <Star key={i} x={SX + Math.cos(a) * (200 + 480 * t)} y={SY - 160 + Math.sin(a) * (120 + 300 * t)} s={0.5 * (1 - t * 0.6)} c={["#facc15", "#f472b6", "#60a5fa", "#a3e635"][i % 4]} rot={f * 4 + i * 30} />;
        })}
        {f >= 240 && (() => {
          const p = spring({ frame: f - 240, fps, config: { damping: 7 } });
          return <svg style={{ position: "absolute", left: 1440, top: 150, overflow: "visible", transform: `scale(${p}) rotate(${Math.sin(f / 10) * 8}deg)` }} width={150} height={140} viewBox="0 0 100 90">
            <path d="M50 86 C10 58 0 36 8 20 C18 0 42 2 50 20 C58 2 82 0 92 20 C100 36 90 58 50 86 Z" fill="#f472b6" stroke="white" strokeWidth={6} />
          </svg>;
        })()}
      </AbsoluteFill>
      <Tagline />
      <AbsoluteFill style={{ background: "white", opacity: white }} />
      <Audio src={staticFile("intro/intro-music.wav")} />
    </AbsoluteFill>
  );
};
