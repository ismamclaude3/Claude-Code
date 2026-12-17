// node prep.mjs  -> writes work/diss.json + uiframes.txt from web/story.js and prints "TOTAL<TAB>B-ranges" for prq.sh
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
const m = await import(pathToFileURL(path.resolve('web/story.js')).href);
fs.mkdirSync('work', { recursive: true });
const K = +(process.env.FPS || 30) / 30; const D = (m.DISS || []).map(([a, b]) => [Math.round(a * K), Math.round(b * K), 0]);
fs.writeFileSync('work/diss.json', JSON.stringify(D));
fs.writeFileSync('uiframes.txt', `0-${Math.round(m.TOTAL * K) - 1}`);
console.log(`${Math.round(m.TOTAL * K)}\t${D.map(([a, b]) => `${a}-${b}`).join(',')}`);
