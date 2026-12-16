# Phase 5 + 6 — "On Venus, a Day Is Longer Than a Year"

## Titles
1. On Venus, a Day Lasts Longer Than a Year 🪐☀️  ← recommended
2. The Planet Where the Sun Rises in the West
3. Venus Spins Backwards… and Nobody Knows Why
4. You'd Have Your Birthday Before a Venus Day Ends

## Description
On Venus, one day lasts longer than a whole year… and the sun rises in the west. ☀️🪐

Venus is almost the same size as Earth (12,104 km wide vs 12,742 km), but it spins slower than any other planet. One full turn takes 243 Earth days. One trip around the Sun takes just 225.

It also spins backwards. Stand on Venus and the sun would rise in the west and set in the east, very slowly. From one sunrise to the next takes about 117 Earth days.

Not that you'd see it. Thick clouds of sulfuric acid hide the sky. The ground is about 465 °C, hot enough to melt lead, and the air presses down about 90 times harder than on Earth.

Strangest of all: the planet barely turns, but the cloud tops race all the way around it in about 4 days.

Why does it spin backwards? One idea is that a giant crash flipped it. Another is that its heavy air worked like a brake, slowed it to a stop, then pushed it the other way. Nobody knows for sure.

Would you want a birthday that comes before your first day ends? 👇

#shorts #venus #space #astronomy #science

## Tags
venus, planet venus, venus facts, day longer than year, venus rotation, retrograde rotation, sun rises in the west, solar system, planets, space facts, astronomy, sulfuric acid clouds, venus temperature, superrotation, did you know, animated explainer, youtube shorts, shorts

## Phase 6 — thumbnail (old style)
See `thumbnail_9x16.jpg` (added once the frames are rendered): Venus plain at sunrise in the background, a shocked astronaut pointing, top text "A DAY LONGER / THAN A YEAR?!", red stamp "SUN RISES IN THE WEST", bottom "VENUS".

## Thumbnail (delivered)
`previews/venus_thumbnail_9x16.jpg` — background: frame 70 re-rendered with actors hidden
(copy of web/ with `drawActors([...(window.NOACT?[]:actorsAt(f, T)), ...` and `PRE="window.NOACT=1" UI=none`),
character (on the LEFT, pointing right) `node ../tcx.mjs '{"vR2": ["vA", {"L":"hang","R":"point","expr":"shock","facing":0.4,"seed":5}]}'`,
spec `{"top":[["A DAY LONGER",150,150,[255,255,255]],["THAN A YEAR?!",300,150,[255,214,0]]],
"bot":[["VENUS",1640,120,[255,255,255]],["2ND PLANET",1780,70,[255,214,0]]],
"stamp":"SUN RISES IN THE WEST","stampY":500,"stampCol":[220,40,40],"sat":1.2,"chX":30,"chH":760}`

### Revision 2 — sun on the right (user: "flip the image so the sun is on the other side")
Not a mirror flip (that would mirror the WEST/EAST lettering). Background re-rendered from the far side of the
double-sided signpost with the sun swung a little so the sign reads front-on: web copy with actors hidden and
`story.js` patched to `L.az = window.SUNAZ ?? P.az` / `sunAz: window.SUNAZ ?? P.az`, then
`PRE="window.NOACT=1; window.SUNAZ=170; window.CAMO={pos:[6001.3,1.25,3.6],look:[5991.855,2.55,6.886],fov:44}" UI=none DS=1 node render.mjs <dir> 70-70`.
Compose: same spec with `"chX":30,"chH":760,"stampY":490,"zoom":1.1,"off":[0.6,0.05]` → character left,
signpost centre (WEST pointing right), sun right.
