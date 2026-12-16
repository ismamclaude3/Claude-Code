#!/bin/bash
# Re-render only some frames after a fix, then re-comp + re-encode.   bash fix.sh "Video-Title" "2846-2905,3010-3020"
# (Delete nothing by hand: this forces re-render of the given ranges in frames/, frames_b/ (if inside a dissolve) and ui/.)
cd "$(dirname "$0")"; export FPS=${FPS:-60}; T="$1"; R="$2"
IFS=$'\t' read -r N B < <(node prep.mjs)
python3 - "$R" <<'PY'
import sys, os
for p in sys.argv[1].split(','):
    a, b = (p.split('-') + [p])[:2]
    for f in range(int(a), int(b) + 1):
        for d, e in (('frames', 'jpg'), ('frames_b', 'jpg'), ('ui', 'png'), ('comp', 'jpg')):
            q = f'{d}/f{f:04d}.{e}'
            if os.path.exists(q): os.remove(q)
PY
RESUME=1 UI=none DS=1 node render.mjs frames "$R" > fx1.log 2>&1
[ -n "$B" ] && RESUME=1 HASH='#b' UI=none DS=1 node render.mjs frames_b "$B" > fx2.log 2>&1
RESUME=1 UI=only DS=1 node render.mjs ui "$R" > fx3.log 2>&1
python3 comp.py "$R" > fx4.log 2>&1
FR=comp bash finish.sh "$T" > fin.log 2>&1; tail -4 fin.log
