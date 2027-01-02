// studio.js — sends each game to Waterworks Studio, where the playtests are kept. play.html calls it; it knows no rules.
//   a finished game        goes by itself, whole: the seats, the scores, every event and the final state
//   an unfinished game     goes when a new game takes its place, or when a new version leaves it behind, and from
//                          "Send to Studio" in the menu. It carries its log and a note, and no scores, so it moves no average
// Each game waits in this browser until Studio has answered for it, so no connection, no key or a closed page loses
// nothing. The ingest key is pasted once on a device and lives in its localStorage alone: never in the code, the address,
// a log or a commit. Studio knows a game by its session id, so the same game sent again is the same playtest.
'use strict';
const STUDIO_URL='https://v2.waterworks.studio/api/ingest/playtests';
const STUDIO_GAME_ID='484cd122-1a7b-4e2c-b78d-cad0f34357a0';   // this game, in Studio
const STUDIO_KEY_LS='playtest_api_key',STUDIO_BOX_LS='brew-studio-waiting';
const STUDIO_KEY_STALE=/^pt_/;   // the previous Studio's keys do not open this address
const STUDIO_ROUNDS=3;           // an unfinished game is worth sending from this round on
const STUDIO_KEEP=8,STUDIO_CHARS=1500000;   // the games that may wait here, so that the browser's storage keeps room for the one in play
const studioKey=()=>{let k='';try{k=localStorage.getItem(STUDIO_KEY_LS)||'';}catch(e){}return String(k).trim();};
const studioKeyUsable=k=>!!k&&!STUDIO_KEY_STALE.test(k);

//---- what is sent ----
const studioWords=h=>String(h).replace(/<[^>]*>/g,'').replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
const studioLines=s=>(s.log||[]).slice().reverse().map(studioWords).filter(Boolean);
// the record of events: what the engine said, in words too, and the round it happened in
function studioNote(s,e,text){if(!s.rec)s.rec=studioLines(s).map(x=>({x}));
  const {by,was,...bare}=e;s.rec.push({at:new Date().toISOString(),r:s.recRound||s.round,e:bare,x:studioWords(text)});}
// a computer's seat carries its level in its name, because Studio's record of a game keeps no other place for it
const studioName=p=>studioWords(p.name)+(p.ai?' ('+aiLabel(p)+')':'');
const studioScores=sc=>({'Taphouses':sc.offices,'Line value':sc.lines,'Line tokens':sc.leads,'Buildings':sc.build,'Prestige':sc.prestige,'Feast':sc.feast});
function studioRecord(s){const {rows,same}=finalRows(),id=i=>'p'+(i+1);
  return {meta:{gameId:s.sessionId,appVersion:APP_VERSION,createdAt:s.startedAt||null,completedAt:s.endedAt,totalTurns:s.round,playerCount:s.np,gameEndTrigger:'full_ships',guidedOpening:!!s.learn},
    players:s.players.map(p=>{const r=rows.find(x=>x.p===p);
      return {id:id(p.id),name:studioName(p),isAI:!!p.ai,aiModel:p.ai||null,finalScore:r.sc.total,scoreBreakdown:studioScores(r.sc),isWinner:same(r,rows[0])};}),
    events:(s.rec||studioLines(s).map(x=>({x}))).map((v,i)=>{const {k,p,...more}=v.e||{};
      return {eventId:'e'+(i+1),timestamp:v.at||null,turn:v.r||null,playerId:p!=null?id(p):null,action:{type:k||'log',...more},result:{success:true,stateChanges:[v.x]}};}),
    finalState:{...s,log:undefined,rec:undefined,ev:undefined,whys:undefined}};}
// the seats and the log, without the record: for an unfinished game, and for what a player writes about a game
function studioSeats(s,scored){return s.players.map(p=>({name:studioName(p),is_ai:!!p.ai,...(p.ai?{ai_model:p.ai}:{}),scores:scored?studioScores(E.score(s,p.id)):{}}));}
function studioBrief(s,more){return {game_id:STUDIO_GAME_ID,external_game_id:s.sessionId,app_version:s.schema===KEY?APP_VERSION:s.schema,total_turns:s.round,...more};}
function studioUnfinished(s){let so='';try{if(s.schema===KEY)so=' The score then: '+s.players.map(p=>studioWords(p.name)+' '+E.score(s,p.id).total).join(', ')+'.';}catch(e){}
  return studioBrief(s,{notes:'This game was sent before it ended, in round '+s.round+'.'+so,game_log_text:studioLines(s).join('\n'),
    rich_log:[{type:'state',state:{...s,log:undefined,rec:undefined,ev:undefined,whys:undefined}}],players:studioSeats(s,false)});}
// every turn of the guide is scripted, so a game left inside it says nothing
const studioWorth=s=>!!(s&&!s.over&&!s.studioLeft&&!(s.learn&&!s.learn.off)&&s.sessionId&&s.round>=STUDIO_ROUNDS&&s.players&&s.players.some(p=>!p.ai));

//---- the games that wait ----
// each is {id, posts}: what to send for one game, in order
function studioBox(){try{const b=JSON.parse(localStorage.getItem(STUDIO_BOX_LS)||'[]');return Array.isArray(b)?b:[];}catch(e){return [];}}
function studioKeepBox(b){b=b.slice(-STUDIO_KEEP);
  for(;;){const t=JSON.stringify(b);
    if(b.length<2||t.length<=STUDIO_CHARS)try{localStorage.setItem(STUDIO_BOX_LS,t);return;}catch(e){if(!b.length)return;}
    b=b.slice(1);}}
function studioWait(id,posts){studioKeepBox(studioBox().filter(x=>x.id!==id).concat({id,posts,n:newSessionId()}));}
const studioPost=(key,body)=>fetch(STUDIO_URL,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},body:JSON.stringify(body)});
let studioBusy=null,studioSaid='';   // the sending under way · what the last one came to, in words
// send what waits, one game after another; a game leaves the box only when Studio has it
function studioFlush(){return studioBusy||(studioBusy=studioSendAll().catch(()=>{}).then(()=>{studioBusy=null;studioShowStatus();}));}
async function studioSendAll(){
  const tried=new Set();
  for(;;){
    const x=studioBox().find(y=>!tried.has(y.n));if(!x)return;tried.add(x.n);
    const key=studioKey();
    if(!studioKeyUsable(key)){studioSaid='';return;}
    studioSaid='Sending…';studioShowStatus();
    let num=null,bad=null;
    try{for(const body of x.posts){const res=await studioPost(key,body);let d=null;try{d=await res.json();}catch(e){}
        if(!res.ok||!d||!(d.playtest_id||d.playtest)){bad=[res,d];break;}
        num=d.playtest?d.playtest.number:d.playtest_number;}
    }catch(e){studioSaid='<b>Studio could not be reached.</b> The game is kept on this device and will be sent the next time this page is open and online.';return;}
    if(bad){const [res,d]=bad;studioSaid=studioErrorHtml(res,d);
      if(res.status===401)try{localStorage.removeItem(STUDIO_KEY_LS);}catch(e){}
      if([400,413,422].includes(res.status))continue;   // this game is the trouble, so the next one may still go
      return;}
    studioKeepBox(studioBox().filter(y=>y.n!==x.n));
    studioSaid='<b style="color:var(--green)">✓ This game is in Studio'+(num!=null?', as playtest #'+num:'')+'.</b>';
    if(S&&S.sessionId===x.id){S.studioSent={done:1,playtest_number:num};save();}
    else studioSaid=studioSaid.replace('This game','An earlier game');
  }}
// what Studio said, in the playtester's words
function studioErrorHtml(res,d){const msg=attr(studioWords((d&&d.error)||'HTTP '+res.status)),kept=' The game is kept on this device.';
  const red=t=>'<b style="color:var(--red)">'+t+'</b> ';
  if(res.status===401)return red('Studio refused the key.')+'Paste a new one, made in Studio for this game’s playtests.'+kept;
  if(res.status===403)return red('This key is for something else.')+msg+kept;
  if(res.status===429)return red('Studio has refused too many keys from here.')+'Wait a few minutes, then send again.'+kept;
  if(res.status>=500)return red('Studio could not record the game just now.')+'It will be sent again the next time this page opens.'+kept;
  return red('Studio did not accept the game.')+msg+kept;}

//---- when ----
function studioFinished(){if(S.players.every(p=>p.ai))return;   // computers playing each other are no playtest
  if(!S.studioSent||!S.studioSent.done){if(!S.sessionId)S.sessionId=newSessionId();studioWait(S.sessionId,[studioRecord(S)]);S.studioSent={done:1};save();}studioFlush();}
// a game about to be replaced by a new one
function studioLeaving(){if(!studioWorth(S))return;S.studioLeft=1;save();studioWait(S.sessionId,[studioUnfinished(S)]);studioFlush();}
// at the start: games an earlier version left in this browser, then whatever waits
function studioStart(){try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);
      if(!/^hanse-v1\d\d/.test(k)||k===KEY||k===LEARN_KEY)continue;
      const s=load(k);if(!studioWorth(s))continue;
      s.studioLeft=1;localStorage.setItem(k,JSON.stringify(s));studioWait(s.sessionId,[studioUnfinished(s)]);}}catch(e){}
  studioFlush();}
window.addEventListener('online',()=>studioFlush());

//---- what the player sees ----
const STUDIO_TA='width:100%;padding:6px;border:1px solid var(--line);border-radius:6px;font-family:inherit;font-size:.85rem;box-sizing:border-box';
const studioOn=()=>studioKeyUsable(studioKey());
function studioStatusHtml(){return !studioOn()?(studioSaid||'This device is not connected to Studio, so its games wait here.')+' <a href="#" onclick="studioKeyScreen();return false">Connect it</a>'
  :studioSaid||'This device is connected to Studio. Every game is sent when it ends.';}
function studioShowStatus(){document.querySelectorAll('[data-studio]').forEach(e=>{e.innerHTML=studioStatusHtml();});}
function studioShow(h){document.getElementById('studiocard').innerHTML=h;document.getElementById('studio').classList.remove('hidden');studioShowStatus();}
function closeStudio(){document.getElementById('studio').classList.add('hidden');}
function studioKeyScreen(){
  studioShow('<h2>⇪ Connect to Studio</h2>'
    +'<p class="note">Paste the ingest key once. It is made in Studio for this game’s playtests, and it stays on this device. After that, every game you play here is sent to Studio when it ends.</p>'
    +'<input id="stKey" type="password" placeholder="the ingest key from Studio" autocomplete="off" spellcheck="false" style="'+STUDIO_TA+';font-family:monospace">'
    +'<div id="stStatus" class="note" style="min-height:1.2em;margin-top:6px"></div>'
    +'<div style="display:flex;gap:8px;margin-top:10px"><button class="primary" id="stSaveKey" onclick="studioSaveKey()">Save key</button><button onclick="closeStudio()">Close</button></div>');
  document.getElementById('stKey').focus();}
function studioSaveKey(){const k=String(document.getElementById('stKey').value||'').trim(),say=t=>{document.getElementById('stStatus').innerHTML='<b style="color:var(--red)">'+t+'</b>';};
  if(!k)return say('Paste the key first.');
  if(!/^wws_ing_/.test(k))return say('That is not an ingest key. One made in Studio begins with wws_ing_.');
  try{localStorage.setItem(STUDIO_KEY_LS,k);}catch(e){}
  studioSaid='';studioFlush();openStudio();}
// the game on the table: how it stands with Studio, and the player's own words about it
function openStudio(){
  if(!studioOn())return studioKeyScreen();
  const words=S&&S.over,can=words||(S&&S.round>=1&&S.phase!=='setup');
  const box=(id,t)=>'<p style="margin:8px 0 4px"><span class="note">'+t+'</span><br><textarea id="'+id+'" rows="2" style="'+STUDIO_TA+'"></textarea></p>';
  studioShow('<h2>⇪ Send to Studio</h2><p class="note" data-studio></p>'
    +(words?box('stNotes','How did it go?')+box('stNew','What was new this time?')+box('stTodo','What should change?')
      :can?'<p class="note">This game is not over yet. You can send it as it stands, with its log and no scores, and still play on.</p>':'')
    +'<div style="display:flex;gap:8px;margin-top:10px">'+(can?'<button class="primary" id="stSend" onclick="studioSend()">'+(words?'Send with these notes':'Send it as it stands')+'</button>':'')
    +'<button onclick="studioKeyScreen()">Change the key</button><button onclick="closeStudio()">Close</button></div>');}
function studioSend(){if(!S)return;
  if(!S.over){studioWait(S.sessionId,[studioUnfinished(S)]);return studioFlush();}
  const v=id=>document.getElementById(id).value.trim(),words={};
  [['stNotes','notes'],['stNew','changes_in_playtest'],['stTodo','changes_to_make']].forEach(([id,k])=>{if(v(id))words[k]=v(id);});
  // the words go with the seats and scores, then the whole record again, which puts the final order back
  studioWait(S.sessionId,Object.keys(words).length?[studioBrief(S,{game_completed_at:S.endedAt,...words,players:studioSeats(S,true)}),studioRecord(S)]:[studioRecord(S)]);
  studioFlush();}
