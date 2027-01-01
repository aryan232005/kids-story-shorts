// e33: Pip and the Strongest of All  (9:16 Short, daily run 2027-01-01; the long version is x17)
// PANCHATANTRA SERIES #12: The Mouse Maiden (Panchatantra Book 3: sun -> cloud -> wind -> mountain -> the little digger), kid-safe
// (no marriage, no magic: a search for "the strongest in the whole world").
// Hook (Question): "Who's the strongest in the whole world? Can you guess?"
// Pip can't lift Granny's big shovel and wishes she were the strongest. Sun: "Cloud can cover me"; Cloud: "Wind blows me away";
// Wind: "I can't move Old Mountain"; Old Mountain: "tiny diggers dig right into me" -> out pops Rocky: bunnies are the diggers!
// Back home Pip digs the hole for Granny's apple tree. Lesson: everyone is strong in their own special way.
// Style: storybook pastel. Places and props from x17 (framed for 9:16 with <Wide>, plus a 9:16 line-up of the sky friends).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e33.json";
import { episode, useLine, Txt, Sparkles, Shake, Pop, Character, ease } from "../kit";
import { Thought } from "./x05";
import { OUTLINE, mix } from "./x16";
import { Pip, Bobo, Granny, Rocky, Sun, CloudC, WindC, Mountain, Shovel, AppleTree, Dirt, Garden, Hilltop, Trail, Foot, SkyBg, GRASS, SPOT, MX, BURROWS, GY } from "./x17";
import type { Tm } from "./x17";

const T: React.FC<React.ComponentProps<typeof Txt>> = ({ stroke, ...p0 }) => { const p = { ...p0, size: Math.round((p0.size ?? 80) * 0.85) }; return stroke ? <div style={{ position: "absolute", inset: 0, filter: OUTLINE }}><Txt maxWidth={940} weight={900} {...p} /></div> : <Txt maxWidth={940} {...p} />; };
const Bang: React.FC<{ at: number; x: number; y: number; size?: number; color?: string; rot?: number; children: React.ReactNode }> = ({ at, x, y, size = 130, color = "#fde047", rot = -4, children }) =>
  <Pop at={at}><Shake at={at} amount={14}><T x={x} y={y} size={size} color={color} stroke rotate={rot}>{children}</T></Shake></Pop>;

/** Frame the wide (1920x1080) world for 9:16: wide point (cx, cy) lands at screen (540, sy), scale s. */
const TOP: Record<Tm, string> = { morn: "#38bdf8", grey: "#94a3b8", gold: "#60a5fa", dusk: "#6d28d9" };
const Wide: React.FC<{ cx?: number; cy?: number; sy?: number; s?: number; t?: Tm; grey?: number; ground?: string; children: React.ReactNode }> = ({ cx = 960, cy = GY, sy = 1290, s = 1.3, t = "morn", grey = 0, ground, children }) => {
  const left = 540 - cx * s, tp = sy - cy * s;
  return <AbsoluteFill>
    <div style={{ position: "absolute", inset: 0, background: TOP[t] }} />
    {grey > 0 && <div style={{ position: "absolute", inset: 0, background: TOP.grey, opacity: grey }} />}
    <div style={{ position: "absolute", left: 0, right: 0, top: tp + 1080 * s - 4, bottom: 0, background: ground ?? GRASS[t][2] }} />
    <div style={{ position: "absolute", left, top: tp, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: "0 0" }}>{children}</div>
  </AbsoluteFill>;
};

/** The hook picture (9:16): Pip looks up at Mister Sun, Miss Cloud, Mister Wind and Old Mountain. */
const Lineup: React.FC<{ p?: number; pip?: React.ComponentProps<typeof Pip> }> = ({ p = 0, pip = {} }) => { const f = useCurrentFrame(); return <AbsoluteFill>
  <SkyBg t="morn" />
  <Sun x={830} y={650} r={125} look={[-0.8, 0.6]} />
  <CloudC x={270} y={620} s={0.52} look={[0.8, 0.6]} />
  <Mountain x={520} y={1300} s={0.82} look={[0.5, 0.7]} />
  <WindC x={220 + Math.sin(f / 30) * 10} y={930} s={0.5} look={[1, 0.5]} />
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <rect x={0} y={1280} width={1080} height={640} fill={GRASS.morn[1]} />
    <path d="M0 1284 Q540 1250 1080 1284" fill={GRASS.morn[1]} stroke={GRASS.morn[2]} strokeWidth={6} />
    <path d="M620 1920 Q700 1500 1080 1420" stroke="#e7c9a0" strokeWidth={70} fill="none" opacity={0.85} />
  </svg>
  <Pip x={800} y={1370} size={0.6 + 0.03 * p} mood="thinking" look={[-0.5, -0.9]} face="left" {...pip} />
</AbsoluteFill>; };

// 0  Pip: "Who's the strongest in the whole world? Can you guess?"
const S0 = () => { const { at, sec, frame, dur } = useLine(); return <>
  <Lineup p={ease(frame, 0, dur)} />
  <Pop at={sec(0.05)}><T x={540} y={190} size={100} color="#fde047" stroke rotate={-2}>Who's the</T></Pop>
  <Pop at={sec(0.05)}><T x={540} y={320} size={132} color="#fde047" stroke rotate={-2}>STRONGEST?</T></Pop>
  <Pop at={at("guess")}><T x={540} y={470} size={84} bg="#7c3aed" rotate={2}>Can you guess?</T></Pop>
</>; };

// 1  Bobo: "A Panchatantra tale: Pip's big search!"
const S1 = () => { const { at } = useLine(); return <>
  <Wide cx={700} s={1.25}><Garden tree="pot" treeX={1120} basket={false}>
    <Bobo x={560} size={0.62} mood="excited" pose="point" look={[1, -0.2]} />
    <Pip x={820} size={0.54} at={at("pip's")} mood="excited" pose="wave" face="left" look={[-0.6, -0.2]} jump={at("search")} />
  </Garden></Wide>
  <Pop at={at("panchatantra")}><T x={540} y={300} size={96} bg="#b45309" rotate={-2}>A Panchatantra tale</T></Pop>
  <Pop at={at("search")}><T x={540} y={470} size={100} color="#fde68a" stroke rotate={2}>Pip's big search!</T></Pop>
</>; };

// 2  "Pip tried to lift Granny's big shovel. Oof! Too heavy."
const S2 = () => { const { at, frame } = useLine(); const li = at("lift"); const oo = at("oof"); const tug = frame >= li && frame < oo ? Math.sin(frame / 3) : 0; return <>
  <Wide cx={770} cy={600} sy={1120} s={1.6}><Garden tree="pot" treeX={1250} shovel={false}>
    <Shovel x={700} y={GY + 20} s={0.9} lean={-8 + tug * 1.5} jig={frame >= li && frame < oo ? 1 : 0} />
    <Pip x={830 + tug * 8} size={0.56} mood={frame >= oo ? "surprised" : frame >= li ? "angry" : "happy"} arms={frame >= li && frame < oo ? [120, 120] : undefined} pose={frame >= oo ? "shrug" : "idle"} face="left" look={[-0.8, -0.4]} />
  </Garden></Wide>
  <Pop at={at("shovel")}><T x={540} y={300} size={90} bg="#b45309" rotate={-2}>The big shovel</T></Pop>
  <Bang at={oo} x={300} y={500} size={140}>OOF!</Bang>
  <Pop at={at("heavy")}><T x={720} y={650} size={96} color="#fca5a5" stroke rotate={2}>Too heavy!</T></Pop>
</>; };

// 3  Pip: "I wish I was the strongest in the whole world!"
const S3 = () => { const { at } = useLine(); const st = at("strongest"); return <>
  <Wide cx={900} cy={560} sy={1150} s={1.7}><Garden tree="pot" treeX={1320}>
    <Pip x={900} size={0.56} mood="thinking" pose="think" earTilt={30} look={[0.2, -0.9]} />
  </Garden></Wide>
  <Thought x={540} y={420} w={600} h={380} at={at("wish")} tail={[560, 700]}>
    <Character id="pip" x={300} y={350} size={0.4} mood="excited" pose="cheer" crown />
  </Thought>
  <Pop at={st}><T x={540} y={190} size={100} color="#fde047" stroke rotate={-2}>The strongest!</T></Pop>
  <Sparkles x={540} y={420} at={st} spread={280} count={10} color="#fef08a" />
</>; };

// 4  "So Pip and Bobo climbed the sunny hill, and asked the sun."
const S4 = () => { const { at, frame } = useLine(); const as = at("asked"); return <>
  <Wide cx={1080} cy={560} sy={1100} s={1.15} ground="#4faa48"><Hilltop sun={{ x: 1280, y: 280, r: 150, look: [-0.8, 0.6] }}>
    <Bobo x={880} size={0.6} mood="happy" look={[1, -0.8]} walk={frame < as} />
    <Pip x={1080} size={0.52} mood="excited" pose={frame >= as ? "point" : "idle"} look={[0.6, -0.9]} walk={frame < as} />
  </Hilltop></Wide>
  <Pop at={at("sunny")}><T x={540} y={240} size={90} bg="#16a34a" rotate={-2}>Up the sunny hill</T></Pop>
  <Pop at={as}><T x={540} y={400} size={90} color="#fef9c3" stroke rotate={2}>Mister Sun?</T></Pop>
</>; };

// 5  Sun: "I'm strong! But Cloud can cover me up."
const S5 = () => { const { at, frame } = useLine(); const cv = at("cover"); const p = frame >= at("cloud") ? ease(frame, at("cloud"), Math.max(20, cv - at("cloud") + 20)) : 0; return <>
  <Wide cx={1380} cy={330} sy={760} s={1.6} grey={p * 0.8} ground="#4faa48"><Hilltop grey={p * 0.8} sun={{ x: 1400, y: 300, r: 150, look: p > 0.2 ? [-1, 0] : [-0.5, 0.7] }} sky={<CloudC x={mix(900, 1380, p)} y={mix(250, 330, p)} s={0.75} look={[1, 0]} mood="proud" />} /></Wide>
  <Pop at={at("strong")}><T x={540} y={250} size={110} color="#fde047" stroke rotate={-2}>I'm strong!</T></Pop>
  <Pop at={cv}><T x={540} y={1240} size={90} bg="#64748b" rotate={2}>Cloud covers me!</T></Pop>
</>; };

// 6  Cloud: "I'm strong! But Wind blows me away. Whoosh!"
const S6 = () => { const { at, frame } = useLine(); const wh = at("whoosh"); const bl = at("blows"); const p = frame >= bl ? ease(frame, bl, 50) : 0; const w = frame >= at("wind") ? ease(frame, at("wind"), 30) : 0; return <>
  <Wide cx={1100} cy={330} sy={760} s={1.5} grey={0.6 * (1 - p)} ground="#4faa48"><Hilltop grey={0.6 * (1 - p)} wind={w} sun={{ x: 1590, y: 220 }} sky={<><CloudC x={mix(1100, 1900, p)} y={mix(330, 200, p)} s={0.8 - 0.3 * p} tilt={p * 16} look={[-0.6, 0.6]} puff={frame < bl && frame >= at("strong") ? 0.5 : 0} /><WindC x={mix(300, 760, w)} y={360} s={0.75} mood={frame >= bl ? "blow" : "happy"} blow={w} /></>} /></Wide>
  <Pop at={at("strong")}><T x={540} y={250} size={110} color="white" stroke rotate={-2}>I'm strong!</T></Pop>
  <Bang at={wh} x={540} y={1230} size={140} color="#e0f2fe">WHOOSH!</Bang>
</>; };

// 7  Wind: "I'm strong! But I can't move Old Mountain."
const S7 = () => { const { at, frame } = useLine(); const om = at("old"); return <>
  <Wide cx={900} cy={560} sy={1100} s={1.15} ground={GRASS.morn[1]}><Trail t="morn" mx={1180} ms={0.5}>
    <WindC x={660} y={330} s={0.85} mood={frame >= at("can't") ? "blow" : "happy"} blow={frame >= at("can't") ? 1 : 0} look={[1, 0.3]} />
  </Trail></Wide>
  <Pop at={at("strong")}><T x={540} y={250} size={110} color="#e0f2fe" stroke rotate={-2}>I'm strong!</T></Pop>
  <Pop at={om}><T x={540} y={1250} size={90} bg="#4f46e5" rotate={2}>Old Mountain!</T></Pop>
</>; };

// 8  "So off they went, to the Big Blue Mountain."
const S8 = () => { const { at, frame, dur } = useLine(); const p = ease(frame, 0, dur); return <>
  <Wide cx={1000} s={1.25} t="gold" ground={GRASS.gold[1]}><Trail t="gold" scroll={frame * 4} mx={1350} ms={mix(0.42, 0.62, p)}>
    <Bobo x={760} size={0.6} walk mood="happy" look={[0.6, -0.2]} />
    <Pip x={1000} size={0.5} walk mood="excited" look={[0.7, -0.3]} />
  </Trail></Wide>
  <Pop at={at("off")}><T x={540} y={270} size={90} bg="#b45309" rotate={-2}>Off they went!</T></Pop>
  <Pop at={at("big")}><T x={540} y={430} size={86} color="#c7d2fe" stroke rotate={2}>The Big Blue Mountain</T></Pop>
</>; };

// 9  Mountain: "I'm strong! But tiny diggers dig right into me."
const S9 = () => { const { at } = useLine(); return <>
  <Wide cx={MX} cy={520} sy={1000} s={1.05} t="gold" ground={GRASS.gold[1]}><Foot mt={{ look: [0, 0.9], puffs: at("dig") }} /></Wide>
  <Pop at={at("strong")}><T x={540} y={250} size={110} color="#c7d2fe" stroke rotate={-2}>I'm strong!</T></Pop>
  <Bang at={at("tiny")} x={540} y={1280} size={96} color="#fed7aa">Tiny diggers!</Bang>
</>; };

// 10  "Out of a tunnel popped a bunny. It was Rocky!"
const bxy = (i: number) => [MX + BURROWS[i][0], GY - 10 + BURROWS[i][1]] as const;
const S10 = () => { const { at, frame } = useLine(); const po = at("popped"); const [rx, ry] = bxy(2); const up = frame >= po ? ease(frame, po, 14) : 0; return <>
  <Wide cx={rx + 200} cy={GY - 120} sy={1050} s={1.7} t="gold" ground={GRASS.gold[1]}><Foot mt={{ look: [0.3, 1] }}>
    <div style={{ position: "absolute", left: rx - 70, top: ry - 160, width: 140, height: 160, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -(rx - 70), top: -(ry - 160), width: 1920, height: 1080 }}><Rocky x={rx} y={ry + 200 - up * 200} size={0.34} mood="excited" pose="wave" look={[0.7, -0.2]} /></div>
    </div>
    <Pip x={rx + 330} size={0.5} mood={frame >= po ? "surprised" : "thinking"} face="left" look={[-0.8, 0.1]} jump={at("rocky")} />
  </Foot></Wide>
  <Bang at={po} x={300} y={420} size={130}>POP!</Bang>
  <Pop at={at("rocky")}><T x={600} y={260} size={110} color="#e5e7eb" stroke rotate={2}>It's Rocky!</T></Pop>
</>; };

// 11  Pip: "Bunnies are the diggers? I'm a bunny! I'm strong too!"
const S11 = () => { const { at, frame } = useLine(); const bu = at("bunny"); const tilt = frame >= bu ? -8 : 40; return <>
  <Wide cx={1250} cy={GY - 200} sy={1050} s={1.55} t="gold" ground={GRASS.gold[1]}><Foot mt={{ look: [0.6, 0.8], mood: "proud" }}>
    <Rocky x={1130} size={0.46} mood="excited" pose="cheer" look={[0.8, -0.2]} />
    <Pip x={1380} size={0.5} mood={frame >= bu ? "excited" : "surprised"} pose={frame >= at("strong") ? "cheer" : "idle"} face="left" look={[-0.6, -0.4]} earTilt={tilt} jump={bu} />
  </Foot></Wide>
  <Pop at={at("diggers")}><T x={540} y={250} size={90} color="#fbcfe8" stroke rotate={-2}>Bunnies dig?</T></Pop>
  <Pop at={bu}><T x={540} y={400} size={90} bg="#db2777" rotate={2}>I'm a bunny!</T></Pop>
  <Bang at={at("strong")} x={540} y={570} size={110}>Strong too!</Bang>
</>; };

// 12  "Back home, Pip dug a hole for Granny's apple tree. Dig, dig, dig!"
const S12 = () => { const { at, frame } = useLine(); const dg = at("dug"); const on = frame >= dg; const d = on ? ease(frame, dg, 110) : 0; return <>
  <Wide cx={SPOT[0] + 40} cy={GY - 60} sy={1080} s={1.7} t="dusk"><Garden t="dusk" tree="pot" treeX={1260} hole={d} shovel={false} can={false}>
    <Dirt x={SPOT[0]} y={SPOT[1] - 20} on={on} n={12} spread={0.9} />
    <Pip x={SPOT[0] - 160} y={GY + 24} size={0.5} mood="excited" arms={on ? [70 + Math.sin(frame / 1.8) * 45, 70 + Math.cos(frame / 1.8) * 45] : undefined} look={[0.6, 0.8]} />
    <Granny x={1230} size={0.62} mood={d > 0.8 ? "excited" : "surprised"} face="left" look={[-0.8, 0.5]} />
  </Garden></Wide>
  <Pop at={at("home")}><T x={540} y={250} size={90} color="#fff7ed" stroke rotate={-2}>Back home...</T></Pop>
  <Bang at={at("dig")} x={230} y={430} size={110}>Dig!</Bang>
  <Bang at={at("dig", 2)} x={540} y={400} size={120} rot={4}>Dig!</Bang>
  <Bang at={at("dig", 3)} x={850} y={430} size={130}>DIG!</Bang>
</>; };

// 13  Bobo: "Everyone is strong in their own special way!"
const S13 = () => { const { at, frame } = useLine(); const sp = at("special"); return <>
  <Wide cx={880} s={1.2} t="dusk"><Garden t="dusk" tree="ground" shovel={false} can={false}>
    <Bobo x={620} size={0.62} mood="excited" pose={frame >= sp ? "cheer" : "open"} look={[0.6, -0.2]} />
    <Pip x={830} size={0.52} mood="excited" pose={frame >= sp ? "cheer" : "idle"} look={[-0.4, -0.3]} jump={sp} />
    <Granny x={1170} size={0.62} mood="happy" face="left" look={[-0.8, -0.2]} />
  </Garden></Wide>
  <Pop at={at("everyone")}><T x={540} y={270} size={90} bg="#db2777" rotate={-2}>Everyone is strong</T></Pop>
  <Pop at={sp}><T x={540} y={440} size={100} color="#fde047" stroke rotate={2}>in a special way!</T></Pop>
  <Sparkles x={540} y={440} at={sp} spread={380} count={12} color="#fef08a" />
</>; };

// 14  Bobo: "So... what's YOUR special strength?"  (loops back to line 0)
const S14 = () => { const { at, frame, dur } = useLine(); return <>
  <Lineup p={1 - ease(frame, 0, dur)} pip={{ mood: "excited", pose: "cheer" }} />
  <Pop at={at("your")}><T x={540} y={220} size={110} color="#fde047" stroke rotate={-2}>What's YOUR</T></Pop>
  <Pop at={at("strength")}><T x={540} y={360} size={120} color="#fde047" stroke rotate={2}>STRENGTH?</T></Pop>
</>; };

/* ---------- Short cover (no text; fallback if the poster picture fails) ---------- */
const CoverArt: React.FC = () => <Lineup p={1} pip={{ mood: "surprised", size: 0.6 }} />;

export default episode({
  id: "e33",
  timing,
  world: "story",
  accent: "#2563eb",
  flags: { pastel: true },
  thumb: { art: CoverArt, title: "Stronger than a mountain?", sub: "Who could it be?", color: "#fde047",
    poster: { img: "thumbart/e33.png", sign: "Pip & the|*STRONGEST*|of All", hook: "Who's|stronger|than *HIM?*", tag: "A Panchatantra|Tale", signY: 300, hookX: 735, hookY: 1640 } },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14],
});
