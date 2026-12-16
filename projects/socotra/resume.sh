#!/bin/bash
# resume.sh <dir> <title> <ranges>
cd "$1"; export FPS=${FPS:-60}; T="$2"; R="$3"; rr(){ for i in $(seq 1 50); do env "$@" && return 0; sleep 15; done; }
IFS=$'\t' read -r N B < <(node prep.mjs)
rr RESUME=1 UI=none DS=1 node render.mjs frames "$R" > rs1.log 2>&1
[ -n "$B" ] && rr RESUME=1 HASH='#b' UI=none DS=1 node render.mjs frames_b "$B" > rs2.log 2>&1
rr RESUME=1 UI=only DS=1 node render.mjs ui "$R" > rs3.log 2>&1
python3 comp.py "$R" > rs4.log 2>&1
FR=comp bash finish.sh "$T" > fin.log 2>&1
ffmpeg -v error -y -i "out/${T}.mp4" -c:v libx264 -preset medium -crf 21 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 160k "out/${T}_share.mp4"
echo done > resume.done
