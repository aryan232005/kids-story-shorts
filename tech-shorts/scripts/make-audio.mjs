// node scripts/make-audio.mjs [eNN]
// Writes royalty-free background music for each episode to public/music/eNN.wav, generated from code
// (no samples, no copyright claims). Length follows src/timing/eNN.json, so run make-voice first.
// Without an argument it (re)builds every episode in MOODS whose music is missing or older than its timing.
//
// Add one entry per episode. Pick a mood that fits the script and a NEW seed (any number) so no two tracks match.
//   moods: playful | gentle | adventure | lullaby | curious | upbeat | mysterious | tense | chill | epic
//   (kids stories: playful for funny ones, gentle for kind/sharing ones, adventure for quests, lullaby for bedtime)
export const MOODS = {
  e01: { mood: "gentle", seed: 207 },
  e02: { mood: "playful", seed: 318 },
  e03: { mood: "lullaby", seed: 529 },
  e04: { mood: "upbeat", seed: 641 },
  e05: { mood: "adventure", seed: 752 },
  e06: { mood: "gentle", seed: 863 },
  e07: { mood: "playful", seed: 974 },
  e08: { mood: "curious", seed: 1085 },
  e09: { mood: "upbeat", seed: 1196 },
  e10: { mood: "adventure", seed: 1307 },
  e11: { mood: "playful", seed: 1529 },
  e12: { mood: "gentle", seed: 1663 },
  e13: { mood: "upbeat", seed: 1791 },
  e14: { mood: "chill", seed: 1913 },
  e15: { mood: "lullaby", seed: 2039 }, // fireflies at dusk: soft and glowy
  e16: { mood: "playful", seed: 2347 }, // snow bunny oops: bouncy and funny
  e17: { mood: "curious", seed: 2473 }, // hide-and-seek in the sunny wood: tiptoey and curious
  e18: { mood: "gentle", seed: 2591 }, // lantern promise: warm sunset into a glowing lantern night
  x01: { mood: "gentle", seed: 2101 }, // Bobo the Story Explorer ep 1 (16:9, ~5 min)
  x02: { mood: "playful", seed: 2237 }, // Bobo the Story Explorer ep 2 (16:9)
  x03: { mood: "playful", seed: 2719 }, // rainy day picnic (16:9, ~5 min): bouncy, pitter-patter fun
  e19: { mood: "upbeat", seed: 2857 }, // rainy picnic Short: quick and cheerful
  x04: { mood: "gentle", seed: 2963 }, // butterfly secret (16:9, ~5 min): soft, calm meadow, fluttery and kind
  e20: { mood: "curious", seed: 3089 }, // butterfly secret Short: light, tiptoe-y and bright
  x05: { mood: "chill", seed: 3203 }, // star pond (16:9, ~5 min): cool clear night, soft and twinkly, a few giggles
  e21: { mood: "playful", seed: 3331 }, // star pond Short: bouncy tries, then a twinkly starry finish
  x06: { mood: "adventure", seed: 3467 }, // Panchatantra #1, talkative turtle (16:9, ~5 min): hot pond, then a sunrise flight over the meadow
  e22: { mood: "upbeat", seed: 3593 }, // flying stick Short: bouncy, breezy flight, plop, splash
  x07: { mood: "playful", seed: 3719 }, // Panchatantra #2, the Brahmin's dream (16:9, ~5 min): sunset den, a bouncy dream, a sticky splat, a sweet morning
  e23: { mood: "playful", seed: 3851 }, // honey dream Short: dreamy, bouncy, splat, giggle
  x08: { mood: "curious", seed: 3989 }, // Panchatantra #3, the blue jackal (16:9, ~5 min): hot noon splash, a fibbing Sky King, a moonlit howl, a warm ending
  e24: { mood: "curious", seed: 4127 }, // blue jackal Short: puddle surprise, Sky King, moon howl, the real you
  x09: { mood: "gentle", seed: 4253 }, // Panchatantra #4, the mice and the elephants (16:9, ~5 min): pink dawn village, stomps, a brave squeak, a golden-afternoon rescue, fireflies
  e25: { mood: "upbeat", seed: 4391 }, // mice and elephants Short: stomp, squeak, nibble-nibble rescue, big-hearted finish
  x10: { mood: "adventure", seed: 4517 }, // Panchatantra #5, the monkey and the crocodile (16:9, ~5 min): jamun tree morning, a river ride, a trick, a big calm breath, a sunset sorry
  e26: { mood: "playful", seed: 4663 }, // monkey and crocodile Short: river ride, greedy grin, big breath, golden-berry escape
  x11: { mood: "lullaby", seed: 4789 }, // Panchatantra #6, the musical donkey (16:9, ~5 min): moonlit sleeping village, a booming hee-haw, a soft lullaby, a sunrise sing-along
  e27: { mood: "playful", seed: 4931 }, // musical donkey Short: moonlit village, hee-haw, lights pop on, sorry, sunrise sing-along
  x12: { mood: "curious", seed: 5077 }, // classic Indian tale, the two cats and the monkey judge (16:9, ~5 min): Granny's afternoon kitchen, the banyan tree on the windy hill, nom nom scale, lamplit banana cake
  e28: { mood: "playful", seed: 5209 }, // two cats and the monkey judge Short: crack, the scale, nom nom, two crumbs, share fairly
  x13: { mood: "adventure", seed: 5347 }, // Panchatantra #8, the lion and the hare (16:9, ~5 min): bright morning Pebble Hill, ROAR, Echo Pond under the grey cliff, splash, the kind king picnic
  x14: { mood: "curious", seed: 5621 }, // Panchatantra #9, the jackal and the drum (16:9, ~5 min): windy sunset lane, mystery BOOM in the Whispering Woods, brave steps, the lost festival drum, night drum party
  e30: { mood: "curious", seed: 5759 }, // jackal and drum Short: mystery BOOM, brave peek, it's a DRUM, drum song under the stars
  x15: { mood: "playful", seed: 6143 }, // Panchatantra #10, the monkey and the wedge (16:9, ~5 min): sunny woodshop by the river, blue paint nose, crashing blocks, POP CLACK stuck tail, a new wedge, blue seesaw
  e31: { mood: "playful", seed: 6271 }, // monkey and wedge Short: just one little touch, POP, CLACK, stuck tail, sorry, ask first
  x16: { mood: "adventure", seed: 3161 }, // Panchatantra #11, the four friends (16:9, ~5 min): Lotus Lake at purple twilight and moonlit night, crow lookout, mouse nibbles the net, upside-down turtle, flip together, fireflies
  e32: { mood: "adventure", seed: 4273 }, // four friends Short: tangled in a net, ride on the crow, nibble snip, plop in the mud, one two three flip
  x17: { mood: "upbeat", seed: 4391 }, // Panchatantra #12, the mouse maiden as "Pip and the Strongest of All" (16:9, ~5 min): spring garden morning, sunny hilltop with Sun, Cloud and Wind, the Big Blue Mountain in golden afternoon, digging at sunset
  e33: { mood: "upbeat", seed: 4517 }, // strongest-of-all Short: quick chain of asks (sun, cloud, wind, mountain), pop goes Rocky, dig dig dig
  x18: { mood: "curious", seed: 5683 }, // Panchatantra #13, the loyal mongoose as "Munnu and the Jam Mystery" (16:9, ~5 min): windy evening, lamplit kitchen, jam pot falls, paw-print detective, sorry in the rain, the egg hatches
  e34: { mood: "curious", seed: 5791 }, // jam-mystery Short: who made the mess, little red paw prints, egg in the woolly hat, peep!
  e29: { mood: "upbeat", seed: 5483 }, // lion and hare Short: ROAR, Echo Pond reflection, splash, sorry, kind king
};

import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT, readJSON, writeWav } from "./lib.mjs";

const PRESETS = {
  playful:    { bpm: 112, minor: false, progs: [[0, 3, 4, 0], [0, 5, 3, 4], [0, 4, 5, 4]], arp: 8,  kick: [0, 2], bass: 4 },
  gentle:     { bpm: 84,  minor: false, progs: [[0, 5, 3, 4], [0, 3, 0, 4], [3, 4, 0, 0]], arp: 8,  kick: [], bass: 2 },
  adventure:  { bpm: 118, minor: false, progs: [[0, 4, 5, 3], [5, 3, 0, 4], [0, 6, 3, 4]], arp: 16, kick: [0, 1, 2, 3], bass: 8 },
  lullaby:    { bpm: 70,  minor: false, progs: [[0, 3, 0, 4], [0, 5, 3, 4]], arp: 4, kick: [], bass: 1 },
  curious:    { bpm: 100, minor: true,  progs: [[0, 5, 3, 4], [0, 3, 5, 4], [0, 5, 6, 4]], arp: 8,  kick: [0, 2], bass: 4 },
  upbeat:     { bpm: 116, minor: false, progs: [[0, 4, 5, 3], [0, 5, 3, 4], [3, 4, 0, 5]], arp: 8,  kick: [0, 1, 2, 3], bass: 8 },
  mysterious: { bpm: 88,  minor: true,  progs: [[0, 6, 5, 6], [0, 3, 6, 5], [0, 1, 0, 6]], arp: 4,  kick: [0], bass: 2 },
  tense:      { bpm: 124, minor: true,  progs: [[0, 0, 5, 6], [0, 6, 5, 4], [0, 1, 0, 5]], arp: 16, kick: [0, 2], bass: 16 },
  chill:      { bpm: 90,  minor: false, progs: [[0, 5, 3, 4], [0, 3, 0, 4], [5, 3, 0, 4]], arp: 8,  kick: [0, 2.5], bass: 4 },
  epic:       { bpm: 110, minor: true,  progs: [[0, 5, 2, 6], [0, 6, 5, 6], [5, 6, 0, 0]], arp: 16, kick: [0, 1.5, 2], bass: 8 },
};
const RATE = 44100;
const MAJOR = [0, 2, 4, 5, 7, 9, 11], MINOR = [0, 2, 3, 5, 7, 8, 10];
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

export function compose(ep, { mood, seed }, seconds) {
  const P = PRESETS[mood] || PRESETS.curious, r = rng(seed);
  const scale = P.minor ? MINOR : MAJOR, root = 45 + Math.floor(r() * 8); // A2..E3
  const prog = P.progs[Math.floor(r() * P.progs.length)], bpm = P.bpm + Math.round((r() - 0.5) * 8);
  const beat = 60 / bpm, bar = beat * 4, n = Math.ceil(seconds * RATE);
  const L = new Float32Array(n), R = new Float32Array(n);
  const deg = (d, oct = 0) => { const k = ((d % 7) + 7) % 7; return root + scale[k] + 12 * (oct + Math.floor(d / 7)); };
  const chord = (bi) => { const d = prog[Math.floor(bi / 2) % prog.length]; return [deg(d), deg(d + 2), deg(d + 4)]; }; // 2 bars per chord
  const add = (t0, dur, f, amp, pan, shape) => {
    const a = Math.floor(t0 * RATE), b = Math.min(n, Math.floor((t0 + dur) * RATE));
    for (let i = Math.max(0, a); i < b; i++) {
      const t = (i - a) / RATE, v = shape(t, f, dur) * amp;
      L[i] += v * (1 - pan) ; R[i] += v * (1 + pan);
    }
  };
  const pad = (t, f, d) => { const env = Math.min(1, t / 0.5) * Math.min(1, (d - t) / 0.6);
    let s = 0; for (let h = 1; h <= 5; h++) s += Math.sin(2 * Math.PI * f * h * t * (1 + (h === 2 ? 0.002 : 0))) / (h * h); return s * env; };
  const pluck = (t, f) => Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 7) + 0.3 * Math.sin(4 * Math.PI * f * t) * Math.exp(-t * 12);
  const bassV = (t, f, d) => (Math.sin(2 * Math.PI * f * t) + 0.25 * Math.sin(4 * Math.PI * f * t)) * Math.min(1, t / 0.01) * Math.exp(-t * 2.2) * Math.min(1, (d - t) / 0.03);
  const kick = (t) => Math.sin(2 * Math.PI * (45 * t + 90 * (1 - Math.exp(-t * 30)) / 30)) * Math.exp(-t * 9);
  let ns = seed; const noise = () => ((ns = (ns * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) * 2 - 1;
  const hat = (t) => noise() * Math.exp(-t * 90);

  const bars = Math.ceil(seconds / bar);
  for (let bi = 0; bi < bars; bi++) {
    const t0 = bi * bar, ch = chord(bi), drums = bi >= 1;
    if (bi % 2 === 0) ch.forEach((m, k) => add(t0, bar * 2, hz(m + 12), 0.10, (k - 1) * 0.4, pad));
    for (let s = 0; s < P.arp; s++) {                              // arpeggio
      if (bi === 0 && s < P.arp / 2) continue;
      const m = ch[s % 3] + 24 + (s % 6 >= 3 ? 12 : 0);
      add(t0 + (s * bar) / P.arp, 0.5, hz(m), 0.07, s % 2 ? 0.5 : -0.5, pluck);
    }
    if (drums) {
      for (let s = 0; s < P.bass; s++) add(t0 + (s * bar) / P.bass, bar / P.bass * 0.95, hz(ch[0] - 12), 0.22, 0, bassV);
      for (const k of P.kick) add(t0 + k * beat, 0.35, 0, 0.5, 0, kick);
      if (P.kick.length) for (let s = 0; s < 4; s++) add(t0 + s * beat + beat / 2, 0.05, 0, 0.06, 0.3, hat);
    }
  }
  // soften (one-pole lowpass), fade out, normalize
  let lp = 0, rp = 0; const a = 0.35;
  for (let i = 0; i < n; i++) { lp += a * (L[i] - lp); rp += a * (R[i] - rp); L[i] = lp; R[i] = rp; }
  const fade = Math.floor(1.2 * RATE), fin = Math.floor(0.3 * RATE);
  let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
  for (let i = 0; i < n; i++) { const g = (0.85 / (pk || 1)) * Math.min(1, i / fin) * Math.min(1, (n - i) / fade); L[i] *= g; R[i] *= g; }
  return { L, R, info: `${mood}, ${bpm} bpm, root ${root}, prog ${prog.join("-")}` };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const only = process.argv[2];
  const eps = only ? [only] : Object.keys(MOODS);
  for (const ep of eps) {
    const m = MOODS[ep]; if (!m) { console.error(`${ep}: add it to MOODS in scripts/make-audio.mjs first`); process.exitCode = 1; continue; }
    const tp = join(ROOT, "src/timing", ep + ".json"), out = join(ROOT, "public/music", ep + ".wav");
    const tm = readJSON(tp, null); if (!tm) { console.error(`${ep}: no timing yet, run make-voice.mjs ${ep} first`); process.exitCode = 1; continue; }
    if (!only && existsSync(out) && statSync(out).mtimeMs > statSync(tp).mtimeMs) continue;
    const { L, R, info } = compose(ep, m, tm.total + 1.5);
    writeWav(out, [L, R], RATE);
    console.log(`${ep}: music ${info}, ${(tm.total + 1.5).toFixed(1)} s -> public/music/${ep}.wav`);
  }
}
