// e09: Mimi and the Waiting Cake  (patience: Mimi wants to frost Pip's birthday cake right now, but a warm cake must cool first.
// Staring at the clock and fanning don't help; making Pip a birthday card with Tula makes the wait fly by. Then: frosting, sprinkles, Pip's party.)
// Place: a cosy kitchen with birthday bunting (day) — new for the channel. Hook: Wish. Style: storybook pastel.
import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import timing from "../timing/e09.json";
import {
  episode, useLine, Room, Character, Icon, Txt, Bubble, Glyph, Mark, Sparkles, Hearts, Move, Shake, Show, GROUND, ease,
} from "../kit";
import type { Mood, Pose } from "../kit";
import { FONT } from "../kit/theme";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const TABLE_TOP = 1004;

/* ---------- props drawn for this episode ---------- */

/** Paper-flag bunting across the top of the kitchen wall. */
const Bunting: React.FC = () => {
  const f = useCurrentFrame();
  const cols = ["#f472b6", "#facc15", "#38bdf8", "#4ade80", "#a78bfa"];
  const yAt = (t: number) => (1 - t) * (1 - t) * 196 + 2 * (1 - t) * t * 286 + t * t * 196;
  return (
    <svg width={1080} height={1920} style={FULL}>
      <path d="M-10 196 Q540 376 1090 196" fill="none" stroke="#92400e" strokeWidth={5} />
      {Array.from({ length: 11 }, (_, i) => {
        const t = (i + 0.5) / 11, x = t * 1080, y = yAt(t);
        return <path key={i} d={`M${x - 36} ${y} L${x + 36} ${y} L${x} ${y + 70} Z`} fill={cols[i % cols.length]} stroke="#ffffff" strokeWidth={4} strokeLinejoin="round"
          transform={`rotate(${Math.sin(f / 22 + i) * 4} ${x} ${y})`} />;
      })}
    </svg>
  );
};

/** Wall clock. minute / hour are hand angles in degrees (0 = 12 o'clock). */
const WallClock: React.FC<{ x: number; y: number; r: number; minute: number; hour: number }> = ({ x, y, r, minute, hour }) => (
  <svg width={1080} height={1920} style={FULL}>
    <circle cx={x} cy={y + 8} r={r + 14} fill="#000" opacity={0.08} />
    <circle cx={x} cy={y} r={r + 12} fill="#f472b6" stroke="#be185d" strokeWidth={6} />
    <circle cx={x} cy={y} r={r} fill="#fffbeb" />
    {Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1={x} y1={y - r + 10} x2={x} y2={y - r + (i % 3 === 0 ? 34 : 22)} stroke="#334155" strokeWidth={i % 3 === 0 ? r * 0.07 : r * 0.04} strokeLinecap="round" transform={`rotate(${i * 30} ${x} ${y})`} />
    ))}
    <line x1={x} y1={y} x2={x} y2={y - r * 0.5} stroke="#334155" strokeWidth={r * 0.09} strokeLinecap="round" transform={`rotate(${hour} ${x} ${y})`} />
    <line x1={x} y1={y} x2={x} y2={y - r * 0.78} stroke="#db2777" strokeWidth={r * 0.06} strokeLinecap="round" transform={`rotate(${minute} ${x} ${y})`} />
    <circle cx={x} cy={y} r={r * 0.08} fill="#334155" />
  </svg>
);

/** Kitchen table with a scalloped tablecloth. Top surface at TABLE_TOP. */
const Table: React.FC<{ x?: number; w?: number }> = ({ x = 540, w = 440 }) => {
  const l = x - w / 2, r = x + w / 2, n = 8, step = w / n;
  const scallops = Array.from({ length: n }, (_, i) => `Q${l + step * (i + 0.5)} ${TABLE_TOP + 92} ${l + step * (i + 1)} ${TABLE_TOP + 66}`).join(" ");
  const back = Array.from({ length: n }, (_, i) => `Q${r - step * (i + 0.5)} ${TABLE_TOP + 92} ${r - step * (i + 1)} ${TABLE_TOP + 66}`).join(" ");
  return (
    <svg width={1080} height={1920} style={FULL}>
      <rect x={l + 30} y={TABLE_TOP + 40} width={26} height={GROUND - TABLE_TOP - 30} rx={8} fill="#a16207" stroke="#713f12" strokeWidth={4} />
      <rect x={r - 56} y={TABLE_TOP + 40} width={26} height={GROUND - TABLE_TOP - 30} rx={8} fill="#a16207" stroke="#713f12" strokeWidth={4} />
      <path d={`M${l} ${TABLE_TOP} H${r} V${TABLE_TOP + 66} ${back} Z`} fill="#ffffff" stroke="#f9a8d4" strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${l} ${TABLE_TOP + 66} ${scallops}`} fill="none" stroke="#f472b6" strokeWidth={6} />
      <rect x={l - 10} y={TABLE_TOP - 6} width={w + 20} height={14} rx={6} fill="#fdf2f8" stroke="#f9a8d4" strokeWidth={4} />
    </svg>
  );
};

/** The birthday cake as an SVG group, base (plate bottom) at 0,0. frost 0..1 spreads pink frosting from the left. */
const CakeG: React.FC<{ uid: string; frost?: number; sprinkles?: number; steam?: boolean; melt?: number }> = ({ uid, frost = 0, sprinkles, steam, melt = 0 }) => {
  const f = useCurrentFrame();
  const drips = [18, 34, 14, 40, 22, 30, 12, 36, 20];
  const n = drips.length, R = 148;
  let edge = `M${-R} -192`;
  for (let i = 0; i < n; i++) {
    const x0 = -R + (2 * R * i) / n, x1 = -R + (2 * R * (i + 1)) / n, xm = (x0 + x1) / 2;
    const yb = (x: number) => -192 + 30 * Math.sqrt(Math.max(0, 1 - (x / R) ** 2));
    const d = drips[i] * (1 + melt * 2.4);
    edge += ` L${x0 + 4} ${yb(x0)} Q${xm} ${yb(xm) + d * 2.2} ${x1 - 4} ${yb(x1)}`;
  }
  edge += ` L${R} -192 A${R} 32 0 0 0 ${-R} -192 Z`;
  const sp = [[-90, -196, "#38bdf8"], [-50, -184, "#facc15"], [-10, -200, "#4ade80"], [30, -186, "#a78bfa"], [70, -198, "#f97316"], [100, -188, "#38bdf8"],
    [-110, -188, "#a78bfa"], [-70, -204, "#f97316"], [-28, -178, "#38bdf8"], [12, -208, "#facc15"], [50, -176, "#ef4444"], [88, -206, "#4ade80"], [-6, -190, "#ef4444"]] as const;
  return (
    <g>
      <ellipse cx={0} cy={-12} rx={176} ry={24} fill="#e0f2fe" stroke="#7dd3fc" strokeWidth={5} />
      <path d="M-140 -190 V-34 A140 26 0 0 0 140 -34 V-190 Z" fill="#f6c66f" stroke="#c2873a" strokeWidth={5} />
      <path d="M-140 -118 A140 26 0 0 0 140 -118 V-100 A140 26 0 0 1 -140 -100 Z" fill="#f43f5e" opacity={0.8} />
      <ellipse cx={0} cy={-190} rx={140} ry={26} fill="#fcd9a0" stroke="#c2873a" strokeWidth={5} />
      {steam && [-60, 0, 60].map((sx, i) => {
        const t = ((f + i * 22) % 66) / 66;
        return <path key={sx} d={`M${sx} ${-236 - t * 110} q 18 -22 0 -44 q -18 -22 0 -44`} fill="none" stroke="#94a3b8" strokeWidth={14} strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.85} />;
      })}
      {frost > 0 && (
        <>
          <defs><clipPath id={`fr-${uid}`}><rect x={-200} y={-320} width={400 * frost} height={400} /></clipPath></defs>
          <g clipPath={`url(#fr-${uid})`} transform={`translate(${melt * 70} ${melt * 120}) rotate(${melt * 16})`}>
            <path d={edge} fill="#f9a8d4" stroke="#db2777" strokeWidth={5} strokeLinejoin="round" />
            <ellipse cx={-40} cy={-200} rx={46} ry={9} fill="#fff" opacity={0.55} />
          </g>
        </>
      )}
      {sprinkles !== undefined && sp.map(([x, y, c], i) => {
        const p = Math.max(0, Math.min(1, (f - sprinkles - i * 2) / 6));
        return p > 0 && <rect key={i} x={x - 9} y={y - 4} width={18 * p} height={8} rx={4} fill={c} transform={`rotate(${(i * 47) % 180} ${x} ${y})`} />;
      })}
    </g>
  );
};

/** The cake placed in the frame: centered at x, plate bottom at y. */
const Cake: React.FC<{ x?: number; y?: number; s?: number; uid: string; frost?: number; sprinkles?: number; steam?: boolean; at?: number }> = ({ x = 540, y = TABLE_TOP + 8, s = 1, at, ...rest }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const p = at === undefined ? 1 : f < at ? 0 : spring({ frame: f - at, fps, config: { damping: 13, stiffness: 180, mass: 0.7 } });
  if (p <= 0) return null;
  return <svg width={1080} height={1920} style={FULL}><g transform={`translate(${x} ${y}) scale(${s * (0.3 + 0.7 * p)})`}><CakeG {...rest} /></g></svg>;
};

/** Birthday card for Pip. Each drawing "draws itself" from its time (local frames). Card is 400x520 units, scaled to width w. */
const BirthdayCard: React.FC<{ x: number; y: number; w: number; at?: number; title?: number; bunny?: number; heart?: number; stars?: number; sun?: number; tilt?: number; done?: boolean }> =
  ({ x, y, w, at, title, bunny, heart, stars, sun, tilt = 0, done }) => {
    const f = useCurrentFrame(); const { fps } = useVideoConfig();
    const pop = at === undefined ? 1 : f < at ? 0 : spring({ frame: f - at, fps, config: { damping: 13, stiffness: 180, mass: 0.7 } });
    if (pop <= 0) return null;
    const k = w / 400;
    const pr = (t: number | undefined, dur = 24) => (done ? 1 : t === undefined ? 0 : Math.max(0, Math.min(1, (f - t) / dur)));
    const draw = (p: number) => ({ pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p });
    const pb = pr(bunny), ph = pr(heart), pst = pr(stars, 18), psu = pr(sun), pt = pr(title, 10);
    const star = (cx: number, cy: number, r: number) => {
      const pts = Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; return `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`; }).join(" ");
      return <polygon points={pts} fill="#fde047" fillOpacity={pst} stroke="#eab308" strokeWidth={6} strokeLinejoin="round" {...draw(pst)} />;
    };
    const wob = heart !== undefined && f >= heart ? Math.sin((f - heart) / 5) * 5 : 0;
    return (
      <svg width={1080} height={1920} style={FULL}>
        <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${k * (0.3 + 0.7 * pop)}) translate(-200 -260)`}>
          <rect x={8} y={14} width={400} height={520} rx={28} fill="#000" opacity={0.12} />
          <rect x={0} y={0} width={400} height={520} rx={28} fill="#fffbeb" stroke="#f472b6" strokeWidth={10} />
          <rect x={22} y={22} width={356} height={476} rx={18} fill="none" stroke="#fbcfe8" strokeWidth={5} strokeDasharray="14 12" />
          {pt > 0 && <text x={200} y={118} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={96} fill="#db2777" opacity={pt}>PIP</text>}
          {pb > 0 && (
            <g fill="none" stroke="#ec4899" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx={110} cy={196} rx={20} ry={50} transform="rotate(-10 110 196)" fill="#fce7f3" fillOpacity={pb} {...draw(pb)} />
              <ellipse cx={160} cy={196} rx={20} ry={50} transform="rotate(10 160 196)" fill="#fce7f3" fillOpacity={pb} {...draw(pb)} />
              <circle cx={135} cy={280} r={58} fill="#fce7f3" fillOpacity={pb} {...draw(pb)} />
              {pb > 0.8 && <><circle cx={115} cy={270} r={6} fill="#334155" stroke="none" /><circle cx={155} cy={270} r={6} fill="#334155" stroke="none" />
                <path d="M118 300 Q135 314 152 300" stroke="#334155" strokeWidth={6} /></>}
            </g>
          )}
          {ph > 0 && (
            <g transform={`rotate(${wob} 290 280)`}>
              <path d="M290 338 C232 300 222 262 236 240 C252 214 282 222 290 250 C300 218 334 212 346 242 C358 268 342 300 290 338 Z"
                fill="#fda4af" fillOpacity={ph} stroke="#e11d48" strokeWidth={9} strokeLinejoin="round" {...draw(ph)} />
            </g>
          )}
          {pst > 0 && <>{star(62, 92, 28)}{star(340, 92, 28)}{star(250, 430, 34)}{star(340, 470, 20)}</>}
          {psu > 0 && (
            <g stroke="#f59e0b" strokeWidth={8} strokeLinecap="round">
              {Array.from({ length: 8 }, (_, i) => <line key={i} x1={110} y1={372} x2={110} y2={352} transform={`rotate(${i * 45} 110 425)`} {...draw(psu)} />)}
              <circle cx={110} cy={425} r={38} fill="#fde047" fillOpacity={psu} {...draw(psu)} />
              {psu > 0.8 && <><circle cx={98} cy={418} r={4.5} fill="#334155" stroke="none" /><circle cx={122} cy={418} r={4.5} fill="#334155" stroke="none" />
                <path d="M96 434 Q110 446 124 434" fill="none" stroke="#334155" strokeWidth={5} /></>}
            </g>
          )}
        </g>
      </svg>
    );
  };

/** Wind swooshes (fanning). */
const Swooshes: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return (
    <svg width={1080} height={1920} style={FULL}>
      {[0, 1, 2].map((i) => {
        const t = ((f - at + i * 8) % 24) / 24;
        return <path key={i} d={`M${x + t * 120} ${y + i * 50 - 50} q 50 -26 100 0`} fill="none" stroke="#7dd3fc" strokeWidth={10} strokeLinecap="round" opacity={Math.sin(t * Math.PI)} />;
      })}
    </svg>
  );
};

/* ---------- the kitchen ---------- */

const Kitchen: React.FC<{ minute?: number; hour?: number; clock?: boolean; table?: boolean; tableX?: number; tableW?: number }> = ({ minute = 0, hour = 90, clock = true, table = true, tableX, tableW }) => (
  <>
    <Room wall="#fde2e4" time="day" />
    <Bunting />
    {clock && <WallClock x={200} y={520} r={88} minute={minute} hour={hour} />}
    {table && <Table x={tableX} w={tableW} />}
  </>
);

// Clock times through the story: it barely moves while Mimi waits, then the hands race while they make the card.
const T_WAIT = 24, T_LATER_MIN = 24, T_LATER_HOUR = 122;

// The opening picture: Mimi with her frosting bowl next to the warm, steaming cake. Reused for the last line (loop).
const Opening: React.FC<{ at?: number; mood?: Mood; lookAtYou?: boolean }> = ({ at = 0, mood = "excited", lookAtYou }) => (
  <>
    <Kitchen minute={0} />
    <Cake uid="op" steam at={at} />
    <Character id="mimi" x={215} y={GROUND} size={0.88} mood={mood} pose="hold" holding="frosting" look={lookAtYou ? [0, 0.3] : [1, 0.5]} at={at} />
  </>
);

// L0  HOOK (Wish): "Mimi had one big wish: to frost Pip's birthday cake right now!"
const L0 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Opening at={sec(0.05)} />
      <Bubble x={720} y={520} thought tail="down-left" at={at("wish")}>
        <svg width={300} height={245} viewBox="-190 -270 380 310" style={{ display: "block" }}><CakeG uid="wish" frost={1} sprinkles={-100} /></svg>
      </Bubble>
      <Show at={at("now")}><Shake at={at("now")} dur={24} amount={10}><Txt x={540} y={300} size={116} color="#db2777" stroke rotate={-5}>RIGHT NOW!</Txt></Shake></Show>
    </>
  );
};

// L1  Tula: "Not yet, Mimi. A warm cake has to cool first."
const L1 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Kitchen minute={0} />
      <Cake uid="l1" steam />
      <Character id="mimi" x={215} y={GROUND} size={0.85} mood={frame >= at("not") ? "surprised" : "excited"} pose="hold" holding="frosting" look={[1, -0.2]} />
      <Character id="tula" x={845} y={GROUND} size={0.85} mood="happy" pose="open" face="left" look={[-1, -0.1]} />
      <Txt x={540} y={360} size={96} bg="#f97316" at={at("not")}>Not yet!</Txt>
      <Icon name="thermometer" x={720} y={640} size={150} color="#ef4444" at={at("warm")} />
      <Txt x={540} y={510} size={88} bg="#38bdf8" at={at("cool")}>Cool first</Txt>
    </>
  );
};

// L2  Tula: "Or the frosting will melt and slide right off!"  (Tula imagines it in a thought bubble)
const L2 = () => {
  const { at, frame } = useLine();
  const melt = ease(frame, at("melt"), Math.max(20, at("off", 1, "e") - at("melt")));
  return (
    <>
      <Kitchen minute={0} />
      <Cake uid="l2" steam />
      <Character id="mimi" x={215} y={GROUND} size={0.85} mood={frame >= at("melt") ? "worried" : "neutral"} pose="hold" holding="frosting" look={[1, -0.6]} />
      <Character id="tula" x={845} y={GROUND} size={0.85} mood="thinking" pose="think" face="left" look={[-0.6, -0.8]} />
      <Bubble x={560} y={520} thought tail="down-right" at={at("frosting")}>
        <svg width={360} height={300} viewBox="-190 -290 380 320" style={{ display: "block" }}><CakeG uid="melt" frost={1} melt={melt} steam /></svg>
      </Bubble>
      <Txt x={250} y={300} size={88} color="#db2777" stroke rotate={-6} at={at("melt")}>Melt!</Txt>
      <Show at={at("slide")}><Shake at={at("slide")} dur={20} amount={8}><Txt x={830} y={300} size={88} color="#db2777" stroke rotate={6}>Slide!</Txt></Shake></Show>
    </>
  );
};

// L3  "Mimi stared at the clock. Tick, tock. Tick, tock."  (big clock, the minute hand ticks on every word)
const L3 = () => {
  const { at, frame } = useLine();
  const ticks = [at("tick", 1), at("tock", 1), at("tick", 2), at("tock", 2)];
  const n = ticks.filter((t) => frame >= t).length;
  const words: [string, number, number, number][] = [["TICK!", ticks[0], 300, -8], ["TOCK!", ticks[1], 860, 8], ["TICK!", ticks[2], 300, -8], ["TOCK!", ticks[3], 860, 8]];
  return (
    <>
      <Kitchen clock={false} table={false} />
      <Shake at={n ? ticks[n - 1] : 0} dur={8} amount={n ? 5 : 0}><WallClock x={620} y={610} r={230} minute={n * 6} hour={90} /></Shake>
      <Character id="mimi" x={210} y={GROUND} size={0.82} mood="neutral" pose="hold" holding="frosting" look={[0.8, -1]} />
      {words.map(([w, t, x, r], i) => <Show key={i} at={t} until={ticks[i + 1] ?? Infinity}><Txt x={x} y={330} size={100} color="#7c3aed" stroke rotate={r}>{w}</Txt></Show>)}
    </>
  );
};

// L4  "She fanned the cake with a book. Flap, flap, flap!"  (her arm flaps the book up and down)
const L4 = () => {
  const { at, frame } = useLine();
  const fan = at("fanned");
  const pose: Pose = frame >= fan && Math.floor((frame - fan) / 7) % 2 === 1 ? "point" : "hold";
  const flaps: [number, number, number][] = [[at("flap", 1), 260, 340], [at("flap", 2), 540, 470], [at("flap", 3), 820, 340]];
  return (
    <>
      <Kitchen minute={T_WAIT} />
      <Cake uid="l4" steam />
      <Character id="mimi" x={230} y={GROUND} size={0.88} mood="thinking" pose={pose} holding="book" look={[1, 0.3]} />
      <Character id="tula" x={850} y={GROUND} size={0.8} mood="happy" face="left" look={[-1, 0.2]} />
      <Swooshes x={360} y={780} at={fan} />
      {flaps.map(([t, x, y], i) => <Show key={i} at={t}><Shake at={t} dur={14} amount={8}><Txt x={x} y={y} size={84} color="#0284c7" stroke rotate={i % 2 ? 6 : -6}>FLAP!</Txt></Shake></Show>)}
    </>
  );
};

// L5  Mimi: "It's still warm! Waiting takes forever!"
const L5 = () => {
  const { at, frame } = useLine();
  const sad = frame >= at("forever");
  return (
    <>
      <Kitchen minute={T_WAIT} />
      <Cake uid="l5" steam />
      <Character id="mimi" x={225} y={GROUND} size={0.9} mood={sad ? "sad" : "worried"} pose={sad ? "shrug" : "point"} look={sad ? [0, 0.4] : [1, 0.4]} />
      <Character id="tula" x={850} y={GROUND} size={0.8} mood="neutral" face="left" look={[-1, 0.1]} />
      <Txt x={540} y={360} size={92} bg="#f97316" at={at("warm")}>Still warm!</Txt>
      <Txt x={540} y={520} size={104} color="#7c3aed" stroke rotate={-4} at={at("forever")}>Forever!</Txt>
    </>
  );
};

// L6  Tula: "Let's make Pip a birthday card while we wait."
const L6 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <Kitchen minute={T_WAIT} />
      <Cake uid="l6" steam />
      <Character id="mimi" x={215} y={GROUND} size={0.85} mood={frame >= at("card") ? "excited" : "sad"} look={[1, -0.3]} jump={at("wait")} />
      <Character id="tula" x={845} y={GROUND} size={0.85} mood="happy" pose="hold" holding="crayon" face="left" look={[-1, -0.3]} />
      <BirthdayCard x={540} y={470} w={250} at={at("card")} title={at("card") + 6} tilt={-4} />
      <Sparkles x={540} y={470} at={at("card")} spread={200} />
    </>
  );
};

/** Close-up on the card, the two artists on either side. */
const CardTable: React.FC<{ mimi?: Partial<React.ComponentProps<typeof Character>>; tula?: Partial<React.ComponentProps<typeof Character>>; minute: number; hour: number; children: React.ReactNode }> =
  ({ mimi = {}, tula = {}, minute, hour, children }) => (
    <>
      <Kitchen minute={minute} hour={hour} table={false} />
      <Character id="mimi" x={175} y={GROUND} size={0.75} mood="happy" pose="hold" holding="crayon" look={[1, -0.8]} {...mimi} />
      <Character id="tula" x={905} y={GROUND} size={0.72} mood="happy" pose="hold" holding="crayon" face="left" look={[-1, -0.8]} {...tula} />
      {children}
    </>
  );

// L7  "Mimi drew a bunny. Tula drew a big, wobbly heart."
const L7 = () => {
  const { at, frame } = useLine();
  const tulaTurn = frame >= at("tula");
  return (
    <CardTable minute={T_WAIT} hour={90} mimi={{ mood: tulaTurn ? "happy" : "excited", look: tulaTurn ? [1, -0.4] : [1, -0.8] }} tula={{ mood: tulaTurn ? "excited" : "happy" }}>
      <BirthdayCard x={540} y={560} w={450} title={-100} bunny={at("bunny")} heart={at("heart")} tilt={-2} />
      <Txt x={540} y={1060} size={70} bg="#ec4899" at={at("bunny")} out={at("tula")}>a bunny!</Txt>
      <Txt x={540} y={1060} size={70} bg="#e11d48" at={at("wobbly")}>wobbly heart</Txt>
    </CardTable>
  );
};

// L8  "They added stars and a smiling sun. Giggle, giggle!"  (the clock hands race: time flies when you're having fun)
const L8 = () => {
  const { at, frame, dur } = useLine();
  const spin = ease(frame, 0, dur);
  const g1 = at("giggle", 1), g2 = at("giggle", 2);
  return (
    <CardTable minute={T_WAIT + spin * 360} hour={90 + spin * (T_LATER_HOUR - 90)}
      mimi={{ mood: frame >= g1 ? "excited" : "happy", jump: g1, look: frame >= g1 ? [1, 0] : [1, -0.8] }}
      tula={{ mood: frame >= g1 ? "excited" : "happy", jump: g2, look: frame >= g1 ? [-1, 0] : [-1, -0.8] }}>
      <BirthdayCard x={540} y={560} w={450} title={-100} bunny={-100} heart={-100} stars={at("stars")} sun={at("sun")} tilt={-2} />
      <Sparkles x={540} y={560} at={at("stars")} spread={280} />
      <Show at={g1}><Shake at={g1} dur={16} amount={8}><Txt x={330} y={1040} size={84} color="#db2777" stroke rotate={-8}>giggle!</Txt></Shake></Show>
      <Show at={g2}><Shake at={g2} dur={16} amount={8}><Txt x={750} y={1100} size={84} color="#7c3aed" stroke rotate={8}>giggle!</Txt></Shake></Show>
    </CardTable>
  );
};

// L9  Mimi: "Is the cake cool already? That was fast!"
const L9 = () => {
  const { at, frame } = useLine();
  const fast = frame >= at("fast");
  return (
    <>
      <Kitchen minute={T_LATER_MIN} hour={T_LATER_HOUR} />
      <Cake uid="l9" />
      <Character id="mimi" x={215} y={GROUND} size={0.88} mood={fast ? "excited" : "surprised"} pose={fast ? "cheer" : "point"} look={fast ? [0.3, 0.2] : [1, 0.4]} jump={at("fast")} />
      <Character id="tula" x={845} y={GROUND} size={0.85} mood="happy" face="left" look={[-1, 0.2]} />
      <Txt x={540} y={360} size={96} bg="#38bdf8" at={at("cool")}>Cool!</Txt>
      <Mark kind="check" x={700} y={640} size={150} at={at("already")} />
      <Txt x={540} y={520} size={110} color="#db2777" stroke rotate={-4} at={at("fast")}>So fast!</Txt>
      <Sparkles x={200} y={520} at={at("cake")} spread={120} />
    </>
  );
};

// L10  "Swish, swish! Pink frosting, then sprinkles. Nothing melted!"  (close-up on the cake)
const L10 = () => {
  const { at, frame, sec } = useLine();
  const s0 = sec(0.05), s1 = Math.max(at("pink", 1, "e") + 10, s0 + 40);
  const fr = ease(frame, s0, s1 - s0);
  const spoonX = 330 + fr * 440;
  return (
    <>
      <Kitchen minute={T_LATER_MIN} hour={T_LATER_HOUR} clock={false} table={false} />
      <svg width={1080} height={1920} style={FULL}><rect x={60} y={1170} width={960} height={40} rx={16} fill="#fdf2f8" stroke="#f9a8d4" strokeWidth={6} /></svg>
      <Cake uid="l10" x={540} y={1180} s={1.75} frost={fr} sprinkles={at("sprinkles")} />
      {frame < s1 + 6 && <Icon name="spoon" x={spoonX} y={760 + Math.sin(frame / 4) * 14} size={170} color="#cbd5e1" rotate={-60} />}
      <Show at={at("swish", 1)} until={at("pink")}><Txt x={300} y={340} size={92} color="#db2777" stroke rotate={-6}>swish!</Txt></Show>
      <Show at={at("swish", 2)} until={at("pink")}><Txt x={780} y={340} size={92} color="#db2777" stroke rotate={6}>swish!</Txt></Show>
      <Txt x={540} y={340} size={92} bg="#f472b6" at={at("pink")} out={at("sprinkles")}>Pink frosting</Txt>
      <Txt x={540} y={340} size={96} bg="#8b5cf6" at={at("sprinkles")} out={at("nothing")}>Sprinkles!</Txt>
      <Sparkles x={540} y={830} at={at("sprinkles")} spread={300} count={9} />
      <Txt x={540} y={340} size={88} bg="#16a34a" at={at("nothing")}>Nothing melted!</Txt>
      <Mark kind="check" x={880} y={520} size={130} at={at("melted")} />
    </>
  );
};

/** Party layout: smaller table and cake in the middle, Mimi left, Pip right. */
const PARTY = { tableX: 540, tableW: 360 };

// L11  "Knock, knock! In hopped Pip for the party."
const L11 = () => {
  const { at, frame, sec } = useLine();
  const k1 = at("knock", 1), k2 = at("knock", 2), hop = at("hopped");
  const hopY = frame >= hop ? -Math.abs(Math.sin((frame - hop) / 8)) * 60 : 0;
  return (
    <>
      <Kitchen minute={T_LATER_MIN} hour={T_LATER_HOUR} {...PARTY} />
      <Cake uid="l11" s={0.82} frost={1} sprinkles={-100} />
      <Character id="mimi" x={205} y={GROUND} size={0.85} mood={frame >= hop ? "excited" : frame >= k1 ? "surprised" : "happy"} look={[1, -0.1]} jump={at("party")} />
      <Move at={hop} dur={Math.max(30, at("party") - hop)} by={[-400, 0]}>
        <Character id="pip" x={1270} y={GROUND + hopY} size={0.8} mood="excited" pose="wave" face="left" look={[-1, 0]} />
      </Move>
      <Show at={k1} until={hop}><Shake at={k1} dur={14} amount={10}><Txt x={760} y={400} size={96} color="#92400e" stroke rotate={-6}>KNOCK!</Txt></Shake></Show>
      <Show at={k2} until={hop}><Shake at={k2} dur={14} amount={10}><Txt x={760} y={540} size={96} color="#92400e" stroke rotate={6}>KNOCK!</Txt></Shake></Show>
      <Txt x={540} y={380} size={100} bg="#f472b6" at={at("party")}>Party!</Txt>
      <Sparkles x={540} y={880} at={sec(0.05)} spread={160} />
    </>
  );
};

// L12  Pip: "Wow! A cake and a card? For me?"
const L12 = () => {
  const { at, frame, sec } = useLine();
  return (
    <>
      <Kitchen minute={T_LATER_MIN} hour={T_LATER_HOUR} {...PARTY} />
      <Cake uid="l12" s={0.82} frost={1} sprinkles={-100} />
      <Character id="mimi" x={200} y={GROUND} size={0.85} mood="happy" pose="hold" look={[1, -0.1]} />
      <BirthdayCard x={285} y={860} w={150} done tilt={-8} />
      <Character id="pip" x={865} y={GROUND} size={0.8} mood={frame >= at("me") ? "surprised" : "excited"} pose={frame >= at("me") ? "open" : "cheer"} face="left" look={frame >= at("card") ? [-1, 0.2] : [-1, 0.4]} jump={sec(0.05)} />
      <Show at={sec(0.02)}><Shake at={sec(0.02)} dur={20} amount={8}><Txt x={540} y={340} size={130} color="#db2777" stroke rotate={-5}>WOW!</Txt></Shake></Show>
      <Sparkles x={540} y={860} at={at("cake")} spread={170} />
      <Sparkles x={285} y={860} at={at("card")} spread={120} />
      <Txt x={540} y={520} size={88} bg="#8b5cf6" at={at("me")}>For me?</Txt>
    </>
  );
};

// L13  Mimi: "Happy birthday, Pip! We made the card while we waited!"  (the card goes to Pip)
const L13 = () => {
  const { at } = useLine();
  const give = at("card");
  return (
    <>
      <Kitchen minute={T_LATER_MIN} hour={T_LATER_HOUR} {...PARTY} />
      <Cake uid="l13" s={0.82} frost={1} sprinkles={-100} />
      <Character id="mimi" x={200} y={GROUND} size={0.85} mood="excited" pose="cheer" look={[1, -0.1]} jump={at("happy")} />
      <Character id="pip" x={865} y={GROUND} size={0.8} mood="excited" pose="hold" face="left" look={[-1, 0.2]} />
      <Move at={give} dur={30} by={[480, 0]}><BirthdayCard x={300} y={640} w={170} done tilt={-6} /></Move>
      <Txt x={540} y={350} size={92} bg="#f472b6" at={at("happy")}>Happy Birthday!</Txt>
      <Hearts x={760} y={760} at={give + 20} count={5} />
      <Sparkles x={540} y={860} at={at("happy")} spread={200} />
    </>
  );
};

// L14  The lesson: "Waiting is easier when you do something fun!"
const L14 = () => {
  const { at } = useLine();
  return (
    <>
      <Kitchen minute={T_LATER_MIN} hour={T_LATER_HOUR} table={false} />
      <Character id="mimi" x={200} y={GROUND} size={0.8} mood="happy" pose="hold" holding="crayon" look={[0.4, 0.2]} />
      <Character id="pip" x={540} y={GROUND} size={0.78} mood="happy" pose="hold" look={[0, 0.3]} />
      <BirthdayCard x={560} y={1010} w={140} done />
      <Character id="tula" x={885} y={GROUND} size={0.75} mood="happy" pose="hold" holding="crayon" face="left" look={[-0.4, 0.2]} />
      <Txt x={540} y={370} size={88} bg="#ec4899" at={at("waiting")}>Waiting is easier</Txt>
      <Txt x={540} y={520} size={120} color="#7c3aed" stroke at={at("fun")}>WITH FUN!</Txt>
      <Hearts x={540} y={760} at={at("fun")} count={6} />
    </>
  );
};

// L15  Question to the viewer, back at the opening picture (loops into "Mimi had one big wish...").
const L15 = () => {
  const { at, sec } = useLine();
  return (
    <>
      <Opening at={sec(0.05)} mood="happy" lookAtYou />
      <Bubble x={720} y={540} thought tail="down-left" at={at("fun")}>
        <span style={{ display: "flex", alignItems: "center", gap: 12 }}><Glyph name="crayon" size={100} color="#ec4899" /><Glyph name="book" size={100} color="#3b82f6" /><Glyph name="ball" size={100} color="#f97316" /></span>
      </Bubble>
      <Txt x={540} y={330} size={104} bg="#7c3aed" at={at("you")}>And YOU?</Txt>
    </>
  );
};

export default episode({
  id: "e09",
  timing,
  world: "story",
  accent: "#f472b6",
  flags: { pastel: true },
  scenes: [L0, L1, L2, L3, L4, L5, L6, L7, L8, L9, L10, L11, L12, L13, L14, L15],
});
