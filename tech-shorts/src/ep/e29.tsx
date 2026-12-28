// e29: Rocky and the Roaring Lion  (9:16 Short, daily run 2026-12-28; the long version is x13)
// PANCHATANTRA SERIES #8: The Lion and the Hare, kid-safe.
// Hook (Question): "Does the loudest roar really make you the boss?"
// Garju the lion roars "I'm the king! Bring me your food!" and the tired animals carry him heavy baskets. On Rocky's turn the
// little rabbit has a clever idea: "Echo Pond has a lion as loud as you!" Garju peeks into the still pond, a grumpy lion peeks
// back, his ROAR comes back off the cliff, he leans too far: splash, into shallow water. When the water goes still he sees a
// droopy, dripping lion: himself. He says sorry, helps carry the baskets and says thank you. "A kind heart is stronger than the
// loudest roar!" Style: storybook chapters (progress bar + chapter labels; art kept below y=220).
// Places and props from x13, framed for 9:16 with <Wide> (the wide 1920x1080 world scaled and cropped, art in y 220..1380).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e29.json";
import { episode, useLine, Character, Txt, Sparkles, Hearts, Shake, Pop, Icon, ease } from "../kit";
import { Meadow, PebbleTop, PondView, Pond, InPond, Duel, Friends, Picnic, Garju, Rocky, Basket, Echo, RoarArcs, Lean, Mini, mouthOf, GX, PS, BOULDER_X, BOULDER_TOP, GY, BANK, tw } from "./x13";
import { Thought } from "./x05";
import { Splash, Drips } from "./x08";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const OUTLINE = "drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 5px 0 rgba(30,27,75,0.85))";
const T: React.FC<React.ComponentProps<typeof Txt>> = (p0) => { const p = { ...p0, size: Math.round((p0.size ?? 80) * 0.85) }; return p.stroke ? <div style={{ position: "absolute", inset: 0, filter: OUTLINE }}><Txt maxWidth={900} {...p} /></div> : <Txt maxWidth={900} {...p} />; };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Frame the wide (1920x1080) world for 9:16: wide point (cx, cy) lands at screen (540, sy), scale s. top / low = colours above / below the picture. */
const Wide: React.FC<{ cx?: number; cy?: number; sy?: number; s?: number; top?: string; low?: string; children: React.ReactNode }> = ({ cx = 960, cy = GY, sy = 1250, s = 1.1, top = "#86d3f7", low = "#86c96a", children }) => {
  const left = 540 - cx * s, tp = sy - cy * s;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: `linear-gradient(180deg, ${top} 0%, ${top} 50%, ${low} 50%, ${low} 100%)` }} />
    <div style={{ position: "absolute", left, top: tp, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: "0 0" }}>{children}</div>
  </AbsoluteFill>;
};
const WATER = "#2b9fdc";

/** Opening / closing shot: Garju roaring at Echo Pond, the cliff roaring back, Rocky covering his ears. */
const Opening: React.FC<{ at0?: number; children?: React.ReactNode }> = ({ at0, children }) => { const [mx, my] = mouthOf(GX, BANK, PS); return <>
  <Wide cx={830} cy={BANK} sy={1000} s={1.2} top="#38b6f0" low={WATER}><Pond g={{ mood: "excited", talk: true, at: at0, look: [1, 0.4] }} r={{ pose: "cover", mood: "surprised", earTilt: 40, at: at0 }} /><RoarArcs x={mx + 40} y={my} at={0} s={0.9} /></Wide>
  <Echo text="ROAR!" x={935} y={640} at={20} n={2} size={84} gap={14} dx={-60} />
  {children}
</>; };

// 0  Bobo: "Does the loudest roar really make you the boss?"
const S0 = () => { const { at, sec } = useLine(); return <Opening at0={sec(0.05)}>
  <T x={540} y={300} size={96} bg="#7c3aed" rotate={-2} at={sec(0.05)}>The LOUDEST roar...</T>
  <Pop at={at("boss")}><T x={560} y={450} size={110} color="#fde047" stroke rotate={3}>...is the BOSS?</T></Pop>
</Opening>; };

// 1  Bobo: "A Panchatantra tale: a little rabbit and a big lion!"
const S1 = () => { const { at } = useLine(); return <>
  <Wide cx={1020} s={0.98} sy={1260}><Meadow t="morning" peb={false}>
    <Character id="bobo" x={600} y={GY} size={0.66} mood="excited" pose="point" look={[1, -0.2]} />
    <Rocky x={940} size={0.46} at={at("rabbit")} mood="happy" pose="wave" look={[1, 0]} />
    <Garju x={1360} size={0.64} at={at("lion")} mood="excited" look={[-1, 0]} />
  </Meadow></Wide>
  <Pop at={at("panchatantra")}><T x={540} y={300} size={96} bg="#b45309" rotate={-2}>A Panchatantra tale</T></Pop>
  <Pop at={at("rabbit")}><T x={330} y={470} size={80} bg="#64748b" rotate={-3}>a little rabbit</T></Pop>
  <Pop at={at("lion")}><T x={760} y={600} size={84} color="#fde047" stroke rotate={3}>and a BIG lion!</T></Pop>
</>; };

// 2  'Garju roared, "I'm the king! Bring me your food!"'
const S2 = () => { const { at, frame } = useLine(); const [mx, my] = mouthOf(BOULDER_X, BOULDER_TOP + 10, 0.58); return <>
  <Wide cx={1150} s={0.95} sy={1290} top="#7cc8f5" low="#8fd37a"><PebbleTop t="morning" leaves={1}><Garju x={BOULDER_X} y={BOULDER_TOP + 10} size={0.58} mood="excited" pose={frame >= at("bring") ? "point" : "cheer"} look={[-1, 0.5]} />{(["tula", "pip", "mimi", "deer", "bobo", "rocky"] as const).map((id, i) => <Character key={id} id={id} x={670 + i * 100} y={GY + 40} size={0.36} mood="worried" pose={frame >= at("king") ? "cover" : "idle"} look={[1, -0.8]} />)}
    {frame >= at("roared") && <RoarArcs x={mx - 60} y={my} at={at("roared")} dir={-1} s={0.8} />}</PebbleTop></Wide>
  <Pop at={at("king")}><Shake at={at("king")}><T x={540} y={300} size={120} color="#fde047" stroke rotate={-3}>"I'm the KING!"</T></Shake></Pop>
  <Pop at={at("food")}><T x={540} y={470} size={92} bg="#b91c1c" rotate={2}>Bring me your food!</T></Pop>
</>; };

// 3  "The animals carried him heavy baskets. Grumble went their tummies."
const S3 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); const px = mix(260, 620, p), bx = mix(40, 400, p); const lift = Math.sin(frame / 7) * 6; return <>
  <Wide cx={900} s={1.0} sy={1270} top="#7cc8f5" low="#8fd37a"><PebbleTop t="morning">
    <Character id="bobo" x={bx} y={GY} size={0.52} mood="sad" pose="cheer" walk look={[1, -0.3]} /><Basket x={bx} y={GY - 395 * 0.52 + lift} s={0.7} kind="honey" n={3} />
    <Character id="pip" x={px} y={GY} size={0.5} mood="sad" pose="cheer" walk look={[1, -0.3]} /><Basket x={px} y={GY - 395 * 0.5 + lift} s={0.7} kind="carrot" n={4} />
    <Garju x={1300} size={0.66} mood="happy" look={[-1, 0.3]} />
  </PebbleTop></Wide>
  <Pop at={at("heavy")}><T x={540} y={300} size={96} bg="#92400e" rotate={-2}>Heavy baskets!</T></Pop>
  <Pop at={at("grumble")}><Shake at={at("grumble")} amount={12}><T x={540} y={460} size={120} color="#fde68a" stroke rotate={3}>Grumble!</T></Shake></Pop>
</>; };

// 4  "Then it was Rocky's turn. Rocky had a clever idea."
const S4 = () => { const { at, frame } = useLine(); const idea = frame >= at("idea"); return <>
  <Wide cx={1000} s={1.7} sy={1290}><Meadow t="aft" peb={false}><Rocky x={1000} mood={idea ? "excited" : "thinking"} pose={idea ? "cheer" : "think"} look={[0.2, -0.6]} jump={at("idea")} /></Meadow></Wide>
  <Pop at={at("turn")}><T x={540} y={300} size={96} bg="#475569" rotate={-2}>Rocky's turn...</T></Pop>
  <Pop at={at("idea")}><Icon name="bulb" x={840} y={560} size={190} color="#facc15" /></Pop>
  <Pop at={at("clever")}><T x={460} y={470} size={96} color="#fde047" stroke rotate={3}>A clever idea!</T></Pop>
  {idea && <Sparkles x={840} y={560} at={at("idea")} spread={200} color="#fde047" count={9} />}
</>; };

// 5  Rocky: "King Garju, Echo Pond has a lion as loud as you!"
const S5 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={960} s={0.98} sy={1290} top="#38b6f0" low="#8fd37a"><Duel t="noon" r={{ pose: "point", mood: "excited", look: [1, -0.3], holding: "carrot" }} g={{ mood: frame >= at("lion") ? "surprised" : "angry", look: [-1, 0.4] }} /></Wide>
  <Thought x={540} y={630} w={620} h={330} at={at("pond")} tail={[420, 860]}><Mini w={620} cx={GX} cy={560} s={1.6}><Pond r={false} g={{ mood: "angry" }} /></Mini></Thought>
  <Pop at={at("echo")}><T x={540} y={290} size={92} bg="#0284c7" rotate={-2}>Echo Pond...</T></Pop>
  <Pop at={at("loud")}><T x={560} y={410} size={84} color="#fde047" stroke rotate={3}>As loud as you!</T></Pop>
</>; };

// 6  Garju: "Nobody's as loud as me! Show me!"
const S6 = () => { const { at } = useLine(); return <>
  <Wide cx={1080} s={1.15} sy={1290} top="#38b6f0" low="#8fd37a"><Duel t="noon" r={{ mood: "happy", look: [1, -0.3] }} g={{ mood: "angry", pose: "point", jump: at("show"), look: [-1, 0.3] }} /></Wide>
  <Pop at={at("nobody's")}><T x={540} y={300} size={100} bg="#b91c1c" rotate={-2}>"Nobody's louder!"</T></Pop>
  <Pop at={at("show")}><Shake at={at("show")}><T x={540} y={470} size={130} color="#fca5a5" stroke rotate={3}>SHOW ME!</T></Shake></Pop>
</>; };

/** Looking down into the pond, framed for 9:16 (the pool), with the real Garju leaning in at the bottom left. */
const Peek9: React.FC<{ water?: React.ComponentProps<typeof PondView>["water"]; real?: React.ComponentProps<typeof Garju>; wave?: number; lean?: number; children?: React.ReactNode }> = ({ water = {}, real = {}, wave = 0, lean = 14, children }) => <>
  <Wide cx={1180} cy={500} sy={760} s={0.9} top="#7cc96a" low="#7cc96a"><PondView real={false} water={water} wave={wave} /></Wide>
  <Lean x={250} y={1420} deg={lean}><Character id="garju" x={250} y={1420} size={0.78} mood="surprised" look={[1, -0.6]} {...real} /></Lean>
  {children}
</>;

// 7  "Garju peeked into the still pond. A grumpy lion peeked back!"
const S7 = () => { const { at, frame } = useLine(); const back = frame >= at("grumpy"); return <Peek9 water={{ show: ease(frame, at("grumpy"), 20), mood: "angry", look: [-0.5, 0.6] }} real={{ mood: back ? "surprised" : "neutral" }} lean={tw(frame, 0, 14, 0, 30)}>
  <Pop at={at("peeked")}><T x={540} y={300} size={92} bg="#0284c7" rotate={-2}>Peek...</T></Pop>
  <Pop at={at("back")}><T x={600} y={1130} size={96} color="#fde047" stroke rotate={3}>A grumpy lion?!</T></Pop>
</Peek9>; };

// 8  "Garju roared. ROAR! The cliff roared right back!"
const S8 = () => { const { at, frame } = useLine(); const r = frame >= at("roared"); const [mx, my] = mouthOf(GX, BANK, PS); return <>
  <Wide cx={1020} cy={BANK} sy={940} s={1.15} top="#38b6f0" low={WATER}><Pond r={{ mood: "surprised", pose: "cover", earTilt: 50, look: [1, -0.3] }} g={{ mood: r ? "excited" : "angry", talk: r && frame < at("cliff"), look: [1, 0.2] }} ripple={r ? [1000, 720, 1] : undefined} />
    {r && frame < at("cliff") && <RoarArcs x={mx + 60} y={my} at={at("roared")} s={0.9} />}
    {frame >= at("back") && <RoarArcs x={1300} y={330} at={at("back")} dir={-1} s={1} c="#e0e7ff" />}</Wide>
  <Pop at={at("roar")}><Shake at={at("roar")} amount={14}><T x={380} y={330} size={150} color="#fde047" stroke rotate={-5}>ROAR!</T></Shake></Pop>
  <Pop at={at("back")}><Shake at={at("back")} amount={12}><T x={720} y={500} size={130} color="#e0e7ff" stroke rotate={4}>ROAR!</T></Shake></Pop>
</>; };

// 9  "He leaned too far. Splash! Into the shallow water!"
const S9 = () => { const { at, frame } = useLine(); const inW = frame >= at("splash"); const sp = ease(frame, at("splash"), 14); return <>
  <Wide cx={900} cy={BANK} sy={940} s={1.3} top="#38b6f0" low={WATER}>
    <Pond glean={inW ? 0 : tw(frame, 0, 22, at("leaned"), 30)} r={{ mood: inW ? "surprised" : "worried", look: [1, 0.6] }} g={inW ? false : { mood: "angry", look: [1, 0.9] }} front={inW ? <InPond g={{ x: mix(GX + 40, 900, sp), mood: "surprised", look: [0, -0.5] }} y={mix(640, 770, sp)} wl={742} /> : null} ripple={inW ? [900, 760, 1] : undefined} />
    <Splash x={900} y={740} p={Math.max(0, Math.min(1, (frame - at("splash")) / 40))} s={1.2} />
  </Wide>
  <Pop at={at("far")}><T x={540} y={300} size={92} bg="#475569" rotate={-2}>Too far...</T></Pop>
  <Pop at={at("splash")}><Shake at={at("splash")} amount={14}><T x={540} y={460} size={150} color="#bae6fd" stroke rotate={-4}>SPLASH!</T></Shake></Pop>
  <Pop at={at("shallow")}><T x={540} y={1180} size={76} bg="#0284c7" rotate={2}>Only knee-deep!</T></Pop>
</>; };

// 10  "The water went still. He saw a droopy, dripping lion."
const S10 = () => { const { at, frame } = useLine(); const calm = ease(frame, 0, at("saw")); return <Peek9 wave={1 - calm} water={{ show: 0.3 + calm * 0.7, wet: 1, mood: "surprised", look: [-0.5, 0.6] }} real={{ mood: "surprised", wet: 1 }}>
  <Drips x={250} y={980} w={300} h={260} n={7} />
  <Pop at={at("still")}><T x={540} y={300} size={92} bg="#0284c7" rotate={-2}>Still again...</T></Pop>
  <Pop at={at("droopy")}><T x={620} y={1130} size={92} color="#bae6fd" stroke rotate={3}>Droopy and drippy!</T></Pop>
</Peek9>; };

// 11  Rocky: "That's you, Garju. That's how you look to us."
const S11 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={720} cy={BANK} sy={960} s={1.55} top="#38b6f0" low={WATER}><Pond g={false} r={{ mood: "happy", pose: "open", look: [1, 0.6] }} front={<InPond g={{ mood: frame >= at("look") ? "sad" : "surprised", look: [-1, -0.4], face: "left", wet: 1 }} y={840} wl={742} />} /></Wide>
  <Pop at={at("you")}><T x={540} y={300} size={120} color="#fde047" stroke rotate={-3}>That's YOU!</T></Pop>
  <Pop at={at("look")}><T x={540} y={460} size={84} bg="#0f766e" rotate={2}>How you look to us</T></Pop>
</>; };

// 12  Garju: "Oh no. I've been so bossy. I'm sorry, everyone!"
const S12 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={640} cy={BANK} sy={1000} s={1.65} top="#38b6f0" low={WATER}><Pond g={{ x: 840, mood: frame >= at("sorry") ? "happy" : "sad", wet: 0.7, towel: "#f472b6", look: [-1, 0], face: "left" }} r={{ x: 620, mood: "happy", look: [1, 0] }} extra={<Friends />} /></Wide>
  <Pop at={at("bossy")}><T x={540} y={300} size={92} bg="#475569" rotate={-2}>So bossy...</T></Pop>
  <Pop at={at("sorry")}><T x={540} y={460} size={110} color="#fda4af" stroke rotate={3}>"I'm sorry!"</T></Pop>
  {frame >= at("sorry") && <Hearts x={540} y={760} at={at("sorry")} count={6} />}
</>; };

// 13  "Now Garju helps carry baskets, and says thank you!"
const S13 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); const gx = mix(1350, 1050, p); const lift = Math.sin(frame / 7) * 5; return <>
  <Wide cx={1000} s={1.08} sy={1270} top="#38b6f0"><Meadow t="noon" peb={false}>
    <Character id="pip" x={700} y={GY} size={0.48} mood="excited" look={[1, -0.3]} />
    <Garju x={gx} size={0.62} face="left" walk={p < 1} mood="happy" pose="cheer" talk={frame >= at("thank") && frame < at("thank") + 40} look={[-1, -0.2]} />
    <Basket x={gx} y={GY - 410 + lift} s={0.72} kind="carrot" n={5} />
  </Meadow></Wide>
  <Pop at={at("helps")}><T x={540} y={300} size={96} bg="#16a34a" rotate={-2}>Garju helps!</T></Pop>
  <Pop at={at("thank")}><T x={540} y={470} size={110} color="#fde047" stroke rotate={3}>"Thank you!"</T></Pop>
  {frame >= at("thank") && <Hearts x={540} y={760} at={at("thank")} count={5} />}
</>; };

// 14  Bobo: "A kind heart is stronger than the loudest roar!"
const S14 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={1000} s={1.15} sy={1280} top="#6aa9f0"><Picnic b={{ mood: "excited", pose: frame >= at("stronger") ? "cheer" : "open", look: [0.4, -0.2], jump: at("stronger") }} g={{ mood: "happy", crown: frame >= at("kind"), look: [-1, -0.1] }} r={{ mood: "excited" }} /></Wide>
  <Pop at={at("kind")}><T x={540} y={300} size={110} bg="#db2777" rotate={-2}>A kind heart...</T></Pop>
  <Pop at={at("stronger")}><T x={540} y={470} size={96} color="#fde047" stroke rotate={2}>beats the LOUDEST roar!</T></Pop>
  {frame >= at("kind") && <Hearts x={540} y={760} at={at("kind")} count={6} />}
</>; };

// 15  Bobo: "So... does the loudest roar make you the boss?"  (loops back to line 0)
const S15 = () => { const { at } = useLine(); return <Opening>
  <Pop at={at("loudest")}><T x={540} y={300} size={96} bg="#7c3aed" rotate={-2}>The LOUDEST roar...</T></Pop>
  <Pop at={at("boss")}><T x={560} y={450} size={110} color="#fde047" stroke rotate={3}>...is the BOSS?</T></Pop>
</Opening>; };

/* ---------- Short cover (no text): Garju roaring BIG on his boulder, Rocky below with one tiny carrot and a sly grin ---------- */
const CoverArt: React.FC = () => { const [mx, my] = mouthOf(1250, 800, 0.95); return <>
  <Wide cx={1150} s={1.5} sy={1400} top="#7cc8f5" low="#8fd37a"><PebbleTop t="morning">
    <Garju x={1250} y={800} size={0.95} mood="excited" talk pose="open" look={[-1, 0.3]} />
    <RoarArcs x={mx - 110} y={my - 20} at={-12} dir={-1} s={0.9} />
    <Rocky x={915} y={GY + 20} size={0.6} mood="happy" holding="carrot" pose="hold" look={[1, -0.6]} />
  </PebbleTop></Wide>
</>; };

export default episode({
  id: "e29",
  timing,
  world: "story",
  accent: "#f6b73c",
  flags: { progress: true, chapters: true },
  chapters: [{ from: 0, title: "The big roar" }, { from: 4, title: "Rocky's idea" }, { from: 7, title: "Echo Pond" }, { from: 12, title: "A kind king" }],
  thumb: { art: CoverArt, title: "Is LOUDEST the boss?", sub: "Rocky has a plan!", color: "#fde047" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
