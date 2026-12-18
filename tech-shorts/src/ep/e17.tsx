// e17: Fizz and the Best Hiding Spot  (be a good sport / cheer when a friend wins: hide-and-seek in the sunny little wood.
// Fizz brags "I always win!", but Bobo spots his fluffy orange tail sticking out from behind a tree. Nobody can find
// Little Deer, and Fizz grumbles "I wanted to win!". Tee-hee: she was there all along, her white spots looking just like
// spots of sunlight. Fizz takes a big breath, his grumpy cloud melts, and he cheers: "That was the best hiding ever!")
// Place (new): a sunny little wood with sunbeams and dappled light, in the AFTERNOON (Bobo's house peeks through the trees).
// Hook: Challenge ("Can you spot her?"). Style: storybook chapters. Music: curious. First episode starring Little Deer.
import React from "react";
import { useCurrentFrame } from "remotion";
import timing from "../timing/e17.json";
import {
  episode, useLine, House, Character, Icon, Txt, Bubble, Sparkles, Hearts, Cloud,
  Move, Shake, Show, Pop, Float, ease, shade, GROUND,
} from "../kit";
import type { Mood, Pose } from "../kit";

const FULL: React.CSSProperties = { position: "absolute", inset: 0, overflow: "visible" };
const G = GROUND;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
type P = [number, number];

/* ---------- the sunny little wood ---------- */

/** Soft slanted beams of afternoon sun coming through the leaves. */
const Beams: React.FC = () => {
  const f = useCurrentFrame();
  const beams: [number, number, number][] = [[150, 120, 0], [430, 90, 1.3], [700, 140, 2.6]]; // top x, width, phase
  return (
    <svg width={1080} height={1920} style={FULL}>
      <defs>
        <linearGradient id="beam17" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffbeb" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fef3c7" stopOpacity="0" />
        </linearGradient>
      </defs>
      {beams.map(([x, w, ph], i) => {
        const o = 0.35 + 0.15 * Math.sin(f / 40 + ph);
        return <path key={i} d={`M${x} 200 L${x + w} 200 L${x + w + 330} ${G + 20} L${x + 150} ${G + 20} Z`} fill="url(#beam17)" opacity={o} />;
      })}
    </svg>
  );
};

/** Round patches of sunlight on the forest floor (they shimmer a little). */
const DAPPLES: [number, number, number][] = [[90, 1300, 60], [300, 1268, 44], [470, 1335, 70], [680, 1290, 52], [900, 1345, 66], [1010, 1262, 40], [200, 1360, 38], [590, 1236, 30]];
const Dapples: React.FC<{ pts?: [number, number, number][]; color?: string }> = ({ pts = DAPPLES, color = "#fef9c3" }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={FULL}>
      {pts.map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r * (1 + 0.06 * Math.sin(f / 25 + i))} ry={r * 0.42} fill={color} opacity={0.6 + 0.2 * Math.sin(f / 31 + i * 2)} />)}
    </svg>
  );
};

/** A few leaves drifting down through the sunbeams. */
const Falling: React.FC<{ n?: number }> = ({ n = 6 }) => {
  const f = useCurrentFrame();
  const cols = ["#f59e0b", "#84cc16", "#fbbf24", "#65a30d"];
  return (
    <svg width={1080} height={1920} style={FULL}>
      {Array.from({ length: n }, (_, i) => {
        const period = 260 + i * 37, t = ((f + i * 71) % period) / period;
        const x = 80 + rnd(i) * 920 + Math.sin(t * Math.PI * 4 + i) * 40, y = 240 + t * 1000;
        return <path key={i} d="M0 -14 C12 -8 12 8 0 14 C-12 8 -12 -8 0 -14 Z" fill={cols[i % 4]} transform={`translate(${x} ${y}) rotate(${t * 540 + i * 40})`} opacity={t > 0.92 ? (1 - t) * 12 : 1} />;
      })}
    </svg>
  );
};

/** Big leafy canopy across the top of the picture. */
const Canopy: React.FC = () => {
  const f = useCurrentFrame();
  const blobs: [number, number, number, string][] = [
    [-20, 80, 210, "#4d7c0f"], [210, 20, 190, "#65a30d"], [430, 70, 200, "#4d7c0f"], [650, 10, 200, "#65a30d"], [880, 70, 210, "#4d7c0f"], [1090, 30, 180, "#65a30d"],
    [90, 210, 130, "#84cc16"], [560, 210, 120, "#84cc16"], [980, 220, 130, "#84cc16"], [330, 190, 100, "#a3e635"],
  ];
  const sw = Math.sin(f / 45) * 4;
  return (
    <svg width={1080} height={1920} style={FULL}>
      <g transform={`translate(${sw} 0)`}>{blobs.map(([x, y, r, c], i) => <circle key={i} cx={x} cy={y} r={r} fill={c} />)}</g>
    </svg>
  );
};

/** Tall tree trunks in the back of the wood. */
const BackTrunks: React.FC = () => (
  <svg width={1080} height={1920} style={FULL}>
    {([[40, 90], [250, 60], [520, 70], [780, 56], [1010, 100]] as P[]).map(([x, w], i) => (
      <g key={i}>
        <rect x={x - w / 2} y={100} width={w} height={G - 80} fill="#a47148" opacity={0.75} />
        <rect x={x - w / 2 + w * 0.15} y={100} width={w * 0.18} height={G - 80} fill="#c4935f" opacity={0.6} />
      </g>
    ))}
  </svg>
);

/** The whole wood. house = Bobo's house peeking between the trees. */
const Wood: React.FC<{ house?: boolean; leaves?: boolean }> = ({ house, leaves = true }) => (
  <>
    <div style={{ ...FULL, background: "linear-gradient(180deg, #fef3c7 0%, #ecfccb 45%, #bbf7d0 75%)" }} />
    <BackTrunks />
    <svg width={1080} height={1920} style={FULL}>
      {/* far bushes */}
      {([[60, 1120, 130], [260, 1150, 110], [460, 1110, 140], [700, 1140, 120], [930, 1110, 150]] as [number, number, number][]).map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#4d9b3a" : "#3f8a32"} />)}
    </svg>
    {house && <House x={880} y={1135} scale={0.36} color="#fde68a" roof="#2563eb" />}
    <svg width={1080} height={1920} style={FULL}>
      {/* forest floor */}
      <path d={`M-50 ${G - 50} Q300 ${G - 110} 600 ${G - 60} Q860 ${G - 100} 1130 ${G - 60} V1920 H-50 Z`} fill="#93c45a" />
      <rect x={-50} y={G - 20} width={1180} height={700} fill="#84b84a" />
      <path d={`M-50 ${G - 20} Q540 ${G - 46} 1130 ${G - 20} V${G + 10} H-50 Z`} fill="#84b84a" />
    </svg>
    <Canopy />
    <Beams />
    <Dapples />
    {leaves && <Falling />}
  </>
);

/** Little fern in the front (x = base). */
const Fern: React.FC<{ x: number; y?: number; s?: number; flip?: boolean }> = ({ x, y = G + 110, s = 1, flip }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 28 + x) * 3;
  return (
    <svg width={1080} height={1920} style={FULL}>
      <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${sw})`}>
        {[-60, -30, 0, 30, 60].map((a, i) => (
          <g key={i} transform={`rotate(${a})`}>
            <path d="M0 0 Q6 -70 0 -150" stroke="#15803d" strokeWidth={6} fill="none" />
            {[30, 60, 90, 120].map((t) => <g key={t}><ellipse cx={-14} cy={-t} rx={16} ry={7} fill="#22c55e" transform={`rotate(-25 -14 ${-t})`} /><ellipse cx={14} cy={-t} rx={16} ry={7} fill="#16a34a" transform={`rotate(25 14 ${-t})`} /></g>)}
          </g>
        ))}
      </g>
    </svg>
  );
};

/* ---------- the hiding spot: golden sunny leaves that match Little Deer's coat ---------- */

const HX = 730; // where Little Deer hides
const GOLD = ["#e3b574", "#d6a36a", "#c58b4c", "#f0c98a", "#dcae6c", "#b9793f"];
const GREEN = ["#65a30d", "#4d7c0f", "#84cc16", "#3f6212", "#a3e635"];

/** A leafy clump: a bumpy base shape covered in many little leaves. Bottom center at (x, y); w x h; shake = local frame it rustles. */
const Clump: React.FC<{ x: number; y: number; w: number; h: number; cols: string[]; base: string; seed?: number; n?: number; shake?: number; front?: boolean }> = ({ x, y, w, h, cols, base, seed = 1, n = 60, shake, front }) => {
  const f = useCurrentFrame();
  const sh = shake !== undefined && f >= shake && f < shake + 32 ? Math.sin((f - shake) * 1.4) * 10 * (1 - (f - shake) / 32) : 0;
  const bumps = 7;
  let d = `M${-w / 2} 0`;
  for (let i = 0; i < bumps; i++) {
    const a0 = Math.PI * (1 - i / bumps), a1 = Math.PI * (1 - (i + 1) / bumps);
    const x1 = Math.cos(a1) * w / 2, y1 = -Math.sin(a1) * h * (front ? 1 : 0.92 + 0.12 * rnd(i + seed));
    const am = (a0 + a1) / 2, bulge = 1.22;
    d += ` Q${Math.cos(am) * w / 2 * bulge} ${-Math.sin(am) * h * bulge} ${x1} ${y1}`;
  }
  d += " Z";
  return (
    <svg width={1080} height={1920} style={FULL}>
      <g transform={`translate(${x + sh} ${y})`}>
        <path d={d} fill={base} />
        {Array.from({ length: n }, (_, i) => {
          const u = rnd(i * 3 + seed * 17) * 2 - 1, v = rnd(i * 5 + seed * 29);
          const lx = u * w * 0.46 * Math.sqrt(1 - v * 0.6), ly = -v * h * 0.95 * Math.sqrt(1 - u * u * 0.7) - 14;
          const rot = rnd(i * 7 + seed) * 180, sw = Math.sin(f / 22 + i) * 4;
          return <ellipse key={i} cx={lx} cy={ly} rx={26} ry={13} fill={cols[i % cols.length]} stroke={shade(cols[i % cols.length], -0.18)} strokeWidth={2} transform={`rotate(${rot + sw} ${lx} ${ly})`} />;
        })}
      </g>
    </svg>
  );
};

/** The golden thicket behind her. */
const Thicket: React.FC<{ x?: number; shake?: number }> = ({ x = HX, shake }) => (
  <Clump x={x} y={G - 10} w={480} h={520} cols={GOLD} base="#d6a36a" seed={3} n={70} shake={shake} />
);

/** Sun spots sprinkled over the hiding spot (drawn over her too, so she blends in). */
const SPOTS: P[] = Array.from({ length: 30 }, (_, i) => [HX - 220 + rnd(i * 3) * 440, G - 520 + rnd(i * 7 + 1) * 480]);
const SunSpots: React.FC<{ x?: number; o?: number }> = ({ x = HX, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={FULL}>
      {SPOTS.map(([sx, sy], i) => <circle key={i} cx={sx + (x - HX)} cy={sy} r={8 + (i % 3) * 4} fill="#fffbeb" opacity={o * (0.5 + 0.3 * Math.sin(f / 20 + i))} />)}
    </svg>
  );
};

/** A few golden leaves in front of her (they break up her outline). */
const EdgeLeaves: React.FC<{ o?: number }> = ({ o = 1 }) => {
  const f = useCurrentFrame();
  const pts: [number, number, number][] = [[HX - 170, G - 330, 30], [HX + 165, G - 360, -40], [HX - 120, G - 450, 70], [HX + 120, G - 470, -70], [HX + 5, G - 520, 10], [HX - 190, G - 250, -20], [HX + 190, G - 260, 30]];
  return (
    <svg width={1080} height={1920} style={{ ...FULL, opacity: o }}>
      {pts.map(([lx, ly, r], i) => <ellipse key={i} cx={lx} cy={ly} rx={30} ry={15} fill={GOLD[i % 5]} stroke={shade(GOLD[i % 5], -0.2)} strokeWidth={2} transform={`rotate(${r + Math.sin(f / 25 + i) * 5} ${lx} ${ly})`} />)}
    </svg>
  );
};

/** Leafy bush in front of her (hides her body; her face peeks out above it). */
const FrontBush: React.FC<{ x?: number; shake?: number }> = ({ x = HX, shake }) => (
  <Clump x={x} y={G + 30} w={560} h={250} cols={[...GREEN, "#d6a36a", "#e3b574"]} base="#4d7c0f" seed={8} n={55} shake={shake} front />
);

/** A decoy golden bush (nobody inside!) so the hook is a real little challenge. */
const Decoy: React.FC<{ x?: number }> = ({ x = 250 }) => (
  <>
    <Clump x={x} y={G - 10} w={340} h={330} cols={GOLD} base="#d6a36a" seed={13} n={45} />
    <svg width={1080} height={1920} style={FULL}>{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={x - 140 + rnd(i * 9) * 280} cy={G - 300 + rnd(i * 4 + 2) * 260} r={8 + (i % 3) * 4} fill="#fffbeb" opacity={0.6} />)}</svg>
    <Clump x={x} y={G + 30} w={380} h={150} cols={GREEN} base="#4d7c0f" seed={21} n={30} front />
  </>
);

/** Little Deer peeking out of the golden leaves. rise = how far she stands up (0 hidden .. 1 out). */
const Hidden: React.FC<{ mood?: Mood; look?: P; rise?: number; shake?: number; spots?: number }> = ({ mood = "happy", look = [-0.4, 0.1], rise = 0, shake, spots = 1 }) => (
  <>
    <Thicket shake={shake} />
    <Character id="deer" x={HX} y={G - 10 - rise * 170} size={0.66} mood={mood} look={look} face="left" />
    <SunSpots o={spots * (1 - rise)} />
    <EdgeLeaves o={1 - rise} />
    <FrontBush shake={shake} />
  </>
);

/* ---------- props ---------- */

/** A big tree trunk to hide behind (x = center, w = width). */
const BigTrunk: React.FC<{ x: number; w?: number }> = ({ x, w = 290 }) => (
  <svg width={1080} height={1920} style={FULL}>
    <path d={`M${x - w / 2} 260 L${x - w / 2 - 10} ${G - 30} Q${x - w / 2 - 70} ${G + 10} ${x - w / 2 - 90} ${G + 20} H${x + w / 2 + 90} Q${x + w / 2 + 70} ${G + 10} ${x + w / 2 + 10} ${G - 30} L${x + w / 2} 260 Z`} fill="#92400e" />
    <path d={`M${x - w / 2 + 30} 280 V${G - 20}`} stroke="#b45309" strokeWidth={22} strokeLinecap="round" opacity={0.7} />
    {[[-0.2, 520, 160], [0.15, 760, 200], [-0.05, 1000, 140], [0.25, 420, 120]].map(([dx, y, h], i) => <path key={i} d={`M${x + dx * w} ${y} q${10} ${h / 2} 0 ${h}`} stroke="#78350f" strokeWidth={8} fill="none" strokeLinecap="round" />)}
    <ellipse cx={x + 0.05 * w} cy={860} rx={30} ry={42} fill="#5b2a0c" />
    <circle cx={x - w * 0.6} cy={250} r={150} fill="#4d7c0f" /><circle cx={x + w * 0.6} cy={240} r={150} fill="#65a30d" /><circle cx={x} cy={200} r={170} fill="#4d7c0f" />
  </svg>
);

/** Fizz's fluffy orange tail sticking out from behind the trunk (base at bx, by; wags). */
const FoxTail: React.FC<{ bx: number; by: number; s?: number; at?: number; wag?: number }> = ({ bx, by, s = 1.4, at = 0, wag = 1 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = ease(f, at, 12);
  const a = Math.sin(f / 6) * 10 * wag;
  return (
    <svg width={1080} height={1920} style={FULL}>
      <g transform={`translate(${bx} ${by}) scale(${s * (0.4 + 0.6 * p)}) rotate(${a})`}>
        <path d="M-40 18 C40 30 120 -10 130 -110 C150 -140 180 -150 190 -120 C185 -40 120 30 -40 58 Z" fill="#fb923c" stroke="#c2410c" strokeWidth={5} />
        <path d="M150 -132 C170 -150 194 -140 190 -112 C186 -96 176 -86 166 -80 C160 -98 156 -116 150 -132 Z" fill="white" />
        <path d="M10 36 C60 34 100 10 118 -40" stroke="#fdba74" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
      </g>
    </svg>
  );
};

/** A grumpy little grey cloud over someone's head (melt 0..1 = it melts away in drips). */
const GrumpCloud: React.FC<{ x: number; y: number; melt?: number }> = ({ x, y, melt = 0 }) => {
  const f = useCurrentFrame();
  if (melt >= 1) return null;
  return (
    <>
      <div style={{ ...FULL, opacity: 1 - melt, transform: `translateY(${melt * 60}px) scale(${1 - melt * 0.5})`, transformOrigin: `${x}px ${y}px` }}>
        <Float amp={8} speed={1.2}><Cloud x={x - 130} y={y - 55} scale={1} color="#94a3b8" /></Float>
      </div>
      {melt > 0 && <svg width={1080} height={1920} style={FULL}>
        {[0, 1, 2, 3].map((i) => { const t = ((f / 18) + i * 0.25) % 1; return <ellipse key={i} cx={x - 60 + i * 40} cy={y + 50 + t * 160} rx={9} ry={13} fill="#94a3b8" opacity={(1 - t) * (1 - melt * 0.6)} />; })}
      </svg>}
    </>
  );
};

/* ---------- characters ---------- */

type Who = { x: number; size?: number; mood?: Mood; pose?: Pose; look?: P; face?: "left" | "right"; jump?: number; walk?: boolean; holding?: string; arms?: [number, number]; earTilt?: number; at?: number; out?: number };
const Bobo: React.FC<Who> = (p) => <Character id="bobo" y={G} size={0.85} {...p} />;
const Fizz: React.FC<Who> = (p) => <Character id="fizz" y={G} size={0.85} {...p} />;
const Deer: React.FC<Who> = (p) => <Character id="deer" y={G} size={0.8} {...p} />;

/** The opening picture (reused at the end for a smooth loop): the sunny wood with Little Deer hidden in the golden leaves. */
const Opening: React.FC<{ children?: React.ReactNode; deer?: Mood }> = ({ children, deer = "happy" }) => (
  <>
    <Wood />
    <Decoy />
    <Hidden mood={deer} />
    {children}
  </>
);

/* ---------- scenes ---------- */

// 0  HOOK (Challenge): "Psst! Little Deer is hiding here. Can you spot her?"  Explorer magnifier searching the wood.
const S0 = () => {
  const { at, frame, sec } = useLine();
  const t = frame / 60;
  const mx = 420 + Math.sin(t * 1.3) * 200, my = 900 + Math.cos(t * 1.1) * 160;
  return (
    <Opening>
      <Icon name="search" x={mx} y={my} size={260} color="#2563eb" at={sec(0.05)} />
      <Txt x={290} y={330} size={124} color="#7c3aed" stroke rotate={-6} at={sec(0.05)}>Psst!</Txt>
      <Pop at={at("spot")}><Txt x={540} y={480} size={84} bg="#db2777" rotate={-2}>Can you spot her?</Txt></Pop>
    </Opening>
  );
};

// 1  "It was a sunny afternoon in the little wood by Bobo's house. Time for hide-and-seek!"
const S1 = () => {
  const { at, frame } = useLine();
  const go = frame >= at("time");
  return (
    <>
      <Wood />
      <House x={150} y={1110} scale={0.55} color="#fde68a" roof="#2563eb" />
      <Sparkles x={700} y={560} at={at("sunny")} spread={200} />
      <Deer x={340} size={0.62} mood={go ? "excited" : "happy"} look={[1, -0.1]} jump={at("hide-and-seek") + 8} />
      <Fizz x={870} size={0.64} face="left" mood={go ? "excited" : "happy"} look={[-1, -0.1]} jump={at("hide-and-seek") + 4} />
      <Bobo x={605} size={0.72} mood={go ? "excited" : "happy"} pose={go ? "cheer" : "wave"} look={[0, 0.1]} jump={at("hide-and-seek")} />
      <Fern x={1030} s={0.9} flip />
      <Pop at={at("house")}><Txt x={300} y={720} size={56} bg="#2563eb" rotate={-3}>Bobo's house</Txt></Pop>
      <Pop at={at("time")}><Txt x={540} y={360} size={108} bg="#16a34a" rotate={-3}>Hide-and-seek!</Txt></Pop>
    </>
  );
};

// 2  Fizz: "I always win. Nobody hides better than me!"  Fizz shows off; the others listen.
const S2 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Wood />
      <Deer x={180} size={0.66} mood="neutral" look={[1, -0.2]} />
      <Bobo x={890} size={0.7} face="left" mood="neutral" look={[-1, -0.2]} />
      <Fizz x={530} size={0.98} mood="excited" pose={frame >= at("nobody") ? "point" : "cheer"} look={[0.1, 0]} jump={at("always")} />
      <Txt x={540} y={330} size={104} bg="#ea580c" rotate={-3} at={at("always")}>I always win!</Txt>
      <Sparkles x={530} y={620} at={at("always")} spread={240} />
      <Pop at={at("better")}><Icon name="star" x={850} y={520} size={130} color="#facc15" rotate={12} /></Pop>
    </>
  );
};

// 3  Bobo: "One, two, three... ten! Ready or not, here I come!"  Bobo counts at a tree, paws over his eyes; the others sneak off.
const S3 = () => {
  const { at, frame } = useLine();
  const ready = frame >= at("ready");
  const nums: [string, string, number, number][] = [["one", "1", 230, 390], ["two", "2", 400, 320], ["three", "3", 570, 390], ["ten", "10!", 790, 330]];
  return (
    <>
      <Wood />
      <BigTrunk x={330} w={240} />
      <Move at={at("one")} dur={110} by={[560, 0]}><Fizz x={560} size={0.6} mood="excited" walk={frame < at("one") + 110} look={[1, 0]} out={at("three") + 20} /></Move>
      <Move at={at("one") + 10} dur={110} by={[-500, 0]}><Deer x={760} size={0.58} face="left" mood="happy" walk={frame < at("one") + 120} look={[-1, 0]} out={at("three") + 20} /></Move>
      <Bobo x={480} size={0.9} face={ready ? "right" : "left"} mood={ready ? "excited" : "happy"} pose={ready ? "cheer" : "cover"} look={ready ? [0.6, 0] : [-1, 0]} jump={at("come")} />
      {!ready && <svg width={1080} height={1920} style={FULL}>
        {[426, 534].map((px) => <g key={px}>
          <ellipse cx={px} cy={850} rx={54} ry={46} fill="#c08457" stroke="#7c5236" strokeWidth={4} />
          <ellipse cx={px} cy={864} rx={24} ry={17} fill="#f3dcc0" />
          {[-24, 0, 24].map((d) => <circle key={d} cx={px + d} cy={826} r={8} fill="#f3dcc0" />)}
        </g>)}
      </svg>}
      {!ready && <Txt x={740} y={640} size={70} bg="#64748b" rotate={4} at={at("two")}>No peeking!</Txt>}
      {nums.map(([w, label, x, y], i) => <Show key={w} at={at(w)} until={ready ? at("ready") : Infinity}><Pop at={at(w)}><Txt x={x} y={y} size={110} color={["#2563eb", "#16a34a", "#db2777", "#ea580c"][i]} stroke>{label}</Txt></Pop></Show>)}
      <Pop at={at("ready")}><Txt x={540} y={360} size={100} bg="#2563eb" rotate={-3}>Ready or not!</Txt></Pop>
    </>
  );
};

// 4  "Fizz hid behind a big tree. But his fluffy tail stuck out!"
const TRUNK_X = 560;
const S4 = () => {
  const { at, frame } = useLine();
  const hid = at("hid"), there = at("tree") + 10;
  return (
    <>
      <Wood />
      <Move at={hid} dur={Math.max(20, there - hid)} by={[460, 0]}><Fizz x={TRUNK_X - 460} size={0.78} mood="happy" walk={frame < there} look={[1, 0]} out={there - 6} /></Move>
      <FoxTail bx={TRUNK_X + 110} by={G - 190} at={at("tail") - 4} />
      <BigTrunk x={TRUNK_X} />
      <Fern x={150} s={1} />
      <Txt x={540} y={360} size={100} bg="#92400e" rotate={-3} at={at("tree")} out={at("but")}>Behind a tree...</Txt>
      <Pop at={at("tail")}><Shake at={at("tail")} dur={18} amount={8}><Txt x={540} y={360} size={110} color="#ea580c" stroke rotate={3}>His tail!</Txt></Shake></Pop>
    </>
  );
};

// 5  Bobo: "An orange tail! Found you, Fizz!"  Fizz pops out, caught (and laughs).
const S5 = () => {
  const { at, frame } = useLine();
  const found = frame >= at("found");
  return (
    <>
      <Wood />
      {!found && <FoxTail bx={TRUNK_X + 110} by={G - 190} />}
      <BigTrunk x={TRUNK_X} />
      {found && <Fizz x={TRUNK_X + 250} size={0.78} face="left" mood="surprised" look={[-1, 0]} jump={at("found")} />}
      <Bobo x={200} size={0.86} mood="excited" pose="point" look={[1, 0]} />
      <Show until={at("found")}><Pop at={at("orange")}><Icon name="search" x={760} y={900} size={200} color="#2563eb" /></Pop></Show>
      <Pop at={at("found")}><Txt x={540} y={360} size={110} bg="#16a34a" rotate={-3}>Found you!</Txt></Pop>
    </>
  );
};

// 6  "But where was Little Deer? They looked high and low."
const S6 = () => {
  const { at, frame } = useLine();
  const high = frame >= at("high") && frame < at("low"), low = frame >= at("low");
  const look: P = low ? [0.3, 1] : high ? [0.2, -1] : [0.4, -0.2];
  return (
    <>
      <Wood />
      <Fern x={520} y={G + 60} s={1.3} />
      <Bobo x={290} size={0.86} mood="thinking" pose={high ? "point" : "think"} look={look} />
      <Fizz x={780} size={0.82} face="left" mood="thinking" look={[-look[0], look[1]]} arms={low ? [30, 60] : undefined} />
      <Pop at={at("where")}><Icon name="question" x={540} y={560} size={170} color="#facc15" rotate={8} /></Pop>
      <Pop at={at("high")}><Txt x={300} y={360} size={100} bg="#0ea5e9" rotate={-4}>High?</Txt></Pop>
      <Pop at={at("low")}><Txt x={770} y={360} size={100} bg="#16a34a" rotate={4}>Low?</Txt></Pop>
    </>
  );
};

// 7  Fizz: "Humph! Little Deer is winning. I wanted to win!"  Fizz feels grumpy: a little grey cloud.
const S7 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Wood />
      <Fizz x={440} size={1} mood={frame >= at("wanted") ? "sad" : "angry"} arms={[110, 110]} look={[0.3, 0.3]} />
      <Bobo x={880} size={0.7} face="left" mood="worried" look={[-1, -0.2]} />
      <Show at={at("humph")}><GrumpCloud x={440} y={330} /></Show>
      <Show at={at("humph")}><Shake at={at("humph")} dur={18} amount={8}><Txt x={740} y={470} size={100} color="#64748b" stroke rotate={6}>Humph!</Txt></Shake></Show>
    </>
  );
};

// 8  "Tee-hee! The sunny leaves giggled. Little Deer was there all along!"  The golden leaves giggle and she peeks up.
const S8 = () => {
  const { at, frame } = useLine();
  const up = ease(frame, at("little"), 20);
  return (
    <>
      <Wood />
      <Hidden mood={frame >= at("little") ? "excited" : "happy"} rise={up} shake={at("tee-hee")} look={[-1, 0]} />
      <Bobo x={160} size={0.68} mood={frame >= at("little") ? "surprised" : "neutral"} look={[1, -0.2]} />
      <Fizz x={380} size={0.68} mood={frame >= at("little") ? "surprised" : "sad"} look={[1, -0.2]} jump={at("along")} />
      <Show at={at("tee-hee")}><Shake at={at("tee-hee")} dur={20} amount={8}><Txt x={730} y={440} size={104} color="#db2777" stroke rotate={-5}>Tee-hee!</Txt></Shake></Show>
      <Pop at={at("along")}><Txt x={540} y={300} size={96} bg="#7c3aed" rotate={-2}>There all along!</Txt></Pop>
      <Sparkles x={HX} y={820} at={at("little")} spread={200} />
    </>
  );
};

// 9  "Her white spots looked just like little spots of sunlight."  Close-up: her spots next to the sun spots.
const S9 = () => {
  const { at, frame } = useLine();
  const glow = (w: number) => 0.5 + 0.5 * Math.sin((frame - w) / 6);
  return (
    <>
      <Wood leaves={false} />
      <Dapples pts={[[200, 1180, 90], [880, 1170, 80], [540, 1320, 100]]} />
      <Deer x={540} size={1.05} mood="happy" look={[0, 0.2]} />
      <SunSpots x={540} o={0.35} />
      <Show at={at("white")}><svg width={1080} height={1920} style={FULL}>
        {[[436, 1009], [644, 1015], [464, 1069], [622, 1080], [431, 1130], [655, 1140]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={28} fill="none" stroke="#2563eb" strokeWidth={7} strokeDasharray="12 8" opacity={0.5 + 0.5 * glow(at("white"))} />)}
      </svg></Show>
      <Pop at={at("white")}><Txt x={540} y={320} size={92} bg="#2563eb" rotate={-3}>White spots</Txt></Pop>
      <Pop at={at("sunlight")}><Icon name="sun" x={860} y={620} size={170} color="#facc15" /></Pop>
      <Pop at={at("sunlight")}><Txt x={540} y={460} size={92} bg="#ca8a04" rotate={3}>= sun spots!</Txt></Pop>
      <Show at={at("sunlight")}><Sparkles x={540} y={1160} at={at("sunlight")} spread={320} color="#fef08a" count={9} /></Show>
    </>
  );
};

// 10  "Fizz took a big breath. His grumpy feeling melted away."  Breathe in... the grey cloud melts.
const S10 = () => {
  const { at, frame } = useLine();
  const inhale = ease(frame, at("big"), 24) * (1 - ease(frame, at("his"), 20));
  const melt = ease(frame, at("melted"), 34);
  return (
    <>
      <Wood />
      <div style={{ ...FULL, transform: `scale(${1 + inhale * 0.06})`, transformOrigin: `540px ${G}px` }}>
        <Fizz x={540} size={1.02} mood={melt > 0.5 ? "happy" : frame >= at("breath") ? "neutral" : "sad"} look={[0, melt > 0.5 ? 0 : -0.4]} />
      </div>
      <GrumpCloud x={540} y={300} melt={melt} />
      <Pop at={at("breath")}><Txt x={290} y={470} size={76} color="#0369a1" stroke rotate={-6} out={at("melted")}>big breath...</Txt></Pop>
      <Show at={at("melted") + 20}><Sparkles x={540} y={420} at={at("melted") + 20} spread={220} /></Show>
      <Pop at={at("away")}><Txt x={540} y={440} size={88} bg="#16a34a" rotate={-3}>Bye, grumpy!</Txt></Pop>
    </>
  );
};

// 11  Fizz: "Wow, Little Deer! That was the best hiding ever!"  Fizz cheers for her.
const S11 = () => {
  const { at } = useLine();
  return (
    <>
      <Wood />
      <Fizz x={300} size={0.9} mood="excited" pose="cheer" look={[1, -0.1]} jump={at("wow")} />
      <Deer x={780} size={0.82} face="left" mood="happy" look={[-1, 0]} />
      <Txt x={540} y={330} size={100} bg="#ea580c" rotate={-3} at={at("wow")}>Wow!</Txt>
      <Pop at={at("best")}><Txt x={540} y={480} size={86} color="#7c3aed" stroke rotate={2}>Best hiding ever!</Txt></Pop>
      <Sparkles x={780} y={800} at={at("best")} spread={240} count={9} />
      <Pop at={at("ever")}><Icon name="star" x={900} y={660} size={120} color="#facc15" rotate={10} /></Pop>
    </>
  );
};

// 12  Little Deer: "Thanks, Fizz! Let's play again. You hide first!"
const S12 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Wood />
      <Fizz x={290} size={0.86} mood={frame >= at("first") ? "excited" : "happy"} pose={frame >= at("first") ? "cheer" : "idle"} look={[1, -0.1]} jump={at("first")} />
      <Deer x={770} size={0.84} face="left" mood="excited" pose={frame >= at("you") ? "point" : "wave"} look={[-1, 0]} />
      <Hearts x={540} y={760} at={at("thanks")} count={4} />
      <Pop at={at("play")}><Txt x={540} y={330} size={100} bg="#db2777" rotate={-3}>Play again!</Txt></Pop>
      <Pop at={at("hide")}><Txt x={540} y={480} size={92} color="#16a34a" stroke rotate={2}>You hide first!</Txt></Pop>
    </>
  );
};

// 13  The lesson: "Cheer when your friend wins. Then everyone has fun!"
const S13 = () => {
  const { at } = useLine();
  return (
    <>
      <Wood />
      <Fizz x={220} size={0.74} mood="excited" pose="cheer" look={[0.5, -0.2]} jump={at("cheer")} />
      <Deer x={540} size={0.72} mood="excited" pose="cheer" look={[0, 0.1]} jump={at("everyone") + 6} />
      <Bobo x={860} size={0.74} face="left" mood="excited" pose="cheer" look={[-0.5, -0.2]} jump={at("everyone")} />
      <Txt x={540} y={280} size={96} bg="#db2777" rotate={-2} at={at("cheer")}>Cheer when</Txt>
      <Txt x={540} y={420} size={96} color="#7c3aed" stroke rotate={2} at={at("friend")}>your friend wins!</Txt>
      <Pop at={at("everyone")}><Txt x={540} y={600} size={84} bg="#16a34a" rotate={-2}>Everyone has fun!</Txt></Pop>
      <Hearts x={540} y={760} at={at("fun")} count={6} />
      <Sparkles x={540} y={820} at={at("everyone")} spread={320} count={9} />
    </>
  );
};

// 14  Bobo asks the little explorers, back on the opening picture (loops into "Psst! Little Deer is hiding here.").
const S14 = () => {
  const { at, frame } = useLine();
  return (
    <Opening>
      <Bobo x={300} size={0.8} mood="excited" pose={frame >= at("you") ? "point" : frame >= at("explorers") ? "wave" : "idle"} look={[0, 0.1]} />
      <Txt x={540} y={330} size={104} bg="#7c3aed" rotate={-3} at={at("you")}>And YOU?</Txt>
      <Pop at={at("cheer")}><Txt x={540} y={480} size={82} color="#db2777" stroke rotate={3}>Would you cheer?</Txt></Pop>
      <Bubble x={170} y={620} size={70} tail="down-right" at={at("cheer")}>Yay!</Bubble>
    </Opening>
  );
};

export default episode({
  id: "e17",
  timing,
  world: "story",
  accent: "#fb923c",
  flags: { progress: true, chapters: true },
  thumb: { frame: 2850, title: "Can you spot Little Deer?", color: "#fb923c" },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14],
  chapters: [{ from: 0, title: "Hide-and-seek" }, { from: 6, title: "Where is she?" }, { from: 10, title: "Fizz's choice" }, { from: 13, title: "The lesson" }],
});
