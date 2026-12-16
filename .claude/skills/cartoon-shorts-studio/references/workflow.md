# Workflow, phase by phase

## 1. Ten ideas
Numbered 1–10. For each: **title** (5–8 words), **hook line** (payoff first: "In China, a train drives
straight into a nineteen-floor apartment building… and stops inside it."), **the twist** (last line),
**why it animates well** (2–3 big visual moments), **true/disputed/legend**. Verify every key fact with a
web search before offering. Mix eras/places/themes; respect any mix the user dictates. Ask them to reply
with numbers, length and language.

## 2. Script
- Raw length the user names is for the unsped ElevenLabs read (~3.6 words/s raw; 60 s ≈ 215–225 words);
  after atempo 1.25 the video is ~0.8× as long.
- Structure: hook (payoff, first sentence) → place/setting with a concrete detail → escalation beats with
  numbers → the "most people think…" myth-bust or mechanism → twist line as the last words.
  Multi-part videos (e.g. three malls): each part ~40 s, explains everything about it, own hooky first line.
- Plain spoken English, contractions, numbers as words, no stage directions.
- Give a copyable block + word count + estimated raw/sped length + a "Facts" list with sources checked.
- Save to the project doc `claude/scripts-<slugs>.md` if a claude.ai Project is attached.

## 3. Voice
`bash <skill>/scripts/voice_prep.sh <upload.mp3> <proj>` → voice.mp3 at 1.25×, prints frames.
Put the final script text in `<proj>/script.txt`; `python3 timing.py voice.mp3 script.txt --out work`
→ `work/phrases.json` (check pauses land at sentence ends). TOTAL = round(duration × 30).

## 4. Build the video
1. `bash <skill>/scripts/new_project.sh ~/shorts <slug>`; copy the closest example's web files in.
2. Plan in `work/PLAN.md`: one row per shot (frames, words, place, light, camera, characters, overlays,
   SFX). Each sentence is illustrated literally; numbers become infographics; places switch via a paper
   transition or a unique 3D transition (fly-through, whip, rack, push into a map/screen/window,
   dissolve). At least two paper transitions. ~60/40 wide/close for characters.
3. World: textured, glossy, darker-vibrant; colliders for everything solid (`MK.COL`/`MK.OCOL`); no
   overlapping footprints. Characters' outfits in roman.js; test with `web/char.html` sheet.
4. Story: SHOTS, DISS0, PAPER, SEQ cameras, LIGHTS, actorsAt, worldAt, fxAt (OV infographics + t3 text).
5. `python3 build.py w_<world>.js` → stills sheet of every shot middle and transition:
   `UI=none node render.mjs stills/a "40,120,…"` (add `DS=1` for final-look checks) →
   `python3 sheet.py stills/a stills/sheet_a.jpg` → look → fix. Send the sheet to the user.
6. `node check.mjs …` + `node colchk.mjs …` → 0 issues (lessons.md).
7. Inset sketches for paper transitions: render the AER camera still under its final light, then
   `python3 sketch2.py stills/x.jpg web/tex/in_<k>.jpg <seed> color [crop]` (mode `color` = watercolour sketch, anything else = pencil).
8. Audio: edit cue table in audio.py (events in frames), `python3 audio.py`,
   `python3 mix.py voice.mp3 music.wav sfx.wav` (confirm music −6 dB vs voice, SFX ≤).
9. Full render: `cd <proj> && nohup bash prq.sh "Video-Title" > prq.out 2>&1 &`
   Stages: frames → frames_b (dissolves) → black/corrupt sweep → ui → comp → finish.sh → share copy.
   Progress: `cat prq.log; ls frames | wc -l` → ETA = remaining frames × s/frame (from w_*.log).
   Send a recent frame from `frames/` with the ETA when the user asks "how long".
   After a crash/restart: just run the same command again (RESUME everywhere).

## 5. QA → fix loop (never skip)
- Run all checks in lessons.md (check.mjs, colchk, finish QA, stutter scan, contact sheet).
- Fix in story/world → `python3 build.py …` → `bash fix.sh "Video-Title" "a-b,c-d"` (deletes and re-renders
  just those frames incl. b-variants and UI, re-comps, re-encodes). For long ranges in the background:
  `nohup bash resume.sh <proj> "Video-Title" "a-b" &` (writes resume.done).
- Re-run the checks on the fixed ranges. Deliver only when clean.

## 6. Deliver
- `out/<Video-Title>.mp4` (master, CRF 17) — send with SendUserFile; optional `_share.mp4` (CRF 21).
- Thumbnail (phase5-6.md) → `out/thumbnail_9x16.jpg`.
- Phase 5/6 text in chat (titles + thumbnail summary) and full version in the project doc.
- Short summary of what was checked/fixed (user likes to know glitches were checked).
- Disk: `df -h`; if low, delete the oldest finished project folder(s) (rolling), say which.
