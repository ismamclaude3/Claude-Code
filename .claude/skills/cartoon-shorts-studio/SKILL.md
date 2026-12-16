---
name: cartoon-shorts-studio
description: The user's full vertical cartoon YouTube Shorts studio (10 ideas → verified script → their ElevenLabs voiceover sped up 1.25× → glitch-free 3D cartoon video with paper-desk transitions → Phase 5 titles/description/tags → Phase 6 old-style thumbnail). Use for any new short, idea batch, script, render, fix, or thumbnail in this series. Supersedes cartoon-audio-short.
---

# Cartoon Shorts Studio

Vertical 1080×1920, 30 fps, 40–120 s educational/"weird fact" cartoon Shorts. Flat bean-head cartoon
character cards in a detailed, glossy, darker-but-vibrant 3D world (Three.js r160 in headless Chromium),
with paper sketch-on-desk transitions, gliding Hermite-spline cameras, in-world 3D text plus 2D
infographic overlays, synthesized music + SFX under the user's voice.

This package is the complete working studio carried over from a long series of delivered videos
(Point Roberts, Baarle, Rjukan, Orkney, Hangzhou, Germany, Narayanganj, Sky, Three Giant Malls,
Liziba train, Nauru, …). **Read `references/preferences.md` before anything else** — it is the user's
standing rulebook, and breaking any of it is what they complain about.

## Package map
- `kit/` – shared engine + tools (copied to the workspace root by `scripts/setup.sh`):
  `engine_main.js` (renderer, toon materials, ink, DOF, post, cards), `w_common.js` (shared painters/props),
  `hq.py` `lookv2.py` `checkpatch.py` (build-time shader/look/QA patches), `thumbgen.py` (thumbnails),
  `tcx.mjs` (character PNG for thumbnails), `check.mjs` `camtest.mjs` (QA), `comp_hq.py`, `arc_extras.js`,
  `helpers.js` + `helpers2.js` (texture/prop helper blocks reused at the top of world files).
- `kit/template/` – a complete, working project (Three Giant Malls). New videos start as a copy of this.
- `examples/<slug>/` – story.js, world file, roman.js (outfits), w_ws.js, audio.py, script.txt of 17 finished
  videos (11 older ones are kept as script + story.js in `examples/older/`). **Newest and best: `nauru`,
  `liziba`, `malls`.** Copy patterns from these, not from old ones. Index: `examples/README.md`.
- `scripts/setup.sh` (workspace), `scripts/new_project.sh` (project from template), `scripts/voice_prep.sh` (1.25× voice).
- `references/` – `preferences.md` (rules), `workflow.md` (every phase with commands), `engine.md`
  (story.js/world API), `lessons.md` (glitch catalogue + fixes), `phase5-6.md` (metadata + thumbnail format).

## The pipeline (details in references/workflow.md)
1. **Ideas** – always a set of **10** (mix: normal "weird places/facts" + educational; the user sometimes
   fixes the mix, e.g. "3 normal, 5 educational, 1 Germany, 1 Bangladesh"). Verify facts with web search.
   Hook line states the surprising payoff in the very first sentence.
2. **Script** – for the picked number(s) and length the user names. Raw length is for the *unsped*
   voice; final ≈ raw ÷ 1.25. ~3.6 words/s raw. Copyable block + fact list. Save to the project doc.
3. **Voiceover** – the user records with ElevenLabs (usually "Adam", sometimes "Roger") and uploads mp3.
   Run `scripts/voice_prep.sh upload.mp3 <proj>` (atempo 1.25 — always, they want pace). Timing from the script.
4. **Video** – one video at a time, fully finished before the next: plan → world → story → stills sheet →
   full render with progress images + time estimates → **glitch check → fix → re-check** → deliver.
5. **Phase 5** – 4 titles, description, hashtags, tags. **Phase 6** – thumbnail in the OLD style.
   Write both to the project doc (`claude/phase5-6-<slug>.md`) if a claude.ai Project is attached.
6. **Deliver** master (CRF 17) and, if wanted, a lighter share copy (CRF 21); thumbnail_9x16.jpg.
   Then apply the disk rule (delete the oldest finished project after each new one, when space is low).

## Setup (once per machine)
```bash
bash <skill>/scripts/setup.sh ~/shorts               # copies kit, checks playwright/chromium, numpy, pillow, ffmpeg
bash <skill>/scripts/new_project.sh ~/shorts <slug>  # copy template; then edit web/ files
cd ~/shorts/<slug> && python3 build.py w_malls.js && UI=none node render.mjs stills/t "10,600"   # smoke test
```
Needs Node 22+, Python 3 + numpy + Pillow + OpenCV, ffmpeg, Playwright Chromium. CPU (SwiftShader) rendering is
~10 s/frame at plain res, ~25–40 s/frame with `DS=1` supersampling. With a real GPU try `GPU=1` in
render.mjs (drops the SwiftShader flags) — much faster. RAM: ~2.5–5 GB per render worker on heavy scenes;
`WORKERS=1` default, raise only with RAM to spare.

## Non-negotiables (short form — full list in preferences.md)
- **Zero glitches**: text inside its box/frame, no camera inside objects, characters never inside or
  through anything (all solid, physics believable), structures never merge/overlap, doors don't open onto
  walls, no stutters/snaps, no black/frozen frames. Run every check in workflow.md §QA before delivery.
- **Every video**: paper sketch-on-desk transitions + smooth non-forced 3D camera transitions, varied/unique
  transitions especially between places/countries; 2D infographic overlays AND in-world 3D infographics;
  text styles varied (boxes, 3D, floating, stamps); ~60/40 wide/close for characters ("wides are okay").
- **Look**: darker but vibrant grade, glossy/"glazy" reflective surfaces, realistic soft lighting and
  shadows, detailed textures (never flat single-colour floors/walls), glow good by day but restrained at night.
- **Camera motion pacing is approved — don't redesign it** ("our motions are fine").
- Send stills/progress images and time estimates while rendering; keep a task list.
- Thumbnails in the old style (see phase5-6.md).

## How to build a new video (fast path)
1. Copy the newest example closest in type (`nauru` = island/aerial/economy; `liziba` = building/vehicle/
   cutaway; `malls` = multi-country with flags/interiors) into the new project's `web/`
   (`story.js`, world file, `w_ws.js`, `roman.js`), then rewrite world, shots, outfits and audio cues.
2. `python3 build.py w_<world>.js` (also regenerates web/toon.js) → stills at every shot middle and every
   transition (`node render.mjs stills/a "…"` + `python3 sheet.py stills/a stills/sheet_a.jpg`), look, fix.
3. `node check.mjs work/chk.json "0-<N-1>" 2` and `node colchk.mjs "0-<N-1>" 3` must report 0 issues
   before the full render (no rendering needed — fast).
4. `python3 audio.py && python3 mix.py voice.mp3 music.wav sfx.wav` (music −6 dB under voice, SFX ≤ voice).
5. Full render: `nohup bash prq.sh "Video-Title" > prq.out 2>&1 &` — resumable; re-run after any crash.
   Watch `prq.log`, send a progress frame + ETA when asked/at milestones.
6. QA (workflow.md §QA) → fixes via `bash fix.sh "Video-Title" "a-b,c-d"` (re-renders only those ranges).
7. Thumbnail + Phase 5/6 → deliver.
