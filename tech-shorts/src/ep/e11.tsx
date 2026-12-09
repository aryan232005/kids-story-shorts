// e11: Tula and the Lost Glasses  (asking for help: on story night Tula can't find her reading glasses. She says "I can find
// them myself" and searches slowly, slowly while Pip and Bobo get sleepy. When she finally asks for help, Pip spots them
// right away: on top of her head! Friends can see what you can't.)
// Place: Tula's cosy house at night (round moon window, bookshelf, sofa, striped rug) — new for the channel. Hook: Question
// (the glasses are visible on her head from the first frame, so kids can spot them first). Style: storybook chapters.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e11.json";
import {
  episode, useLine, Character, Icon, Txt, Bubble, Glyph, Arrow, Sparkles, Hearts, Mark,
  Move, Shake, Show, Pop, Float, ease, GROUND,
} from "../kit";
import type { Mood, Pose } from "../kit";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
type Who = Partial<{ x: number; size: number; mood: Mood; pose: Pose; look: [number, number]; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number; specs: "eyes" | "head" }>;

/** Where the glasses sit when pushed up on a character standing at x with this size. */
const headSpecs = (x: number, size: number): [number, number] => [x, GROUND - 567 * size];

/* ---------- Tula's house ---------- */

/** Round "moon window" with a night sky, a crescent moon and twinkling stars. */
const MoonWindow: React.FC<{ x?: number; y?: number; r?: number }> = ({ x = 770, y = 470, r = 150 }) => {
  const f = useCurrentFrame();
  const stars: [number, number][] = [[-80, -60], [50, -95], [-30, 40], [90, 50], [-95, 75], [10, -20]];
  return (
    <svg width={1080} height={1920} style={FULL}>
      <defs>
        <linearGradient id="e11sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e1b4b" /><stop offset="1" stopColor="#4338ca" /></linearGradient>
        <clipPath id="e11win"><circle cx={x} cy={y} r={r} /></clipPath>
      </defs>
      <circle cx={x} cy={y + 10} r={r + 26} fill="#000" opacity={0.08} />
      <circle cx={x} cy={y} r={r} fill="url(#e11sky)" />
      <g clipPath="url(#e11win)">
        {stars.map(([sx, sy], i) => <circle key={i} cx={x + sx} cy={y + sy} r={5 + (i % 2) * 2} fill="#fef9c3" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 18 + i))} />)}
        <circle cx={x + 40} cy={y - 30} r={48} fill="#fef08a" />
        <circle cx={x + 62} cy={y - 46} r={44} fill="#312e81" />
        <path d={`M${x - r} ${y + 105} Q${x - 40} ${y + 60} ${x + r} ${y + 95} V${y + r} H${x - r} Z`} fill="#1e3a8a" />
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#92400e" strokeWidth={22} />
      <path d={`M${x} ${y - r} V${y + r} M${x - r} ${y} H${x + r}`} stroke="#92400e" strokeWidth={12} />
    </svg>
  );
};

/** Bookshelf on the left wall. */
const Shelf: React.FC = () => {
  const cols = ["#ef4444", "#3b82f6", "#facc15", "#22c55e", "#a855f7", "#f97316", "#ec4899", "#14b8a6"];
  return (
    <svg width={1080} height={1920} style={FULL}>
      <rect x={66} y={330} width={268} height={430} rx={12} fill="#92400e" />
      <rect x={82} y={346} width={236} height={398} fill="#78350f" />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          {Array.from({ length: 8 }, (_, i) => {
            const h = 86 + ((i * 7 + row * 3) % 4) * 10, w = 24 + ((i + row) % 3) * 3;
            return <rect key={i} x={90 + i * 28} y={346 + row * 134 + 120 - h} width={w} height={h} rx={4} fill={cols[(i + row * 3) % cols.length]} stroke="#1e293b" strokeOpacity={0.25} strokeWidth={2} />;
          })}
          <rect x={82} y={466 + row * 134} width={236} height={14} fill="#a16207" />
        </g>
      ))}
    </svg>
  );
};

/** Floor lamp with a warm glow. */
const Lamp: React.FC<{ x?: number }> = ({ x = 985 }) => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{ position: "absolute", left: x - 320, top: 520, width: 640, height: 640, borderRadius: "50%", background: "radial-gradient(circle, #fde68a88 0%, #fde68a33 40%, transparent 70%)", transform: `scale(${1 + Math.sin(f / 40) * 0.03})` }} />
      <svg width={1080} height={1920} style={FULL}>
        <rect x={x - 6} y={820} width={12} height={GROUND - 830} fill="#57534e" />
        <ellipse cx={x} cy={GROUND - 10} rx={56} ry={14} fill="#57534e" />
        <path d={`M${x - 80} 840 L${x - 50} 720 H${x + 50} L${x + 80} 840 Z`} fill="#fbbf24" stroke="#b45309" strokeWidth={6} strokeLinejoin="round" />
      </svg>
    </>
  );
};

/** Striped rug on the floor. lift 0..1 flips up the front-right corner. */
const Rug: React.FC<{ lift?: number }> = ({ lift = 0 }) => {
  const y0 = GROUND - 22, y1 = GROUND + 110, xl = 170, xr = 910;
  const stripes = ["#5eead4", "#fef3c7", "#2dd4bf", "#fef3c7", "#5eead4"];
  const cx = xr - 150 * 1, cy = y1;
  return (
    <svg width={1080} height={1920} style={FULL}>
      <defs><clipPath id="e11rug"><path d={`M${xl + 40} ${y0} H${xr - 40} L${xr} ${y1} H${xl} Z ${lift > 0 ? `M${cx} ${cy} L${xr} ${cy - 160} L${xr} ${cy} Z` : ""}`} clipRule="evenodd" /></clipPath></defs>
      <g clipPath={lift > 0 ? undefined : "url(#e11rug)"}>
        <path d={`M${xl + 40} ${y0} H${xr - 40} L${xr} ${y1} H${xl} Z`} fill="#14b8a6" />
        {stripes.map((c, i) => {
          const t0 = i / stripes.length, t1 = (i + 0.5) / stripes.length;
          const ya = y0 + (y1 - y0) * t0, yb = y0 + (y1 - y0) * t1;
          return <path key={i} d={`M${xl + 40 * (1 - t0)} ${ya} H${xr - 40 * (1 - t0)} L${xr - 40 * (1 - t1)} ${yb} H${xl + 40 * (1 - t1)} Z`} fill={c} opacity={0.9} />;
        })}
      </g>
      {lift > 0 && <>
        {/* floor showing under the lifted corner */}
        <path d={`M${xr - 150 * lift} ${y1} L${xr} ${y1 - 70 * lift} L${xr} ${y1} Z`} fill="#a16207" />
        {/* the flipped-up corner (underside) */}
        <path d={`M${xr - 150 * lift} ${y1} L${xr} ${y1 - 70 * lift} L${xr - 70 * lift} ${y1 - 170 * lift} Z`} fill="#0f766e" stroke="#115e59" strokeWidth={4} strokeLinejoin="round" />
      </>}
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={xl + 20 + i * 62} y1={y1} x2={xl + 20 + i * 62} y2={y1 + 18} stroke="#0f766e" strokeWidth={6} strokeLinecap="round" />)}
    </svg>
  );
};

/** Purple sofa against the left wall, with two pillows. pillowUp lifts the right pillow (0..1). */
const Sofa: React.FC<{ pillowUp?: number; pillows?: boolean }> = ({ pillowUp = 0, pillows = true }) => {
  // pillowUp lifts the LEFT (pink) pillow
  const top = GROUND - 380;
  return (
    <>
      <svg width={1080} height={1920} style={FULL}>
        <rect x={50} y={top} width={560} height={230} rx={60} fill="#8b5cf6" stroke="#6d28d9" strokeWidth={6} />
        <rect x={70} y={top + 190} width={520} height={130} rx={30} fill="#a78bfa" stroke="#6d28d9" strokeWidth={6} />
        <rect x={30} y={top + 120} width={90} height={220} rx={40} fill="#8b5cf6" stroke="#6d28d9" strokeWidth={6} />
        <rect x={540} y={top + 120} width={90} height={220} rx={40} fill="#8b5cf6" stroke="#6d28d9" strokeWidth={6} />
        <rect x={90} y={top + 330} width={22} height={40} rx={6} fill="#78350f" /><rect x={548} y={top + 330} width={22} height={40} rx={6} fill="#78350f" />
      </svg>
      {pillows && <>
        <Icon name="pillow" x={190 + pillowUp * 40} y={top + 150 - pillowUp * 330} size={170} color="#f472b6" rotate={-8 + pillowUp * 20} />
        <Icon name="pillow" x={470} y={top + 150} size={170} color="#facc15" rotate={8} />
      </>}
    </>
  );
};

/** Little round table with a glass cookie jar. open 0..1 lifts the lid. */
const CookieJar: React.FC<{ x?: number; open?: number }> = ({ x = 880, open = 0 }) => {
  const top = GROUND - 300;
  return (
    <svg width={1080} height={1920} style={FULL}>
      <rect x={x - 12} y={top} width={24} height={GROUND - top - 10} fill="#92400e" />
      <ellipse cx={x} cy={GROUND - 10} rx={70} ry={14} fill="#92400e" />
      <ellipse cx={x} cy={top} rx={120} ry={22} fill="#b45309" stroke="#78350f" strokeWidth={5} />
      <path d={`M${x - 80} ${top - 10} Q${x - 92} ${top - 200} ${x - 60} ${top - 210} H${x + 60} Q${x + 92} ${top - 200} ${x + 80} ${top - 10} Z`} fill="#e0f2fe" fillOpacity={0.75} stroke="#7dd3fc" strokeWidth={6} />
      {[[x - 40, top - 50], [x + 30, top - 60], [x - 10, top - 110], [x + 40, top - 140], [x - 45, top - 150]].map(([cx, cy], i) => (
        <g key={i}><circle cx={cx} cy={cy} r={30} fill="#d97706" stroke="#92400e" strokeWidth={4} /><circle cx={cx - 8} cy={cy - 6} r={5} fill="#451a03" /><circle cx={cx + 9} cy={cy + 5} r={5} fill="#451a03" /></g>
      ))}
      <g transform={`translate(${open * 60} ${-open * 110}) rotate(${open * 24} ${x} ${top - 214})`}>
        <rect x={x - 70} y={top - 232} width={140} height={26} rx={10} fill="#f472b6" stroke="#be185d" strokeWidth={5} />
        <circle cx={x} cy={top - 244} r={16} fill="#f472b6" stroke="#be185d" strokeWidth={5} />
      </g>
    </svg>
  );
};

/** The whole room. */
const House: React.FC<{ rugLift?: number; sofa?: boolean; pillowUp?: number; jar?: boolean; jarOpen?: number; jarX?: number; dim?: number }> =
  ({ rugLift = 0, sofa = true, pillowUp = 0, jar = false, jarOpen = 0, jarX, dim = 0 }) => (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #fde7c8 0%, #f6c99a 100%)" }} />
      <svg width={1080} height={1920} style={FULL}>
        {Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => (
          <path key={`${r}-${c}`} d={`M${60 + c * 190 + (r % 2) * 95} ${270 + r * 150} q 14 -22 28 0 q -14 22 -28 0`} fill="#f0b37a" opacity={0.7} />
        )))}
      </svg>
      <MoonWindow />
      <Shelf />
      <Lamp />
      <svg width={1080} height={1920} style={FULL}>
        <rect x={0} y={GROUND - 40} width={1080} height={700} fill="#c48a55" />
        {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={GROUND - 40 + i * 80} x2={1080} y2={GROUND - 40 + i * 80} stroke="#a16207" strokeWidth={4} opacity={0.6} />)}
        <rect x={0} y={GROUND - 52} width={1080} height={16} fill="#92400e" />
      </svg>
      <Rug lift={rugLift} />
      {sofa && <Sofa pillowUp={pillowUp} />}
      {jar && <CookieJar open={jarOpen} x={jarX} />}
      {dim > 0 && <AbsoluteFill style={{ background: "#312e81", opacity: dim * 0.2 }} />}
    </>
  );

/** The pancake storybook. open = shown as an open book with pages; blur = the words look fuzzy (no glasses). */
const StoryBook: React.FC<{ x: number; y: number; w?: number; open?: boolean; blur?: boolean; at?: number; rotate?: number }> = ({ x, y, w = 300, open, blur, at, rotate = 0 }) => {
  const k = w / 300;
  const inner = open ? (
    <svg width={w * 2} height={w * 1.3} viewBox="0 0 600 390" style={{ overflow: "visible", display: "block" }}>
      <path d="M10 30 Q150 0 300 30 Q450 0 590 30 V370 Q450 340 300 370 Q150 340 10 370 Z" fill="#b91c1c" />
      <path d="M24 34 Q150 10 296 40 V356 Q150 330 24 352 Z" fill="#fffbeb" stroke="#e7e5e4" strokeWidth={4} />
      <path d="M304 40 Q450 10 576 34 V352 Q450 330 304 356 Z" fill="#fffbeb" stroke="#e7e5e4" strokeWidth={4} />
      <g transform="translate(80 90) scale(1.5)"><Glyph name="pancakes" size={100} /></g>
      <g style={{ filter: blur ? "blur(7px)" : undefined }}>
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M336 ${90 + i * 42} H${540 - (i % 3) * 40}`} stroke="#334155" strokeWidth={14} strokeLinecap="round" strokeDasharray="34 14" />)}
      </g>
    </svg>
  ) : (
    <svg width={w} height={w * 1.25} viewBox="0 0 300 375" style={{ overflow: "visible", display: "block" }}>
      <rect x={6} y={10} width={288} height={360} rx={18} fill="#7f1d1d" />
      <rect x={0} y={0} width={280} height={360} rx={18} fill="#dc2626" stroke="#7f1d1d" strokeWidth={6} />
      <rect x={18} y={12} width={18} height={336} rx={6} fill="#b91c1c" />
      <rect x={56} y={40} width={196} height={190} rx={20} fill="#fef3c7" />
      <g transform="translate(64 44) scale(1.8)"><Glyph name="pancakes" size={100} /></g>
      {[0, 1].map((i) => <rect key={i} x={70} y={262 + i * 36} width={170 - i * 50} height={16} rx={8} fill="#fde68a" />)}
    </svg>
  );
  return (
    <Pop at={at ?? -100} from="scale">
      <div style={{ position: "absolute", left: x - (open ? w : w / 2) , top: y - (open ? w * 0.65 : w * 0.625), transform: `rotate(${rotate}deg)` }}>{inner}</div>
    </Pop>
  );
};

/* ---------- characters ---------- */

const TULA = { x: 810, size: 0.86 };
/** The usual line-up: Pip and Bobo by the sofa, Tula on the right. */
const Friends: React.FC<{ pip?: Who; bobo?: Who; tula?: Who | false }> = ({ pip = {}, bobo = {}, tula = {} }) => (
  <>
    <Character id="pip" x={200} y={GROUND} size={0.72} mood="happy" look={[1, -0.2]} {...pip} />
    <Character id="bobo" x={450} y={GROUND} size={0.9} mood="happy" look={[1, -0.1]} {...bobo} />
    {tula && <Character id="tula" x={TULA.x} y={GROUND} size={TULA.size} mood="happy" face="left" look={[-1, -0.1]} specs="head" {...tula} />}
  </>
);

// The opening picture (also the last line, for a seamless loop): Tula in her room, glasses up on her head.
const OPEN = { x: 520, size: 1.0 };
const Opening: React.FC<{ mood?: Mood; lookAtYou?: boolean }> = ({ mood = "worried", lookAtYou }) => {
  const f = useCurrentFrame();
  const glance = Math.sin(f / 22);
  return (
    <>
      <House sofa />
      <Character id="tula" x={OPEN.x} y={GROUND} size={OPEN.size} mood={mood} pose={lookAtYou ? "open" : "shrug"} specs="head" look={lookAtYou ? [0, 0.3] : [glance, 0.4]} />
    </>
  );
};

// 0  HOOK (Question): "Tula lost her reading glasses. Can YOU spot them?"
const S0 = () => {
  const { at } = useLine();
  const [gx, gy] = headSpecs(OPEN.x, OPEN.size);
  return (
    <>
      <Opening />
      <Bubble x={250} y={560} thought tail="down-right" at={at("glasses")}><span style={{ display: "flex", alignItems: "center", gap: 6 }}><Glyph name="glasses" size={120} color="#dc2626" /><span style={{ fontSize: 96 }}>?</span></span></Bubble>
      <Txt x={540} y={300} size={72} bg="#7c3aed" rotate={-3} at={at("spot")}>Can YOU spot them?</Txt>
      <Sparkles x={gx} y={gy} at={at("spot")} spread={70} count={5} />
    </>
  );
};

// 1  "Story night! Pip and Bobo snuggled up at Tula's cozy house."
const S1 = () => {
  const { at } = useLine();
  return (
    <>
      <House />
      <Friends pip={{ at: at("pip") - 4, mood: "excited", jump: at("pip"), holding: "pillow", pose: "hold" }} bobo={{ at: at("bobo") - 4, mood: "excited", jump: at("bobo") }} tula={{ mood: "happy", look: [-1, 0] }} />
      <Txt x={540} y={320} size={104} bg="#4338ca" rotate={-3} at={at("story")}>Story night!</Txt>
      <Hearts x={330} y={760} at={at("snuggled")} count={5} />
      <Txt x={780} y={470} size={76} bg="#b45309" rotate={5} at={at("cozy")}>So cozy!</Txt>
    </>
  );
};

// 2  Pip: "Read the pancake story, Tula! Please, please!"
const S2 = () => {
  const { at, frame } = useLine();
  const p1 = at("please", 1), p2 = at("please", 2);
  return (
    <>
      <House />
      <Character id="pip" x={260} y={GROUND} size={0.8} mood="excited" pose={frame >= p1 ? "cheer" : "point"} look={[1, -0.3]} jump={p2} />
      <Character id="tula" x={TULA.x} y={GROUND} size={TULA.size} mood="happy" face="left" look={[-1, 0.1]} specs="head" />
      <StoryBook x={540} y={760} w={260} at={at("pancake")} rotate={-6} />
      <Show at={p1}><Shake at={p1} dur={14} amount={8}><Txt x={250} y={330} size={92} color="#db2777" stroke rotate={-8}>Please!</Txt></Shake></Show>
      <Show at={p2}><Shake at={p2} dur={14} amount={8}><Txt x={810} y={330} size={92} color="#db2777" stroke rotate={8}>Please!</Txt></Shake></Show>
    </>
  );
};

// 3  Tula: "Oh dear. I can't read without my glasses!"  (the words look all fuzzy)
const S3 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <House />
      <Character id="tula" x={760} y={GROUND} size={0.9} mood={frame >= at("read") ? "worried" : "surprised"} pose="hold" face="left" look={[-1, 0.4]} specs="head" />
      <StoryBook x={400} y={800} w={230} open blur rotate={-4} />
      <Txt x={300} y={330} size={96} bg="#f97316" rotate={-4} at={at("oh")}>Oh dear!</Txt>
      <Txt x={400} y={1080} size={80} bg="#64748b" at={at("read")}>All fuzzy!</Txt>
      <Bubble x={820} y={420} thought tail="down-left" size={72} at={at("glasses")}><Glyph name="glasses" size={130} color="#dc2626" /></Bubble>
    </>
  );
};

// 4  Bobo: "We can help you look!"
const S4 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <House />
      <Friends pip={{ mood: "excited", jump: at("look"), look: [1, -0.4] }} bobo={{ mood: "excited", pose: "cheer", look: [1, -0.1] }} tula={{ mood: "surprised" }} />
      <Txt x={420} y={320} size={96} bg="#c08457" rotate={-4} at={at("help")}>We can help!</Txt>
      <Pop at={at("look")}><Icon name="search" x={620} y={600} size={190} color="#0ea5e9" rotate={-10} /></Pop>
      <Sparkles x={450} y={760} at={sec(0.05)} spread={140} />
    </>
  );
};

// 5  Tula: "No, thank you. I can find them myself."
const S5 = () => {
  const { at, frame } = useLine();
  const self = frame >= at("myself");
  return (
    <>
      <House />
      <Friends pip={{ mood: self ? "surprised" : "happy" }} bobo={{ mood: self ? "surprised" : "happy", pose: "idle" }}
        tula={{ mood: self ? "happy" : "neutral", pose: frame >= at("find") ? "point" : "open", look: [-1, -0.2] }} />
      <Txt x={540} y={320} size={88} bg="#16a34a" rotate={-3} at={at("thank")}>No, thank you</Txt>
      <Txt x={760} y={500} size={100} color="#15803d" stroke rotate={5} at={at("myself")}>By myself!</Txt>
    </>
  );
};

/** Slow-motion snail trail text: letters appear one by one. */
const Slowly: React.FC<{ x: number; y: number; at: number; color?: string; out?: number }> = ({ x, y, at, color = "#0d9488", out = Infinity }) => {
  const f = useCurrentFrame();
  if (f >= out) return null;
  const word = "slowly...";
  const n = Math.max(0, Math.min(word.length, Math.floor((f - at) / 4)));
  if (f < at) return null;
  return <Txt x={x} y={y} size={92} color={color} stroke>{word.slice(0, n).padEnd(word.length, " ")}</Txt>;
};

// 6  "Tula looked under the rug. Slowly, slowly... No glasses."
const S6 = () => {
  const { at, frame } = useLine();
  const lift = ease(frame, at("rug"), 20) * (1 - ease(frame, at("no") + 20, 16));
  const s1 = at("slowly", 1), no = at("no");
  const walk = Math.min(1, Math.max(0, (frame - at("looked")) / Math.max(1, s1 - at("looked"))));
  return (
    <>
      <House rugLift={lift} />
      <Character id="pip" x={180} y={GROUND} size={0.66} mood="happy" look={[1, 0.2]} />
      <Character id="tula" x={560 + walk * 60} y={GROUND} size={0.86} mood={frame >= no ? "sad" : "thinking"} pose="hold" walk={walk > 0 && walk < 1} look={[1, 0.9]} specs="head" />
      <Slowly x={540} y={330} at={s1} />
      <Txt x={540} y={500} size={84} bg="#64748b" at={no}>No glasses</Txt>
      {frame >= no && <Mark kind="cross" x={880} y={960} size={130} at={no} />}
    </>
  );
};

// 7  "She peeked in the cookie jar. Slowly, slowly... No glasses!"
const S7 = () => {
  const { at, frame } = useLine();
  const open = ease(frame, at("peeked"), 26) * (1 - ease(frame, at("no") + 24, 16));
  const no = at("no");
  return (
    <>
      <House jar jarOpen={open} />
      <Character id="bobo" x={190} y={GROUND} size={0.82} mood="happy" look={[1, 0]} />
      <Character id="tula" x={560} y={GROUND} size={0.86} mood={frame >= no ? "sad" : "thinking"} pose="point" look={[1, -0.4]} specs="head" />
      <Txt x={540} y={300} size={80} bg="#d97706" rotate={-3} at={at("cookie")}>Cookie jar</Txt>
      <Slowly x={420} y={460} at={at("slowly", 1)} out={no} />
      <Show at={no}><Pop at={no}><Icon name="cookie" x={880} y={640} size={130} color="#d97706" rotate={12} /></Pop></Show>
      {frame >= no && <Mark kind="cross" x={700} y={760} size={150} at={no} />}
      <Txt x={400} y={460} size={84} bg="#64748b" at={no}>No glasses!</Txt>
    </>
  );
};

// 8  "Pip yawned. Bobo got sleepy. It was almost bedtime!"
const S8 = () => {
  const { at, frame } = useLine();
  const yawn = at("yawned"), sleepy = at("sleepy"), bed = at("bedtime");
  return (
    <>
      <House dim={ease(frame, at("almost"), 40)} />
      <Friends pip={{ mood: frame >= yawn ? "sleepy" : "neutral", pose: frame >= yawn && frame < sleepy ? "cover" : "hold", holding: "pillow", look: [0, 0.3] }}
        bobo={{ mood: frame >= sleepy ? "sleepy" : "neutral", pose: "idle", look: [0, 0.3] }}
        tula={{ mood: "thinking", look: [-0.4, 0.9], pose: "hold" }} />
      <Show at={yawn}><Txt x={220} y={500} size={88} color="#7c3aed" stroke rotate={-6}>Yaaawn!</Txt></Show>
      <Show at={sleepy}><Float amp={14} speed={1.3}><Txt x={560} y={560} size={100} color="#64748b" stroke rotate={6}>Zzz...</Txt></Float></Show>
      <Txt x={540} y={320} size={96} bg="#312e81" at={bed}>Almost bedtime!</Txt>
      <Pop at={bed}><Icon name="moon" x={900} y={520} size={130} color="#facc15" /></Pop>
    </>
  );
};

// 9  Tula: "Hmm... I think I need help. Will you help me look?"  (the turn)
const S9 = () => {
  const { at, frame } = useLine();
  const ask = at("will");
  return (
    <>
      <House />
      <Friends pip={{ mood: frame >= ask ? "excited" : "sleepy", jump: at("look"), look: [1, -0.3] }} bobo={{ mood: frame >= ask ? "excited" : "sleepy", jump: at("look") + 6, look: [1, -0.2] }}
        tula={{ mood: frame >= ask ? "happy" : "thinking", pose: frame >= ask ? "open" : "think", look: frame >= ask ? [-1, -0.1] : [-0.3, -0.8] }} />
      <Bubble x={700} y={560} thought tail="down-right" size={80} at={at("hmm")} out={at("need")}>Hmm...</Bubble>
      <Txt x={680} y={560} size={88} bg="#0d9488" rotate={3} at={at("need")}>I need help</Txt>
      <Txt x={360} y={310} size={96} bg="#db2777" rotate={-4} at={ask}>Help me?</Txt>
      <Hearts x={330} y={800} at={at("look")} count={5} />
    </>
  );
};

// 10  "Bobo checked under the pillows. Pip looked up... and gasped!"
const S10 = () => {
  const { at, frame } = useLine();
  const up = at("up"), gasp = at("gasped");
  const pil = ease(frame, at("checked"), 20);
  const [gx, gy] = headSpecs(TULA.x, TULA.size);
  return (
    <>
      <House pillowUp={pil} />
      <Character id="bobo" x={230} y={GROUND} size={0.86} mood="thinking" pose="cheer" look={[-0.2, -0.9]} />
      <Character id="pip" x={530} y={GROUND} size={0.7} mood={frame >= gasp ? "surprised" : "neutral"} face="right" look={frame >= up ? [1, -1] : [-1, 0.3]} jump={gasp} />
      <Character id="tula" x={TULA.x} y={GROUND} size={TULA.size} mood="neutral" face="left" look={[-0.5, 0.5]} specs="head" />
      <Arrow from={[580, 800]} to={[gx - 80, gy + 10]} at={up} color="#db2777" width={12} dashed bend={-0.2} />
      <Show at={gasp}><Shake at={gasp} dur={20} amount={10}><Txt x={560} y={330} size={120} color="#db2777" stroke rotate={-5}>GASP!</Txt></Shake></Show>
      <Sparkles x={gx} y={gy} at={gasp} spread={90} />
    </>
  );
};

// 11  Pip: "Tula! Your glasses are on top of your head!"  (closer on Tula)
const S11 = () => {
  const { at, frame } = useLine();
  const tx = 700, ts = 1.12;
  const [gx, gy] = headSpecs(tx, ts);
  return (
    <>
      <House sofa={false} />
      <Character id="pip" x={240} y={GROUND} size={0.82} mood="excited" pose="point" look={[1, -0.9]} jump={at("head")} />
      <Character id="tula" x={tx} y={GROUND} size={ts} mood={frame >= at("glasses") ? "surprised" : "neutral"} face="left" look={[-1, 0]} specs="head" />
      <Arrow from={[380, 470]} to={[gx - 95, gy - 10]} at={at("top")} color="#db2777" width={14} bend={-0.25} />
      <Sparkles x={gx} y={gy} at={at("glasses")} spread={110} count={8} />
      <Txt x={360} y={330} size={100} bg="#db2777" rotate={-4} at={at("top")}>On her head!</Txt>
    </>
  );
};

// 12  Tula: "Oh my! I can't see the top of my head! Ha ha!"
const S12 = () => {
  const { at, frame } = useLine();
  const ha1 = at("ha", 1), ha2 = at("ha", 2);
  const laughing = frame >= ha1;
  return (
    <>
      <House />
      <Friends pip={{ mood: laughing ? "excited" : "happy", look: [1, -0.3], jump: ha2 }} bobo={{ mood: laughing ? "excited" : "happy", look: [1, -0.2], jump: ha2 + 6 }}
        tula={{ mood: laughing ? "excited" : frame >= at("see") ? "thinking" : "surprised", look: laughing ? [-0.6, 0] : frame >= at("top") ? [0, -1] : [-1, 0], pose: laughing ? "cheer" : "open", jump: ha1 }} />
      <Txt x={540} y={320} size={96} bg="#16a34a" rotate={-3} at={at("oh")}>Oh my!</Txt>
      <Show at={ha1}><Shake at={ha1} dur={16} amount={8}><Txt x={700} y={500} size={100} color="#16a34a" stroke rotate={6}>HA HA!</Txt></Shake></Show>
      <Hearts x={540} y={800} at={ha2} count={5} />
    </>
  );
};

// 13  "Glasses on, Tula read the pancake story. Everyone giggled."
const S13 = () => {
  const { at, frame, sec } = useLine();
  const on = at("on");
  const g = at("giggled");
  return (
    <>
      <House />
      <Friends pip={{ mood: frame >= g ? "excited" : "happy", look: [1, 0.1], jump: g, holding: "pillow", pose: "hold" }} bobo={{ mood: frame >= g ? "excited" : "happy", look: [1, 0.1], jump: g + 8 }}
        tula={{ x: 830, specs: frame >= on ? "eyes" : "head", mood: "happy", pose: "hold", look: [-0.6, 0.6] }} />
      <StoryBook x={720} y={1020} w={160} open rotate={-3} />
      <Sparkles x={830} y={GROUND - 440} at={on} spread={80} />
      <Txt x={560} y={320} size={92} bg="#dc2626" rotate={-3} at={at("pancake")}>Pancake story!</Txt>
      <Show at={g}><Shake at={g} dur={14} amount={8}><Txt x={330} y={540} size={88} color="#db2777" stroke rotate={-8}>hee hee!</Txt></Shake></Show>
      <Show at={g + sec(0.3)}><Txt x={760} y={540} size={88} color="#7c3aed" stroke rotate={8}>ha ha!</Txt></Show>
    </>
  );
};

// 14  The lesson: "Friends can see what you can't. It's okay to ask for help!"
const S14 = () => {
  const { at } = useLine();
  return (
    <>
      <House />
      <Friends pip={{ mood: "excited", pose: "cheer", look: [0, 0.2], jump: at("ask") }} bobo={{ mood: "happy", pose: "cheer", look: [0, 0.2] }}
        tula={{ specs: "eyes", mood: "happy", pose: "open", look: [0, 0.2], jump: at("help") }} />
      <Txt x={540} y={320} size={88} bg="#ec4899" at={at("friends")}>Friends can see!</Txt>
      <Txt x={540} y={470} size={112} color="#0d9488" stroke at={at("ask")}>ASK FOR HELP!</Txt>
      <Hearts x={540} y={800} at={at("help")} count={6} />
    </>
  );
};

// 15  Question to the viewer, back at the opening picture (loops into "Tula lost her reading glasses...").
const S15 = () => {
  const { at } = useLine();
  return (
    <>
      <Opening mood="happy" lookAtYou />
      <Txt x={540} y={320} size={104} bg="#7c3aed" rotate={-3} at={at("you")}>And YOU?</Txt>
      <Bubble x={250} y={560} thought tail="down-right" at={at("help")}><Glyph name="heart" size={120} color="#f43f5e" /></Bubble>
    </>
  );
};

export default episode({
  id: "e11",
  timing,
  world: "story",
  accent: "#0d9488",
  flags: { progress: true, chapters: true },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
  chapters: [{ from: 0, title: "Story night" }, { from: 6, title: "The search" }, { from: 9, title: "Help, please!" }, { from: 14, title: "The lesson" }],
});
