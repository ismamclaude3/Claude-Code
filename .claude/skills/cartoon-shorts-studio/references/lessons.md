# Glitch catalogue: what went wrong before and how it was fixed

Run these checks on every video. Most were reported by the user.

## Automated checks (all must be clean before delivery)
1. `node check.mjs work/chk.json "0-<N-1>" 1` → `window.checkFrame` per frame: `cam_close`, `cam_inside`
   (camera vs geometry), `card_pen` (character penetrating a collider), `card_sunk` (feet below ground).
   Also check the dissolve b-frames: `HASH='#b' node check.mjs work/chkb.json "<B ranges from prep.mjs>" 1`.
2. `node colchk.mjs "0-<N-1>" 2` → `window.colCheck`: characters/vehicles vs `MK.COL` AABBs and `MK.OCOL`
   oriented boxes `[cx, cz, hw, hd, ry, y0, y1]`. Use OBBs for rotated houses/vehicles (AABBs of rotated
   things give false positives). Refine boxes to the real solid parts (e.g. balcony slab + rail only).
3. finish.sh QA: no `freeze_start`/`black_start`, loudness ≈ −14 LUFS.
4. **Stutter scan** on `comp/`: per-frame mean abs diff (downsample ×8); flag diff > max(3× local median, 10).
   Every spike must be explained (intentional splat/rewind/quick pan) or fixed.
5. Look at a contact sheet of every shot middle + every transition + `out/qa_sheet.jpg`.

## Fixes that worked
| symptom | cause | fix |
|---|---|---|
| desk camera snaps/yaws right before a paper transition | near-vertical look → yaw flip | add an extra key with **identical x** to the target (approach keys share x), re-render range |
| camera dips into terrain/plateau/train between keys | Hermite overshoot | monotone tangent limiter in `herm` + extra intermediate keys |
| camera inside a tree / sign / beam | key placed blindly | `PRE='window.__CAM=…'` test stills; move key; re-check with check.mjs |
| 3D text leaves frame or overlaps stamp | world-anchored text at wide angle | `inFrame` guard in `t3`, camera-anchored `tA`, drop text that can't fit; move stamps (e.g. sy −0.45) |
| overlay text overlaps (user: "overlapping at 0:26") | two OV boxes same slot | timeline the overlay slots; one box per slot |
| buildings merged / overlapping | procedural placement | keep a footprint list and reject overlaps; spacing ≥ 1 m; check from the air |
| characters in railings/flagpoles/coast | spawn points | move spawns; card_pen/card_sunk; people y = ground y exactly |
| missing SEQ for a shot → crash | shot added without camera | every SHOTS id needs SEQ (alias to a similar one if needed) |
| glare / black wedge at sunset | sun in front of camera | rotate sun az behind camera (e.g. 35) and re-render affected ranges |
| paper inset colours differ from 3D | inset sketched under old lighting | regenerate inset with sketch2.py after any relight |
| night glow too strong (user) | emissive + bloom | lower bloom, emissive ~0.3–0.6, lamp intensity ~1.8, window intensity ~0.6 |
| dark close-ups (tyres, ceilings) | no local light | add PointLights (`MK.PL`) and env fill |
| blurry fast moves | motion blur | cap `mb` at 0.016 |
| flat single-colour floors/walls (user) | plain materials | painted tile/plank/concrete/grime textures with tbox texel density, glossy env |
| thumbnail background had baked 3D text | wrong frame | use a frame without t3 text |
| OOM loops | 2 DS workers, same scene | WORKERS=1; free canvases after upload; RELOAD=400 |
| corrupt/black frames after restart | killed mid-write | prq.sh sweep (mean < 5 or unreadable) → delete → RESUME |
