# The user's standing rules (collected across the whole series)

These were stated by the user, many of them repeatedly. Treat each as a hard requirement.

## Process
- Phases: ideas → script → their ElevenLabs voiceover → video → Phase 5 (titles, description, tags) →
  Phase 6 (thumbnail). Scripts in English unless told otherwise.
- **New ideas = a set of 10**, numbered, like before (never just one). The user picks numbers and gives
  lengths ("3 & 10 / 60 seconds each / English"). Some batches have a fixed mix the user dictates.
- **Hook = the surprising payoff in the very first line.** Make the first line of each section hook too.
  If the intro says "three", the video must cover three.
- **Voiceover is always sped up** (ffmpeg `atempo=1.25`) for a pacey video. The user gives raw lengths
  (e.g. "1:20"); the video length follows the sped-up voice.
- **One video at a time, fully finished**: "generate video 3 first … make sure no glitches are there …
  check for glitches, fix if any, finalize it, phase 5 & 6, send me the video, then same for the next".
- **Progress images + time estimates** during renders, whenever asked "how long" and at milestones.
  Answer "how long" with remaining time and a current frame.
- Send stills before long renders when the look changes.
- **Disk rule**: when space runs low, after finishing a new video delete the OLDEST finished project
  (rolling). Only old video projects — never the current or the engine.
- Deliver the master (full quality). A lighter share copy is optional — the user asked why there were
  two; explain or send only the master.

## Zero glitches (the user's biggest complaint area)
- Text must stay inside its box and inside the frame (overlay safe area and 3D text both). No text
  overlapping other text or a stamp.
- Characters never go inside objects; "every object being hard, so nothing goes through / physics
  actually working". Feet on the ground (not sunk, not floating), no walking through railings, cars,
  poles, flags, doors.
- Camera never inside or grazing geometry (trees, walls, plateaus, trains, signs); nothing blocks the subject.
- Structures/buildings never merge or overlap each other ("buildings merged / fix these").
- Open doors must not reveal a wall right behind them.
- **No stutters**: no camera snaps, yaw flips, popping objects, or jerky places; super-smooth.
- No black/frozen/corrupt frames; correct flags and colours.

## Look
- Highest quality regardless of credit use; beat the previous best and the references.
- References to match/surpass: "The Spike Effect" (soft realistic lighting/camera), "Why Astronauts
  Can't Flush in Space", "An Unstoppable Spear vs an Unbreakable Shield"; and the user's own earlier
  shorts (−50 °C town, living underground, 7-day train, island that doesn't exist, stop sign, island).
- Darker but **vibrant** colours ("not so bland"), perfect grading, glossy/"glazy" reflective surfaces,
  more realistic, better shadows/sun/reflections/environment.
- Textures everywhere: no one-colour floors, walls, roads — tiles, seams, grime, wear, patterns.
- Glow: fine by day; at night keep it restrained (bloom and emissive lowered).
- Flags highlighted when a country is shown (e.g. Bangladesh flag in the malls video), correct colours.
- No Arabic writing on the Arribs school; real-place cameos must look right (Arribs: blue shirt, black
  tie, black pants, black shoes uniform; Chajoy store green, Tasty Treat red).

## Direction
- Paper (sketch-on-desk) transitions in every video + smooth, non-forced 3D camera transitions, and
  "more unique transitions", especially when switching places/countries.
- Infographics like before (2D overlays: counters, gauges, labels, map pins, bars) AND in-world 3D ones.
- Varied text styles: boxes, 3D, floating, stamps — not always boxes.
- Characters: ~60/40 wide/close; "wides are sometimes okay".
- Camera motion pacing is approved: "our motions are fine" — don't slow down or redesign it.
- Every part of a multi-part video must explain the subject in full detail (e.g. each mall ~40 s).

## Thumbnails
- Old style (Moon hoax, Eiffel, Coober Pedy, survival condo; also "One House, Two Countries", "4 Borders
  to Get to School", "French Today, Spanish Tomorrow"): a bright, punchy frame from the video as
  background, one big shocked/pointing cartoon character that matches the video's characters, huge
  2-line top text (white + yellow, thick black outline), a coloured rotated stamp, location text at the
  bottom. Not the plainer newer style. No baked-in 3D text from the video in the background frame.
- **Character goes on the LEFT** (user, Venus): character at the bottom-left (`chX` ≈ 15–30), facing and
  pointing RIGHT toward the subject/stamp (re-render the pose with `R:"point"`, `facing` > 0 — never `flip`,
  it mirrors flags/text); bottom location text stays bottom-right (no `botLeft`). Size it (`chH` ≈ 760–880)
  so it doesn't hide the key subject (e.g. the sun).

## Reference upgrades (chosen by the user after "The Strangest Tree of WWI" + "Car Stuck on Train Tracks")
Apply to every new video from Venus onward, ON TOP of everything above:
1. **Wet reflective ground + long low-sun shadows**: puddles/wet surfaces reflecting the sky almost
   everywhere it makes sense; low golden sun, long hard shadows, warm ground vs cool sky, rim light.
2. **Continuous-camera transitions** — fly-through from place to place, push into a texture and pull out
   in the new scene, follow an object (e.g. a bullet) to the next place. **Keep all the old camera
   movements and paper transitions too**; mix old and new.
3. **Exploded views and cutaways** as the main explainer device (split objects apart, peel layers,
   underground/inside sections, tabletop models).
4. **Lots of debris/particles**: chips, sparks, dust, splashes, shards, plus small camera shakes on impacts.
5. **More physical acting**: run cycles, falls, crawls, pointing, an expression change on almost every line.
6. **Text inside the world** (signs, banners, newspapers, pinned notes) + a callback ending — **combined
   with the old text styles** (boxes, 3D, floating, stamps) and 2D/3D infographics.
- Not chosen: one-word captions → **no word-by-word captions**.
- Avoid from the references: captions over faces, depth of field so heavy it hides detail, no infographics.

## Issues the user had with the Nauru video (avoid in every video)
- **Looked flat / bland**: richer colour contrast, stronger lighting (low sun, long shadows, rim light), detailed
  textures and glossy reflections in every shot — no plain island/desk shots.
- **Characters**: more characters in more shots, bigger in frame, always acting (walking/running, gestures,
  expression changes), feet exactly on the ground. Nauru had long stretches with no or tiny characters.
