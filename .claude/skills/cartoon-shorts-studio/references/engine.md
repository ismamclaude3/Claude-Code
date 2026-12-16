# Engine and project anatomy

## Files in a project (`~/shorts/<slug>/`)
| file | role |
|---|---|
| `build.py` | assembles `web/main.js` = `../engine_main.js` head + `../w_common.js` + `web/<world>.js` + `web/w_state.js` + engine middle + `web/w_ws.js` + engine tail, then applies `../hq.py` (HQ shaders: glossy env reflections, soft shadows, bloom), `../lookv2.py` (grade/look), `../checkpatch.py` (exposes `window.checkFrame`). Also regenerates `web/toon.js` = toonbase.js + roman.js. **Run after every edit.** |
| `web/<world>.js` | the 3D world (ES module, top-level await OK). Starts with helper blocks (`kit/helpers.js`, `kit/helpers2.js`), then painters (canvas textures), materials, sets, props, `MK` registry of animated things, `MK.COL` AABBs + `MK.OCOL` oriented boxes for collisions, `text3d` labels, PointLights `MK.PL`. |
| `web/w_ws.js` | `worldState(f)`: drives everything per frame from `worldAt(f)` (progress values 0..1 → instance matrices, vehicles, doors, coins, flags, lights) + `window.colCheck(f)`. Must be a pure function of f (deterministic, rewindable: frames render out of order and in parallel). |
| `web/w_state.js` | shared state extras (god-ray shafts etc.). |
| `web/story.js` | the film: exports `TOTAL, SHOTS, DISS, LIGHTS, AER, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt`. Everything is a pure function of the frame. |
| `web/roman.js` | character outfits (`OUTFITS` via `Object.assign`), headgear, props for the Pen card painter (toonbase.js). |
| `web/paint*.js` | texture painters; `web/tex/in_*.jpg` sketched desk insets for paper transitions. |
| `render.mjs` | Playwright → `renderFrame(f)` → `out/f####.jpg`. Env: `UI=none` (3D only) / `UI=only` (overlay PNG layer), `DS=1` (1.5× supersample 1620×2880 → down), `HASH='#b'` (dissolve b-variant), `RESUME=1`, `REV=1` (reverse order), `RELOAD=n` (reload page every n frames; memory), `PRE='js'` (run before rendering, e.g. `window.__CAM={pos,look,fov}` to test a camera), `GPU=1`. |
| `prep.mjs` | writes `work/diss.json`, `uiframes.txt`; prints `TOTAL\t<b-variant ranges>` |
| `prq.sh` / `fix.sh` / `resume.sh` | full pipeline / partial re-render / resumable re-render (see workflow.md) |
| `comp.py` | composes `frames` (+ `frames_b` cross-dissolve per diss.json) + `ui` overlays → `comp/` |
| `finish.sh` | encode CRF 17 + loudness −14 LUFS + limiter + QA (freeze/black detect, qa_sheet.jpg) |
| `audio.py` → `mix.py` | synth music/SFX stems from a cue table; mix with music −6 dB under voice (gated RMS), SFX ≤ voice |
| `check.mjs`, `colchk.mjs` | geometry QA without rendering (see lessons.md) |
| `sketch2.py src dst seed mode [crop]` | turns a rendered frame into a pencil/ink sketch for a desk inset |
| `timing.py voice.mp3 script.txt --out work` | phrase timing (script-aligned to silences) |

## story.js conventions (see examples/nauru/web/story.js)
- `SHOTS = [{ id, a, b, light, sets: [...] }]` – frame ranges, light preset, which sets are visible.
- `DISS0 = [[a, b, B], …]` – dissolve windows. Frames a..b render twice: variant 'a' (shot before, time
  clamped to B−0.5) into `frames/` and variant 'b' (`#b`, clamped ≥ B) into `frames_b/`; comp.py blends.
- **Paper transition**: `PAPER = [[a, b, 'insetKey', 'aerKey'], …]`. The desk set lives at x+20000
  (`DK(x,y,z)`), with sketched insets `INSET[k]` on the desk. `alignI(k, F0, fov)` returns a camera looking
  straight down at an inset so that it fills the frame; `AER[k]` is the matching world camera. During the
  dissolve the fov zooms (`fovZ` 50→36) so the sketch and the 3D frame line up, then the camera flies on.
  Make the inset with `sketch2.py` from a still of the AER camera **under the final lighting**.
- Cameras: keyframes `KS(f, pos, look, fov, extra)`, `KAf(f, camObj, fov)`; per-shot sequences `SEQ.<id>`.
  `herm` = cardinal Hermite (tangent 0.92) with a **monotone tangent limiter** (prevents overshoot into
  terrain). `camSmooth` interpolates position and look-direction (+log distance) separately. Motion blur
  `mb` capped at 0.016. Every shot ID needs a SEQ entry (missing → crash).
- Lights: `LIGHTS.<preset> = { ...BASE, az, el, sun, sunI, sky, ground, hemiK, skyTop, skyHor, fog,
  fogNear, fogFar, sat, gain, vig, bloom, bloomT, expo, rim, ao, … }`. Presets used: desk, deskD, day,
  gold, dusk, blue, night, stIn (interior). Sun az roughly behind the camera for the hero shots (avoids glare).
- `actorsAt(f, T)` – character cards: `person(T, f, outfitKey, seed, pos, {R, L, expr, facing, …}, {s})`.
  Arms: hang, point, up, wave, hip, cross, thumb, reach, lift, cheek, … Expressions: smile, neutral, laugh,
  shock, … `life()` adds idle tilt/bob/blink so nobody freezes. Ground people at the surface y exactly.
- `fxAt(f, T)` – effects + text: `FX(key, draw, pos, s, extra)`; `OV(...)` = camera-locked 2D overlay
  (infographic boxes, counters, map pins) drawn in the UI pass; `t3(id, a, b, pos, {half})` = 3D world
  text that fades in/out and **auto-fades when it would leave the safe frame (`inFrame`)**; `tA` =
  camera-anchored 3D text. Keep overlay boxes inside sx/sy safe area (±0.42 x, ±0.42 y).
- `worldAt(f)` – progress values for w_ws.js (construction, mining, train position, doors, counters).

## Rendering facts
- SwiftShader CPU WebGL: ~10 s/frame plain, 25–40 s with DS=1. A 70 s video ≈ 2100 frames + dissolves
  + UI pass ≈ 15–25 h with one worker. Two workers on one heavy project → OOM; two projects at once
  with one worker each is fine (~4.8 GB).
- The environment can restart and kill background jobs: re-run the same `prq.sh`/`resume.sh` (all
  stages are RESUME-safe). Delete 0-byte/corrupt JPEGs first (prq.sh does a black/corrupt sweep).
- Never use `toDataURL` on a lost context; render.mjs reloads on "Context Lost".
