// e12: Pip and the Shiny Stone  (solving fights kindly: Pip and Fizz grab the same shiny stone by the pond and neither
// will let go. Then Pip sees their two grumpy faces in the water, they both giggle, Pip takes a slow breath and says
// "Let's talk." They find out they both love how it sparkles like a star, so they make it OUR star, on top of a pebble tower.)
// Place: the pebbly shore of the pond on a sunny morning (new: water band behind, sandy shore, plus a close "reflection" bank).
// Hook: Surprise. Style: storybook pastel. Music: gentle.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import timing from "../timing/e12.json";
import {
  episode, useLine, Sky, Tree, Bush, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts,
  Move, Shake, Show, Pop, ease, GROUND,
} from "../kit";
import type { Mood, Pose } from "../kit";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
type Who = Partial<{ x: number; size: number; mood: Mood; pose: Pose; look: [number, number]; face: "left" | "right"; holding: string; walk: boolean; jump: number; at: number }>;
const GEM = "#67e8f9";

/* ---------- the shiny stone ---------- */

/** The shiny stone, with a twinkle that never stops and an optional warm glow (0..1). */
const Gem: React.FC<{ x: number; y: number; size?: number; at?: number; glow?: number; rotate?: number }> = ({ x, y, size = 150, at, glow = 0, rotate = 0 }) => {
  const f = useCurrentFrame();
  const shown = at === undefined || f >= at;
  const tw = 0.45 + 0.55 * Math.abs(Math.sin(f / 11));
  return (
    <>
      {glow > 0 && <div style={{ position: "absolute", left: x - size * 1.5, top: y - size * 1.5, width: size * 3, height: size * 3, borderRadius: "50%", opacity: glow,
        background: "radial-gradient(circle, #fef9c3ee 0%, #a5f3fc88 32%, #a5f3fc22 55%, transparent 70%)" }} />}
      <Icon name="gem" x={x} y={y} size={size} color={GEM} at={at} rotate={rotate} />
      {shown && <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 40 40" style={{ position: "absolute", left: x - size * 0.42, top: y - size * 0.5, transform: `scale(${tw}) rotate(${f * 1.5}deg)` }}>
        <path d="M20 0 L23 17 L40 20 L23 23 L20 40 L17 23 L0 20 L17 17 Z" fill="white" />
      </svg>}
    </>
  );
};

/* ---------- places ---------- */

const PEBBLES: [number, number, number, string][] = [
  [120, 1290, 38, "#cbd5e1"], [260, 1330, 30, "#fca5a5"], [430, 1300, 26, "#93c5fd"], [610, 1345, 34, "#e2e8f0"], [760, 1295, 28, "#fcd34d"],
  [900, 1335, 36, "#c4b5fd"], [1010, 1290, 26, "#cbd5e1"], [60, 1360, 28, "#fdba74"], [350, 1370, 24, "#e2e8f0"], [530, 1280, 22, "#fbcfe8"],
  [840, 1370, 26, "#93c5fd"], [180, 1240, 20, "#94a3b8"], [960, 1240, 22, "#fca5a5"],
];

/** The pond on a sunny morning: water band behind, sandy pebbly shore in front (feet on GROUND). */
const Shore: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sky time="day" />
      <svg width={1080} height={1920} style={FULL}>
        <path d="M-50 1050 Q220 900 500 1010 Q780 900 1130 1020 V1100 H-50 Z" fill="#86efac" />
        <path d="M-50 1060 Q300 1010 600 1050 Q860 1010 1130 1050 V1110 H-50 Z" fill="#4ade80" />
      </svg>
      <Tree x={130} y={1070} scale={0.62} />
      <Tree x={930} y={1060} scale={0.55} kind="blossom" />
      <Bush x={720} y={1075} scale={0.5} />
      <svg width={1080} height={1920} style={FULL}>
        <defs><linearGradient id="e12water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7dd3fc" /><stop offset="1" stopColor="#38bdf8" /></linearGradient></defs>
        <path d="M-50 1068 Q540 1040 1130 1068 V1240 H-50 Z" fill="url(#e12water)" />
        {[0, 1, 2, 3, 4].map((i) => { const x = ((i * 233 + f * 0.6) % 1180) - 50; return <path key={i} d={`M${x} ${1110 + (i % 3) * 32} q 30 -8 60 0`} stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />; })}
        {[[300, 1150], [820, 1130]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={46} ry={14} fill="#22c55e" /><path d={`M${x} ${y} L${x + 40} ${y - 6} L${x + 38} ${y + 8} Z`} fill="url(#e12water)" />{i === 0 && <g><circle cx={x - 10} cy={y - 10} r={12} fill="#f9a8d4" /><circle cx={x - 10} cy={y - 10} r={5} fill="#facc15" /></g>}</g>)}
        {/* reeds at the edges */}
        {[[24, 0], [56, 1], [1040, 2], [1010, 3]].map(([x, i]) => <g key={i}><path d={`M${x} 1240 Q${x + 6} 1120 ${x + (i % 2 ? -8 : 10)} 1060`} stroke="#16a34a" strokeWidth={8} fill="none" strokeLinecap="round" /><rect x={x + (i % 2 ? -16 : 2)} y={1056 + (i % 2) * 20} width={16} height={56} rx={8} fill="#92400e" /></g>)}
        {/* sun glints on the water */}
        {[[480, 1095], [640, 1180], [190, 1200]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 14} L${x + 4} ${y - 4} L${x + 14} ${y} L${x + 4} ${y + 4} L${x} ${y + 14} L${x - 4} ${y + 4} L${x - 14} ${y} L${x - 4} ${y - 4} Z`} fill="white" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 14 + i * 2))} />)}
        {/* sandy shore */}
        <path d="M-50 1232 Q540 1200 1130 1232 V1920 H-50 Z" fill="#fde68a" />
        <path d="M-50 1232 Q540 1200 1130 1232 V1250 Q540 1222 -50 1250 Z" fill="#fcd34d" opacity={0.6} />
        {PEBBLES.map(([x, y, r, c], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.6} fill={c} stroke="#64748b" strokeOpacity={0.35} strokeWidth={3} /><ellipse cx={x - r * 0.3} cy={y - r * 0.2} rx={r * 0.35} ry={r * 0.15} fill="white" opacity={0.6} /></g>)}
      </svg>
    </>
  );
};

/** Close-up on the edge of the bank: Pip and Fizz stand at BANK, the still water in front shows their reflection. */
const BANK = 820;
const Bank: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const wob = Math.sin(f / 9) * 1.6;
  return (
    <>
      <Sky time="day" clouds={2} />
      <svg width={1080} height={1920} style={FULL}>
        <path d="M-50 640 Q260 550 560 625 Q820 560 1130 630 V880 H-50 Z" fill="#86efac" />
        <path d="M-50 680 Q540 640 1130 690 V880 H-50 Z" fill="#4ade80" />
        <path d={`M-50 ${BANK - 60} Q540 ${BANK - 90} 1130 ${BANK - 60} V${BANK + 30} H-50 Z`} fill="#fde68a" />
      </svg>
      <Tree x={90} y={720} scale={0.7} />
      <Tree x={990} y={710} scale={0.6} kind="blossom" />
      {/* the water */}
      <svg width={1080} height={1920} style={FULL}>
        <defs><linearGradient id="e12bank" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bae6fd" /><stop offset="1" stopColor="#38bdf8" /></linearGradient></defs>
        <rect x={-10} y={BANK + 10} width={1100} height={1920 - BANK} fill="url(#e12bank)" />
      </svg>
      {/* the reflection: the same picture, flipped at the water line */}
      <div style={{ ...FULL, clipPath: `inset(${BANK + 12}px 0 0 0)` }}>
        <div style={{ ...FULL, transformOrigin: `540px ${BANK + 12}px`, transform: `scaleY(-1) skewX(${wob}deg)`, opacity: 0.78 }}>{children}</div>
      </div>
      <svg width={1080} height={1920} style={FULL}>
        <rect x={-10} y={BANK + 10} width={1100} height={1920 - BANK} fill="#7dd3fc" opacity={0.18} />
        {[0, 1, 2, 3].map((i) => { const t = ((f / 90 + i / 4) % 1); return <ellipse key={i} cx={540} cy={BANK + 300} rx={80 + t * 420} ry={10 + t * 60} fill="none" stroke="white" strokeWidth={4} opacity={(1 - t) * 0.45} />; })}
        {/* the sandy lip they stand on */}
        <path d={`M-50 ${BANK - 14} Q540 ${BANK - 30} 1130 ${BANK - 14} V${BANK + 16} Q540 ${BANK + 4} -50 ${BANK + 16} Z`} fill="#fcd34d" />
        {[[160, 0], [420, 1], [700, 2], [930, 3]].map(([x, i]) => <ellipse key={i} cx={x} cy={BANK + 4} rx={22} ry={11} fill={["#cbd5e1", "#fca5a5", "#93c5fd", "#c4b5fd"][i]} stroke="#64748b" strokeOpacity={0.35} strokeWidth={3} />)}
      </svg>
      {children}
    </>
  );
};

/* ---------- characters ---------- */

/** Both reaching for the same stone. Hands meet at x=540 (hand of a "point" arm ≈ x ± 104*2.6*size, y ≈ feet - 258*size). */
const Pair: React.FC<{ y?: number; size?: number; pip?: Who; fizz?: Who; tug?: number; gemAt?: number; glow?: number }> = ({ y = GROUND, size = 0.9, pip = {}, fizz = {}, tug = 0, gemAt, glow }) => {
  const reach = 104 * 2.6 * size;
  return (
    <>
      <Character id="pip" x={540 - reach + tug} y={y} size={size} mood="surprised" pose="point" look={[1, 0.3]} {...pip} />
      <Character id="fizz" x={540 + reach + tug} y={y} size={size} mood="surprised" pose="point" face="left" look={[-1, 0.3]} {...fizz} />
      <Gem x={540 + tug} y={y - 258 * size - 6} size={170 * size / 0.9} at={gemAt} glow={glow} />
    </>
  );
};

// The opening picture (also the last line, for a seamless loop).
const Opening: React.FC<{ happy?: boolean; at?: number }> = ({ happy, at }) => {
  const f = useCurrentFrame();
  const shiver = happy ? 0 : Math.sin(f / 3) * 4;
  return (
    <>
      <Shore />
      <Pair tug={shiver} gemAt={at} glow={0.5}
        pip={happy ? { mood: "happy", look: [0.3, 0.4] } : {}}
        fizz={happy ? { mood: "happy", look: [-0.3, 0.4] } : {}} />
      <Sparkles x={540} y={980} at={at ?? 0} spread={150} color="#a5f3fc" />
    </>
  );
};

// 0  HOOK (Surprise): "Two paws grabbed the same shiny stone at once!"
const S0 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Opening at={sec(0.05)} />
      <Show at={at("grabbed")}><Shake at={at("grabbed")} dur={18} amount={10}><Txt x={540} y={330} size={130} color="#0891b2" stroke rotate={-5}>GRAB!</Txt></Shake></Show>
      <Txt x={540} y={500} size={84} bg="#db2777" rotate={3} at={at("once")}>Same stone!</Txt>
    </>
  );
};

// 1  "One sunny morning, Pip and Fizz hunted for pebbles by the pond."
const S1 = () => {
  const { at, frame } = useLine();
  const walk = frame < at("hunted") + 30;
  return (
    <>
      <Shore />
      <Move at={at("pip") - 20} dur={50} by={[120, 0]}>
        <Character id="pip" x={180} y={GROUND} size={0.85} mood="happy" pose="hold" holding="basket" walk={walk} look={[0.4, 0.8]} />
      </Move>
      <Move at={at("fizz") - 20} dur={50} by={[-120, 0]}>
        <Character id="fizz" x={900} y={GROUND} size={0.85} mood="excited" face="left" walk={walk} look={[-0.3, 0.9]} />
      </Move>
      <Txt x={540} y={330} size={96} bg="#0ea5e9" rotate={-3} at={at("pebbles")}>Pebble hunt!</Txt>
      {[[400, 1300, "#fca5a5"], [560, 1320, "#93c5fd"], [700, 1290, "#c4b5fd"]].map(([x, y, c], i) => (
        <Pop key={i} at={at("pebbles") + i * 6} from="scale"><Icon name="pebble" x={x as number} y={y as number} size={80} color={c as string} /></Pop>
      ))}
      <Sparkles x={885} y={285} at={at("sunny")} spread={130} />
    </>
  );
};

// 2  Pip: "I saw it first! It's mine!"  (close on Pip)
const S2 = () => {
  const { at, frame } = useLine();
  const s = 1.1, px = 360;
  const mine = at("mine");
  return (
    <>
      <Shore />
      <Character id="pip" x={px} y={GROUND} size={s} mood={frame >= mine ? "angry" : "excited"} pose="point" look={[1, 0.1]} jump={at("first")} />
      <Gem x={px + 104 * 2.6 * s} y={GROUND - 258 * s - 6} size={170} glow={0.4} />
      <Show at={mine}><Shake at={mine} dur={16} amount={9}><Txt x={330} y={330} size={130} color="#db2777" stroke rotate={-6}>MINE!</Txt></Shake></Show>
      <Txt x={760} y={520} size={80} bg="#ec4899" rotate={4} at={at("first")}>I saw it!</Txt>
    </>
  );
};

// 3  Fizz: "No, I saw it first! It's mine!"  (close on Fizz)
const S3 = () => {
  const { at, frame } = useLine();
  const s = 1.1, fx = 720;
  const mine = at("mine");
  return (
    <>
      <Shore />
      <Character id="fizz" x={fx} y={GROUND} size={s} mood={frame >= at("saw") ? "angry" : "surprised"} pose="point" face="left" look={[-1, 0.1]} jump={at("no")} />
      <Gem x={fx - 104 * 2.6 * s} y={GROUND - 258 * s - 6} size={170} glow={0.4} />
      <Txt x={300} y={520} size={96} bg="#ea580c" rotate={-4} at={at("no")}>No!</Txt>
      <Show at={mine}><Shake at={mine} dur={16} amount={9}><Txt x={740} y={330} size={130} color="#ea580c" stroke rotate={6}>MINE!</Txt></Shake></Show>
    </>
  );
};

// 4  "Pip held on. Fizz held on. Nobody would let go!"  (a little tug-of-war wobble)
const S4 = () => {
  const { at, frame } = useLine();
  const h1 = at("held", 1), h2 = at("held", 2), nob = at("nobody");
  const tug = frame < h1 ? 0 : frame < h2 ? -16 * ease(frame, h1, 10) : frame < nob ? -16 + 32 * ease(frame, h2, 10) : Math.sin(frame / 4) * 14;
  return (
    <>
      <Shore />
      <Pair tug={tug} glow={0.3}
        pip={{ mood: frame >= h1 ? "angry" : "worried" }}
        fizz={{ mood: frame >= h2 ? "angry" : "worried" }} />
      <Txt x={270} y={480} size={80} bg="#ec4899" rotate={-5} at={h1}>Hold on!</Txt>
      <Txt x={810} y={480} size={80} bg="#ea580c" rotate={5} at={h2}>Hold on!</Txt>
      <Show at={nob}><Shake at={nob} dur={30} amount={7}><Txt x={540} y={330} size={100} color="#7c3aed" stroke>Nobody let go!</Txt></Shake></Show>
    </>
  );
};

/** Pip and Fizz on the bank, still both holding the stone. */
const BankPair: React.FC<{ pip?: Who; fizz?: Who }> = ({ pip, fizz }) => <Pair y={BANK} size={0.72} pip={pip} fizz={fizz} />;

// 5  "Then Pip looked down at the water. Two grumpy faces looked back!"
const S5 = () => {
  const { at, frame } = useLine();
  const down = frame >= at("down");
  return (
    <>
      <Bank>
        <BankPair pip={{ mood: "angry", look: down ? [0.2, 1] : [1, 0.2] }} fizz={{ mood: "angry", look: frame >= at("water") ? [-0.2, 1] : [-1, 0.2] }} />
      </Bank>
      <Txt x={540} y={190} size={88} bg="#475569" at={at("grumpy")}>Two grumpy faces!</Txt>
      <Sparkles x={540} y={1050} at={at("faces")} spread={300} color="#e0f2fe" count={6} />
    </>
  );
};

// 6  Pip: "Oh! Is that what we look like?"
const S6 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Bank>
        <BankPair pip={{ mood: "surprised", look: frame >= at("we") ? [1, 0.2] : [0.2, 1], jump: at("oh") }} fizz={{ mood: frame >= at("look") ? "surprised" : "angry", look: [-0.2, 1] }} />
      </Bank>
      <Txt x={540} y={190} size={96} bg="#7c3aed" rotate={-2} at={at("that")}>Is that US?!</Txt>
    </>
  );
};

// 7  Fizz: "Hee hee! We look so silly!"
const S7 = () => {
  const { at, frame } = useLine();
  const h = at("hee", 1);
  return (
    <>
      <Bank>
        <BankPair pip={{ mood: frame >= at("silly") ? "excited" : "happy", look: [1, 0.2], jump: at("silly") }} fizz={{ mood: "excited", look: [-1, 0.2], jump: h }} />
      </Bank>
      <Show at={h}><Shake at={h} dur={16} amount={8}><Txt x={780} y={200} size={96} color="#ea580c" stroke rotate={6}>hee hee!</Txt></Shake></Show>
      <Txt x={300} y={200} size={92} bg="#f59e0b" rotate={-3} at={at("silly")}>So silly!</Txt>
    </>
  );
};

// 8  "Pip took a big, slow breath. In... and out."  (a soft bubble of air grows, then shrinks)
const S8 = () => {
  const { at, frame } = useLine();
  const inn = at("in"), out = at("out");
  const breath = ease(frame, at("breath") - 6, 40) * (1 - 0.75 * ease(frame, out, 40));
  return (
    <>
      <Shore />
      {[0, 1, 2].map((i) => {
        const r = (180 + i * 90) * (0.55 + 0.6 * breath);
        return <div key={i} style={{ position: "absolute", left: 540 - r, top: 860 - r, width: r * 2, height: r * 2, borderRadius: "50%", background: "#bae6fd", opacity: 0.35 - i * 0.09, border: "6px solid #e0f2fe" }} />;
      })}
      <Character id="pip" x={540} y={GROUND} size={1.05} mood={frame >= out ? "happy" : frame >= inn ? "sleepy" : "neutral"} pose="open" look={[0, 0.2]} />
      <Txt x={540} y={250} size={96} bg="#0284c7" at={at("big")}>Big, slow breath</Txt>
      <Txt x={250} y={420} size={110} color="#0369a1" stroke rotate={-4} at={inn}>In...</Txt>
      <Txt x={820} y={420} size={110} color="#0369a1" stroke rotate={4} at={out}>Out...</Txt>
    </>
  );
};

/** Calm scene: the stone rests on the sand between them. */
const Talk: React.FC<{ pip?: Who; fizz?: Who; gemY?: number; gemSize?: number; glow?: number }> = ({ pip = {}, fizz = {}, gemY = 1150, gemSize = 140, glow = 0.4 }) => (
  <>
    <Shore />
    <Character id="pip" x={280} y={GROUND} size={0.9} mood="happy" look={[1, -0.1]} {...pip} />
    <Character id="fizz" x={800} y={GROUND} size={0.92} mood="happy" face="left" look={[-1, -0.1]} {...fizz} />
    <Gem x={540} y={gemY} size={gemSize} glow={glow} />
  </>
);

// 9  Pip: "Fighting is no fun. Let's talk instead."
const S9 = () => {
  const { at, frame } = useLine();
  const talk = at("talk");
  return (
    <>
      <Talk pip={{ pose: frame >= talk ? "open" : "shrug", mood: frame >= talk ? "happy" : "neutral" }}
        fizz={{ mood: frame >= talk ? "happy" : "surprised", pose: "idle" }} />
      <Txt x={540} y={290} size={88} bg="#64748b" rotate={-3} at={at("fighting")}>No fun!</Txt>
      <Pop at={talk}><Icon name="chat" x={540} y={690} size={160} color="#22c55e" /></Pop>
      <Txt x={540} y={470} size={104} bg="#16a34a" rotate={3} at={talk}>Let's talk!</Txt>
    </>
  );
};

// 10  Fizz: "I like it because it sparkles like a star."
const S10 = () => {
  const { at, frame } = useLine();
  const sp = at("sparkles");
  return (
    <>
      <Talk pip={{ mood: "happy", look: [1, 0], pose: "idle" }} fizz={{ mood: frame >= sp ? "excited" : "happy", pose: "open", look: [-0.6, 0.4] }}
        gemY={860} gemSize={220} glow={0.4 + 0.5 * ease(frame, sp, 20)} />
      <Sparkles x={540} y={860} at={sp} spread={220} count={9} />
      <Bubble x={760} y={420} thought tail="down-right" at={at("star")}><Glyph name="star" size={130} color="#facc15" /></Bubble>
      <Txt x={330} y={420} size={92} color="#0891b2" stroke rotate={-5} at={sp}>Sparkle!</Txt>
    </>
  );
};

// 11  Pip: "Me too! So... what if it's our star?"
const S11 = () => {
  const { at, frame } = useLine();
  const idea = at("what"), our = at("our");
  return (
    <>
      <Talk pip={{ mood: frame >= idea ? "excited" : "happy", pose: frame >= our ? "cheer" : frame >= idea ? "think" : "wave", jump: at("too") }}
        fizz={{ mood: frame >= our ? "excited" : "happy", jump: our + 10 }} gemY={860} gemSize={200} glow={0.6} />
      <Pop at={idea}><Icon name="bulb" x={280} y={420} size={150} color="#facc15" /></Pop>
      <Txt x={560} y={320} size={88} bg="#0ea5e9" at={at("too")}>Me too!</Txt>
      <Show at={our}><Shake at={our} dur={18} amount={8}><Txt x={600} y={560} size={120} color="#db2777" stroke rotate={-4}>OUR star!</Txt></Shake></Show>
      <Hearts x={540} y={980} at={our} count={5} />
    </>
  );
};

/** The pebble tower, built one pebble at a time; times[i] = local frame pebble i lands (Infinity = not yet). */
const TOWER = [[230, "#94a3b8"], [196, "#fca5a5"], [164, "#93c5fd"], [132, "#fcd34d"], [104, "#c4b5fd"]] as const;
const PH = 46;
const towerTop = GROUND - 10 - PH * TOWER.length;
const Tower: React.FC<{ times?: number[] }> = ({ times = [] }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={FULL}>
      {TOWER.map(([w, c], i) => {
        const t = times[i] ?? -1000;
        const p = ease(f, t - 12, 12);
        if (p <= 0) return null;
        const cy = GROUND - 10 - PH * i - PH / 2 - (1 - p) * 240;
        return <g key={i} opacity={Math.min(1, p * 2)}>
          <ellipse cx={540} cy={cy} rx={w / 2} ry={PH / 2 + 2} fill={c} stroke="#475569" strokeOpacity={0.45} strokeWidth={4} />
          <ellipse cx={540 - w * 0.16} cy={cy - 8} rx={w * 0.16} ry={6} fill="white" opacity={0.55} />
        </g>;
      })}
    </svg>
  );
};

/** Tower + both friends standing beside it. */
const TowerScene: React.FC<{ times?: number[]; gemAt?: number; glow?: number; pip?: Who; fizz?: Who }> = ({ times, gemAt, glow = 0.5, pip = {}, fizz = {} }) => {
  const f = useCurrentFrame();
  const drop = gemAt === undefined ? 0 : 1 - ease(f, gemAt, 14);
  return (
    <>
      <Shore />
      <Character id="pip" x={250} y={GROUND} size={0.88} mood="happy" pose="hold" look={[1, 0]} {...pip} />
      <Character id="fizz" x={830} y={GROUND} size={0.9} mood="happy" face="left" pose="hold" look={[-1, 0]} {...fizz} />
      <Tower times={times} />
      {(gemAt === undefined || f >= gemAt - 4) && <Gem x={540} y={towerTop - 52 - drop * 220} size={140} glow={glow} />}
    </>
  );
};
const BUILT = [-100, -100, -100, -100, -100];

// 12  "Together they built a pebble tower, with the shiny stone on top."
const S12 = () => {
  const { at, frame } = useLine();
  const times = [at("together"), at("built"), at("pebble"), at("tower"), at("with")];
  const gemAt = at("stone");
  return (
    <>
      <TowerScene times={times} gemAt={gemAt} glow={frame >= at("top") ? 0.6 : 0.3}
        pip={{ mood: "excited", pose: frame >= at("top") ? "cheer" : "hold", jump: at("top") }}
        fizz={{ mood: "excited", pose: frame >= at("top") ? "cheer" : "hold", jump: at("top") + 8 }} />
      <Txt x={540} y={320} size={96} bg="#8b5cf6" rotate={-3} at={at("tower")}>Pebble tower!</Txt>
      <Sparkles x={540} y={towerTop - 52} at={at("top")} spread={140} color="#a5f3fc" />
    </>
  );
};

// 13  "The sun hit it. Twinkle! It shone like a real star."
const S13 = () => {
  const { at, frame } = useLine();
  const hit = at("hit"), tw = at("twinkle"), shone = at("shone");
  const beam = ease(frame, hit, 18);
  const gy = towerTop - 52;
  const spin = (frame - shone) * 0.6;
  return (
    <>
      <TowerScene times={BUILT} glow={0.5 + 0.5 * ease(frame, tw, 12)}
        pip={{ mood: frame >= shone ? "excited" : frame >= hit ? "surprised" : "happy", pose: frame >= shone ? "cheer" : "hold", look: [1, -0.4], jump: shone }}
        fizz={{ mood: frame >= shone ? "excited" : frame >= hit ? "surprised" : "happy", pose: frame >= shone ? "cheer" : "hold", look: [-1, -0.4], jump: shone + 8 }} />
      {beam > 0 && <svg width={1080} height={1920} style={{ ...FULL, opacity: beam * 0.55 }}>
        <path d={`M845 260 L925 300 L${540 + 30} ${gy} L${540 - 30} ${gy} Z`} fill="#fef08a" />
      </svg>}
      {frame >= shone && <svg width={1080} height={1920} style={{ ...FULL, opacity: ease(frame, shone, 16) * 0.8 }}>
        <g transform={`rotate(${spin} 540 ${gy})`}>
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M540 ${gy} L${540 + Math.cos((i * 36 * Math.PI) / 180 - 0.08) * 260} ${gy + Math.sin((i * 36 * Math.PI) / 180 - 0.08) * 260} L${540 + Math.cos((i * 36 * Math.PI) / 180 + 0.08) * 260} ${gy + Math.sin((i * 36 * Math.PI) / 180 + 0.08) * 260} Z`} fill="#fde047" opacity={0.5} />)}
        </g>
      </svg>}
      {frame >= shone && <Gem x={540} y={gy} size={140} glow={1} />}
      <Show at={tw}><Shake at={tw} dur={18} amount={9}><Txt x={430} y={330} size={120} color="#0891b2" stroke rotate={-5}>TWINKLE!</Txt></Shake></Show>
      <Sparkles x={540} y={gy} at={tw} spread={260} count={10} color="#fde047" />
      <Txt x={540} y={500} size={84} bg="#eab308" at={at("star")}>A real star!</Txt>
    </>
  );
};

// 14  The lesson: "When you both want the same thing, stop, breathe, and talk it out."
const S14 = () => {
  const { at } = useLine();
  return (
    <>
      <TowerScene times={BUILT} glow={0.8}
        pip={{ mood: "happy", pose: "cheer", look: [0.3, 0.2], jump: at("talk") }}
        fizz={{ mood: "happy", pose: "cheer", look: [-0.3, 0.2], jump: at("talk") + 8 }} />
      <Txt x={540} y={330} size={92} bg="#ec4899" at={at("stop")}>Stop & breathe...</Txt>
      <Txt x={540} y={490} size={112} color="#0d9488" stroke at={at("talk")}>TALK IT OUT!</Txt>
      <Hearts x={540} y={800} at={at("talk")} count={6} />
    </>
  );
};

// 15  Question to the viewer, back at the opening picture (loops into "Two paws grabbed the same shiny stone at once!").
const S15 = () => {
  const { at } = useLine();
  return (
    <>
      <Opening happy />
      <Txt x={540} y={330} size={110} bg="#7c3aed" rotate={-3} at={at("you", 1)}>And YOU?</Txt>
      <Bubble x={540} y={560} thought tail="none" size={80} at={at("say")}><Glyph name="chat" size={110} color="#22c55e" /></Bubble>
    </>
  );
};

export default episode({
  id: "e12",
  timing,
  world: "story",
  accent: "#06b6d4",
  flags: { pastel: true },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
