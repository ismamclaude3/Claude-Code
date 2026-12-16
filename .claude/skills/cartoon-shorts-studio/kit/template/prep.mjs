// node prep.mjs  -> writes work/diss.json + uiframes.txt from web/story.js and prints "TOTAL<TAB>B-ranges" for prq.sh
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
const m = await import(pathToFileURL(path.resolve('web/story.js')).href);
fs.mkdirSync('work', { recursive: true });
const D = (m.DISS || []).map(([a, b]) => [a, b, 0]);
fs.writeFileSync('work/diss.json', JSON.stringify(D));
fs.writeFileSync('uiframes.txt', `0-${m.TOTAL - 1}`);
console.log(`${m.TOTAL}\t${D.map(([a, b]) => `${a}-${b}`).join(',')}`);
