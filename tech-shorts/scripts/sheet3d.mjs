// node scripts/sheet3d.mjs eNN|xNN [count=36] [--at=1.2,3.4,...] [--lines=10-25] [--full]
// Contact sheet of a 3D film -> out/review/<ep>-3d.jpg (6 or 4 wide, labelled "L<line> · <time>"). Look at EVERY cell before rendering.
// --at picks the moments yourself (e.g. 8 moments inside one movement, to check the motion). --full draws them at full quality.
import { join } from "node:path";
import { mkdirSync, mkdtempSync, rmSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { ROOT, needEpisode, bundleProject, readJSON } from "./lib.mjs";
import { common } from "./lib3d.mjs";
const ep = process.argv[2]; needEpisode(ep); const count = +(process.argv[3]?.match(/^\d+$/)?.[0] ?? 36), T = readJSON(join(ROOT, `src/timing/${ep}.json`));
const pick = process.argv.find((a) => a.startsWith("--at=")); let at = pick ? pick.slice(5).split(",").map(Number) : [];
if (!pick) { // spread over the lines, longer lines get more moments
  const L = T.lines, w = L.map((l, i) => (i + 1 < L.length ? L[i + 1].s : T.total) - (i ? l.s : 0)); const n = w.map(() => 1); while (n.reduce((a, b) => a + b, 0) < count) { let k = 0; w.forEach((x, i) => { if (x / n[i] > w[k] / n[k]) k = i; }); n[k]++; }
  at = L.flatMap((l, i) => Array.from({ length: n[i] }, (_, j) => +((i ? l.s : 0) + (w[i] * (j + 0.6)) / n[i]).toFixed(2)));
}
const only = process.argv.find((a) => a.startsWith("--lines="))?.slice(8).split("-").map(Number); // --lines=10-25: only these script lines (own file)
if (only) { const a = only[0] ? T.lines[only[0]].s : 0, b = T.lines[only[1] + 1]?.s ?? 1e9; at = at.filter((t) => t >= a && t < b); }
const { renderFrames, selectComposition } = await import("@remotion/renderer");
const serveUrl = await bundleProject(), inputProps = { ep, captions: true, at, res: process.argv.includes("--full") ? 1 : 0.5 };
const composition = await selectComposition({ serveUrl, id: `${ep}-3d`, inputProps, ...common }); const wide = composition.width > composition.height, cols = wide ? 4 : 6;
const dir = mkdtempSync(join(tmpdir(), "sheet3d-"));
await renderFrames({ serveUrl, composition, inputProps, outputDir: dir, imageFormat: "jpeg", jpegQuality: 88, concurrency: 2, scale: wide ? 0.25 : 1 / 3, muted: true, onStart: () => {}, onFrameUpdate: () => {}, ...common });
mkdirSync(join(ROOT, "out/review"), { recursive: true }); const out = join(ROOT, "out/review", `${ep}-3d${only ? `-L${only[0]}` : ""}.jpg`); const files = readdirSync(dir).filter((f) => f.endsWith(".jpeg")).sort();
execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", "1", "-pattern_type", "glob", "-i", join(dir, "*.jpeg"), "-frames:v", "1", "-vf", `tile=${cols}x${Math.ceil(files.length / cols)}:padding=6`, "-q:v", "3", out]); rmSync(dir, { recursive: true });
console.log(`sheet: ${out} (${files.length} frames)`);
