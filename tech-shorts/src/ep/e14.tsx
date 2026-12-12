// e14: Fizz and the Lumpy Scarf  (gratitude: on gift night Fizz wished for a shiny bell, but Mimi's present goes "squish":
// a long, lumpy, very purple scarf she knitted herself. Fizz frowns and almost says "I don't really...", then sees Mimi's
// shy smile and the bits of yarn on her paws. He says thank you. That night, out in the snow, the wind blows, Bobo's nose
// gets cold, and the extra-long scarf is long enough to snuggle all three friends. Now Fizz really loves it.)
// Places (new): Fizz's cosy room at night (snow falling past the window, twinkly lights) + the snowy hill outside his house at night.
// Hook: Wish. Style: storybook chapters. Music: chill.
import React from "react";
import { useCurrentFrame } from "remotion";
import timing from "../timing/e14.json";
import {
  episode, useLine, Sky, Room, House, Character, Icon, Txt, Bubble, Glyph, Sparkles, Hearts,
  Move, Shake, Show, Pop, ease, shade, GROUND,
} from "../kit";
import type { Mood, Pose } from "../kit";

const FULL: React.CSSProperties = { position: "absolute", inset: 0 };
const FOX = "#fb923c", FOX_D = shade(FOX, -0.35);
const PURPLE = "#a855f7";

/** Screen point of a spot in a character's 200x270 drawing space (feet at x, GROUND). */
const pt = (x: number, size: number, u: number, v: number, face: "left" | "right" = "right"): [number, number] => {
  const k = 2.6 * size, top = GROUND - 270 * k + 10 * size;
  const uu = face === "left" ? 200 - u : u;
  return [x + (uu - 100) * k, top + v * k];
};

/* ---------- the scarf ---------- */

type P = [number, number];
/** Smooth curve through points (Catmull-Rom), returned as many small points. */
const curve = (pts: P[], per = 26): P[] => {
  const out: P[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < per; s++) {
      const t = s / per, t2 = t * t, t3 = t2 * t;
      const c = (a: number, b: number, cc: number, d: number) => 0.5 * (2 * b + (-a + cc) * t + (2 * a - 5 * b + 4 * cc - d) * t2 + (-a + 3 * b - 3 * cc + d) * t3);
      out.push([c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

/** Mimi's hand-knitted scarf as a long band along a path: stripes, lumps and fringe. reveal 0..1 draws it out from the first point. */
const ScarfBand: React.FC<{ pts: P[]; reveal?: number; w?: number; lumps?: number; fringeStart?: boolean }> = ({ pts, reveal = 1, w = 52, lumps = 1, fringeStart }) => {
  const all = curve(pts);
  const K = Math.max(2, Math.round(reveal * (all.length - 1)) + 1);
  const s = all.slice(0, K);
  if (reveal <= 0) return null;
  const d = "M" + s.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L");
  const dark = shade(PURPLE, -0.35), light = shade(PURPLE, 0.45), mid = shade(PURPLE, 0.15);
  const nrm = (i: number): P => {
    const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    return [-dy / L, dx / L];
  };
  const fringe = (i: number, dir: 1 | -1) => {
    const [nx, ny] = nrm(i), [px, py] = s[i];
    const tx = ny * -1 * dir, ty = nx * dir; // along the band, outward
    return [-0.36, -0.12, 0.12, 0.36].map((o, j) => (
      <line key={`${i}${j}`} x1={px + nx * w * o} y1={py + ny * w * o} x2={px + nx * w * o + tx * 26} y2={py + ny * w * o + ty * 26} stroke={dark} strokeWidth={6} strokeLinecap="round" />
    ));
  };
  return (
    <svg width={1080} height={1920} style={FULL}>
      <path d={d} stroke={dark} strokeWidth={w + 8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={PURPLE} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {s.map((p, i) => {
        if (i % 12 !== 6) return null;
        const [nx, ny] = nrm(i);
        return <line key={`s${i}`} x1={p[0] - nx * w * 0.46} y1={p[1] - ny * w * 0.46} x2={p[0] + nx * w * 0.46} y2={p[1] + ny * w * 0.46} stroke={light} strokeWidth={10} />;
      })}
      {lumps > 0 && s.map((p, i) => {
        if (i % 8 !== 2) return null;
        const [nx, ny] = nrm(i), o = (i % 16 === 2 ? 1 : -1) * w * 0.16;
        return <ellipse key={`l${i}`} cx={p[0] + nx * o} cy={p[1] + ny * o} rx={w * 0.27 * lumps} ry={w * 0.31 * lumps} fill={i % 24 === 2 ? light : mid} stroke={dark} strokeWidth={2.5} />;
      })}
      {reveal >= 0.99 && fringe(s.length - 1, 1)}
      {fringeStart && fringe(0, -1)}
    </svg>
  );
};

/** A purple yarn ball with a loose strand going to (tx, ty). */
const YarnBall: React.FC<{ x: number; y: number; r?: number; to?: P; at?: number }> = ({ x, y, r = 62, to, at }) => {
  const f = useCurrentFrame();
  if (at !== undefined && f < at) return null;
  const dark = shade(PURPLE, -0.35);
  return (
    <svg width={1080} height={1920} style={FULL}>
      {to && <path d={`M${x - r * 0.6} ${y - r * 0.5} Q${(x + to[0]) / 2} ${Math.max(y, to[1]) + 40} ${to[0]} ${to[1]}`} stroke={PURPLE} strokeWidth={7} fill="none" strokeLinecap="round" />}
      <circle cx={x} cy={y} r={r} fill={PURPLE} stroke={dark} strokeWidth={5} />
      {[-0.5, 0, 0.5].map((o) => <path key={o} d={`M${x - r * 0.85} ${y + o * r} Q${x} ${y + o * r - r * 0.5} ${x + r * 0.85} ${y + o * r}`} stroke={shade(PURPLE, 0.4)} strokeWidth={5} fill="none" />)}
      <path d={`M${x - r * 0.3} ${y - r * 0.9} Q${x + r * 0.4} ${y} ${x - r * 0.1} ${y + r * 0.95}`} stroke={dark} strokeWidth={4} fill="none" />
    </svg>
  );
};

/** Little loose bits of yarn stuck on a paw. */
const YarnBits: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <svg width={1080} height={1920} style={FULL}>
    {[[-26, -10, 1], [8, 14, -1], [22, -18, 1]].map(([dx, dy, s], i) => (
      <path key={i} d={`M${x + dx - 18} ${y + dy} q9 ${-14 * s} 18 0 t18 0 t14 -6`} stroke={PURPLE} strokeWidth={7} fill="none" strokeLinecap="round" />
    ))}
  </svg>
);

/* ---------- gifts ---------- */

/** A wrapped present. y = its bottom. q 0..1 = squish (soft gift), lid 0..1 = lid lifted off (box). */
const Gift: React.FC<{ x: number; y: number; w?: number; h?: number; q?: number; lid?: number; soft?: boolean; color?: string; at?: number; lidTo?: [number, number, number] }> = ({ x, y, w = 260, h = 190, q = 0, lid = 0, soft = true, color = "#14b8a6", at, lidTo = [-40, -150, -24] }) => {
  const f = useCurrentFrame();
  if (at !== undefined && f < at) return null;
  const pop = at === undefined ? 1 : 0.4 + 0.6 * ease(f, at, 10);
  const dark = shade(color, -0.35), light = shade(color, 0.5);
  const rx = soft ? 44 : 14;
  const lidH = soft ? 0 : 46;
  return (
    <svg width={1080} height={1920} style={FULL}>
      <g transform={`translate(${x} ${y}) scale(${(1 + 0.16 * q) * pop} ${(1 - 0.24 * q) * pop})`}>
        <rect x={-w / 2} y={-h} width={w} height={h} rx={rx} fill={color} stroke={dark} strokeWidth={6} />
        {[[-0.3, -0.75], [0.28, -0.55], [-0.12, -0.3], [0.34, -0.18], [-0.36, -0.2], [0.05, -0.8]].map(([dx, dy], i) => <circle key={i} cx={dx * w} cy={dy * h} r={w * 0.04} fill={light} />)}
        <rect x={-15} y={-h} width={30} height={h} fill="#ef4444" stroke="#b91c1c" strokeWidth={3} />
        {soft && <rect x={-w / 2} y={-h * 0.56} width={w} height={28} fill="#ef4444" stroke="#b91c1c" strokeWidth={3} />}
        <g transform={`translate(${lid * lidTo[0]} ${lid * lidTo[1]}) rotate(${lid * lidTo[2]})`}>
          {!soft && <><rect x={-w / 2 - 14} y={-h - lidH + 6} width={w + 28} height={lidH} rx={10} fill={color} stroke={dark} strokeWidth={6} />
            <rect x={-15} y={-h - lidH + 6} width={30} height={lidH} fill="#ef4444" stroke="#b91c1c" strokeWidth={3} /></>}
          <ellipse cx={-34} cy={-h - lidH - 14} rx={36} ry={22} fill="#ef4444" stroke="#b91c1c" strokeWidth={4} transform={`rotate(-20 -34 ${-h - lidH - 14})`} />
          <ellipse cx={34} cy={-h - lidH - 14} rx={36} ry={22} fill="#ef4444" stroke="#b91c1c" strokeWidth={4} transform={`rotate(20 34 ${-h - lidH - 14})`} />
          <circle cx={0} cy={-h - lidH - 10} r={16} fill="#dc2626" stroke="#b91c1c" strokeWidth={4} />
        </g>
      </g>
    </svg>
  );
};

/** Fizz hugging the squishy present to his chest (custom arms + paws on the sides of the gift). */
const FizzWithGift: React.FC<{ x?: number; size?: number; q?: number; mood?: Mood; look?: [number, number]; scarf?: boolean }> = ({ x = 640, size = 0.95, q = 0, mood = "happy", look = [-0.2, 0.6], scarf }) => {
  const k = 2.6 * size;
  const w = 290 * (size / 0.95), h = 200 * (size / 0.95), bottom = GROUND - 30;
  const half = (w / 2) * (1 + 0.16 * q), py = bottom - h * (1 - 0.24 * q) * 0.52;
  const [lsx, lsy] = pt(x, size, 50, 172), [rsx, rsy] = pt(x, size, 150, 172);
  const arm = (sx: number, sy: number, px: number) => <path d={`M${sx} ${sy} Q${(sx + px) / 2 + (px < x ? -20 : 20)} ${(sy + py) / 2} ${px} ${py}`} stroke={FOX} strokeWidth={22 * k} fill="none" strokeLinecap="round" />;
  return (
    <>
      <Character id="fizz" x={x} y={GROUND} size={size} mood={mood} noArms look={look} scarf={scarf ? PURPLE : undefined} />
      <svg width={1080} height={1920} style={FULL}>
        <g stroke={FOX_D} strokeWidth={22 * k + 7} fill="none" strokeLinecap="round">
          <path d={`M${lsx} ${lsy} Q${(lsx + x - half) / 2 - 20} ${(lsy + py) / 2} ${x - half} ${py}`} />
          <path d={`M${rsx} ${rsy} Q${(rsx + x + half) / 2 + 20} ${(rsy + py) / 2} ${x + half} ${py}`} />
        </g>
        {arm(lsx, lsy, x - half)}{arm(rsx, rsy, x + half)}
      </svg>
      <Gift x={x} y={bottom} w={w} h={h} q={q} />
      <svg width={1080} height={1920} style={FULL}>
        {[x - half, x + half].map((px) => <circle key={px} cx={px} cy={py} r={13 * k} fill={FOX} stroke={FOX_D} strokeWidth={5} />)}
      </svg>
    </>
  );
};

/* ---------- places ---------- */

const BULBS = ["#ef4444", "#facc15", "#22c55e", "#3b82f6", "#ec4899", "#f97316"];

/** Twinkly string lights along the top of the wall. */
const Lights: React.FC<{ y?: number }> = ({ y = 250 }) => {
  const f = useCurrentFrame();
  const yAt = (x: number) => y + 70 * 4 * (x / 1080) * (1 - x / 1080);
  return (
    <svg width={1080} height={1920} style={FULL}>
      <path d={`M-20 ${y} Q540 ${y + 140} 1100 ${y}`} stroke="#334155" strokeWidth={4} fill="none" />
      {Array.from({ length: 12 }, (_, i) => {
        const x = 45 + i * 90, yy = yAt(x) + 6, on = 0.55 + 0.45 * Math.abs(Math.sin(f / 14 + i * 1.3));
        const c = BULBS[i % BULBS.length];
        return <g key={i}><circle cx={x} cy={yy + 18} r={30} fill={c} opacity={0.25 * on} /><rect x={x - 7} y={yy - 4} width={14} height={12} rx={3} fill="#475569" />
          <ellipse cx={x} cy={yy + 20} rx={13} ry={17} fill={c} opacity={0.6 + 0.4 * on} /></g>;
      })}
    </svg>
  );
};

/** Falling snow. drift = how far the wind has pushed it sideways (px), n = flakes, inside = clip to the room window. */
const Snow: React.FC<{ drift?: number; n?: number; inside?: boolean }> = ({ drift = 0, n = 46, inside }) => {
  const f = useCurrentFrame();
  const box = inside ? { x0: 650, x1: 930, y0: 340, y1: 620 } : { x0: -40, x1: 1120, y0: 170, y1: 1360 };
  const W = box.x1 - box.x0, H = box.y1 - box.y0;
  return (
    <svg width={1080} height={1920} style={FULL}>
      {inside && <defs><clipPath id="e14win"><rect x={650} y={340} width={280} height={280} rx={10} /></clipPath></defs>}
      <g clipPath={inside ? "url(#e14win)" : undefined}>
        {Array.from({ length: n }, (_, i) => {
          const sp = 1.4 + (i % 4) * 0.45, r = (inside ? 4 : 6) + (i % 3) * 3;
          const y = box.y0 + (((i * 211) % H) + f * sp) % H;
          const x = box.x0 + ((((i * 263) % W) + f * 0.3 + drift * (0.7 + (i % 3) * 0.2) + Math.sin(f / 26 + i) * 14) % W + W) % W;
          return <circle key={i} cx={x} cy={y} r={r} fill="white" opacity={0.9} />;
        })}
      </g>
    </svg>
  );
};

/** Fizz's cosy room at night: warm wall, twinkly lights, snow past the window, a little potted pine. Floor = GROUND. */
const CosyRoom: React.FC = () => (
  <>
    <Room wall="#fdba74" time="night" />
    <Snow inside n={16} />
    <Lights />
    <svg width={1080} height={1920} style={FULL}>
      <path d="M60 1170 H170 L158 1232 H72 Z" fill="#b45309" stroke="#78350f" strokeWidth={5} strokeLinejoin="round" />
      {[0, 1, 2].map((t) => <path key={t} d={`M115 ${880 + t * 90} L${45 - t * 10} ${1010 + t * 70} H${185 + t * 10} Z`} fill={shade("#15803d", t * 0.06)} stroke="#14532d" strokeWidth={3} strokeLinejoin="round" />)}
      <path d="M115 846 L124 870 L150 872 L130 888 L137 914 L115 899 L93 914 L100 888 L80 872 L106 870 Z" fill="#facc15" stroke="#ca8a04" strokeWidth={3} />
      {[[90, 990, "#ef4444"], [140, 1050, "#3b82f6"], [100, 1110, "#ec4899"], [150, 1150, "#facc15"]].map(([cx, cy, c], i) => <circle key={i} cx={cx as number} cy={cy as number} r={11} fill={c as string} />)}
    </svg>
  </>
);

/** A snowy pine with white tips. */
const SnowPine: React.FC<{ x: number; y?: number; s?: number }> = ({ x, y = GROUND - 30, s = 1 }) => (
  <svg width={1080} height={1920} style={FULL}>
    <rect x={x - 14 * s} y={y - 60 * s} width={28 * s} height={70 * s} fill="#78350f" />
    {[0, 1, 2].map((t) => {
      const top = y - (400 - t * 105) * s, base = y - (200 - t * 80) * s, half = (95 + t * 30) * s;
      return <g key={t}>
        <path d={`M${x} ${top} L${x - half} ${base} H${x + half} Z`} fill={shade("#166534", t * 0.05)} stroke="#14532d" strokeWidth={3} strokeLinejoin="round" />
        <path d={`M${x} ${top} L${x - half * 0.42} ${top + (base - top) * 0.42} Q${x} ${top + (base - top) * 0.52} ${x + half * 0.42} ${top + (base - top) * 0.42} Z`} fill="white" />
      </g>;
    })}
  </svg>
);

/** Outside Fizz's house on a snowy night: moon, stars, snowy hills, lit windows. Feet on GROUND. */
const SnowyNight: React.FC<{ drift?: number }> = ({ drift = 0 }) => (
  <>
    <Sky time="night" clouds={1} />
    <svg width={1080} height={1920} style={FULL}>
      <path d="M-50 1100 Q220 960 500 1060 Q780 950 1130 1050 V1920 H-50 Z" fill="#c7d2fe" />
      <path d={`M-50 ${GROUND - 70} Q300 ${GROUND - 160} 600 ${GROUND - 80} Q860 ${GROUND - 140} 1130 ${GROUND - 90} V1920 H-50 Z`} fill="#e0e7ff" />
      <rect x={-50} y={GROUND - 20} width={1180} height={700} fill="#f1f5ff" />
      {[[160, 1300, 90], [520, 1340, 120], [880, 1310, 100]].map(([cx, cy, rx], i) => <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={14} fill="#dbe4ff" />)}
    </svg>
    <SnowPine x={120} s={0.9} />
    <House x={850} y={GROUND - 10} scale={0.78} color="#fed7aa" roof="#be123c" light />
    <svg style={{ position: "absolute", left: 850 - 180 * 0.78, top: GROUND - 10 - 380 * 0.78, overflow: "visible" }} width={360 * 0.78} height={380 * 0.78} viewBox="0 0 360 380">
      <path d="M12 184 L180 34 L348 184 L330 180 Q300 160 270 172 Q240 150 210 166 Q180 140 150 166 Q120 150 90 172 Q60 160 30 180 Z" fill="white" />
      <rect x={246} y={52} width={42} height={16} rx={8} fill="white" />
    </svg>
    <Snow drift={drift} />
  </>
);

/** Shivering wrapper (tiny side-to-side wiggle). */
const Shiver: React.FC<{ on?: boolean; x: number; children: React.ReactNode }> = ({ on = true, x, children }) => {
  const f = useCurrentFrame();
  return <div style={{ ...FULL, transform: on ? `translateX(${Math.sin(f * 1.9) * 5}px)` : undefined, transformOrigin: `${x}px ${GROUND}px` }}>{children}</div>;
};

/* ---------- the three friends under one scarf ---------- */
const TRIO = { bobo: 240, fizz: 540, mimi: 840 };
const TRIO_SIZE = 0.85;
// Scarf over all three: from Fizz's neck out to the left end (Bobo) and to the right end (Mimi).
const LEFT_HALF: P[] = [[540, 1028], [400, 1072], [240, 1030], [150, 1060], [125, 1175]];
const RIGHT_HALF: P[] = [[540, 1028], [690, 1072], [840, 1030], [925, 1060], [940, 1175]];

const Trio: React.FC<{ reveal?: number; fizzScarf?: boolean; bobo?: Mood; mimi?: Mood; fizz?: Mood; shiver?: boolean; fizzPose?: Pose; jump?: number }> = ({ reveal = 1, fizzScarf, bobo = "happy", mimi = "happy", fizz = "happy", shiver, fizzPose = "idle", jump }) => (
  <>
    <Shiver on={shiver} x={TRIO.bobo}><Character id="bobo" x={TRIO.bobo} y={GROUND} size={TRIO_SIZE} mood={bobo} look={[1, -0.1]} jump={jump} /></Shiver>
    <Character id="fizz" x={TRIO.fizz} y={GROUND} size={TRIO_SIZE} mood={fizz} pose={fizzPose} look={[0, 0.1]} scarf={fizzScarf ? PURPLE : undefined} />
    <Shiver on={shiver} x={TRIO.mimi}><Character id="mimi" x={TRIO.mimi} y={GROUND} size={0.8} face="left" mood={mimi} look={[-1, -0.1]} jump={jump} /></Shiver>
    {reveal > 0 && <><ScarfBand pts={LEFT_HALF} reveal={reveal} w={48} /><ScarfBand pts={RIGHT_HALF} reveal={reveal} w={48} /></>}
  </>
);

/* ---------- scenes ---------- */

// Opening picture (reused by the last line for the loop): Fizz in his cosy room hugging a squishy present, Bobo watching.
const Opening: React.FC<{ q?: number; fizz?: Mood; bobo?: { mood?: Mood; pose?: Pose; look?: [number, number] } }> = ({ q = 0, fizz = "happy", bobo = {} }) => (
  <>
    <CosyRoom />
    <Character id="bobo" x={250} y={GROUND} size={0.85} mood={bobo.mood ?? "happy"} pose={bobo.pose ?? "idle"} look={bobo.look ?? [1, 0.2]} />
    <FizzWithGift x={660} q={q} mood={fizz} />
  </>
);

// 0  HOOK (Wish): "Fizz wished for a shiny bell. But his gift went... squish!"
const S0 = () => {
  const { at, frame } = useLine();
  const sq = at("squish");
  const q = frame < sq - 4 ? 0 : ease(frame, sq - 4, 8) * (1 - 0.5 * ease(frame, sq + 26, 20));
  return (
    <>
      <Opening q={q} fizz={frame >= sq ? "surprised" : frame >= at("wished") ? "excited" : "happy"} />
      <Bubble x={770} y={450} thought tail="down-left" size={90} at={at("wished")}><Glyph name="bell" size={150} color="#facc15" /></Bubble>
      <Show at={at("shiny")} until={sq}><Sparkles x={770} y={450} at={at("shiny")} spread={130} /></Show>
      <Show at={sq}><Shake at={sq} dur={20} amount={10}><Txt x={350} y={330} size={112} color={PURPLE} stroke rotate={-5}>SQUISH!</Txt></Shake></Show>
    </>
  );
};

// 1  "It was gift night at Fizz's cosy house."  (all three friends in the room; Mimi has a present)
const S1 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <CosyRoom />
      <Character id="bobo" x={210} y={GROUND} size={0.82} mood="happy" pose={frame >= at("gift") ? "wave" : "idle"} look={[1, -0.1]} />
      <Character id="fizz" x={520} y={GROUND} size={0.88} mood={frame >= at("cosy") ? "excited" : "happy"} look={[0.2, -0.2]} jump={at("cosy")} />
      <Move at={0} dur={30} by={[-90, 0]}>
        <Character id="mimi" x={930} y={GROUND} size={0.8} face="left" mood="happy" walk={frame < 30} look={[-1, 0]} />
        <Gift x={790} y={1180} w={150} h={112} />
      </Move>
      <Txt x={540} y={330} size={100} bg="#ea580c" rotate={-3} at={at("gift")}>Gift night!</Txt>
      <Show at={at("cosy")}><Sparkles x={540} y={290} at={at("cosy")} spread={300} count={9} /></Show>
    </>
  );
};

// 2  Mimi: "I made it myself, Fizz. Open it!"  (Mimi holds out her present to Fizz)
const S2 = () => {
  const { at, frame } = useLine();
  const [gx, gy] = pt(760, 0.88, 203, 181, "left");
  return (
    <>
      <CosyRoom />
      <Character id="fizz" x={300} y={GROUND} size={0.9} mood={frame >= at("open") ? "excited" : "happy"} look={[1, 0.2]} jump={at("open")} />
      <Character id="mimi" x={760} y={GROUND} size={0.88} face="left" mood="happy" arms={[16, 80]} look={[-1, -0.1]} />
      <Gift x={gx + 10} y={gy + 75} w={180} h={130} />
      <Txt x={760} y={330} size={92} bg="#db2777" rotate={4} at={at("made")}>I made it!</Txt>
      <Pop at={at("open")}><Txt x={330} y={480} size={100} color="#0d9488" stroke rotate={-4}>Open it!</Txt></Pop>
    </>
  );
};

// 3  "Out came a scarf. Long, lumpy, and very purple!"  (Fizz lifts it up and up, and it keeps coming)
const S3 = () => {
  const { at, frame } = useLine();
  const out = at("out");
  const reveal = ease(frame, out, 70);
  const lumps = ease(frame, at("lumpy") - 4, 12);
  const [px, py] = pt(330, 0.95, 177, 125);
  return (
    <>
      <CosyRoom />
      <Gift x={150} y={GROUND - 20} w={170} h={120} soft={false} lid={1} />
      <Character id="fizz" x={330} y={GROUND} size={0.95} pose="cheer" mood={frame >= at("lumpy") ? "surprised" : "excited"} look={[1, -0.6]} />
      <ScarfBand pts={[[px, py], [610, 700], [740, 650], [840, 770], [890, 1000], [880, 1215], [760, 1235]]} reveal={reveal} lumps={lumps} />
      <Txt x={250} y={330} size={96} bg="#0ea5e9" rotate={-4} at={at("long")}>Long!</Txt>
      <Txt x={790} y={330} size={96} bg="#f59e0b" rotate={4} at={at("lumpy")}>Lumpy!</Txt>
      <Show at={at("purple")}><Shake at={at("purple")} dur={16} amount={8}><Txt x={540} y={490} size={118} color={PURPLE} stroke rotate={-2}>PURPLE!</Txt></Shake></Show>
    </>
  );
};

// Fizz holding the scarf in front of him, drooping from both paws.
const HeldScarf: React.FC<{ x: number; size: number }> = ({ x, size }) => {
  const [lx, ly] = pt(x, size, 35, 224), [rx, ry] = pt(x, size, 165, 224);
  return <ScarfBand pts={[[lx - 20, ly + 120], [lx, ly], [(lx + x) / 2, ly + 95], [x, ly + 112], [(rx + x) / 2, ly + 95], [rx, ry], [rx + 20, ry + 120]]} w={46} fringeStart />;
};

// 4  "Fizz frowned. It wasn't the shiny bell he wished for."
const S4 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <CosyRoom />
      <Character id="fizz" x={540} y={GROUND} size={1.02} mood={frame >= at("frowned") ? "sad" : "neutral"} look={frame >= at("shiny") ? [0.6, -0.7] : [0, 0.5]} />
      <HeldScarf x={540} size={1.02} />
      <Txt x={300} y={330} size={84} bg="#64748b" rotate={-4} at={at("frowned")}>Hmm...</Txt>
      <Bubble x={780} y={420} thought tail="down-left" size={90} at={at("shiny")}><Glyph name="bell" size={140} color="#facc15" /></Bubble>
      <Pop at={at("wasnt")}><Txt x={300} y={500} size={80} color="#475569" stroke rotate={-3}>No bell...</Txt></Pop>
    </>
  );
};

// 5  Fizz: "Um... I don't really..."  (he starts to say it; Mimi waits, hoping)
const S5 = () => {
  const { at, frame } = useLine();
  const [rx, ry] = pt(320, 0.92, 165, 224);
  return (
    <>
      <CosyRoom />
      <Character id="fizz" x={320} y={GROUND} size={0.92} mood={frame >= at("dont") ? "worried" : "thinking"} look={[1, 0.1]} />
      <ScarfBand pts={[[rx, ry], [rx + 10, ry + 70], [rx + 50, GROUND - 5], [rx + 160, GROUND + 5]]} w={44} fringeStart />
      <Character id="mimi" x={780} y={GROUND} size={0.88} face="left" mood="happy" pose="hold" look={[-1, -0.1]} />
      <Txt x={320} y={330} size={96} bg="#64748b" rotate={-4} at={at("um")}>Um...</Txt>
      <Pop at={at("dont")}><Txt x={460} y={490} size={76} color="#475569" stroke rotate={2}>I don't really...</Txt></Pop>
      <Show at={at("dont")}><Sparkles x={780} y={760} at={at("dont")} spread={120} count={5} color="#fde68a" /></Show>
    </>
  );
};

// 6  "Then he saw Mimi's shy smile, and bits of yarn on her paws."  (close on Mimi)
const S6 = () => {
  const { at, frame } = useLine();
  const size = 1.12, x = 560;
  const [lpx, lpy] = pt(x, size, 35, 224, "left"), [rpx, rpy] = pt(x, size, 165, 224, "left");
  return (
    <>
      <CosyRoom />
      <YarnBall x={900} y={GROUND - 30} r={64} to={[Math.min(lpx, rpx) + 10, lpy + 20]} />
      <Character id="mimi" x={x} y={GROUND} size={size} face="left" mood="happy" look={frame >= at("yarn") ? [-0.4, 0.8] : [-0.8, 0.1]} earTilt={8} />
      {frame >= at("yarn") && <><YarnBits x={lpx} y={lpy} /><YarnBits x={rpx} y={rpy} /></>}
      <Txt x={540} y={320} size={88} bg="#db2777" rotate={-3} at={at("shy")}>Shy smile</Txt>
      <Txt x={540} y={450} size={84} bg={PURPLE} rotate={3} at={at("yarn")}>Yarn bits!</Txt>
      <Show at={at("paws")}><Sparkles x={lpx} y={lpy} at={at("paws")} spread={90} count={5} /><Sparkles x={rpx} y={rpy} at={at("paws")} spread={90} count={5} /></Show>
    </>
  );
};

// 7  Fizz: "Did you make this just for me?"
const S7 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <CosyRoom />
      <Character id="fizz" x={320} y={GROUND} size={0.92} mood={frame >= at("me") ? "happy" : "surprised"} look={[1, 0]} />
      <HeldScarf x={320} size={0.92} />
      <Character id="mimi" x={780} y={GROUND} size={0.88} face="left" mood={frame >= at("me") ? "excited" : "happy"} look={[-1, -0.1]} jump={at("me")} />
      <Txt x={540} y={330} size={96} bg="#ea580c" rotate={-3} at={at("just")}>Just for me?</Txt>
      <Hearts x={560} y={800} at={at("me")} count={4} />
    </>
  );
};

// 8  Mimi: "Every stitch! It took me a whole week."  (seven days pop up, one by one)
const S8 = () => {
  const { at, frame } = useLine();
  const t0 = at("took"), t1 = at("week");
  return (
    <>
      <CosyRoom />
      <Character id="fizz" x={260} y={GROUND} size={0.88} mood="surprised" look={[1, -0.1]} scarf={undefined} />
      <HeldScarf x={260} size={0.88} />
      <Character id="mimi" x={760} y={GROUND} size={0.9} face="left" mood="excited" pose={frame >= at("every") ? "cheer" : "idle"} look={[-1, -0.2]} jump={at("stitch")} />
      <Txt x={540} y={320} size={96} bg="#db2777" rotate={-3} at={at("every")}>Every stitch!</Txt>
      {Array.from({ length: 7 }, (_, i) => (
        <Pop key={i} at={Math.round(t0 + ((t1 - t0) * i) / 6)}><Icon name="sun" x={210 + i * 110} y={470} size={92} color="#facc15" /></Pop>
      ))}
      <Pop at={t1 + 6}><Txt x={540} y={600} size={80} bg="#0d9488" rotate={2}>1 week!</Txt></Pop>
    </>
  );
};

// 9  Fizz: "Thank you, Mimi. That's a lot of love!"  (he puts the scarf on, Mimi hops for joy)
const S9 = () => {
  const { at, frame } = useLine();
  const on = at("thank");
  const [nx, ny] = pt(320, 0.92, 100, 170);
  return (
    <>
      <CosyRoom />
      <Character id="fizz" x={320} y={GROUND} size={0.92} mood="happy" pose="open" look={[1, -0.1]} scarf={frame >= on ? PURPLE : undefined} />
      <Character id="mimi" x={780} y={GROUND} size={0.88} face="left" mood={frame >= at("love") ? "excited" : "happy"} look={[-1, -0.1]} jump={at("love")} />
      <Show at={on}><Sparkles x={nx} y={ny} at={on} spread={150} count={7} /></Show>
      <Txt x={540} y={320} size={104} bg="#db2777" rotate={-3} at={on}>Thank you!</Txt>
      <Pop at={at("love")}><Txt x={540} y={470} size={96} color="#e11d48" stroke rotate={3}>Lots of love!</Txt></Pop>
      <Hearts x={560} y={820} at={at("love")} count={6} />
    </>
  );
};

// 10  "That night, they stepped outside to watch the snow. Whoosh, went the wind!"
const S10 = () => {
  const { at, frame } = useLine();
  const st = at("stepped"), wh = at("whoosh");
  const drift = 9 * Math.max(0, frame - wh) * ease(frame, wh, 20);
  const walking = frame >= st && frame < st + 70;
  const windy = frame >= wh;
  const f = frame;
  return (
    <>
      <SnowyNight drift={drift} />
      <Move at={st} dur={70} by={[-610, 0]}>
        <Character id="bobo" x={850} y={GROUND} size={0.85} mood={windy ? "surprised" : "happy"} walk={walking} look={windy ? [1, 0] : [-1, -0.3]} at={st} face={windy ? "right" : "left"} />
      </Move>
      <Move at={st + 14} dur={60} by={[-310, 0]}>
        <Character id="fizz" x={850} y={GROUND} size={0.85} mood={windy ? "surprised" : "happy"} walk={frame >= st + 14 && frame < st + 74} look={[-1, -0.3]} at={st + 14} face="left" scarf={PURPLE} />
      </Move>
      <Move at={st + 28} dur={30} by={[-10, 0]}>
        <Character id="mimi" x={850} y={GROUND} size={0.8} face="left" mood={windy ? "surprised" : "excited"} walk={frame >= st + 28 && frame < st + 58} look={[-1, -0.4]} at={st + 28} />
      </Move>
      <Txt x={540} y={320} size={96} bg="#4f46e5" rotate={-3} at={at("snow")}>Snowy night!</Txt>
      {windy && <svg width={1080} height={1920} style={FULL}>
        {[590, 655].map((y, i) => {
          const x = ((f - wh) * 22 + i * 260) % 1500 - 300;
          return <path key={y} d={`M${x} ${y} q90 -40 180 0 t180 0 q40 -50 0 -70`} stroke="white" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />;
        })}
      </svg>}
      <Show at={wh}><Shake at={wh} dur={24} amount={12}><Txt x={540} y={480} size={128} color="#38bdf8" stroke rotate={-4}>WHOOSH!</Txt></Shake></Show>
    </>
  );
};

// 11  Bobo: "Brrr! My nose is so cold!"  (Bobo and Mimi shiver; a snowflake lands on Bobo's nose)
const S11 = () => {
  const { at, frame } = useLine();
  const nose = at("nose");
  return (
    <>
      <SnowyNight />
      <Shiver x={330}><Character id="bobo" x={330} y={GROUND} size={1.0} mood="worried" pose="hold" look={[0, -0.4]} /></Shiver>
      <Shiver x={640}><Character id="mimi" x={640} y={GROUND} size={0.72} face="left" mood="worried" look={[-1, -0.2]} /></Shiver>
      <Character id="fizz" x={860} y={GROUND} size={0.8} face="left" mood={frame >= at("cold") ? "thinking" : "surprised"} look={[-1, -0.1]} scarf={PURPLE} />
      <Show at={nose}><Move at={nose - 20} dur={20} by={[0, 140]}><Icon name="snowflake" x={345} y={700} size={56} color="#38bdf8" /></Move></Show>
      <Show at={at("brrr")}><Shake at={at("brrr")} dur={40} amount={8}><Txt x={330} y={330} size={128} color="#38bdf8" stroke rotate={-4}>Brrr!</Txt></Shake></Show>
      <Pop at={at("cold")}><Txt x={700} y={480} size={84} bg="#0284c7" rotate={3}>So cold!</Txt></Pop>
    </>
  );
};

// 12  "Fizz unwound the scarf. It was long enough to snuggle all three!"
const S12 = () => {
  const { at, frame } = useLine();
  const un = at("unwound");
  const reveal = ease(frame, un + 6, 60);
  const snug = frame >= at("snuggle");
  return (
    <>
      <SnowyNight />
      <Trio reveal={reveal} fizzScarf={frame < un + 6} shiver={!snug} bobo={snug ? "excited" : "worried"} mimi={snug ? "excited" : "worried"} fizz={snug ? "excited" : "happy"} jump={at("three")} />
      <Txt x={540} y={320} size={100} bg="#7c3aed" rotate={-3} at={at("long")}>So long!</Txt>
      <Pop at={at("three")}><Txt x={540} y={470} size={104} color="#db2777" stroke rotate={3}>All three!</Txt></Pop>
      <Hearts x={540} y={860} at={at("snuggle")} count={5} />
    </>
  );
};

// 13  Fizz: "Lumpy, purple, and super cosy. I love it!"
const S13 = () => {
  const { at, frame } = useLine();
  return (
    <>
      <SnowyNight />
      <Trio fizz={frame >= at("love") ? "excited" : "happy"} fizzPose={frame >= at("love") ? "cheer" : "idle"} />
      <Txt x={260} y={320} size={84} bg="#f59e0b" rotate={-5} at={at("lumpy")}>Lumpy!</Txt>
      <Txt x={790} y={320} size={84} bg={PURPLE} rotate={5} at={at("purple")}>Purple!</Txt>
      <Pop at={at("super")}><Txt x={540} y={470} size={104} color="#ea580c" stroke rotate={-2}>Super cosy!</Txt></Pop>
      <Show at={at("love")}><Sparkles x={540} y={760} at={at("love")} spread={260} count={9} /></Show>
    </>
  );
};

// 14  The lesson: "Every gift has love inside. Say thank you!"  (a present opens and a big heart floats out)
const S14 = () => {
  const { at, frame } = useLine();
  const lv = at("love");
  const lid = ease(frame, lv - 8, 16);
  const rise = ease(frame, lv - 2, 30);
  return (
    <>
      <SnowyNight />
      <Character id="fizz" x={210} y={GROUND} size={0.78} mood="happy" look={[1, -0.3]} scarf={PURPLE} />
      <Character id="mimi" x={870} y={GROUND} size={0.74} face="left" mood="happy" look={[-1, -0.3]} />
      <Character id="bobo" x={690} y={GROUND} size={0.6} mood="excited" look={[-1, -0.4]} face="left" jump={at("thank")} />
      <Gift x={440} y={GROUND - 10} w={260} h={190} soft={false} lid={lid} color="#14b8a6" lidTo={[0, -190, -10]} />
      {frame >= lv - 2 && <Icon name="heart" x={440} y={1020 - 300 * rise} size={110 + 110 * rise} color="#f43f5e" />}
      <Hearts x={440} y={900} at={lv + 10} count={5} />
      <Txt x={540} y={320} size={100} bg="#db2777" rotate={-2} at={lv}>Love inside!</Txt>
      <Pop at={at("thank")}><Txt x={540} y={470} size={104} color="#7c3aed" stroke rotate={2}>Say thank you!</Txt></Pop>
    </>
  );
};

// 15  Bobo asks the viewers, back on the opening picture (loops into "Fizz wished for a shiny bell...").
const S15 = () => {
  const { at, frame } = useLine();
  const sq = at("squish");
  const q = frame < sq - 4 ? 0 : ease(frame, sq - 4, 8) * (1 - ease(frame, sq + 24, 30));
  return (
    <>
      <Opening q={q} fizz={frame >= sq ? "surprised" : "happy"}
        bobo={{ mood: "excited", pose: frame >= at("explorers") ? "wave" : frame >= at("you") ? "point" : "idle", look: [0, 0] }} />
      <Txt x={540} y={330} size={104} bg="#7c3aed" rotate={-3} at={at("you")}>And YOU?</Txt>
      <Pop at={sq}><Txt x={720} y={480} size={92} color={PURPLE} stroke rotate={4}>Squish?</Txt></Pop>
    </>
  );
};

export default episode({
  id: "e14",
  timing,
  world: "story",
  accent: "#a855f7",
  flags: { progress: true, chapters: true },
  scenes: [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15],
  chapters: [{ from: 0, title: "Gift night" }, { from: 4, title: "Uh-oh..." }, { from: 10, title: "Snowy night" }, { from: 14, title: "The lesson" }],
});
