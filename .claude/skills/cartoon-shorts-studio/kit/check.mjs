// usage: node check.mjs out.json "a-b" [step]   -> runs window.checkFrame for each frame (no rendering)
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const [,, out, spec, step = '1'] = process.argv; const frames = []; for (const part of spec.split(',')) { if (part.includes('-')) { const [a, b] = part.split('-').map(Number); for (let f = a; f <= b; f += +step) frames.push(f); } else frames.push(+part); }
const root = path.resolve('web');
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : p.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise(r => srv.on('listening', r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 540, height: 960 } }); pg.on('pageerror', e => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/index.html${process.env.HASH || ''}`); await pg.waitForFunction(() => window.ready || window.err, null, { timeout: 180000 });
const res = {}; const t0 = Date.now();
for (const f of frames) { const r = await pg.evaluate((f) => window.checkFrame(f), f); if (r.length) res[f] = r; }
fs.writeFileSync(out, JSON.stringify(res)); console.log('checked', frames.length, 'frames,', Object.keys(res).length, 'with issues,', ((Date.now() - t0) / frames.length).toFixed(0), 'ms/frame');
await b.close(); srv.close();
