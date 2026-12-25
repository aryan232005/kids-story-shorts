// e26: Bandu and the Crocodile  (9:16 Short, daily run 2026-12-25; the long version is x10)
// PANCHATANTRA SERIES #5: "The Monkey and the Crocodile", kid-safe. Hook (Question): "What would YOU do, stuck on a crocodile's back?"
// Bandu the monkey shares sweet jamun berries with his friend Magru the crocodile. Magru invites him to his island, and in the
// middle of the river grins a greedy grin: "Now you'll pick berries for me, every single day!" Bandu feels scared, takes a big,
// slow breath and thinks: "My best golden berries are back in my tree!" Magru swims back, Bandu leaps up his tree: "Real
// friends don't trick each other." Magru says sorry; Bandu: "You only had to ask! Let's share." Lesson: when you feel scared,
// take a breath and think. Style: storybook chapters (progress bar + chapter labels; art kept below y=220).
// Places: the jamun tree by the sparkly river (morning) and the middle of the river. Props from x10.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e26.json";
import { episode, useLine, Character, Txt, Sparkles, Hearts, Shake, Pop, Waves, Mark, Icon, ease, GROUND } from "../kit";
import { JamunTree, SwimCroc, Island, Bunch, Berry, FlyBerry, Basket, branchAt, SKY } from "./x10";
import type { P } from "./x10";
import { Thought } from "./x05";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const G = GROUND, W = 1080, H = 1920;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const SVG: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;

/* ---------- scenery (9:16) ---------- */
const Sun: React.FC = () => <SVG><circle cx={880} cy={330} r={190} fill="#fef9c3" opacity={0.5} /><circle cx={880} cy={330} r={74} fill="#fde047" stroke="#facc15" strokeWidth={6} /></SVG>;
const Puffs: React.FC = () => { const f = useCurrentFrame(); return <SVG>{[[300 + Math.sin(f / 80) * 20, 380, 1], [620, 300, 0.7]].map(([x, y, s], i) => <path key={i} transform={`translate(${x - 150 * s} ${y - 65 * s}) scale(${s})`} d="M40 118 A44 44 0 0 1 56 40 A62 62 0 0 1 170 26 A52 52 0 0 1 258 62 A32 32 0 0 1 256 118 Z" fill="white" opacity={0.95} />)}</SVG>; };
const Ripples: React.FC<{ y0: number; y1: number; n?: number; x0?: number }> = ({ y0, y1, n = 14, x0 = 0 }) => { const f = useCurrentFrame(); return <svg width={W} height={H} style={FULL}>{Array.from({ length: n }, (_, i) => { const x = x0 + ((rnd(i) * 1300 + f * (1 + (i % 3) * 0.5)) % (1300 - x0)) - 100, y = mix(y0, y1, rnd(i + 30)); return <path key={i} d={`M${x} ${y} q26 -10 52 0`} stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />; })}</svg>; };

/** The riverbank: the jamun tree on a grassy bank (left), the river (right), the far bank behind. */
const TX9 = 170, TS9 = 1.1;
const [BX9, BY9] = branchAt(TX9, TS9, 0.8, G);
const WL9 = 1190;                          // the river's front water line
const MX9 = 830, MS9 = 0.85, MY9 = WL9 + 250 * MS9;
const Bank9: React.FC<{ island?: boolean; tree?: boolean }> = ({ island, tree = true }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY.day }} /><Sun /><Puffs />
    <svg width={W} height={H} style={FULL}>
      <path d="M-50 640 Q300 600 600 630 Q860 600 1130 625 V720 H-50 Z" fill="#86c07a" />
      <rect x={-50} y={690} width={1200} height={1300} fill="#0ea5e9" />
      <rect x={-50} y={690} width={1200} height={160} fill="#38bdf8" />
      <path d={`M-50 ${G - 70} L330 ${G - 70} Q460 ${G - 10} 520 ${H} L-50 ${H} Z`} fill="#4c9a48" />
      <path d={`M-50 ${G - 70} L330 ${G - 70} Q460 ${G - 10} 500 ${G + 200}`} stroke="#5fb35a" strokeWidth={18} fill="none" />
      {[350, 395].map((rx, i) => <path key={i} d={`M${rx} ${G - 40 + i * 30} Q${rx + 8} ${G - 160 + i * 30} ${rx + 20} ${G - 200 + i * 30}`} stroke="#15803d" strokeWidth={8} fill="none" strokeLinecap="round" />)}
    </svg>
    <Ripples y0={720} y1={1150} x0={420} />
    {Array.from({ length: 5 }, (_, i) => { const o = Math.max(0, Math.sin(f / 9 + i * 1.7)); return <div key={i} style={{ position: "absolute", left: 480 + rnd(i + 5) * 520, top: 740 + rnd(i + 15) * 300, width: 24, height: 24, opacity: o, background: "white", clipPath: "polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%)" }} />; })}
    {island && <Island x={880} y={680} s={0.32} />}
    {tree && <JamunTree x={TX9} y={G} s={TS9} />}
  </AbsoluteFill>;
};
const Front9: React.FC = () => { const f = useCurrentFrame(); return <svg width={W} height={H} style={FULL}>
  <path d={`M470 ${WL9} ${Array.from({ length: 14 }, (_, i) => `L${470 + i * 50} ${WL9 + Math.sin(i * 0.9 + f / 8) * 5}`).join(" ")} L1130 ${WL9} V${H} L520 ${H} Z`} fill="#0284c7" opacity={0.96} />
  {Array.from({ length: 4 }, (_, i) => { const x = 560 + ((i * 140 + f * 1.2) % 480); return <path key={i} d={`M${x} ${WL9 + 10} q26 -10 52 0`} stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />; })}
</svg>; };

/** The middle of the river: water all around, the tree far behind (left) and the island far ahead (right). */
const HZ = 620;
const River9: React.FC<{ treeS?: number; islandS?: number; flow?: number }> = ({ treeS = 0.16, islandS = 0.3, flow = 1 }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <div style={{ ...FULL, background: SKY.day }} /><Sun /><Puffs />
    <svg width={W} height={H} style={FULL}>
      <path d={`M-50 ${HZ - 26} Q300 ${HZ - 50} 600 ${HZ - 30} Q860 ${HZ - 56} 1130 ${HZ - 28} V${HZ + 10} H-50 Z`} fill="#86c07a" />
      <defs><linearGradient id="r9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38bdf8" /><stop offset="0.5" stopColor="#0ea5e9" /><stop offset="1" stopColor="#0369a1" /></linearGradient></defs>
      <rect x={-50} y={HZ} width={1200} height={H} fill="url(#r9)" />
      {Array.from({ length: 18 }, (_, i) => { const row = i % 6, x = ((rnd(i) * 1300 + f * (1 + row * 0.6) * flow) % 1300) - 110, y = HZ + 30 + row * row * 16 + row * 40; return <path key={i} d={`M${x} ${y} q${20 + row * 8} -${4 + row * 2} ${40 + row * 16} 0`} stroke="white" strokeWidth={3 + row} fill="none" strokeLinecap="round" opacity={0.6} />; })}
    </svg>
    {treeS > 0 && <JamunTree x={150} y={HZ + 4} s={treeS} />}
    {islandS > 0 && <Island x={900} y={HZ + 10} s={islandS} />}
  </AbsoluteFill>;
};

const CX = 470, CY = 1240, CS = 0.95; // Magru swimming in the middle of the river
const Bandu9: React.FC<Partial<React.ComponentProps<typeof Character>>> = (p) => <Character id="bandu" x={BX9} y={BY9} size={0.52} look={[1, 0.5]} {...p} />;
const Magru9: React.FC<Partial<React.ComponentProps<typeof Character>>> = (p) => <Character id="magru" x={MX9} y={MY9} size={MS9} face="left" look={[-0.7, -0.9]} {...p} />;
const mouth9: P = [MX9, MY9 - 702 * MS9 + 10 * MS9 + 146 * 2.6 * MS9];
const OUTLINE = "drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 5px 0 rgba(30,27,75,0.85))";
const T: React.FC<React.ComponentProps<typeof Txt>> = (p) => p.stroke ? <div style={{ position: "absolute", inset: 0, filter: OUTLINE }}><Txt maxWidth={960} {...p} /></div> : <Txt maxWidth={960} {...p} />;
const Ring: React.FC<{ x: number; y: number; p: number; r?: number }> = ({ x, y, p, r = 150 }) => { const rr = r * (0.55 + 0.45 * p); return <div style={{ position: "absolute", left: x - rr, top: y - rr, width: rr * 2, height: rr * 2, borderRadius: "50%", background: "radial-gradient(circle, rgba(191,219,254,0.9) 0%, rgba(96,165,250,0.55) 60%, rgba(96,165,250,0.15) 100%)", border: "8px solid white" }} />; };

/** The hook picture (first and last scene alike): Bandu on Magru's back mid-river, Magru's greedy grin, Bobo on a grassy corner. */
const Hook: React.FC<{ q: number; bobo?: Partial<React.ComponentProps<typeof Character>> }> = ({ q, bobo = {} }) => <>
  <River9 treeS={0.16} islandS={0.3} />
  <SwimCroc x={500} y={CY} s={0.88} grin={0.8} speed={1} look={-0.4} rider={{ mood: q ? "thinking" : "worried", pose: "hold", look: [-0.4, 0.3] }} riderSize={0.62} />
  <svg width={W} height={H} style={FULL}><path d={`M-50 1290 Q150 1250 300 1290 Q380 1330 400 1500 H-50 Z`} fill="#4c9a48" /></svg>
  <Character id="bobo" x={160} y={1340} size={0.5} mood="excited" pose="point" look={[1, -0.4]} {...bobo} />
</>;

/* ---------- scenes ---------- */
// 0  Bobo: "What would YOU do, stuck on a crocodile's back?"
const S0 = () => { const { at, sec, frame } = useLine(); return <>
  <Hook q={frame >= at("stuck") ? 1 : 0} />
  <T x={540} y={330} size={84} bg="#7c3aed" rotate={-2} at={sec(0.05)}>What would YOU do?</T>
  <Pop at={at("stuck")}><T x={540} y={500} size={96} color="#fde047" stroke rotate={3}>Stuck on a crocodile!</T></Pop>
  {frame >= at("back") && <Waves x={CX + 40} y={CY - 200} color="#fde047" size={200} />}
</>; };

// 1  Bobo: "Meet Bandu the monkey, from a Panchatantra tale!"
const S1 = () => { const { at } = useLine(); return <>
  <Bank9 />
  <Bandu9 at={at("bandu")} mood="excited" pose="wave" look={[0.4, 0.2]} />
  <Front9 />
  <Character id="bobo" x={340} y={1360} size={0.55} mood="excited" pose="point" look={[0.6, -0.8]} />
  <Pop at={at("bandu")}><T x={700} y={330} size={120} color="#fdba74" stroke rotate={3}>Bandu!</T></Pop>
  <Pop at={at("panchatantra")}><T x={680} y={520} size={74} bg="#b45309" rotate={-2}>A Panchatantra tale</T></Pop>
</>; };

// 2  "Bandu shared sweet jamun berries with his friend, Magru the crocodile."
const S2 = () => { const { at, frame } = useLine(); const a: P = [BX9 + 50, BY9 - 150]; return <>
  <Bank9 />
  <Bandu9 mood="happy" pose={frame % 30 < 15 ? "wave" : "cheer"} />
  <Magru9 at={at("magru")} mood="excited" pose="open" />
  {[at("shared"), at("berries"), at("friend")].map((s0, i) => <FlyBerry key={i} a={a} b={mouth9} at={s0} dur={26} lift={120} />)}
  <Front9 />
  <Pop at={at("jamun")}><T x={540} y={330} size={80} bg="#7c3aed" rotate={-2}>Sweet jamun berries</T></Pop>
  <Pop at={at("magru")}><T x={760} y={500} size={90} color="#86efac" stroke rotate={3}>Magru!</T></Pop>
</>; };

// 3  Magru: "Yum! Come and visit my island, Bandu. Hop on my back!"
const S3 = () => { const { at, frame } = useLine(); return <>
  <Bank9 island />
  <Bandu9 mood={frame >= at("hop") ? "surprised" : "happy"} />
  <Magru9 mood="excited" pose={frame >= at("island") ? "point" : "cheer"} />
  <Front9 />
  <Pop at={at("yum")}><T x={760} y={330} size={110} color="#fda4af" stroke rotate={-3}>Yum!</T></Pop>
  <Pop at={at("island")}><T x={860} y={560} size={70} bg="#0284c7" rotate={2}>My island!</T></Pop>
  <Pop at={at("hop")}><T x={680} y={460} size={84} bg="#16a34a" rotate={-2}>Hop on!</T></Pop>
</>; };

// 4  "In the middle of the river, Magru grinned a greedy grin."
const S4 = () => { const { at, frame } = useLine(); const g = ease(frame, at("grinned"), 30); return <>
  <River9 treeS={0.16} islandS={0.3} />
  <SwimCroc x={CX} y={CY} s={CS} grin={g} look={-0.4} speed={1} rider={{ mood: "happy", pose: "hold", look: [1, 0.3] }} riderSize={0.62} />
  <Pop at={at("middle")}><T x={540} y={330} size={80} bg="#0369a1" rotate={-2}>The middle of the river</T></Pop>
  <Pop at={at("greedy")}><T x={540} y={500} size={96} color="#fde047" stroke rotate={3}>A greedy grin!</T></Pop>
</>; };

// 5  Magru: "Surprise! Now you'll pick berries for me, every single day!"
const S5 = () => { const { at, frame } = useLine(); const talk = frame % 14 < 7 ? 0.5 : 0.1; return <>
  <River9 treeS={0.16} islandS={0.3} />
  <SwimCroc x={CX} y={CY} s={CS} grin={0.8} open={talk} look={0.4} rider={{ mood: frame >= at("pick") ? "worried" : "surprised", pose: "hold", look: [1, 0.3] }} riderSize={0.62} />
  <Thought x={600} y={480} w={720} h={340} at={at("pick")} tail={[520, 700]}>
    <div style={{ ...FULL, background: SKY.day }} />
    <div style={{ position: "absolute", left: 0, top: 250, width: 760, height: 200, background: "#38bdf8" }} />
    <Island x={360} y={260} s={0.85} />
    <Character id="bandu" x={240} y={250} size={0.28} mood="sad" pose="hold" look={[1, 0]} />
    <svg width={760} height={420} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Bunch x={450} y={220} r={20} n={Math.min(16, 3 + Math.floor((frame - at("pick")) / 6))} /></svg>
  </Thought>
  <Pop at={at("surprise")}><Shake at={at("surprise")}><T x={540} y={260} size={96} color="#fde047" stroke rotate={-3}>Surprise!</T></Shake></Pop>
  <Pop at={at("every")}><T x={680} y={700} size={68} bg="#f59e0b" rotate={2}>Every single day!</T></Pop>
</>; };

// 6  "Bandu felt scared. But he took a big, slow breath, and thought."
const S6 = () => { const { at, frame } = useLine(); const b0 = at("breath"); const p = frame < b0 ? 0.2 : 0.5 + 0.5 * Math.sin((frame - b0) / 14 - Math.PI / 2); return <>
  <River9 treeS={0.16} islandS={0.3} />
  <SwimCroc x={CX} y={CY} s={CS} look={-0.3} rider={{ mood: frame >= at("thought") ? "thinking" : frame >= b0 ? "neutral" : "worried", pose: frame >= at("thought") ? "think" : "hold", look: [0.4, -0.5] }} riderSize={0.62} />
  {frame >= b0 && <Ring x={760} y={560} p={p} r={170} />}
  <Pop at={at("scared")}><T x={540} y={300} size={84} bg="#6366f1" rotate={-2}>He felt scared.</T></Pop>
  <Pop at={b0}><T x={760} y={560} size={72} color="#1e3a8a">Big breath</T></Pop>
  {frame >= at("thought") && <Pop at={at("thought")}><Icon name="bulb" x={300} y={560} size={190} color="yellow" /></Pop>}
</>; };

// 7  Bandu: "Oh! My best golden berries are back in my tree!"
const S7 = () => { const { at, frame } = useLine(); return <>
  <River9 treeS={0.18} islandS={0.3} />
  <SwimCroc x={CX} y={CY} s={CS} grin={0.3} look={0.6} rider={{ mood: "excited", pose: frame >= at("tree") ? "point" : "open", face: frame >= at("tree") ? "left" : "right", look: [frame >= at("tree") ? -1 : 1, 0] }} riderSize={0.62} />
  <Thought x={600} y={500} w={560} h={340} at={at("golden")} tail={[480, 720]}>
    <div style={{ ...FULL, background: "linear-gradient(180deg,#fef9c3,#fde68a)" }} />
    <svg width={600} height={380} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Bunch x={280} y={170} r={38} n={8} gold /></svg>
  </Thought>
  {frame >= at("golden") && <Sparkles x={600} y={500} at={at("golden")} spread={260} color="#fde047" count={10} />}
  <Pop at={at("oh")}><T x={540} y={300} size={100} color="#fdba74" stroke rotate={-3}>Oh!</T></Pop>
  <Pop at={at("golden")}><T x={690} y={720} size={72} bg="#f59e0b" rotate={2}>Golden berries!</T></Pop>
</>; };

// 8  Magru: "Golden berries? Let's go and get them!"
const S8 = () => { const { at, frame, dur } = useLine(); const turned = frame >= at("go"); const x = turned ? mix(CX, CX - 120, ease(frame, at("go"), dur - at("go"))) : CX; return <>
  <River9 treeS={0.22} islandS={0.3} flow={turned ? -2 : 1} />
  <SwimCroc x={CX} y={CY} s={CS} dir={turned ? -1 : 1} grin={0.9} open={frame < at("go") && frame % 14 < 7 ? 0.5 : 0} speed={turned ? 1 : 0} look={turned ? -1 : 0.5} rider={{ mood: "happy", pose: "hold", look: [turned ? -1 : 1, 0] }} riderSize={0.62} />
  <Pop at={at("golden")}><T x={540} y={320} size={96} color="#fde047" stroke rotate={3}>Golden berries?</T></Pop>
  <Pop at={at("go")}><T x={540} y={500} size={84} bg="#16a34a" rotate={-2}>Let's go!</T></Pop>
</>; };

// 9  "Splash, splash! Back at the bank, Bandu leaped up his tree."
const S9 = () => { const { at, frame } = useLine(); const cx = 760, cy = 1200, s = 0.72; const j = ease(frame, at("leaped"), 34);
  const x0 = cx + 30 * s, y0 = cy - 98 * s; const x = mix(x0, BX9, j), y = mix(y0, BY9, j) - Math.sin(j * Math.PI) * 260; return <>
  <Bank9 />
  <SwimCroc x={cx} y={cy} s={s} dir={-1} look={-1} />
  <Character id="bandu" x={frame < at("leaped") ? x0 : x} y={frame < at("leaped") ? y0 : y} size={mix(0.42, 0.52, j)} mood="excited" pose={j > 0 && j < 1 ? "cheer" : "hold"} face="left" look={[-1, -0.3]} />
  <Front9 />
  <Pop at={at("splash")}><Shake at={at("splash")}><T x={760} y={330} size={100} color="#bae6fd" stroke rotate={-3}>Splash, splash!</T></Shake></Pop>
  <Pop at={at("leaped")}><T x={720} y={520} size={90} bg="#b45309" rotate={2}>Up the tree!</T></Pop>
</>; };

// 10  Bandu: "Magru, real friends don't trick each other."
const S10 = () => { const { at } = useLine(); return <>
  <Bank9 />
  <Bandu9 mood="sad" pose="open" />
  <Magru9 mood="surprised" />
  <Front9 />
  <Pop at={at("real")}><T x={640} y={320} size={90} bg="#db2777" rotate={-2}>Real friends</T></Pop>
  <Pop at={at("trick")}><T x={660} y={480} size={96} color="#fde047" stroke rotate={3}>don't trick!</T></Pop>
</>; };

// 11  Magru: "You're right. I'm sorry, Bandu. I was greedy."
const S11 = () => { const { at, frame } = useLine(); return <>
  <Bank9 tree={false} />
  <Character id="magru" x={600} y={WL9 + 250 * 0.95} size={0.95} mood="sad" pose={frame >= at("greedy") ? "cover" : "open"} look={[-0.3, 0.2]} />
  <Front9 />
  <svg width={W} height={H} style={FULL}><path d={`M0 ${WL9} H1080 V1400 H0 Z`} fill="#0284c7" opacity={0.96} /></svg>
  <Pop at={at("sorry")}><T x={540} y={300} size={100} bg="#db2777" rotate={-3}>I'm sorry.</T></Pop>
  <Pop at={at("greedy")}><T x={540} y={450} size={76} bg="#64748b" rotate={2}>I was greedy.</T></Pop>
</>; };

// 12  Bandu: "You only had to ask! Here, let's share."
const S12 = () => { const { at, frame } = useLine(); const d = ease(frame, at("here"), 40); const bx = BX9 + 120, by = mix(BY9 - 50, G - 60, d); return <>
  <Bank9 />
  <Bandu9 mood="happy" pose="hold" look={[0.6, 0.8]} />
  <Magru9 mood={frame >= at("share") ? "excited" : "happy"} pose={frame >= at("share") ? "cheer" : "idle"} />
  <svg width={W} height={H} style={FULL}><line x1={bx} y1={BY9 - 200} x2={bx} y2={by - 100} stroke="#92400e" strokeWidth={6} /></svg>
  <Basket x={bx} y={by} s={0.75} />
  <FlyBerry a={[bx, by - 90]} b={mouth9} at={at("share")} dur={26} />
  <Front9 />
  <Pop at={at("ask")}><T x={620} y={320} size={90} bg="#16a34a" rotate={-2}>Just ask!</T></Pop>
  <Pop at={at("share")}><T x={680} y={480} size={96} color="#fde047" stroke rotate={3}>Let's share!</T></Pop>
  <Hearts x={700} y={700} at={at("share")} count={5} />
</>; };

// 13  Bobo: "When you feel scared, take a breath and think!"
const S13 = () => { const { at, frame } = useLine(); return <>
  <Bank9 />
  <Bandu9 mood="happy" pose="wave" />
  <Front9 />
  <Character id="bobo" x={330} y={1370} size={0.6} mood="excited" pose={frame >= at("think") ? "cheer" : "open"} look={[0.6, -0.5]} jump={at("think")} />
  <T x={600} y={300} size={72} bg="#6366f1" rotate={-2} at={at("scared")}>When you feel scared...</T>
  <Pop at={at("breath")}><T x={600} y={450} size={88} bg="#2563eb" rotate={2}>Take a breath</T></Pop>
  <Pop at={at("think")}><T x={600} y={610} size={112} color="#fde047" stroke rotate={-2}>and THINK!</T></Pop>
</>; };

// 14  Bobo: "Little explorers, what would YOU do on that crocodile's back?"  (loops back to line 0)
const S14 = () => { const { at, frame } = useLine(); return <>
  <Hook q={0} />
  <Pop at={at("what")}><T x={540} y={330} size={84} bg="#7c3aed" rotate={-2}>What would YOU do?</T></Pop>
  <Pop at={at("crocodile's")}><T x={540} y={500} size={88} color="#fde047" stroke rotate={3}>On a crocodile's back?</T></Pop>
  {frame >= at("back") && <Waves x={CX + 40} y={CY - 200} color="#fde047" size={200} />}
</>; };

/* ---------- cover art (no text) ---------- */
// Magru's big greedy grin, close, with a worried Bandu on his back holding on; the island far away; berries glinting.
const CoverArt: React.FC = () => <>
  <River9 treeS={0} islandS={0.34} />
  <div style={{ position: "absolute", left: 400 - 450, top: 260, width: 900, height: 900, borderRadius: "50%", background: "radial-gradient(circle, rgba(254,243,199,0.75) 0%, rgba(254,243,199,0) 70%)" }} />
  <SwimCroc x={400} y={1170} s={1.3} grin={1} look={-0.6} rider={{ mood: "worried", pose: "hold", look: [0.2, 0.3] }} riderSize={0.62} />
  <SVG><Berry x={900} y={470} r={40} gold /><Berry x={975} y={560} r={30} gold /></SVG>
</>;

export default episode({
  id: "e26",
  timing,
  world: "story",
  accent: "#86efac",
  flags: { progress: true, chapters: true },
  chapters: [{ from: 0, title: "A river ride" }, { from: 4, title: "A trick!" }, { from: 6, title: "Big breath" }, { from: 10, title: "Friends" }],
  thumb: { art: CoverArt, title: "Would YOU stay calm?", sub: "A crocodile's trick!", color: "#fde047" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14],
});
