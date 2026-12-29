// Poster thumbnails (Aryan's standing request, 2026-12-29): a rich, cinematic 3D-cartoon picture (text-free, made with an image
// model and saved in public/thumbart/<ep>.png) with the title on a carved wooden sign, a small "A Panchatantra Tale" plaque,
// and a yellow brush-stroke burst holding the day's HOOK question (last word big and red), like the reference thumbnail.
//   episode({ ..., thumb: { title: "...", poster: { img: "thumbart/x14.png", sign: "Jaggu & the|Mystery *BOOM!*",
//             hook: "What's hiding|in the|*WOODS?*", tag: "A Panchatantra Tale", hookSide: "right" } } })
//   "|" = line break, "*word*" = the highlighted (red) word. All text is drawn here (never by the image model), so it is crisp
//   and spelled right. Wide (16:9) -> 1280x720 YouTube thumbnail; 9:16 -> 1080x1920 Shorts / Reels cover.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONT } from "./theme";

export type PosterDef = {
  img: string;                    // path under public/, e.g. "thumbart/x14.png" (text-free art, same aspect as the video)
  sign: string;                   // title on the wooden sign, e.g. "Jaggu & the|Mystery *BOOM!*"
  hook: string;                   // the hook question in the yellow burst, e.g. "What's hiding|in the|*WOODS?*"
  tag?: string;                   // small plaque above the sign, default "A Panchatantra Tale"
  hookSide?: "left" | "right";    // wide: which side the burst sits on (default right)
  signX?: number; signY?: number; // optional nudges of the sign centre (frame px)
  hookX?: number; hookY?: number; // optional nudges of the burst centre (frame px)
};

const INK = "#1e1b4b";
/** One line of chunky outlined text; "*word*" parts are red with a white outline. */
const Line: React.FC<{ text: string; size: number; color: string; stroke?: string; hiColor?: string; hiStroke?: string; hiScale?: number }> = ({ text, size, color, stroke = INK, hiColor = "#ef2b2b", hiStroke = "white", hiScale = 1.25 }) => {
  const parts = text.split(/(\*[^*]+\*)/).filter(Boolean);
  return <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: size * 0.22, whiteSpace: "nowrap", lineHeight: 1 }}>
    {parts.map((p, i) => { const hi = p.startsWith("*"); const t = (hi ? p.slice(1, -1) : p).trim(); if (!t) return null; const s = hi ? size * hiScale : size;
      return <span key={i} style={{ position: "relative", fontFamily: FONT, fontWeight: 900, fontSize: s, color: hi ? hiColor : color, textTransform: "uppercase", letterSpacing: s * 0.01,
        WebkitTextStroke: `${Math.round(s * (hi ? 0.13 : 0.16))}px ${hi ? hiStroke : stroke}`, paintOrder: "stroke fill",
        textShadow: hi ? `0 ${s * 0.07}px 0 ${INK}, 0 0 ${s * 0.02}px ${INK}` : `0 ${s * 0.07}px 0 rgba(30,27,75,0.9)` }}>{t}</span>; })}
  </div>;
};

/** A leaf (for the sign's corners). */
const Leaf: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#4caf50" }) => (
  <svg width={120 * s} height={70 * s} viewBox="-60 -35 120 70" style={{ position: "absolute", left: x - 60 * s, top: y - 35 * s, overflow: "visible", transform: `rotate(${r}deg)` }}>
    <path d="M-56 0 Q-20 -36 56 0 Q-20 36 -56 0 Z" fill={c} stroke="#1b5e20" strokeWidth={4} /><path d="M-50 0 H50" stroke="#1b5e20" strokeWidth={3} /><path d="M-30 0 l12 -12 M0 0 l12 -14 M-14 0 l10 12 M18 0 l10 12" stroke="#1b5e20" strokeWidth={2.5} fill="none" />
  </svg>
);

/** The carved wooden title sign (sized to its words, centred on cx, cy): plank with grain, dark rim, nails, leaves on the
 *  corners, and the small "tag" plaque pinned over its top-left corner. */
const Sign: React.FC<{ cx: number; cy: number; text: string; size: number; tag: string; tagSize: number; rot?: number; tagTop?: boolean }> = ({ cx, cy, text, size, tag, tagSize, rot = -2, tagTop }) => {
  const lines = text.split("|");
  return <div style={{ position: "absolute", left: cx, top: cy, transform: `translate(-50%, -50%) rotate(${rot}deg)` }}>
    <div style={{ position: "relative", padding: `${size * 0.36}px ${size * 0.55}px ${size * 0.42}px`, borderRadius: size * 0.35, border: `${Math.round(size * 0.1)}px solid #3b2412`,
      background: "repeating-linear-gradient(178deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 26px, rgba(59,36,18,0.18) 28px, rgba(0,0,0,0) 31px), linear-gradient(180deg, #a86a32 0%, #8a5424 45%, #6e3f18 100%)",
      boxShadow: `inset 0 ${size * 0.08}px 0 rgba(255,220,160,0.35), inset 0 -${size * 0.1}px 0 rgba(0,0,0,0.25), 0 ${size * 0.14}px ${size * 0.3}px rgba(0,0,0,0.45)`,
      display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.12 }}>
      {lines.map((l, i) => <Line key={i} text={l} size={size} color={i === lines.length - 1 ? "#ffd93b" : "#ffffff"} />)}
      {[["4%", "16%"], ["96%", "16%"], ["4%", "84%"], ["96%", "84%"]].map(([u, v], i) => <div key={i} style={{ position: "absolute", left: u, top: v, marginLeft: -size * 0.08, marginTop: -size * 0.08, width: size * 0.16, height: size * 0.16, borderRadius: "50%", background: "#d4a373", border: `${Math.round(size * 0.035)}px solid #3b2412` }} />)}
      <div style={{ position: "absolute", left: 0, top: 0 }}><Leaf x={size * 0.6} y={-size * 0.05} s={size / 150} r={10} c="#66bb6a" /></div>
      <div style={{ position: "absolute", right: 0, bottom: 0 }}><Leaf x={-size * 0.25} y={size * 0.05} s={size / 110} r={150} /><Leaf x={-size * 0.8} y={size * 0.12} s={size / 150} r={200} c="#66bb6a" /></div>
    </div>
    {/* the plaque pinned over the top-left corner */}
    <div style={{ position: "absolute", ...(tagTop ? { left: "50%", bottom: "100%", marginBottom: -tagSize * 0.35, transform: "translateX(-50%) rotate(-4deg)" } : { right: "100%", top: 0, marginRight: -tagSize * 2.2, marginTop: -tagSize * 1.1, transform: "rotate(-7deg)" }), background: "linear-gradient(180deg, #fff3d0, #f3d9a4)", border: `${Math.round(tagSize * 0.14)}px solid #6e3f18`, borderRadius: tagSize * 0.3,
      padding: `${tagSize * 0.22}px ${tagSize * 0.5}px`, boxShadow: "0 8px 18px rgba(0,0,0,0.35)", fontFamily: FONT, fontWeight: 900, fontSize: tagSize, lineHeight: 1.05, color: "#5b2e0e", textTransform: "uppercase", textAlign: "center", whiteSpace: "nowrap" }}>
      {tag.split("|").map((t, i) => <div key={i}>{t}</div>)}
      <div style={{ position: "absolute", left: -tagSize * 0.5, top: -tagSize * 0.55 }}><Leaf x={0} y={0} s={tagSize / 60} r={-35} /></div>
    </div>
  </div>;
};

/** The yellow brush-stroke burst with the hook question (sized to its words, centred on cx, cy), a red swoosh under the
 *  last line and red action lines at its corner. */
const Burst: React.FC<{ cx: number; cy: number; text: string; size: number; rot?: number }> = ({ cx, cy, text, size, rot = 3 }) => {
  const lines = text.split("|");
  return <div style={{ position: "absolute", left: cx, top: cy, transform: `translate(-50%, -50%) rotate(${rot}deg)` }}>
    <div style={{ position: "relative", padding: `${size * 0.42}px ${size * 0.5}px ${size * 0.62}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.06 }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.35))" }}>
        <path d="M4 14 Q2 4 14 5 L40 2 Q52 6 64 1 L88 3 Q99 4 97 16 L99 40 Q95 52 99 64 L97 86 Q98 98 85 96 L60 99 Q48 94 36 99 L14 97 Q2 98 3 84 L1 60 Q5 48 1 36 Z" fill="#ffe14d" stroke="white" strokeWidth={5} vectorEffect="non-scaling-stroke" />
        <path d="M9 14 Q8 8 18 8 L82 7 Q91 8 91 15" stroke="#fff59d" strokeWidth={10} fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity={0.75} />
        <path d="M20 88 Q50 82 82 87" stroke="#ef2b2b" strokeWidth={size * 0.15} fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {[[88, -4, 95, -18], [96, 6, 108, -2], [78, -6, 80, -20]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} L${c} ${d}`} stroke="#ef2b2b" strokeWidth={size * 0.13} strokeLinecap="round" vectorEffect="non-scaling-stroke" />)}
      </svg>
      {lines.map((l, i) => <div key={i} style={{ position: "relative" }}><Line text={l} size={size} color="#1e2a78" stroke="white" hiScale={1.55} /></div>)}
    </div>
  </div>;
};

const Pill: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: "white", background: "#7c3aed", borderRadius: 999, padding: `${size * 0.16}px ${size * 0.6}px`, border: `${Math.round(size * 0.12)}px solid white`, boxShadow: "0 8px 24px rgba(30,27,75,0.45)", whiteSpace: "nowrap" }}>Hoppleberry Hill</div>
);

export const PosterThumb: React.FC<{ p: PosterDef; wide: boolean }> = ({ p, wide }) => {
  const tag = p.tag ?? "A Panchatantra|Tale";
  const right = (p.hookSide ?? "right") === "right";
  return <AbsoluteFill style={{ overflow: "hidden", background: "#1e1b4b" }}>
    <Img src={staticFile(p.img)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    {/* light grade: a soft vignette so the edges and the text pop */}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 55%, rgba(20,10,40,0.35) 100%)" }} />
    {wide ? <>
      <Sign cx={p.signX ?? 800} cy={p.signY ?? 200} text={p.sign} size={90} tag={tag} tagSize={34} />
      <Burst cx={p.hookX ?? (right ? 1600 : 320)} cy={p.hookY ?? 330} text={p.hook} size={64} rot={right ? 4 : -4} />
      <div style={{ position: "absolute", left: 40, bottom: 36 }}><Pill size={38} /></div>
    </> : <>
      {/* the Short cover: words in the top part, over the sky; the channel name is shown by YouTube / Instagram */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,10,40,0.35) 0%, rgba(20,10,40,0) 30%)" }} />
      <Sign cx={p.signX ?? 600} cy={p.signY ?? 390} text={p.sign} size={82} tag={tag.replace("|", " ")} tagSize={38} tagTop />
      <Burst cx={p.hookX ?? 340} cy={p.hookY ?? 740} text={p.hook} size={86} rot={-4} />
    </>}
  </AbsoluteFill>;
};
