// e23: Fizz and the Honey Pot Dream  (9:16 Short, daily run 2026-12-22; the long version is x07)
// PANCHATANTRA SERIES #2: "The Brahmin's Dream" (castles in the air), kid-safe. Hook (Wish): "One pot of honey... and I'll be
// a famous baker!" Bobo gives Fizz honey; Fizz puts it on the shelf above his bed and dreams: seeds, berry bushes, a hundred
// pies, everyone wants one, the biggest bakery on Hoppleberry Hill ... and his famous happy KICK. In real life the kick bumps
// the wall, the pot tips: honey all over Fizz (nobody hurt). "My bakery? My pies? My honey!" A little honey is left, he
// giggles, and next morning bakes one little honey cake to share. Lesson: dream big, but take care of what you have today.
// Style: storybook chapters (progress bar + chapter labels; art kept below y=220).
// Places: Fizz's den at sunset and by lamplight at night, the pastel dream world, the garden on a bright morning. Props from x07.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e23.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Shake, Show, Pop, Mark, Bush, ease, GROUND } from "../kit";
import type { Mood, Pose } from "../kit";
import { HoneyPot, Pie, PieStack, SeedBag, Bakery, HoneyCake, KickLeg, Pour, CloudFloor, Twinkles, DreamEdge, Zzz, Over, CapArt, HoneyArt } from "./x07";
import type { P, Who } from "./x07";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const G = GROUND, W = 1080, H = 1920;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/* ---------- characters ---------- */
const Fizz: React.FC<Who & { cap?: boolean; honey?: number }> = ({ cap, honey = 0, ...p }) => {
  const x = p.x ?? 540, y = p.y ?? G, size = p.size ?? 0.8, face = p.face ?? "right";
  return <>
    <Character id="fizz" x={x} y={y} size={size} {...p} />
    {(cap || honey > 0) && <Over x={x} y={y} size={size} face={face}>{honey > 0 && <HoneyArt parts={honey} />}{cap && <CapArt />}</Over>}
  </>;
};
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={300} y={G} size={0.8} {...p} />;

/* ---------- the places (9:16) ---------- */
type Tm = "sunset" | "night" | "morning";
const WALL: Record<Tm, string> = { sunset: "linear-gradient(180deg, #fdba74 0%, #fed7aa 100%)", night: "linear-gradient(180deg, #5b4a8b 0%, #7c6aa6 100%)", morning: "linear-gradient(180deg, #fef3c7 0%, #fde68a 100%)" };
const VIEW: Record<Tm, string> = { sunset: "linear-gradient(180deg, #7c3aed 0%, #ec4899 40%, #fb923c 100%)", night: "linear-gradient(180deg, #1e1b4b 0%, #4338ca 100%)", morning: "linear-gradient(180deg, #60a5fa 0%, #fef9c3 100%)" };
const SHX = 500, SHY = 700;               // the shelf: the pot stands at (SHX, SHY)
const BED = { x1: 200, x2: 1000, top: 1060 };
const FBX = 800, FBY = 1185, FBS = 0.66;  // Fizz in bed (face left)

/** Inside Fizz's den (9:16): round window, lantern, bed with the shelf above. shake = the shelf shakes. */
const Den9: React.FC<{ time?: Tm; shake?: number; bed?: boolean }> = ({ time = "night", shake = 0, bed = true }) => {
  const f = useCurrentFrame(); const sh = shake > 0 ? Math.sin(f * 2.4) * 8 * shake : 0;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: WALL[time] }} />
    <div style={{ position: "absolute", left: 230 - 115, top: 420 - 115, width: 230, height: 230, borderRadius: "50%", overflow: "hidden", border: "16px solid #92400e", boxSizing: "border-box", background: VIEW[time] }}>
      {time === "night" ? <><div style={{ position: "absolute", left: 40, top: 36, width: 56, height: 56, borderRadius: "50%", background: "#fef9c3", boxShadow: "16px -6px 0 0 #312e81 inset" }} /><div style={{ position: "absolute", left: 130, top: 60, fontSize: 36, color: "#fef9c3", opacity: 0.6 + 0.4 * Math.sin(f / 10) }}>★</div></>
        : <div style={{ position: "absolute", left: 110, top: time === "morning" ? 30 : 100, width: 64, height: 64, borderRadius: "50%", background: time === "morning" ? "#fde047" : "#fdba74" }} />}
      <div style={{ position: "absolute", left: 0, top: 140, width: 240, height: 100, background: time === "night" ? "#1e3a2f" : "#65a30d" }} />
    </div>
    <svg width={W} height={H} style={FULL}>
      <line x1={230} y1={320} x2={230} y2={520} stroke="#92400e" strokeWidth={10} /><line x1={130} y1={420} x2={330} y2={420} stroke="#92400e" strokeWidth={10} />
      <rect x={0} y={1210} width={W} height={710} fill="#b7793f" />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={i * 220} y1={1210} x2={i * 220 - 60} y2={1400} stroke="#92582a" strokeWidth={5} />)}
      <line x1={0} y1={1212} x2={W} y2={1212} stroke="#7c4a1e" strokeWidth={8} />
      {/* lamp table */}
      <rect x={820} y={560} width={150} height={20} rx={8} fill="#92400e" /><rect x={836} y={578} width={14} height={40} fill="#78350f" /><rect x={940} y={578} width={14} height={40} fill="#78350f" />
    </svg>
    {time === "night" && <div style={{ position: "absolute", left: 895 - 200, top: 500 - 200, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,240,138,0.55) 0%, rgba(254,240,138,0) 70%)" }} />}
    <Icon name="lantern" x={895} y={505} size={100} color="#f59e0b" />
    {bed && <svg width={W} height={H} style={FULL}>
      <rect x={BED.x2 - 60} y={880} width={70} height={370} rx={20} fill="#a16207" stroke="#713f12" strokeWidth={8} />
      <rect x={BED.x1 - 20} y={1000} width={56} height={250} rx={18} fill="#a16207" stroke="#713f12" strokeWidth={8} />
      <rect x={BED.x1} y={BED.top} width={BED.x2 - BED.x1 - 40} height={80} rx={20} fill="#f8fafc" stroke="#94a3b8" strokeWidth={6} />
      <rect x={BED.x1 + 10} y={BED.top + 70} width={BED.x2 - BED.x1 - 60} height={60} fill="#a16207" stroke="#713f12" strokeWidth={6} />
      <ellipse cx={870} cy={1030} rx={100} ry={46} fill="white" stroke="#cbd5e1" strokeWidth={6} />
    </svg>}
    <div style={{ ...FULL, transform: `translate(${sh}px, ${Math.abs(sh) * 0.3}px)` }}>
      <svg width={W} height={H} style={FULL}>
        <rect x={SHX - 140} y={SHY} width={280} height={22} rx={6} fill="#b45309" stroke="#78350f" strokeWidth={6} />
        {[-100, 100].map((dx) => <path key={dx} d={`M${SHX + dx} ${SHY + 22} v40 l-24 -40`} fill="#92400e" stroke="#78350f" strokeWidth={5} />)}
      </svg>
    </div>
  </AbsoluteFill>;
};

/** Fizz in bed (9:16). */
type BedOpts = { mood?: Mood; look?: P; arms?: [number, number]; pose?: Pose; honey?: number; tongue?: boolean; kick?: number; pot?: { tip?: number; cloth?: number; glow?: number; drip?: boolean; level?: number } | false; pour?: number; sticky?: number; zzz?: number; wob?: number; hop?: number };
const InBed9: React.FC<BedOpts> = ({ mood = "happy", look = [-0.3, 0], arms = [40, 60], pose, honey = 0, tongue, kick = 0, pot = {}, pour = 0, sticky = 0, zzz, wob = 0, hop = 0 }) => {
  const f = useCurrentFrame(); const w = wob > 0 ? Math.sin(f / 2) * 12 * wob : 0; const hy = hop ? -Math.abs(Math.sin(hop * Math.PI)) * 40 : 0;
  return <>
    {pot && <div style={{ ...FULL, transform: `rotate(${w}deg)`, transformOrigin: `${SHX}px ${SHY}px` }}><HoneyPot x={SHX} y={SHY + 2} s={0.85} tip={pot.tip ?? 0} cloth={pot.cloth ?? 1} glow={pot.glow ?? 0} drip={pot.drip} level={pot.level ?? 1} /></div>}
    <Pour x1={SHX + 76} y1={SHY - 66} x2={FBX - 40} y2={800} p={pour} />
    <KickLeg bx={420} by={BED.top + 30} p={kick} lean={4} s={1.0} />
    <div style={{ ...FULL, transform: `translateY(${hy}px)` }}>
      <Character id="fizz" x={FBX} y={FBY} size={FBS} face="left" mood={mood} look={look} arms={arms} pose={pose} />
      <Over x={FBX} y={FBY} size={FBS} face="left">{honey > 0 && <HoneyArt parts={Math.min(2, honey)} />}{tongue && <path d="M92 132 Q100 112 108 132 Z" fill="#fb7185" stroke="#9f1239" strokeWidth={2.5} />}<CapArt /></Over>
    </div>
    <svg width={W} height={H} style={FULL}>
      <path d={`M${BED.x1 + 10} ${BED.top - 6} Q${(BED.x1 + BED.x2) / 2} ${BED.top - 30} ${BED.x2 - 70} ${BED.top - 6} L${BED.x2 - 60} ${BED.top + 110} H${BED.x1 + 4} Z`} fill="#f9a8d4" stroke="#be185d" strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={BED.x1 + 24 + i * 104} y={BED.top + 4 + (i % 2) * 44} width={86} height={40} rx={8} fill="#fde68a" opacity={0.9} />)}
      <rect x={BED.x1 + 10} y={BED.top + 70} width={BED.x2 - BED.x1 - 60} height={60} fill="#a16207" stroke="#713f12" strokeWidth={6} />
      {honey >= 3 && <path d={`M${FBX + 20} ${BED.top - 8} q30 -10 60 0 q-6 30 -20 36 q-6 -14 -14 -10 q-6 22 -18 20 q-6 -20 -8 -46 Z`} fill="#f59e0b" stroke="#b45309" strokeWidth={3} />}
      {sticky > 0 && [[330, 1070], [520, 1080], [640, 1062]].map(([sx, sy], i) => <ellipse key={i} cx={sx} cy={sy} rx={44 * sticky} ry={14 * sticky} fill="#f59e0b" stroke="#b45309" strokeWidth={3} />)}
    </svg>
    {zzz !== undefined && <Zzz x={FBX - 170} y={760} at={zzz} />}
  </>;
};

/** The pastel dream world (9:16). */
const Dream9: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <div style={{ ...FULL, background: "linear-gradient(180deg, #a78bfa 0%, #f0abfc 45%, #fbcfe8 75%, #fde68a 100%)" }} />
    <div style={{ position: "absolute", left: 0, top: 220 }}><Twinkles w={W} h={700} n={16} /></div>
    <div style={{ position: "absolute", left: 800, top: 260, width: 140, height: 140, borderRadius: "50%", background: "#fef9c3", boxShadow: "36px -14px 0 0 #c4b5fd inset, 0 0 60px 20px rgba(254,249,195,0.5)" }} />
    <CloudFloor y={G - 10} w={W} n={6} drift={0.3 + 0 * f} />
    {children}
    <DreamEdge w={W} h={1400} />
  </AbsoluteFill>;
};
const DreamFizz: React.FC<Who & { rot?: number }> = ({ rot = 0, ...p }) => {
  const x = p.x ?? 270, size = p.size ?? 0.66;
  return <div style={{ ...FULL, transform: `rotate(${rot}deg)`, transformOrigin: `${x}px ${G}px` }}>
    <Character id="fizz" x={x} y={G} size={size} {...p} />
    <Over x={x} y={G} size={size} face={p.face ?? "right"}><CapArt /></Over>
  </div>;
};

/** A dream cloud bubble (picture inside). */
const Cloud: React.FC<{ x: number; y: number; w: number; h: number; at?: number; tail?: P; children: React.ReactNode }> = ({ x, y, w, h, at = 0, tail, children }) => {
  const f = useCurrentFrame(); if (f < at) return null; const p = clamp01((f - at) / 10);
  return <div style={{ ...FULL, opacity: p }}>
    {tail && [0, 1].map((k) => <div key={k} style={{ position: "absolute", left: tail[0] + (x - tail[0]) * (0.25 + k * 0.3) - (20 - k * 5), top: tail[1] + (y + h / 2 - tail[1]) * (0.25 + k * 0.3) - (20 - k * 5), width: 40 - k * 10, height: 40 - k * 10, borderRadius: "50%", background: "white" }} />)}
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: "50%", overflow: "hidden", border: "10px solid white", background: "linear-gradient(180deg, #a78bfa 0%, #f0abfc 55%, #fde68a 100%)", transform: `scale(${0.7 + 0.3 * p})` }}>
      <div style={{ position: "relative", width: w, height: h }}>{children}</div>
    </div>
  </div>;
};

/** Outside on a bright morning (9:16): Fizz's round den with the red door, a garden table. */
const Morning9: React.FC = () => (
  <AbsoluteFill>
    <div style={{ ...FULL, background: "linear-gradient(180deg, #60a5fa 0%, #93c5fd 45%, #fef9c3 75%)" }} />
    <div style={{ position: "absolute", left: 800, top: 280, width: 170, height: 170, borderRadius: "50%", background: "radial-gradient(circle, #fffbeb 0%, #fde047 70%)", boxShadow: "0 0 80px 36px rgba(254,240,138,0.6)" }} />
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 ${G - 250} Q300 ${G - 360} 600 ${G - 280} Q860 ${G - 340} 1130 ${G - 270} V${H} H-50 Z`} fill="#86c07a" />
      <path d={`M-50 ${G - 190} Q540 ${G - 240} 1130 ${G - 190} V${H} H-50 Z`} fill="#65b35f" />
      <path d={`M-60 ${G + 6} Q-60 ${G - 520} 300 ${G - 540} Q520 ${G - 520} 540 ${G + 6} Z`} fill="#4ade80" stroke="#15803d" strokeWidth={8} />
      <path d={`M150 ${G + 4} V${G - 170} A75 75 0 0 1 300 ${G - 170} V${G + 4} Z`} fill="#dc2626" stroke="#7f1d1d" strokeWidth={8} />
      <circle cx={275} cy={G - 110} r={10} fill="#fde047" />
      <circle cx={420} cy={G - 330} r={46} fill="#bae6fd" stroke="#7c2d12" strokeWidth={9} />
      {Array.from({ length: 14 }, (_, i) => { const gx = rnd(i + 5) * W, gy = G - 10 + rnd(i + 50) * 100; return <path key={i} d={`M${gx - 9} ${gy} l5 -18 l5 13 l5 -16 l5 21`} fill="#22c55e" stroke="#15803d" strokeWidth={2} />; })}
      <ellipse cx={700} cy={G - 170} rx={230} ry={34} fill="#b45309" stroke="#78350f" strokeWidth={7} />
      <rect x={560} y={G - 160} width={22} height={170} fill="#78350f" /><rect x={820} y={G - 160} width={22} height={170} fill="#78350f" />
    </svg>
  </AbsoluteFill>
);

/** The opening picture (also the last scene, for the loop): Fizz in his den at sunset holding the honey pot, dreaming. */
const Opening: React.FC<{ children?: React.ReactNode; bobo?: boolean; dreamAt?: number }> = ({ children, bobo, dreamAt = 0 }) => {
  const { sec } = useLine();
  return <>
    <Den9 time="sunset" bed={false} />
    <Fizz x={bobo ? 700 : 560} size={0.86} mood="excited" pose="hold" arms={[50, 50]} look={[0, -0.2]} face={bobo ? "left" : "right"} />
    <HoneyPot x={bobo ? 690 : 568} y={G - 80} s={0.9} glow={0.6} />
    {bobo && <Bobo x={300} size={0.82} mood="excited" pose="open" look={[1, -0.2]} />}
    <Cloud x={540} y={440} w={560} h={360} at={Math.max(dreamAt, sec(0.02))} tail={[bobo ? 700 : 560, 650]}>
      <Bakery x={280} y={350} s={0.42} /><Twinkles w={560} h={180} n={6} />
    </Cloud>
    {children}
  </>;
};

/* ---------- scenes ---------- */

// 0  Fizz: "One pot of honey... and I'll be a famous baker!"  (hook: Wish)
const S0 = () => { const { at, sec } = useLine(); return (
  <Opening dreamAt={at("baker")}>
    <Txt x={540} y={300} size={86} bg="#2563eb" rotate={-3} at={sec(0.05)}>One pot of honey...</Txt>
    <Pop at={at("famous")}><Txt x={540} y={1290} size={80} bg="#db2777" rotate={2}>A famous baker!</Txt></Pop>
  </Opening>
); };

// 1  Bobo: "That's Fizz, dreaming big in a Panchatantra tale!"
const S1 = () => { const { at } = useLine(); return <>
  <Den9 time="sunset" bed={false} />
  <Bobo x={290} size={0.86} mood="excited" pose="point" look={[1, -0.3]} jump={at("fizz")} />
  <Fizz x={790} size={0.72} mood="happy" pose="wave" look={[-0.5, 0]} face="left" at={at("fizz")} />
  <Pop at={at("fizz")}><Txt x={790} y={640} size={100} color="#fb923c" stroke rotate={-3}>Fizz!</Txt></Pop>
  <Pop at={at("panchatantra")}><Txt x={540} y={330} size={80} bg="#b45309" rotate={2}>A Panchatantra tale</Txt></Pop>
  <Sparkles x={540} y={330} at={at("panchatantra")} spread={300} />
</>; };

// 2  "Bobo gave Fizz some honey. Fizz put it above his bed."
const S2 = () => { const { at, frame } = useLine(); const ab = at("above"); const mv = ease(frame, ab, 36); return frame < at("fizz", 2) ? <>
  <Den9 time="sunset" bed={false} />
  <Bobo x={300} size={0.8} mood="happy" pose="hold" arms={[50, 50]} look={[1, 0]} />
  <Fizz x={780} size={0.76} mood="excited" look={[-1, 0.3]} face="left" />
  <HoneyPot x={mix(320, 760, ease(frame, at("gave"), 30))} y={G - 70} s={0.8} glow={0.5} />
  <Pop at={at("honey")}><Txt x={540} y={330} size={86} bg="#d97706" rotate={-3}>Some honey!</Txt></Pop>
</> : <>
  <Den9 time="sunset" />
  <Fizz x={SHX - 160} size={0.76} mood="happy" pose="cheer" look={[0.4, -1]} />
  <HoneyPot x={mix(SHX - 140, SHX, mv)} y={mix(860, SHY + 2, mv)} s={0.85} />
  <Pop at={ab}><Txt x={700} y={330} size={84} bg="#7c3aed" rotate={3}>Above his bed</Txt></Pop>
</>; };

// 3  "That night, Fizz began to dream."
const S3 = () => { const { at, frame, dur } = useLine(); const d = at("dream"); const g = ease(frame, d, dur - d); return <>
  <Den9 time="night" />
  <InBed9 mood="sleepy" zzz={0} />
  <Pop at={at("night")}><Txt x={540} y={300} size={90} bg="#312e81" rotate={-3}>That night...</Txt></Pop>
  {frame >= d && <div style={{ position: "absolute", left: 540 - 160 - 500 * g, top: 640 - 100 - 600 * g, width: 320 + 1000 * g, height: 200 + 1200 * g, borderRadius: "50%", overflow: "hidden", border: "10px solid white", background: "linear-gradient(180deg, #a78bfa 0%, #f0abfc 50%, #fde68a 100%)", opacity: clamp01((frame - d) / 8) }}>
    <Twinkles w={1400} h={1400} n={20} />
  </div>}
  <Pop at={d}><Txt x={540} y={460} size={96} color="#f0abfc" stroke rotate={3}>Dream time!</Txt></Pop>
</>; };

// 4  Fizz: "I'll trade my honey for seeds, and grow berry bushes!"
const S4 = () => { const { at, frame } = useLine(); const sd = at("seeds"), gr = at("grow"); return <>
  <Dream9>
    <DreamFizz mood="excited" pose="point" look={[1, -0.2]} />
    {frame < sd && <HoneyPot x={mix(480, 760, ease(frame, at("trade"), 30))} y={G} s={0.85} glow={0.4} />}
    {frame >= sd && frame < gr && <Pop at={sd}><SeedBag x={760} y={G + 10} s={1.0} /></Pop>}
    {frame >= gr && [0, 1, 2, 3].map((i) => <Pop key={i} at={gr + i * 6}><Bush x={i % 2 ? 840 : 640} y={i < 2 ? G - 60 : G + 40} scale={0.62} berries="#dc2626" /></Pop>)}
  </Dream9>
  <Pop at={sd}><Txt x={540} y={340} size={84} bg="#a16207" rotate={-3}>Seeds!</Txt></Pop>
  <Pop at={at("bushes")}><Txt x={600} y={500} size={80} color="#fca5a5" stroke rotate={3}>Berry bushes!</Txt></Pop>
</>; };

// 5  Fizz: "I'll bake a hundred berry pies! Everyone will want one!"
const S5 = () => { const { at, frame } = useLine(); const n = 1 + ease(frame, at("hundred"), 40) * 5; const e = at("everyone"); return <>
  <Dream9>
    <DreamFizz x={170} size={0.56} mood="excited" pose="cheer" look={[1, -0.4]} />
    <PieStack x={420} y={G} s={0.8} n={n} />
    <PieStack x={610} y={G} s={0.8} n={Math.max(0, n - 2)} />
    {["pip", "mimi", "rocky"].map((id, i) => <Character key={id} id={id} x={760 + (i % 2) * 140} y={G - (i === 1 ? 0 : 0)} size={0.46} mood="excited" pose="cheer" face="left" look={[-1, -0.2]} at={e + i * 6} />)}
    <Hearts x={820} y={900} at={at("want")} count={4} />
  </Dream9>
  <Pop at={at("hundred")}><Txt x={540} y={330} size={90} bg="#ea580c" rotate={-3}>100 pies!</Txt></Pop>
  <Pop at={e}><Txt x={600} y={490} size={74} bg="#db2777" rotate={3}>Everyone wants one!</Txt></Pop>
</>; };

// 6  Fizz: "Then I'll open the biggest bakery on Hoppleberry Hill!"
const S6 = () => { const { at, frame } = useLine(); const g = ease(frame, at("biggest"), 40); const bell = frame >= at("hill") ? Math.sin(frame / 4) * 20 : 0; return <>
  <Dream9>
    <Bakery x={680} y={G} s={0.9} grow={g} bell={bell} sign={ease(frame, at("bakery"), 16)} />
    <DreamFizz x={230} size={0.6} mood="excited" pose="cheer" look={[1, -0.6]} jump={at("biggest")} />
    <Sparkles x={680} y={800} at={at("bakery")} spread={320} color="#fde047" />
  </Dream9>
  <Pop at={at("biggest")}><Txt x={540} y={320} size={84} bg="#7c3aed" rotate={-3}>The biggest bakery!</Txt></Pop>
</>; };

// 7  Fizz: "And I'll do my famous happy kick!"
const S7 = () => { const { at, frame } = useLine(); const k = at("kick"); const kp = ease(frame, k - 8, 10); return <>
  <Dream9>
    <Bakery x={820} y={G} s={0.55} />
    <KickLeg bx={420} by={G - 130} p={kp} lean={70} s={0.95} />
    <DreamFizz x={400} size={0.72} mood="excited" pose="cheer" look={[1, -0.5]} rot={frame < k - 8 ? Math.sin(frame / 6) * 10 : -kp * 14} />
  </Dream9>
  <Pop at={at("happy")}><Txt x={540} y={320} size={84} bg="#db2777" rotate={-3}>Happy dance!</Txt></Pop>
  <Show at={k}><Shake at={k} dur={14}><Txt x={760} y={520} size={120} color="#fde047" stroke rotate={4}>KICK!</Txt></Shake></Show>
</>; };

// 8  "Kick! His foot bumped the wall. Wobble, wobble..."
const S8 = () => { const { at, frame } = useLine(); const k = at("kick"), b = at("bumped"), w1 = at("wobble"); return <>
  <Den9 time="night" shake={frame >= b && frame < b + 24 ? 1 : 0} />
  <InBed9 mood="sleepy" look={[0, 0]} kick={ease(frame, k, 8)} wob={frame >= w1 ? 1.2 : frame >= b ? 0.4 : 0} />
  <Show at={k}><Shake at={k} dur={14}><Txt x={300} y={330} size={110} color="#fde047" stroke rotate={-4}>KICK!</Txt></Shake></Show>
  <Show at={b}><Shake at={b} dur={14}><Txt x={790} y={330} size={96} color="#fde047" stroke rotate={4}>BUMP!</Txt></Shake></Show>
  <Pop at={w1}><Txt x={540} y={480} size={80} bg="#b45309" rotate={-2}>Wobble, wobble...</Txt></Pop>
</>; };

// 9  "Splat! The pot tipped over. Honey dripped all over Fizz!"
const S9 = () => { const { at, frame } = useLine(); const sp = at("splat"), tp = at("tipped"), dr = at("dripped");
  const tip = frame >= tp ? ease(frame, tp, 14) * 100 : 0; return <>
  <Den9 time="night" />
  <InBed9 mood={frame >= dr ? "surprised" : "sleepy"} look={[0, -0.6]} pot={{ tip, cloth: frame >= tp ? 0 : 1, drip: frame >= tp }} pour={frame >= tp ? ease(frame, tp + 6, 14) : 0} honey={frame >= dr ? 3 : 0} />
  <Show at={sp}><Shake at={sp} dur={16}><Txt x={540} y={320} size={130} color="#fbbf24" stroke rotate={-3}>SPLAT!</Txt></Shake></Show>
  <Pop at={at("all")}><Txt x={300} y={520} size={74} bg="#d97706" rotate={3}>Sticky!</Txt></Pop>
</>; };

// 10  Fizz: "Huh? My bakery? My pies? My honey!"
const S10 = () => { const { at, frame } = useLine(); const b = at("bakery"), p = at("pies"), h = at("honey"); return <>
  <Den9 time="night" />
  <InBed9 mood="surprised" look={[Math.sin(frame / 14) * 0.9, -0.2]} arms={[120, 120]} pot={{ tip: 100, cloth: 0 }} honey={3} sticky={1} />
  <Pop at={at("huh")}><Txt x={300} y={300} size={96} bg="#7c3aed" rotate={-3}>Huh?</Txt></Pop>
  <Pop at={b}><Bakery x={240} y={980} s={0.28} /></Pop><Mark kind="cross" x={240} y={880} size={150} at={b + 8} />
  <Pop at={p}><Pie x={700} y={520} s={0.7} /></Pop><Mark kind="cross" x={700} y={470} size={140} at={p + 8} />
  <Pop at={h}><Txt x={760} y={300} size={86} color="#fbbf24" stroke rotate={3}>My honey!</Txt></Pop>
</>; };

// 11  Fizz: "I was so busy dreaming, I forgot to take care of my honey."
const S11 = () => { const { at } = useLine(); return <>
  <Den9 time="night" />
  <InBed9 mood="sad" look={[-0.6, -1]} pot={{ tip: 100, cloth: 0, glow: 0.4 }} honey={3} sticky={1} />
  <Cloud x={300} y={440} w={380} h={260} at={at("dreaming")} tail={[640, 760]}><Bakery x={190} y={250} s={0.3} sign={0} /></Cloud>
  <Pop at={at("forgot")}><Txt x={700} y={300} size={84} bg="#475569" rotate={3}>I forgot...</Txt></Pop>
  <Pop at={at("care")}><Txt x={540} y={1320} size={72} bg="#d97706" rotate={-2}>Take care of it!</Txt></Pop>
</>; };

// 12  "A little honey was left. Fizz giggled."
const S12 = () => { const { at, frame } = useLine(); const g = at("giggled"); return <>
  <Den9 time="night" />
  <InBed9 mood={frame >= g ? "excited" : "happy"} look={[-0.3, 0.4]} arms={frame >= g ? [130, 130] : [40, 60]} pot={{ tip: 100, cloth: 0 }} honey={3} sticky={1} tongue={frame >= at("left") && frame < g} hop={frame >= g ? ((frame - g) % 24) / 24 : 0} />
  <Pop at={at("little")}><div style={{ position: "absolute", left: 120, top: 260, width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, #ede9fe 0%, #ddd6fe 100%)", border: "10px solid white", overflow: "hidden" }}><HoneyPot x={180} y={330} s={1.15} cloth={0} level={0.3} glow={0.8} /></div></Pop>
  <Pop at={at("left")}><Txt x={300} y={700} size={70} bg="#d97706" rotate={-2}>A little left!</Txt></Pop>
  <Pop at={g}><Txt x={760} y={330} size={96} color="#fde047" stroke rotate={3}>Hee hee!</Txt></Pop>
</>; };

// 13  "Next morning, Fizz baked a little honey cake to share."
const S13 = () => { const { at, frame } = useLine(); return <>
  <Morning9 />
  <Pop at={at("cake")}><HoneyCake x={700} y={G - 178} s={0.9} /></Pop>
  <Fizz x={930} size={0.62} mood="excited" pose="cheer" look={[-1, 0.3]} face="left" />
  <Bobo x={180} size={0.66} mood="happy" look={[1, -0.2]} at={at("share")} />
  <Character id="pip" x={420} y={G} size={0.6} mood="excited" look={[1, -0.2]} at={at("share") + 6} />
  <Pop at={at("morning")}><Txt x={540} y={320} size={86} bg="#0284c7" rotate={-3}>Next morning</Txt></Pop>
  <Pop at={at("share")}><Txt x={540} y={480} size={80} bg="#16a34a" rotate={3}>To share!</Txt></Pop>
  {frame >= at("share") && <Hearts x={600} y={800} at={at("share")} count={4} />}
</>; };

// 14  Bobo: "Dream big, but take care of what you have today!"  (the lesson)
const S14 = () => { const { at } = useLine(); return <>
  <Morning9 />
  <HoneyCake x={700} y={G - 178} s={0.9} />
  <Bobo x={300} size={0.86} mood="excited" pose="cheer" look={[0.4, -0.2]} jump={at("big")} />
  <Fizz x={930} size={0.62} mood="happy" look={[-1, 0]} face="left" />
  <Txt x={540} y={300} size={90} bg="#7c3aed" rotate={-2} at={at("dream")}>Dream big!</Txt>
  <Pop at={at("care")}><Txt x={540} y={450} size={76} bg="#db2777" rotate={2}>Take care of</Txt></Pop>
  <Pop at={at("today")}><Txt x={540} y={600} size={100} color="#fde047" stroke rotate={-2}>TODAY!</Txt></Pop>
  <Sparkles x={540} y={500} at={at("today")} spread={360} count={9} />
</>; };

// 15  Bobo: "Little explorers, what would YOU do with a pot of honey?"  (back to the opening, for the loop)
const S15 = () => { const { at } = useLine(); return (
  <Opening bobo>
    <Pop at={at("you")}><Txt x={540} y={300} size={96} bg="#7c3aed" rotate={-3}>And YOU?</Txt></Pop>
    <Pop at={at("honey")}><Txt x={540} y={1290} size={66} bg="#2563eb" rotate={2}>What would you do?</Txt></Pop>
  </Opening>
); };

/* ---------- cover art (no text): Fizz BIG and sleepy-happy in his nightcap, hugging the honey pot; his dream bakery in a cloud above ---------- */
const CoverArt: React.FC = () => <>
  <Den9 time="night" bed={false} />
  <Cloud x={540} y={400} w={820} h={420} at={-20} tail={[560, 650]}><Bakery x={410} y={400} s={0.5} /><PieStack x={150} y={390} s={0.5} n={4} /><PieStack x={680} y={390} s={0.5} n={3} /><Twinkles w={820} h={180} n={8} /></Cloud>
  <Fizz x={540} size={0.95} mood="excited" pose="hold" arms={[50, 50]} look={[0.2, -0.6]} cap />
  <HoneyPot x={548} y={G - 50} s={1.05} glow={0.8} />
  <Sparkles x={548} y={G - 200} spread={220} color="#fde047" count={8} />
</>;

export default episode({
  id: "e23",
  timing,
  world: "story",
  accent: "#f59e0b",
  flags: { progress: true, chapters: true },
  chapters: [{ from: 0, title: "A pot of honey" }, { from: 3, title: "The big dream" }, { from: 8, title: "Splat!" }, { from: 13, title: "Today" }],
  thumb: { art: CoverArt, title: "Fizz's honey dream", sub: "What happens next?", color: "#fbbf24" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
