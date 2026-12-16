// usage: node render.mjs <outdir> <frames: "a-b" or "1,2,3"> [step] [quality]
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const [,, outdir, spec, step = '1', qual = '0.96'] = process.argv;
fs.mkdirSync(outdir, { recursive: true });
let frames = [];
for (const part of spec.split(',')) { if (part.includes('-')) { const [a, b] = part.split('-').map(Number); for (let f = a; f <= b; f += +step) frames.push(f); } else frames.push(+part); }
if (process.env.REV) frames.reverse();
const FK = +(process.env.FPS || 30) / 30; // FPS=60: output frame i renders story time i/2 (story is authored in 30-fps units)
const root = process.env.WEB || path.resolve('web');
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise(r => srv.on('listening', r));
// GPU=1 tries the machine's real GPU (much faster on a desktop). Default = SwiftShader CPU WebGL (deterministic, works everywhere).
const b = await chromium.launch(process.env.GPU ? { channel: 'chromium', args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=' + (process.env.ANGLE || 'default')] } : { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
let lost = false; pg.on('console', m => { const t = m.text(); if (t.includes('Context Lost') || t.includes('CONTEXT_LOST')) lost = true; if (!t.includes('GPU stall')) console.log('PAGE', t); }); pg.on('pageerror', e => console.log('ERR', e.message));
const load = async () => { await pg.goto(`http://localhost:${srv.address().port}/index.html${process.env.HASH||""}`); await pg.waitForFunction(() => window.ready || window.err, null, { timeout: 180000 }); lost = false; if (process.env.DS) await pg.evaluate(() => { window.__DS = 1; }); };
await load(); if (process.env.PRE) await pg.evaluate(process.env.PRE);
if (await pg.evaluate(() => window.err)) { console.log('page error'); process.exit(1); }
const t0 = Date.now();
let sinceLoad = 0; const RL = +(process.env.RELOAD || 90);
for (let fi = 0; fi < frames.length; fi++) { const f = frames[fi];
  if (process.env.RESUME && fs.existsSync(path.join(outdir, `f${String(f).padStart(4, '0')}.${process.env.UI === 'only' ? 'png' : 'jpg'}`))) continue;
  if (sinceLoad >= RL) { await load(); sinceLoad = 0; } sinceLoad++;
  const d = await pg.evaluate(([f, q, q2, fk]) => { if (window.location.hash==="#nd") window.DEBUG_ND=1; if (window.location.hash==="#e") window.DEBUG_E=1; window.UI_MODE = q2; window.__STEP = 1 / fk; window.renderFrame(f / fk); const c = document.getElementById('c'); let o = c; if (window.__DS) { o = document.createElement('canvas'); o.width = 1080; o.height = 1920; const g = o.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, 1080, 1920); } return q2 === 'only' ? o.toDataURL('image/png') : o.toDataURL('image/jpeg', q); }, [f, +qual, process.env.UI || '', FK]);
  if (lost) { console.log('context lost at', f, '- reloading'); await load(); sinceLoad = 0; fi--; continue; }
  fs.writeFileSync(path.join(outdir, `f${String(f).padStart(4, '0')}.${process.env.UI === 'only' ? 'png' : 'jpg'}`), Buffer.from(d.split(',')[1], 'base64'));
}
console.log(`done ${frames.length} frames, ${((Date.now() - t0) / frames.length / 1000).toFixed(2)} s/frame`);
await b.close(); srv.close();
