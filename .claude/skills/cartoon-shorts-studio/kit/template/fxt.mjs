import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve('web');
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise(r => srv.on('listening', r));
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', e => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/thumbchar.html`); await pg.waitForFunction(() => window.ready);
await pg.evaluate(async () => { const T = await import('./toon.js'); window.T = T; await document.fonts.ready; });
// argv: list of JS expressions using p and T, e.g. "T.fxScale(p,1)" or "T.romanFront(p,'deLena',{})"
const list = JSON.parse(process.argv[2]); const out = [];
for (const [i, ex] of list.entries()) { const d = await pg.evaluate((ex) => { const c = document.getElementById('c'), g = c.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.fillStyle = '#7a8a9a'; g.fillRect(0,0,1200,2000); g.setTransform(2,0,0,2,0,0); const p = new window.T.Pen(g); const T = window.T; eval(ex); return c.toDataURL('image/png'); }, ex); fs.writeFileSync(`/tmp/fx_${i}.png`, Buffer.from(d.split(',')[1], 'base64')); }
await b.close(); srv.close(); console.log('ok');
