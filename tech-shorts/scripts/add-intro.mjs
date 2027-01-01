// node scripts/add-intro.mjs xNN [--3d]   (run automatically by render.mjs for every long xNN video)
// Puts Aryan's channel intro (assets/intro/intro.mp4 if present, else assets/intro/intro.gif) in front of
// out/xNN-<slug>.mp4, in place. The intro is fitted into 1920x1080 (blurred fill at the sides, gentle zoom), the episode's frame rate,
// with its own sound if it has any (else silence), then joined to the episode without re-encoding the episode.
// Shorts (eNN) never get the intro.
import { join } from "node:path";
import { existsSync, renameSync, writeFileSync, rmSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { ROOT, needEpisode } from "./lib.mjs";

const ep = process.argv[2];
const s = needEpisode(ep);
const main = join(ROOT, "out", `${ep}-${s.slug}${process.argv.includes("--3d") ? "-3d" : ""}.mp4`);
const src = ["intro.mp4", "intro.mov", "intro.gif"].map((f) => join(ROOT, "assets/intro", f)).find(existsSync);
if (!src) { console.log("intro: no assets/intro/intro.(mp4|mov|gif), skipped"); process.exit(0); }
if (!existsSync(main)) { console.error(`intro: ${main} not found (render it first)`); process.exit(1); }

const probe = (f, args) => execFileSync("ffprobe", ["-v", "error", ...args, "-of", "default=nw=1:nk=1", f]).toString().trim();
if (probe(main, ["-show_entries", "format_tags=comment"]).includes("hoppleberry-intro")) { console.log("intro: already added"); process.exit(0); }
const [fa, fb] = probe(main, ["-select_streams", "v:0", "-show_entries", "stream=r_frame_rate"]).split("/").map(Number), FPS = Math.round(fa / (fb || 1)); // same frame rate as the episode (2D 60, 3D 24)
const TB = probe(main, ["-select_streams", "v:0", "-show_entries", "stream=time_base"]).split("/")[1]; // same clock as the episode, or the join breaks
const hasAudio = probe(src, ["-select_streams", "a", "-show_entries", "stream=index"]) !== "";
const dur = parseFloat(probe(src, ["-show_entries", "format=duration"])) || 5;

const intro = join(ROOT, "out", `${ep}-intro.mp4`);
const [iw, ih] = probe(src, ["-select_streams", "v:0", "-show_entries", "stream=width,height"]).split("\n").map(Number);
const ready = iw === 1920 && ih === 1080; // our own intro (scripts/make-intro.mjs) is already 16:9 with its own ending
const fit = ready ? `[0:v]fps=${FPS},format=yuvj420p[v]` : `[0:v]fps=${FPS},split[a][b];` +
  "[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3,eq=brightness=-0.04[bg];" +
  "[b]scale=-2:1080:flags=lanczos[fg];[bg][fg]overlay=(W-w)/2:0," +
  `zoompan=z='1+0.04*on/${Math.round(dur * FPS)}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps=${FPS},` +
  `fade=t=out:st=${(dur - 0.25).toFixed(2)}:d=0.25,format=yuvj420p[v]`;
execFileSync("ffmpeg", ["-v", "error", "-y", ...(src.endsWith(".gif") ? ["-ignore_loop", "1"] : []), "-i", src,
  ...(hasAudio ? [] : ["-f", "lavfi", "-t", String(dur), "-i", "anullsrc=r=48000:cl=stereo"]),
  "-filter_complex", fit, "-map", "[v]", "-map", hasAudio ? "0:a:0" : "1:a", "-t", String(dur),
  "-c:v", "libx264", "-profile:v", "high", "-preset", "veryfast", "-crf", "18", "-r", String(FPS), "-video_track_timescale", TB,
  "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", intro]);

const list = join(ROOT, "out", `${ep}-concat.txt`), tmp = join(ROOT, "out", `${ep}-with-intro.mp4`);
writeFileSync(list, `file '${intro}'\nfile '${main}'\n`);
execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", "-movflags", "+faststart",
  "-metadata", "comment=hoppleberry-intro", tmp]);
const total = parseFloat(probe(tmp, ["-show_entries", "format=duration"])), body = parseFloat(probe(main, ["-show_entries", "format=duration"]));
if (Math.abs(total - (body + dur)) > 0.5) { console.error(`intro: joined length ${total}s looks wrong (expected ${body + dur}s); kept the video without intro`); process.exit(1); }
renameSync(tmp, main); rmSync(intro); rmSync(list);
console.log(`intro: added ${dur.toFixed(1)} s intro -> ${main} (${total.toFixed(1)} s, ${(statSync(main).size / 1e6).toFixed(1)} MB)`);
