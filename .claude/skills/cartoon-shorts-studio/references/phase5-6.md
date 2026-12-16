# Phase 5 (metadata) and Phase 6 (thumbnail)

## Phase 5 format
- **4 titles**, numbered; #1 is the recommended one, may end with 1–2 emoji. Curiosity-driven, ≤ ~60 chars.
- **Description**: line 1 = the hook (payoff first) + emoji; then 3–6 short lines/paragraphs telling the
  full story with the key verified facts and numbers; a closing question to drive comments ("Would you
  live here? 👇"); then 5 hashtags starting with `#shorts`.
- **Tags**: ~18 comma-separated: place, subject, synonyms, related concepts, "did you know",
  "animated explainer", "youtube shorts", "shorts".
- Save as `claude/phase5-6-<slug>.md` in the attached claude.ai Project (if any), and give titles +
  thumbnail summary in chat.

## Example (Nauru)
**Titles:** 1) This Country Got Rich From Bird Poop… Then It Ran Out 💩🏝️  2) The Island That Sold the Ground
Beneath Its Feet  3) From Richest Country to Broke: The Nauru Story  4) Bird Poop Made This Island Rich

**Description:**
One tiny island became one of the richest countries on Earth… thanks to bird poop. Then the poop ran out. 🏝️
Nauru sits in the middle of the Pacific — so small you can drive all the way around it in about twenty minutes. …
(story with facts: independence 1968; 1970s per-capita income second only to Saudi Arabia; free schools,
hospitals, no income tax; trust fund over a billion dollars; ~80 % mined; fund lost; broke by the 2000s)
Nauru didn't just sell its phosphate. It sold the ground beneath its own feet. 👇
#shorts #nauru #history #pacific #economics

**Tags:** nauru, nauru history, bird poop island, guano, phosphate mining, richest country, … , did you know,
animated explainer, youtube shorts, shorts

## Phase 6: thumbnail (old style)
1. Background: a bright, readable frame from `comp/` (or `frames/`) that shows the subject — **without**
   baked 3D text. Usually a wide/aerial from the payoff section.
2. Character: render a shocked/pointing character PNG with the video's own outfit:
   from the project dir: `node ../tcx.mjs '{"nrman": ["nrA", {"R":"point","L":"hang","expr":"shock","facing":0,"seed":5}]}'`
   → `/tmp/char_nrman.png` (map of key → [outfitKey, pose opts], drawn by web/thumbchar.html; pose opts
   are the same ones `person()`/`R()` take in story.js — copy them from an actorsAt pose in the video).
3. Compose: `python3 ../thumbgen.py bg.jpg /tmp/char_x.png out/thumbnail_9x16.jpg '<json>'` with
   `{"top":[["RICH FROM",150,150,[255,255,255]],["BIRD POOP?!",300,150,[255,214,0]]],
     "bot":[["NAURU",1660,96,[255,255,255]],["PACIFIC OCEAN",1770,70,[255,214,0]]],
     "stamp":"THEN IT RAN OUT","stampY":560,"stampCol":[220,40,40],"sat":1.25}`
   (each text = [text, y_px, font_px, rgb(, maxw for bot)]; stamp is a rotated rounded box; sat default 1.15)
   Character on the LEFT (user preference): add `"chX":20,"chH":800` and render the pose pointing right
   (`"R":"point","facing":0.4`). Other options: `chX`/`chH` (character x / height px), `stampX`, `stampY`,
   `zoom`, `off` [x,y], `flip` (avoid: mirrors flags/text), `botLeft` (bottom text at left; not with a left character).
   To change which side something is on, never mirror the background: re-render it with `window.CAMO`
   ({pos,look,fov}, absolute coords) via `PRE=` (and a story.js copy for light overrides) — see projects/venus/phase5-6-venus.md.
4. Look at it: text inside the frame, character not covering the subject, stamp not over text.
   1080×1920 JPEG. Delivered thumbnails: Liziba (grandma pointing, "A TRAIN DRIVES / INTO THIS BUILDING",
   green "19 FLOORS" stamp), Nauru (islander, "RICH FROM / BIRD POOP?!", red "THEN IT RAN OUT").
