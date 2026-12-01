// node scripts/phonemes.mjs "Wi-Fi QR GPS Huawei"
// Prints how the voice will pronounce each word, so odd words can be respelled with [spoken|SHOWN] markup
// before generating the voice, e.g. [why figh|Wi-Fi], [Q R|QR].
import { phonemize } from "phonemizer";
const words = process.argv.slice(2).join(" ").split(/\s+/).filter(Boolean);
if (!words.length) { console.error('usage: node scripts/phonemes.mjs "word1 word2 ..."'); process.exit(1); }
for (const w of words) console.log(`${w.padEnd(18)} ${(await phonemize(w, "en-us")).join(" ")}`);
