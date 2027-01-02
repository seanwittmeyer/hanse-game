// studio-check.js — plays on the real page with a stand-in for Studio's address, and checks what is sent and when.
// Nothing reaches Studio. Usage: node playtests/studio-check.js [folder to keep the payloads in]
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { launch } = require('./_browser.js');
const OUT = process.argv[2];

// served over http, as the live page is: a page opened from disk can lose its storage when it is opened again
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const site = http.createServer((q, r) => {
  const f = path.join(__dirname, '..', path.normalize(decodeURIComponent(q.url.split('?')[0])));
  fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
});

(async () => {
  await new Promise(r => site.listen(0, '127.0.0.1', r));
  const PAGE = 'http://127.0.0.1:' + site.address().port + '/play.html';
  const b = await launch(), ctx = await b.newContext(), errs = [], sent = [];
  let answer = 'ok', bad = 0;
  const ok = (w, c) => { console.log((c ? '✓ ' : '✗ ') + w); if (!c) bad++; };
  await ctx.route('https://v2.waterworks.studio/**', r => {
    const q = r.request();
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type' };
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: cors });
    if (answer === 'down') return r.abort();
    if (answer === '401') return r.fulfill({ status: 401, headers: cors, json: { error: 'No such key', code: 'invalid_token' } });
    const body = JSON.parse(q.postData()); sent.push({ body, auth: q.headers().authorization });
    return r.fulfill({ status: 200, headers: cors, json: body.meta ? { ok: true, outcome: 'created', playtest: { number: 38 } } : { status: 'created', playtest_id: 'x', playtest_number: 38 } });
  });
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => localStorage.setItem('hanse-ai-speed', 'instant'));
  const open = async () => { await p.goto(PAGE, { waitUntil: 'load' }); };
  const start = (human = true) => p.evaluate(h => {
    openSetup(); pickCount(2);['ai0', 'ai1'].forEach((x, i) => { document.getElementById(x).value = i || !h ? 'trader' : 'human'; }); startGame();
  }, human);
  // the person's seat plays the first legal move, by way of the page's own play()
  const until = f => p.evaluate(async f => {
    const done = new Function('return ' + f);
    for (let i = 0; i < 6000 && !done(); i++) {
      if (UI.hold != null) endTurn();
      else if (canClick()) { refreshMoves(); play(Math.floor(Math.random() * M.length)); }
      else await new Promise(r => setTimeout(r, 4));
    } return !!done();
  }, f);
  const box = () => p.evaluate(() => studioBox().length);
  const settle = () => p.waitForFunction(() => !studioBusy, null, { timeout: 20000 });   // whatever is being sent has been answered

  await open();
  ok('the New Game screen says the device is not connected', /not connected/.test(await p.textContent('#setup [data-studio]')));
  await start(); await until('S.round>=2'); await start();
  ok('a game left in round 2 is not kept', await box() === 0);
  ok('a game left inside the guide is not sent, and one played on from it is', await p.evaluate(() => {
    const s = l => ({ ...S, round: 4, learn: l }); return !studioWorth(s({ n: 34, set: 1 })) && studioWorth(s({ n: 40, off: 1 })); }));
  await until('S.round>=4'); const left = await p.evaluate(() => S.sessionId); await start();
  ok('a game left in round 4 waits while there is no key', await box() === 1 && sent.length === 0);
  await p.evaluate(() => openStudio()); await p.fill('#stKey', 'nonsense'); await p.click('#stSaveKey');
  ok('a wrong kind of key is refused on the spot', /wws_ing_/.test(await p.textContent('#stStatus')));
  await p.fill('#stKey', 'wws_ing_test'); await p.click('#stSaveKey'); await settle();
  ok('with a key, the waiting game goes', sent.length === 1 && sent[0].body.external_game_id === left && await box() === 0);
  ok('it has a log, a note and no scores', /before it ended, in round 4/.test(sent[0].body.notes) && sent[0].body.game_log_text.length > 200 && sent[0].body.players.every(x => !Object.keys(x.scores).length));
  ok('the key travels in the header alone', sent[0].auth === 'Bearer wws_ing_test' && !JSON.stringify(sent[0].body).includes('wws_ing'));
  await p.evaluate(() => closeStudio());

  answer = 'down';
  // the computer plays the person's seat to the last rounds, then hands it back
  await p.evaluate(() => { if (UI.hold != null) endTurn(); S.players[0].ai = 'trader'; maybeRunAI(); });
  await p.waitForFunction(() => S.ending, null, { timeout: 60000 }); await p.evaluate(() => { S.players[0].ai = null; render(); });
  ok('a whole game ends', await until('S.over')); await settle();
  ok('with Studio out of reach the game is kept, and the page says so', await box() === 1 && /could not be reached/.test(await p.textContent('#overcard [data-studio]')));
  answer = 'ok'; await open(); await settle();
  const rec = sent[1] && sent[1].body;
  ok('it goes the next time the page opens', sent.length === 2 && !!rec.meta && await box() === 0);
  ok('the page names the playtest', /playtest #38/.test(await p.textContent('#overcard [data-studio]')));
  ok('the scores add up to each total', rec.players.every(x => Object.values(x.scoreBreakdown).reduce((a, c) => a + c, 0) === x.finalScore));
  ok('the record has every event, its round and its player', rec.events.length > 60 && rec.events.every(e => e.turn && e.result.stateChanges[0]) && rec.events.some(e => e.playerId === 'p2'));
  ok('there is a winner, a start and an end', rec.players.some(x => x.isWinner) && rec.meta.createdAt < rec.meta.completedAt);
  await open(); await settle(); ok('opening the page again sends nothing more', sent.length === 2);
  await p.evaluate(() => openStudio()); await p.fill('#stNotes', 'A test note'); await p.click('#stSend'); await settle();
  ok('notes go with the seats, then the record again', sent.length === 4 && sent[2].body.notes === 'A test note' && !!sent[3].body.meta && sent[3].body.meta.gameId === rec.meta.gameId);
  await p.evaluate(() => closeStudio());

  await start(false); await p.waitForFunction(() => S.over, null, { timeout: 120000 }); await settle();
  ok('computers playing each other send nothing', sent.length === 4 && await box() === 0);

  await start(); await until('S.round>=3');
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem(KEY)); s.schema = 'hanse-v100x'; s.sessionId = 'old-one'; localStorage.setItem('hanse-v100x', JSON.stringify(s)); });
  await open(); await settle(); await open(); await settle();
  ok('a game an earlier version left behind goes once', sent.length === 5 && sent[4].body.external_game_id === 'old-one' && sent[4].body.app_version === 'hanse-v100x');
  answer = '401'; await p.evaluate(() => { openStudio(); studioSend(); }); await settle();
  ok('a refused key is cleared and the game is kept', await box() === 1 && await p.evaluate(() => !studioKey()));

  if (OUT) { fs.mkdirSync(OUT, { recursive: true }); sent.forEach((x, i) => fs.writeFileSync(OUT + '/' + i + '.json', JSON.stringify(x.body))); }
  errs.forEach(e => console.log('✗ page error: ' + e));
  await b.close(); process.exit(bad || errs.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
