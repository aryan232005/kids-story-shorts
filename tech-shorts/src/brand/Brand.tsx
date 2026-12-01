// Channel branding drawn with the same kit as the episodes, so it always matches the show.
//   npx remotion still src/index.ts brand-logo   out/brand/logo.png   (800x800 profile picture)
//   npx remotion still src/index.ts brand-banner out/brand/banner.png (2560x1440 channel banner)
import React from "react";
import { AbsoluteFill } from "remotion";
import { useFonts } from "../kit/Episode";
import { Character } from "../kit/character";
import { Cloud, Bush } from "../kit/scenery";
import { FONT } from "../kit/theme";

export const CHANNEL = { name: "Hoppleberry Hill", tagline: "Tiny stories with big hearts" };

const Ground: React.FC<{ w: number; h: number; top: number }> = ({ w, h, top }) => (
  <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
    <path d={`M0 ${top + 40} Q${w * 0.3} ${top - 60} ${w * 0.55} ${top + 10} Q${w * 0.8} ${top - 50} ${w} ${top + 20} V${h} H0 Z`} fill="#86efac" />
    <path d={`M0 ${top + 110} Q${w * 0.5} ${top + 50} ${w} ${top + 110} V${h} H0 Z`} fill="#4ade80" />
  </svg>
);

/** Profile picture: YouTube crops it to a circle, so everything important sits in the middle. */
export const Logo: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, #e0f2fe 0%, #7dd3fc 70%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 530, top: 70, width: 150, height: 150, borderRadius: "50%", background: "#fde047", boxShadow: "0 0 0 22px #fef08a88" }} />
      <Cloud x={70} y={120} scale={0.75} />
      <Ground w={800} h={800} top={560} />
      <Character id="pip" x={400} y={735} size={0.98} mood="excited" pose="wave" look={[0, 0.25]} />
      {/* soft ring so it reads as a badge at tiny sizes */}
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", boxShadow: "inset 0 0 0 26px #ffffff, inset 0 0 0 40px #f472b6" }} />
    </AbsoluteFill>
  );
};

/** Banner 2560x1440. YouTube shows only the centre 1546x423 on every device: name + tagline live there. */
export const Banner: React.FC = () => {
  useFonts();
  // [id, x, size, facing]: placed left/right of the title, faces inside YouTube's visible strip (y ≈ 508-931)
  const cast: [string, number, number, "left" | "right"][] = [["tula", 190, 0.6, "right"], ["mimi", 370, 0.58, "right"], ["pip", 560, 0.68, "right"], ["bobo", 2000, 0.72, "left"], ["fizz", 2290, 0.62, "left"]];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #7dd3fc 0%, #e0f2fe 75%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 2250, top: 140, width: 170, height: 170, borderRadius: "50%", background: "#fde047", boxShadow: "0 0 0 26px #fef08a88" }} />
      <Cloud x={160} y={200} scale={1.1} /><Cloud x={1700} y={250} scale={0.8} />
      <Ground w={2560} h={1440} top={860} />
      <Bush x={1280} y={1090} scale={1.2} berries="#ef4444" />
      {cast.map(([id, x, sz, face]) => <Character key={id} id={id} x={x} y={1000} size={sz} mood={id === "pip" ? "excited" : "happy"} pose={id === "pip" || id === "bobo" ? "wave" : "idle"} face={face} look={[face === "right" ? 0.6 : -0.6, 0.1]} />)}
      <div style={{ position: "absolute", left: 0, width: 2560, top: 560, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 140, color: "#ffffff", WebkitTextStroke: "22px #be185d", paintOrder: "stroke fill", letterSpacing: 2, filter: "drop-shadow(0 12px 0 rgba(15,23,42,0.18))" }}>{CHANNEL.name}</div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 60, color: "white", background: "#16a34a", borderRadius: 60, padding: "8px 48px", border: "6px solid #14532d" }}>{CHANNEL.tagline}</div>
      </div>
    </AbsoluteFill>
  );
};
