// e19: Rocky and the Rainy Picnic  (9:16 Short, daily run 2026-12-18; the long version is x03)
// Pitter-patter: rain on Rocky's picnic day! "Rain, rain, go away" doesn't work, the umbrella picnic flips inside out
// (squish!), and Rocky says "My picnic is ruined!" Bobo: "When the path changes, explorers find a new path!" Little Deer:
// "Let's make a meadow, right here inside!" Paper flowers, a green blanket, a smiling paper sun, an inside-meadow picnic,
// a rainy day band with pots and spoons, then a rainbow and puddle splashing.
// Place (new): Rocky's round house + garden on a RAINY MORNING, and his cosy room. Hook: Problem. Style: storybook bright.
// Lesson: when plans change, make a new plan; fun can find you anywhere. Props imported from the long video (x03).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e19.json";
import { episode, useLine, Character, Icon, Txt, Sparkles, Hearts, Sky, Hills, Cloud, Shake, Show, Pop, ease, GROUND } from "../kit";
import type { Mood, Pose } from "../kit";
import { Notes } from "./x01";
import { Rainfall, Splashes, RoundHouse, Blanket, Umbrella, PaperSun, PaperFlower, Rainbow, Puddle, PotDrum, Drips, SadCloud, Sandwich, WindowView } from "./x03";
import type { Weather } from "./x03";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const G = GROUND;
type P = [number, number];
type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: P; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; out: number; arms: [number, number]; earTilt: number; boots: string; hat: string; towel: string }>;
const Rocky: React.FC<Who> = (p) => <Character id="rocky" x={540} y={G} size={0.86} {...p} />;
const Bobo: React.FC<Who> = (p) => <Character id="bobo" x={300} y={G} size={0.84} {...p} />;
const Deer: React.FC<Who> = (p) => <Character id="deer" x={760} y={G} size={0.76} {...p} />;
const Tula: React.FC<Who> = (p) => <Character id="tula" x={780} y={G} size={0.72} hat="#fde68a" {...p} />;
const Sit: React.FC<{ x: number; s?: number; children: React.ReactNode }> = ({ x, s = 1.6, children }) => (
  <div style={{ ...FULL, transformOrigin: `${x}px ${G}px`, transform: `translateY(${14 * s}px) scale(${1 + 0.05 * s}, ${1 - 0.1 * s})` }}>{children}</div>
);

/* ---------- places (9:16) ---------- */

/** Outside on Hoppleberry Hill: sky, hills, Rocky's round house; grey + rain, puddles, rainbow as needed. */
const Out: React.FC<{ storm?: number; rain?: number; rainbow?: number; puddles?: boolean; house?: boolean }> = ({ storm = 0, rain = 0, rainbow = 0, puddles, house = true }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Sky time="day" sun={storm < 0.2} clouds={storm > 0.2 ? 0 : 3} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #334155 0%, #64748b 70%)", opacity: storm * 0.8 }} />
      {storm > 0.2 && [0, 1, 2].map((i) => <Cloud key={i} x={((i * 420 + f * 0.6) % 1500) - 300} y={190 + (i % 2) * 120} scale={1.6} color="#475569" />)}
      <Rainbow cx={600} cy={1120} r={500} grow={rainbow} band={30} />
      <Hills time="day" />
      {storm > 0.2 && <AbsoluteFill style={{ background: "#1e293b", opacity: storm * 0.25 }} />}
      {house && <RoundHouse x={250} y={G - 70} scale={0.62} open={1} />}
      {puddles && <><Puddle x={760} y={G + 40} w={300} /><Puddle x={300} y={G + 90} w={240} /></>}
      <Rainfall w={1080} h={1390} amount={rain} />
      {rain > 0.3 && <Splashes x0={60} x1={1020} y={G - 20} n={10} />}
    </>
  );
};

type Decor = { green?: number; flowers?: number; sun?: number; blanket?: number; food?: boolean };
const SPOTS: [number, number, string, number][] = [[150, 1240, "#f472b6", 1.1], [940, 1250, "#facc15", 1.1], [420, 1300, "#a78bfa", 0.9], [690, 1290, "#fb7185", 0.9], [60, 1170, "#facc15", 0.8], [1020, 1160, "#a78bfa", 0.8]];

/** Rocky's cosy room (9:16): round green door on the left, a round window on the right. */
const Room: React.FC<{ weather?: Weather; rain?: number; grow?: number; decor?: Decor }> = ({ weather = "rain", rain = 1, grow = 1, decor = {} }) => {
  const { green = 0, flowers = 0, sun = 0, blanket = 0, food } = decor;
  return (
    <AbsoluteFill>
      <div style={{ ...FULL, background: "linear-gradient(180deg, #fff7ed 0%, #fde7c3 100%)" }} />
      <svg width={1080} height={1920} style={FULL}>
        {Array.from({ length: 11 }, (_, i) => <line key={i} x1={i * 100 + 40} y1={0} x2={i * 100 + 40} y2={G - 40} stroke="#fbe3bd" strokeWidth={16} />)}
        <path d={`M30 ${G - 30} V${G - 300} A110 110 0 0 1 250 ${G - 300} V${G - 30} Z`} fill="#16a34a" stroke="#14532d" strokeWidth={8} />
        <circle cx={226} cy={G - 180} r={12} fill="#fde047" stroke="#a16207" strokeWidth={3} />
        <rect x={0} y={G - 40} width={1080} height={700} fill="#d6a46c" />
        {Array.from({ length: 4 }, (_, i) => <line key={i} x1={0} y1={G - 40 + i * 90} x2={1080} y2={G - 40 + i * 90} stroke="#c08457" strokeWidth={5} />)}
        {green <= 0 && <><ellipse cx={540} cy={G + 50} rx={440} ry={80} fill="#f87171" opacity={0.85} /><ellipse cx={540} cy={G + 50} rx={350} ry={56} fill="#fca5a5" opacity={0.85} /></>}
      </svg>
      <div style={{ position: "absolute", left: 760 - 200, top: 560 - 200, width: 400, height: 400, borderRadius: "50%", overflow: "hidden", border: "22px solid #92400e", boxSizing: "border-box" }}>
        <WindowView w={356} h={356} weather={weather} rain={rain} grow={grow} />
        <svg width={356} height={356} style={FULL}><path d="M178 0 V356 M0 178 H356" stroke="#92400e" strokeWidth={12} /></svg>
      </div>
      <svg width={1080} height={1920} style={FULL}>
        <path d="M535 340 Q555 560 505 800 L555 800 Q595 560 585 340 Z" fill="#f472b6" opacity={0.9} /><path d="M985 340 Q965 560 1015 800 L965 800 Q925 560 935 340 Z" fill="#f472b6" opacity={0.9} />
        <rect x={500} y={322} width={540} height={22} rx={10} fill="#92400e" />
      </svg>
      <PaperSun x={250} y={610} r={80} draw={sun} />
      {green > 0 && <svg width={1080} height={1920} style={{ ...FULL, transform: `scaleX(${green})`, transformOrigin: `540px ${G}px` }}>
        <ellipse cx={540} cy={G + 50} rx={520} ry={96} fill="#4ade80" stroke="#16a34a" strokeWidth={6} />
        {Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * Math.PI * 2, gx = 540 + Math.cos(a) * 510, gy = G + 50 + Math.sin(a) * 94; return <path key={i} d={`M${gx - 10} ${gy} l6 -22 l6 16 l6 -20 l6 26`} fill="#22c55e" stroke="#15803d" strokeWidth={3} />; })}
      </svg>}
      {SPOTS.slice(0, Math.floor(flowers)).map(([fx, fy, c, s], i) => <PaperFlower key={i} x={fx} y={fy} color={c} s={s} />)}
      <Blanket x={540} y={G + 50} w={520} spread={blanket} />
      {food && <>
        <Icon name="basket" x={700} y={G + 10} size={120} color="#d97706" />
        <Icon name="strawberry" x={470} y={G + 50} size={70} color="#ef4444" />
        <Icon name="apple" x={580} y={G + 56} size={66} color="#ef4444" />
        <Icon name="cookie" x={380} y={G + 60} size={64} color="#d97706" />
      </>}
    </AbsoluteFill>
  );
};

/** The opening picture (also the last scene, for the loop): Rocky in the rainy garden with his basket, soggy blanket on the grass. */
const Opening: React.FC<{ children?: React.ReactNode; mood?: Mood }> = ({ children, mood = "sad" }) => (
  <>
    <Out storm={0.55} rain={0.85} />
    <Blanket x={740} y={G + 60} w={440} wet={1} />
    <Rocky x={420} size={0.86} mood={mood} pose="hold" holding="basket" earTilt={45} look={[0.4, -0.8]} />
    {children}
  </>
);

/** Wind streaks (9:16). */
const Gust: React.FC<{ amount?: number }> = ({ amount = 1 }) => {
  const f = useCurrentFrame(); if (amount <= 0) return null;
  return <svg width={1080} height={1920} style={{ ...FULL, opacity: amount }}>
    {Array.from({ length: 7 }, (_, i) => { const x = ((f * 30 + i * 331) % 1700) - 500, y = 360 + ((i * 137) % 760); return <path key={i} d={`M${x} ${y} q 90 -26 180 0 t 180 0`} stroke="white" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />; })}
  </svg>;
};

/* ---------- scenes ---------- */

// 0  HOOK (Problem): "Pitter-patter! Oh no! Rain on Rocky's picnic day!"
const S0 = () => {
  const { at, sec } = useLine();
  return (
    <Opening>
      <Show at={sec(0.05)}><Shake at={sec(0.05)} dur={16} amount={8}><Txt x={540} y={300} size={120} color="#2563eb" stroke rotate={-5}>Pitter-patter!</Txt></Shake></Show>
      <Pop at={at("oh")}><Txt x={300} y={470} size={104} color="#ef4444" stroke rotate={-4}>Oh no!</Txt></Pop>
      <Pop at={at("picnic")}><Txt x={740} y={600} size={84} bg="#ef4444" rotate={3}>Picnic day!</Txt></Pop>
    </Opening>
  );
};

// 1  "Rocky had packed carrot sandwiches, berries and honey cookies for his friends."  (earlier, in the sunny room)
const S1 = () => {
  const { at } = useLine();
  const c = at("carrot"), b = at("berries"), h = at("honey");
  return (
    <>
      <Room weather="sun" />
      <Rocky x={330} size={0.84} mood="excited" pose="point" look={[1, -0.4]} />
      <Icon name="basket" x={780} y={1150} size={250} color="#d97706" />
      <Pop at={c}><Sandwich x={260} y={330} s={1.2} /></Pop>
      <Pop at={b}><Icon name="strawberry" x={540} y={310} size={150} color="#ef4444" /></Pop>
      <Pop at={h}><Icon name="cookie" x={800} y={310} size={140} color="#d97706" /></Pop>
      <Show at={c} until={b}><Pop at={c}><Txt x={540} y={500} size={72} bg="#f97316" rotate={-2}>Carrot sandwiches</Txt></Pop></Show>
      <Show at={b} until={h}><Pop at={b}><Txt x={540} y={500} size={72} bg="#ef4444" rotate={2}>Berries</Txt></Pop></Show>
      <Show at={h}><Pop at={h}><Txt x={540} y={500} size={72} bg="#b45309" rotate={-2}>Honey cookies</Txt></Pop></Show>
      <Pop at={at("friends")}><Hearts x={780} y={1000} count={4} /></Pop>
    </>
  );
};

// 2  Rocky: "Rain, rain, go away! My picnic has to be perfect!"  (at the window)
const S2 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Room weather="rain" rain={1.3} />
      <Rocky x={420} size={0.9} mood={frame >= at("perfect") ? "sad" : "worried"} pose="open" earTilt={35} look={[1, -0.6]} />
      <Notes x={600} y={820} at={at("rain")} />
      <Txt x={540} y={230} size={86} bg="#2563eb" rotate={-3} at={at("go")}>Rain, rain, go away!</Txt>
      <Pop at={at("perfect")}><Txt x={300} y={420} size={80} color="#7c3aed" stroke rotate={-3}>Perfect!</Txt></Pop>
    </>
  );
};

// 3  "So he tried a picnic outside, under his big umbrella."
const S3 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Out storm={0.55} rain={0.85} />
      <Blanket x={760} y={G + 60} w={420} spread={ease(frame, at("picnic"), 26)} />
      <Rocky x={380} size={0.86} mood="happy" pose="hold" look={[1, 0.3]} />
      <Umbrella x={457} y={G - 250} scale={0.8 * Math.min(1, 0.4 + 0.6 * ease(frame, at("umbrella"), 16))} />
      <Pop at={at("outside")}><Txt x={600} y={420} size={90} bg="#16a34a" rotate={-3}>Picnic outside!</Txt></Pop>
      <Pop at={at("umbrella")}><Txt x={760} y={570} size={70} bg="#ca8a04" rotate={3}>Big umbrella</Txt></Pop>
    </>
  );
};

// 4  "Whoosh! The wind flipped his umbrella inside out. Squish went the blanket!"
const S4 = () => {
  const { at, frame } = useLine();
  const fl = ease(frame, at("flipped"), 14);
  return (
    <>
      <Out storm={0.55} rain={0.85} />
      <Blanket x={760} y={G + 60} w={420} wet={ease(frame, at("squish"), 16)} />
      <Gust amount={ease(frame, 0, 10) * (1 - 0.5 * ease(frame, at("squish"), 20))} />
      <Rocky x={380} size={0.86} mood={fl > 0.5 ? "surprised" : "worried"} pose="hold" look={[0.3, -1]} />
      <Umbrella x={457} y={G - 250} scale={0.8} flip={fl} tilt={fl * 14 + Math.sin(frame / 4) * 5} />
      <Show at={at("whoosh")}><Shake at={at("whoosh")} dur={18} amount={10}><Txt x={540} y={280} size={120} color="#0ea5e9" stroke rotate={-5}>WHOOSH!</Txt></Shake></Show>
      <Pop at={at("inside")}><Txt x={700} y={440} size={80} bg="#ca8a04" rotate={3}>Inside out!</Txt></Pop>
      <Show at={at("squish")}><Shake at={at("squish")} dur={16}><Txt x={760} y={960} size={96} color="#1d4ed8" stroke rotate={-4}>SQUISH!</Txt></Shake></Show>
    </>
  );
};

// 5  Rocky: "My picnic is ruined!"  (back inside, soaked, flopped on the rug)
const S5 = () => {
  const { at } = useLine();
  return (
    <>
      <Room weather="rain" />
      <Sit x={540}><Rocky x={540} size={0.92} mood="sad" earTilt={60} look={[0, 0.4]} towel="#38bdf8" /></Sit>
      <Drips x={540} y={G} s={0.9} />
      <SadCloud x={540} y={430} at={at("picnic")} s={1.2} />
      <Pop at={at("ruined")}><Txt x={300} y={260} size={100} color="#64748b" stroke rotate={-4}>Ruined!</Txt></Pop>
    </>
  );
};

// 6  Bobo: "When the path changes, explorers find a new path!"
const S6 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Room weather="rain" />
      <Sit x={780}><Rocky x={780} size={0.8} mood="neutral" earTilt={40} look={[-1, -0.3]} towel="#38bdf8" face="left" /></Sit>
      <Bobo x={300} size={0.88} mood={frame >= at("new") ? "excited" : "thinking"} pose={frame >= at("new") ? "cheer" : "think"} look={[0.6, -0.3]} jump={at("new")} />
      <svg width={1080} height={1920} style={FULL}>
        <path d="M150 300 Q330 300 470 240" stroke="#a16207" strokeWidth={36} fill="none" strokeLinecap="round" opacity={frame >= at("path") ? 1 : 0} />
        {frame >= at("new") && <path d="M470 240 Q620 180 800 260" stroke="#16a34a" strokeWidth={36} fill="none" strokeLinecap="round" strokeDasharray="28 20" />}
      </svg>
      <Pop at={at("changes")}><Icon name="question" x={560} y={420} size={120} color="#facc15" /></Pop>
      <Pop at={at("new")}><Txt x={800} y={160} size={84} bg="#16a34a" rotate={3}>New path!</Txt></Pop>
      <Show at={at("new")}><Sparkles x={800} y={260} at={at("new")} spread={200} /></Show>
    </>
  );
};

// 7  Little Deer: "Let's make a meadow, right here inside!"
const S7 = () => {
  const { at, frame } = useLine();
  const g = frame >= at("meadow");
  return (
    <>
      <Room weather="rain" decor={{ green: g ? 0.3 + 0.1 * Math.sin(frame / 10) : 0 }} />
      <Rocky x={290} size={0.8} mood="surprised" earTilt={15} look={[1, -0.2]} towel="#38bdf8" />
      <Deer x={740} size={0.84} mood="excited" pose="point" look={[-0.3, 0.6]} face="left" jump={at("inside")} />
      <Pop at={at("meadow")}><Txt x={540} y={230} size={92} bg="#16a34a" rotate={-3}>A meadow...</Txt></Pop>
      <Pop at={at("inside")}><Txt x={360} y={400} size={110} color="#db2777" stroke rotate={4}>INSIDE!</Txt></Pop>
    </>
  );
};

// 8  "Paper flowers, a soft green blanket, and a big smiling paper sun."
const S8 = () => {
  const { at, frame } = useLine();
  const f1 = at("flowers"), gb = at("green"), sn = at("sun");
  const flowers = frame < f1 ? 0 : Math.min(6, 2 + Math.floor((frame - f1) / 6));
  return (
    <>
      <Room weather="rain" decor={{ green: ease(frame, gb, 26), flowers, sun: ease(frame, sn - 20, 34) }} />
      <Tula x={800} size={0.7} mood="happy" pose="hold" look={[-0.6, 0]} face="left" />
      <Show at={f1} until={gb}><Pop at={f1}><Txt x={540} y={230} size={84} bg="#ec4899" rotate={-2}>Paper flowers</Txt></Pop></Show>
      <Show at={gb} until={sn - 20}><Pop at={gb}><Txt x={540} y={230} size={84} bg="#16a34a" rotate={2}>Green blanket</Txt></Pop></Show>
      <Show at={sn - 20}><Pop at={sn - 20}><Txt x={560} y={230} size={84} bg="#f59e0b" rotate={-2}>Smiling sun!</Txt></Pop></Show>
    </>
  );
};

/** Everyone sitting at the inside-meadow picnic. */
const Picnic: React.FC<{ children?: React.ReactNode; mood?: Mood }> = ({ children, mood = "happy" }) => (
  <>
    <Room weather="rain" decor={{ green: 1, flowers: 6, sun: 1, blanket: 1, food: true }} />
    <Sit x={190}><Bobo x={190} size={0.64} mood={mood} pose="hold" holding="cookie" look={[1, 0]} /></Sit>
    <Sit x={400}><Rocky x={400} size={0.7} mood={mood} pose="hold" holding="carrot" look={[1, 0]} /></Sit>
    <Sit x={700}><Deer x={700} size={0.6} mood={mood} pose="hold" holding="apple" look={[-1, 0]} face="left" /></Sit>
    <Sit x={910}><Tula x={910} size={0.56} mood={mood} look={[-1, 0]} face="left" /></Sit>
    {children}
  </>
);

// 9  "Rocky giggled. A picnic in the inside meadow!"
const S9 = () => {
  const { at } = useLine();
  return (
    <Picnic mood="excited">
      <Pop at={at("giggled")}><Txt x={540} y={430} size={90} color="#db2777" stroke rotate={-4}>Hee-hee!</Txt></Pop>
      <Pop at={at("inside")}><Txt x={540} y={230} size={84} bg="#16a34a" rotate={2}>Inside meadow picnic!</Txt></Pop>
      <Sparkles x={540} y={900} at={at("picnic")} spread={380} count={10} />
    </Picnic>
  );
};

// 10  Rocky: "Hey! The rain sounds like a drum!"
const S10 = () => {
  const { at } = useLine();
  return (
    <>
      <Room weather="rain" rain={1.3} decor={{ green: 1, flowers: 6, sun: 1, blanket: 1 }} />
      <Rocky x={330} size={0.9} mood="excited" pose="point" look={[1, -0.6]} jump={at("hey")} />
      <Pop at={at("drum")}><Icon name="drum" x={780} y={1000} size={230} color="#ef4444" /></Pop>
      <Notes x={760} y={860} at={at("rain")} />
      <Pop at={at("hey")}><Txt x={300} y={250} size={110} color="#f59e0b" stroke rotate={-4}>Hey!</Txt></Pop>
      <Pop at={at("drum")}><Txt x={770} y={820} size={74} bg="#ef4444" rotate={3}>Like a drum!</Txt></Pop>
    </>
  );
};

// 11  "Pots and spoons! Tap-tap, boom-boom! A rainy day band!"
const S11 = () => {
  const { at, frame } = useLine();
  const beat = Math.floor(frame / 24) * 24;
  return (
    <>
      <Room weather="rain" decor={{ green: 1, flowers: 6, sun: 1, blanket: 1 }} />
      <Bobo x={220} size={0.7} mood="excited" pose="hold" look={[0.5, 0.3]} jump={beat} />
      <svg width={1080} height={1920} style={FULL}><path d="M300 1190 h100 q-10 46 -50 46 q-40 0 -50 -46 Z" fill="#60a5fa" stroke="#1d4ed8" strokeWidth={5} /></svg>
      <Rocky x={520} size={0.76} mood="excited" pose="hold" look={[1, 0.3]} jump={beat + 12} />
      <PotDrum x={690} y={1230} s={0.8} taps={[beat, beat + 12]} />
      <Deer x={870} size={0.66} mood="excited" pose="hold" holding="bell" look={[-1, 0]} face="left" jump={beat + 6} />
      <Notes x={540} y={700} at={0} />
      <Pop at={at("pots")}><Txt x={540} y={210} size={80} bg="#64748b" rotate={-3}>Pots and spoons!</Txt></Pop>
      <Pop at={at("tap-tap")}><Txt x={300} y={350} size={76} color="#db2777" stroke rotate={-5}>Tap-tap!</Txt></Pop>
      <Pop at={at("boom-boom")}><Txt x={750} y={350} size={70} color="#ea580c" stroke rotate={5}>Boom-boom!</Txt></Pop>
      <Pop at={at("band")}><Txt x={600} y={500} size={92} bg="#7c3aed" rotate={-2}>Rainy Day Band!</Txt></Pop>
    </>
  );
};

// 12  "Then the rain stopped. A rainbow! Splash went the shiny puddles!"
const S12 = () => {
  const { at, frame } = useLine();
  const sp = at("splash");
  const stopped = frame >= at("stopped");
  return (
    <>
      <Out storm={stopped ? 0 : 0.4} rain={stopped ? 0 : 0.3} rainbow={ease(frame, at("rainbow") - 10, 50)} house={false} />
      <Puddle x={420} y={G + 60} w={420} splash={sp} />
      <Puddle x={850} y={G + 30} w={260} splash={sp + 10} />
      <Rocky x={420} size={0.8} mood="excited" pose="cheer" boots="#ef4444" jump={sp - 12} look={[0, 0.3]} />
      <Deer x={850} size={0.66} mood="excited" pose="cheer" boots="#f472b6" jump={sp - 2} look={[-0.5, 0.3]} face="left" />
      <Pop at={at("rainbow")}><Txt x={600} y={260} size={100} bg="#8b5cf6" rotate={-3}>A rainbow!</Txt></Pop>
      <Show at={sp}><Shake at={sp} dur={18} amount={10}><Txt x={560} y={430} size={120} color="#2563eb" stroke rotate={4}>SPLASH!</Txt></Shake></Show>
    </>
  );
};

// 13  The lesson: "When plans change, make a new plan. Fun can find you anywhere!"
const S13 = () => {
  const { at } = useLine();
  return (
    <>
      <Out rainbow={1} puddles house={false} />
      <Rocky x={540} size={0.78} mood="excited" pose="cheer" boots="#ef4444" look={[0, 0.2]} jump={at("fun")} />
      <Bobo x={230} size={0.7} mood="excited" pose="cheer" boots="#2563eb" look={[0.5, -0.2]} jump={at("anywhere")} />
      <Deer x={850} size={0.64} mood="excited" pose="cheer" boots="#f472b6" look={[-0.5, -0.2]} face="left" jump={at("anywhere") + 6} />
      <Txt x={540} y={230} size={84} bg="#db2777" rotate={-2} at={at("plans")}>When plans change,</Txt>
      <Pop at={at("make")}><Txt x={540} y={370} size={96} color="#7c3aed" stroke rotate={2}>make a new plan!</Txt></Pop>
      <Pop at={at("fun")}><Txt x={540} y={520} size={70} bg="#16a34a" rotate={-1}>Fun can find you anywhere!</Txt></Pop>
      <Sparkles x={540} y={420} at={at("make")} spread={360} count={10} />
    </>
  );
};

// 14  Bobo asks the little explorers, back on the opening picture (loops into "Pitter-patter!").
const S14 = () => {
  const { at, frame } = useLine();
  return (
    <Opening mood="worried">
      <Bobo x={790} size={0.8} mood="excited" pose={frame >= at("you") ? "point" : "wave"} look={[0, 0.3]} face="left" />
      <Pop at={at("you")}><Txt x={540} y={300} size={110} bg="#7c3aed" rotate={-3}>And YOU?</Txt></Pop>
      <Pop at={at("rainy")}><Txt x={540} y={470} size={86} color="#2563eb" stroke rotate={3}>On a rainy day?</Txt></Pop>
    </Opening>
  );
};

/* ---------- Short cover art (no text): the inside-meadow picnic, Rocky big and happy, rain on the window ---------- */
const CoverArt: React.FC = () => (
  <>
    <Room weather="rain" rain={1.3} decor={{ green: 1, flowers: 6, sun: 1, blanket: 1 }} />
    <Sparkles x={250} y={610} spread={160} />
    <Character id="deer" x={870} y={G + 20} size={0.74} mood="excited" pose="hold" holding="apple" look={[-1, -0.2]} face="left" />
    <Character id="rocky" x={450} y={G + 70} size={1.35} mood="excited" pose="cheer" look={[0.2, -0.2]} />
    <Icon name="basket" x={780} y={G + 20} size={150} color="#d97706" />
    <Icon name="strawberry" x={200} y={G + 60} size={90} color="#ef4444" />
  </>
);

export default episode({
  id: "e19",
  timing,
  world: "story",
  accent: "#38bdf8",
  flags: {},
  thumb: { art: CoverArt, title: "A picnic INSIDE?!", sub: "Rainy day fun!", color: "#facc15" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14],
});
