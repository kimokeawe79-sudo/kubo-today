
(function(){
"use strict";
const KK=document.getElementById("kkapp");
const isApp=()=>document.documentElement.classList.contains("kk-app");
function kkRangeFor(x,W){W=W||st.when;
  const T=Math.floor(regionNow(x)/1440);
  if(W==='date'&&st.dateIdx!=null)return [st.dateIdx,st.dateIdx];
  if(W==='today'||W==='tonight')return [T,T];
  if(W==='week')return [T,T+6];
  if(W==='month')return [T,T+89];
  if(W==='year')return [T,T+364];
  if(W==='weekend'){const w=wday(T);const sat=w===0?T-1:T+(6-w);return [Math.max(sat,T),sat+1];}
  return null;
}
function kkBaseMatch(x,W){W=W||st.when;
  if(expired(x))return false;
  if(st.saved)return SAVED.has(x.id)&&(!x.adult||st.ageOk);
  if(!inRegion(x))return false;
  if(st.entry==='free'&&x.f!==1)return false;
  if(st.entry==='paid'&&x.f!==0)return false;
  if(st.q){const h=(x.n+' '+(x.v||'')+' '+(x.a||'')+' '+x.c+' '+(x.g||'')+' '+(x.nj||'')+' '+(x.vj||'')+' '+(typeof L==='function'?L(x.c)+' '+(x.g?L(x.g):''):'')).toLowerCase();if(!h.includes(st.q))return false;}
  const w=kkRangeFor(x,W);
  if(w&&!hitsRange(x,w))return false;
  return true;
}

/* ===== Phone app layer ===== */
const PREF=['Hip-Hop/Rap','R&B/Soul','Reggae/Island'];
const isPref=x=>x.c==='Live Music'&&PREF.includes(x.g);
const rankEv=x=>(x.pick?-200:0)+(isPref(x)?-50+PREF.indexOf(x.g):(x.c==='Live Music'?-40:catRank(x.c)));
const sortEv=(a,b)=>a.oc-b.oc||rankEv(a)-rankEv(b)||a.n.localeCompare(b.n);
const ICO={
  heart:'<svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  x:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  arrow:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};
const catIcon=c=>'ic-c-'+(CICON[c]||'community');
const dateLabel=x=>{const d=idxDate(x.oc);return WD[d.getDay()].slice(0,3)+' '+fmt(d);};
function whenLine(x,withDate){
  const p=[];
  if(x.ongoing){p.push(x.lab||'Weekly');if(x.t)p.push(x.t);return p.join(' · ');}
  if(withDate)p.push(dateLabel(x));
  const sp=spanText(x);
  if(x.t)p.push(x.t);else if(sp)p.push(sp);
  return p.join(' · ');
}
function tagsHtml(x,full){
  const _ag=x.age||(x.adult?(x.r==='jp'?20:(x.r==='es'||x.r==='de'||x.r==='nl'||x.r==='uk'||x.r==='tw'||x.r==='mx'||x.r==='pa'||x.r==='nz'||x.r==='th'||x.r==='vn'||x.r==='idn'||x.r==='au'||x.r==='cr'||x.r==='col'||x.r==='za'||x.r==='sp'||x.r==='be'||x.r==='fr'||x.r==='it'||x.r==='pt')?18:21):0);const age=_ag?'<span class="tag age">'+_ag+'+</span>':'';
  return (x.pick?'<span class="badge">KUBO Pick</span>':'')
   +(x.g&&x.c==='Live Music'?`<span class="tag${isPref(x)?' pref':''}">${esc(x.g)}</span>`:`<span class="tag">${esc(x.c)}</span>`)
   +(full&&x.g&&x.c==='Live Music'?`<span class="tag">${esc(x.c)}</span>`:'')
   +(full||x.f===1?`<span class="tag${x.f===1?' free':' price'}">${esc(x.f===1?(x.p||'Free'):(x.p||'See event page'))}</span>`:'')
   +(x.np?'<span class="tag np">Benefit</span>':'')+age
   +(x.vf?(full?`<span class="tag vf">Verify: ${esc(x.vf)}</span>`:'<span class="tag vf">Verify</span>'):'');
}
function cardHtml(x,withDate){
  BY_ID[x.id]=x;const sv=SAVED.has(x.id);
  return `<article class="card"><button type="button" class="card-main" data-open="${esc(x.id)}">${thumbHtml(x)}<span class="txt"><span class="when">${esc(whenLine(x,withDate))}</span><span class="ttl">${esc(NM(x))}</span><span class="where">${esc(VN(x)||'')}</span><span class="tags">${tagsHtml(x,false)}</span></span></button><button type="button" class="heart" data-save="${esc(x.id)}" aria-pressed="${sv}" aria-label="${sv?'Remove from saved':'Save'} ${esc(NM(x))}">${ICO.heart}</button></article>`;
}
function emptyHtml(){
  const none=!EV.some(inRegion);
  if(none&&st.r==='la')return '<div class="empty"><b>Los Angeles is loading in</b>The first L.A. listings arrive with the next automatic refresh. Check back soon.</div>';
  if(none&&st.r==='adult')return '<div class="empty"><b>'+kkAgeLit()+'+ listings are on the way</b>'+kkAgeLit()+'-and-over concerts and nightclubs arrive with the next automatic refresh.</div>';
  return '<div class="empty"><b>Nothing matches yet</b>Try a wider date range, another area, or clear the filters.<button type="button" class="btn ghost sm" data-reset>Clear filters</button></div>';
}
function dayList(list,withDate){
  const dated=list.filter(x=>!x.ongoing),ong=list.filter(x=>x.ongoing);
  const groups={};
  dated.forEach(x=>{const d=idxDate(x.oc);(groups[key(d)]=groups[key(d)]||[]).push(x);});
  let html='';
  Object.keys(groups).sort().forEach(k=>{
    const d=D(k);groups[k].sort((a,b)=>rankEv(a)-rankEv(b)||a.n.localeCompare(b.n));
    html+=`<section class="day"><h3>${WD[d.getDay()]}, ${fmt(d)}${+d===+today?' · <em>Today</em>':''}</h3>${groups[k].map(x=>cardHtml(x,false)).join('')}</section>`;
  });
  if(ong.length){
    ong.sort((a,b)=>rankEv(a)-rankEv(b)||a.n.localeCompare(b.n));
    html+=`<section class="day"><h3>Weekly and ongoing</h3>${ong.map(x=>cardHtml(x,false)).join('')}</section>`;
  }
  return html;
}

/* ----- views ----- */
st.view='discover';st.sheet=null;
const adultBlocked=()=>st.r==='adult'&&!st.ageOk;
function liveEv(){return EV.filter(x=>!expired(x));}
function pickDate(x){if(x.lab)return x.lab;const d=idxDate(x.oc);return isJA()?`${d.getMonth()+1}月${d.getDate()}日（${wdL(d)}）`:isES()?`${wdL(d)} ${fmtL(d)}`:d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});}
function pickList(){
  const live=liveEv();if(!live.length)return [];
  const T0=Math.min(...live.map(x=>x.oc));
  const fav=x=>!!(window.kkFav&&kkFav(x));const hasT=false;/*KK-PICKS: picks are not tied to the profile*/
  const sc=x=>!!x.kpick*16+!!x.pick*4+(hasT?fav(x)*5:isPref(x)*2+(typeof isPrefEv==='function'?isPrefEv(x):0))+(x.c==='Live Music')+(x.rt||0)/10;
  if(st.r==='adult')return live.filter(x=>inRegion(x)&&(x.pick||x.top)&&x.adult&&(!st.adultReg||x.r===st.adultReg)).sort((a,b)=>{return (!!b.kpick-!!a.kpick)||((a.top||9)-(b.top||9))||(sc(b)-sc(a))||String(a.a).localeCompare(b.a);}).slice(0,10);
  const pe=x=>typeof isPrefEv==='function'?isPrefEv(x):isPref(x);
  return live.filter(x=>inRegion(x)&&!(typeof NOPICK!=='undefined'&&NOPICK.includes(x.g))&&(!/Arts & Exhibits|Museum/.test(x.c)||x._aq)&&x.pick)
    .sort((a,b)=>(sc(b)-sc(a))||a.oc-b.oc)
    .filter((x,i,arr)=>x.kpick||x.ongoing||arr.findIndex(y=>y.oc===x.oc)===i||arr.length<8).slice(0,8);
}
function renderDiscover(){
  const el=$('v-discover');
  const picks=st.r==='adult'&&!st.ageOk?[]:pickList();
  let tonight=EV.filter(x=>kkBaseMatch(x,'today')).sort(sortEv),tLabel='Today';
  if(!tonight.length){tonight=EV.filter(x=>kkBaseMatch(x,'week')).sort(sortEv);tLabel='Coming up this week';}
  const month=EV.filter(x=>kkBaseMatch(x,'month'));
  const cc={};month.forEach(x=>{cc[x.c]=(cc[x.c]||0)+1;});
  const cats=Object.keys(cc).sort((a,b)=>catRank(a)-catRank(b)||a.localeCompare(b));
  const name=st.r==='adult'?(st.country==='jp'?'20+':(st.country==='es'||st.country==='de'||st.country==='nl'||st.country==='uk'||st.country==='tw'||st.country==='mx'||st.country==='pa'||st.country==='nz'||st.country==='th'||st.country==='vn'||st.country==='idn'||st.country==='au'||st.country==='cr'||st.country==='col'||st.country==='za'||st.country==='sp'||st.country==='be'||st.country==='fr'||st.country==='it'||st.country==='pt')?'18+':'21+'):L(REGION_NAME[st.r]);
  let h='';
  if(picks.length)h+=`<div class="sec"><div class="sec-h"><h2>KUBO Picks</h2></div><div class="pickrow bleed">${picks.map(x=>{BY_ID[x.id]=x;return `<button type="button" class="pick" data-open="${esc(x.id)}"><span class="badge">${x.top?esc(L('Top'))+' #'+x.top:'KUBO Pick'}</span><b>${esc(NM(x))}</b><span class="pk-when">${esc((x.ongoing&&x.a?L(x.a)+' · ':'')+pickDate(x))}</span>${x.t?`<span class="pk-time">${esc(x.t)}</span>`:''}<span class="pk-where">${esc(VN(x)||areaOf(x)||'')}</span></button>`;}).join('')}</div></div>`;
  const fy=window.kkKorner&&st.r!=='adult'?kkKorner.forYou(6):[];
  if(fy.length)h+=`<div class="sec"><div class="sec-h"><h2>For you</h2></div><div class="pickrow bleed">${fy.map(x=>{BY_ID[x.id]=x;return `<button type="button" class="pick kq-fypick" data-open="${esc(x.id)}"><span class="badge">For you</span><b>${esc(NM(x))}</b><span class="pk-when">${esc(pickDate(x))}</span>${x.t?`<span class="pk-time">${esc(x.t)}</span>`:''}<span class="pk-where">${esc(VN(x)||'')}</span></button>`;}).join('')}</div></div>`;
  h+=`<div class="sec"><div class="sec-h"><h2>${tLabel}</h2><button type="button" class="link" data-seeall="${tLabel==='Today'?'today':'week'}">See all</button></div>${tonight.length?tonight.slice(0,5).map(x=>cardHtml(x,tLabel!=='Today')).join(''):emptyHtml()}</div>`;
  h+=`<div class="sec"><button type="button" class="promo" data-tab="weekend"><span><b>${esc(name)} weekend roundup</b><span>The top events this weekend, ready to copy and send.</span></span>${ICO.arrow}</button></div>`;
  if(cats.length)h+=`<div class="sec"><div class="sec-h"><h2>Browse by type</h2></div><div class="tiles">${cats.map(c=>`<button type="button" class="tile" data-gocat="${esc(c)}"><span class="thumb ci ${catIcon(c)}" aria-hidden="true"></span><b>${esc(c)}</b><small>${cc[c]}</small></button>`).join('')}</div></div>`;
  el.innerHTML=h;
}
function activeFilters(){
  const a=[];
  if(st.area!=='all')a.push(['area',(st.r==='hi'?'Island: ':'Area: ')+st.area]);
  if(st.cat!=='all')a.push(['cat',st.cat]);
  if(st.genre!=='all')a.push(['genre',st.genre]);
  if(st.entry!=='all')a.push(['entry',st.entry==='free'?'Free':'Tickets']);
  return a;
}
function renderEvents(){
  $('evWhen').innerHTML=WHEN.map(([v,l])=>`<button type="button" class="chip" data-w="${v}" aria-pressed="${v===st.when}">${l}</button>`).join('');
  try{$('evRows').innerHTML=rowsHtml();}catch(e){}
  const af=activeFilters();
  $('evActive').hidden=!af.length;
  $('evActive').innerHTML=af.map(([k,l])=>`<button type="button" class="chip rm" data-rm="${k}" aria-label="Remove filter ${esc(l)}">${esc(l)} ${ICO.x}</button>`).join('');
  const fc=$('fcount');fc.hidden=!af.length;fc.textContent=af.length;
  const hits=EV.filter(x=>match(x));
  let html='';
  if(st.group==='near'&&window.kkKorner){html=kkKorner.nearHtml(hits,x=>cardHtml(x,true),'h3');}
  else if(st.group==='area'){
    const g={};hits.forEach(x=>{const a=areaOf(x);(g[a]=g[a]||[]).push(x);});
    Object.keys(g).sort((a,b)=>g[b].length-g[a].length).forEach(a=>{
      const list=g[a].slice().sort(sortEv);
      html+=`<section class="day"><h3>${esc(areaLabel(a))} · ${list.length}</h3>${list.map(x=>cardHtml(x,true)).join('')}</section>`;
    });
  } else html=dayList(hits);
  $('evList').innerHTML=hits.length?html:emptyHtml();
  $('evCount').textContent=hits.length+(hits.length===1?' event':' events');
}
function weekendRange(T){const w=wday(T);let fri=w===0?T-2:(w===6?T-1:T+(5-w));return [Math.max(fri,T),fri+2];}
let ROUND_TEXT='';
function renderWeekend(){
  const pool=EV.filter(x=>!expired(x)&&(st.r==='adult'?isAdult(x)&&countryOf(x)===st.country&&/^(Live Music|Nightlife)$/.test(x.c):x.r===st.r&&!x.adult)&&!x.dow);
  const sel=pool.filter(x=>{const T=Math.floor(regionNow(x)/1440);return hitsRange(x,weekendRange(T));})
    .sort((a,b)=>rankEv(a)-rankEv(b)||a.oc-b.oc).slice(0,12).sort((a,b)=>a.oc-b.oc||rankEv(a)-rankEv(b));
  const name=st.r==='adult'?(st.country==='jp'?'20+':(st.country==='es'||st.country==='de'||st.country==='nl'||st.country==='uk'||st.country==='tw'||st.country==='mx'||st.country==='pa'||st.country==='nz'||st.country==='th'||st.country==='vn'||st.country==='idn'||st.country==='au'||st.country==='cr'||st.country==='col'||st.country==='za'||st.country==='sp'||st.country==='be'||st.country==='fr'||st.country==='it'||st.country==='pt')?'18+':'21+'):L(REGION_NAME[st.r]);
  const el=$('v-weekend');
  if(!sel.length){ROUND_TEXT='';el.innerHTML=`<div class="round"><h2>${esc(name)} weekend roundup</h2><p>No weekend events found yet. Check back after the next refresh.</p></div>`;return;}
  const first=idxDate(sel[0].oc),last=idxDate(sel[sel.length-1].oc);
  const title=`${name} weekend roundup · ${fmt(first)}${+first!==+last?' – '+fmt(last):''}`;
  const lines=sel.map(x=>{const d=idxDate(x.oc);return `${WD[d.getDay()].slice(0,3)} ${fmt(d)} · ${x.n} · ${x.v||''}${x.tix?' · Tickets: '+x.tix:(x.u?' · '+x.u:'')}`;});
  ROUND_TEXT=`KUBO: ${title}\n\n`+lines.join('\n')+`\n\nEvery listing, ticket link and more at KUBO.`;
  el.innerHTML=`<div class="round"><h2>${esc(title)}</h2><p>The ${sel.length} top events this weekend, KUBO Picks and R&amp;B, hip-hop and reggae first. Copy it for Instagram, a group chat or a newsletter.</p><button type="button" class="btn" data-copyround>Copy roundup</button></div>${sel.map(x=>cardHtml(x,true)).join('')}`;
}
function renderSaved(){
  const list=EV.filter(x=>SAVED.has(x.id)&&!expired(x)&&(!x.adult||st.ageOk)).sort(sortEv);
  $('v-saved').innerHTML=(window.kkKorner?`<div id="kqAppPanel">${kkKorner.panelHtml()}</div>`:'')+(list.length
    ?`<div class="sec-h"><h2>Saved</h2><span class="cap">${list.length} ${list.length===1?'event':'events'}</span></div>${list.map(x=>cardHtml(x,true)).join('')}`
    :'<div class="empty"><b>Nothing saved yet</b>Tap the heart on any event to keep it here. Saved events stay on this phone and drop off when they end.</div>');
}
function renderGate(){
  const g=$('kk-gate'),need=adultBlocked();
  g.hidden=!need;
  const A=st.country==='jp'?20:(st.country==='es'||st.country==='de'||st.country==='nl'||st.country==='uk'||st.country==='tw'||st.country==='mx'||st.country==='pa'||st.country==='nz'||st.country==='th'||st.country==='vn'||st.country==='idn'||st.country==='au'||st.country==='cr'||st.country==='col'||st.country==='za'||st.country==='sp'||st.country==='be'||st.country==='fr'||st.country==='it'||st.country==='pt')?18:21;if(need)g.innerHTML='<div class="gate"><h2>'+A+' and over only</h2><p>'+(st.country==='de'?'Germany’s legal age for drinking and adult venues is 18. This section lists 18+ concerts and nightclubs in Germany.':st.country==='pt'?(st.lang==='pt'?'A idade legal para beber e entrar em locais para adultos em Portugal é 18 anos. Esta secção reúne concertos e discotecas 18+ em Lisboa, no Porto e no Algarve.':'Portugal’s legal age for drinking and entering adult venues is 18. This section lists 18+ concerts and nightclubs in Lisbon, Porto and the Algarve.'):st.country==='uk'?'The UK’s legal age for drinking in bars and entering adult venues is 18. This section lists 18+ concerts and nightclubs across England, Scotland, Wales and Northern Ireland.':st.country==='nl'?'The Netherlands’ legal age for drinking and adult venues is 18. This section lists 18+ concerts and nightclubs in the Netherlands.':st.country==='es'?'Spain’s legal age for drinking and adult venues is 18 (some clubs set 21). This section lists 18+ concerts and nightclubs in Spain.':st.country==='jp'?'Japan’s legal age for drinking and adult venues is 20. This section lists concerts and nightclubs limited to guests 20 and older.':'This section lists concerts and nightclubs limited to guests '+A+' and older.')+'</p><button type="button" class="btn" data-age="yes">I am '+A+' or older</button><button type="button" class="btn ghost" data-age="no">Take me back</button></div>';
}
const VIEWS=['discover','events','weekend','saved'];
function render(){
  st.when=kkWhen(st.when);
  refreshOcc();
  document.documentElement.dataset.region=st.r;
  $('regionName').textContent=st.r==='adult'?(st.country==='de'?L('18+ Adults')+' · '+L('Germany'):st.country==='nl'?L('18+ Adults')+' · '+L('Netherlands'):st.country==='uk'?L('18+ Adults')+' · '+L('United Kingdom'):st.country==='pt'?L('18+ Adults')+' · '+L('Portugal'):st.country==='es'?(isES()?'Adultos 18+':'18+ Spain'):st.country==='jp'?(isJA()?'20歳以上':'20+ Japan'):(st.country==='us'||st.country==='pr'?(st.adultReg?'21+ · '+REGION_NAME[st.adultReg]:'21+ Adults'):L(kkAgeLit()+'+ Adults'))):(st.r==='jp'?(isJA()?'日本':'Japan'):st.r==='es'?(isES()?'España':'Spain'):st.r==='de'?L('Germany'):st.r==='nl'?L('Netherlands'):st.r==='nz'?L('New Zealand'):st.r==='th'?L('Thailand'):st.r==='vn'?L('Vietnam'):st.r==='idn'?L('Indonesia'):st.r==='au'?L('Australia'):st.r==='cr'?L('Costa Rica'):st.r==='col'?L('Colombia'):st.r==='za'?L('South Africa'):st.r==='sp'?L('South Pacific'):st.r==='be'?L('Belgium'):st.r==='fr'?L('France'):st.r==='it'?L('Italy'):st.r==='mx'?L('Mexico'):st.r==='pa'?L('Panama'):st.r==='pr'?L('Puerto Rico'):st.r==='tw'?L('Taiwan'):st.r==='uk'?L('United Kingdom'):st.r==='pt'?L('Portugal'):REGION_NAME[st.r]);
  document.documentElement.lang=st.lang||'en';/*KK-LANGFIX: all 9 languages (was en for de/pt/nl/fr/zh; the 60s refresh tick left <html lang> wrong)*/
  const lb=$('langBtn');if(lb&&window.kkLangBtnPaint)kkLangBtnPaint(lb);/*KK-FX3*/
  renderGate();
  const blocked=adultBlocked();
  VIEWS.forEach(v=>{$('v-'+v).hidden=blocked&&v!=='saved'||v!==st.view;});
  document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===st.view));
  const sc=$('savedCnt'),n=EV.filter(x=>SAVED.has(x.id)&&!expired(x)&&(!x.adult||st.ageOk)).length;
  sc.hidden=!n;sc.textContent=n;
  if(st.view==='discover'&&!blocked)renderDiscover();
  if(st.view==='events'&&!blocked)renderEvents();
  if(st.view==='weekend'&&!blocked)renderWeekend();
  if(st.view==='saved')renderSaved();
  if(st.sheet)renderSheet();
}
function setView(v,keep){
  st.view=v;if(!keep)window.scrollTo(0,0);render();
}

/* ----- sheets ----- */
let lastFocus=null;
function closeSheet(){
  if(!st.sheet)return;st.sheet=null;
  $('sheet').hidden=true;$('scrim').hidden=true;document.documentElement.classList.remove('lock');
  if(lastFocus&&lastFocus.isConnected)lastFocus.focus();
}
function openSheet(s){
  lastFocus=document.activeElement;st.sheet=s;
  $('sheet').hidden=false;$('scrim').hidden=false;document.documentElement.classList.add('lock');
  renderSheet(true);
}
const fchip=(attr,val,label,n,on)=>`<button type="button" class="fchip" data-${attr}="${esc(val)}" aria-pressed="${on}">${esc(label)}${n!=null?`<span class="n">${n}</span>`:''}</button>`;
function detailHtml(x){
  const u=safeUrl(x.u),tix=safeUrl(x.tix),d=idxDate(x.oc);
  const sv=SAVED.has(x.id);
  const when=x.ongoing?`${x.lab||'Weekly'}${x.t?' · '+x.t:''}`:`${WD[d.getDay()]}, ${fmt(d)}${x.t?' · '+x.t:''}${spanText(x)&&x.t?'':''}`;
  const span=!x.ongoing&&+x.sd!==+x.ed?`<span class="tag">${esc(spanText(x))}</span>`:'';
  return `<div class="sh-head"><span class="cap">Event</span><button type="button" class="x" data-close aria-label="Close">${ICO.x}</button></div>
  <div class="sh-body">
    <div class="d-top">${thumbHtml(x)}<div style="min-width:0"><div class="when" style="white-space:normal">${esc(when)}</div><h2 id="shTitle">${esc(NM(x))}</h2><div class="where" style="white-space:normal">${esc(VN(x)||'')}${x.a?' · '+esc(areaOf(x)):''}</div></div></div>
    <div class="tags" style="margin:0">${tagsHtml(x,true)}${span}</div>
    ${x.nt?`<p class="note">${esc(x.nt)}</p>`:''}
    ${tix?`<a class="btn" href="${esc(tix)}" target="_blank" rel="noopener">Buy tickets</a>`:''}
    ${u?`<a class="btn ${tix?'ghost':''}" href="${esc(u)}" target="_blank" rel="noopener">Event page${x.src?' · '+esc(x.src):''}</a>`:''}
    <div class="grid2">
      <button type="button" class="btn ghost sm" data-save="${esc(x.id)}" aria-pressed="${sv}">${sv?'♥ Saved':'♡ Save'}</button>
      <button type="button" class="btn ghost sm" data-share="${esc(x.id)}">Share</button>
      <a class="btn ghost sm" href="${esc(gcalUrl(x))}" target="_blank" rel="noopener">Google Calendar</a>
      <a class="btn ghost sm" href="${esc(outlookUrl(x))}" target="_blank" rel="noopener">Outlook</a>
      <button type="button" class="btn ghost sm wide" data-ics="${esc(x.id)}">Apple Calendar (.ics)</button>
      ${x.c==='Live Music'?`<a class="btn ghost sm spot wide" href="https://open.spotify.com/search/${encodeURIComponent(headliner(x.n))}" target="_blank" rel="noopener">▶ Listen on Spotify</a>`:''}
    </div>
  </div>`;
}
const JP_PREF={'Tokyo':'Tokyo','Yokohama':'Kanagawa','Kyoto':'Kyoto','Osaka':'Osaka','Kobe':'Hyōgo','Nara':'Nara','Nagoya':'Aichi','Kanazawa':'Ishikawa','Hiroshima':'Hiroshima','Fukuoka':'Fukuoka','Okinawa':'Okinawa','Sapporo & Hokkaido':'Hokkaido','Sendai':'Miyagi','Nikko':'Tochigi'};
function areaLabel(a){if(st.country==='jp'&&JP_PREF[a]&&JP_PREF[a]!==a&&!a.includes(JP_PREF[a]))return a+' · '+JP_PREF[a];return a;}
/* visible filter rows on the Events screen, same as the web view: Sort, City/Area, Type, Genre (each scrolls sideways) */
function rowsHtml(){
  const pool=EV.filter(x=>kkBaseMatch(x));
  const ac={};pool.forEach(x=>{const a=areaOf(x);if(a)ac[a]=(ac[a]||0)+1;});
  const areas=Object.keys(ac).sort((a,b)=>ac[b]-ac[a]);if(st.area!=='all'&&!ac[st.area])areas.push(st.area);
  const cp=pool.filter(x=>st.area==='all'||areaOf(x)===st.area);
  const cc={};cp.forEach(x=>{cc[x.c]=(cc[x.c]||0)+1;});
  const cats=Object.keys(cc).sort((a,b)=>catRank(a)-catRank(b)||a.localeCompare(b));if(st.cat!=='all'&&!cc[st.cat])cats.push(st.cat);
  const showG=(st.cat==='all'||st.cat==='Live Music');
  const gc={};if(showG)cp.forEach(x=>{if(x.c==='Live Music'&&x.g)gc[x.g]=(gc[x.g]||0)+1;});
  const gs=Object.keys(gc).sort((a,b)=>{const pa=PREF.indexOf(a),pb=PREF.indexOf(b);if(pa>=0||pb>=0)return (pa<0?9:pa)-(pb<0?9:pb);return gc[b]-gc[a];});
  const aw=st.r==='hi'?'Island':(st.r==='jp'||st.r==='es'||st.r==='de'||st.r==='nl'||st.r==='uk'||st.r==='tw'||st.r==='mx'||st.r==='pa'||st.r==='pr'||st.r==='nz'||st.r==='th'||st.r==='vn'||st.r==='idn'||st.r==='au'||st.r==='cr'||st.r==='col'||st.r==='za'||st.r==='sp'||st.r==='be'||st.r==='fr'||st.r==='it'||st.r==='pt'?L('City'):(st.r==='adult'?'Region':'City'));
  const c=(attr,v,l,n,on)=>`<button type="button" class="chip" data-${attr}="${esc(v)}" aria-pressed="${on}">${esc(l)}${n!=null?` <span class="cn">${n}</span>`:''}</button>`;
  const row=(lab,inner)=>`<div class="frow2"><span class="flab">${lab}</span><div class="chips">${inner}</div></div>`;
  let h='';
  h+=row(L('Sort'),c('fgrp','date',L('By date'),null,st.group==='date')+c('fgrp','area',st.r==='hi'?'By island':(st.r==='jp'||st.r==='es'||st.r==='de'||st.r==='nl'||st.r==='uk'||st.r==='tw'||st.r==='mx'||st.r==='pa'||st.r==='pr'||st.r==='nz'||st.r==='th'||st.r==='vn'||st.r==='idn'||st.r==='au'||st.r==='cr'||st.r==='col'||st.r==='za'||st.r==='sp'||st.r==='be'||st.r==='fr'||st.r==='it'||st.r==='pt'?L('By city'):'By area'),null,st.group==='area')+c('fgrp','near','Near me',null,st.group==='near'));
  h+=row(L('Entry'),[['all','All'],['free','Free'],['paid','Tickets']].map(([v,l])=>c('fe',v,L(l),null,st.entry===v)).join(''));
  if(areas.length>1)h+=row(aw,c('fa','all',L('All'),pool.length,st.area==='all')+areas.map(a=>c('fa',a,L(areaLabel(a)),ac[a]||0,a===st.area)).join(''));
  if(cats.length)h+=row(L('Type'),c('fc','all',L('All types'),cp.length,st.cat==='all')+cats.map(k=>c('fc',k,L(k),cc[k]||0,k===st.cat)).join(''));
  if(gs.length)h+=row(L('Genre'),c('fg','all',L('All genres'),null,st.genre==='all')+gs.map(g=>c('fg',g,L(g),gc[g]||0,g===st.genre)).join(''));
  return h;
}
function filtersHtml(){
  const pool=EV.filter(x=>kkBaseMatch(x));
  const ac={};pool.forEach(x=>{const a=areaOf(x);ac[a]=(ac[a]||0)+1;});
  const areas=Object.keys(ac).sort((a,b)=>ac[b]-ac[a]);
  if(st.area!=='all'&&!ac[st.area])areas.push(st.area);
  const cp=pool.filter(x=>st.area==='all'||areaOf(x)===st.area);
  const cc={};cp.forEach(x=>{cc[x.c]=(cc[x.c]||0)+1;});
  const cats=Object.keys(cc).sort((a,b)=>catRank(a)-catRank(b)||a.localeCompare(b));
  if(st.cat!=='all'&&!cc[st.cat])cats.push(st.cat);
  const showG=(st.cat==='all'||st.cat==='Live Music');
  if(!showG&&st.genre!=='all')st.genre='all';
  let gs=[];const gc={};
  if(showG){cp.forEach(x=>{if(x.c==='Live Music'&&x.g)gc[x.g]=(gc[x.g]||0)+1;});
    gs=Object.keys(gc).sort((a,b)=>{const pa=PREF.indexOf(a),pb=PREF.indexOf(b);if(pa>=0||pb>=0)return (pa<0?9:pa)-(pb<0?9:pb);return gc[b]-gc[a];});
    if(st.genre!=='all'&&!gc[st.genre])gs.push(st.genre);}
  const n=EV.filter(x=>match(x)).length;
  const areaWord=st.r==='hi'?'Island':(st.r==='adult'?'Region':'Area');
  return `<div class="sh-head"><h2 id="shTitle">Filters</h2><button type="button" class="x" data-close aria-label="Close">${ICO.x}</button></div>
  <div class="sh-body">
    <p class="sh-sec">Entry</p>
    <div class="seg2" role="group" aria-label="Entry">${[['all','All'],['free','Free'],['paid','Tickets']].map(([v,l])=>`<button type="button" data-fe="${v}" aria-pressed="${st.entry===v}">${l}</button>`).join('')}</div>
    <p class="sh-sec">Group by</p>
    <div class="seg2" role="group" aria-label="Group by">${[['date','Date'],['area',st.r==='hi'?'Island':(st.r==='adult'?'Region':'Area')]].map(([v,l])=>`<button type="button" data-fgrp="${v}" aria-pressed="${st.group===v}">${l}</button>`).join('')}</div>
    <p class="sh-sec">${areaWord}</p>
    <div class="fchips">${fchip('fa','all',st.r==='hi'?'All islands':'All',pool.length,st.area==='all')}${areas.map(a=>fchip('fa',a,a,ac[a]||0,a===st.area)).join('')}</div>
    <p class="sh-sec">Type</p>
    <div class="fchips">${fchip('fc','all','All types',cp.length,st.cat==='all')}${cats.map(c=>fchip('fc',c,c,cc[c]||0,c===st.cat)).join('')}</div>
    ${showG?`<p class="sh-sec">Genre</p><div class="fchips">${fchip('fg','all','All genres',null,st.genre==='all')}${gs.map(g=>fchip('fg',g,g,gc[g]||0,g===st.genre)).join('')}</div>`:''}
  </div>
  <div class="sh-foot"><button type="button" class="btn ghost" data-reset>Reset</button><button type="button" class="btn" data-close>Show ${n} ${n===1?'event':'events'}</button></div>`;
}
function regionsHtml(){
  const cnt={};liveEv().forEach(x=>{const k=x.r==='jp'||x.r==='es'||x.r==='de'||x.r==='nl'||x.r==='uk'||x.r==='tw'||x.r==='mx'||x.r==='pa'||x.r==='pr'||x.r==='nz'||x.r==='th'||x.r==='vn'||x.r==='idn'||x.r==='au'||x.r==='cr'||x.r==='col'||x.r==='za'||x.r==='sp'||x.r==='be'||x.r==='fr'||x.r==='it'||x.r==='pt'?x.r:(x.adult||x.age>=21?null:x.r);if(k)cnt[k]=(cnt[k]||0)+1;});try{if(window.__kkRG&&__kkRG.fillCounts){var _u={},_a={};__kkRG.fillCounts(_u,'u');__kkRG.fillCounts(_a,'a');REGIONS.forEach(function(r){if(__kkRG.loaded[r])return;var n=countryOf({r:r})==='us'?_u[r]:_a[r];if(n)cnt[r]=n;else delete cnt[r];});}}catch(e){}/*KK-RG*/
  const adultN=(window.__kkRG&&__kkRG.adultN?__kkRG.adultN('us',liveEv().filter(x=>isAdult(x)&&countryOf(x)==='us'&&/^(Live Music|Nightlife)$/.test(x.c)).length):liveEv().filter(x=>isAdult(x)&&countryOf(x)==='us'&&/^(Live Music|Nightlife)$/.test(x.c)).length);
  return `<div class="sh-head"><h2 id="shTitle">Choose your location</h2><button type="button" class="x" data-close aria-label="Close">${ICO.x}</button></div>
  <div class="sh-body">${kxFeatH()}${REGIONS.map((r,i)=>(i===KX_FEAT.length?kxMoreH():'')+`<div class="rwrap${KX_FEAT.includes(r)?' kx-feat-r':''}"><button type="button" class="rrow" data-pickreg="${r}" aria-pressed="${st.r===r||(st.r==='adult'&&st.adultReg===r)}">${r==='jp'?'日本 Japan':r==='pt'?'Portugal Portuguese Lisboa Porto Algarve Madeira Açores':r==='es'?'España Spain':r==='de'?'Deutschland Germany':r==='nl'?'Nederland Netherlands':r==='uk'?'United Kingdom UK Britain England Scotland Wales':r==='tw'?'台灣 Taiwan 臺灣 Taipei 台北 Kaohsiung 高雄 Taichung 台中 Tainan 台南':r==='be'?'Belgium België Belgique Brussels Bruxelles Antwerp Antwerpen Ghent Gent Bruges Brugge Liège Luik Leuven':r==='fr'?'France Paris Lyon Marseille Nice Bordeaux Toulouse Lille Strasbourg Nantes':r==='it'?'Italy Italia Rome Roma Milan Milano Turin Torino Florence Firenze Venice Venezia Bologna Naples Napoli Palermo':r==='th'?'ประเทศไทย Thailand Bangkok กรุงเทพ Phuket Chiang Mai Pattaya Koh Phangan Koh Samui Hua Hin Krabi Khon Kaen':r==='vn'?'Việt Nam Vietnam Ho Chi Minh City Saigon Hanoi Hà Nội Da Nang Hoi An Nha Trang Da Lat Phu Quoc':r==='idn'?'Indonesia Bali Canggu Seminyak Ubud Uluwatu Kuta Denpasar Jakarta Bandung Yogyakarta Surabaya Lombok':r==='au'?'Australia Sydney Melbourne Brisbane Perth Adelaide Gold Coast Sunshine Coast Byron Bay Newcastle Canberra Hobart Darwin Cairns':r==='cr'?'Costa Rica San José Guanacaste Tamarindo Nosara Santa Teresa Jacó Puerto Viejo Quepos':r==='col'?'Colombia Bogotá Medellín Cali Cartagena Barranquilla Santa Marta Pereira Bucaramanga':r==='za'?'South Africa Cape Town Johannesburg Durban Pretoria Stellenbosch Gqeberha Port Elizabeth':r==='nz'?'New Zealand Aotearoa NZ Auckland Wellington Christchurch Queenstown Dunedin Rotorua':r==='sp'?'South Pacific Pacific Islands Fiji Samoa Tonga Tahiti French Polynesia Cook Islands Niue Vanuatu New Caledonia Papua New Guinea Solomon Islands American Samoa':r==='mx'?'México Mexico CDMX Ciudad de México Guadalajara Monterrey Tijuana Cancún':r==='pa'?'Panamá Panama Ciudad de Panamá Colón David Bocas del Toro':r==='pr'?'Puerto Rico San Juan Ponce Mayagüez Rincón Aguadilla Fajardo Borinquen':REGION_NAME[r]}<small>${cnt[r]||0} events</small></button>${window.kkGuides&&kkGuides.has(r)?`<button type="button" class="rfood" data-kkfoodreg="${r}">Food · Click for picks</button>`:''}</div>`).join('')}
  <button type="button" class="rrow adult" data-pickreg="adult" aria-pressed="${st.r==='adult'&&st.country==='us'}">21+ Adults · US<small>${adultN} events</small></button><button type="button" class="rrow adult" data-pickreg="de-adult" aria-pressed="${st.r==='adult'&&st.country==='de'}">18+ Adults · Germany<small>${(window.__kkRG&&__kkRG.adultN?__kkRG.adultN('de',liveEv().filter(x=>isAdult(x)&&countryOf(x)==='de'&&/^(Live Music|Nightlife)$/.test(x.c)).length):liveEv().filter(x=>isAdult(x)&&countryOf(x)==='de'&&/^(Live Music|Nightlife)$/.test(x.c)).length)} listings</small></button><button type="button" class="rrow adult" data-pickreg="uk-adult" aria-pressed="${st.r==='adult'&&st.country==='uk'}">18+ Adults · United Kingdom<small>${(window.__kkRG&&__kkRG.adultN?__kkRG.adultN('uk',liveEv().filter(x=>isAdult(x)&&countryOf(x)==='uk'&&/^(Live Music|Nightlife)$/.test(x.c)).length):liveEv().filter(x=>isAdult(x)&&countryOf(x)==='uk'&&/^(Live Music|Nightlife)$/.test(x.c)).length)} listings</small></button><button type="button" class="rrow adult" data-pickreg="nl-adult" aria-pressed="${st.r==='adult'&&st.country==='nl'}">18+ Adults · Netherlands<small>${(window.__kkRG&&__kkRG.adultN?__kkRG.adultN('nl',liveEv().filter(x=>isAdult(x)&&countryOf(x)==='nl'&&/^(Live Music|Nightlife)$/.test(x.c)).length):liveEv().filter(x=>isAdult(x)&&countryOf(x)==='nl'&&/^(Live Music|Nightlife)$/.test(x.c)).length)} listings</small></button><button type="button" class="rrow adult" data-pickreg="pt-adult" aria-pressed="${st.r==='adult'&&st.country==='pt'}">18+ Adults · Portugal<small>${(window.__kkRG&&__kkRG.adultN?__kkRG.adultN('pt',liveEv().filter(x=>isAdult(x)&&countryOf(x)==='pt'&&/^(Live Music|Nightlife)$/.test(x.c)).length):liveEv().filter(x=>isAdult(x)&&countryOf(x)==='pt'&&/^(Live Music|Nightlife)$/.test(x.c)).length)} listings</small></button><button type="button" class="rrow adult" data-pickreg="es-adult" aria-pressed="${st.r==='adult'&&st.country==='es'}">18+ Adults · Spain<small>${(window.__kkRG&&__kkRG.adultN?__kkRG.adultN('es',liveEv().filter(x=>isAdult(x)&&countryOf(x)==='es'&&/^(Live Music|Nightlife)$/.test(x.c)).length):liveEv().filter(x=>isAdult(x)&&countryOf(x)==='es'&&/^(Live Music|Nightlife)$/.test(x.c)).length)} listings</small></button><button type="button" class="rrow adult" data-pickreg="jp-adult" aria-pressed="${st.r==='adult'&&st.country==='jp'}">20+ Adults · Japan<small>${(window.__kkRG&&__kkRG.adultN?__kkRG.adultN('jp',liveEv().filter(x=>isAdult(x)&&countryOf(x)==='jp'&&/^(Live Music|Nightlife)$/.test(x.c)).length):liveEv().filter(x=>isAdult(x)&&countryOf(x)==='jp'&&/^(Live Music|Nightlife)$/.test(x.c)).length)} listings</small></button>
  <button type="button" class="rfood" data-kksuggest style="margin-top:6px">Suggest an event or restaurant</button>
  ${window.kkCanEdit?'<button type="button" class="rfood" data-kkreview>Review suggestions</button>':''}</div>`;
}
function renderSheet(focus){
  const s=st.sheet,el=$('sheet');if(!s)return;
  let html='';
  if(s.type==='detail'){const x=BY_ID[s.id];if(!x||expired(x)){closeSheet();return;}html=detailHtml(x);}
  else if(s.type==='filters')html=filtersHtml();
  else html=regionsHtml();
  const body=el.querySelector('.sh-body'),top=body?body.scrollTop:0;
  el.setAttribute('aria-labelledby','shTitle');
  el.innerHTML=html;
  const nb=el.querySelector('.sh-body');if(nb&&!focus)nb.scrollTop=top;
  if(focus){const c=el.querySelector('[data-close]');if(c)c.focus();}
}

/* ----- sharing ----- */
function toast(msg,text){
  const el=$('kk-toast');el.innerHTML=esc(msg)+(text?`<textarea readonly>${esc(text)}</textarea>`:'');el.hidden=false;
  if(text){const ta=el.querySelector('textarea');ta.focus();ta.select();}
  clearTimeout(toast.t);toast.t=setTimeout(()=>{el.hidden=true;},text?12000:2500);
}
async function copyText(text,okMsg){
  try{await navigator.clipboard.writeText(text);toast(okMsg);}catch(e){toast('Copy this text:',text);}
}
function shareText(x){
  const d=idxDate(x.oc);
  return `${x.n}\n${WD[d.getDay()]}, ${fmt(d)}${x.t?' · '+x.t:''}\n${x.v||''}\n${x.u||''}${x.tix?'\nTickets: '+x.tix:''}\nFound on KUBO`;
}

/* ----- events ----- */
function pickRegion(r){
  let jpA=false,esA=false,xA=null;if(r==='jp-adult'){r='adult';jpA=true;}if(r==='es-adult'){r='adult';esA=true;}if(r==='de-adult'||r==='nl-adult'||r==='uk-adult'||r==='pt-adult'){xA=r.slice(0,2);r='adult';}
  if(!jpA&&!esA&&!xA&&st.country==='us'&&r!=='jp'&&r!=='es'&&r!=='de'&&r!=='nl'&&r!=='uk'&&r!=='tw'&&r!=='mx'&&r!=='pa'&&r!=='pr'&&r!=='nz'&&r!=='th'&&r!=='vn'&&r!=='idn'&&r!=='au'&&r!=='cr'&&r!=='col'&&r!=='za'&&r!=='sp'&&r!=='be'&&r!=='fr'&&r!=='it'&&r!=='pt'&&window.kkAdultToggle&&(r==='adult'||st.r==='adult')&&kkAdultToggle(r)){st.entry='all';st.q='';$('kk-q').value='';closeSheet();window.scrollTo(0,0);render();return;}
  st.adultReg=null;
  st.r=r;st.area='all';st.cat='all';st.genre='all';st.entry='all';st.q='';$('kk-q').value='';
  if(r==='jp'||jpA)st.country='jp';else if(r==='es'||esA)st.country='es';else if(xA||r==='de'||r==='nl'||r==='uk'||r==='tw'||r==='mx'||r==='pa'||r==='pr'||r==='nz'||r==='th'||r==='vn'||r==='idn'||r==='au'||r==='cr'||r==='col'||r==='za'||r==='sp'||r==='be'||r==='fr'||r==='it'||r==='pt')st.country=xA||r;else st.country='us';
  st.group=(r==='hi'||r==='jp'||r==='es'||r==='de'||r==='nl'||r==='uk'||r==='tw'||r==='mx'||r==='pa'||r==='pr'||r==='nz'||r==='th'||r==='vn'||r==='idn'||r==='au'||r==='cr'||r==='col'||r==='za'||r==='sp'||r==='be'||r==='fr'||r==='it'||r==='pt')?'area':'date';
  try{history.replaceState(null,'','#'+(r==='adult'&&st.country!=='us'?st.country+'-adult':r));}catch(x){}
  closeSheet();window.scrollTo(0,0);render();
}
function resetFilters(){st.area='all';st.cat='all';st.genre='all';st.entry='all';st.q='';$('kk-q').value='';}
KK.addEventListener('click',async e=>{e.stopPropagation();
  const t=e.target;const q=s=>t.closest(s);
  let b;
  if(q('#scrim')||q('[data-close]')){closeSheet();return;}
  if(b=q('[data-tab]')){setView(b.dataset.tab);return;}
  if(q('#regionBtn')){openSheet({type:'regions'});return;}
  if(q('#langBtn')){if(window.kkLangCycle)kkLangCycle();render();if(st.sheet)renderSheet();return;}
  if(b=q("[data-kkfoodreg]")){const r=b.dataset.kkfoodreg;window.kkFoodOpen=window.kkFoodOpen||{};kkFoodOpen[r]=true;pickRegion(r);setView('discover');setTimeout(()=>{const h=document.getElementById('jgApp');if(h)h.scrollIntoView({block:'start'});},50);return;}
  if(b=q("[data-pickreg]")){pickRegion(b.dataset.pickreg);return;}
  if(q('#filterBtn')){openSheet({type:'filters'});return;}
  if(b=q('[data-age]')){
    if(b.dataset.age==='yes'){st.ageOk=true;try{localStorage.setItem('kk-21','yes');}catch(x){}render();}
    else pickRegion('bay');
    return;
  }
  if(b=q('[data-save]')){
    const id=b.dataset.save;if(SAVED.has(id))SAVED.delete(id);else SAVED.add(id);saveSaved();
    render();return;
  }
  if(b=q('[data-open]')){const x=BY_ID[b.dataset.open];if(x)openSheet({type:'detail',id:x.id});return;}
  if(b=q('[data-share]')){const x=BY_ID[b.dataset.share];if(x)copyText(shareText(x),'Event details copied. Paste them anywhere to share.');return;}
  if(b=q('[data-ics]')){
    const x=BY_ID[b.dataset.ics];if(!x)return;
    try{const dl=await window.claude?.use?.('downloads');if(!dl){toast('Apple Calendar needs a download, which this view blocks. Use Google or Outlook.');return;}
      await dl.save({filename:(x.n.replace(/[^\w]+/g,'-').slice(0,50)||'event')+'.ics',data:icsText(x)});}
    catch(err){toast('Calendar file not saved.');}
    return;
  }
  if(q('[data-copyround]')){copyText(ROUND_TEXT,'Roundup copied');return;}
  if(b=q('[data-seeall]')){st.when=kkWhen(b.dataset.seeall);resetFilters();setView('events');return;}
  if(b=q('[data-gocat]')){resetFilters();st.cat=b.dataset.gocat;st.when='month';setView('events');return;}
  if(b=q('[data-w]')){st.when=(kkWhen(b.dataset.w)===st.when&&st.when!=='month')?'month':kkWhen(b.dataset.w);render();return;}
  if(b=q('[data-rm]')){const k=b.dataset.rm;if(k==='area')st.area='all';if(k==='cat'){st.cat='all';st.genre='all';}if(k==='genre')st.genre='all';if(k==='entry')st.entry='all';render();return;}
  if(b=q('[data-fa]')){st.area=(b.dataset.fa===st.area&&st.area!=='all')?'all':b.dataset.fa;render();return;}
  if(b=q('[data-fc]')){st.cat=(b.dataset.fc===st.cat&&st.cat!=='all')?'all':b.dataset.fc;if(st.cat!=='all'&&st.cat!=='Live Music')st.genre='all';render();return;}
  if(b=q('[data-fg]')){st.genre=(b.dataset.fg===st.genre&&st.genre!=='all')?'all':b.dataset.fg;render();return;}
  if(b=q('[data-fe]')){st.entry=(b.dataset.fe===st.entry&&st.entry!=='all')?'all':b.dataset.fe;render();return;}
  if(b=q('[data-fgrp]')){st.group=b.dataset.fgrp;render();return;}
  if(q('[data-reset]')){resetFilters();st.when='month';render();return;}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isApp())closeSheet();});
$('kk-q').addEventListener('input',e=>{st.q=e.target.value.trim().toLowerCase();renderEvents();});
function renderStamp(live){
  const u=FEED.updated?new Date(FEED.updated):null;
  $('kk-stamp').textContent=u&&!isNaN(u)?'Updated '+fmt(u)+', '+u.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}):"What's happening in your city";
  $('kk-dot').classList.toggle('live',!!live);
  $('kk-dot').title=live?'Live: updates appear automatically':'Showing saved listings';
}
(async()=>{try{const dl=await window.claude?.use?.('downloads');if(dl){HAS_DL=true;if(st.sheet)renderSheet();}}catch(e){}})();
renderStamp(false);
render();
setInterval(()=>{const t=new Date();t.setHours(0,0,0,0);today.setTime(t.getTime());render();},60000);



function jgApp(){try{const v=$("v-discover");if(!v||!window.kkGuides)return;let h=document.getElementById("jgApp");const op=window.kkFoodOpen&&kkFoodOpen[st.r];if(!kkGuides.has(st.r)||!op){if(h)h.remove();return;}if(!h||h.parentNode!==v){h=document.createElement("section");h.className="jg";h.id="jgApp";h.setAttribute("data-jg-host","");v.prepend(h);}kkGuides.show(h,st.r);}catch(e){}}
function cardBtns(){try{if(!window.kkGuides)return;KK.querySelectorAll("article.card").forEach(c=>{if(c.querySelector(".kk-eatwrap"))return;const o=c.querySelector("[data-open]");const x=o&&(BY_ID[o.dataset.open]||EV.find(y=>y.id===o.dataset.open));if(!x)return;const wx=kkGuides.wxHtml(x);if(wx)c.insertAdjacentHTML("beforeend",wx);const h=kkGuides.eatBtn(x);if(h){const d=document.createElement("div");d.className="kk-eatwrap";d.innerHTML=h;c.appendChild(d);}});}catch(e){}}
function musApp(){try{if(window.kkGuides&&st.group!=="area")kkGuides.addMuseums(document.getElementById("v-events"),st.r==="adult"?null:st.r,st.area);}catch(e){}cardBtns();}
{const _rs=renderSheet;renderSheet=function(){const r=_rs.apply(this,arguments);try{if(st.sheet&&st.sheet.type==="detail"&&window.kkGuides){const b=document.querySelector("#sheet .sh-body");const x=BY_ID[st.sheet.id];if(b&&x&&!b.querySelector("[data-jgeat]")){const d=document.createElement("div");d.className="kk-eatwrap";d.innerHTML=kkGuides.eatBtn(x);b.appendChild(d);}}}catch(e){}return r;};}
window.kkAppOpenEvent=function(id){const x=BY_ID[id]||EV.find(y=>y.id===id);if(!x)return;BY_ID[id]=x;setView("events");openSheet({type:"detail",id});};
window.kkAppPick=function(r){pickRegion(r);};
function tonightApp(){try{const v=$("v-discover");if(!v||st.r==="adult")return;let h=document.getElementById("kxTonight");if(!h){h=document.createElement("section");h.id="kxTonight";h.className="kx-tonight";}const t=EV.filter(x=>kkBaseMatch(x,"today")).length;const now=new Date();const nm=st.r==="jp"?(isJA()?"日本":"Japan"):REGION_NAME[st.r];h.innerHTML=`<h2>Today in ${esc(nm)}</h2><div class="sub">${t?t+" event"+(t===1?"":"s")+" today":"Nothing listed for today yet"} · ${now.toLocaleDateString([],{weekday:"long",month:"short",day:"numeric"})}</div><div class="row"><button type="button" class="pri" data-kxgo="today">See today</button><button type="button" data-kxgo="week">This week</button>${window.kkGuides&&kkGuides.has(st.r)?`<button type="button" data-kkfoodreg="${st.r}">Food · Click for picks</button>`:""}</div>`;if(v.firstChild!==h)v.prepend(h);}catch(e){}}
KK.addEventListener("click",e=>{const b=e.target.closest("[data-kxgo]");if(!b)return;e.stopPropagation();st.when=kkWhen(b.dataset.kxgo);setView("events");},true);
window.kkAppGuideOpen=function(){setView("discover");const h=document.getElementById("jgApp");if(h)h.scrollIntoView({block:"start"});};
{const _appRender=render;render=function(){const r=_appRender.apply(this,arguments);jgApp();tonightApp();musApp();return r;};}
{const _re=renderEvents;renderEvents=function(){const r=_re.apply(this,arguments);musApp();try{window.kkKorner&&kkKorner.badges(KK);}catch(e){}return r;};}
window.kkAppRender=function(){try{render();renderStamp(!!FEED.updated);if(window.kkKorner)kkKorner.badges(KK);}catch(e){}};
if(isApp())window.kkAppRender();
})();

