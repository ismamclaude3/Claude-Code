#!/bin/bash
# One-time workspace setup.   bash <skill>/scripts/setup.sh [~/shorts]
# Creates the workspace root (engine files live here; each video is a subfolder) and makes sure Playwright + Chromium exist.
set -e; SK="$(cd "$(dirname "$0")/.." && pwd)"; WS="${1:-$HOME/shorts}"; mkdir -p "$WS"; cd "$WS"
cp "$SK"/kit/*.js "$SK"/kit/*.py "$SK"/kit/*.mjs . 2>/dev/null || true      # engine_main.js, w_common.js, hq/lookv2/checkpatch.py, tools
[ -f package.json ] || echo '{ "name": "shorts", "private": true, "type": "module" }' > package.json
if node -e "import('playwright').then(()=>process.exit(0),()=>process.exit(1))" 2>/dev/null; then echo "playwright: ok"
else npm i playwright >/dev/null 2>&1 && npx playwright install chromium || echo "!! could not install playwright (offline?). Run: npm i playwright && npx playwright install chromium"; fi
python3 -c "import numpy, PIL, cv2" 2>/dev/null || pip install numpy pillow opencv-python-headless || pip install --break-system-packages numpy pillow opencv-python-headless || echo "!! install numpy + pillow + opencv-python-headless"
command -v ffmpeg >/dev/null || echo "!! install ffmpeg (brew install ffmpeg / apt install ffmpeg / winget install ffmpeg)"
node -v | grep -qE 'v(2[2-9]|[3-9][0-9])' || echo "!! Node 22+ recommended"
echo "workspace ready: $WS"
