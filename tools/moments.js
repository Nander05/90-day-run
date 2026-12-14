/* ---- momenten: inspreken, kort noteren, winsten ---- */
let MOMS=[], MSHOW=5, MS=null; // MS: het open blad (opnemen of bewaren)
const isoD=d=>d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
const todayIso=()=>isoD(new Date());
const CAN_REC=!!(window.MediaRecorder&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);
async function loadMoments(){
  try{const r=await api('GET',VIEW?'/admin/participants/'+VIEW.id+'/moments':'/me/moments'); MOMS=r.moments||[]}catch(e){MOMS=[]}
}
const audioUrl=id=>VIEW?`/api/admin/participants/${VIEW.id}/moments/${id}/audio`:`/api/me/moments/${id}/audio`;
function momentDays(){return new Set(MOMS.map(m=>m.day))}
/* dagnummer (0..89) van een datum binnen de run, anders -1 */
function runIndex(iso){const s=startD(); if(!s) return -1; const n=Math.round((new Date(iso+'T00:00:00')-day0(s))/864e5); return n>=0&&n<90?n:-1}
function dayActive(i){const w=Math.floor(i/7)+1; if(get(`w${w}|d${i%7}`)) return true; const s=startD(); return !!s&&momentDays().has(isoD(addDays(s,i)))}
const mmss=s=>Math.floor(s/60)+':'+pad2(Math.floor(s%60));
function dayLabel(iso){
  const n=Math.round((day0(new Date())-new Date(iso+'T00:00:00'))/864e5);
  if(n===0) return 'vandaag'; if(n===1) return 'gisteren'; if(n>1&&n<7) return WD[new Date(iso+'T00:00:00').getDay()].toLowerCase(); return fmt(new Date(iso+'T00:00:00'));
}

function goalCard(){
  const name=get('me|naam'), doel=get('me|doel'), waarom=get('me|waarom');
  if(!doel) return VIEW?'':`<div class="card goalcard"><div class="mono">Eerste stap</div><p style="margin:0"><b>Schrijf je doel voor de 90 dagen op, en waarom het voor jou belangrijk is.</b> Het komt dan hier bovenaan te staan.</p><div><a class="btn" href="#mijn-90">Mijn doel opschrijven</a></div></div>`;
  return `<div class="card goalcard"><div class="row" style="justify-content:space-between"><span class="mono">Mijn doel${name?' · '+h(name):''}</span>${VIEW?'':'<a class="small muted" href="#mijn-90">aanpassen</a>'}</div><p class="goaltxt">${h(doel)}</p>${waarom?`<p class="muted" style="margin:0"><b class="fgc">Waarom:</b> ${h(waarom)}</p>`:''}</div>`}

function talkCard(){
  if(VIEW) return '';
  return `<div class="card talk"><h2>Vertel over een gesprek</h2><div class="talkbtns">${CAN_REC?`<button class="btn tbtn" type="button" data-mrec="1"><span class="mic" aria-hidden="true">${MIC}</span>Inspreken</button>`:''}<button class="btn ghost tbtn" type="button" data-mnew="note"><span class="mic" aria-hidden="true">${PEN}</span>Kort noteren</button></div>
  <button class="winlink" type="button" data-mnew="win"><span class="star" aria-hidden="true">★</span>Iets ging goed? Bewaar het als winst</button></div>`}
const MIC='<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const PEN='<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>';

function momentRow(m){
  const ic=m.kind==='voice'?MIC:m.kind==='win'?'★':PEN;
  const sub=[dayLabel(m.day)];
  if(m.kind==='voice'&&m.seconds) sub.push(mmss(m.seconds));
  if(m.score) sub.push(m.score+'/10');
  if(m.win) sub.push('winst');
  const title=m.title||(m.kind==='voice'?'Spraaknotitie':m.kind==='win'?'Winst':'Notitie');
  return `<div class="mrow" data-mid="${m.id}"><span class="mic ${m.win?'w':''}" aria-hidden="true">${ic}</span><span class="mt"><span>${h(title)}</span><small>${sub.join(' · ')}</small></span>
  ${m.has_audio?`<button class="btn ghost sm" type="button" data-mplay="${m.id}">Speel</button>`:''}${VIEW?'':`<button class="mdel" type="button" data-mdel="${m.id}" aria-label="Verwijder">×</button>`}</div>`}
function momentsHtml(){
  if(!MOMS.length) return VIEW?'<p class="muted" style="margin:0">Nog geen momenten bewaard.</p>':'';
  const talks=MOMS.filter(m=>m.kind!=='win').length, wins=MOMS.filter(m=>m.win).length;
  const list=MOMS.slice(0,MSHOW).map(momentRow).join('');
  const more=MOMS.length>MSHOW?`<button class="btn ghost sm" type="button" data-mmore="1">Toon alle ${MOMS.length}</button>`:'';
  return `<section class="sec" style="gap:6px"><div class="mono">Jouw momenten</div><div class="mlist">${list}</div>${more}
  <div class="tally"><div><b>${talks}</b><span>${talks===1?'gesprek':'gesprekken'}</span></div><div><b>${wins}</b><span>${wins===1?'winst':'winsten'}</span></div></div></section>`}

/* ---- het blad: opnemen en bewaren ---- */
function sheetOpen(html){
  let o=document.getElementById('msheet');
  if(!o){o=document.createElement('div'); o.id='msheet'; o.className='modal msheet'; o.setAttribute('role','dialog'); o.setAttribute('aria-modal','true'); document.body.appendChild(o); document.body.classList.add('modal-open')}
  o.innerHTML=`<div class="modal-box sheetbox">${html}</div>`;
  const f=o.querySelector('input[type=text]'); if(f) f.focus();
}
function sheetClose(){
  if(MS&&MS.rec&&MS.rec.state!=='inactive'){MS.cancel=true; MS.rec.stop()}
  if(MS&&MS.stream) MS.stream.getTracks().forEach(t=>t.stop());
  if(MS&&MS.url) URL.revokeObjectURL(MS.url);
  clearInterval(MS&&MS.tick); MS=null;
  const o=document.getElementById('msheet'); if(o) o.remove(); document.body.classList.remove('modal-open');
}
async function startRec(){
  MS={kind:'voice',secs:0};
  sheetOpen(`<div class="mono" style="text-align:center">Microfoon openen…</div>`);
  try{MS.stream=await navigator.mediaDevices.getUserMedia({audio:true})}
  catch(e){sheetOpen(`<p style="margin:0"><b>De microfoon is niet beschikbaar.</b> Geef de app toestemming in je browser of kies Kort noteren.</p><div class="row"><button class="btn" type="button" data-mnew="note">Kort noteren</button><button class="btn ghost" type="button" data-mclose="1">Sluiten</button></div>`); return}
  if(!MS) return;
  const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
  const rec=new MediaRecorder(MS.stream,type?{mimeType:type,audioBitsPerSecond:32000}:{}); const parts=[];
  MS.rec=rec; MS.mime=(rec.mimeType||type||'audio/webm').split(';')[0];
  rec.ondataavailable=e=>{if(e.data&&e.data.size) parts.push(e.data)};
  rec.onstop=()=>{if(!MS||MS.cancel) return; MS.stream.getTracks().forEach(t=>t.stop()); clearInterval(MS.tick); MS.blob=new Blob(parts,{type:MS.mime}); MS.url=URL.createObjectURL(MS.blob); formSheet()};
  rec.start(1000);
  sheetOpen(`<div class="mono" style="text-align:center">Aan het opnemen</div><div class="timer" id="mtimer">0:00</div><div class="wave" aria-hidden="true">${Array.from({length:22},(_,i)=>`<i style="animation-delay:${(i*73)%900}ms"></i>`).join('')}</div>
  <div class="hints"><span>Met wie?</span><span>Wat ging goed?</span><span>Wat verraste je?</span><span>Wat neem je mee?</span></div>
  <button class="stopbtn" type="button" data-mstop="1" aria-label="Stop de opname"><i></i></button><div class="row" style="justify-content:center"><button class="btn ghost sm" type="button" data-mclose="1">Annuleer</button></div>`);
  MS.tick=setInterval(()=>{if(!MS) return; MS.secs++; const t=document.getElementById('mtimer'); if(t) t.textContent=mmss(MS.secs); if(MS.secs>=300) rec.stop()},1000);
}
function newSheet(kind){
  if(MS) sheetClose();
  MS={kind,win:kind==='win'}; formSheet();
}
function formSheet(){
  const k=MS.kind, d=MS.day||todayIso(), y=isoD(addDays(new Date(),-1));
  const chip=(v,l)=>`<button type="button" class="chip ${d===v?'on':''}" data-mday="${v}">${l}</button>`;
  const other=d!==todayIso()&&d!==y;
  sheetOpen(`${k==='voice'?`<div class="mono">Opname · ${mmss(MS.secs||0)}</div><audio controls src="${MS.url}"></audio>`:`<div class="mono">${k==='win'?'Een winst':'Kort noteren'}</div>`}
  <div class="f"><label class="lb" for="m-title">${k==='voice'?'Geef het een titel':k==='win'?'Wat ging goed?':'Eén woord of zin is genoeg'}</label><input type="text" id="m-title" maxlength="300" value="${h(MS.title||'')}" placeholder="${k==='voice'?'Bijvoorbeeld: mama aan de schoolpoort':k==='win'?'Bijvoorbeeld: ik liet de stilte vallen':'Bijvoorbeeld: rust'}"></div>
  <div class="f"><span class="lb">Wanneer</span><div class="chips">${chip(todayIso(),'Vandaag')}${chip(y,'Gisteren')}<label class="chip ${other?'on':''}">${other?fmt(new Date(d+'T00:00:00')):'Andere dag'}<input type="date" id="m-day" value="${other?d:''}" max="${todayIso()}"></label></div></div>
  <div class="f"><span class="lb">Hoe voelde het? <span class="muted">(mag, moet niet)</span></span><div class="chips sc">${Array.from({length:10},(_,i)=>`<button type="button" class="chip ${MS.score===i+1?'on':''}" data-mscore="${i+1}">${i+1}</button>`).join('')}</div></div>
  ${k==='win'?'':`<label class="today wintog"><span class="chk"><input type="checkbox" id="m-win" ${MS.win?'checked':''}><span class="box">✓</span></span><span>Dit was een winst</span></label>`}
  <p class="err" id="merr" role="alert"></p>
  <div class="row"><button class="btn big-btn" type="button" data-msave="1">Bewaar</button><button class="btn ghost" type="button" data-mclose="1">${k==='voice'?'Niet bewaren':'Annuleer'}</button></div>`);
}
function keepForm(){const t=document.getElementById('m-title'), w=document.getElementById('m-win'); if(t) MS.title=t.value; if(w) MS.win=w.checked}
async function saveMoment(btn){
  keepForm();
  const err=document.getElementById('merr'), k=MS.kind, day=MS.day||todayIso();
  if(k!=='voice'&&!(MS.title||'').trim()&&!MS.score){err.textContent='Schrijf één woord, of kies een cijfer.';return}
  btn.disabled=true; btn.textContent='Bewaren…';
  try{
    let m=(await api('POST','/me/moments',{kind:k,title:(MS.title||'').trim(),day,score:MS.score||null,win:!!MS.win})).moment;
    if(k==='voice'&&MS.blob){
      const r=await fetch(`/api/me/moments/${m.id}/audio?sec=${MS.secs||0}`,{method:'PUT',credentials:'same-origin',headers:{'Content-Type':MS.mime,'X-Requested-With':'run90'},body:MS.blob});
      const j=await r.json().catch(()=>null);
      if(!r.ok){await api('DELETE','/me/moments/'+m.id).catch(()=>{}); throw new Error(j&&typeof j.detail==='string'?j.detail:'De opname kon niet bewaard worden.')}
      m=j.moment;
    }
    MOMS=[m,...MOMS.filter(x=>x.id!==m.id)].sort((a,b)=>a.day<b.day?1:a.day>b.day?-1:0);
    const i=runIndex(day); if(i>=0){const w=Math.floor(i/7)+1; if(!get(`w${w}|d${i%7}`)) put(`w${w}|d${i%7}`,true)} // een moment telt als gewoonte-dag
    sheetClose(); status('Opgeslagen'); route();
  }catch(e){btn.disabled=false; btn.textContent='Bewaar'; err.textContent=e.message}
}
async function delMoment(b){
  if(b.dataset.sure!=='1'){b.dataset.sure='1'; b.textContent='Zeker?'; b.classList.add('sure'); setTimeout(()=>{if(b.isConnected){b.dataset.sure=''; b.textContent='×'; b.classList.remove('sure')}},3000); return}
  try{await api('DELETE','/me/moments/'+b.dataset.mdel); MOMS=MOMS.filter(m=>m.id!==b.dataset.mdel); route()}catch(e){status(e.message)}
}
function playMoment(b){
  const row=b.closest('.mrow'), old=row.nextElementSibling&&row.nextElementSibling.matches('audio')?row.nextElementSibling:null;
  if(old){old.pause(); old.remove(); b.textContent='Speel'; return}
  const a=document.createElement('audio'); a.controls=true; a.autoplay=true; a.src=audioUrl(b.dataset.mplay); a.className='mplayer';
  row.after(a); b.textContent='Sluit';
}
async function momentClick(e){
  const t=e.target, c=s=>t.closest&&t.closest(s);
  if(c('[data-mrec]')){if(MS) sheetClose(); startRec(); return true}
  const n=c('[data-mnew]'); if(n){newSheet(n.dataset.mnew); return true}
  if(c('[data-mstop]')){if(MS&&MS.rec&&MS.rec.state!=='inactive') MS.rec.stop(); return true}
  if(c('[data-mclose]')){sheetClose(); return true}
  if(t.id==='msheet'){return true} // tik naast het blad: niets wissen
  const dy=c('[data-mday]'); if(dy){keepForm(); MS.day=dy.dataset.mday; formSheet(); return true}
  const sc=c('[data-mscore]'); if(sc){keepForm(); const v=+sc.dataset.mscore; MS.score=MS.score===v?null:v; formSheet(); return true}
  const sv=c('[data-msave]'); if(sv){saveMoment(sv); return true}
  const dl=c('[data-mdel]'); if(dl){delMoment(dl); return true}
  const pl=c('[data-mplay]'); if(pl){playMoment(pl); return true}
  if(c('[data-mmore]')){MSHOW=1e9; route(); return true}
  return false;
}
document.addEventListener('change',e=>{if(e.target.id==='m-day'&&MS&&e.target.value){keepForm(); MS.day=e.target.value; formSheet()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('msheet')&&!(MS&&MS.rec&&MS.rec.state==='recording')) sheetClose()});
