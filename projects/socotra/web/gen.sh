#!/bin/bash
# w_socotra.js = collider header + shared helper blocks + the Socotra world source
cd "$(dirname "$0")"
{ echo "const MK = {}; window.MK = MK; MK.T3 = {}; MK.FLAGS = []; MK.SPIN = []; MK.COL = []; MK.OCOL = [];"
  echo "const col = (x0, x1, y0, y1, z0, z1, ox = 0) => MK.COL.push([x0 + ox, x1 + ox, y0, y1, z0, z1]);"
  cat ../../helpers.js; echo; cat ../../helpers2.js; echo; cat src_socotra.js; } > w_socotra.js
