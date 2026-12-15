// e16: Rocky and the Wobbly Snow Bunny  (mistakes help us learn: Rocky's snow bunny keeps falling over and he says
// "I'm no good at this!". Bobo the Story Explorer says mistakes help us learn, and they look closely with his magnifier:
// the bottom ball was tiny and the top ball was huge. Big ball at the bottom, small on top: it stands! Then the snowy ears
// flop. This time Rocky giggles, asks "what can I learn?" and pushes a stick inside each ear. Boing! They stand up straight.)
// Place (new): the snowy yard on Hoppleberry Hill on a bright sunny MORNING (snowy pines, snow-roofed houses on the far hill).
// Hook: Problem. Style: storybook bright. Music: playful. First episode with Rocky as the main character.
import React from "react";
import { useCurrentFrame } from "remotion";
import timing from "../timing/e16.json";
import {
  episode, useLine, Sky, House, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts, Mark, Cloud,
  Shake, Show, Pop, Float, ease, shade, GROUND,
} from "../kit";
import type { Mood, Pose } from "../kit";

const FULL: React.CSSProperties = { position: "absolute", inset: 0, overflow: "visible" };
const G = GROUND;
const BASE = G + 8; // where snowballs sit (a little sunk into the snow)
const SCARF = "#ef4444"; // Rocky's red scarf (cold morning)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------- the snowy world ---------- */

/** Snow-covered hills and ground, with soft blue drifts. */
const SnowGround: React.FC = () => (
  <svg width={1080} height={1920} style={FULL}>
    <path d="M-50 1110 Q200 950 470 1070 Q760 930 1130 1050 V1920 H-50 Z" fill="#e2e8f0" />
    <path d={`M-50 ${G - 64} Q300 ${G - 174} 600 ${G - 74} Q860 ${G - 144} 1130 ${G - 84} V1920 H-50 Z`} fill="#f1f5f9" />
    <rect x={-50} y={G - 20} width={1180} height={700} fill="#f8fafc" />
    <path d={`M-50 ${G - 20} Q540 ${G - 50} 1130 ${G - 20} V${G + 10} H-50 Z`} fill="#f8fafc" />
    <ellipse cx={180} cy={G + 200} rx={300} ry={30} fill="#dbeafe" opacity={0.7} />
    <ellipse cx={860} cy={G + 290} rx={330} ry={34} fill="#dbeafe" opacity={0.6} />
    <ellipse cx={520} cy={G + 520} rx={380} ry={40} fill="#dbeafe" opacity={0.6} />
  </svg>
);

/** Tiny twinkles on the snow: it's a bright, sparkly morning. */
const Glints: React.FC = () => {
  const f = useCurrentFrame();
  const pts: [number, number][] = [[120, 1300], [330, 1350], [610, 1320], [880, 1290], [460, 1680], [980, 1700], [200, 1760], [720, 1820], [60, 1640], [790, 1140], [300, 1120]];
  return <>{pts.map(([x, y], i) => {
    const t = 0.5 + 0.5 * Math.sin(f / 9 + i * 1.7), s = 14 + (i % 3) * 6;
    return <svg key={i} style={{ position: "absolute", left: x - s, top: y - s, opacity: 0.2 + 0.8 * t }} width={s * 2} height={s * 2} viewBox="0 0 40 40">
      <path d="M20 0 L23 17 L40 20 L23 23 L20 40 L17 23 L0 20 L17 17 Z" fill="#7dd3fc" transform={`rotate(${t * 20} 20 20)`} />
    </svg>;
  })}</>;
};

/** A pine tree with snow on every layer. y = base of the trunk. */
const SnowPine: React.FC<{ x: number; y?: number; s?: number }> = ({ x, y = G - 20, s = 1 }) => (
  <svg style={{ position: "absolute", left: x - 160 * s, top: y - 420 * s, overflow: "visible" }} width={320 * s} height={420 * s} viewBox="0 0 320 420">
    <path d="M146 420 L150 330 H170 L174 420 Z" fill="#92400e" />
    {[0, 1, 2].map((k) => {
      const y0 = 30 + k * 80, half = 100 + 15 * k, cy = y0 + 52, cw = half * 0.33;
      return <g key={k}>
        <path d={`M160 ${y0} L${160 - half} ${y0 + 160} H${160 + half} Z`} fill={shade("#15803d", k * 0.06)} />
        <path d={`M160 ${y0 - 2} L${160 - cw - 6} ${cy} Q${160 - cw * 0.5} ${cy - 12} 160 ${cy + 4} Q${160 + cw * 0.5} ${cy - 12} ${160 + cw + 6} ${cy} Z`} fill="white" />
        <path d={`M${160 - half} ${y0 + 160} Q${160 - half * 0.5} ${y0 + 146} 160 ${y0 + 160} Q${160 + half * 0.5} ${y0 + 146} ${160 + half} ${y0 + 160}`} stroke="white" strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>;
    })}
  </svg>
);

/** A little house with a snowy roof (House from the kit + a white roof line). */
const SnowHouse: React.FC<{ x: number; y?: number; s?: number; color?: string; roof?: string }> = ({ x, y = G - 10, s = 1, color, roof }) => (
  <>
    <House x={x} y={y} scale={s} color={color} roof={roof} />
    <svg style={{ position: "absolute", left: x - 180 * s, top: y - 380 * s, overflow: "visible" }} width={360 * s} height={380 * s} viewBox="0 0 360 380">
      <path d="M26 176 L180 44 L334 176" stroke="white" strokeWidth={26} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <rect x={244} y={50} width={46} height={16} rx={8} fill="white" />
    </svg>
  </>
);

/** The snowy yard on Hoppleberry Hill on a sunny morning. */
const Yard: React.FC<{ houses?: boolean }> = ({ houses = true }) => (
  <>
    <Sky time="day" clouds={2} />
    <SnowGround />
    {houses && <>
      <SnowHouse x={380} y={1060} s={0.42} color="#fde68a" roof="#ef4444" />
      <SnowHouse x={620} y={1035} s={0.36} color="#bfdbfe" roof="#8b5cf6" />
    </>}
    <SnowPine x={60} s={1.05} />
    <SnowPine x={1010} s={1.25} />
    <SnowPine x={860} y={1080} s={0.5} />
    <Glints />
  </>
);

/** Snow puff: little snow bits bursting out at (x, y) from local frame at. */
const Puff: React.FC<{ x: number; y: number; at: number; spread?: number }> = ({ x, y, at, spread = 160 }) => {
  const f = useCurrentFrame(); const t = (f - at) / 26; if (t < 0 || t > 1) return null;
  return <svg width={1080} height={1920} style={FULL}>
    {Array.from({ length: 10 }, (_, i) => {
      const a = Math.PI + (i / 9) * Math.PI, r = spread * Math.sqrt(t) * (0.6 + 0.4 * ((i * 7) % 3) / 2);
      return <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r * 0.8 + t * t * 80} r={(14 + (i % 3) * 6) * (1 - t * 0.5)} fill="white" stroke="#cbd5e1" strokeWidth={3} opacity={1 - t} />;
    })}
  </svg>;
};

/** Footprints in the snow (pairs of little ovals). */
const Prints: React.FC<{ pts: [number, number][] }> = ({ pts }) => (
  <svg width={1080} height={1920} style={FULL}>
    {pts.map(([x, y], i) => <g key={i}>
      <ellipse cx={x - 16} cy={y} rx={15} ry={8} fill="#bfdbfe" />
      <ellipse cx={x + 16} cy={y + 6} rx={15} ry={8} fill="#bfdbfe" />
    </g>)}
  </svg>
);

/* ---------- the snow bunny ---------- */

/** One snowball. rot turns its little texture (rolling). */
const ball = (cx: number, cy: number, r: number, rot = 0, key?: string) => (
  <g key={key}>
    <circle cx={cx} cy={cy} r={r} fill="#dbeafe" stroke="#94a3b8" strokeWidth={5} />
    <circle cx={cx - r * 0.1} cy={cy - r * 0.12} r={r * 0.86} fill="#ffffff" />
    {[0, 1, 2, 3].map((i) => {
      const a = rot + i * 1.7, d = r * (0.35 + (i % 2) * 0.25);
      return <ellipse key={i} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d} rx={r * 0.09} ry={r * 0.05} fill="#e0f2fe" transform={`rotate(${(a * 180) / Math.PI} ${cx + Math.cos(a) * d} ${cy + Math.sin(a) * d})`} />;
    })}
  </g>
);

/** The snow bunny's head: ball + pebble face + two long snowy ears.
 *  drop: 0 = ears up, 1 = ears flopped down. stick: undefined = no sticks, 0..1 = a stick slides along the ear into it. */
const head = (cx: number, cy: number, r: number, o: { rot?: number; drop?: number; stick?: number; key?: string } = {}) => {
  const { rot = 0, drop = 0, stick } = o;
  const ear = (side: -1 | 1) => {
    const bx = cx + side * r * 0.42, by = cy - r * 0.7;
    const a = side * (10 + drop * 112);
    const rx = r * 0.27, ry = r * 0.8, top = by - ry * 1.85;
    const sOff = stick === undefined ? 0 : (1 - stick) * ry * 1.5; // stick hovers above the ear, then slides in
    return <g transform={`rotate(${a} ${bx} ${by})`}>
      {stick !== undefined && <g transform={`translate(0 ${-sOff})`}>
        <path d={`M${bx} ${by + r * 0.1} L${bx} ${top - r * 0.22}`} stroke="#92400e" strokeWidth={r * 0.09} strokeLinecap="round" />
        <path d={`M${bx} ${top - r * 0.08} L${bx + side * r * 0.12} ${top - r * 0.24}`} stroke="#92400e" strokeWidth={r * 0.06} strokeLinecap="round" />
      </g>}
      <ellipse cx={bx} cy={by - ry * 0.92} rx={rx} ry={ry} fill="#dbeafe" stroke="#94a3b8" strokeWidth={5} />
      <ellipse cx={bx - rx * 0.1} cy={by - ry * 0.96} rx={rx * 0.84} ry={ry * 0.9} fill="white" />
      <ellipse cx={bx} cy={by - ry * 0.9} rx={rx * 0.42} ry={ry * 0.6} fill="#fbcfe8" />
    </g>;
  };
  return (
    <g key={o.key} transform={`rotate(${rot} ${cx} ${cy})`}>
      {ear(-1)}{ear(1)}
      {ball(cx, cy, r)}
      {[-1, 1].map((sd) => <g key={sd}>
        <circle cx={cx + sd * r * 0.33} cy={cy - r * 0.08} r={r * 0.11} fill="#334155" />
        <circle cx={cx + sd * r * 0.33 + r * 0.04} cy={cy - r * 0.12} r={r * 0.035} fill="white" />
        <circle cx={cx + sd * r * 0.55} cy={cy + r * 0.2} r={r * 0.12} fill="#f9a8d4" opacity={0.55} />
        <path d={`M${cx + sd * r * 0.2} ${cy + r * 0.2} L${cx + sd * r * 0.62} ${cy + r * 0.12} M${cx + sd * r * 0.2} ${cy + r * 0.27} L${cx + sd * r * 0.6} ${cy + r * 0.32}`} stroke="#a16207" strokeWidth={r * 0.03} strokeLinecap="round" />
      </g>)}
      <ellipse cx={cx} cy={cy + r * 0.16} rx={r * 0.11} ry={r * 0.08} fill="#f472b6" />
      <path d={`M${cx} ${cy + r * 0.24} q${-r * 0.1} ${r * 0.14} ${-r * 0.2} ${r * 0.02} M${cx} ${cy + r * 0.24} q${r * 0.1} ${r * 0.14} ${r * 0.2} ${r * 0.02}`} stroke="#475569" strokeWidth={r * 0.035} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Drop-in from above at local frame `at` (returns null before). */
const useDrop = (at?: number) => {
  const f = useCurrentFrame();
  if (at === undefined) return { dy: 0, show: true };
  if (f < at) return { dy: 0, show: false };
  return { dy: -(1 - ease(f, at, 14)) * 460, show: true };
};

/** The good snow bunny: big ball at the bottom, middle ball, little head with long ears. x = center, s = scale. */
const SnowBunny: React.FC<{ x: number; s?: number; midAt?: number; headAt?: number; drop?: number; stick?: number; bounce?: number }> = ({ x, s = 1, midAt, headAt, drop = 0, stick, bounce }) => {
  const f = useCurrentFrame();
  const rb = 140 * s, rm = 100 * s, rh = 78 * s;
  const cb = BASE - rb, cm = cb - (rb + rm) * 0.78, ch = cm - (rm + rh) * 0.8;
  const m = useDrop(midAt), h = useDrop(headAt);
  const sq = bounce !== undefined && f >= bounce && f < bounce + 18 ? Math.sin(((f - bounce) / 18) * Math.PI) * 0.06 : 0;
  return (
    <svg width={1080} height={1920} style={FULL}>
      <g transform={`translate(${x} ${BASE}) scale(${1 + sq} ${1 - sq}) translate(${-x} ${-BASE})`}>
        <ellipse cx={x} cy={BASE + 4} rx={rb * 1.1} ry={rb * 0.16} fill="#cbd5e1" opacity={0.7} />
        {ball(x, cb, rb)}
        {m.show && <g transform={`translate(0 ${m.dy})`}>
          {ball(x, cm, rm)}
          <circle cx={x} cy={cm - rm * 0.2} r={rm * 0.09} fill="#475569" />
          <circle cx={x} cy={cm + rm * 0.25} r={rm * 0.09} fill="#475569" />
        </g>}
        {h.show && <g transform={`translate(0 ${h.dy})`}>{head(x, ch, rh, { drop, stick })}</g>}
      </g>
    </svg>
  );
};

/** The first, wobbly snow bunny: a TINY bottom ball and a HUGE head. fall 0..1 = the head tips off and plops into the snow. */
const WobblyBunny: React.FC<{ x: number; s?: number; fall?: number; wobble?: number }> = ({ x, s = 1, fall = 0, wobble = 0 }) => {
  const f = useCurrentFrame();
  const rb = 62 * s, rh = 125 * s;
  const cb = BASE - rb, h0y = cb - rb - rh + 22 * s;
  const hx = lerp(x, x + rb + rh + 14 * s, fall), hy = lerp(h0y, BASE - rh * 0.86, fall) - Math.sin(fall * Math.PI) * 50 * s;
  const w = Math.sin(f / 4) * 7 * wobble * (1 - fall);
  return (
    <svg width={1080} height={1920} style={FULL}>
      <ellipse cx={x} cy={BASE + 4} rx={rb * 1.3} ry={rb * 0.25} fill="#cbd5e1" opacity={0.7} />
      <g transform={`rotate(${w} ${x} ${BASE})`}>
        {ball(x, cb, rb)}
        {head(hx, hy, rh, { rot: fall * 22, drop: fall * 0.35 })}
      </g>
    </svg>
  );
};

/** The fallen pieces lying in the snow (for the close-up scenes). */
const Fallen: React.FC<{ x: number; s?: number }> = ({ x, s = 1 }) => {
  const rb = 62 * s, rh = 125 * s;
  return (
    <svg width={1080} height={1920} style={FULL}>
      {ball(x, BASE - rb, rb)}
      {head(x + rb + rh + 14 * s, BASE - rh * 0.86, rh, { rot: 22, drop: 0.35 })}
    </svg>
  );
};

/* ---------- characters ---------- */

const Rocky: React.FC<{ x: number; size?: number; mood?: Mood; pose?: Pose; look?: [number, number]; face?: "left" | "right"; jump?: number; walk?: boolean; earTilt?: number; holding?: string }> = (p) => (
  <Character id="rocky" y={G} size={0.85} scarf={SCARF} {...p} />
);
const Bobo: React.FC<{ x: number; size?: number; mood?: Mood; pose?: Pose; look?: [number, number]; face?: "left" | "right"; jump?: number; walk?: boolean; holding?: string }> = (p) => (
  <Character id="bobo" y={G} size={0.85} face="left" {...p} />
);

/** The opening picture (reused at the end for a smooth loop): Rocky on the left, the snow bunny in the middle. */
const Opening: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <>
    <Yard />
    {children}
  </>
);

/* ---------- scenes ---------- */

// 0  HOOK: "Plop! Rocky's snow bunny fell over. Again!"  The huge head tips off the tiny ball and plops into the snow.
const S0 = () => {
  const { at, frame, sec } = useLine();
  const land = at("plop", 1, "e") + 4;
  const fall = ease(frame, sec(0.05), Math.max(8, land - sec(0.05)));
  const again = frame >= at("again");
  return (
    <Opening>
      <WobblyBunny x={540} fall={fall} wobble={1} />
      <Rocky x={220} size={0.78} mood={again ? "sad" : frame >= land ? "surprised" : "worried"} pose={again ? "shrug" : "open"} look={[1, -0.1]} earTilt={again ? 26 : 0} />
      <Puff x={740} y={BASE - 20} at={land} />
      <Show at={land}><Shake at={land} dur={24} amount={12}><Txt x={760} y={640} size={120} color="#0284c7" stroke rotate={-8}>PLOP!</Txt></Shake></Show>
      <Txt x={420} y={330} size={104} bg="#ef4444" rotate={-3} at={at("again")}>Again!</Txt>
    </Opening>
  );
};

// 1  "It was a bright, snowy morning on Hoppleberry Hill."  Wide shot: the sun, the snowy hill, Rocky hopping along.
const S1 = () => {
  const { at, frame } = useLine();
  const p = ease(frame, 0, at("hill", 1, "e"));
  const rx = lerp(130, 380, p);
  const hop = Math.abs(Math.sin(frame / 7)) * 40 * (p < 1 ? 1 : 0);
  const prints: [number, number][] = [];
  for (let px = 120; px < rx - 70; px += 70) prints.push([px, G + 70]);
  return (
    <>
      <Yard />
      <Prints pts={prints} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-hop}px)` }}>
        <Rocky x={rx} size={0.6} mood="happy" pose="idle" look={[1, -0.2]} walk={p < 1} />
      </div>
      {/* the wooden village sign */}
      <svg width={1080} height={1920} style={FULL}>
        <rect x={722} y={880} width={26} height={G - 860} fill="#92400e" />
        <rect x={500} y={740} width={470} height={200} rx={24} fill="#b45309" stroke="#78350f" strokeWidth={8} />
        <path d="M512 748 Q735 720 958 748 L958 762 Q735 736 512 762 Z" fill="white" />
      </svg>
      <Txt x={735} y={806} size={66} color="white" at={at("hoppleberry")}>Hoppleberry</Txt>
      <Txt x={735} y={880} size={60} color="#fde68a" at={at("hoppleberry")}>Hill</Txt>
      <Sparkles x={880} y={290} at={at("bright")} spread={180} />
      <Txt x={420} y={430} size={88} bg="#0ea5e9" rotate={-3} at={at("morning")}>Good morning!</Txt>
    </>
  );
};

// 2  Rocky: "I keep making mistakes. I'm no good at this!"  Sad close-up, a little grey cloud, the fallen pieces beside him.
const S2 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Yard houses={false} />
      <Fallen x={690} s={0.7} />
      <Rocky x={380} size={1} mood={frame >= at("mistakes") ? "sad" : "worried"} pose={frame >= at("no") ? "shrug" : "idle"} look={[0, 0.5]} earTilt={frame >= at("no") ? 30 : 12} />
      <Show at={at("mistakes")}><Float amp={10} speed={1.2}><Cloud x={260} y={270} scale={1} color="#94a3b8" /></Float></Show>
      <Show at={at("good")}><Float amp={8} speed={1.5}><svg width={1080} height={1920} style={FULL}>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${300 + i * 50} ${400} l-12 40`} stroke="#60a5fa" strokeWidth={8} strokeLinecap="round" />)}
      </svg></Float></Show>
    </>
  );
};

// 3  "Crunch, crunch. Bobo came stomping through the snow."  Bobo marches in from the right, leaving footprints.
const S3 = () => {
  const { at, frame, sec } = useLine();
  const end = at("snow", 1, "e");
  const p = ease(frame, sec(0.05), end - sec(0.05));
  const bx = lerp(1200, 760, p);
  const prints: [number, number][] = [];
  for (let px = 1060; px > bx + 80; px -= 80) prints.push([px, G + 50]);
  return (
    <>
      <Yard houses={false} />
      <Prints pts={prints} />
      <Rocky x={280} size={0.85} mood={frame >= at("bobo") ? "surprised" : "sad"} look={[1, -0.1]} earTilt={frame >= at("bobo") ? 0 : 26} />
      <Bobo x={bx} size={0.85} mood="happy" pose={p >= 1 ? "wave" : "idle"} walk={p < 1} look={[-1, 0.1]} />
      <Show at={at("crunch")}><Shake at={at("crunch")} dur={18} amount={10}><Txt x={700} y={420} size={92} color="#0369a1" stroke rotate={-8}>CRUNCH!</Txt></Shake></Show>
      <Show at={at("crunch", 2)}><Shake at={at("crunch", 2)} dur={18} amount={10}><Txt x={400} y={580} size={92} color="#0369a1" stroke rotate={6}>CRUNCH!</Txt></Shake></Show>
    </>
  );
};

// 4  Bobo: "Mistakes aren't bad, Rocky. They help us learn!"  A light bulb pops on.
const S4 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Yard houses={false} />
      <Rocky x={280} size={0.85} mood={frame >= at("learn") ? "surprised" : "neutral"} look={[1, -0.15]} />
      <Bobo x={770} size={0.85} mood="happy" pose={frame >= at("learn") ? "cheer" : "open"} look={[-1, 0.2]} />
      <Pop at={at("learn")}><Float amp={12}><Icon name="bulb" x={530} y={470} size={240} color="yellow" /></Float></Pop>
      <Sparkles x={530} y={470} at={at("learn")} spread={200} />
      <Txt x={540} y={260} size={96} bg="#16a34a" rotate={-2} at={at("bad")}>Not bad!</Txt>
    </>
  );
};

// 5  Rocky: "How can a mistake help?"  Rocky shrugs, question marks pop.
const S5 = () => {
  const { at } = useLine();
  return (
    <>
      <Yard houses={false} />
      <Rocky x={330} size={0.95} mood="thinking" pose="shrug" look={[0.4, -0.6]} />
      <Bobo x={800} size={0.8} mood="happy" look={[-1, 0.2]} />
      <Pop at={at("how")}><Icon name="question" x={300} y={340} size={170} color="yellow" rotate={-10} /></Pop>
      <Pop at={at("help")}><Icon name="question" x={520} y={430} size={130} color="#38bdf8" rotate={12} /></Pop>
    </>
  );
};

// 6  Bobo: "Let's look closely. Why did it fall?"  Explorer Bobo and his magnifier over the fallen snow bunny.
const S6 = () => {
  const { at, frame } = useLine();
  const k = ease(frame, at("look"), 18);
  return (
    <>
      <Yard houses={false} />
      <Fallen x={600} s={0.8} />
      <Bobo x={270} size={0.85} face="right" mood={frame >= at("fall") ? "thinking" : "excited"} pose="point" look={[1, 0.4]} />
      <Show at={at("look")}><Float amp={14} speed={0.8}>
        <Icon name="search" x={lerp(520, 700, k)} y={lerp(900, 880, k)} size={300} color="#2563eb" />
      </Float></Show>
      <Pop at={at("why")}><Icon name="question" x={860} y={520} size={170} color="yellow" rotate={10} /></Pop>
    </>
  );
};

// 7  "The bottom ball was tiny. The top ball was huge!"  Looking back: the wobbly stack, with labels.
const S7 = () => {
  const { at } = useLine();
  return (
    <>
      <Yard houses={false} />
      <WobblyBunny x={540} s={1.25} wobble={1} />
      <Rocky x={130} size={0.6} mood="surprised" look={[1, -0.4]} />
      <Bobo x={900} size={0.58} mood="surprised" look={[-1, -0.4]} />
      <Txt x={370} y={1190} size={80} bg="#0ea5e9" rotate={-4} at={at("tiny")}>tiny</Txt>
      <Txt x={780} y={360} size={118} color="#ef4444" stroke rotate={6} at={at("huge")}>HUGE!</Txt>
    </>
  );
};

// 8  Rocky: "Oh! Big ball at the bottom, small ball on top!"  Rocky gets it: a big ball, then a small one on top. Check!
const S8 = () => {
  const { at, frame } = useLine();
  const small = useDrop(at("small"));
  return (
    <>
      <Yard houses={false} />
      <Rocky x={270} size={0.9} mood={frame >= at("big") ? "excited" : "surprised"} pose={frame >= at("big") ? "point" : "cheer"} jump={at("oh")} look={[1, -0.2]} />
      <Sparkles x={270} y={560} at={at("oh")} spread={160} />
      <Show at={at("big")}><Pop at={at("big")}><svg width={1080} height={1920} style={FULL}>{ball(760, BASE - 150, 150)}</svg></Pop></Show>
      {small.show && <svg width={1080} height={1920} style={FULL}><g transform={`translate(0 ${small.dy})`}>{ball(760, BASE - 300 - 62, 80)}</g></svg>}
      <Txt x={760} y={1090} size={84} color="#0369a1" at={at("big")}>BIG</Txt>
      <Mark kind="check" x={760} y={470} size={190} at={at("top")} />
    </>
  );
};

// 9  "Roll, roll, roll! Rocky made a giant bottom ball."  Rocky pushes a snowball that grows as it rolls.
const S9 = () => {
  const { at, frame } = useLine();
  const a = at("roll"), b = at("giant", 1, "e");
  const p = ease(frame, a, b - a);
  const r = lerp(46, 140, p), cx = lerp(250, 650, p), dist = lerp(0, 400, p);
  const rolling = frame >= a && p < 1;
  return (
    <>
      <Yard houses={false} />
      <svg width={1080} height={1920} style={FULL}>
        <path d={`M120 ${BASE - 2} L${cx} ${BASE - 2}`} stroke="#bfdbfe" strokeWidth={lerp(20, 44, p)} strokeLinecap="round" />
        <ellipse cx={cx} cy={BASE + 4} rx={r * 1.1} ry={r * 0.16} fill="#cbd5e1" opacity={0.7} />
        {ball(cx, BASE - r, r, -dist / Math.max(r, 1))}
      </svg>
      <Rocky x={cx - r - 105} size={0.78} mood={p >= 1 ? "excited" : "happy"} pose={p >= 1 ? "cheer" : "open"} walk={rolling} look={[1, 0.2]} jump={at("giant")} />
      {[1, 2, 3].map((i) => (
        <Show key={i} at={at("roll", i)} until={at("giant")}>
          <Shake at={at("roll", i)} dur={14} amount={8}><Txt x={260 + (i - 1) * 230} y={420 + (i % 2) * 90} size={92} color="#0284c7" stroke rotate={i % 2 ? -8 : 8}>ROLL!</Txt></Shake>
        </Show>
      ))}
      <Txt x={620} y={440} size={124} color="#16a34a" stroke rotate={-4} at={at("giant")}>GIANT!</Txt>
    </>
  );
};

// 10  "Then a middle ball, and a little head. It stood up tall!"  The snow bunny is built, piece by piece, and it stands.
const S10 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Yard houses={false} />
      <SnowBunny x={640} midAt={at("middle")} headAt={at("head")} bounce={at("stood")} />
      <Rocky x={230} size={0.8} mood={frame >= at("stood") ? "excited" : "happy"} pose={frame >= at("tall") ? "cheer" : "point"} jump={at("tall")} look={[1, -0.5]} />
      <Sparkles x={640} y={700} at={at("tall")} spread={260} count={9} />
      <Txt x={430} y={330} size={104} bg="#16a34a" rotate={-3} at={at("tall")}>It stands!</Txt>
    </>
  );
};

// 11  "But the snowy ears flopped down. Flop!"
const S11 = () => {
  const { at, frame } = useLine();
  const t = at("flopped");
  const d = ease(frame, t, 16);
  const wob = frame >= t ? Math.sin((frame - t) / 3) * 0.08 * Math.max(0, 1 - (frame - t) / 40) : 0;
  return (
    <>
      <Yard houses={false} />
      <SnowBunny x={640} drop={Math.min(1, d + wob)} />
      <Rocky x={230} size={0.8} mood={frame >= t ? "surprised" : "happy"} pose={frame >= t ? "open" : "idle"} look={[1, -0.5]} />
      <Show at={at("flop")}><Shake at={at("flop")} dur={22} amount={12}><Txt x={640} y={360} size={130} color="#db2777" stroke rotate={-6}>FLOP!</Txt></Shake></Show>
    </>
  );
};

// 12  Rocky: "Ha! Another oops. What can I learn this time?"  This time Rocky giggles, then thinks.
const S12 = () => {
  const { at, frame } = useLine();
  const thinking = frame >= at("learn");
  return (
    <>
      <Yard houses={false} />
      <SnowBunny x={800} s={0.72} drop={1} />
      <Rocky x={330} size={0.95} mood={thinking ? "thinking" : "happy"} pose={thinking ? "think" : "cheer"} jump={at("ha")} look={thinking ? [0.6, -0.6] : [0.6, 0]} />
      <Txt x={230} y={380} size={110} color="#f59e0b" stroke rotate={-8} at={at("ha")}>Ha!</Txt>
      <Txt x={560} y={260} size={90} bg="#db2777" rotate={3} at={at("oops")}>Oops!</Txt>
      <Bubble x={600} y={480} thought tail="down-left" at={at("learn")}><Glyph name="bulb" size={120} color="yellow" /></Bubble>
    </>
  );
};

// 13  "He pushed a stick inside each ear. Now they stood up straight!"  Sticks slide into the floppy ears... BOING!
const S13 = () => {
  const { at, frame } = useLine();
  const st = ease(frame, at("pushed"), Math.max(10, at("ear") - at("pushed")));
  const up = ease(frame, at("stood"), 12);
  return (
    <>
      <Yard houses={false} />
      <SnowBunny x={640} drop={1 - up} stick={frame >= at("pushed") - 6 ? st : undefined} bounce={at("stood")} />
      <Rocky x={230} size={0.8} mood={frame >= at("stood") ? "excited" : "thinking"} pose={frame >= at("straight") ? "cheer" : "point"} jump={at("straight")} look={[1, -0.5]} />
      <Show at={at("stood")}><Shake at={at("stood")} dur={18} amount={10}><Txt x={330} y={330} size={116} color="#7c3aed" stroke rotate={-6}>BOING!</Txt></Shake></Show>
      <Sparkles x={640} y={600} at={at("straight")} spread={240} count={9} />
    </>
  );
};

// 14  The lesson: "Every oops can teach you something new. So keep trying!"
const S14 = () => {
  const { at } = useLine();
  return (
    <>
      <Yard houses={false} />
      <SnowBunny x={540} s={0.7} stick={1} />
      <Rocky x={220} size={0.75} mood="excited" pose="cheer" look={[0.6, -0.3]} jump={at("keep")} />
      <Bobo x={860} size={0.72} mood="excited" pose="cheer" look={[-0.6, -0.3]} />
      <Txt x={540} y={290} size={100} bg="#db2777" rotate={-2} at={at("oops")}>Every oops</Txt>
      <Txt x={540} y={440} size={112} color="#7c3aed" stroke rotate={2} at={at("teach")}>teaches you!</Txt>
      <Txt x={540} y={600} size={88} bg="#16a34a" rotate={-2} at={at("keep")}>Keep trying!</Txt>
      <Hearts x={540} y={980} at={at("new")} count={5} />
      <Sparkles x={540} y={760} at={at("keep")} spread={300} count={9} />
    </>
  );
};

// 15  Bobo asks the little explorers, back on the opening picture (loops into "Plop!").
const S15 = () => {
  const { at, frame } = useLine();
  return (
    <Opening>
      <SnowBunny x={540} s={0.8} stick={1} />
      <Rocky x={200} size={0.75} mood="happy" look={[1, -0.2]} />
      <Bobo x={850} size={0.72} mood="excited" pose={frame >= at("your") ? "point" : frame >= at("explorers") ? "wave" : "idle"} look={[0, 0.1]} />
      <Txt x={540} y={300} size={104} bg="#7c3aed" rotate={-3} at={at("your")}>And YOU?</Txt>
      <Pop at={at("oops")}><Txt x={540} y={450} size={92} color="#db2777" stroke rotate={3}>Your oops?</Txt></Pop>
    </Opening>
  );
};

export default episode({
  id: "e16",
  timing,
  world: "story",
  accent: "#38bdf8",
  flags: {},
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
});
