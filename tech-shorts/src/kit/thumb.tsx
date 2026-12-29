// Thumbnails for YouTube and Instagram, drawn from the episode itself so they always match the video.
//   In an episode:  episode({ ..., thumb: { frame: 1830, title: "Where is Little Deer?", sub: "Can you spot her?", side: "left" } })
//   Render:         node scripts/thumb.mjs eNN   ->  out/thumbs/eNN-thumb.jpg
//                   (wide 16:9 episodes -> 1280x720 YouTube thumbnail; 9:16 Shorts -> 1080x1920 Shorts/Reels cover)
import React from "react";
import { AbsoluteFill } from "remotion";
import { EpisodeBody, EpisodeDef, dims, useFonts } from "./Episode";
import { FONT, LookContext, col, makeLook } from "./theme";
import { C } from "./theme";
import { PosterThumb } from "./poster";

const Pill: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: "white", background: "#7c3aed", borderRadius: 999, padding: `${size * 0.18}px ${size * 0.7}px`, border: `${Math.round(size * 0.12)}px solid white`, boxShadow: "0 8px 24px rgba(30,27,75,0.35)", whiteSpace: "nowrap" }}>Hoppleberry Hill</div>
);

const Title: React.FC<{ text: string; size: number; color: string; maxWidth: number; align?: "left" | "center" | "right" }> = ({ text, size, color, maxWidth, align = "center" }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.02, maxWidth, textAlign: align, color,
    WebkitTextStroke: `${Math.round(size * 0.16)}px #1e1b4b`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.08}px 0 #1e1b4b`, transform: "rotate(-3deg)" }}>{text}</div>
);

const Sub: React.FC<{ text: string; size: number }> = ({ text, size }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color: "white", background: "#db2777", borderRadius: size * 0.4, padding: `${size * 0.12}px ${size * 0.45}px`, border: `${Math.round(size * 0.1)}px solid white`, transform: "rotate(2deg)", boxShadow: "0 8px 24px rgba(30,27,75,0.35)", whiteSpace: "nowrap" }}>{text}</div>
);

export const Thumbnail: React.FC<{ def: EpisodeDef }> = ({ def }) => {
  useFonts();
  const th = def.thumb ?? { title: def.id, frame: 0 };
  if (th.poster) return <PosterThumb p={th.poster} wide={!!def.wide} />;
  const { width: W } = dims(def);
  const accent = th.color ?? def.accent ?? C.yellow;
  const look = makeLook(false, accent);
  const Art = th.art;
  const art = Art
    ? <LookContext.Provider value={look}><AbsoluteFill style={{ overflow: "hidden" }}><Art /></AbsoluteFill></LookContext.Provider>
    : <EpisodeBody def={def} captions={false} overlays={false} />; // rendered at frame th.frame by scripts/thumb.mjs
  if (def.wide) {
    const left = (th.side ?? "left") === "left";
    return (
      <AbsoluteFill style={{ overflow: "hidden", background: "#fde68a" }}>
        {art}
        {/* no wash: the thick outlined title reads on light and dark (night) pictures */}
        <div style={{ position: "absolute", top: 50, [left ? "left" : "right"]: 60 }}><Pill size={44} /></div>
        <div style={{ position: "absolute", top: 170, bottom: 60, [left ? "left" : "right"]: 70, width: 900, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: left ? "flex-start" : "flex-end", gap: 40 }}>
          <Title text={th.title} size={150} color={col(accent)} maxWidth={900} align={left ? "left" : "right"} />
          {th.sub && <Sub text={th.sub} size={64} />}
        </div>
        <AbsoluteFill style={{ boxShadow: `inset 0 0 0 18px white, inset 0 0 0 30px ${col(accent)}` }} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "linear-gradient(180deg, #e0f2fe 0%, #fef3c7 40%)" }}>
      {/* the Short's art lives in y 170..1380 (captions below): move it down to fill the cover under the title */}
      <AbsoluteFill style={{ transform: "translateY(437px) scale(1.074)", transformOrigin: "540px 0px" }}>{art}</AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,251,235,0.9) 0%, rgba(255,251,235,0.75) 24%, rgba(255,251,235,0) 36%)" }} />
      <div style={{ position: "absolute", top: 90, left: 0, width: W, display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
        <Pill size={46} />
        <Title text={th.title} size={132} color={col(accent)} maxWidth={W - 100} />
        {th.sub && <Sub text={th.sub} size={66} />}
      </div>
    </AbsoluteFill>
  );
};
