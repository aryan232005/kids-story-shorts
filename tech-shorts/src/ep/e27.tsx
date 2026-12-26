// e27: Dholu the Singing Donkey  (9:16 Short, daily run 2026-12-26; the long version is x11)
// PANCHATANTRA SERIES #6: "The Musical Donkey", kid-safe. Hook (Question): "Should I sing my loudest song... right now?"
// One moonlit night the whole village is asleep. Jaggu the jackal says "Shh, save your song for the morning", but Dholu the
// donkey is sure everyone will love it: HEE-HAW! Lights pop on all over the hill, the baby birds cry and everyone comes out in
// pajamas. Dholu's ears droop; he says sorry and that he should have listened. Granny: a big voice needs the right time and the
// right place. Next morning on the hilltop Dholu sings again and everyone cheers. Lesson: there's a right time for everything.
// Style: storybook pastel. Places: the moonlit village at night, the hilltop at sunrise. Props from x11 (wide scenes framed
// for 9:16 with <Wide>: the wide 1920x1080 world scaled and cropped, art kept in y 170..1380).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e27.json";
import { episode, useLine, Character, Txt, Sparkles, Hearts, Shake, Pop, Waves, Icon, ease } from "../kit";
import { Village, HillTop, Crowd, Sing, Sorry, Granny, OpenMouth, Boom, Notes, mouthOf, SKY } from "./x11";
import type { ChickMode, Who } from "./x11";
import { StarField } from "./x05";
import { Zzz } from "./x07";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const OUTLINE = "drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 0 2px #1e1b4b) drop-shadow(0 5px 0 rgba(30,27,75,0.85))";
const T: React.FC<React.ComponentProps<typeof Txt>> = (p0) => { const p = { ...p0, size: Math.round((p0.size ?? 80) * 0.85) }; return p.stroke ? <div style={{ position: "absolute", inset: 0, filter: OUTLINE }}><Txt maxWidth={900} {...p} /></div> : <Txt maxWidth={900} {...p} />; };
const SVG: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const GYW = 800; // feet line in the wide world

type Tm = "night" | "sunrise" | "day";
const TOP: Record<Tm, string> = { night: "#0b1340", sunrise: "#60a5fa", day: "#60c5f5" };
const LOW: Record<Tm, string> = { night: "#2f6458", sunrise: "#8cc46a", day: "#7cc46a" };
/** Frame the wide (1920x1080) world for 9:16: scale s, wide x cx at the screen centre, wide feet line at screen y feet. */
const Wide: React.FC<{ cx?: number; s?: number; feet?: number; t?: Tm; children: React.ReactNode }> = ({ cx = 960, s = 1.15, feet = 1170, t = "night", children }) => {
  const left = 540 - cx * s, top = feet - GYW * s;
  return <AbsoluteFill>
    <div style={{ ...FULL, background: `linear-gradient(180deg, ${TOP[t]} 0%, ${TOP[t]} 50%, ${LOW[t]} 50%, ${LOW[t]} 100%)` }} />
    {t === "night" && top > 0 && <StarField h={top + 40} w={1080} n={26} seed={3} />}
    <div style={{ position: "absolute", left, top, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: "0 0" }}>{children}</div>
  </AbsoluteFill>;
};
/** Screen point of a wide-world point under a <Wide> framing. */
const scr = (wx: number, wy: number, cx = 960, s = 1.15, feet = 1170): [number, number] => [540 - cx * s + wx * s, feet - GYW * s + wy * s];

/** Opening / closing shot: the sleeping village at night, Dholu ready to sing (big), Zs over the houses. */
const NightDholu: React.FC<{ d?: Who; o?: number; boom?: boolean; children?: React.ReactNode }> = ({ d = {}, o = 0, boom, children }) => {
  const CX = 1000, S = 1.2, F = 1210; const [mx, my] = scr(...mouthOf(1060, GYW, 0.72), CX, S, F);
  return <>
    <Wide cx={CX} s={S} feet={F}>
      <Village t="night" zzz patch={false}>
        <Character id="dholu" x={1060} y={GYW} size={0.72} face="left" mood="excited" pose="cheer" look={[-0.3, -0.8]} {...d} />
        <OpenMouth x={1060} o={o} />
      </Village>
    </Wide>
    {boom && <Boom x={mx} y={my} at={0} s={0.8} />}
    {children}
  </>;
};

// 0  Dholu: "Should I sing my loudest song... right now?"
const S0 = () => { const { at, sec, frame } = useLine(); return <NightDholu o={frame >= at("loudest") ? 1 : 0.45} boom={frame >= at("loudest")}>
  <T x={540} y={220} size={88} bg="#7c3aed" rotate={-2} at={sec(0.05)}>My LOUDEST song?</T>
  <Pop at={at("now")}><T x={700} y={370} size={110} color="#fde047" stroke rotate={3}>Right NOW?</T></Pop>
</NightDholu>; };

// 1  Bobo: "Meet Dholu the donkey, from a Panchatantra tale!"
const S1 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={900} s={1.05} t="day"><Village t="day" patch={false}>
    <Character id="bobo" x={680} y={GYW} size={0.62} mood="excited" pose="point" look={[1, -0.3]} />
    <Character id="dholu" x={1100} y={GYW} size={0.72} face="left" mood="excited" pose="wave" look={[-1, -0.1]} at={at("dholu")} />
  </Village></Wide>
  <Pop at={at("dholu")}><T x={560} y={290} size={120} color="#e7e5e4" stroke rotate={-3}>Dholu!</T></Pop>
  <Pop at={at("panchatantra")}><T x={540} y={460} size={86} bg="#b45309" rotate={2}>A Panchatantra tale</T></Pop>
  {frame >= at("panchatantra") && <Sparkles x={540} y={460} at={at("panchatantra")} spread={300} color="#fde68a" />}
</>; };

// 2  "Dholu loved to sing, but his voice was very, very big."
const S2 = () => { const { at, frame } = useLine(); const [mx, my] = scr(...mouthOf(1060, GYW, 0.72), 1060, 1.3, 1170); return <>
  <Wide cx={1060} s={1.3} t="day"><Village t="day" patch={false} leaves={frame >= at("big") ? 1 : 0}><Character id="dholu" x={1060} y={GYW} size={0.72} face="left" mood="excited" pose="cheer" look={[-0.2, -0.5]} talk={frame >= at("sing")} /></Village></Wide>
  {frame >= at("sing") && <Notes x={mx - 40} y={my - 160} n={4} c="#7c3aed" />}
  {frame >= at("big") && <Boom x={mx} y={my} at={at("big")} s={0.8} />}
  <Pop at={at("sing")}><T x={520} y={240} size={92} bg="#7c3aed" rotate={-2}>He loved to sing!</T></Pop>
  <Pop at={at("big")}><Shake at={at("big")}><T x={540} y={450} size={120} color="#fde047" stroke rotate={3}>A BIG voice!</T></Shake></Pop>
</>; };

// 3  "One moonlit night, the whole village was fast asleep."
const S3 = () => { const { at, dur, frame } = useLine(); const s = 0.68 + 0.06 * ease(frame, 0, dur); return <>
  <Wide cx={1000} s={s} feet={1220}><Village t="night" zzz patch={false} /></Wide>
  <Pop at={at("moonlit")}><T x={420} y={250} size={88} bg="#4338ca" rotate={-2}>One moonlit night...</T></Pop>
  <Pop at={at("asleep")}><T x={540} y={480} size={104} color="#c7d2fe" stroke rotate={2}>Fast asleep!</T></Pop>
  <Zzz x={600} y={760} />
</>; };

/** Night garden two-shot framed for 9:16: Jaggu (left) and Dholu (right). */
const Pair: React.FC<{ d?: Who; j?: Who; children?: React.ReactNode; lit?: number[]; quake?: number; nest?: ChickMode[] }> = ({ d = {}, j = {}, children, lit, quake, nest }) => <>
  <Wide cx={880} s={1.12}><Village t="night" zzz={!lit} lit={lit} quake={quake} nest={nest}>
    <Character id="jaggu" x={660} y={GYW} size={0.6} look={[1, -0.4]} {...j} />
    <Character id="dholu" x={1080} y={GYW} size={0.72} face="left" look={[-1, 0.2]} {...d} />
  </Village></Wide>
  {children}
</>;

// 4  Jaggu: "Shh, Dholu! Save your song for the morning."
const S4 = () => { const { at } = useLine(); return <Pair j={{ mood: "worried", pose: "think" }} d={{ mood: "excited" }}>
  <Pop at={at("shh")}><T x={300} y={300} size={130} color="#c7d2fe" stroke rotate={-3}>Shh!</T></Pop>
  <Pop at={at("morning")}><div style={{ position: "absolute", left: 560, top: 200, width: 360, height: 300, borderRadius: 40, background: SKY.sunrise, border: "8px solid white", boxShadow: "0 10px 0 rgba(30,27,75,0.3)" }} /><Icon name="sun" x={740} y={320} size={170} color="yellow" /><T x={740} y={445} size={66} color="#1e1b4b">Morning!</T></Pop>
</Pair>; };

// 5  Dholu: "But the moon is shining now! Everyone will love it!"
const S5 = () => { const { at, frame } = useLine(); return <Pair j={{ mood: "worried" }} d={{ mood: "excited", pose: frame >= at("love") ? "cheer" : "point", face: frame >= at("love") ? "left" : "right", look: frame >= at("love") ? [-1, 0] : [0.3, -1] }}>
  <Pop at={at("now")}><T x={420} y={280} size={120} color="#fde047" stroke rotate={-3}>NOW!</T></Pop>
  <Pop at={at("love")}><T x={520} y={460} size={84} bg="#db2777" rotate={2}>Everyone will love it!</T></Pop>
  {frame >= at("love") && <Hearts x={700} y={650} at={at("love")} count={5} />}
</Pair>; };

/** Shake the whole frame. */
const Quake: React.FC<{ a: number; children: React.ReactNode }> = ({ a, children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ transform: `translate(${Math.sin(f * 2.1) * 9 * a}px, ${Math.cos(f * 2.7) * 6 * a}px)` }}>{children}</AbsoluteFill>; };

// 6  Dholu: "HEE-HAW! HEE-HAW! HEE-HAAAW!"
const S6 = () => { const { at } = useLine(); const [mx, my] = scr(...mouthOf(1060, GYW, 0.72), 1000, 1.2, 1210); return <>
  <Quake a={1}><NightDholu o={1} /></Quake>
  <Boom x={mx} y={my} at={0} s={1.1} />
  <Pop at={at("heehaw")}><Shake at={at("heehaw")}><T x={330} y={260} size={110} color="#fde047" stroke rotate={-5}>HEE-HAW!</T></Shake></Pop>
  <Pop at={at("heehaw", 2)}><Shake at={at("heehaw", 2)}><T x={740} y={420} size={110} color="#fde047" stroke rotate={5}>HEE-HAW!</T></Shake></Pop>
  <Pop at={at("heehaw", 3)}><Shake at={at("heehaw", 3)}><T x={460} y={590} size={124} color="#f9a8d4" stroke rotate={-3}>HEE-HAAAW!</T></Shake></Pop>
</>; };

// 7  "Pop, pop, pop! Lights came on all over the hill."
const S7 = () => { const { at, frame } = useLine(); const p = [at("pop"), at("pop", 2), at("pop", 3)]; const lit = [frame >= p[0] ? 1 : 0, frame >= p[1] ? 1 : 0, frame >= p[2] ? 1 : 0, frame >= at("lights") ? 1 : 0]; return <>
  <Wide cx={980} s={0.74} feet={1220}><Village t="night" lit={lit} patch={false} quake={0.4} /></Wide>
  {p.map((t0, i) => <Pop key={i} at={t0}><Shake at={t0}><T x={[260, 540, 820][i]} y={[620, 560, 640][i]} size={96} color="#fde047" stroke rotate={[-4, 2, 4][i]}>POP!</T></Shake></Pop>)}
  <Pop at={at("lights")}><T x={540} y={300} size={88} bg="#ca8a04" rotate={-2}>Lights on everywhere!</T></Pop>
</>; };

// 8  "The baby birds cried, and everyone came out in pajamas."
const S8 = () => { const { at, frame } = useLine(); const p = ease(frame, at("everyone") - 10, 40); return <>
  <Wide cx={1000} s={0.74} feet={1230}><Crowd d={{ mood: "worried" }} g={{ x: 300 - (1 - p) * 500 }} b={{ x: 560 - (1 - p) * 500 }} p={{ x: 1420 + (1 - p) * 500 }} m={{ x: 1650 + (1 - p) * 500 }} /></Wide>
  <Pop at={at("cried")}><T x={540} y={250} size={84} bg="#2563eb" rotate={-2}>The baby birds cried!</T></Pop>
  <Pop at={at("pajamas")}><T x={540} y={450} size={100} color="#c7d2fe" stroke rotate={2}>Pajamas!</T></Pop>
</>; };

// 9  "Dholu's long ears drooped. He felt so sorry."
const S9 = () => { const { at, frame } = useLine(); const e = 70 * ease(frame, at("drooped") - 6, 40); return <>
  <Wide cx={960} s={1.9} feet={1700}><Crowd d={{ mood: frame >= at("sorry") ? "sad" : "neutral", earTilt: frame >= at("sorry") ? 0 : e, look: [0, 0.5] }} /></Wide>
  <Pop at={at("drooped")}><T x={540} y={240} size={96} color="#c7d2fe" stroke rotate={-3}>Ears down...</T></Pop>
  <Pop at={at("sorry")}><T x={540} y={460} size={90} bg="#64748b" rotate={2}>He felt so sorry</T></Pop>
</>; };

// 10  Dholu: "I'm sorry, everyone. Jaggu, I should have listened."
const S10 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={990} s={1.1}><Sorry d={{ mood: frame >= at("listened") ? "thinking" : "sad" }} j={{ mood: "happy" }} /></Wide>
  <Pop at={at("sorry")}><T x={540} y={240} size={110} bg="#db2777" rotate={-2}>Sorry!</T></Pop>
  <Pop at={at("listened")}><T x={540} y={450} size={84} color="#fde047" stroke rotate={2}>I should have listened.</T></Pop>
  {frame >= at("listened") && <Hearts x={560} y={700} at={at("listened")} count={4} />}
</>; };

// 11  Granny: "A big voice needs the right time and the right place."
const S11 = () => { const { at } = useLine(); return <>
  <Wide cx={560} s={1.25}><Village t="night" lit={[1, 1, 1, 1]} patch={false}>
    <Granny x={420} size={0.7} lantern cap mood="happy" look={[1, -0.2]} />
    <Character id="dholu" x={860} y={GYW} size={0.62} face="left" mood="thinking" look={[-1, -0.2]} />
  </Village></Wide>
  <Pop at={at("time")}><Icon name="clock" x={300} y={260} size={150} color="#f59e0b" /></Pop>
  <Pop at={at("time")}><T x={300} y={410} size={72} bg="#2563eb" rotate={-2}>Right TIME</T></Pop>
  <Pop at={at("place")}><Icon name="house" x={780} y={260} size={150} color="#ec4899" /></Pop>
  <Pop at={at("place")}><T x={780} y={410} size={72} bg="#db2777" rotate={2}>Right PLACE</T></Pop>
</>; };

// 12  "The next morning, on the hilltop, Dholu sang again. Everyone cheered!"
const S12 = () => { const { at, frame } = useLine(); const sing = frame >= at("sang"); const ch = frame >= at("cheered"); const [mx, my] = scr(...mouthOf(960, GYW, 0.7), 1000, 0.62, 1230); return <>
  <Wide cx={1000} s={0.62} feet={1230} t="sunrise"><Sing sunY={mix(600, 230, ease(frame, 0, 80))} birds={sing ? "sing" : "sit"} d={{ mood: "excited", pose: sing ? "cheer" : "wave" }} b={{ mood: "excited", pose: ch ? "cheer" : "idle", jump: at("cheered") }} j={{ mood: "excited", pose: ch ? "cheer" : "idle", jump: at("cheered") + 8 }} p={{ mood: "excited", pose: ch ? "cheer" : "idle", jump: at("cheered") + 4 }} g={{ mood: "happy", pose: ch ? "wave" : "idle" }} m={{ mood: "excited", pose: ch ? "cheer" : "idle" }} /></Wide>
  {sing && <Boom x={mx} y={my} at={at("sang")} s={0.6} c="#f472b6" />}
  {sing && <Notes x={540} y={700} n={5} c="#7c3aed" spread={240} />}
  <Pop at={at("morning")}><T x={520} y={260} size={84} bg="#f97316" rotate={-2}>The next morning...</T></Pop>
  <Pop at={at("cheered")}><T x={540} y={440} size={120} color="#fde047" stroke rotate={3}>Hooray!</T></Pop>
</>; };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// 13  Bobo: "There's a right time for everything, even a big song!"
const S13 = () => { const { at, frame } = useLine(); return <>
  <Wide cx={900} s={1.05} t="sunrise"><HillTop log={false}>
    <Character id="bobo" x={700} y={GYW} size={0.74} mood="excited" pose={frame >= at("everything") ? "cheer" : "open"} look={[0.6, -0.2]} jump={at("song")} />
    <Character id="dholu" x={1130} y={GYW} size={0.66} face="left" mood="happy" look={[-1, 0]} />
  </HillTop></Wide>
  <Pop at={at("right")}><T x={540} y={240} size={100} bg="#db2777" rotate={-2}>A right time</T></Pop>
  <Pop at={at("everything")}><T x={540} y={450} size={110} color="#fde047" stroke rotate={2}>for everything!</T></Pop>
  <Sparkles x={540} y={420} at={at("everything")} spread={320} color="#fef08a" />
</>; };

// 14  Bobo: "Little explorers, when is the best time for your big song?"  (back to the night village, like line 0)
const S14 = () => { const { at, frame } = useLine(); return <NightDholu o={0} d={{ mood: "happy", pose: "idle", look: [-1, 0.3] }}>
  <Character id="bobo" x={250} y={1240} size={0.66} mood="happy" pose="point" look={[0.7, -0.3]} />
  <Pop at={at("best")}><div style={{ position: "absolute", left: 120, top: 200, width: 360, height: 280, borderRadius: 40, background: SKY.sunrise, border: "8px solid white" }} /><Icon name="sun" x={300} y={340} size={170} color="yellow" /></Pop>
  <Pop at={at("best") + 12}><div style={{ position: "absolute", left: 600, top: 200, width: 360, height: 280, borderRadius: 40, background: SKY.night, border: "8px solid white" }} /><SVG><circle cx={780} cy={300} r={50} fill="#f1f5f9" /></SVG><Zzz x={700} y={420} /></Pop>
  {frame >= at("song") && <Waves x={300} y={340} color="#fde047" size={200} />}
  <Pop at={at("your")}><T x={540} y={610} size={92} color="#fde047" stroke rotate={2}>YOUR big song?</T></Pop>
</NightDholu>; };

/* ---------- Short cover (no text): Dholu BIG under the moon, mouth wide open, the sleeping village with Zs ---------- */
const CoverArt: React.FC = () => <>
  <Wide cx={1060} s={1.55} feet={1330}>
    <Village t="night" zzz patch={false} fire={false}>
      <Character id="dholu" x={1060} y={GYW} size={0.72} face="left" mood="excited" pose="cheer" look={[-0.3, -0.8]} />
      <OpenMouth x={1060} o={1} />
      <Character id="jaggu" x={770} y={GYW} size={0.5} mood="worried" pose="cover" look={[1, -0.4]} />
    </Village>
  </Wide>
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 560, background: "linear-gradient(180deg, #eef2ff 0%, rgba(224,231,255,0.75) 40%, rgba(199,210,254,0) 100%)" }} />
  <Boom x={scr(...mouthOf(1060, GYW, 0.72), 1060, 1.55, 1330)[0]} y={scr(...mouthOf(1060, GYW, 0.72), 1060, 1.55, 1330)[1]} at={-100} s={1.1} />
</>;

export default episode({
  id: "e27",
  timing,
  world: "story",
  accent: "#fde047",
  flags: { pastel: true },
  thumb: { art: CoverArt, title: "Too LOUD for night?", sub: "Dholu's big song!", color: "#fde047" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14],
});
