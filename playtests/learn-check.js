// learn-check.js — clicks through the guided opening on the real page, only ever on what glows or on a live button,
// then plays on to the end of the game against the computer. Fails on a page error or a step nothing can be clicked for.
// Usage: node playtests/learn-check.js [shots folder]      SIZE=1440x900
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), { launch } = require('./_browser.js');
const root = path.join(__dirname, '..'), TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const shots = process.argv[2], [W, H] = (process.env.SIZE || '1440x900').split('x').map(Number);

(async () => {
  // served, not opened from disk: Chromium can lose a file:// page's saved game on a reload
  const web = http.createServer((q, r) => fs.readFile(path.join(root, path.normalize('/' + decodeURIComponent(q.url.split('?')[0]))), (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': TYPE[path.extname(q.url.split('?')[0])] || 'application/octet-stream' }); r.end(d); }));
  await new Promise(ok => web.listen(0, '127.0.0.1', ok));
  const b = await launch(), p = await b.newPage({ viewport: { width: W, height: H } }), errs = [];
  p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/ERR_FILE_NOT_FOUND/.test(m.text())) errs.push('CONSOLE: ' + m.text().slice(0, 200)); });
  await p.addInitScript(() => { try { localStorage.setItem('hanse-ai-speed', 'instant'); } catch (e) {} });
  await p.goto('http://127.0.0.1:' + web.address().port + '/play.html?learn=new', { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(600);
  let clicks = 0, stuck = 0, tall = 0;
  for (; clicks < 200; clicks++) {
    const at = await p.evaluate(() => ({ n: S.learn.n, end: !!guide().end && UI.hold == null, hold: UI.hold, sel: JSON.stringify(UI.sel) }));
    if (at.end) break;
    if (shots) { await p.waitForTimeout(500); await p.screenshot({ path: shots + '/' + String(clicks).padStart(2, '0') + '.png' }); }
    tall = Math.max(tall, await p.evaluate(() => document.getElementById('bar').offsetHeight));
    // a step to read, the end of a turn, a tile in the window, a piece on the board, or a button: in that order
    const how = await p.evaluate(() => {
      const vis = e => e && e.offsetParent !== null, pick = q => [...document.querySelectorAll(q)].find(vis);
      const e = pick('#coach button.go') || pick('#choice .stopgo') || pick('#stage .stopgo') || pick('#acts button:not(.ghost):not([disabled])') || pick('#acts button:not([disabled])');
      if (!e) return null; const r = e.getBoundingClientRect(), off = e.closest('#stage') && (r.top < document.getElementById('bar').getBoundingClientRect().bottom - 2 || r.bottom > innerHeight + 2);
      e.click(); return (off ? 'OFF SCREEN ' : '') + (e.textContent || e.className).trim().slice(0, 40);
    });
    const now = await p.evaluate(() => ({ n: S.learn.n, hold: UI.hold, sel: JSON.stringify(UI.sel) }));
    if (!how || (now.n === at.n && now.hold === at.hold && now.sel === at.sel)) { errs.push('STUCK at step ' + at.n + ' after ' + how); stuck = 1; break; }
    if (shots && /^OFF/.test(how)) console.log('step ' + at.n + ': ' + how);
  }
  if (shots) await p.screenshot({ path: shots + '/end.png' });
  await p.reload(); await p.waitForTimeout(500);
  if (!await p.evaluate(() => !!(guide() && guide().end))) errs.push('a reload lost the guide');
  let over = false;
  if (!stuck) {
    await p.evaluate(() => { S.players[0].ai = 'trader'; learnPlay('trader'); });
    try { await p.waitForFunction(() => S && S.over, null, { timeout: 120000, polling: 250 }); over = true; } catch (e) { /* reported below */ }
  }
  console.log(JSON.stringify(await p.evaluate(() => ({ over: !!S.over, round: S.round, totals: S.players.map(x => E.score(S, x.id).total) }))) + ' · ' + clicks + ' clicks in the guide · bar at most ' + tall + ' px');
  console.log(errs.length ? 'ERRORS: ' + errs.slice(0, 5).join(' | ') : 'no page errors');
  await b.close(); web.close();
  process.exit(errs.length || !over ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
