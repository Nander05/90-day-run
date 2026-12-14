'use strict';
const C = window.COURSE;
const MON = ['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'];
const DOW = ['ma','di','wo','do','vr','za','zo'];
const WD = ['zo','ma','di','wo','do','vr','za']; // JS getDay()
const W = (n,mod,ph,title,sub,gew,tt,tq)=>({n,mod,ph,title,sub,gew,tt,tq});
const WEEKS = [
 W(1,1,'Fundament','Verkopen is verantwoordelijkheid','Helpen, waarheid en keuzevrijheid. Zwijgen is ook een keuze.','Elke dag één echt gesprek starten.','Elke dag één echt gesprek.','In hoeveel gesprekken klopte je eerste inschatting?'),
 W(2,2,'Fundament','Eerst rust, dan techniek','Je houding en emotionele staat in een gesprek.','Elke dag één echt gesprek, met een reset vooraf.','Eerst reset, dan gesprek.','Wat deed jij boven een zes?'),
 W(3,3,'Fundament','Mensen beslissen zelf','Reactance, autonomie en zelfovertuiging.','Elke dag één echt gesprek.','Elke dag één echt gesprek.','Welke toestand kwam het vaakst voor?'),
 W(4,4,'Fundament','Bouw een deur in je winkel','Prospecting, zichtbaarheid en gesprekken starten.','Elke dag één echt gesprek.','Elke dag een nieuw gesprek.','Hoeveel gesprekken werden inhoudelijk?'),
 W(5,5,'Zichtbaarheid','Zet de lijnen op het veld','Het gesprek openen: agenda, exit en rapport.','Elke dag één Story of post met een vraag.','Elke dag zichtbaar.','Hoe voelde de exit voor de ander?'),
 W(6,6,'Zichtbaarheid','Begrijp eerst, adviseer daarna','Discovery, de vier W-vragen en de teach back.','Elke dag één Story of post met een vraag.','Elke dag zichtbaar.','Welke tegenstrijdigheid hoorde je?'),
 W(7,7,'Zichtbaarheid','Waar wil je naartoe?','Verlangen, impact en eerlijke urgentie.','Elke dag één Story of post met een vraag.','Elke dag zichtbaar.','Welk antwoord was het meest concreet?'),
 W(8,0,'Inhaal','Inhaalweek','Geen nieuwe module. Haal in wat bleef liggen, of laad op voor de tweede helft.','','',''),
 W(9,8,'Zichtbaarheid','Minder zeggen, meer helpen','Een oplossing eenvoudig en relevant presenteren.','Elke dag één Story of post met een vraag.','Elke dag zichtbaar.','Hoeveel kon je schrappen?'),
 W(10,9,'Uitnodigen','Durf de vraag te stellen','Beslissingen begeleiden, prijs en commitment.','Elke dag één opvolging.','Elke dag één opvolging.','Hoeveel duidelijke beslissingen?'),
 W(11,10,'Uitnodigen','Twijfel is informatie','Bezwaren erkennen, onderzoeken en opnieuw vragen.','Elke dag één opvolging.','Elke dag één opvolging.','Welk bezwaar kwam het vaakst?'),
 W(12,11,'Uitnodigen','Opvolgen zonder jagen','Context, ritme en heldere grenzen.','Elke dag één opvolging.','Elke dag één opvolging.','Hoeveel contacten sloot je bewust af?'),
 W(13,12,'Uitnodigen','Bouw een ritme dat blijft','Een herhaalbaar proces, metingen en coaching.','Elke dag één opvolging.','Elke dag één opvolging.','Welke vaardigheid kies je voor de komende dertig dagen?')
];
// WEEKS[7] is de inhaalweek (n=8): geen module, geen tracker
const HABIT = [1,2,3,4,5,6,7,9,10,11,12,13];
const EVALS = {4:{d:30,weeks:[1,2,3,4],next:'Wat stel ik bij voor fase 2: zichtbaarheid?'},10:{d:60,weeks:[5,6,7,9,10],next:'Wat stel ik bij voor fase 3: uitnodigen?'},13:{d:90,weeks:[11,12,13],next:'Mijn volgende doel'}};

/* ---- fiches ---- */
const tx=(k,l,r=3)=>({t:'text',k,l,r});
const col=(h,ty='text',o)=>({h,ty,o});
const tb=(k,cols,n,rows)=>({t:'table',k,cols,n:rows?rows.length:n,rows});
const FI = {
 1:[
  {id:'1.1',p:'oef',kind:'Zelfscan · 10 min',title:'Waar sta je vandaag?',intro:'1 = herken ik niet · 5 = dat ben ik helemaal. Eerlijk is sneller.',b:[
    {t:'scale',k:'s',items:['Ik start zelden een gesprek omdat ik niet opdringerig wil zijn.','Ik noem snel een product, nog voor ik weet wat iemand zoekt.','Ik durf duidelijk te zeggen wat ik zou aanraden.','Ik zeg eerlijk nee als iets niet past.','Ik spreek altijd een volgende stap af.','Na een nee voelt de relatie nog goed.'],max:5},
    {t:'pick',k:'v',l:'Ik ben vooral',o:['Te terughoudend','Te snel']}]},
  {id:'1.2',p:'oef',kind:'In duo · 20 min',title:'Welke vraag ontbrak?',steps:['Beschrijf twee situaties: één keer te terughoudend, één keer te snel.','Zoek met je partner welke vraag het gesprek had verbeterd.','Duid aan welke plicht wegviel: waarheid, proces of vrijheid.'],b:[
    tx('a','Ik was te terughoudend toen…'),tx('b','Ik was te snel toen…'),tx('c','De vraag die het gesprek had verbeterd'),{t:'pick',k:'p',l:'Welke plicht viel weg?',o:['Waarheid','Proces','Vrijheid']}]},
  {id:'1.3',p:'opdr',kind:'De opdracht',title:'5 gesprekken. 7 dagen.',intro:'Vul binnen het uur na elk gesprek een rij in. Je verkoopt niets, tenzij de ander er zelf om vraagt.',b:[
    tb('t',[col('Wat ik dacht'),col('Wat hij zei'),col('Het verschil')],5),{t:'num',k:'n',l:'In hoeveel gesprekken klopte mijn eerste inschatting? (van 5)',max:5}]}
 ],
 2:[
  {id:'2.2',p:'oef',kind:'In duo · 20 min',title:'Twee seconden stilte',steps:['A vertelt twee minuten over een twijfel die hij echt heeft.','B stelt alleen vragen en wacht na elk antwoord twee seconden.','Wissel van rol en bespreek wat de stilte deed.'],b:[
    tx('a','Wat deed de stilte met het gesprek?'),tx('b','Wat deed ze met mij?'),tx('c','Mijn reset · drie zinnen die ik tegen mezelf zeg',3)]},
  {id:'2.3',p:'opdr',kind:'De opdracht',title:'Spanning van 0 tot 10',intro:'Noteer bij tien gesprekken je spanning vóór en na. Schrijf erbij welk gedrag verscheen boven een zes.',b:[
    tb('t',[col('Vóór (0–10)','num'),col('Na (0–10)','num'),col('Gedrag boven 6')],10),tx('r','Mijn reset voor de volgende keer')]}
 ],
 3:[
  {id:'3.2',p:'oef',kind:'In trio · 20 min',title:'Drie cases',intro:'Per case: één slechte reactie en drie goede vragen.',b:[
    tb('t',[col('Slechte reactie'),col('Drie goede vragen')],0,['Onverschillig','Verward','Voorzichtig'])]},
  {id:'3.3',p:'opdr',kind:'De opdracht',title:'Tien prospects, drie toestanden',intro:'Geen warm of koud. Onverschillig, verward of voorzichtig?',b:[
    tb('t',[col('Toestand','select',['Onverschillig','Verward','Voorzichtig']),col('Bewijs'),col('Passende vraag')],10)]}
 ],
 4:[
  {id:'4.2',p:'oef',kind:'Oefening · 20 min',title:'Dertig namen',intro:'Verdeel dertig namen over de drie markten.',b:[
    tb('t',[col('Warm'),col('Verbonden'),col('Nieuw')],10),tx('o','Vijf openingszinnen met echte context',5)]},
  {id:'4.3',p:'opdr',kind:'De opdracht',title:'Twintig nieuwe gesprekken',intro:'Echte gesprekken, geen pitches. Vink af wat er gebeurde.',b:[
    tb('t',[col('Naam'),col('Gestart','check'),col('Inhoudelijk','check'),col('Vervolgafspraak','check')],20)]}
 ],
 5:[
  {id:'5.2',p:'oef',kind:'In duo · 20 min',title:'Negentig seconden',steps:['Situatie 1: een gesprek van twintig minuten.','Situatie 2: een uitgebreid consult.','Situatie 3: een online kennismaking met iemand die je nog niet kent.'],b:[
    tx('a','Mijn opening · situatie 1',4),tx('b','Mijn opening · situatie 2',4),tx('c','Mijn opening · situatie 3',4)]},
  {id:'5.3',p:'opdr',kind:'De opdracht',title:'Vijf keer agenda en exit',intro:'Vraag na elk gesprek: “Was het duidelijk wat we gingen doen, en voelde je ruimte om eerlijk te kiezen?” Noteer het antwoord zonder je te verdedigen.',b:[
    tb('t',[col('Met wie'),col('Wat de ander antwoordde')],5)]}
 ],
 6:[
  {id:'6.2',p:'oef',kind:'In trio · 25 min',title:'Acht minuten, niets presenteren',steps:['Consultant: stelt alleen vragen en eindigt met een samenvatting van maximaal 60 seconden.','Observator: noteert gesloten vragen, onderbrekingen en aannames als feit.','Klant: scoort de samenvatting op herkenning, van 0 tot 10.'],b:[
    tx('a','Mijn samenvatting',4),{t:'num',k:'s',l:'Score herkenning (van 10)',max:10},tx('o','Wat de observator zag')]},
  {id:'6.3',p:'opdr',kind:'De opdracht',title:'Drie discoverygesprekken',intro:'Presenteer pas als je samenvatting bevestigd wordt.',b:[
    tb('t',[col('Feit'),col('Ervaring'),col('Interpretatie'),col('Tegenstrijdigheid')],3)]}
 ],
 7:[
  {id:'7.2',p:'oef',kind:'In trio · 20 min',title:'Vaag doel, zichtbaar gedrag',steps:['Zet een vaag doel om in zichtbaar gedrag.','Formuleer 3 vragen over impact, 3 over de toekomst en 2 over timing.','De observator grijpt in bij elke vraag die het antwoord al voorzegt.'],b:[
    tx('a','Vaag doel → zichtbaar gedrag'),tx('b','Drie vragen over impact'),tx('c','Drie vragen over de toekomst'),tx('d','Twee vragen over timing',2)]},
  {id:'7.3',p:'opdr',kind:'De opdracht',title:'“Waaraan zou je het merken?”',intro:'Stel die vraag in vijf gesprekken en noteer de exacte antwoorden.',b:[
    tb('t',[col('Met wie'),col('Het exacte antwoord')],5)]}
 ],
 9:[
  {id:'8.2',p:'oef',kind:'In duo · 20 min',title:'Drie minuten, dan negentig seconden',steps:['Presenteer een case in drie minuten, met maximaal drie onderdelen.','Eindig met een teach back van je partner.','Doe het opnieuw in 90 seconden. Niet sneller praten: minder zeggen.'],b:[
    tx('a','Mijn drie onderdelen'),tx('b','Wat de teach back liet horen'),tx('c','Wat ik schrapte in de korte versie')]},
  {id:'8.3',p:'opdr',kind:'De opdracht',title:'Schrap wat niet helpt',intro:'Neem één presentatie op. Markeer elke zin en test de korte versie in drie gesprekken.',b:[
    tb('t',[col('Zin of onderdeel'),col('Beoordeling','select',['Relevant','Nuttig, niet nodig','Zelfpromotie'])],12)]}
 ],
 10:[
  {id:'9.2',p:'oef',kind:'In trio · 20 min',title:'Vijf closes, vijf uitkomsten',intro:'De observator let op wat er ná de vraag gebeurt.',b:[
    tb('t',[col('Wat ik zei'),col('Wat er ná de vraag gebeurde')],0,['Een ja ontvangen','Een nee ontvangen','Later, met afspraak','Info vinden','Afsluiten zonder follow-up'])]},
  {id:'9.3',p:'opdr',kind:'De opdracht',title:'Elk gesprek eindigt met een beslissing',intro:'“Goed gesprek” is geen status. Noteer de exacte uitkomst.',b:[
    tb('t',[col('Met wie'),col('Uitkomst','select',['Ja','Later + datum','Nee','Info ontbreekt']),col('Datum of notitie')],12)]}
 ],
 11:[
  {id:'10.2',p:'oef',kind:'In trio · 20 min',title:'Rondes van drie minuten',steps:['Klant: geeft één bezwaar uit de lijst van vandaag.','Consultant: pas een oplossing na erkenning, uitgang en twee vragen.','Observator: scoort rust, relevantie, vrijheid en de hernieuwde vraag.'],b:[
    tx('a','Mijn erkenning',2),tx('b','Mijn uitgang',2),tx('c','Mijn twee vragen',2),tx('d','Score van de observator',2)]},
  {id:'10.3',p:'opdr',kind:'De opdracht',title:'Jouw bezwarenbibliotheek',intro:'Geen perfecte comeback. Begrijpen, niet verbaal winnen.',b:[
    tb('t',[col('Bezwaar'),col('Drie mogelijke redenen'),col('Twee vragen'),col('Korte respons')],10)]}
 ],
 12:[
  {id:'11.2',p:'oef',kind:'In duo · 20 min',title:'Vijf berichten herschrijven',intro:'Elk nieuw bericht: context, een duidelijk doel en een makkelijk antwoord.',b:[
    tb('t',[col('Zwak bericht'),col('Nieuw bericht')],5),tx('a','Mijn afsluitbericht, zonder passief-agressieve prik',3)]},
  {id:'11.3',p:'opdr',kind:'De opdracht',title:'Ruim je opvolglijst op',intro:'Geef elk contact een status en een volgende datum, of sluit het bewust af.',b:[
    tb('t',[col('Contact'),col('Status'),col('Volgende datum','date'),col('Bewust afgesloten','check')],16)]}
 ],
 13:[
  {id:'12.2',p:'oef',kind:'Afsluiten',title:'Drie vragen om af te sluiten',steps:['Begin klein.','Luister beter.','Vraag duidelijker. Doe het opnieuw.'],b:[
    tx('a','Wat doe ik nu bewust?'),tx('b','Waar verlies ik nog rust?'),tx('c','Welke vaardigheid kies ik voor de komende dertig dagen?')]},
  {id:'12.3',p:'opdr',kind:'Eindoefening',title:'Teken je klantreis',intro:'Sla je een fase over, dan duikt het probleem later op in vermomming.',b:[
    tb('t',[col('Doel'),col('Zichtbaar gedrag'),col('Eén cijfer')],0,['Aandacht','Kwalificatie','Discovery','Plan','Beslissing','Onboarding','Opvolging']),
    tx('l','Mijn grootste lek',2),tx('v','Mijn ene verbetering voor dertig dagen',2)]}
 ]
};
const BONUS = {
  oef:'Werk in trio. De klant vraagt: “Wat verdien je ermee?” en “Moet ik dan mijn vrienden lastigvallen?” De consultant gebruikt erkenning, uitgang en een vraag, en geeft dan een eerlijk antwoord zonder bedragen. De observator noteert letterlijke zinnen en let op claims en druk: wat klonk eerlijk, wat schuurde? Wissel na elke ronde van rol.',
  opdr:'Voer drie gesprekken over de business. Dat mogen ook mensen zijn die eerder interesse toonden. Noteer per gesprek: wat zoeken ze, hun woorden letterlijk, en de volgende stap die past. Het doel is luisteren, niet inschrijven.',
  fi:[
   {id:'B.2',p:'oef',kind:'In trio',title:'Wat klonk eerlijk, wat schuurde?',b:[tx('a','Zinnen die eerlijk klonken',3),tx('b','Zinnen met een claim of druk',3)]},
   {id:'B.3',p:'opdr',kind:'De opdracht',title:'Drie gesprekken over de business',b:[tb('t',[col('Wat ze zoeken'),col('Hun woorden, letterlijk'),col('Volgende stap')],3)]}
  ]
};

/* ---- server en opslag ---- */
let ME=null, OWN={}, VIEW=null, ACCESS={unlock_to:null}, SESS=[], FILES=[], FSLOTS=[], RECS=[], LINKED=false, ONB=1; // ME: ingelogde gebruiker, OWN: eigen boek, VIEW: boek van een deelnemer (beheerder, alleen lezen)
const get=k=>(VIEW?VIEW.d:OWN)[k];
async function api(method,path,body,keepalive){
  const r=await fetch('/api'+path,{method,credentials:'same-origin',keepalive:!!keepalive,
    headers:{'Content-Type':'application/json','X-Requested-With':'run90'},body:body===undefined?undefined:JSON.stringify(body)});
  let data=null; try{data=await r.json()}catch(e){}
  if(!r.ok){
    const d=data&&data.detail;
    const err=new Error(typeof d==='string'?d:'Controleer je invoer en probeer het opnieuw.'); err.status=r.status; throw err;
  }
  return data;
}
let pend={set:{},unset:new Set()}, saveT=0, retryT=0, inflight=false, svT=0;
function status(t){const s=document.getElementById('sv'); if(!s) return; s.textContent=t; clearTimeout(svT); if(t==='Opgeslagen') svT=setTimeout(()=>{s.textContent=''},2500)}
function put(k,v){
  if(VIEW) return;
  if(v===''||v===false||v==null){delete OWN[k]; delete pend.set[k]; pend.unset.add(k)}
  else{OWN[k]=v; pend.unset.delete(k); pend.set[k]=v}
  status('Opslaan…'); clearTimeout(saveT); saveT=setTimeout(()=>flush(),700);
}
async function flush(keep){
  if(inflight||(!Object.keys(pend.set).length&&!pend.unset.size)) return;
  const body={set:pend.set,unset:[...pend.unset]}; pend={set:{},unset:new Set()}; inflight=true;
  try{await api('PATCH','/me/progress',body,keep); status('Opgeslagen')}
  catch(e){
    for(const k in body.set){if(!(k in pend.set)&&!pend.unset.has(k)) pend.set[k]=body.set[k]}
    for(const k of body.unset){if(!(k in pend.set)) pend.unset.add(k)}
    if(e.status===401){status('Je bent uitgelogd'); ME=null; chrome(); showLogin('Je sessie is verlopen. Log opnieuw in; je laatste wijzigingen worden dan alsnog bewaard.')}
    else{status('Opslaan mislukt, nieuwe poging…'); clearTimeout(retryT); retryT=setTimeout(()=>flush(),5000)}
  }finally{
    inflight=false;
    if(ME&&(Object.keys(pend.set).length||pend.unset.size)&&!retryT){clearTimeout(saveT); saveT=setTimeout(()=>flush(),700)}
    retryT=0;
  }
}

const h=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sid=k=>'f_'+k.replace(/[^\w]/g,'_');
const sentence=s=>s?s[0]+s.slice(1).toLowerCase():'';

/* ---- datum ---- */
const day0=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate());
const addDays=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const fmt=d=>d.getDate()+' '+MON[d.getMonth()];
/* Dag 1 is de dag waarop de deelnemer zelf start (me|start, door de server gezet). */
const startD=()=>{const m=String(get('me|start')||'').match(/^(\d{4})-(\d\d)-(\d\d)$/);return m?new Date(+m[1],+m[2]-1,+m[3]):null};
const started=()=>{const i=todayIdx();return i!=null&&i>=0};
const todayIdx=()=>{const s=startD();return s?Math.round((day0(new Date())-s)/864e5):null};
const dayDate=(n,i)=>{const s=startD();return s?addDays(s,(n-1)*7+i):null};
const weekRange=n=>{const s=startD();return s?fmt(addDays(s,(n-1)*7))+' – '+fmt(addDays(s,(n-1)*7+6)):''};
function current(){const i=todayIdx(); if(i==null) return {i:-1,w:1,d:0,state:'new'}; if(i<0) return {i,w:1,d:0,state:'before'}; if(i>90) return {i,w:13,d:6,state:'after'}; return {i,w:Math.min(13,Math.floor(i/7)+1),d:Math.min(6,i%7),state:'run'}}

/* ---- toegang: een week gaat open als de vorige gelezen en de training gevolgd is ---- */
const prevWeek=n=>n===9?7:n-1;
const nextWeek=n=>n===7?8:n<13?n+1:0;
const ready=n=>!!(get(`w${n}|read`)&&get(`w${n}|trained`));
function isOpen(n){
  if(VIEW) return true;
  if(!started()) return false;
  if(ACCESS.unlock_to!=null&&n<=ACCESS.unlock_to) return true;
  return n===1||ready(prevWeek(n));
}
function frontier(){for(const n of HABIT) if(isOpen(n)&&!ready(n)) return n; return 0}

/* ---- metrics ---- */
const wd=n=>{let c=0;for(let i=0;i<7;i++) if(get(`w${n}|d${i}`)) c++;return c};
const totalDays=()=>HABIT.reduce((a,n)=>a+wd(n),0);
const weeksDone=()=>WEEKS.filter(w=>get(`w${w.n}|done`)).length;
const sumRow=(r,f)=>HABIT.reduce((a,n)=>a+(Number(get(`w${n}|t.${r}.${f}`))||0),0);
function streak(){const c=current(); if(c.i<0) return 0; const top=Math.min(c.i,90); let s=0;
  for(let k=top;k>=0;k--){const w=Math.floor(k/7)+1; if(w===8) continue; if(get(`w${w}|d${k%7}`)) s++; else if(k===top&&c.state==='run') continue; else break}
  return s}
const pct=()=>Math.round(totalDays()/84*100);

/* ---- velden ---- */
function text(key,label,rows){const id=sid(key);return `<div class="f"><label class="lb" for="${id}">${h(label)}</label><textarea id="${id}" data-k="${key}" rows="${rows||3}">${h(get(key)||'')}</textarea></div>`}
function cellInput(key,c,label){const id=sid(key),v=get(key);
  if(c.ty==='check') return `<label class="chk"><input type="checkbox" id="${id}" data-k="${key}" ${v?'checked':''} aria-label="${h(label)}"><span class="box">✓</span></label>`;
  if(c.ty==='num') return `<input type="number" inputmode="numeric" min="0" max="10" id="${id}" data-k="${key}" value="${h(v||'')}" aria-label="${h(label)}">`;
  if(c.ty==='date') return `<input type="date" id="${id}" data-k="${key}" value="${h(v||'')}" aria-label="${h(label)}">`;
  if(c.ty==='select') return `<select id="${id}" data-k="${key}" aria-label="${h(label)}"><option value="">Kies…</option>${c.o.map(o=>`<option ${v===o?'selected':''}>${h(o)}</option>`).join('')}</select>`;
  return `<textarea id="${id}" data-k="${key}" rows="1" aria-label="${h(label)}">${h(v||'')}</textarea>`}
function table(base,b){
  const grid=['2.4rem'].concat(b.cols.map(c=>c.ty==='check'?'5.5rem':c.ty==='num'?'5.2rem':c.ty==='select'?'minmax(0,9.5rem)':c.ty==='date'?'minmax(0,9rem)':'minmax(0,1fr)'));
  if(b.rows) grid[0]='minmax(0,8rem)';
  let o=`<div class="tbl" style="--cols:${grid.join(' ')}"><div class="tr th"><span>${b.rows?'':'#'}</span>${b.cols.map(c=>`<span>${h(c.h)}</span>`).join('')}</div>`;
  for(let r=0;r<b.n;r++){
    o+=`<div class="tr">${b.rows?`<span class="rl">${h(b.rows[r])}</span>`:`<span class="rn">${r+1}</span>`}`;
    b.cols.forEach((c,ci)=>{const key=`${base}.${r}.${ci}`;o+=`<div class="cell ${c.ty==='check'?'c':''}" data-l="${h(c.h)}">${cellInput(key,c,c.h+' '+(r+1))}</div>`});
    o+='</div>'}
  return o+'</div>'}
function block(sc,fid,b){
  const base=`${sc}|${fid}.${b.k}`;
  if(b.t==='text') return text(base,b.l,b.r);
  if(b.t==='num'){const id=sid(base);return `<div class="f"><label class="lb" for="${id}">${h(b.l)}</label><input type="number" inputmode="numeric" min="0" max="${b.max}" id="${id}" data-k="${base}" value="${h(get(base)||'')}" style="max-width:8rem"></div>`}
  if(b.t==='pick') return `<div class="f" role="radiogroup" aria-label="${h(b.l)}"><span class="lb">${h(b.l)}</span><div class="scale">${b.o.map(o=>`<label class="opt wide"><input type="radio" name="${sid(base)}" data-k="${base}" value="${h(o)}" ${get(base)===o?'checked':''}><span>${h(o)}</span></label>`).join('')}</div></div>`;
  if(b.t==='scale') return b.items.map((it,i)=>{const k=`${base}.${i}`;return `<div class="scalerow" role="radiogroup" aria-label="${h(it)}"><span>${h(it)}</span><div class="scale">${Array.from({length:b.max},(_,j)=>`<label class="opt"><input type="radio" name="${sid(k)}" data-k="${k}" value="${j+1}" ${String(get(k))===String(j+1)?'checked':''}><span>${j+1}</span></label>`).join('')}</div></div>`}).join('');
  if(b.t==='table') return table(base,b);
  return ''}
function fiche(sc,f){return `<section class="fiche" id="fiche-${f.id.replace('.','-')}"><div><div class="mono">Fiche ${f.id} · ${h(f.kind)}</div><h3>${h(f.title)}</h3></div>${f.intro?`<p class="muted" style="margin:0">${h(f.intro)}</p>`:''}${f.steps?`<ol class="steps">${f.steps.map(s=>`<li>${h(s)}</li>`).join('')}</ol>`:''}${f.b.map(b=>block(sc,f.id,b)).join('')}</section>`}

/* ---- weergaven ---- */
function ring(){
  const c=current(), n=c.state==='run'?Math.min(90,c.i+1):c.state==='after'?90:0;
  let t='';
  for(let i=0;i<90;i++){
    const a=(-90+i*4)*Math.PI/180, x1=110+84*Math.cos(a), y1=110+84*Math.sin(a), x2=110+104*Math.cos(a), y2=110+104*Math.sin(a);
    const on=dayActive(i);
    const cls=c.state==='run'&&i===c.i?'now':on?'done':'';
    t+=`<line class="tk ${cls}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`}
  return `<svg class="ringsvg" viewBox="0 0 220 220" role="img" aria-label="Negentig dagen, ${n} voorbij">${t}<text class="ringlab" x="110" y="84" text-anchor="middle">DAG</text><text class="ringnum" x="110" y="144" text-anchor="middle">${n||'–'}</text><text class="ringlab" x="110" y="166" text-anchor="middle">VAN 90</text></svg>`}

const LOCK='<svg class="lockic" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const checkRow=(k,label)=>`<span class="ck ${get(k)?'on':''}"><i>${get(k)?'✓':''}</i>${label}</span>`;
function gateCard(n){
  const nx=nextWeek(n);
  return `<div class="card gate"><div class="mono">Volgende stap · week ${n}</div><div class="cks">${checkRow(`w${n}|read`,'Hoofdstuk gelezen')}${checkRow(`w${n}|trained`,'Live training gevolgd')}</div><p class="muted" style="margin:0">Vink je beide af${nx?`, dan gaat ${nx===8?'de inhaalweek':'week '+nx} open`:''}.</p><div><a class="btn" href="#week-${n}">Naar week ${n}</a></div></div>`}
function liveCard(){
  const s=nextSession(); if(!s) return '';
  return `<div class="card livecard"><div class="mono">Volgende live training</div><b style="font-size:1.1rem">${h(s.title)}</b><span class="muted">${fmtWhen(s.starts_at)}</span><div class="row">${s.join_url?`<a class="btn" href="${h(s.join_url)}" target="_blank" rel="noopener">Doe mee</a>`:''}<a class="btn ghost" href="#live">Alle trainingen</a></div></div>`}
function startForm(){
  const iso=get('me|start')||'';
  return `<form id="startform" class="card" novalidate><div class="mono">Startdatum</div><div class="row"><input id="st-date" type="date" value="${h(iso)}" aria-label="Startdatum" style="width:auto"><button class="btn ghost sm" type="submit">${iso?'Datum wijzigen':'Op deze datum starten'}</button></div><p class="err" id="sterr" role="alert"></p></form>`}
function vCountdown(){
  const c=current(), before=c.state==='before', dd=-c.i;
  return `<div class="sec" style="gap:28px"><div class="hero">${ring()}<div class="sec"><div class="kick">Sales Foundations 90</div><h1>${before?'Nog '+dd+(dd===1?' dag':' dagen'):'Klaar om te starten?'}</h1>
  <p style="font-size:1.1rem;margin:0">${before?'Je start op '+fmt(startD())+'. Tot dan blijven de weken dicht.':'Dag 1 begint op het moment dat jij op start drukt. Je leest week 1, volgt de live training en daarna gaat week 2 open. Zo bepaal jij je eigen tempo.'}</p>
  <div class="row"><button class="btn big-btn" type="button" data-start="1">${before?'Toch vandaag starten':'Start mijn 90 dagen'}</button><a class="btn ghost" href="#mijn-90">Mijn doel opschrijven</a></div></div></div>${liveCard()}</div>`}
function vWelcome(){
  const c=current(); if(c.state==='before') return vCountdown();
  const mode=get('me|mode')||'full';
  const bar=n=>`<div class="onbar" aria-hidden="true"><i style="width:${n===1?'33':'100'}%"></i></div>`;
  if(ONB===1) return `<div class="sec onb"><div class="row" style="justify-content:space-between"><div class="kick">Sales Foundations 90</div><span class="mono">Stap 1 van 3</span></div>${bar(1)}
  <h1>Welkom bij de run</h1><p style="font-size:1.1rem;margin:0">13 weken, elke dag één kleine actie. Eerst drie afspraken, zodat iedereen veilig en eerlijk werkt.</p>
  <div class="rules"><div><b>Geen gezondheidsclaims.</b> Oliën genezen of behandelen niets en vervangen geen medische zorg. Spreek vanuit eigen ervaring en verwijs bij medische vragen naar een arts.</div>
  <div><b>Geen inkomensclaims.</b> Geen bedragen en geen beloftes over verdiensten, nergens.</div>
  <div><b>Een week gemist? Geen ramp.</b> Je pakt hem terug in de inhaalweek.</div></div>
  <label class="today" style="cursor:pointer"><span class="chk"><input type="checkbox" id="onb-ok" data-k="me|regels" ${get('me|regels')?'checked':''}><span class="box">✓</span></span><span><b>Ik heb de drie afspraken gelezen</b></span></label>
  <p class="err" id="onberr" role="alert"></p>
  <div><button class="btn big-btn" type="button" data-onb="2">Verder</button></div></div>`;
  return `<div class="sec onb"><div class="row" style="justify-content:space-between"><div class="kick">Sales Foundations 90</div><span class="mono">Stap 2 en 3 van 3</span></div>${bar(2)}
  <h1>Wat wil jij zien op dag 90?</h1>
  ${text('me|doel','Mijn doel',2)}${text('me|waarom','Waarom is dit belangrijk voor mij?',2)}
  <div class="f" role="radiogroup" aria-label="Ik kies"><span class="lb">Ik kies</span><div class="cols2">
   <label class="card" style="cursor:pointer;display:flex;gap:12px"><input type="radio" name="mode" data-k="me|mode" value="light" ${mode==='light'?'checked':''}><span><b>Light</b><br><span class="muted">Sessies, gewoonte en reflectie.</span></span></label>
   <label class="card" style="cursor:pointer;display:flex;gap:12px"><input type="radio" name="mode" data-k="me|mode" value="full" ${mode==='full'?'checked':''}><span><b>Full</b><br><span class="muted">Alles van Light plus weekopdrachten en scorebord.</span></span></label></div></div>
  <div class="f"><label class="lb" for="f_me_buddy">Mijn buddy (optioneel)</label><input type="text" id="f_me_buddy" data-k="me|buddy" value="${h(get('me|buddy')||'')}"></div>
  <p class="muted" style="margin:0">Dag 1 begint zodra je op start drukt. Week 2 gaat open nadat je week 1 hebt afgerond.</p>
  <div class="row"><button class="btn big-btn" type="button" data-start="1">Start mijn 90 dagen</button><button class="btn ghost" type="button" data-onb="1">Terug</button></div></div>`}
function vMeer(){
  const rules=`<details class="card"><summary class="mono" style="cursor:pointer">De drie afspraken</summary><div class="rules" style="margin-top:12px"><div><b>Geen gezondheidsclaims.</b> Essentiële oliën genezen, behandelen of voorkomen geen ziekten en vervangen geen medische zorg. Spreek vanuit eigen ervaring en de officiële productinformatie, en verwijs bij medische vragen naar een arts.</div><div><b>Geen inkomensclaims.</b> Niet in de groep, niet in je posts, niet in je gesprekken. Geen bedragen, geen beloftes over verdiensten.</div><div><b>Wie een week mist, valt niet uit.</b> Je pakt het gewoon terug. Daarvoor bestaat de inhaalweek.</div></div></details>`;
  const row=(href,t,sub)=>`<a class="wk" href="${href}"><span class="n">→</span><span><span class="t">${t}</span><br><span class="mono">${sub}</span></span><span></span></a>`;
  return `<div class="sec" style="gap:28px"><div><div class="kick">Alles op zijn plek</div><h1>Meer</h1></div>
  <div class="stats" id="stats"></div>
  <section class="sec">${row('#voortgang','Mijn voortgang','Scorebord, meetmomenten en back-up')}${row('#mijn-90','Mijn doel en waarom','Je 90 dagen opgeschreven')}${row('#materiaal','Boeken en presentaties','Cursusboek, werkboek en alle decks')}</section>
  ${rules}${VIEW?'':startForm()}</div>`}

function vStart(){
  const c=current();
  if((c.state==='new'||c.state==='before')&&!VIEW) return vWelcome();
  const fw=frontier(), w=WEEKS[(fw||c.w)-1], name=get('me|naam');
  let head, action='';
  if(c.state==='new') head=`<div class="kick">Nog niet gestart</div><h1>Run nog niet begonnen</h1>`;
  else if(c.state==='after'){head=`<div class="kick">Dag 90</div><h1>Dit heb jij gebouwd</h1>`}
  else head=`<div class="mono">Deze week</div><h2>${h(w.title)}</h2><p class="muted" style="margin:0">Week ${w.n} · ${h(w.ph)}</p>`;
  const kick=c.state==='run'?`<div class="kick">${WD[addDays(startD(),c.i).getDay()]} ${fmt(addDays(startD(),c.i))} · dag ${c.i+1}</div>`:'';
  if(c.state==='run'){
    const cw=WEEKS[c.w-1];
    if(c.w===8) action=`<a class="today" href="#week-8" style="text-decoration:none"><span class="box" style="border-color:var(--accent)"></span><span><b>Inhaalweek.</b><br><span class="muted">Haal in wat bleef liggen, of laad op voor de tweede helft.</span></span></a>`;
    else if(!isOpen(c.w)) action=`<a class="today lockedtoday" href="#week-${c.w}" style="text-decoration:none">${LOCK}<span><b>Week ${c.w} is nog dicht.</b><br><span class="muted">Rond eerst week ${prevWeek(c.w)} af: lezen en de training volgen.</span></span></a>`;
    else{const k=`w${c.w}|d${c.d}`; action=`<button class="today" id="todaybtn" data-day="${k}" aria-pressed="${get(k)?'true':'false'}"><span class="box">✓</span><span><b id="todaylab">${get(k)?'Vandaag gedaan':'Vandaag afvinken'}</b><br><span class="muted">${h(cw.gew)}</span></span></button>`}}
  return `<div class="sec">${kick}${goalCard()}${talkCard()}${momentsHtml()}
  <section class="sec weeksec"><div class="hero weekhero">${ring()}<div class="sec" style="gap:8px">${head}</div></div>${action}<div class="row"><a class="btn ghost" href="#week-${fw||c.w}">Open week ${fw||c.w}</a><a class="btn ghost" href="#reis">Hele reis</a></div></section>
  ${fw?gateCard(fw):''}${liveCard()}</div>`}
function statsHtml(){return `<div><span class="mono">Gewoonte-dagen</span><b>${totalDays()}</b></div><div><span class="mono">Momenten</span><b>${MOMS.length}</b></div><div><span class="mono">Winsten</span><b>${MOMS.filter(m=>m.win).length}</b></div><div><span class="mono">Weken afgerond</span><b>${weeksDone()}</b></div>`}

function vReis(){
  const phases=[['Fundament','Jezelf: je houding, je rust en je respect voor de keuze van de ander.',[1,2,3,4]],['Zichtbaarheid','Gesprekken starten en echt begrijpen.',[5,6,7,8,9]],['Uitnodigen','Durven vragen, twijfel onderzoeken en opvolgen tot de lus gesloten is.',[10,11,12,13]]];
  const banner=!started()&&!VIEW?`<div class="card gate"><div class="mono">Nog niet gestart</div><p style="margin:0">Dag 1 begint zodra jij start. Tot dan zijn de weken dicht.</p><div><button class="btn" type="button" data-start="1">Start mijn 90 dagen</button></div></div>`:'';
  return `<div class="sec"><div><div class="kick">13 weken · één route</div><h1>De reis</h1></div>${banner}`+phases.map(([p,d,ws])=>`<section class="phase"><div class="sechead"><h2>${p}</h2><span class="muted">${d}</span></div>${ws.map(n=>{const w=WEEKS[n-1],c=wd(n),r=n===8,open=isOpen(n);
    const sub=open?(weekRange(n)||'Week '+n)+(get(`w${n}|done`)?' · afgerond':''):'Dicht · rond week '+prevWeek(n)+' af';
    const right=r?`<span class="pill">Inhaal</span>`:open?`<span class="track" title="${c} van 7 dagen"><i style="width:${c/7*100}%"></i></span>`:LOCK;
    return `<a class="wk ${r?'rest':''} ${open?'':'locked'}" href="#week-${n}"><span class="n">${String(n).padStart(2,'0')}</span><span><span class="t">${h(w.title)}</span><br><span class="mono">${sub}</span></span>${right}</a>${EVALS[n]&&open?`<a class="pill evmark ${get('ev'+EVALS[n].d+'|score')?'on':''}" href="#week-${n}-evaluatie" data-ev="1">Dag ${EVALS[n].d} · evaluatie</a>`:''}`}).join('')}</section>`).join('')+
  `<section class="phase"><div class="sechead"><h2>Bonus</h2><span class="muted">Wanneer nodig</span></div><a class="wk" href="#bonus"><span class="n">+</span><span><span class="t">Het brand partner-gesprek</span><br><span class="mono">Business</span></span><span></span></a></section></div>`}

function trackerHtml(n,w){
  const c=current(), ti=(c.state==='run'&&c.w===n)?c.d:-1;
  const rows=[['gesprekken','Echte gesprekken gestart'],['opvolgingen','Opvolgingen'],['posts','Stories of posts met een vraag'],['sessie','Sessie of check-in bijgewoond']];
  return `<div class="sec"><div class="days" role="group" aria-label="Dagen van week ${n}">${DOW.map((d0,i)=>{const dd=dayDate(n,i),d=dd?WD[dd.getDay()]:'d'+(i+1);const k=`w${n}|d${i}`;return `<button class="day ${i===ti?'now':''}" data-day="${k}" aria-pressed="${get(k)?'true':'false'}" aria-label="${d}${dayDate(n,i)?' '+fmt(dayDate(n,i)):''}"><span>${d.toUpperCase()}</span><small>${dayDate(n,i)?dayDate(n,i).getDate():'·'}</small></button>`}).join('')}</div>
  <div class="counters"><div class="cr h"><span>Wat ik tel</span><span>Doel</span><span>Gedaan</span></div>${rows.map(([r,l])=>`<div class="cr"><span>${l}</span><input type="number" min="0" inputmode="numeric" data-k="w${n}|t.${r}.doel" id="${sid(`w${n}|t.${r}.doel`)}" aria-label="Doel: ${l}" value="${h(get(`w${n}|t.${r}.doel`)||'')}"><input type="number" min="0" inputmode="numeric" data-k="w${n}|t.${r}.gedaan" id="${sid(`w${n}|t.${r}.gedaan`)}" aria-label="Gedaan: ${l}" value="${h(get(`w${n}|t.${r}.gedaan`)||'')}"></div>`).join('')}</div>
  <div class="cols2">${text(`w${n}|werkte`,'Vrijdag · wat werkte?',3)}${text(`w${n}|niet`,'Vrijdag · wat niet?',3)}</div>${text(`w${n}|win`,'Mijn win van deze week',2)}</div>`}

function evalHtml(n){const e=EVALS[n],k=`ev${e.d}`;
  return `<section class="sec" id="evaluatie"><div class="sechead"><h2>Dag ${e.d} · waar sta je?</h2></div>
  <div class="f" role="radiogroup" aria-label="Hoe dicht ben ik bij mijn doel?"><span class="lb">Hoe dicht ben ik bij mijn doel?</span><div class="scale">${Array.from({length:10},(_,j)=>`<label class="opt"><input type="radio" name="${k}_score" data-k="${k}|score" value="${j+1}" ${String(get(k+'|score'))===String(j+1)?'checked':''}><span>${j+1}</span></label>`).join('')}</div></div>
  <div class="f"><span class="lb">Weken waarin ik het ritme volhield</span><div class="scale">${e.weeks.map(x=>`<label class="opt"><input type="checkbox" data-k="${k}|wk${x}" ${get(`${k}|wk${x}`)?'checked':''}><span>W${x}</span></label>`).join('')}</div></div>
  ${text(k+'|beter','Wat ging beter dan verwacht?')}${text(k+'|vast','Waar liep ik vast?')}${text(k+'|next',e.next)}
  <p class="muted">Bespreek deze pagina met je buddy vóór de live sessie.</p>
  ${n===13?`<div class="card"><div class="mono">Dag 90</div><h2 style="margin:6px 0 10px">Dit heb jij gebouwd.</h2><p style="margin:0">Begin klein. Luister beter. Vraag duidelijker. Doe het opnieuw.</p></div>`:''}</section>`}

function vLocked(n){
  const w=WEEKS[n-1], p=prevWeek(n), pw=WEEKS[p-1];
  if(!started()) return `<article class="sec" style="gap:28px"><header class="wkhead"><div class="kick">Week ${String(n).padStart(2,'0')} / 13</div><h1>${h(w.title)}.</h1></header><div class="card gate">${LOCK}<p style="margin:0"><b>Je run is nog niet gestart.</b> Start je 90 dagen om week 1 te openen.</p><div><button class="btn" type="button" data-start="1">Start mijn 90 dagen</button></div></div></article>`;
  return `<article class="sec" style="gap:28px"><header class="wkhead"><div class="kick">Week ${String(n).padStart(2,'0')} / 13 · ${h(w.ph)}</div><h1>${h(w.title)}.</h1></header>
  <div class="card gate">${LOCK}<p style="margin:0"><b>Deze week is nog dicht.</b> Hij gaat open zodra je week ${p} (${h(pw.title)}) hebt gelezen en de live training hebt gevolgd.</p><div class="cks">${checkRow(`w${p}|read`,'Hoofdstuk gelezen')}${checkRow(`w${p}|trained`,'Live training gevolgd')}</div><div><a class="btn" href="#week-${p}">Naar week ${p}</a></div></div></article>`}
function gateHint(n){
  const nx=nextWeek(n); if(!nx) return '';
  return ready(n)?`<span class="okline">✓ ${nx===8?'De inhaalweek':'Week '+nx} is open.</span> <a href="#week-${nx}">Ga verder →</a>`:`Vink beide af om ${nx===8?'de inhaalweek':'week '+nx} te openen.`}
function sessionBlock(n){
  const ss=SESS.filter(x=>x.week===n); if(!ss.length) return '';
  return ss.map(x=>{const past=new Date(x.starts_at)<new Date(Date.now()-2*36e5);
    return `<div class="card livecard"><div class="mono">${past?'Live training · terugkijken':'Live training'}</div><b>${h(x.title)}</b><span class="muted">${fmtWhen(x.starts_at)}</span><div class="row">${!past&&x.join_url?`<a class="btn" href="${h(x.join_url)}" target="_blank" rel="noopener">Doe mee</a>`:''}${x.recording_url?`<a class="btn ${past?'':'ghost'}" href="${h(x.recording_url)}" target="_blank" rel="noopener">Bekijk de opname</a>`:past?'<span class="muted">Opname volgt</span>':''}</div></div>`}).join('')}
function vWeek(n){
  if(!isOpen(n)) return vLocked(n);
  const w=WEEKS[n-1], m=C&&C[w.mod], full=get('me|mode')!=='light', sc='w'+n;
  const pager=`<div class="pager">${n>1?`<a class="btn ghost" href="#week-${n-1}">← Week ${n-1}</a>`:'<span></span>'}${n<13?`<a class="btn ghost" href="#week-${n+1}">Week ${n+1} →</a>`:`<a class="btn ghost" href="#voortgang">Naar je voortgang →</a>`}</div>`;
  if(n===8){
    return `<article class="sec" style="gap:40px"><header class="wkhead"><div class="row"><span class="pill on">${h(w.ph)}</span><span class="pill">Week 8${weekRange(8)?' · '+weekRange(8):''}</span></div><h1>Inhaalweek. Of rust.</h1><p class="muted" style="font-size:1.1rem">${h(w.sub)}</p></header>
    <section class="sec"><div class="f"><span class="lb">Wat haal ik in?</span><div class="scale">${[1,2,3,4,5,6,7].map(x=>`<label class="opt"><input type="checkbox" data-k="w8|in${x}" ${get('w8|in'+x)?'checked':''}><span>W${x}</span></label>`).join('')}</div></div>${text('w8|a','Wat wil ik inhalen?')}${text('w8|b','Hoe laad ik op?')}${text('w8|c','Mijn intentie voor de tweede helft')}
    <label class="today" style="cursor:pointer"><span class="chk"><input type="checkbox" data-k="w8|done" ${get('w8|done')?'checked':''}><span class="box">✓</span></span><b>Inhaalweek afgerond</b></label></section>${pager}</article>`}
  const fi=FI[n]||[], oef=fi.filter(f=>f.p==='oef'), opdr=fi.filter(f=>f.p==='opdr');
  let o=`<article class="sec" style="gap:40px">`;
  o+=`<header class="wkhead"><div class="kick">Sales Foundations 90 · Week ${String(n).padStart(2,'0')} / 13 · ${h(w.ph)}</div><h1>${h(w.title)}.</h1><p style="font-size:1.15rem;margin:0">${h(w.sub)}</p><div class="row"><span class="pill">Week ${n}${weekRange(n)?' · '+weekRange(n):''}</span><span class="pill">Training ${String(w.mod).padStart(2,'0')}</span></div></header>`;
  o+=`<section class="sec"><div class="sechead"><h2>Kijk · de training</h2><span class="mono">Live</span></div>${m?`<p style="font-size:1.12rem"><b>${h(m.thesis)}</b></p>`:''}
   <div class="row">${fileBtn('deck-'+w.mod,'Open de presentatie','btn')}${fileBtn('cursusboek','Cursusboek · hoofdstuk '+w.mod,'btn ghost')}</div>${recBlock(w.mod)}
   ${m?`<div class="cols2"><div><div class="mono" style="margin-bottom:8px">Na deze training kun je</div><ul class="list">${m.goals.map(g=>`<li>${h(g.replace(/;$|\.$/,''))}</li>`).join('')}</ul></div><div><div class="mono" style="margin-bottom:8px">Kernpunten</div><ul class="list">${m.kern.map(g=>`<li>${h(g)}</li>`).join('')}</ul></div></div>
   ${m.beeld?`<div class="card"><div class="mono">Het beeld van deze week</div><p style="margin:4px 0 0;font-size:1.15rem"><b>${h(sentence(m.beeld))}</b></p></div>`:''}`:''}
   ${sessionBlock(n)}
   <div class="gatebox"><div class="mono">Om verder te gaan</div>
   <label class="today" style="cursor:pointer"><span class="chk"><input type="checkbox" data-k="${sc}|read" ${get(sc+'|read')?'checked':''}><span class="box">✓</span></span><span><b>Hoofdstuk gelezen</b><br><span class="muted">Cursusboek, hoofdstuk ${w.mod}</span></span></label>
   <label class="today" style="cursor:pointer"><span class="chk"><input type="checkbox" data-k="${sc}|trained" ${get(sc+'|trained')?'checked':''}><span class="box">✓</span></span><span><b>Live training gevolgd</b><br><span class="muted">Live of via de opname</span></span></label>
   <p class="muted gatehint" id="gatehint" data-w="${n}" style="margin:0">${gateHint(n)}</p></div></section>`;
  o+=`<section class="sec"><div class="sechead"><h2>Doe · oefening in de ruimte</h2></div>${m?`<p>${h(m.oef)}</p>`:''}${oef.map(f=>fiche(sc,f)).join('')}</section>`;
  o+=`<section class="sec"><div class="sechead"><h2>Doe · de weekopdracht</h2>${full?'':'<span class="pill">Light · optioneel</span>'}</div><details ${full?'open':''}><summary>${full?'Weekopdracht en fiche':'Toon de weekopdracht'}</summary><div class="sec" style="margin-top:10px">${m?`<p>${h(m.opdr)}</p>`:''}${opdr.map(f=>fiche(sc,f)).join('')}</div></details></section>`;
  o+=`<section class="sec"><div class="sechead"><h2>Gewoonte · elke dag</h2><span class="mono" id="wkcount"></span></div><p class="q">${h(w.gew)}</p><div class="track" style="max-width:320px"><i id="wkbar"></i></div>${trackerHtml(n,w)}</section>`;
  o+=`<section class="sec"><div class="sechead"><h2>Reflecteer · zondag</h2></div><p class="q">${h(w.tq)}</p>${text(sc+'|tq','Mijn antwoord',2)}${m?m.refl.map((q,i)=>text(`${sc}|r${i}`,q,2)).join(''):''}
   <label class="today" style="cursor:pointer"><span class="chk"><input type="checkbox" data-k="${sc}|done" ${get(sc+'|done')?'checked':''}><span class="box">✓</span></span><span><b>Scorebord ingevuld · week afgerond</b></span></label></section>`;
  if(EVALS[n]) o+=evalHtml(n);
  return o+pager+`</article>`}

function vBonus(){return `<article class="sec" style="gap:40px"><header class="wkhead"><div class="row"><span class="pill on">Business</span><span class="pill">Wanneer nodig</span></div><h1>Het brand partner-gesprek.</h1></header>
  <section class="sec"><div class="row">${fileBtn('deck-bonus','Open de presentatie','btn')}</div></section>
  <section class="sec"><div class="sechead"><h2>Doe · oefening in de ruimte</h2></div><p>${h(BONUS.oef)}</p>${fiche('bonus',BONUS.fi[0])}</section>
  <section class="sec"><div class="sechead"><h2>Opdracht</h2></div><p>${h(BONUS.opdr)}</p>${fiche('bonus',BONUS.fi[1])}</section></article>`}

function doelInhoud(){
  const rows=[['Ik wil beter worden in verkopen.','Ik voer elke week minstens vijf echte gesprekken en vraag bij elk gesprek om een volgende stap.'],['Ik wil veel nieuwe mensen.','Ik nodig in 90 dagen 30 mensen uit voor een kennismaking.'],['Ik wil niet meer bang zijn om te vragen.','Ik stel elke week één keer de vraag waar ik tegenop zie.'],['Ik wil succes.','Over 90 dagen voel ik me rustig in een gesprek en weet ik wat mijn volgende stap is.']];
  return `<div class="sec" style="gap:14px">
  <p style="margin:0"><b>Je hoeft voor de eerste training maar één ding te doen: nadenken over je doel voor deze 90 dagen en waarom dat voor jou belangrijk is.</b> Niets invullen, niets delen. Op vrijdag schrijf je het samen op.</p>
  <div><div class="mono">Waarom een doel?</div><p style="margin:6px 0 0">Zonder doel blijft deze reis losse oefening. Met een doel weet je bij elke training waarvoor je het doet.</p></div>
  <div><div class="mono">Een goed doel is</div><ul class="list"><li><b>van jou.</b> Het past bij jouw leven, niet bij dat van een ander.</li><li><b>zichtbaar.</b> Iemand kan zien dat je het doet.</li><li><b>afhankelijk van je eigen gedrag.</b> Jij beslist of het lukt, niet de ander.</li></ul></div>
  <div><div class="mono">Voorbeelden</div><div class="cols2" style="margin-top:8px">${rows.map(([a,b])=>`<div class="card"><span class="muted">Minder bruikbaar</span><span>${h(a)}</span><span class="muted">Beter</span><b>${h(b)}</b></div>`).join('')}</div></div>
  <p class="muted" style="margin:0">Geen bedragen of inkomsten in je doel. We tellen wat je doet, niet wat je verkoopt. Resultaten verschillen per persoon.</p>
  <div><div class="mono">Denk er alvast over na</div><ul class="list"><li>Wat wil ik over 90 dagen anders zien in mijn gedrag?</li><li>Waarom is dat voor mij belangrijk?</li><li>Wat zou mijn eerste kleine stap zijn?</li></ul></div>
  <p style="margin:0">Tip: probeer het in één of twee zinnen te zeggen. Dat is je startpunt op vrijdag.</p></div>`}
function doelGids(){return `<details class="card" open><summary class="mono" style="cursor:pointer">Voor vrijdag: jouw doel voor de 90 dagen</summary><div style="margin-top:12px">${doelInhoud()}</div></details>`}
function vMijn(){const mode=get('me|mode')||'full';
  return `<div class="sec" style="gap:28px"><div><div class="kick">Sales Foundations 90 · my vision</div><h1>Mijn 90 dagen</h1></div>
  ${doelGids()}
  <div class="f"><label class="lb" for="f_me_naam">Dit boek is van</label><input type="text" id="f_me_naam" data-k="me|naam" value="${h(get('me|naam')||'')}" autocomplete="name"></div>
  ${text('me|doel','Mijn doel: wat wil jij anders zien op dag 90?',3)}${text('me|waarom','Waarom dit belangrijk is voor mij',3)}
  <div class="f" role="radiogroup" aria-label="Ik kies"><span class="lb">Ik kies</span><div class="cols2">
   <label class="card" style="cursor:pointer;display:flex;gap:12px"><input type="radio" name="mode" data-k="me|mode" value="light" ${mode==='light'?'checked':''}><span><b>Light</b><br><span class="muted">Sessies, dagelijkse gewoonte, wekelijkse reflectie.</span></span></label>
   <label class="card" style="cursor:pointer;display:flex;gap:12px"><input type="radio" name="mode" data-k="me|mode" value="full" ${mode==='full'?'checked':''}><span><b>Full</b><br><span class="muted">Alles van Light plus de weekopdrachten en het scorebord.</span></span></label></div></div>
  <div class="f"><label class="lb" for="f_me_buddy">Mijn buddy</label><input type="text" id="f_me_buddy" data-k="me|buddy" value="${h(get('me|buddy')||'')}"></div>
  <div class="cols2"><div class="f"><label class="lb" for="f_me_sign">Handtekening</label><input type="text" id="f_me_sign" data-k="me|sign" value="${h(get('me|sign')||'')}" placeholder="Typ je naam"></div><div class="f"><label class="lb" for="f_me_dat">Datum</label><input type="date" id="f_me_dat" data-k="me|dat" value="${h(get('me|dat')||'')}"></div></div></div>`}

function chart(){
  const bw=34,gap=14,x0=34,H=150,top=16;let svg='';
  svg+=`<line class="axis" x1="${x0-6}" y1="${top+H}" x2="${x0+13*(bw+gap)}" y2="${top+H}"/><line class="axis" x1="${x0-6}" y1="${top}" x2="${x0+13*(bw+gap)}" y2="${top}"/><text class="ct" x="${x0-10}" y="${top+4}" text-anchor="end">7</text><text class="ct" x="${x0-10}" y="${top+H+4}" text-anchor="end">0</text>`;
  WEEKS.forEach((w,i)=>{const x=x0+i*(bw+gap)+gap/2;
    if(w.n===8){svg+=`<rect class="barbg" x="${x}" y="${top}" width="${bw}" height="${H}"/><text class="ct" x="${x+bw/2}" y="${top+H/2}" text-anchor="middle">rust</text>`}
    else{const c=wd(w.n),bh=c/7*H;svg+=`<rect class="barbg" x="${x}" y="${top}" width="${bw}" height="${H}"/><rect class="bar1" x="${x}" y="${top+H-bh}" width="${bw}" height="${bh}"/>${c?`<text class="ct" x="${x+bw/2}" y="${top+H-bh-4}" text-anchor="middle">${c}</text>`:''}`}
    svg+=`<text class="ct" x="${x+bw/2}" y="${top+H+16}" text-anchor="middle">W${w.n}</text>`});
  return `<div class="chartwrap"><svg class="chart" viewBox="0 0 ${x0+13*(bw+gap)+10} ${top+H+26}" role="img" aria-label="Aantal afgevinkte dagen per week, maximaal zeven">${svg}</svg></div>`}
function vVoortgang(){
  const ev=[30,60,90].map(d=>({d,s:get(`ev${d}|score`)}));
  return `<div class="sec" style="gap:32px"><div><div class="kick">Scorebord</div><h1>Voortgang</h1></div>
  <div class="stats">${statsHtml()}</div>
  <section class="sec"><div class="sechead"><h2>Dagen per week</h2><span class="muted">Afgevinkte gewoonte-dagen, maximaal 7.</span></div>${chart()}</section>
  <section class="sec"><div class="sechead"><h2>Wat ik telde</h2><span class="muted">We tellen wat je doet, niet wat je verkoopt.</span></div><div class="sums">${[['gesprekken','Gesprekken'],['opvolgingen','Opvolgingen'],['posts','Stories of posts'],['sessie','Sessies']].map(([r,l])=>`<div><span class="mono">${l}</span><span class="big">${sumRow(r,'gedaan')}<span class="muted" style="font-size:1rem"> / ${sumRow(r,'doel')||'–'}</span></span></div>`).join('')}</div></section>
  <section class="sec"><div class="sechead"><h2>Meetmomenten</h2></div><div class="sums">${ev.map(e=>`<a href="#week-${e.d===30?4:e.d===60?10:13}-evaluatie" style="text-decoration:none"><div><span class="mono">Dag ${e.d}</span><span class="big">${e.s||'–'}<span class="muted" style="font-size:1rem"> / 10</span></span></div></a>`).join('')}</div></section>
  ${accountHtml()}</div>`}

function vMateriaal(){
  return `<div class="sec" style="gap:32px"><div><div class="kick">Alles bij elkaar</div><h1>Materiaal</h1></div>
  <section class="sec"><div class="sechead"><h2>Boeken</h2></div><div class="mat">${matLink('cursusboek','Cursusboek · de theorie')}${matLink('werkboek','Werkboek · papieren versie')}</div></section>
  <section class="sec"><div class="sechead"><h2>Presentaties</h2></div><div class="mat">${WEEKS.filter(w=>w.mod).map(w=>isOpen(w.n)?matLink('deck-'+w.mod,String(w.mod).padStart(2,'0')+' · '+w.title):`<span class="lockedmat">${String(w.mod).padStart(2,'0')} · ${h(w.title)}${LOCK}</span>`).join('')}${matLink('deck-bonus','Bonus · het brand partner-gesprek')}</div></section>
  <section class="sec"><div class="sechead"><h2>Het ritme</h2></div><div class="rules">${[['Maandag','Weekfocus in de groep. Lees je opdracht.'],['Woensdag','Check-in: waar loop je vast?'],['Vrijdag','Deel je wins. Ook kleine.'],['Zondag','Vul je scorebord in.']].map(([d,t])=>`<div><b>${d}</b> · ${t}</div>`).join('')}</div>
   <p class="muted">Elke week heeft drie onderdelen: de training, de weekopdracht en de gewoonte, één kleine actie per dag.</p></section>
  <section class="sec"><div class="sechead"><h2>Drie spelregels</h2></div><div class="rules">
   <div><b>Geen gezondheidsclaims.</b> Essentiële oliën genezen, behandelen of voorkomen geen ziekten en vervangen geen medische zorg. Spreek vanuit eigen ervaring en de officiële productinformatie, en verwijs bij medische vragen naar een arts.</div>
   <div><b>Geen inkomensclaims.</b> Niet in de groep, niet in je posts, niet in je gesprekken. Geen bedragen, geen beloftes over verdiensten.</div>
   <div><b>Wie een week mist, valt niet uit.</b> Je pakt het gewoon terug op. Daarvoor bestaat de inhaalweek.</div></div></section></div>`}

/* ---- live trainingen en opnames ---- */
const LONG=['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
const pad2=n=>String(n).padStart(2,'0');
function fmtWhen(iso){const d=new Date(iso); return LONG[d.getDay()]+' '+d.getDate()+' '+MON[d.getMonth()]+' · '+pad2(d.getHours())+':'+pad2(d.getMinutes())}
const isPast=x=>new Date(x.starts_at)<new Date(Date.now()-2*36e5); // tot twee uur na de start telt nog als "nu"
function nextSession(){return SESS.filter(x=>!isPast(x))[0]||null}
async function loadSessions(){try{const r=await api('GET','/sessions'); SESS=r.sessions||[]}catch(e){}}
const toLocalInput=iso=>{const d=new Date(iso);return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate())+'T'+pad2(d.getHours())+':'+pad2(d.getMinutes())};
let EDITING=null;

function sessCard(x,admin){
  const d=new Date(x.starts_at), past=isPast(x);
  const w=x.week!=null?(x.week===0?'Start':'Week '+x.week):'';
  const btns=[];
  if(!past&&x.join_url) btns.push(`<a class="btn" href="${h(x.join_url)}" target="_blank" rel="noopener">Doe mee</a>`);
  if(x.recording_url) btns.push(`<a class="btn ${past?'':'ghost'}" href="${h(x.recording_url)}" target="_blank" rel="noopener">Bekijk de opname</a>`);
  else if(past) btns.push('<span class="muted">Opname volgt</span>');
  if(x.week) btns.push(`<a class="btn ghost" href="#week-${x.week}">Naar week ${x.week}</a>`);
  const adm=admin?`<div class="row adm"><button class="btn ghost sm" type="button" data-sess="edit" data-id="${x.id}">Wijzig</button><button class="btn ghost sm" type="button" data-sess="del" data-id="${x.id}">Verwijder</button></div>`:'';
  return `<article class="card sess ${past?'past':''}"><div class="sessdate" aria-hidden="true"><b>${d.getDate()}</b><span>${MON[d.getMonth()]}</span></div>
  <div class="sessbody"><div class="row" style="gap:8px"><h3>${h(x.title)}</h3>${w?`<span class="pill">${w}</span>`:''}</div>
  <div class="muted">${fmtWhen(x.starts_at)}</div>${x.notes?`<p style="margin:0">${h(x.notes)}</p>`:''}
  ${btns.length?`<div class="row">${btns.join('')}</div>`:''}${adm}</div></article>`}

function sessForm(){
  const e=EDITING&&SESS.find(x=>x.id===EDITING)||null;
  const weeks=['<option value="">Geen week</option><option value="0">Start / kennismaking</option>'].concat(Array.from({length:13},(_,i)=>`<option value="${i+1}" ${e&&e.week===i+1?'selected':''}>Week ${i+1} · ${h(WEEKS[i].title)}</option>`)).join('');
  return `<form id="sessform" class="card sec" novalidate data-id="${e?e.id:''}"><div class="mono">${e?'Training wijzigen':'Live training of opname toevoegen'}</div>
  <div class="cols2"><div class="f"><label class="lb" for="se-title">Titel</label><input id="se-title" type="text" value="${h(e?e.title:'')}" autocomplete="off"></div>
  <div class="f"><label class="lb" for="se-start">Datum en tijd</label><input id="se-start" type="datetime-local" value="${e?toLocalInput(e.starts_at):''}"></div></div>
  <div class="cols2"><div class="f"><label class="lb" for="se-week">Hoort bij</label><select id="se-week">${weeks}</select></div>
  <div class="f"><label class="lb" for="se-join">Link om mee te doen (Zoom, Meet, Teams)</label><input id="se-join" type="url" inputmode="url" placeholder="https://" value="${h(e?e.join_url:'')}"></div></div>
  <div class="f"><label class="lb" for="se-rec">Link naar de opname (komt erbij na afloop)</label><input id="se-rec" type="url" inputmode="url" placeholder="https://" value="${h(e?e.recording_url:'')}"></div>
  <div class="f"><label class="lb" for="se-notes">Notitie voor de deelnemers (optioneel)</label><textarea id="se-notes" rows="2">${h(e?e.notes:'')}</textarea></div>
  <p class="err" id="serr" role="alert"></p>
  <div class="row"><button class="btn" type="submit">${e?'Opslaan':'Toevoegen'}</button>${e?'<button class="btn ghost" type="button" data-sess="cancel">Annuleren</button>':''}</div></form>`}

function vLive(){
  const admin=ME&&ME.role==='admin'&&!VIEW;
  const up=SESS.filter(x=>!isPast(x)), past=SESS.filter(isPast).reverse();
  return `<div class="sec" style="gap:32px"><div><div class="kick">Sales Foundations 90</div><h1>Live trainingen</h1>
  <p class="muted" style="margin:8px 0 0">Hier staan de live trainingen en de opnames. Heb je er een gemist? Kijk de opname en vink daarna in de week aan dat je de training hebt gevolgd.</p></div>
  ${admin?sessForm():''}
  <section class="sec"><div class="sechead"><h2>Eerstvolgende</h2></div>${up.map(x=>sessCard(x,admin)).join('')||'<p class="muted">Er staat nog geen training gepland.</p>'}</section>
  ${recSection()}
  <section class="sec"><div class="sechead"><h2>Opnames</h2></div>${past.map(x=>sessCard(x,admin)).join('')||'<p class="muted">Nog geen afgelopen trainingen.</p>'}</section></div>`}

async function saveSession(f){
  const err=document.getElementById('serr'); err.textContent='';
  const v=id=>document.getElementById(id).value.trim();
  if(!v('se-title')||!v('se-start')){err.textContent='Vul een titel en een datum in.';return}
  const wk=v('se-week');
  const body={title:v('se-title'),starts_at:new Date(v('se-start')).toISOString(),week:wk===''?null:+wk,join_url:v('se-join'),recording_url:v('se-rec'),notes:v('se-notes')};
  try{
    if(f.dataset.id) await api('PUT','/admin/sessions/'+f.dataset.id,body); else await api('POST','/admin/sessions',body);
    EDITING=null; await loadSessions(); route();
  }catch(e){err.textContent=e.message}
}
async function sessAction(b){
  const a=b.dataset.sess,id=b.dataset.id;
  if(a==='edit'){EDITING=id; await route(); const f=document.getElementById('sessform'); if(f) f.scrollIntoView({block:'center'}); return}
  if(a==='cancel'){EDITING=null; return route()}
  if(a==='del'){
    if(b.dataset.armed!=='1'){b.dataset.armed='1';b.textContent='Zeker weten?';return}
    try{await api('DELETE','/admin/sessions/'+id); EDITING=null; await loadSessions(); route()}catch(e){b.textContent=e.message}
  }
}

/* ---- privé-bestanden (PDF) en opnames (Cloudflare Stream) ---- */
const FILE=k=>FILES.find(f=>f.key===k);
async function loadMedia(){
  try{const r=await api('GET','/files'); FILES=r.files||[]; FSLOTS=r.slots||[]}catch(e){}
  try{const r=await api('GET','/recordings'); RECS=r.recordings||[]; LINKED=!!r.linked}catch(e){}
}
function fileBtn(k,label,cls){
  return FILE(k)?`<a class="${cls}" href="/api/files/${k}" target="_blank" rel="noopener">${h(label)}</a>`:`<span class="muted">${h(label)} · volgt</span>`}
function matLink(k,label){
  return FILE(k)?`<a href="/api/files/${k}" target="_blank" rel="noopener">${h(label)}</a>`:`<span class="lockedmat">${h(label)}<span class="small">volgt</span></span>`}

/* opnames per hoofdstuk */
function recBlock(training){
  const rs=RECS.filter(r=>r.training===training&&(r.visible||(ME&&ME.role==='admin')));
  if(!rs.length) return '';
  return `<div class="sec" style="gap:8px"><div class="mono">Opname per hoofdstuk</div>${rs.map(recRow).join('')}</div>`}
function recRow(r){
  return `<div class="card recrow" data-recid="${r.id}"><div class="row" style="justify-content:space-between;gap:10px"><span><span class="mono">${pad2(r.order)}</span> · <b>${h(r.title)}</b>${r.visible?'':' <span class="pill">Verborgen</span>'}</span><button class="btn ghost sm" type="button" data-play="${r.id}">Bekijk</button></div></div>`}
function recSection(){
  const ts=[...new Set(RECS.map(r=>r.training))].sort((a,b)=>a-b);
  const admin=ME&&ME.role==='admin'&&!VIEW;
  const rows=ts.map(t=>{const w=WEEKS.find(x=>x.mod===t); const rs=RECS.filter(r=>r.training===t&&(r.visible||admin)); if(!rs.length) return '';
    return `<div class="sec" style="gap:8px"><div class="mono">Training ${pad2(t)}${w?' · '+h(w.title):''}</div>${rs.map(recRow).join('')}</div>`}).join('');
  return rows?`<section class="sec"><div class="sechead"><h2>Opnames per hoofdstuk</h2></div>${rows}</section>`:''}
async function playRec(btn){
  const box=btn.closest('[data-recid]'); const old=box.querySelector('iframe');
  if(old){old.remove(); btn.textContent='Bekijk'; return}
  btn.disabled=true; btn.textContent='Laden…';
  try{
    const r=await api('GET','/recordings/'+btn.dataset.play+'/play');
    const f=document.createElement('iframe'); f.src=r.url; f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen=true; f.title='Opname'; f.className='recplayer';
    box.appendChild(f); btn.textContent='Sluiten';
  }catch(e){btn.textContent='Bekijk'; box.insertAdjacentHTML('beforeend',`<p class="err" role="alert">${h(e.message)}</p>`)}
  btn.disabled=false;
}

/* herteken Beheer maar blijf op dezelfde plek en laat uitgeklapte blokken open */
async function keepRoute(){
  const y=scrollY, open=[...document.querySelectorAll('#app details')].map(d=>d.open);
  await route();
  document.querySelectorAll('#app details').forEach((d,i)=>{if(open[i]) d.open=true});
  scrollTo(0,y);
}
/* beheer: bestanden en opnames */
function mediaAdminHtml(){
  const files=FSLOTS.map(s=>{const f=FILE(s.key)||(FILES.find(x=>x.key===s.key));
    const st=f?`${(f.size/1048576).toFixed(1)} MB · ${f.visible?'zichtbaar':'verborgen'}`:'nog niet geüpload';
    return `<div class="card"><div class="row" style="justify-content:space-between;gap:10px"><b>${h(s.label)}</b><span class="muted small">${st}</span></div>
    <div class="row"><label class="btn ghost sm" style="cursor:pointer">${f?'Vervang PDF':'Upload PDF'}<input type="file" accept="application/pdf" data-fup="${s.key}" hidden></label>${f?`<button class="btn ghost sm" type="button" data-fvis="${s.key}" data-on="${f.visible?1:0}">${f.visible?'Verbergen':'Zichtbaar maken'}</button><button class="btn ghost sm" type="button" data-fdel="${s.key}">Verwijderen</button>`:''}</div></div>`}).join('');
  const card=r=>`<div class="card"><div class="row" style="gap:10px"><span class="mono">T${r.training}·${pad2(r.order)}</span><input type="text" value="${h(r.title)}" data-rectitle="${r.id}" aria-label="Titel" style="flex:1;min-width:180px"><span class="pill ${r.visible?'on':''}">${r.visible?'Zichtbaar':'Verborgen'}</span></div>
    <div class="row"><button class="btn ghost sm" type="button" data-recvis="${r.id}" data-on="${r.visible?1:0}">${r.visible?'Verbergen':'Zichtbaar maken'}</button><button class="btn ghost sm" type="button" data-recdel="${r.id}">Verwijderen</button></div></div>`;
  const trainings=[...new Set(RECS.map(r=>r.training))].sort((a,b)=>a-b);
  const recs=trainings.map(n=>{const rs=RECS.filter(r=>r.training===n), vis=rs.filter(r=>r.visible).length, all=vis===rs.length;
    return `<details class="card"><summary style="cursor:pointer;display:flex;gap:10px;align-items:center;justify-content:space-between"><b>Training ${n}</b><span class="muted small">${vis} van ${rs.length} zichtbaar</span></summary>
    <div class="sec" style="margin-top:12px"><div class="row"><button class="btn sm ${all?'ghost':''}" type="button" data-trvis="${n}" data-on="${all?0:1}">${all?'Hele training verbergen':'Hele training zichtbaar maken'}</button></div>${rs.map(card).join('')}</div></details>`}).join('');
  return `<details class="sec"><summary class="sechead" style="cursor:pointer"><h2 style="display:inline">Bestanden (PDF)</h2><span class="muted">${FILES.length} van ${FSLOTS.length} geüpload</span></summary><p class="muted">Exporteer in Canva als PDF en upload hier. Nieuwe bestanden staan eerst verborgen. Alleen ingelogde deelnemers kunnen ze openen.</p><div id="ferr" class="err" role="alert"></div>
  <details class="card"><summary class="mono" style="cursor:pointer">Importeer via links (werkt ook vanaf je telefoon)</summary><div class="sec" style="margin-top:12px"><p class="muted small">Eén regel per bestand: de naam van het slot, een spatie en de link naar de PDF (bijvoorbeeld <code>werkboek https://…</code>). De server haalt de PDF zelf op. De link moet een directe download zijn.</p><textarea id="fbulk" rows="6" aria-label="Links" placeholder="cursusboek https://…&#10;deck-1 https://…" style="font-family:monospace;font-size:.85rem"></textarea><div class="row"><button class="btn sm" type="button" data-fbulk="1">Importeer</button></div><p class="muted small">Namen: ${FSLOTS.map(x=>x.key).join(', ')}</p></div></details>${files}</details>
  <details class="sec"><summary class="sechead" style="cursor:pointer"><h2 style="display:inline">Opnames (Cloudflare)</h2><span class="muted">${RECS.filter(r=>r.visible).length} van ${RECS.length} zichtbaar</span></summary>
  ${LINKED?'':'<p class="err">Cloudflare is nog niet gekoppeld. Zet CF_ACCOUNT_ID, CF_STREAM_TOKEN en CF_STREAM_SUBDOMAIN in Render.</p>'}
  <p class="muted">Upload de video\'s in Cloudflare Stream met hun bestandsnaam (bijvoorbeeld T2-03-eerst-rust-dan-techniek.mp4) en klik hieronder. Ze komen verborgen binnen, met "alleen met getekende link" aan.</p>
  <div class="row"><button class="btn sm" type="button" data-recimport="1">Haal video's op uit Cloudflare</button></div><div id="rerr" class="err" role="alert"></div>${recs||'<p class="muted">Nog geen hoofdstukken.</p>'}</details>`}

async function mediaClick(e){
  const t=e.target, c=s=>t.closest(s);
  let b;
  if(b=c('[data-play]')){playRec(b);return true}
  if(b=c('[data-fbulk]')){
    const box=document.getElementById('fbulk'), o=document.getElementById('ferr'); o.style.color='';
    const lines=box.value.split('\n').map(x=>x.trim()).filter(Boolean);
    if(!lines.length){o.textContent='Plak eerst minstens één regel.';return true}
    b.disabled=true; let ok=0, fail=[];
    for(let i=0;i<lines.length;i++){
      const m=lines[i].match(/^([\w-]+)[\s=]+(https:\/\/\S+)$/);
      o.textContent='Bezig… '+(i+1)+' van '+lines.length;
      if(!m){fail.push(lines[i].slice(0,30)+': regel niet herkend');continue}
      try{await api('POST','/admin/files/import',{key:m[1],url:m[2]}); ok++}catch(x){fail.push(m[1]+': '+x.message)}
    }
    await keepRoute(); const o2=document.getElementById('ferr');
    if(o2){o2.style.color=fail.length?'':'var(--ok)'; o2.textContent=ok+' geïmporteerd'+(fail.length?' · mislukt: '+fail.join(' | '):'')}
    return true}
  if(b=c('[data-fvis]')){try{await api('PATCH','/admin/files/'+b.dataset.fvis,{visible:b.dataset.on!=='1'}); keepRoute()}catch(x){document.getElementById('ferr').textContent=x.message} return true}
  if(b=c('[data-fdel]')){
    if(b.dataset.armed!=='1'){b.dataset.armed='1';b.textContent='Zeker weten?';return true}
    try{await api('DELETE','/admin/files/'+b.dataset.fdel); keepRoute()}catch(x){document.getElementById('ferr').textContent=x.message} return true}
  if(b=c('[data-trvis]')){try{await api('PATCH','/admin/recordings/training/'+b.dataset.trvis,{visible:b.dataset.on==='1'}); await keepRoute()}catch(x){document.getElementById('rerr').textContent=x.message} return true}
  if(b=c('[data-recvis]')){try{await api('PATCH','/admin/recordings/'+b.dataset.recvis,{visible:b.dataset.on!=='1'}); keepRoute()}catch(x){document.getElementById('rerr').textContent=x.message} return true}
  if(b=c('[data-recdel]')){
    if(b.dataset.armed!=='1'){b.dataset.armed='1';b.textContent='Zeker weten?';return true}
    try{await api('DELETE','/admin/recordings/'+b.dataset.recdel); keepRoute()}catch(x){document.getElementById('rerr').textContent=x.message} return true}
  if(b=c('[data-recimport]')){
    b.disabled=true; const o=document.getElementById('rerr');
    try{const r=await api('POST','/admin/recordings/import'); await keepRoute(); const o2=document.getElementById('rerr'); if(o2){o2.style.color='var(--ok)'; o2.textContent=r.added+' nieuw, '+r.skipped+' overgeslagen'+(r.unsigned?' · '+r.unsigned+' kon niet op "getekende link" gezet worden':'')}}
    catch(x){o.textContent=x.message; b.disabled=false}
    return true}
  return false;
}
async function mediaChange(e){
  const t=e.target;
  if(t.matches&&t.matches('[data-fup]')&&t.files[0]){
    const f=t.files[0], err=document.getElementById('ferr'); err.style.color=''; err.textContent='Uploaden…';
    try{
      const r=await fetch('/api/admin/files/'+t.dataset.fup,{method:'PUT',credentials:'same-origin',headers:{'Content-Type':'application/pdf','X-Requested-With':'run90'},body:await f.arrayBuffer()});
      if(!r.ok){let d=null;try{d=(await r.json()).detail}catch(x){} throw new Error(typeof d==='string'?d:'Uploaden mislukt.')}
      keepRoute();
    }catch(x){err.textContent=x.message}
    return true}
  if(t.matches&&t.matches('[data-rectitle]')){
    const v=t.value.trim(); if(!v) return true;
    try{await api('PATCH','/admin/recordings/'+t.dataset.rectitle,{title:v}); status('Opgeslagen')}catch(x){t.title=x.message}
    return true}
  return false;
}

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

/* ---- account ---- */
function accountHtml(){
  if(VIEW||!ME) return '';
  return `<section class="sec"><div class="sechead"><h2>Account</h2></div>
  <p class="muted">Ingelogd als <b>${h(ME.name)}</b> (${h(ME.email)}). Alleen jij en je begeleider kunnen jouw boek zien. Andere deelnemers zien niets van jou.</p>
  <form id="pwform" class="sec" novalidate style="max-width:420px">
    <div class="f"><label class="lb" for="pw-cur">Huidig wachtwoord</label><input id="pw-cur" name="cur" type="password" autocomplete="current-password"></div>
    <div class="f"><label class="lb" for="pw-new">Nieuw wachtwoord (minstens 10 tekens)</label><input id="pw-new" name="nw" type="password" autocomplete="new-password"></div>
    <div class="f"><label class="lb" for="pw-rep">Herhaal nieuw wachtwoord</label><input id="pw-rep" name="rep" type="password" autocomplete="new-password"></div>
    <p class="err" id="perr" role="alert"></p>
    <div class="row"><button class="btn" type="submit">Wachtwoord wijzigen</button><button class="btn ghost" type="button" data-logout="1">Uitloggen</button></div>
  </form></section>`}

/* ---- router ---- */
const SKEL='<div class="skel" aria-label="Laden"><i class="s1"></i><i class="s2"></i><i class="s3"></i><i class="s4"></i></div>';
let LASTKEY='';
function enter(key){const m=mainEl(); if(key===LASTKEY) return; LASTKEY=key; m.classList.remove('enter'); void m.offsetWidth; m.classList.add('enter'); setTimeout(()=>m.classList.remove('enter'),900)}
const NAV=[['start','Vandaag'],['reis','Reis'],['live','Live'],['meer','Meer']];
const ICONS={start:'<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1z"/>',
 reis:'<path d="M5 20V4M5 5h11l-2 3.5L16 12H5"/>',
 live:'<circle cx="12" cy="12" r="2.2"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/>',
 'mijn-90':'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>',
 voortgang:'<path d="M5 20V10M12 20V4M19 20v-7"/>',
 materiaal:'<path d="M4 7a1 1 0 0 1 1-1h5l2 2h7a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/>',
 meer:'<circle cx="5.5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18.5" cy="12" r="1.6"/>',
 beheer:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.8M17.5 14.5a5 5 0 0 1 3 4.5"/>'};
const navItem=(href,id,l,active)=>`<a href="${href}" ${id===active?'aria-current="page"':''}><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[id]||''}</svg><span>${l}</span></a>`;
const mainEl=()=>document.getElementById('app');
function chrome(){document.body.classList.toggle('anon',!ME);document.getElementById('lo').hidden=!ME}
function setNav(active){
  const prefix=VIEW?'deelnemer-'+VIEW.id+'-':'';
  const items=NAV.concat(ME&&ME.role==='admin'&&!VIEW?[['beheer','Beheer']]:[]);
  document.getElementById('nav').innerHTML=ME?items.map(([id,l])=>navItem('#'+prefix+id,id,l,active)).join(''):'';
}
function viewFor(raw){
  let r=raw,anchor='',v;
  const m=raw.match(/^week-(\d+)(-evaluatie)?$/);
  if(m&&+m[1]>=1&&+m[1]<=13){r='week-'+m[1];v=vWeek(+m[1]);anchor=m[2]?'evaluatie':''}
  else if(r==='bonus') v=vBonus();
  else if(r==='reis') v=vReis();
  else if(r==='mijn-90') v=vMijn();
  else if(r==='voortgang') v=vVoortgang();
  else if(r==='materiaal') v=vMateriaal();
  else if(r==='live') v=vLive();
  else if(r==='meer') v=vMeer();
  else {r='start';v=vStart()}
  if(['mijn-90','voortgang','materiaal'].includes(r)) v='<a class="btn ghost sm" href="#meer" style="align-self:flex-start;margin-bottom:16px">← Meer</a>'+v;
  return {r,v,anchor};
}
function draw(raw,prefix){
  const {r,v,anchor}=viewFor(raw);
  let html=v;
  if(prefix){
    html=html.replace(/href="#(?!deelnemer)/g,'href="#'+prefix);
    html=`<div class="viewas"><span>Je bekijkt het boek van <b>${h(VIEW.name)}</b>. Alleen lezen.</span><a class="btn ghost" href="#beheer">← Alle deelnemers</a></div>`+html;
  }
  enter(prefix+raw);
  mainEl().innerHTML=html;
  if(prefix) mainEl().querySelectorAll('input,textarea,select,button[data-day]').forEach(e=>{e.disabled=true});
  setNav(r.startsWith('week')||r==='bonus'?'reis':['mijn-90','voortgang','materiaal'].includes(r)?'meer':r);
  paint(); showWelcome();
  if(anchor){const e=document.getElementById(anchor); if(e) e.scrollIntoView(); else window.scrollTo(0,0)} else window.scrollTo(0,0);
}
let seq=0;
async function route(){
  const my=++seq;
  const raw=(location.hash||'#start').slice(1);
  chrome();
  const inv=raw.match(/^uitnodiging-(.+)$/);
  if(inv) return showInvite(inv[1]);
  if(!ME) return showLogin();
  const vm=raw.match(/^deelnemer-([0-9a-f]{24})(?:-(.+))?$/);
  if(vm&&ME.role==='admin'){
    mainEl().innerHTML=SKEL;
    try{
      if(!VIEW||VIEW.id!==vm[1]){
        const r=await api('GET','/admin/participants/'+vm[1]+'/progress');
        if(my!==seq) return;
        VIEW={id:vm[1],name:r.participant.name,d:r.d||{}};
        await loadMoments(); if(my!==seq) return;
      }
    }catch(e){VIEW=null;location.hash='#beheer';return}
    return draw(vm[2]||'start','deelnemer-'+vm[1]+'-');
  }
  if(VIEW){VIEW=null; await loadMoments(); if(my!==seq) return}
  if(/^(live|materiaal|bonus|week-\d+)/.test(raw)) await loadMedia();
  if(raw==='live') await loadSessions();
  else if(ME.role==='member'){ // toegang kan door de beheerder zijn aangepast
    const wm=raw.match(/^week-(\d+)/);
    if(raw==='reis'||raw==='start'||(wm&&!isOpen(+wm[1]))) await refreshAccess();
  }
  if(my!==seq) return;
  if(raw==='beheer'){
    if(ME.role!=='admin'){location.hash='#start';return}
    mainEl().innerHTML=SKEL;
    await loadMedia();
    let html; try{html=await vBeheer()}catch(e){html=`<p class="err">${h(e.message)}</p>`}
    if(my!==seq) return;
    enter('beheer'); mainEl().innerHTML=html; setNav('beheer'); paint(); window.scrollTo(0,0); return;
  }
  draw(raw,'');
}
addEventListener('hashchange',route);
function paint(){
  const c=current(), n=c.state==='run'?Math.min(90,c.i+1):c.state==='after'?90:0; // de balk toont de tijd, niet wat je 'gemist' hebt
  document.getElementById('hpl').textContent=n?'Dag '+n:'';
  document.getElementById('hpb').style.width=n/90*100+'%';
  const st=document.getElementById('stats'); if(st) st.innerHTML=statsHtml();
  const gh=document.getElementById('gatehint'); if(gh) gh.innerHTML=gateHint(+gh.dataset.w);
  const m=(location.hash||'').match(/week-(\d+)(?:-evaluatie)?$/);
  if(m){const n=+m[1],d=wd(n),b=document.getElementById('wkbar'),t=document.getElementById('wkcount'); if(b) b.style.width=d/7*100+'%'; if(t) t.textContent=d+' van 7 dagen'}
}

/* ---- beheer ---- */
let LASTLINK=null;
function ago(iso){
  if(!iso) return 'nog niet';
  const d=new Date(iso), n=Math.floor((day0(new Date())-day0(d))/864e5);
  if(n<=0) return 'vandaag'; if(n===1) return 'gisteren'; if(n<7) return n+' dagen geleden'; return fmt(d);
}
async function vBeheer(){
  const ps=(await api('GET','/admin/participants')).participants;
  const link=LASTLINK?`<div class="card linkbox"><div class="mono">Uitnodiging voor ${h(LASTLINK.name)}</div><p style="margin:6px 0">Stuur deze link persoonlijk door, bijvoorbeeld via WhatsApp. Hij werkt één keer en is 14 dagen geldig.</p><div class="row"><input id="invurl" type="text" readonly value="${h(LASTLINK.url)}" aria-label="Uitnodigingslink" style="flex:1;min-width:200px"><button class="btn" type="button" data-copy="invurl">Kopieer</button></div></div>`:'';
  const cards=ps.map(p=>{
    const status=!p.active?['Uitgeschakeld','']:!p.has_password?['Uitnodiging open','']:['Actief','on'];
    return `<article class="card pcard"><div class="row"><b style="font-size:1.1rem">${h(p.name)}</b><span class="pill ${status[1]}">${status[0]}</span><span class="pill">${p.mode==='light'?'Light':'Full'}</span></div>
    <div class="muted">${h(p.email)} · laatst actief ${ago(p.updated_at||p.last_login)}</div>
    <div class="row"><div class="track" style="width:160px"><i style="width:${p.days/p.days_total*100}%"></i></div><span class="mono">${p.days} / ${p.days_total} dagen · ${p.weeks_done} / 13 weken</span></div>
    <div class="muted">${p.start?'Gestart op '+fmt(new Date(p.start+'T00:00:00'))+' · dag '+Math.max(1,Math.min(90,Math.round((day0(new Date())-new Date(p.start+'T00:00:00'))/864e5)+1)):'Nog niet gestart'} · gelezen ${p.weeks_read} · training ${p.weeks_trained}</div>
    <div class="row"><label class="lb" for="un-${p.id}" style="margin:0">Toegang</label><select id="un-${p.id}" data-unlock="${p.id}" style="width:auto"><option value="-1">Automatisch (na lezen en training)</option>${Array.from({length:13},(_,i)=>`<option value="${i+1}" ${p.unlock_to===i+1?'selected':''}>Open t/m week ${i+1}</option>`).join('')}</select></div>
    ${p.goal?`<p style="margin:0"><span class="mono">Doel</span><br>${h(p.goal)}</p>`:''}
    <div class="row"><a class="btn sm" href="#deelnemer-${p.id}-start">Bekijk boek</a><button class="btn ghost sm" type="button" data-act="invite" data-id="${p.id}" data-name="${h(p.name)}">Nieuwe link</button>${p.start?`<button class="btn ghost sm" type="button" data-act="resetstart" data-id="${p.id}">Start terugzetten</button>`:''}<button class="btn ghost sm" type="button" data-act="toggle" data-id="${p.id}" data-active="${p.active?1:0}">${p.active?'Uitschakelen':'Activeren'}</button><button class="btn ghost sm" type="button" data-act="del" data-id="${p.id}">Verwijderen</button></div></article>`}).join('');
  return `<div class="sec" style="gap:28px"><div><div class="kick">Alleen voor de beheerder</div><h1>Deelnemers</h1></div>
  <form id="addform" class="card sec" novalidate><div class="mono">Nieuwe deelnemer</div>
   <div class="cols2"><div class="f"><label class="lb" for="ad-name">Naam</label><input id="ad-name" name="name" type="text" autocomplete="off"></div><div class="f"><label class="lb" for="ad-email">E-mail</label><input id="ad-email" name="email" type="email" autocomplete="off"></div></div>
   <p class="err" id="aerr" role="alert"></p><div><button class="btn" type="submit">Uitnodiging maken</button></div></form>
  ${link}
  <details class="sec"><summary class="sechead" style="cursor:pointer"><h2 style="display:inline">${ps.length} ${ps.length===1?'deelnemer':'deelnemers'}</h2><span class="muted">Tik om open of dicht te klappen</span></summary><div class="sec" style="margin-top:16px"><div><button class="btn ghost sm" type="button" data-act="refresh">Vernieuwen</button></div>${cards||'<p class="muted">Nog geen deelnemers. Maak hierboven de eerste uitnodiging.</p>'}</div></details>${mediaAdminHtml()}</div>`}
async function adminAction(a){
  const act=a.dataset.act,id=a.dataset.id;
  try{
    if(act==='refresh') return route();
    if(act==='invite'){const r=await api('POST','/admin/participants/'+id+'/invite'); LASTLINK={name:a.dataset.name,url:location.origin+'/#uitnodiging-'+r.invite_token}; route()}
    else if(act==='resetstart'){
      if(a.dataset.armed!=='1'){a.dataset.armed='1';a.textContent='Zeker weten? Dag 1 begint opnieuw';return}
      await api('PATCH','/admin/participants/'+id,{reset_start:true}); route();
    }
    else if(act==='toggle'){await api('PATCH','/admin/participants/'+id,{active:a.dataset.active!=='1'}); route()}
    else if(act==='del'){
      if(a.dataset.armed!=='1'){a.dataset.armed='1';a.textContent='Zeker weten? Alles wordt gewist';return}
      await api('DELETE','/admin/participants/'+id); route();
    }
  }catch(e){a.textContent=e.message}
}
async function copyText(btn){
  const el=document.getElementById(btn.dataset.copy);
  try{await navigator.clipboard.writeText(el.value);btn.textContent='Gekopieerd'}catch(e){el.focus();el.select()}
}

/* ---- inloggen ---- */
function showLogin(msg){
  chrome(); setNav(''); LASTKEY='';
  mainEl().innerHTML=`<div class="auth"><div><div class="kick">Sales Foundations 90</div><h1>90 Day Run</h1></div>
  <form id="loginform" class="sec" novalidate>
   <div class="f"><label class="lb" for="li-email">E-mail</label><input id="li-email" name="email" type="email" autocomplete="username"></div>
   <div class="f"><label class="lb" for="li-pw">Wachtwoord</label><input id="li-pw" name="password" type="password" autocomplete="current-password"></div>
   <p class="err" id="lerr" role="alert">${msg?h(msg):''}</p>
   <div><button class="btn" type="submit">Inloggen</button></div></form>
  <p class="muted">Nog geen account? Je krijgt een persoonlijke link van Nander.</p>
  <p class="muted small">Alleen jij en je begeleider kunnen jouw boek zien. Andere deelnemers zien niets van jou.</p></div>`;
}
async function refreshAccess(){try{const p=await api('GET','/me/progress'); ACCESS=p.access||ACCESS}catch(e){}}
async function loadOwn(){const p=await api('GET','/me/progress'); OWN=p.d||{}; ACCESS=p.access||{unlock_to:null}; await loadSessions(); await loadMedia(); await loadMoments()}
async function doLogin(f){
  const err=document.getElementById('lerr'),btn=f.querySelector('button'); err.textContent=''; btn.disabled=true;
  try{
    ME=await api('POST','/auth/login',{email:f.email.value,password:f.password.value});
    await loadOwn(); history.replaceState(null,'','#start'); route();
  }catch(e){err.textContent=e.message;btn.disabled=false}
}
async function showInvite(token){
  chrome(); setNav('');
  mainEl().innerHTML='<div class="auth">'+SKEL+'</div>';
  let info; try{info=await api('GET','/auth/invite/'+encodeURIComponent(token))}
  catch(e){mainEl().innerHTML=`<div class="auth"><h1>Link niet geldig</h1><p>${h(e.message)}</p><a class="btn ghost" href="#start" data-reload="1">Naar inloggen</a></div>`;return}
  mainEl().innerHTML=`<div class="auth"><div><div class="kick">Welkom bij de 90 Day Run</div><h1>Hallo ${h(info.name)}</h1></div>
  <p>Kies een wachtwoord voor <b>${h(info.email)}</b>. Daarna zit je in je eigen boek.</p>
  <form id="inviteform" class="sec" novalidate data-token="${h(token)}">
   <div class="f"><label class="lb" for="iv-pw">Wachtwoord (minstens 10 tekens)</label><input id="iv-pw" name="pw" type="password" autocomplete="new-password"></div>
   <div class="f"><label class="lb" for="iv-rep">Herhaal wachtwoord</label><input id="iv-rep" name="rep" type="password" autocomplete="new-password"></div>
   <p class="err" id="verr" role="alert"></p>
   <div><button class="btn" type="submit">Account maken</button></div></form>
  <p class="muted small">Alleen jij en je begeleider kunnen jouw boek zien. Andere deelnemers zien niets van jou.</p></div>`;
}
async function doInvite(f){
  const err=document.getElementById('verr'),btn=f.querySelector('button'); err.textContent='';
  if(f.pw.value!==f.rep.value){err.textContent='De twee wachtwoorden zijn niet hetzelfde.';return}
  btn.disabled=true;
  try{
    ME=await api('POST','/auth/accept-invite',{token:f.dataset.token,password:f.pw.value});
    await loadOwn(); history.replaceState(null,'','#start'); route();
  }catch(e){err.textContent=e.message;btn.disabled=false}
}
async function doPassword(f){
  const err=document.getElementById('perr'); err.textContent='';
  if(f.nw.value!==f.rep.value){err.textContent='De twee nieuwe wachtwoorden zijn niet hetzelfde.';return}
  try{await api('POST','/me/password',{current:f.cur.value,new:f.nw.value}); f.reset(); err.style.color='var(--ok)'; err.textContent='Wachtwoord gewijzigd.'}
  catch(e){err.style.color=''; err.textContent=e.message}
}
async function doAdd(f){
  const err=document.getElementById('aerr'); err.textContent='';
  try{
    const r=await api('POST','/admin/participants',{name:f.name.value,email:f.email.value});
    LASTLINK={name:r.participant.name,url:location.origin+'/#uitnodiging-'+r.invite_token}; route();
  }catch(e){err.textContent=e.message}
}
async function logout(){
  await flush(true);
  try{await api('POST','/auth/logout')}catch(e){}
  ME=null;OWN={};VIEW=null;MOMS=[];if(typeof sheetClose==='function') sheetClose();LASTLINK=null;ACCESS={unlock_to:null};SESS=[];FILES=[];FSLOTS=[];RECS=[];EDITING=null;
  history.replaceState(null,'','#start'); showLogin();
}

/* ---- welkomstvenster (eenmalig, per deelnemer) ---- */
function showWelcome(){
  if(VIEW||!ME||get('me|welkom')||document.getElementById('welkom')) return;
  const o=document.createElement('div'); o.id='welkom'; o.className='modal'; o.setAttribute('role','dialog'); o.setAttribute('aria-modal','true'); o.setAttribute('aria-labelledby','welkom-t');
  o.innerHTML=`<div class="modal-box"><div class="kick">Welkom${ME.name?', '+h(ME.name.split(' ')[0]):''}</div><h2 id="welkom-t" style="margin:0">Voor vrijdag: jouw doel voor de 90 dagen</h2>${doelInhoud()}<div class="row"><button class="btn" type="button" data-welkom="1" id="welkom-ok">Ik heb het gelezen</button></div><p class="muted small" style="margin:0">Je vindt deze uitleg later terug onder Mijn 90.</p></div>`;
  document.body.appendChild(o); document.body.classList.add('modal-open');
  const ok=document.getElementById('welkom-ok'); if(ok) ok.focus({preventScroll:true}); o.scrollTop=0;
}
function closeWelcome(){
  const o=document.getElementById('welkom'); if(o) o.remove(); document.body.classList.remove('modal-open');
  if(!VIEW&&ME) put('me|welkom','1');
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('welkom')) closeWelcome()});

/* ---- invoer ---- */
document.addEventListener('click',async e=>{
  if(await momentClick(e)) return;
  if(await mediaClick(e)) return;
  const d=e.target.closest('[data-day]');
  if(d&&!VIEW){
    const k=d.dataset.day,on=!get(k); put(k,on);
    d.setAttribute('aria-pressed',on?'true':'false');
    const l=document.getElementById('todaylab'); if(l&&d.id==='todaybtn') l.textContent=on?'Vandaag gedaan':'Vandaag afvinken';
    paint();
    if(d.id==='todaybtn'){const r=document.querySelector('.ringsvg'); if(r){const t=document.createElement('div'); t.innerHTML=ring(); r.replaceWith(t.firstChild)}}
    return;
  }
  if(e.target.closest('[data-welkom]')) return closeWelcome();
  const ob=e.target.closest('[data-onb]');
  if(ob&&!VIEW){const go=+ob.dataset.onb; if(go===2&&!get('me|regels')){const er=document.getElementById('onberr'); if(er) er.textContent='Vink eerst aan dat je de afspraken hebt gelezen.'; return} ONB=go; return route()}
  const st=e.target.closest('[data-start]'); if(st&&!VIEW) return startRun(st);
  const sa=e.target.closest('[data-sess]'); if(sa) return sessAction(sa);
  const a=e.target.closest('[data-act]'); if(a) return adminAction(a);
  const c=e.target.closest('[data-copy]'); if(c) return copyText(c);
  if(e.target.closest('#lo')||e.target.closest('[data-logout]')) return logout();
});
document.addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target;
  if(f.id==='loginform') doLogin(f);
  else if(f.id==='inviteform') doInvite(f);
  else if(f.id==='pwform') doPassword(f);
  else if(f.id==='addform') doAdd(f);
  else if(f.id==='sessform') saveSession(f);
  else if(f.id==='startform') changeStart(f);
});
async function changeStart(f){
  const err=document.getElementById('sterr'), v=document.getElementById('st-date').value; err.textContent='';
  if(!v){err.textContent='Kies eerst een datum.';return}
  try{const r=await api('PUT','/me/start',{date:v}); OWN['me|start']=r.start; await route()}catch(e){err.textContent=e.message}
}
async function startRun(b){
  b.disabled=true;
  try{const n=new Date(), iso=n.getFullYear()+'-'+pad2(n.getMonth()+1)+'-'+pad2(n.getDate()); const r=get('me|start')?await api('PUT','/me/start',{date:iso}):await api('POST','/me/start'); OWN['me|start']=r.start; location.hash==='#start'?route():(location.hash='#start')}
  catch(e){b.disabled=false; b.textContent=e.message}
}
document.addEventListener('change',async e=>{
  if(await mediaChange(e)) return;
  const u=e.target.closest&&e.target.closest('[data-unlock]'); if(!u) return;
  try{await api('PATCH','/admin/participants/'+u.dataset.unlock,{unlock_to:+u.value}); status('Opgeslagen')}catch(err){u.title=err.message}
});
function onField(e){
  const el=e.target; if(VIEW||!el.dataset||!el.dataset.k) return;
  if(el.type==='checkbox') put(el.dataset.k,el.checked);
  else if(el.type==='radio'){ if(el.checked) put(el.dataset.k,el.value) }
  else put(el.dataset.k,el.value.trim()===''?'':el.value);
  paint();
}
document.addEventListener('input',onField);
document.addEventListener('change',onField);

/* ---- terug in beeld: nieuwste gegevens ophalen ---- */
const same=(a,b)=>{const ka=Object.keys(a),kb=Object.keys(b);return ka.length===kb.length&&ka.every(k=>a[k]===b[k])};
let FPICK=0; // moment waarop een bestandskiezer openging: de pagina mag dan niet opnieuw tekenen
document.addEventListener('click',e=>{if(e.target.matches&&e.target.matches('input[type=file]')) FPICK=Date.now()},true);
document.addEventListener('visibilitychange',async()=>{
  if(document.visibilityState==='hidden'){flush(true);return}
  if(Date.now()-FPICK<300000) return;
  if(ME&&ME.role==='admin'&&location.hash==='#beheer'&&!document.activeElement.matches('input,textarea')){route();return}
  if(!ME||VIEW||Object.keys(pend.set).length||pend.unset.size||inflight) return;
  try{
    const p=await api('GET','/me/progress');
    ACCESS=p.access||ACCESS;
    if(!same(p.d||{},OWN)&&!document.activeElement.matches('input,textarea,select')){const y=scrollY; OWN=p.d||{}; await route(); scrollTo(0,y)}
  }catch(e){}
});
addEventListener('pagehide',()=>{flush(true)});

/* ---- laatste woord van elke kop in accentkleur, zoals in de presentaties ---- */
function decorate(){
  document.querySelectorAll('#app h1').forEach(el=>{
    if(el.children.length) return;
    const tx=el.textContent.trim(), i=tx.lastIndexOf(' '); if(i<0) return;
    el.textContent=''; el.append(tx.slice(0,i)+' ');
    const s=document.createElement('span'); s.className='hl'; s.textContent=tx.slice(i+1); el.append(s);
  });
}
new MutationObserver(decorate).observe(document.getElementById('app'),{childList:true,subtree:true});

/* ---- start ---- */
(async function boot(){
  try{ME=await api('GET','/auth/me')}catch(e){ME=null}
  if(ME){try{await loadOwn()}catch(e){}}
  route();
})();
