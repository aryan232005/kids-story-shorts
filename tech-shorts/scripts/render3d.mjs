// node scripts/render3d.mjs eNN|xNN [--from=sec --to=sec] [--no-captions] [--no-intro] [--jobs=4]   ->  out/eNN-<slug>-3d.mp4 (24 fps)
// --res=0.75 draws the 3D picture a bit smaller and scales it up: about 1.3x faster, hardly softer (good for the long videos on a slow machine).
import { join } from "node:path";
import { mkdirSync, statSync } from "node:fs";
import { ROOT, needEpisode, bundleProject } from "./lib.mjs";
import { common, gl } from "./lib3d.mjs";
const ep = process.argv[2], s = needEpisode(ep), opt = (k, d) => { const a = process.argv.find((x) => x.startsWith(`--${k}=`)); return a ? +a.split("=")[1] : d; };
const { renderMedia, selectComposition } = await import("@remotion/renderer");
const serveUrl = await bundleProject(), inputProps = { ep, captions: !process.argv.includes("--no-captions"), at: [], res: opt("res", 1) };
const composition = await selectComposition({ serveUrl, id: `${ep}-3d`, inputProps, ...common });
mkdirSync(join(ROOT, "out"), { recursive: true });
const from = opt("from"), to = opt("to"), part = from !== undefined || to !== undefined, fps = composition.fps, last = composition.durationInFrames - 1;
const outputLocation = join(ROOT, "out", `${ep}-${s.slug}-3d${part ? "-part" : ""}.mp4`), t0 = Date.now(); let shown = -1;
await renderMedia({ serveUrl, composition, inputProps, outputLocation, codec: "h264", crf: 17, audioCodec: "aac", audioBitrate: "192k", imageFormat: "jpeg", jpegQuality: 93, concurrency: opt("jobs", 4), ...common,
  ...(part ? { frameRange: [Math.round((from ?? 0) * fps), Math.min(last, Math.round((to ?? 1e6) * fps))] } : {}), onProgress: ({ progress }) => { const p = Math.floor(progress * 20); if (p !== shown) { shown = p; process.stdout.write(`${p * 5}% `); } } });
console.log(`\nrender: ${outputLocation} (${(statSync(outputLocation).size / 1e6).toFixed(1)} MB, gl ${gl}, ${((Date.now() - t0) / 1000).toFixed(0)} s)`);
if (/^x\d+$/.test(ep) && !part && !process.argv.includes("--no-intro")) { const { execFileSync } = await import("node:child_process"); execFileSync(process.execPath, [join(ROOT, "scripts/add-intro.mjs"), ep, "--3d"], { stdio: "inherit" }); }
