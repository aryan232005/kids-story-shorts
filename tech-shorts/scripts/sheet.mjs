// node scripts/sheet.mjs eNN [count=36]
// Renders a contact sheet (count frames in a 6-wide grid, labelled "L<line> · <time>") to out/review/eNN.jpg.
// Open that image to check every scene before rendering the MP4.
// To look at one frame full size:  npx remotion still src/index.ts eNN-<slug> out/review/f.png --frame=<n>
import { join } from "node:path";
import { mkdirSync } from "node:fs";
import { ROOT, needEpisode, bundleProject, browserExecutable } from "./lib.mjs";

const ep = process.argv[2], count = +(process.argv[3] || 36);
needEpisode(ep);
const { renderStill, selectComposition } = await import("@remotion/renderer");
const serveUrl = await bundleProject();
const inputProps = { ep, count };
const composition = await selectComposition({ serveUrl, id: `sheet-${ep}`, inputProps, browserExecutable: browserExecutable() });
mkdirSync(join(ROOT, "out/review"), { recursive: true });
const output = join(ROOT, "out/review", ep + ".jpg");
await renderStill({ serveUrl, composition, inputProps, output, frame: 0, imageFormat: "jpeg", jpegQuality: 82, browserExecutable: browserExecutable(), timeoutInMilliseconds: 180000 });
console.log(`sheet: ${output} (${composition.width}x${composition.height}, ${count} frames)`);
