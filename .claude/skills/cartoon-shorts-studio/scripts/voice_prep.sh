#!/bin/bash
# Speed up the user's ElevenLabs voiceover (standing rule: atempo 1.25, pitch kept) -> <project>/voice.mp3
#   bash voice_prep.sh <uploaded.mp3> <project_dir> [tempo=1.25]
set -e; IN="$1"; D="$2"; TP="${3:-1.25}"
ffmpeg -v error -y -i "$IN" -af "atempo=$TP" -ar 44100 -ac 1 -b:a 192k "$D/voice.mp3"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$D/voice.mp3" | awk '{printf "voice.mp3: %.2f s = %d frames @30fps\n", $1, int($1*30+0.5)}'
