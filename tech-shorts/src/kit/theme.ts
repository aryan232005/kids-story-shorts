import { createContext, useContext } from "react";

export const C = {
  blue: "#3b82f6", sky: "#38bdf8", teal: "#14b8a6", green: "#22c55e", lime: "#84cc16",
  yellow: "#facc15", orange: "#f97316", red: "#ef4444", pink: "#ec4899", purple: "#a855f7",
  gray: "#94a3b8", ink: "#1e293b", white: "#ffffff", brown: "#a16207",
} as const;
export type ColorName = keyof typeof C;
export const col = (c: string) => (c in C ? C[c as ColorName] : c);

export const FONT = "Rubik, 'Segoe UI', Arial, sans-serif";

/** Mix a hex color toward black (amt < 0) or white (amt > 0). */
export function shade(hex: string, amt: number) {
  const h = col(hex).replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((x) => x + x).join("") : h, 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) =>
    Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt));
  return "#" + ch.map((v) => v.toString(16).padStart(2, "0")).join("");
}

export type Look = {
  neon: boolean; bg: string; bg2: string; grid: string; ink: string; sub: string; panel: string; accent: string;
  glow: (c: string, r?: number) => string; // CSS filter
};
export function makeLook(neon: boolean, accent: string): Look {
  return neon
    ? { neon, bg: "#0b1028", bg2: "#04060f", grid: "rgba(90,120,255,0.16)", ink: "#e8ecff", sub: "#8b95c9", panel: "#141b3d", accent,
        glow: (c, r = 18) => `drop-shadow(0 0 ${r * 0.5}px ${col(c)}) drop-shadow(0 0 ${r}px ${col(c)}aa)` }
    : { neon, bg: "#fbf6ec", bg2: "#ece2cf", grid: "rgba(30,41,59,0.07)", ink: C.ink, sub: "#64748b", panel: "#ffffff", accent,
        glow: () => "drop-shadow(0 14px 18px rgba(30,41,59,0.18))" };
}
export const LookContext = createContext<Look>(makeLook(false, C.blue));
export const useLook = () => useContext(LookContext);
