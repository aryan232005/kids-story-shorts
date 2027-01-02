# How the 3D films are made (look and movement of a 3D cartoon)

From 2026-12-31 Aryan wants the daily stories to look and move like a 3D cartoon: soft rounded characters, real walking,
blinking, talking mouths, light and shadow, a moving camera and a softly blurred background. **The cast stays exactly the same**
(species, colours, outfits, sizes, voices). Full examples: `src/ep3d/e32.ts` (Short), `src/ep3d/e33.ts` + `src/ep3d/x17.ts` (Short and long video of one story, sharing
`src/ep3d/strongest.ts` for places, props and helpers: the fastest way to make a day's pair).

| File | What it holds |
|---|---|
| `src/kit3d/toon.ts` | the whole cast in 3D, built from `src/cast.json` (every species drawn so far) |
| `src/kit3d/anim.ts` | faces, poses, `walk`, `jump`, `hops`, easing |
| `src/kit3d/world.ts` | ground, grass, trees, bushes, lake, mud, path, rocks, fence, sky; times: day, gold (late afternoon), sunset, eve, night, dream, lamp (indoors on a dark evening); `hills`, `bare` earth |
| `src/kit3d/things.ts` | props: house, basket, pot, log, table, sign, boat, fruit, cake, room (indoors), shovel, watering can, potted tree, sapling, rocks, hole, mound, flower, windmill |
| `src/kit3d/kitchen.ts` | Granny's lamplit kitchen (floor at y 40 in `src/ep3d/jam.ts`): window that blows open, door, shelf, stove, chair, jam pot, jam splash, paw prints, woolly hat, egg that hatches, magnifying glass, washing line |
| `src/kit3d/props.ts` | effects: star / heart / drop bursts, the rope net, wind with flying leaves (`gust`), soft rain (`rain`) |
| `src/kit3d/movie.ts` | shots: camera + acting for every script line, automatic lip-sync |
| `src/kit3d/Video.tsx` | titles, word captions, voice, music |
| `src/ep3d/<ep>.ts` | one film (add it to `src/ep3d/index.ts`) |

## Commands (after the voice and the music exist; same `make-voice.mjs` and `make-audio.mjs` as always)
```bash
node scripts/sheet3d.mjs eNN 36                      # contact sheet, out/review/eNN-3d.jpg: look at every cell
node scripts/sheet3d.mjs xNN 150 --lines=0-27          # part of a long film; draw 2 parts at once, then the next
node scripts/sheet3d.mjs eNN --at=8.0,8.2,8.4,8.6    # check one movement step by step
nohup node scripts/render3d.mjs eNN > out/render-eNN.log 2>&1 &       # out/eNN-<slug>-3d.mp4, 24 fps
nohup node scripts/render3d.mjs xNN --res=0.75 > out/render-xNN.log 2>&1 &   # long video; adds the channel intro itself
```
Measured on a 4-core cloud machine at full size: a 50 s Short takes about 10 minutes, a 5 min long video about 67 minutes (100 MB per
minute). Give the background command a 2 h limit. `--res=0.75` is the quicker choice when time is short.
Before sending: the 3D story comes out about 3 dB quieter than the channel intro, so make a lighter copy with matched volume
(Short: `-af "volume=2.7dB,aresample=192000,alimiter=limit=0.75:attack=5:release=80:level=false,aresample=48000"`; long video, leaves the 7 s intro as it is:
`-af "volume='1+0.445*clip((t-6.8)/0.4,0,1)':eval=frame,aresample=192000,alimiter=limit=0.75:attack=5:release=80:level=false,aresample=48000"`) and `-c:v libx264 -crf 22 -maxrate 8M
-bufsize 16M -c:a aac -b:a 192k -movflags +faststart`. Measure it with `-af ebur128=peak=true`: aim for about -15.3 LUFS and a peak below -1 dBFS. The right amount differs per story (x18 needed 0.2 in place of 0.445, e34 1.1 dB in place of 2.7): measure, then redo only the audio with `-c:v copy`.
Graphics: on a PC the graphics card is used. In the cloud run `apt-get install -y libegl1 libegl-mesa0 libgl1-mesa-dri` first
(about twice as fast as without). `REMOTION_GL=angle|angle-egl|swangle` overrides the choice.

## Writing a film
- `lines[i]` = the shot (or 2-3 shots) for script line i. A `Shot` has `cam(b)` (pos, at, fov, blur, range), `act(b)` (who is
  visible and what they do) and optional `fx(b, props)`. `from: (at) => at("word")` cuts exactly on a spoken word.
- `b.t` = seconds in this shot, `b.lt` = seconds in the line, `b.gt` = seconds in the film, `b.d` = shot length,
  `b.at("word")` = when that word is said, `b.w.h(x, z)` = ground height (always use it for `y`).
- Sizes: Bobo is 2.1 tall. A good close-up is about 5 to 7 units from the camera, two characters 7 to 9, four characters 13 to 15 (9:16).
  In 9:16 only about +-1.9 units are visible at 13 units. `at.y` about 1.5 keeps faces above the captions.
- The person who talks is lip-synced automatically. Give `face`, `body` and `look` in steps: `faces(t, [[0, "happy"], [1.2, "surprised"]])`.
- Walking: `...walk(b.t, [[0, x, z], [2, x, z]], stride)`; feet stay planted. Never slide a character without `walk`.
- Rooms: put `room()` high up, e.g. at y 40, so that no hill pokes through the walls, and add 40 to every y in that scene.
- Things that move: list them in `things` (`{ make, home }`), then `put(b)` in a shot places, carries, grows or hides them (`false`).
- `dim(b)` 0..1 makes the sky grey (a cloud in front of the sun). Sky friends with faces: sun, cloud, wind, mountain.
- Bunny ears: `ears` 0..1 droop when sad, `gust` -1..1 blow in the wind.
- 16:9: captions start at 78 % of the height, so keep faces above that. A face in the background is either whole in the picture or not there.
- Long-video voice: `make-voice.mjs xNN --speed 0.86` (about 5 minutes for 750 words).
- Spilled food must look like food: bright pink-red jam with whole strawberries in it, never plain dark red smears (they can look like a hurt).
- Two characters in 9:16: camera 9 to 11 units away, or one is cut off at the side.
- Side walls of a room must not cast shadows (`castShadow = false`), or anyone near them turns grey.
- New species: add a `case` in `recipe()` (copy the nearest one), check it from the front and from the side before using it.

## Quality check (every film)
1. Every line SHOWS what it says, and each shot has a moving camera and a moving character.
2. No face behind a title, a caption, the edge of the frame or another character. No feet cut off by accident.
3. Change the shot every 2-4 s: close-up, two-shot, group, high, low. No two neighbouring shots alike.
4. Mood matches the line (worried brows go up in the middle; angry brows go down).
5. After the render: watch 6-8 frames in a row in a walk, a jump and a turn, then check size, length and sound with ffprobe.
6. Never copy a famous character, and never the baby or animals of the reference clip. Only our own cast.
