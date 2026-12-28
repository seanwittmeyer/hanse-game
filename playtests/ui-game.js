// ui-game.js — drives one whole AI game through play.html's REAL page (render on) in a headless
// Chromium and reports the end state and any page error. The battery never touches the page; this does.
// Usage: node playtests/ui-game.js [players=3] [tier=trader]
'use strict';
const { launch, fileUrl } = require('./_browser.js');
const N = parseInt(process.argv[2] || '3', 10);
const TIER = process.argv[3] || 'trader';

(async () => {
  const b = await launch();
  const p = await b.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/ERR_FILE_NOT_FOUND/.test(m.text())) errs.push('CONSOLE: ' + m.text().slice(0, 200)); });
  await p.addInitScript(() => { try { localStorage.setItem('hanse-ai-speed', 'instant'); } catch (e) {} });
  await p.goto(fileUrl('play.html'), { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(800);
  await p.evaluate(([n, tier]) => {
    pickCount(n);
    for (let i = 0; i < n; i++) document.getElementById('ai' + i).value = tier;
    startGame();
  }, [N, TIER]);
  let over = true;
  try { await p.waitForFunction(() => S && S.over, null, { timeout: 170000, polling: 250 }); } catch (e) { over = false; }
  console.log(JSON.stringify(await p.evaluate(() => ({ over: !!S.over, round: S.round, ships: S.sailed, totals: S.players.map(x => E.score(S, x.id).total) }))));
  console.log(errs.length ? 'ERRORS: ' + errs.slice(0, 5).join(' | ') : 'no page errors');
  await b.close();
  process.exit((errs.length || !over) ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
