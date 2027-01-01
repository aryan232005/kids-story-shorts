# Kids Story Shorts: Hoppleberry Hill studio (Claude Code project memory)

This repo is Aryan's whole animated-story studio for the YouTube channel **Hoppleberry Hill** (kids aged 6-10).
Every day Claude makes ONE new story as two videos (a 9:16 Short `eNN` and a ~5 min 16:9 long video `xNN`), two poster
thumbnails and two caption files. The story series is the **Panchatantra series** (kid-safe retellings, never repeat a tale).

- **Make today's story:** run the slash command `/daily-story` (file: `.claude/commands/daily-story.md`, the master prompt).
  Copy-paste version and scheduling how-to: `MASTER-PROMPT.md`.
- **The runbook:** `DAILY-RUN.md` (steps 0-8, the question-hook rule, the Panchatantra rules, "Running locally in Claude
  Code", "Lessons from earlier runs"). Follow it exactly.
- **The engine:** `tech-shorts/` (Remotion + Kokoro TTS). Rules for scenes: `tech-shorts/HOW-THE-VIDEOS-ARE-MADE.txt`.
  Cast: `tech-shorts/src/cast.json`. Scripts: `tech-shorts/src/scripts.json`. Episodes: `tech-shorts/src/ep/`.
- **The look (from 2026-12-31):** both daily videos are 3D cartoons made with `tech-shorts/src/kit3d` (guide:
  `tech-shorts/HOW-TO-3D.md`, example: `tech-shorts/src/ep3d/e32.ts`). Same cast, colours and outfits as always.
- **History (check before writing anything):** `tech-shorts/channel/history.json` (Shorts) and
  `tech-shorts/channel/explorer-history.json` (long videos). Dates are Asia/Kolkata.
- Never use famous or licensed characters (or look-alikes in AI pictures), brands or real people. Nothing scary, nobody hurt.
- Never upload videos anywhere. Never force-push. MP4s and `tech-shorts/out/` are not committed.
