// e13: Bobo and the Big Bear Hug  (asking first: Bobo is so happy to see his friends that his bear hugs are TOO big.
// Pip gets squished flat as a pancake, and shy Mimi hides behind the fence when Bobo runs at her with open arms.
// Bobo sits, thinks, and decides to ASK: "a hug, or a high five?" Mimi picks a high five, Pip asks for a gentle hug.)
// Place: the village square of Hoppleberry Hill on a sunny morning (new: cobbled square, bunting, row of houses, garden fence).
// Hook: Problem. Style: storybook bright. Music: upbeat.
import React from "react";
import { useCurrentFrame } from "remotion";
import timing from "../timing/e13.json";
import {
  episode, useLine, Sky, Hills, House, Tree, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts,
  Move, Shake, Show, Pop, ease, GROUND,
} from "../kit";
import type { Mood, Pose } from "../kit";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
type Who = Partial<{ x: number; y: number; size: number; mood: Mood; pose: Pose; look: [number, number]; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; arms: [number, number]; earTilt: number }>;
const BEAR = "#c08457", BEAR_D = "#7d5638", BEAR_L = "#e8c4a0";

/* ---------- the village square ---------- */

const FLAGS = ["#ef4444", "#facc15", "#3b82f6", "#22c55e", "#ec4899", "#f97316", "#8b5cf6"];

/** Bunting strung across the square, gently swaying. */
const Bunting: React.FC<{ y: number; sag: number; seed?: number }> = ({ y, sag, seed = 0 }) => {
  const f = useCurrentFrame();
  const n = 13;
  const yAt = (x: number) => y + sag * 4 * (x / 1080) * (1 - x / 1080);
  return (
    <svg width={1080} height={1920} style={FULL}>
      <path d={`M-20 ${y} Q540 ${y + sag * 2} 1100 ${y}`} stroke="#92400e" strokeWidth={5} fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const x = 40 + i * 82, yy = yAt(x), sw = Math.sin(f / 18 + i + seed) * 6;
        return <path key={i} d={`M${x - 28} ${yy} L${x + 28} ${yy} L${x + sw} ${yy + 62} Z`} fill={FLAGS[(i + seed) % FLAGS.length]} stroke="#00000022" strokeWidth={2} />;
      })}
    </svg>
  );
};

/** Mimi's tall garden fence on the right side of the square (pickets x 700..1080, tips at y 930). */
const FENCE_TOP = 930;
const GardenFence: React.FC = () => (
  <svg width={1080} height={1920} style={FULL}>
    <rect x={690} y={FENCE_TOP + 70} width={400} height={22} fill="#b45309" />
    <rect x={690} y={FENCE_TOP + 210} width={400} height={22} fill="#b45309" />
    {Array.from({ length: 7 }, (_, i) => {
      const x = 700 + i * 60;
      return <path key={i} d={`M${x} ${GROUND + 6} V${FENCE_TOP + 26} L${x + 26} ${FENCE_TOP} L${x + 52} ${FENCE_TOP + 26} V${GROUND + 6} Z`} fill="#fde68a" stroke="#b45309" strokeWidth={5} strokeLinejoin="round" />;
    })}
    {[[728, 1, "#f472b6"], [848, 0, "#a78bfa"], [968, 1, "#fb7185"]].map(([x, k, c], i) => (
      <g key={i}><path d={`M${x} ${GROUND + 6} Q${(x as number) + 10} ${FENCE_TOP + 150} ${(x as number) + (k ? 18 : -14)} ${FENCE_TOP + 110}`} stroke="#16a34a" strokeWidth={7} fill="none" />
        {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={(x as number) + (k ? 18 : -14) + Math.cos((a * Math.PI) / 180) * 13} cy={FENCE_TOP + 104 + Math.sin((a * Math.PI) / 180) * 13} r={10} fill={c as string} />)}
        <circle cx={(x as number) + (k ? 18 : -14)} cy={FENCE_TOP + 104} r={8} fill="#f59e0b" /></g>
    ))}
  </svg>
);

/** Cobbled square with houses, bunting, a lamp post and the garden fence. Feet stand on GROUND. */
const Square: React.FC<{ fence?: boolean }> = ({ fence = true }) => {
  const stones: [number, number, number][] = [];
  for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
    const y = 1040 + r * r * 9 + r * 34, w = 46 + r * 10;
    stones.push([((c * 137 + r * 61) % 1180) - 50, y, w]);
  }
  return (
    <>
      <Sky time="day" clouds={3} />
      <Hills time="day" />
      <Tree x={60} y={1010} scale={0.55} />
      <House x={210} y={1010} scale={0.62} color="#fecaca" roof="#3b82f6" />
      <House x={470} y={1000} scale={0.7} color="#fde68a" roof="#ef4444" />
      <House x={730} y={1010} scale={0.6} color="#bbf7d0" roof="#8b5cf6" />
      <House x={960} y={1005} scale={0.66} color="#bfdbfe" roof="#f97316" />
      <svg width={1080} height={1920} style={FULL}>
        <path d="M-50 1000 Q540 975 1130 1000 V1920 H-50 Z" fill="#ead9bf" />
        {stones.map(([x, y, w], i) => <ellipse key={i} cx={x} cy={y} rx={w / 2} ry={w / 5} fill={i % 3 ? "#dcc7a6" : "#f3e6d0"} stroke="#c4a882" strokeWidth={3} />)}
        <path d="M-50 1000 Q540 975 1130 1000 V1012 Q540 990 -50 1012 Z" fill="#c4a882" />
        {/* lamp post */}
        <rect x={86} y={720} width={16} height={530} rx={6} fill="#334155" />
        <path d="M66 720 H122 L112 668 H76 Z" fill="#fde68a" stroke="#334155" strokeWidth={6} strokeLinejoin="round" />
        <path d="M70 668 L94 640 L118 668 Z" fill="#334155" />
        <ellipse cx={94} cy={1252} rx={38} ry={10} fill="#334155" />
        {/* flower tub */}
        <path d="M160 1200 H280 L268 1258 H172 Z" fill="#b45309" stroke="#78350f" strokeWidth={5} strokeLinejoin="round" />
        {[[182, "#f472b6"], [220, "#facc15"], [258, "#fb7185"]].map(([x, c]) => <g key={x as number}><circle cx={x as number} cy={1184} r={18} fill={c as string} /><circle cx={x as number} cy={1184} r={7} fill="#f59e0b" /></g>)}
      </svg>
      <Bunting y={560} sag={60} />
      {fence && <GardenFence />}
    </>
  );
};

/* ---------- hugs ---------- */

/** Bobo hugging Pip. squeeze 0..1 = how tight (Pip squishes, ears go flat), gentle = soft loose hug. */
const Hug: React.FC<{ squeeze?: number; flat?: number; bobo?: Who; pip?: Who; at?: number; dx?: number }> = ({ squeeze = 0, flat = 0, bobo = {}, pip = {}, at, dx = 0 }) => {
  const f = useCurrentFrame();
  const shown = at === undefined || f >= at;
  const q = squeeze;
  const wob = q > 0.5 ? Math.sin(f / 2.5) * 3 * q : 0;
  const bx = 430 + dx, px = 640 + dx;
  // arms tighten as q grows: the arm ends move in toward Pip's back
  const reach = 790 + dx - 50 * q;
  const y1 = 1105 + 18 * q, y2 = 1175 + 10 * q; // where the paws rest on Pip's back (below Pip's chin)
  return (
    <>
      <Character id="bobo" x={bx + wob} y={GROUND} size={1.05} mood="excited" noArms look={[1, 0.3]} at={at} {...bobo} />
      <div style={{ ...FULL, transformOrigin: `${px}px ${GROUND}px`, transform: `scale(${1 + 0.1 * q}, ${1 - 0.16 * q})` }}>
        <Character id="pip" x={px - wob} y={GROUND} size={0.82} mood="surprised" face="left" look={[-1, -0.2]} earTilt={70 * flat} at={at} {...pip} />
      </div>
      {shown && <svg width={1080} height={1920} style={FULL}>
        {[
          `M${bx + 120 + wob} 1040 C${bx + 200} ${1080 + 10 * q} ${reach - 10} ${1060 + 15 * q} ${reach - 30} ${y1}`,
          `M${bx - 120 + wob} 1040 C${bx - 40} ${1210} ${px - 40} ${1215} ${reach - 40} ${y2}`,
        ].map((d, i) => <g key={i}>
          <path d={d} stroke={BEAR_D} strokeWidth={62} fill="none" strokeLinecap="round" />
          <path d={d} stroke={BEAR} strokeWidth={50} fill="none" strokeLinecap="round" />
        </g>)}
        <circle cx={reach - 30} cy={y1} r={30} fill={BEAR_L} stroke={BEAR_D} strokeWidth={5} />
        <circle cx={reach - 40} cy={y2} r={30} fill={BEAR_L} stroke={BEAR_D} strokeWidth={5} />
      </svg>}
    </>
  );
};

/** A simple raised paw for the "high five" choice card. */
const Paw: React.FC<{ x: number; y: number; size?: number; color?: string; at?: number }> = ({ x, y, size = 140, color = "#f59e0b", at }) => {
  const f = useCurrentFrame();
  if (at !== undefined && f < at) return null;
  const p = at === undefined ? 1 : ease(f, at, 10);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: x - size / 2, top: y - size / 2, transform: `scale(${0.4 + 0.6 * p})`, opacity: p }}>
      <ellipse cx={50} cy={64} rx={26} ry={22} fill={color} stroke="#92400e" strokeWidth={4} />
      {[[24, 34], [40, 22], [60, 22], [76, 34]].map(([cx, cy]) => <ellipse key={cx} cx={cx} cy={cy} rx={10} ry={12} fill={color} stroke="#92400e" strokeWidth={4} />)}
    </svg>
  );
};

/** A starry burst where two paws meet. */
const Burst: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = ease(f, at, 12), fade = 1 - 0.6 * ease(f, at + 20, 30);
  return (
    <svg width={1080} height={1920} style={{ ...FULL, opacity: fade }}>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 * Math.PI) / 180, r1 = 50 + 30 * t, r2 = 70 + 110 * t;
        return <line key={i} x1={x + Math.cos(a) * r1} y1={y + Math.sin(a) * r1} x2={x + Math.cos(a) * r2} y2={y + Math.sin(a) * r2} stroke={i % 2 ? "#facc15" : "#f97316"} strokeWidth={14} strokeLinecap="round" />;
      })}
    </svg>
  );
};

/* ---------- scenes ---------- */

// The opening picture: a big squeezy bear hug (gentle in the last line, for a smooth loop).
const Opening: React.FC<{ gentle?: boolean }> = ({ gentle }) => (
  <>
    <Square />
    {gentle
      ? <Hug squeeze={0} bobo={{ mood: "happy" }} pip={{ mood: "happy", look: [-1, -0.4] }} />
      : <Hug squeeze={1} flat={1} pip={{ mood: "surprised" }} />}
  </>
);

// 0  HOOK (Problem): "Uh-oh! Bobo's bear hugs were a little TOO big!"
const S0 = () => {
  const { at } = useLine();
  return (
    <>
      <Opening />
      <Txt x={540} y={300} size={92} bg="#db2777" rotate={-3} at={at("bear")}>Bear hug!</Txt>
      <Show at={at("too")}><Shake at={at("too")} dur={20} amount={10}><Txt x={540} y={460} size={130} color="#ea580c" stroke rotate={3}>TOO BIG!</Txt></Shake></Show>
    </>
  );
};

// 1  "One sunny morning, Bobo waited in the village for his friends."
const S1 = () => {
  const { at, frame } = useLine();
  const w = at("waited");
  const look: [number, number] = frame < w ? [0, 0.2] : Math.floor((frame - w) / 40) % 2 ? [1, 0] : [-1, 0];
  return (
    <>
      <Square />
      <Character id="bobo" x={460} y={GROUND} size={1.05} mood={frame >= at("friends") ? "excited" : "happy"} pose={frame >= at("friends") ? "wave" : "idle"} look={look} jump={at("friends")} />
      <Sparkles x={880} y={290} at={at("sunny")} spread={140} />
      <Txt x={540} y={330} size={84} bg="#0ea5e9" rotate={-3} at={at("village")}>Hoppleberry Hill</Txt>
      <Pop at={at("friends")}><Icon name="heart" x={700} y={640} size={110} color="#f43f5e" /></Pop>
    </>
  );
};

// 2  Bobo: "Here comes Pip! Hooray! Big bear hug!"
const S2 = () => {
  const { at, frame } = useLine();
  const hug = at("big");
  return (
    <>
      <Square />
      <Move at={at("here") - 4} dur={40} by={[360, 0]}>
        <Character id="pip" x={-120} y={GROUND} size={0.82} mood="happy" walk={frame < at("here") + 40} look={[1, -0.3]} />
      </Move>
      <Character id="bobo" x={680} y={GROUND} size={1.05} face="left" look={[-1, 0.2]}
        mood="excited" pose={frame >= hug ? "idle" : frame >= at("pip") ? "point" : "idle"} arms={frame >= hug ? [125, 125] : undefined} jump={at("hooray")} />
      <Txt x={300} y={330} size={92} bg="#22c55e" rotate={-4} at={at("hooray")}>Hooray!</Txt>
      <Show at={hug}><Shake at={hug} dur={16} amount={8}><Txt x={600} y={500} size={110} color="#db2777" stroke rotate={3}>BIG bear hug!</Txt></Shake></Show>
    </>
  );
};

// 3  "Squeeze! Pip's ears went as flat as pancakes."
const S3 = () => {
  const { at, frame } = useLine();
  const sq = ease(frame, at("squeeze") - 6, 14);
  const flat = ease(frame, at("flat") - 4, 12);
  return (
    <>
      <Square />
      <Hug squeeze={sq} flat={flat} pip={{ mood: frame >= at("ears") ? "worried" : "surprised" }} />
      <Show at={at("squeeze")}><Shake at={at("squeeze")} dur={24} amount={10}><Txt x={540} y={300} size={124} color="#db2777" stroke rotate={-4}>SQUEEZE!</Txt></Shake></Show>
      <Pop at={at("pancakes")}><Icon name="pancakes" x={790} y={560} size={210} /></Pop>
      <Txt x={360} y={520} size={84} bg="#f59e0b" rotate={-3} at={at("flat")}>Flat ears!</Txt>
    </>
  );
};

// 4  Pip: "Oof! Bobo, that's too squishy!"  (Pip pops free and wobbles; Bobo is surprised)
const S4 = () => {
  const { at, frame } = useLine();
  const oof = at("oof");
  const wob = frame < oof + 50 ? Math.sin(frame / 3) * 8 * (1 - ease(frame, oof, 50)) : 0;
  const ears = 70 * (1 - ease(frame, oof + 10, 40));
  return (
    <>
      <Square />
      <Character id="bobo" x={330} y={GROUND} size={1.05} mood={frame >= at("squishy") ? "worried" : "surprised"} pose="open" look={[1, 0.2]} />
      <Move at={oof} dur={14} by={[90, 0]}>
        <div style={{ ...FULL, transform: `rotate(${wob}deg)`, transformOrigin: `680px ${GROUND}px` }}>
          <Character id="pip" x={680} y={GROUND} size={0.82} mood="worried" pose="shrug" face="left" look={[-1, -0.2]} earTilt={ears} jump={oof} />
        </div>
      </Move>
      <Show at={oof}><Shake at={oof} dur={16} amount={10}><Txt x={760} y={330} size={120} color="#ea580c" stroke rotate={5}>OOF!</Txt></Shake></Show>
      <Txt x={420} y={500} size={92} bg="#8b5cf6" rotate={-3} at={at("squishy")}>Too squishy!</Txt>
    </>
  );
};

// 5  "Then Mimi skipped around the corner. Bobo ran to her, arms wide open!"
const S5 = () => {
  const { at, frame } = useLine();
  const ran = at("ran"), arms = at("arms");
  const skipping = frame < at("corner", 1, "e") + 10;
  return (
    <>
      <Square />
      <Move at={at("mimi") - 6} dur={50} by={[-310, 0]}>
        <Character id="mimi" x={1110} y={GROUND} size={0.85} mood="happy" face="left" walk={skipping} look={[-1, 0]} jump={at("skipped")} />
      </Move>
      <Move at={ran} dur={45} by={[170, 0]}>
        <Character id="bobo" x={320} y={GROUND} size={1.05} mood="excited" walk={frame >= ran && frame < ran + 45} look={[1, 0.1]} arms={frame >= arms ? [125, 125] : undefined} />
      </Move>
      <Txt x={760} y={330} size={88} bg="#f59e0b" rotate={4} at={at("skipped")}>Skip, skip!</Txt>
      <Show at={arms}><Shake at={arms} dur={14} amount={7}><Txt x={540} y={500} size={96} color="#db2777" stroke rotate={-3}>Arms wide open!</Txt></Shake></Show>
    </>
  );
};

/** Mimi hops behind the fence: drawn in front of it until `hideAt`, behind it (peeking) after. */
const HidingMimi: React.FC<{ hideAt?: number; outAt?: number; mood?: Mood; look?: [number, number] }> = ({ hideAt = -1000, outAt = 1e9, mood = "worried", look = [-1, 0] }) => {
  const f = useCurrentFrame();
  const behind = f >= hideAt + 12 && f < outAt + 12;
  const x = f < hideAt + 12 ? 800 : f < outAt + 12 ? 860 : 800;
  const hop = f >= hideAt && f < hideAt + 24 ? hideAt : f >= outAt && f < outAt + 24 ? outAt : undefined;
  const mimi = <Character id="mimi" x={x} y={GROUND} size={0.85} mood={mood} face="left" look={look} jump={hop} />;
  return behind ? <>{mimi}<GardenFence /></> : mimi;
};

// 6  "Mimi froze. Then she hid behind the fence."
const S6 = () => {
  const { at, frame } = useLine();
  const froze = at("froze"), hid = at("hid");
  return (
    <>
      <Square />
      <Character id="bobo" x={490} y={GROUND} size={1.05} mood={frame >= hid ? "surprised" : "excited"} look={[1, 0.1]} arms={frame >= hid ? [30, 30] : [125, 125]} />
      <HidingMimi hideAt={hid} mood={frame >= froze ? "worried" : "surprised"} />
      <Show at={froze} until={hid}><Shake at={froze} dur={14} amount={6}><Txt x={790} y={330} size={110} color="#0284c7" stroke rotate={4}>Freeze!</Txt></Shake></Show>
      <Pop at={hid}><Txt x={540} y={330} size={96} bg="#64748b" rotate={-3}>Hide!</Txt></Pop>
    </>
  );
};

// 7  Bobo: "Oh no. Doesn't Mimi like me?"  (close on a sad Bobo; Mimi peeks over the fence)
const S7 = () => {
  const { at } = useLine();
  return (
    <>
      <Square />
      <HidingMimi hideAt={-100} mood="worried" look={[-1, 0.3]} />
      <Character id="bobo" x={420} y={GROUND} size={1.18} mood="sad" pose="idle" look={[0.8, 0.2]} />
      <Bubble x={430} y={350} thought tail="down-left" at={at("doesnt")}><Glyph name="heart" size={110} color="#f43f5e" /></Bubble>
      <Pop at={at("like")}><Icon name="question" x={610} y={480} size={110} color="#facc15" rotate={10} /></Pop>
      <Txt x={760} y={330} size={84} bg="#64748b" rotate={4} at={at("oh")}>Oh no...</Txt>
    </>
  );
};

// 8  "Bobo sat down and thought very hard."
const S8 = () => {
  const { at, frame } = useLine();
  const sat = at("sat");
  const s = ease(frame, sat, 10);
  const dust = ease(frame, sat + 4, 20);
  return (
    <>
      <Square />
      <HidingMimi hideAt={-100} mood="worried" look={[-1, 0.4]} />
      <div style={{ ...FULL, transformOrigin: `440px ${GROUND}px`, transform: `translateY(${20 * s}px) scale(${1 + 0.06 * s}, ${1 - 0.12 * s})` }}>
        <Character id="bobo" x={440} y={GROUND} size={1.1} mood={frame >= at("thought") ? "thinking" : "sad"} pose={frame >= at("thought") ? "think" : "idle"} look={[-0.4, -0.7]} />
      </div>
      {frame >= sat && dust < 1 && [-1, 1].map((d) => <div key={d} style={{ position: "absolute", left: 440 + d * (180 + 120 * dust) - 40, top: GROUND - 30 - 30 * dust, width: 80, height: 50, borderRadius: "50%", background: "#d6c3a4", opacity: 1 - dust }} />)}
      <Txt x={300} y={330} size={96} color="#92400e" stroke rotate={-5} at={sat}>Plop!</Txt>
      <Bubble x={700} y={460} thought tail="down-left" size={96} at={at("thought")}>Hmm...</Bubble>
      <Show at={at("hard")}><Sparkles x={700} y={460} at={at("hard")} spread={170} /></Show>
    </>
  );
};

// 9  Bobo: "Maybe not everyone likes big hugs. I should ask first!"
const S9 = () => {
  const { at, frame } = useLine();
  const ask = at("ask");
  return (
    <>
      <Square />
      <HidingMimi hideAt={-100} mood="neutral" look={[-1, 0.4]} />
      <Character id="bobo" x={430} y={GROUND} size={1.1} mood={frame >= ask ? "excited" : "thinking"} pose={frame >= ask ? "cheer" : "think"} look={frame >= ask ? [0.3, -0.3] : [-0.4, -0.7]} jump={ask} />
      <Txt x={430} y={300} size={84} bg="#64748b" rotate={-3} at={at("not")}>Not everyone...</Txt>
      <Pop at={ask}><Icon name="bulb" x={810} y={620} size={160} color="#facc15" /></Pop>
      <Sparkles x={810} y={620} at={ask} spread={150} />
      <Show at={ask}><Shake at={ask} dur={16} amount={8}><Txt x={430} y={470} size={112} color="#16a34a" stroke rotate={-3}>Ask first!</Txt></Shake></Show>
    </>
  );
};

// 10  Bobo: "Mimi, would you like a hug, or a high five?"  (Bobo stays back and asks softly; two choice cards)
const S10 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Square />
      <HidingMimi hideAt={-100} mood={frame >= at("five") ? "happy" : "surprised"} look={[-1, 0.3]} />
      <Character id="bobo" x={330} y={GROUND} size={1.05} mood="happy" pose="open" look={[1, 0.1]} />
      <Pop at={at("hug")} from="up"><Txt x={250} y={330} size={92} bg="#ec4899" rotate={-4}>Hug?</Txt></Pop>
      <Pop at={at("hug")}><Icon name="heart" x={250} y={500} size={130} color="#f43f5e" /></Pop>
      <Pop at={at("high")} from="up"><Txt x={730} y={330} size={92} bg="#f59e0b" rotate={4}>High five?</Txt></Pop>
      <Paw x={730} y={510} size={150} at={at("high")} />
      <Txt x={470} y={460} size={72} color="#475569" at={at("or")}>or</Txt>
    </>
  );
};

// Hands meet for the high five: Bobo (x 320, right arm 110deg) and Mimi (x 765, right arm 150deg) touch at about (595, 940).
const FIVE: [number, number] = [597, 940];

// 11  Mimi: "I like you, Bobo! A high five, please!"  (Mimi hops out from behind the fence)
const S11 = () => {
  const { at, frame } = useLine();
  const out = at("like");
  const raise = frame >= at("high");
  return (
    <>
      <Square />
      <Character id="bobo" x={320} y={GROUND} size={1.05} mood={frame >= out ? "excited" : "happy"} look={[1, 0.1]} arms={raise ? [16, 110] : undefined} pose="open" />
      {frame < out + 12
        ? <HidingMimi hideAt={-100} outAt={out} mood="happy" look={[-1, 0.2]} />
        : <Move at={out + 12} dur={20} by={[-35, 0]}><Character id="mimi" x={800} y={GROUND} size={0.85} mood="excited" face="left" look={[-1, -0.2]} arms={raise ? [16, 150] : undefined} /></Move>}
      <Hearts x={560} y={700} at={at("you")} count={5} />
      <Txt x={540} y={300} size={92} bg="#ec4899" rotate={-3} at={at("you")}>I like you!</Txt>
      <Txt x={540} y={470} size={88} bg="#f59e0b" rotate={3} at={at("high")}>High five!</Txt>
    </>
  );
};

// 12  "Clap! A perfect high five! Mimi giggled."
const S12 = () => {
  const { at, frame } = useLine();
  const clap = at("clap");
  return (
    <>
      <Square />
      <Character id="bobo" x={320} y={GROUND} size={1.05} mood="excited" arms={[16, 110]} look={[1, -0.2]} />
      <Character id="mimi" x={765} y={GROUND} size={0.85} mood={frame >= at("giggled") ? "excited" : "happy"} face="left" arms={[16, 150]} look={[-1, -0.3]} jump={at("giggled")} />
      <Burst x={FIVE[0]} y={FIVE[1]} at={clap} />
      <Sparkles x={FIVE[0]} y={FIVE[1]} at={clap} spread={200} count={9} />
      <Show at={clap}><Shake at={clap} dur={18} amount={10}><Txt x={540} y={300} size={130} color="#ea580c" stroke rotate={-4}>CLAP!</Txt></Shake></Show>
      <Txt x={540} y={470} size={88} bg="#22c55e" rotate={3} at={at("perfect")}>High five!</Txt>
      <Txt x={790} y={640} size={72} color="#db2777" stroke rotate={6} at={at("giggled")}>hee hee!</Txt>
    </>
  );
};

// 13  Pip: "Can I have a hug too? A gentle one?"  (Pip hops in with arms open; Mimi waves)
const S13 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Square />
      <Character id="mimi" x={910} y={GROUND} size={0.74} mood="happy" face="left" look={[-1, -0.1]} pose="wave" />
      <Character id="bobo" x={630} y={GROUND} size={1.05} mood={frame >= at("gentle") ? "happy" : "surprised"} face="left" look={[-1, 0.3]} pose={frame >= at("gentle") ? "open" : "idle"} />
      <Move at={at("can") - 6} dur={26} by={[170, 0]}>
        <Character id="pip" x={60} y={GROUND} size={0.82} mood="happy" pose={frame >= at("hug") ? "open" : "idle"} look={[1, -0.3]} jump={at("hug")} />
      </Move>
      <Txt x={330} y={330} size={92} bg="#ec4899" rotate={-4} at={at("hug")}>Hug too?</Txt>
      <Pop at={at("gentle")}><Txt x={600} y={490} size={104} color="#0d9488" stroke rotate={3}>Gentle!</Txt></Pop>
      <Pop at={at("gentle")}><Icon name="heart" x={260} y={560} size={90} color="#f43f5e" /></Pop>
    </>
  );
};

// 14  The lesson: "Ask first! Every friend gets to choose their hello."  (gentle hug + Mimi waving)
const S14 = () => {
  const { at } = useLine();
  return (
    <>
      <Square />
      <Hug squeeze={0} dx={-90} bobo={{ mood: "happy" }} pip={{ mood: "happy", look: [-1, -0.4] }} />
      <Character id="mimi" x={890} y={GROUND} size={0.7} mood="excited" face="left" pose="wave" look={[-1, -0.2]} />
      <Txt x={540} y={300} size={110} bg="#ec4899" rotate={-2} at={at("ask")}>Ask first!</Txt>
      <Txt x={540} y={470} size={100} color="#7c3aed" stroke rotate={2} at={at("choose")}>YOU choose!</Txt>
      <Hearts x={540} y={880} at={at("friend")} count={6} />
    </>
  );
};

// 15  Question to the viewer, back on the opening hug (loops into "Uh-oh! Bobo's bear hugs were a little TOO big!").
const S15 = () => {
  const { at } = useLine();
  return (
    <>
      <Opening gentle />
      <Txt x={540} y={300} size={110} bg="#7c3aed" rotate={-3} at={at("you")}>And YOU?</Txt>
      <Pop at={at("hello")}><Icon name="heart" x={330} y={500} size={110} color="#f43f5e" /></Pop>
      <Paw x={540} y={500} size={120} at={at("hello") + 6} />
      <Pop at={at("hello") + 12}><Icon name="question" x={750} y={500} size={110} color="#facc15" /></Pop>
    </>
  );
};

export default episode({
  id: "e13",
  timing,
  world: "story",
  accent: "#f59e0b",
  flags: {},
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
