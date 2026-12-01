// node scripts/make-voice.mjs eNN [--voice af_heart] [--speed 0.9] [--gap 0.3]
// Speaks every line of src/scripts.json[eNN] with Kokoro TTS (runs locally, free). Lines starting with a cast
// name ("Pip: Look!") use that character's voice/speed/pitch from src/cast.json; other lines use the narrator. Writes
//   public/voice/eNN.wav   and   src/timing/eNN.json  (line + word timings the scenes sync to).
// Env: VOICE (default af_heart; others: af_bella, af_nicole, am_michael, am_adam, bf_emma, bm_george ...)
//      --speed (default 0.9)   --gap (seconds between lines, default 0.3)
//      VOICE_ENGINE=silent    -> no TTS, silent track with estimated timings (for testing the pipeline only)
// First run downloads the ~90 MB Kokoro model from Hugging Face (cached afterwards).
// --engine py  -> same model via Python (scripts/tts_py.py), for when the Hugging Face download is blocked.
import { join } from "node:path";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { ROOT, needEpisode, tokens, writeJSON, writeWav, readJSON, splitSpeaker } from "./lib.mjs";

const ep = process.argv[2];
const script = needEpisode(ep);
const arg = (name) => { const i = process.argv.indexOf("--" + name); return i > 0 ? process.argv[i + 1] : undefined; };
const CAST = readJSON(join(ROOT, "src/cast.json"), {});
const VOICE = arg("voice") || process.env.VOICE || CAST.narrator?.voice || "af_heart";   // narrator voice
const SPEED = +(arg("speed") || process.env.SPEED || 0.9);                                // global speed multiplier
const GAP = +(arg("gap") || process.env.GAP || 0.3);
const ENGINE = arg("engine") || process.env.VOICE_ENGINE || "js";
const silent = ENGINE === "silent";
const RATE = 24000;

const syllables = (w) => Math.max(1, (w.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/e$/, "").match(/[aeiouy]+|\d/g) || []).length);
const weight = (t) => t.spoken.split(/\s+/).reduce((a, w) => a + syllables(w), 0) + 0.35;

let tts;
// Pitch shift by resampling: speak slower by `pitch`, then play back `pitch` x faster -> higher voice, same pace.
function resample(x, k) {
  if (Math.abs(k - 1) < 0.01) return x;
  const out = new Float32Array(Math.floor(x.length / k));
  for (let i = 0; i < out.length; i++) { const p = i * k, j = Math.floor(p), t = p - j; out[i] = (x[j] || 0) * (1 - t) + (x[j + 1] || 0) * t; }
  return out;
}
async function speak(text, who = "narrator") {
  const c = CAST[who] || {}, voice = who === "narrator" ? VOICE : c.voice || VOICE;
  const pitch = c.pitch || 1, speed = SPEED * (c.speed || 1);
  if (silent) {
    const secs = tokens(text).reduce((a, t) => a + weight(t), 0) * 0.19 / speed;
    return new Float32Array(Math.round(secs * RATE));
  }
  if (ENGINE === "py") return resample(pyAudio.shift(), pitch);
  if (!tts) {
    const { KokoroTTS } = await import("kokoro-js");
    console.log("loading Kokoro (first time downloads the model)...");
    tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "q8", device: "cpu" });
  }
  const a = await tts.generate(text, { voice, speed: speed / pitch });
  if (a.sampling_rate !== RATE) throw new Error("unexpected sample rate " + a.sampling_rate);
  return resample(a.audio, pitch);
}

// Speech regions inside one line's audio (split on pauses >= 90 ms).
function regions(x) {
  const win = Math.round(RATE * 0.01), th = 0.012, out = []; let start = -1, quiet = 0;
  for (let i = 0; i < x.length; i += win) {
    let pk = 0; for (let j = i; j < Math.min(x.length, i + win); j++) pk = Math.max(pk, Math.abs(x[j]));
    if (pk > th) { if (start < 0) start = i; quiet = 0; }
    else if (start >= 0 && ++quiet >= 9) { out.push([start, i - (quiet - 1) * win]); start = -1; quiet = 0; }
  }
  if (start >= 0) out.push([start, x.length]);
  return out.length ? out : [[0, x.length]];
}

// Spread token times across a [a, b] sample span by syllable weight.
function spread(toks, a, b, base) {
  const W = toks.reduce((s, t) => s + weight(t), 0); let cur = a;
  return toks.map((t) => { const d = ((b - a) * weight(t)) / W; const r = { shown: t.shown, spoken: t.spoken, s: +(base + cur / RATE).toFixed(3), e: +(base + (cur + d) / RATE).toFixed(3) }; cur += d; return r; });
}

// --engine py: synthesize every line in one Python run (model loads once), consumed in order by speak().
const pyAudio = [];
if (ENGINE === "py") {
  const jobs = script.lines.map((raw) => {
    const { speaker, text } = splitSpeaker(raw, CAST); const c = CAST[speaker] || {};
    return { text: tokens(text).map((x) => x.spoken).join(" "), voice: speaker === "narrator" ? VOICE : c.voice || VOICE, speed: (SPEED * (c.speed || 1)) / (c.pitch || 1) };
  });
  const dir = mkdtempSync(join(tmpdir(), "tts-"));
  writeFileSync(join(dir, "jobs.json"), JSON.stringify(jobs));
  execFileSync(process.platform === "win32" ? "python" : "python3", ["-I", join(ROOT, "scripts/tts_py.py"), join(dir, "jobs.json"), dir], { stdio: "inherit" });
  jobs.forEach((_, i) => { const b = readFileSync(join(dir, i + ".f32")); pyAudio.push(new Float32Array(b.buffer, b.byteOffset, b.length / 4).slice()); });
  rmSync(dir, { recursive: true, force: true });
}

const pieces = [], lines = []; let t = 0;
for (const [i, raw] of script.lines.entries()) {
  const { speaker, text: body } = splitSpeaker(raw, CAST);
  const toks = tokens(body), text = toks.map((x) => x.spoken).join(" ");
  process.stdout.write(`  line ${i} [${speaker}]: ${text.slice(0, 60)}\n`);
  let audio = await speak(text, speaker);
  // trim silence at both ends (keep 30 ms)
  const rg = silent ? [[0, audio.length]] : regions(audio);
  const pad = Math.round(RATE * 0.03), a0 = Math.max(0, rg[0][0] - pad), a1 = Math.min(audio.length, rg[rg.length - 1][1] + pad);
  audio = audio.slice(a0, a1);
  const speech = rg.map(([a, b]) => [a - a0, b - a0]);
  // group tokens at punctuation; if the pauses line up with the groups, time each group to its own region
  const groups = []; let g = [];
  for (const tk of toks) { g.push(tk); if (/[,.;:!?—-]$/.test(tk.shown) && g.length) { groups.push(g); g = []; } }
  if (g.length) groups.push(g);
  let words = [];
  if (!silent && groups.length > 1 && groups.length === speech.length) groups.forEach((gr, k) => (words = words.concat(spread(gr, speech[k][0], speech[k][1], t))));
  else words = spread(toks, speech[0][0], speech[speech.length - 1][1], t);
  const dur = audio.length / RATE;
  lines.push({ i, speaker, s: +t.toFixed(3), e: +(t + dur).toFixed(3), shown: toks.map((x) => x.shown).join(" "), spoken: text, words });
  pieces.push(audio, new Float32Array(Math.round(GAP * RATE)));
  t += dur + GAP;
}
const all = new Float32Array(pieces.reduce((a, p) => a + p.length, 0)); let o = 0;
for (const p of pieces) { all.set(p, o); o += p.length; }
// Loudness: peak-normalize, then gentle soft-saturation so the voice sits loud and even like other Shorts.
if (!silent) {
  let pk = 0; for (const v of all) pk = Math.max(pk, Math.abs(v));
  const g = 0.98 / (pk || 1), drive = 1.8, norm = Math.tanh(drive);
  for (let i = 0; i < all.length; i++) all[i] = Math.tanh(all[i] * g * drive) / norm * 0.97;
}
writeWav(join(ROOT, "public/voice", ep + ".wav"), [all], RATE);
const total = +(t - GAP).toFixed(3);
writeJSON(join(ROOT, "src/timing", ep + ".json"), { episode: ep, fps: 60, total, voice: `voice/${ep}.wav`, silent: silent || undefined, lines });
const words = lines.reduce((a, l) => a + l.words.length, 0);
console.log(`${ep}: ${lines.length} lines, ${words} words, ${total.toFixed(1)} s (${(words / total).toFixed(2)} words/s)${silent ? "  [SILENT TEST VOICE]" : ""}`);
if (total > 60) console.log(`WARNING: ${total.toFixed(1)} s is over 60 s. Re-run with --speed 1.2 (up to 1.3) or tighten the script.`);
