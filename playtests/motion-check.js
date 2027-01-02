// motion-check.js — plays one whole game between computer players on the real page with every piece moving (motion.js),
// and fails on a page error, a copy of a piece left behind, or a count that ends up wrong. ui-game.js plays with the motion off.
// Usage: node playtests/motion-check.js [players=3]      SIZE=1440x900
'use strict';
const { launch, fileUrl } = require('./_browser.js');
const N = parseInt(process.argv[2] || '3', 10), [W, H] = (process.env.SIZE || '1440x900').split('x').map(Number);

(async () => {
  const b = await launch(), p = await b.newPage({ viewport: { width: W, height: H } }), errs = [];
  p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
  p.on('console', m => { if (/^motion:/.test(m.text()) || (m.type() === 'error' && !/ERR_FILE_NOT_FOUND/.test(m.text()))) errs.push('CONSOLE: ' + m.text().slice(0, 200)); });
  await p.goto(fileUrl('play.html'), { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(600);
  const r = await p.evaluate(async n => {
    pickCount(n); for (let i = 0; i < n; i++) document.getElementById('ai' + i).value = 'trader';
    maybeRunAI = () => {}; startGame();
    const wide = document.documentElement.scrollWidth, end = performance.now() + 50000; let moves = 0, total = 0, longest = 0, wrong = 0, wider = 0;
    while (!S.over && performance.now() < end) {
      const s = E.clone(S), m = await new Promise(k => MBAI.think(s, 'trader', k));
      const was = MOVING.before('normal'); E.apply(S, m); const ev = S.ev; drain(); render(); MOVING.after(was, m, ev);
      const ms = MOVING.left(); moves++; total += ms; longest = Math.max(longest, ms);
      if (moves % 3 === 0) { await new Promise(k => setTimeout(k, 15)); if (document.documentElement.scrollWidth > wide) wider++; }
      MOVING.stop();   // the next move cuts the journeys short, as a quick player would
      if (document.querySelector('.mvlay>*')) wrong++;
      for (const q of S.players) for (const k of ['grain', 'hops']) if (+document.querySelector('[data-mv="p' + q.id + k + '"]').textContent !== q[k]) wrong++;
    }
    return { over: S.over, round: S.round, moves, secondsATurn: +(total / 1000 / S.players.reduce((a, q) => a + q.turns, 0)).toFixed(1), longestMove: +(longest / 1000).toFixed(1), wrong, wider };
  }, N);
  console.log(JSON.stringify(r)); console.log(errs.length ? 'ERRORS: ' + [...new Set(errs)].slice(0, 5).join(' | ') : 'no page errors');
  await b.close(); process.exit(errs.length || !r.over || r.wrong || r.wider ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
