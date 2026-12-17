#!/bin/bash
# Full render pipeline (resumable: just run it again after any crash/restart).
#   bash prq.sh "Video-Title"        WORKERS=2 bash prq.sh ...   (default 1; use 2+ only if RAM >= ~8 GB per worker)
cd "$(dirname "$0")"; export FPS=${FPS:-30}; T="${1:-short}"; W=${WORKERS:-1}
IFS=$'\t' read -r N B < <(node prep.mjs); A="0-$((N-1))"
echo "start $(date +%T) N=$N workers=$W" > prq.log
rr(){ for i in $(seq 1 200); do env "$@" && return 0; echo "retry $i $* $(date +%T)" >> prq.log; sleep $((10 + RANDOM % 50)); done; }
par(){ # par <outdir> <ranges> <extra env...>: W workers, odd ones reversed, staggered start
  local o=$1 r=$2; shift 2; for k in $(seq 1 $W); do ( [ $k -gt 1 ] && sleep $((80*(k-1))); if [ $((k%2)) -eq 0 ]; then rr REV=1 RESUME=1 "$@" node render.mjs $o "$r"; else rr RESUME=1 "$@" node render.mjs $o "$r"; fi > w_${o}_${k}.log 2>&1 ) & done; wait; }
par frames "$A" UI=none DS=1 RELOAD=400;            echo "frames $(ls frames | wc -l) $(date +%T)" >> prq.log
[ -n "$B" ] && par frames_b "$B" HASH='#b' UI=none DS=1; echo "frames_b $(ls frames_b 2>/dev/null | wc -l) $(date +%T)" >> prq.log
python3 - <<'PY' > black.txt
import glob, numpy as np
from PIL import Image
bad=[]
for d in ['frames','frames_b']:
    for p in sorted(glob.glob(d+'/*.jpg')):
        try:
            if np.asarray(Image.open(p).resize((54,96))).mean() < 5: bad.append(p)
        except Exception: bad.append(p)
print(' '.join(bad))
PY
for p in $(cat black.txt); do rm -f $p; done
rr RESUME=1 UI=none DS=1 node render.mjs frames "$A" > fE.log 2>&1; [ -n "$B" ] && rr HASH='#b' RESUME=1 UI=none DS=1 node render.mjs frames_b "$B" >> fE.log 2>&1
echo "black fixed: $(cat black.txt | wc -w) $(date +%T)" >> prq.log
par ui "$A" UI=only DS=1;                            echo "ui $(ls ui | wc -l) $(date +%T)" >> prq.log
(python3 comp.py > cA.log 2>&1) & (REV=1 python3 comp.py > cB.log 2>&1) & wait
echo "comp $(ls comp | wc -l) $(date +%T)" >> prq.log
FR=comp bash finish.sh "$T" > fin.log 2>&1
ffmpeg -v error -y -i "out/${T// /-}.mp4" -c:v libx264 -preset medium -crf 21 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 160k "out/${T// /-}_share.mp4"
echo "done $(date +%T)" >> prq.log
