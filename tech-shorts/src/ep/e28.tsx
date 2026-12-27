// e28: Mimi and the Monkey Judge  (9:16 Short, daily run 2026-12-27; the long version is x12)
// PANCHATANTRA SERIES #7: the classic tale from India of the two cats and the monkey judge, kid-safe.
// Hook (Question): "Which matters more... the bigger piece, or your best friend?"
// Granny Bear gives Mimi and Billu one big honey cake to share. Billu breaks it, one piece is bigger, the friends squabble.
// Kapi the monkey swings down with a shiny scale: "I'm the best judge in the forest!" Nom on the heavier side, nom on the other...
// until two tiny crumbs are left. Mimi: "We were so busy fighting, we lost our cake!" Kapi says sorry and brings bananas; they
// bake a new cake with Granny, and Mimi cuts while Billu picks first. Lesson: when we share kindly, everyone gets some.
// Style: storybook bright. Places: the banyan tree on the hill (golden afternoon), Granny's kitchen (lamplight).
// Props and places from x12, framed for 9:16 with <Wide> (the wide 1920x1080 world scaled and cropped, art in y 170..1380).
import React from "react";
import { AbsoluteFill } from "remotion";
import timing from "../timing/e28.json";
import { episode, useLine, Character, Txt, Sparkles, Hearts, Shake, Pop, Counter, ease } from "../kit";
import { Hill, Kitchen, Table, HoneyCake, Piece, Scale, Bananas, TopCake, Mimi, Billu, Kapi, Granny, Picnic, BRANCH, TABLE_X, TABLE_TOP, tw, wob } from "./x12";
import type { Who } from "./x12";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const OUTLINE = "drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 5px 0 rgba(30,27,75,0.85))";
const T: React.FC<React.ComponentProps<typeof Txt>> = (p0) => { const p = { ...p0, size: Math.round((p0.size ?? 80) * 0.85) }; return p.stroke ? <div style={{ position: "absolute", inset: 0, filter: OUTLINE }}><Txt maxWidth={900} {...p} /></div> : <Txt maxWidth={900} {...p} />; };
const GYW = 800; // feet line in the wide world

type Bg = "hill" | "kitchen";
const TOP: Record<Bg, string> = { hill: "#74c3ee", kitchen: "#efbf8e" };
const LOW: Record<Bg, string> = { hill: "#7cc46a", kitchen: "#a86c40" };
/** Frame the wide (1920x1080) world for 9:16: scale s, wide x cx at the screen centre, wide feet line at screen y feet. */
const Wide: React.FC<{ cx?: number; s?: number; feet?: number; bg?: Bg; children: React.ReactNode }> = ({ cx = 960, s = 1.15, feet = 1170, bg = "hill", children }) => {
  const left = 540 - cx * s, top = feet - GYW * s;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: `linear-gradient(180deg, ${TOP[bg]} 0%, ${TOP[bg]} 50%, ${LOW[bg]} 50%, ${LOW[bg]} 100%)` }} />
    <div style={{ position: "absolute", left, top, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: "0 0" }}>{children}</div>
  </AbsoluteFill>;
};
/** Screen point of a wide-world point under a <Wide> framing. */
const scr = (wx: number, wy: number, cx = 960, s = 1.15, feet = 1170): [number, number] => [540 - cx * s + wx * s, feet - GYW * s + wy * s];

/** Opening / closing shot: the picnic under the banyan, Mimi and Billu each with a piece (Billu's is bigger). */
const Opening: React.FC<{ m?: Who; b?: Who; children?: React.ReactNode }> = ({ m = {}, b = {}, children }) => <>
  <Wide cx={960} s={1.15} feet={1210}><Picnic a={0.8} c={1.2} m={{ x: 690, mood: "thinking", pose: "point", look: [1, 0.4], ...m }} b={{ x: 1250, mood: "worried", look: [-1, 0.3], ...b }} /></Wide>
  {children}
</>;
/** The judging shot, framed for 9:16: Mimi, the scale, Kapi, Billu. */
const Judge9: React.FC<{ tilt?: number; L?: number; R?: number; bL?: number; bR?: number; m?: Who; b?: Who; k?: Who & { blush?: number }; scale?: boolean; cx?: number; s?: number; children?: React.ReactNode }> = ({ tilt = 0, L = 0.7, R = 1.15, bL = 0, bR = 0, m = {}, b = {}, k = {}, scale = true, cx = 975, s = 0.96, children }) => <>
  <Wide cx={cx} s={s} feet={1220}><Hill blanket>
    <Mimi x={560} size={0.56} look={[1, 0]} {...m} />
    <Kapi x={1190} size={0.56} face="left" look={[-1, 0.3]} {...k} />
    <Billu x={1390} size={0.56} look={[-1, 0]} {...b} />
    {scale && <Scale x={890} y={812} s={0.85} tilt={tilt} L={L} R={R} bL={bL} bR={bR} />}
  </Hill></Wide>
  {children}
</>;

// 0  Mimi: "Which matters more... the bigger piece, or your best friend?"
const S0 = () => { const { at, sec, frame } = useLine(); return <Opening m={{ at: sec(0.05) }} b={{ at: sec(0.05) }}>
  <T x={540} y={250} size={96} bg="#7c3aed" rotate={-2} at={sec(0.05)}>The bigger piece...</T>
  <Pop at={at("best")}><T x={560} y={420} size={110} color="#fde047" stroke rotate={3}>...or your BEST friend?</T></Pop>
  {frame >= at("best") && <Hearts x={760} y={700} at={at("best")} count={4} />}
</Opening>; };

// 1  Bobo: "Here's an old tale from India, about two cats and a monkey!"
const S1 = () => { const { at } = useLine(); return <>
  <Wide cx={1000} s={1.05} feet={1230}><Hill sky="day">
    <Character id="bobo" x={640} y={GYW} size={0.66} mood="excited" pose="point" look={[1, -0.2]} />
    <Character id="mimi" x={930} y={GYW} size={0.44} mood="happy" pose="wave" at={at("cats")} look={[1, 0]} />
    <Character id="billu" x={1120} y={GYW} size={0.44} face="left" mood="happy" pose="wave" at={at("cats") + 8} look={[-1, 0]} />
    <Kapi x={1330} size={0.46} face="left" mood="excited" pose="cheer" at={at("monkey")} look={[-1, 0]} />
  </Hill></Wide>
  <Pop at={at("tale")}><T x={540} y={250} size={96} bg="#b45309" rotate={-2}>An old tale</T></Pop>
  <Pop at={at("india")}><T x={540} y={400} size={86} color="#fde047" stroke rotate={2}>from India!</T></Pop>
</>; };

// 2  "Granny Bear gave Mimi and Billu one big honey cake to share."
const S2 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={920} s={1.0} feet={1180} bg="kitchen"><Kitchen>
    <Mimi x={790} size={0.58} mood="excited" look={[0.4, 0.3]} at={at("mimi") - 4} />
    <Billu x={1140} size={0.58} mood="excited" look={[-0.4, 0.3]} at={at("billu") - 4} />
    <Table><HoneyCake x={TABLE_X} y={TABLE_TOP + 8} s={0.95} /></Table>
    <Granny x={560} size={0.66} mood="happy" pose={frame >= at("share") ? "open" : "point"} look={[1, 0]} />
  </Kitchen></Wide>
  <Sparkles x={590} y={800} at={at("cake")} spread={200} color="#fde047" />
  <Pop at={at("cake")}><T x={540} y={250} size={96} bg="#d97706" rotate={-2}>ONE honey cake</T></Pop>
  <Pop at={at("share")}><T x={540} y={400} size={96} color="#fda4af" stroke rotate={2}>to SHARE!</T></Pop>
</>; };

// 3  "Billu broke it in two. Crack! One piece was bigger."
const S3 = () => { const { at, frame } = useLine(); const sp = ease(frame, at("crack"), 14); return <>
  <Wide cx={960} s={1.5} feet={1140}><Picnic m={{ x: 770, mood: sp > 0 ? "surprised" : "happy", look: [1, 0.4] }} b={{ x: 1160, mood: "happy", pose: "hold", look: [-1, 0.4] }}>
    {sp <= 0 ? <HoneyCake x={960} y={800} s={0.9} /> : <><Piece x={900 - sp * 50} y={818} amt={0.8} s={1.3} /><Piece x={1030 + sp * 50} y={818} amt={1.2} s={1.3} /></>}
  </Picnic></Wide>
  <Pop at={at("crack")}><Shake at={at("crack")}><T x={540} y={250} size={150} color="#fde047" stroke rotate={-4}>CRACK!</T></Shake></Pop>
  <Pop at={at("bigger")}><T x={600} y={430} size={96} bg="#7c3aed" rotate={2}>One is BIGGER!</T></Pop>
</>; };

// 4  Mimi: "That's not fair! I want the big one!"
const S4 = () => { const { at } = useLine(); return <>
  <Wide cx={860} s={1.35} feet={1200}><Picnic a={0.8} c={1.2} m={{ x: 640, mood: "angry", pose: "point", puff: 1, look: [1, 0.2] }} b={{ x: 1280, mood: "worried", look: [-1, 0] }} /></Wide>
  <Pop at={at("fair")}><T x={540} y={250} size={110} color="#fca5a5" stroke rotate={-3}>Not fair!</T></Pop>
  <Pop at={at("big")}><T x={540} y={420} size={96} bg="#ca8a04" rotate={2}>The BIG one!</T></Pop>
</>; };

// 5  Billu: "No way, it's mine!"
const S5 = () => { const { at } = useLine(); return <>
  <Wide cx={1080} s={1.35} feet={1200}><Picnic a={0.8} c={1.2} m={{ x: 640, mood: "angry", puff: 1, look: [1, 0] }} b={{ x: 1280, mood: "angry", pose: "cover", earTilt: 55, look: [-1, 0.2] }} /></Wide>
  <Pop at={at("no")}><Shake at={at("no")}><T x={540} y={300} size={140} color="#fca5a5" stroke rotate={3}>"MINE!"</T></Shake></Pop>
</>; };

// 6  "Kapi the monkey swung down with a shiny scale."
const S6 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, at("swung"), Math.min(50, dur - at("swung"))); const kx = BRANCH[0] - Math.sin(p * Math.PI / 2) * 120 - p * 60, ky = BRANCH[1] + (GYW - BRANCH[1]) * p; return <>
  <Wide cx={1050} s={1.1} feet={1220}><Hill blanket>
    <Mimi x={720} size={0.56} mood="surprised" look={[1, -0.4]} />
    <Billu x={1420} size={0.56} mood="surprised" look={[-1, -0.4]} />
    <Kapi x={kx} y={ky} size={0.4 + 0.16 * p} face="left" mood="excited" pose={p < 1 ? "cheer" : "open"} look={[-0.4, 0.4]} />
    {frame >= at("scale") && <Scale x={870} y={812} s={0.7} tilt={wob(frame, at("scale"), 6)} />}
  </Hill></Wide>
  <Pop at={at("swung")}><T x={540} y={250} size={110} color="#fde047" stroke rotate={-4}>Wheee!</T></Pop>
  <Pop at={at("scale")}><T x={540} y={420} size={92} bg="#ca8a04" rotate={2}>A shiny scale!</T></Pop>
</>; };

// 7  Kapi: "I'll make it fair! I'm the best judge in the forest!"
const S7 = () => { const { at, frame } = useLine(); return <Judge9 tilt={-12 + Math.sin(frame / 10) * 2} m={{ mood: "happy" }} b={{ mood: "happy" }} k={{ mood: "excited", pose: frame >= at("best") ? "cheer" : "open", look: [-0.4, -0.3], jump: at("best") }}>
  <Sparkles x={790} y={620} at={at("best")} spread={220} color="#fde047" />
  <Pop at={at("fair")}><T x={540} y={250} size={96} bg="#16a34a" rotate={-2}>"I'll make it fair!"</T></Pop>
  <Pop at={at("best")}><T x={540} y={410} size={100} color="#fde047" stroke rotate={2}>The BEST judge!</T></Pop>
</Judge9>; };

// 8  "This side was heavier, so Kapi took a bite. Nom!"
const S8 = () => { const { at, frame } = useLine(); const R = tw(frame, 1.15, 0.55, at("nom"), 8); const t = tw(frame, -12, 10, at("nom"), 16) + wob(frame, at("nom") + 16, 5); return <Judge9 cx={1040} s={1.35} tilt={t} R={R} bR={frame >= at("nom") ? 1 : 0} m={{ mood: "surprised" }} b={{ mood: "surprised" }} k={{ mood: "excited", pose: "hold", look: [-1, 0.4], talk: frame >= at("bite") && frame < at("nom") + 30 }}>
  <Pop at={at("heavier")}><T x={540} y={250} size={92} bg="#475569" rotate={-2}>Heavier? Bite!</T></Pop>
  <Pop at={at("nom")}><Shake at={at("nom")}><T x={600} y={430} size={150} color="#fde047" stroke rotate={4}>NOM!</T></Shake></Pop>
</Judge9>; };

// 9  "Now that side was heavier. Nom! Nom! Nom!"
const S9 = () => { const { at, frame } = useLine(); const hits = [at("nom"), at("nom", 2), at("nom", 3)]; const n = hits.filter((h) => frame >= h).length;
  const L = [0.7, 0.35, 0.3, 0.16][n], R = [0.55, 0.55, 0.3, 0.2][n]; const t = n === 0 ? 10 : (n % 2 ? -10 : 10) + wob(frame, hits[n - 1], 6); return <Judge9 tilt={t} L={L} R={R} bL={Math.min(3, Math.ceil(n / 2) + (n ? 1 : 0))} bR={1 + Math.floor(n / 2)} m={{ mood: "surprised", look: [1, 0.2] }} b={{ mood: "surprised", look: [-1, 0.2] }} k={{ mood: "excited", pose: "hold", talk: n > 0 }}>
  <Pop at={at("now")}><T x={540} y={250} size={92} bg="#7c3aed" rotate={-2}>Now THAT side!</T></Pop>
  {["Nom!", "Nom!", "NOM!"].map((w, i) => <Pop key={i} at={hits[i]}><Shake at={hits[i]}><T x={[260, 540, 820][i]} y={[430, 470, 430][i]} size={110} color="#fde047" stroke rotate={i % 2 ? 4 : -4}>{w}</T></Shake></Pop>)}
</Judge9>; };

// 10  "Soon, only two tiny crumbs were left."
const S10 = () => { const { at, frame } = useLine(); return <Judge9 cx={900} s={1.45} tilt={0} L={0.03} R={0.03} m={{ mood: "surprised" }} b={{ mood: "surprised" }} k={{ mood: "happy", pose: "open" }}>
  {frame >= at("two") && <Counter x={540} y={430} from={1} to={2} at={at("two")} dur={20} size={170} color="#fde047" />}
  <Pop at={at("crumbs")}><T x={540} y={250} size={96} bg="#7c3aed" rotate={2}>Two tiny crumbs!</T></Pop>
</Judge9>; };

// 11  Mimi: "Oh, Billu! We were so busy fighting, we lost our cake!"
const S11 = () => { const { at } = useLine(); return <>
  <Wide cx={960} s={1.4} feet={1200}><Hill blanket>
    <Mimi x={730} mood="sad" pose="open" look={[1, -0.1]} />
    <Billu x={1190} mood="sad" look={[-1, -0.1]} />
    <Piece x={890} y={815} amt={0.03} s={1.6} /><Piece x={1030} y={815} amt={0.03} s={1.6} />
  </Hill></Wide>
  <Pop at={at("fighting")}><T x={540} y={250} size={96} bg="#475569" rotate={-2}>Too busy fighting...</T></Pop>
  <Pop at={at("lost")}><T x={540} y={410} size={100} color="#fca5a5" stroke rotate={2}>We lost our cake!</T></Pop>
</>; };

// 12  Kapi: "Oops! Sorry, friends. I'll bring bananas for a new one!"
const S12 = () => { const { at, frame } = useLine(); return <Judge9 scale={false} m={{ mood: frame >= at("bananas") ? "excited" : "sad" }} b={{ mood: frame >= at("bananas") ? "excited" : "sad" }} k={{ x: 970, face: "right", mood: frame >= at("bananas") ? "excited" : "worried", pose: frame >= at("bananas") ? "cheer" : "cover", look: [0, -0.2], blush: 1 - ease(frame, at("bananas"), 20) * 0.6 }}>
  {frame >= at("bananas") && <Pop at={at("bananas")}><Bananas x={540} y={500} s={1.1} rot={Math.sin(frame / 10) * 8} /></Pop>}
  <Pop at={at("oops")}><T x={540} y={250} size={110} color="#fda4af" stroke rotate={-3}>"Oops! Sorry!"</T></Pop>
</Judge9>; };

// 13  "So they baked with Granny. Mimi cut, and Billu picked first!"
const S13 = () => { const { at, frame } = useLine(); const c = ease(frame, at("cut"), 30), sp = ease(frame, at("picked"), 18); return <>
  <Wide cx={960} s={1.05} feet={1230} bg="kitchen"><Kitchen eve={0.85}>
    <Granny x={560} size={0.62} mood="happy" pose="point" look={[1, 0.4]} apron={1} />
    <Character id="mimi" x={760} y={GYW} size={0.5} mood="thinking" pose="hold" look={[1, 0.4]} />
    <Character id="billu" x={1330} y={GYW} size={0.5} face="left" mood={frame >= at("picked") ? "excited" : "happy"} pose={frame >= at("picked") ? "point" : "idle"} look={[-1, 0.4]} />
  </Kitchen></Wide>
  <TopCake x={540} y={660} r={165} cut={c} split={sp} />
  <Pop at={at("baked")}><T x={540} y={250} size={92} bg="#d97706" rotate={-2}>A new cake!</T></Pop>
  <Pop at={at("cut")}><T x={290} y={400} size={80} bg="#ca8a04" rotate={-3}>Mimi cuts</T></Pop>
  <Pop at={at("picked")}><T x={800} y={400} size={80} bg="#475569" rotate={3}>Billu picks!</T></Pop>
</>; };

// 14  Bobo: "When we share kindly, everyone gets some!"
const S14 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={960} s={1.12} feet={1200} bg="kitchen"><Kitchen eve={1}>
    <Character id="mimi" x={790} y={GYW} size={0.56} mood="happy" look={[0.3, 0.2]} talk />
    <Character id="billu" x={1130} y={GYW} size={0.56} face="left" mood="happy" look={[-0.3, 0.2]} talk />
    <Table>{[820, 920, 1000, 1100].map((px) => <Piece key={px} x={px} y={TABLE_TOP + 26} amt={0.07} s={0.85} />)}</Table>
    <Granny x={560} size={0.62} mood="happy" apron={1} look={[1, 0]} />
    <Kapi x={1360} size={0.56} face="left" mood="excited" look={[-1, 0]} talk />
    <Character id="bobo" x={960} y={GYW + 60} size={0.62} mood="excited" pose={frame >= at("everyone") ? "cheer" : "open"} look={[0, -0.1]} jump={at("everyone")} />
  </Kitchen></Wide>
  <Pop at={at("share")}><T x={540} y={230} size={100} bg="#db2777" rotate={-2}>Share kindly...</T></Pop>
  <Pop at={at("everyone")}><T x={540} y={430} size={92} color="#fde047" stroke rotate={2}>Everyone gets some!</T></Pop>
  <Hearts x={540} y={1000} at={at("kindly")} count={6} />
</>; };

// 15  Bobo: "So, little explorers... the bigger piece, or your best friend?"  (loops back to line 0)
const S15 = () => { const { at, frame } = useLine(); return <Opening>
  <Pop at={at("bigger")}><T x={540} y={250} size={96} bg="#7c3aed" rotate={-2}>The bigger piece...</T></Pop>
  <Pop at={at("best")}><T x={560} y={420} size={110} color="#fde047" stroke rotate={3}>...or your BEST friend?</T></Pop>
  {frame >= at("best") && <Hearts x={760} y={700} at={at("best")} count={4} />}
</Opening>; };

/* ---------- Short cover (no text): the two cats glaring over the cake, one piece MUCH bigger, Kapi peeking from the branch ---------- */
const CoverArt: React.FC = () => <>
  <Wide cx={960} s={1.35} feet={1330}><Hill blanket wind={0} kapi={{ mood: "excited", face: "left", look: [-0.6, 0.6], pose: "wave" }}>
    <Mimi x={730} mood="angry" pose="point" puff={1} look={[1, 0.2]} />
    <Billu x={1190} mood="angry" pose="cover" earTilt={45} look={[-1, 0.2]} />
    <Piece x={880} y={818} amt={0.6} s={1.3} /><Piece x={1040} y={818} amt={1.5} s={1.3} />
  </Hill></Wide>
</>;

export default episode({
  id: "e28",
  timing,
  world: "story",
  accent: "#fbbf24",
  flags: {},
  thumb: { art: CoverArt, title: "Cake or BEST friend?", sub: "Who gets the big piece?", color: "#fde047" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
