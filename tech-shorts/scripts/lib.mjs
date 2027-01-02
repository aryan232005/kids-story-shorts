// Shared helpers for the scripts/ tools.
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const readJSON = (p, fb) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : fb);
export const writeJSON = (p, v) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, JSON.stringify(v, null, 1)); };
export const scripts = () => readJSON(join(ROOT, "src/scripts.json"), {});
export const slugify = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "") || "untitled";

export function needEpisode(ep) {
  if (!ep || !/^[ex]\d+$/.test(ep)) { console.error("usage: node scripts/<tool>.mjs eNN (Shorts) or xNN (Bobo the Story Explorer, 16:9)"); process.exit(1); }
  const s = scripts()[ep];
  if (!s) { console.error(`${ep} is not in src/scripts.json`); process.exit(1); }
  return s;
}

/**
 * Split a script line into tokens. Markup [spoken|SHOWN] = say one thing, show another:
 *   "Your [G P S|GPS] is [nineteen eighty one|1981] tech."  ->  shown "GPS", spoken "G P S", ...
 * Punctuation glued after a markup token stays with it.
 */
export function tokens(line) {
  const out = []; const re = /\[([^|\]]+)\|([^\]]+)\]([^\s\[]*)|(\S+)/g; let m;
  while ((m = re.exec(line))) {
    if (m[4] !== undefined) out.push({ shown: m[4], spoken: m[4] });
    else out.push({ shown: m[2].trim() + m[3], spoken: m[1].trim() + m[3] });
  }
  return out;
}
/** "Pip: I found it!" -> { speaker: "pip", text: "I found it!" }. Unknown or no name = narrator. */
export function splitSpeaker(line, cast = readJSON(join(ROOT, "src/cast.json"), {})) {
  const m = line.match(/^\s*([A-Za-z][A-Za-z ]{0,20}):\s+(.*)$/);
  if (m) {
    const key = Object.keys(cast).find((k) => !k.startsWith("_") && (k === m[1].toLowerCase() || (cast[k].name || "").toLowerCase() === m[1].toLowerCase()));
    if (key) return { speaker: key, text: m[2] };
  }
  return { speaker: "narrator", text: line };
}
export const spokenText = (line) => tokens(line).map((t) => t.spoken).join(" ");
export const shownText = (line) => tokens(line).map((t) => t.shown).join(" ");

// ---- WAV (16-bit PCM) ----
export function writeWav(path, channels, rate) {
  const n = channels[0].length, ch = channels.length, buf = Buffer.alloc(44 + n * ch * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * ch * 2, 4); buf.write("WAVE", 8); buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(ch, 22); buf.writeUInt32LE(rate, 24);
  buf.writeUInt32LE(rate * ch * 2, 28); buf.writeUInt16LE(ch * 2, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(n * ch * 2, 40);
  let o = 44;
  for (let i = 0; i < n; i++) for (let c = 0; c < ch; c++) { buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, channels[c][i])) * 32767), o); o += 2; }
  mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, buf);
}

// ---- Remotion: bundle once per script run ----
export async function bundleProject() {
  const { bundle } = await import("@remotion/bundler");
  process.stdout.write("bundling... ");
  const url = await bundle({ entryPoint: join(ROOT, "src/index.ts"), onProgress: () => {} });
  // the bundle is a full copy of public/ (over 1 GB): always remove it when the script ends, or a day of previews fills the disk
  process.on("exit", () => { try { if (basename(url).startsWith("remotion-webpack-bundle")) rmSync(url, { recursive: true, force: true }); } catch {} });
  for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => process.exit(1));
  console.log("done");
  return url;
}
export const browserExecutable = () => process.env.REMOTION_BROWSER || null;
