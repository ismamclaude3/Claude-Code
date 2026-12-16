// usage: node camtest.mjs out.jpg '[{"f":30,"pos":[..],"look":[..],"fov":45,"W":{..},"L":{..}}, ...]'  -> renders each view (UI off) into a sheet
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const [,, out, spec] = process.argv; const views = JSON.parse(fs.readFileSync(spec, 'utf8'));
const root = path.resolve('web');
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : p.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise(r => srv.on('listening', r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } }); pg.on('pageerror', e => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/index.html`); await pg.waitForFunction(() => window.ready || window.err, null, { timeout: 180000 });
fs.mkdirSync(out, { recursive: true }); let i = 0;
for (const v of views) { const d = await pg.evaluate((v) => { window.UI_MODE = 'none'; window.CAMO = v.pos ? { pos: v.pos, look: v.look, fov: v.fov || 45, mb: [0, 0], zb: 0, flash: 0, near: v.near || 0.05, far: v.far || 6000, roll: 0, shadowAt: v.look } : null; window.WO = v.W || null; window.LO = v.L || null; window.renderFrame(v.f || 0); return document.getElementById('c').toDataURL('image/jpeg', 0.9); }, v);
  fs.writeFileSync(path.join(out, `v${i++}.jpg`), Buffer.from(d.split(',')[1], 'base64')); }
await b.close(); srv.close(); console.log('ok', i);
