#!/bin/bash
# New video project from the template.   bash <skill>/scripts/new_project.sh ~/shorts <slug>
# Template = "Three Giant Malls" (full working video). Copy, then replace web/w_<world>.js + web/story.js + web/roman.js outfits + audio.py cues.
set -e; SK="$(cd "$(dirname "$0")/.." && pwd)"; WS="$1"; S="$2"; [ -n "$S" ] || { echo "usage: new_project.sh <workspace> <slug>"; exit 1; }
[ -f "$WS/engine_main.js" ] || bash "$SK/scripts/setup.sh" "$WS"
mkdir -p "$WS/$S"; cp -r --update=none "$SK"/kit/template/. "$WS/$S/" 2>/dev/null || cp -rn "$SK"/kit/template/. "$WS/$S/"
mkdir -p "$WS/$S/out" "$WS/$S/work" "$WS/$S/stills"; [ -e "$WS/$S/node_modules" ] || ln -s ../node_modules "$WS/$S/node_modules" 2>/dev/null || true
echo "project: $WS/$S   (build: cd $WS/$S && python3 build.py w_<world>.js ; test: UI=none node render.mjs stills/t \"10,600\")"
