
/* KUBO social layer: member profiles (public or private), photo, going / been, star ratings
   for events, artists and restaurants, people directory, "who's going" on event cards. No messaging.
   Storage: shared db collection "pub/<userId>" (public profiles, readable by anyone who can open the page,
   written only by that member); private profiles stay in "profiles/<userId>" (owner-only) and on the device. */
(function(){
"use strict";
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='kk-social';
let S={};try{S=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){S={};}
S.vis=S.vis||'private';S.going=S.going||[];S.been=S.been||[];S.tix=S.tix||[];S.snap=S.snap||{};S.rt=S.rt||{};S.showAge=!!S.showAge;S.showFav=S.showFav!==false;
const saveLocal=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}AGG=null;};
let DB=null,UID=null,PUB={},SR=null;          // PUB: userId -> public profile doc
const prof=()=>(window.kkProf?window.kkProf():null);
const prefs=()=>(window.kkKorner&&kkKorner.prefs?kkKorner.prefs():{});
const evById=id=>(typeof BY_ID==='object'&&BY_ID[id])||(typeof EV!=='undefined'?EV.find(x=>x.id===id):null);
const NMx=x=>{try{return NM(x);}catch(e){return x.n||'';}};
const artistOf=x=>String(x&&x.n||'').split(/:|\s[–-]\s|\swith\s|\sw\/\s|\sft\.?\s|\sfeat\.?\s|\s\+\s|,/i)[0].trim();
const PLACE=['Bikini Coffee'];
const isPlace=x=>!!(x&&x.ongoing&&PLACE.includes(x.c));
const snapOf=x=>({n:NMx(x),s:x.s,e:x.e||x.s,v:x.v||'',a:x.a||'',r:x.r,c:x.c,art:x.c==='Live Music'?artistOf(x):''});
const remember=id=>{const x=evById(id);if(x&&!S.snap[id])S.snap[id]=snapOf(x);};
const todayStr=r=>{try{return new Intl.DateTimeFormat('en-CA',{timeZone:(typeof TZ==='object'&&TZ[r])||'America/Los_Angeles'}).format(new Date());}catch(e){return new Date().toISOString().slice(0,10);}};
const ended=id=>{const x=evById(id);if(x){try{if(expired(x))return true;}catch(e){}}const s=S.snap[id];return !!(s&&s.e&&s.e<todayStr(s.r));};
const eligible=id=>S.going.includes(id)||S.tix.includes(id);
const pastIds=()=>[...new Set([...S.going,...S.tix])].filter(id=>S.snap[id]&&ended(id)).sort((a,b)=>(S.snap[b].e||'').localeCompare(S.snap[a].e||''));
const to5s=n=>{n=+n;if(!isFinite(n))return 0;return n>5?n/2:n;};const stars=n=>{n=to5s(n);const f=Math.max(0,Math.min(5,Math.round(n)));return '★★★★★'.slice(0,f)+'☆☆☆☆☆'.slice(0,5-f)+' '+(Math.round(n*10)/10).toFixed(1);};
const T={
 en:{prof:'Your profile',vis:'Visibility',pub:'Public',priv:'Private',pubNote:'Public: other members can see your name, photo, plans and ratings. Private: only you see them.',name:'Display name',bio:'About you',photo:'Photo',change:'Change photo',remove:'Remove',showAge:'Show my age',showFav:'Show my favorite genres and types',save:'Save profile',saved:'Saved',going:'Going',been:'Been',rate:'Rate',people:'People',noPeople:'No public profiles yet. Make yours public to be the first.',view:'View',plans:'Going to',past:'Been to',ratings:'Ratings',fav:'Favorites',goingN:'going',beenN:'been',avg:'avg',yourRating:'Your rating',comment:'Short review (optional)',cancel:'Cancel',done:'Save rating',clear:'Clear',age:'Age',deviceOnly:'Profiles are shared when you open KUBO signed in to Claude. Right now your profile is saved on this device only.',rateFood:'Rate this restaurant',close:'Close',empty:'Nothing yet.',pastEv:'Past events',rateHint:'Rate events you marked Going or bought tickets for, after they happen.',rateIt:'Rate',ticketed:'Tickets',notYet:'You can rate this after the event, from My Korner → Past events.'},
 es:{prof:'Tu perfil',vis:'Visibilidad',pub:'Público',priv:'Privado',pubNote:'Público: otros miembros ven tu nombre, foto, planes y valoraciones. Privado: solo tú.',name:'Nombre visible',bio:'Sobre ti',photo:'Foto',change:'Cambiar foto',remove:'Quitar',showAge:'Mostrar mi edad',showFav:'Mostrar mis géneros y tipos favoritos',save:'Guardar perfil',saved:'Guardado',going:'Voy',been:'Fui',rate:'Valorar',people:'Gente',noPeople:'Aún no hay perfiles públicos.',view:'Ver',plans:'Va a',past:'Estuvo en',ratings:'Valoraciones',fav:'Favoritos',goingN:'van',beenN:'fueron',avg:'media',yourRating:'Tu valoración',comment:'Reseña corta (opcional)',cancel:'Cancelar',done:'Guardar',clear:'Borrar',age:'Edad',deviceOnly:'Los perfiles se comparten al abrir la página con sesión en Claude. Ahora tu perfil está solo en este dispositivo.',rateFood:'Valorar restaurante',close:'Cerrar',empty:'Nada todavía.',pastEv:'Eventos pasados',rateHint:'Valora los eventos marcados como Voy o con entradas, cuando hayan pasado.',rateIt:'Valorar',ticketed:'Entradas',notYet:'Podrás valorarlo después del evento, en Mi Korner → Eventos pasados.'},
pt:{prof:'O seu perfil',vis:'Visibilidade',pub:'Público',priv:'Privado',pubNote:'Público: outros membros veem o seu nome, foto, planos e avaliações. Privado: só o próprio.',name:'Nome de apresentação',bio:'Sobre si',photo:'Foto',change:'Mudar foto',remove:'Remover',showAge:'Mostrar a minha idade',showFav:'Mostrar os meus géneros e tipos favoritos',save:'Guardar perfil',saved:'Guardado',going:'Vou',been:'Fui',rate:'Avaliar',people:'Pessoas',noPeople:'Ainda não há perfis públicos.',view:'Ver',plans:'Vai a',past:'Já foi a',ratings:'Avaliações',fav:'Favoritos',goingN:'vão',beenN:'foram',avg:'média',yourRating:'A sua avaliação',comment:'Comentário curto (opcional)',cancel:'Cancelar',done:'Guardar',clear:'Limpar',age:'Idade',deviceOnly:'Os perfis são partilhados quando abre a página com sessão iniciada no Claude. Neste momento o seu perfil fica apenas neste dispositivo.',rateFood:'Avaliar restaurante',close:'Fechar',empty:'Ainda nada.',pastEv:'Eventos passados',rateHint:'Avalie os eventos marcados como Vou ou com bilhete, depois de acontecerem.',rateIt:'Avaliar',ticketed:'Bilhetes',notYet:'Pode avaliar depois do evento, em O meu Korner → Eventos passados.'},
 it:{prof:'Il tuo profilo',vis:'Visibilità',pub:'Pubblico',priv:'Privato',pubNote:'Pubblico: gli altri membri vedono nome, foto, piani e voti. Privato: solo tu.',name:'Nome visibile',bio:'Su di te',photo:'Foto',change:'Cambia foto',remove:'Rimuovi',showAge:'Mostra la mia età',showFav:'Mostra generi e tipi preferiti',save:'Salva profilo',saved:'Salvato',going:'Ci vado',been:'Ci sono stato',rate:'Vota',people:'Persone',noPeople:'Ancora nessun profilo pubblico.',view:'Apri',plans:'Andrà a',past:'È stato a',ratings:'Voti',fav:'Preferiti',goingN:'vanno',beenN:'stati',avg:'media',yourRating:'Il tuo voto',comment:'Breve recensione (facoltativa)',cancel:'Annulla',done:'Salva',clear:'Cancella',age:'Età',deviceOnly:'I profili si condividono aprendo la pagina con l’accesso a Claude. Ora il profilo è solo su questo dispositivo.',rateFood:'Vota il ristorante',close:'Chiudi',empty:'Ancora niente.',pastEv:'Eventi passati',rateHint:'Vota gli eventi segnati come Ci vado o con biglietto, dopo che si sono svolti.',rateIt:'Vota',ticketed:'Biglietti',notYet:'Potrai votarlo dopo l’evento, da Il mio Korner → Eventi passati.'},
 nl:{"prof": "Je profiel", "vis": "Zichtbaarheid", "pub": "Openbaar", "priv": "Privé", "pubNote": "Openbaar: andere leden zien je naam, foto, plannen en beoordelingen. Privé: alleen jij ziet ze.", "name": "Weergavenaam", "bio": "Over jou", "photo": "Foto", "change": "Foto wijzigen", "remove": "Verwijderen", "showAge": "Mijn leeftijd tonen", "showFav": "Mijn favoriete genres en soorten tonen", "save": "Profiel opslaan", "saved": "Opgeslagen", "going": "Ik ga", "been": "Geweest", "rate": "Beoordelen", "people": "Mensen", "noPeople": "Nog geen openbare profielen. Maak het jouwe openbaar en wees de eerste.", "view": "Bekijken", "plans": "Gaat naar", "past": "Geweest bij", "ratings": "Beoordelingen", "fav": "Favorieten", "goingN": "gaan", "beenN": "geweest", "avg": "gem.", "yourRating": "Jouw beoordeling", "comment": "Korte review (optioneel)", "cancel": "Annuleren", "done": "Beoordeling opslaan", "clear": "Wissen", "age": "Leeftijd", "deviceOnly": "Profielen worden gedeeld als je KUBO opent terwijl je bij Claude bent ingelogd. Nu is je profiel alleen op dit apparaat opgeslagen.", "rateFood": "Dit restaurant beoordelen", "close": "Sluiten", "empty": "Nog niets.", "pastEv": "Afgelopen events", "rateHint": "Beoordeel events die je op Ik ga hebt gezet of waarvoor je tickets hebt gekocht, nadat ze hebben plaatsgevonden.", "rateIt": "Beoordelen", "ticketed": "Tickets", "notYet": "Je kunt dit na het event beoordelen via Mijn Korner → Afgelopen events."},
 de:{prof:'Dein Profil',vis:'Sichtbarkeit',pub:'Öffentlich',priv:'Privat',pubNote:'Öffentlich: andere Mitglieder sehen Name, Foto, Pläne und Bewertungen. Privat: nur du.',name:'Anzeigename',bio:'Über dich',photo:'Foto',change:'Foto ändern',remove:'Entfernen',showAge:'Mein Alter zeigen',showFav:'Lieblingsgenres und -arten zeigen',save:'Profil speichern',saved:'Gespeichert',going:'Gehe hin',been:'War da',rate:'Bewerten',people:'Leute',noPeople:'Noch keine öffentlichen Profile.',view:'Ansehen',plans:'Geht zu',past:'War bei',ratings:'Bewertungen',fav:'Favoriten',goingN:'gehen',beenN:'waren da',avg:'Ø',yourRating:'Deine Bewertung',comment:'Kurze Rezension (optional)',cancel:'Abbrechen',done:'Speichern',clear:'Löschen',age:'Alter',deviceOnly:'Profile werden geteilt, wenn du die Seite mit Claude-Anmeldung öffnest. Gerade ist dein Profil nur auf diesem Gerät.',rateFood:'Restaurant bewerten',close:'Schließen',empty:'Noch nichts.',pastEv:'Vergangene Events',rateHint:'Bewerte Events, bei denen du „Gehe hin“ gewählt oder Tickets geklickt hast, nachdem sie stattgefunden haben.',rateIt:'Bewerten',ticketed:'Tickets',notYet:'Bewerten kannst du nach dem Event unter Mein Korner → Vergangene Events.'},
 ja:{prof:'プロフィール',vis:'公開設定',pub:'公開',priv:'非公開',pubNote:'公開：他のメンバーに名前・写真・予定・評価が表示されます。非公開：自分だけ。',name:'表示名',bio:'自己紹介',photo:'写真',change:'写真を変更',remove:'削除',showAge:'年齢を表示',showFav:'好きなジャンルとタイプを表示',save:'保存',saved:'保存しました',going:'行く',been:'行った',rate:'評価',people:'メンバー',noPeople:'公開プロフィールはまだありません。',view:'見る',plans:'行く予定',past:'行った',ratings:'評価',fav:'お気に入り',goingN:'人が行く',beenN:'人が行った',avg:'平均',yourRating:'あなたの評価',comment:'短いレビュー（任意）',cancel:'キャンセル',done:'保存',clear:'消去',age:'年齢',deviceOnly:'Claudeにサインインして開くとプロフィールが共有されます。現在はこの端末のみに保存されています。',rateFood:'レストランを評価',close:'閉じる',empty:'まだありません。',pastEv:'過去のイベント',rateHint:'「行く」またはチケットを開いたイベントは、終了後に評価できます。',rateIt:'評価',ticketed:'チケット',notYet:'イベント終了後、マイKorner → 過去のイベントから評価できます。'}};
const L2=k=>{const l=(typeof st==='object'&&st.lang)||'en';return (T[l]&&T[l][k])||T.en[k]||k;};

/* ---------- shared aggregates ---------- */
function agg(){const g={},b={},r={};
  const add=(m,k,u)=>{(m[k]=m[k]||[]).push(u);};
  if(SR){const me=window.kkSB&&kkSB.uid();for(const k in SR.r)for(const u in SR.r[k])if(u!==me&&SR.r[k][u])(r[k]=r[k]||[]).push(SR.r[k][u]);
    for(const id in SR.g)SR.g[id].forEach(u=>{if(u!==me)add(g,id,u);});
    S.going.forEach(id=>add(g,id,'me'));S.been.forEach(id=>add(b,id,'me'));Object.entries(S.rt).forEach(([k,v])=>{if(v&&v.s)(r[k]=r[k]||[]).push(v.s);});return {g,b,r};}
  const all=Object.entries(PUB);if(UID&&S.vis==='private')all.push([UID,mine()]);
  all.forEach(([u,p])=>{if(!p)return;(p.going||[]).forEach(id=>add(g,id,u));(p.been||[]).forEach(id=>add(b,id,u));
    Object.entries(p.rt||{}).forEach(([k,v])=>{if(v&&v.s){(r[k]=r[k]||[]).push(v.s);}});});
  if(!UID){S.going.forEach(id=>add(g,id,'me'));S.been.forEach(id=>add(b,id,'me'));Object.entries(S.rt).forEach(([k,v])=>{if(v&&v.s)(r[k]=r[k]||[]).push(v.s);});}
  return {g,b,r};}
function mine(){const p=prof()||{};const pr=prefs();const age=window.kkAgeYears?kkAgeYears():null;
  return {name:(S.name||p.name||'Member').slice(0,40),bio:(S.bio||'').slice(0,200),photo:S.photo||'',vis:S.vis,
    age:S.showAge&&age?age:null,genres:S.showFav?(pr.genres||[]):[],types:S.showFav?(pr.types||[]):[],
    going:S.going.filter(id=>!ended(id)).slice(-200),been:pastIds().slice(0,300),snap:Object.fromEntries([...S.going,...S.tix].slice(-300).filter(id=>S.snap[id]).map(id=>[id,S.snap[id]])),rt:S.rt,updated:new Date().toISOString(),v:1};}
let pushT=null;
function push(){saveLocal();try{window.kkSB&&kkSB.socialChanged();}catch(e){}clearTimeout(pushT);pushT=setTimeout(async()=>{if(!DB||!UID)return;
  try{if(S.vis==='public')await DB.doc('pub/'+UID).set(mine());
    else{try{await DB.doc('pub/'+UID).delete();}catch(e){}
      try{const p=prof()||{};await DB.doc('profiles/'+UID).update({social:mine()});}catch(e){}}}catch(e){}},700);}

let AGG=null;const aggC=()=>AGG||(AGG=agg());
window.kkMember=key=>{const r=aggC().r[key];if(!r||!r.length)return null;return {sum:r.reduce((a,c)=>a+c,0),n:r.length};};
function rescore(){AGG=null;window._kkAP=null;try{render();}catch(e){}}
/* ---------- event card social bar ---------- */
function barHtml(id,A){const g=(A.g[id]||[]).length,bn=(A.b[id]||[]).length,rr=A.r[id]||[];const avg=rr.length?rr.reduce((a,c)=>a+c,0)/rr.length:0;
  const on=k=>S[k].includes(id);const my=S.rt[id];
  const faces=(A.g[id]||[]).filter(u=>PUB[u]&&PUB[u].photo).slice(0,4).map(u=>`<img loading="lazy" decoding="async" src="${esc(PUB[u].photo)}" alt="" class="ks-face">`).join('');
  const x0=evById(id);const place=isPlace(x0);
  return `<div class="ks-bar" data-ksid="${esc(id)}">
    ${place?`<button type="button" class="ks-b" data-ks="rate" aria-pressed="${!!my}">${my?'★ '+my.s:'☆ '+L2('rate')}</button>`:`<button type="button" class="ks-b" data-ks="going" aria-pressed="${on('going')}">${on('going')?'✓ ':''}${L2('going')}</button>${my?`<span class="ks-stat">${L2('yourRating')}: ★ ${my.s}</span>`:''}`}
    <span class="ks-stat">${faces}${g?`<b>${g}</b> ${L2('goingN')}`:''}${bn?` · <b>${bn}</b> ${L2('beenN')}`:''}${(()=>{const x=evById(id);const k=window.kkScore&&x?kkScore(x,id):null;if(k&&k.n)return ` · Korner ★ ${k.s.toFixed(1)} <small>(${k.n} member${k.n>1?'s':''}${k.ih!=null?' + KUBO':''})</small>`;return rr.length?` · ★ ${avg.toFixed(1)} (${rr.length})`:'';})()}</span>${revLink(rr.length)}${accBadges(id)}${place?'':venueHtml(x0,A)}</div>`;}
function venueHtml(x,A){const vk=window.kkSB&&x?kkSB.venueKey(x):null;if(!vk)return '';const rr=A.r[vk]||[];const avg=rr.length?rr.reduce((a,c)=>a+c,0)/rr.length:0;
  return `<span class="ks-ven" data-ksid="${esc(vk)}"><button type="button" class="ks-lnk" data-ksrevs title="Venue reviews">📍 ${esc(kkSB.venueName(vk))}${rr.length?` · ★ ${avg.toFixed(1)} (${rr.length})`:' · Rate venue'}</button>${accBadges(vk)}</span>`;}
function revLink(n){return n?`<button type="button" class="ks-lnk" data-ksrevs>${n} review${n>1?'s':''}</button>`:'';}
function accBadges(id){const t=window.kkSB?kkSB.accTags(id):[];return t.length?`<span class="ks-accb">${t.map(k=>`<span class="ks-acc">${esc(kkSB.ACC_LONG[k])}</span>`).join('')}</span>`:'';}
function decorate(){try{const A=agg();
  document.querySelectorAll('#list article.ev, .kk-evm article.ev').forEach(a=>{const s=a.querySelector('[data-save]');if(!s)return;const id=s.dataset.save;const x=evById(id);
    const old=a.querySelector(':scope .ks-bar');const html=barHtml(id,A);
    if(old){if(old.outerHTML.replace(/\s+/g,'')!==html.replace(/\s+/g,''))old.outerHTML=html;return;}
    const m=a.querySelector('.main')||a;m.insertAdjacentHTML('beforeend',html);});
  document.querySelectorAll('.jg-card[data-jgname]').forEach(c=>{const k='food:'+c.dataset.jgname;const rr=A.r[k]||[];const my=S.rt[k];
    const html=`<div class="ks-fr" data-ksid="${esc(k)}"><button type="button" class="ks-b" data-ks="rate" aria-pressed="${!!my}">${my?'★ '+my.s:'☆ '+L2('rate')}</button>${rr.length?`<span class="ks-stat">${rr.length} member rating${rr.length>1?'s':''}</span>`:''}${revLink(rr.length)}${accBadges(k)}</div>`;
    const old=c.querySelector('.ks-fr');if(old){if(old.outerHTML!==html)old.outerHTML=html;return;}c.insertAdjacentHTML('beforeend',html);});
}catch(e){window.kkSocialErr=String(e&&e.stack||e);}}

function note(msg){document.querySelectorAll('.ks-toast').forEach(n=>n.remove());const d=document.createElement('div');d.className='ks-toast';d.textContent=msg;document.body.appendChild(d);setTimeout(()=>d.remove(),3600);}
/* ---------- rating sheet ---------- */
const RVP=/^(hotel|bar|place|airline):/;const RVT={hotel:'hotel',bar:'bar',place:'place',airline:'airline'};
function titleOf(key){const mt=window.kkRevMeta&&kkRevMeta[key];if(mt&&mt.name)return mt.name;if(RVP.test(key))return key.replace(RVP,'').replace(/-/g,' ');if(/^(food|hotel|bar|venue|airline):/.test(key)){if(key.startsWith('venue:')&&window.kkSB)return kkSB.venueName(key);return key.split(':').slice(1).join(':');}const x=evById(key);return x?NMx(x):(S.snap[key]?S.snap[key].n:key);}
function typeOf(key){const mt=window.kkRevMeta&&kkRevMeta[key];if(mt&&mt.type)return mt.type;const pm=key.match(RVP);if(pm)return RVT[pm[1]];if(key.startsWith('venue:'))return 'venue';if(key.startsWith('food:'))return 'restaurant';if(key.startsWith('hotel:'))return 'hotel';if(key.startsWith('bar:'))return 'bar';if(key.startsWith('airline:'))return 'airline';if(key.startsWith('artist:'))return 'artist';return isPlace(evById(key))?'place':'event';}
const ACCK=()=>(window.kkSB&&kkSB.ACC)||[];
function rateSheet(id,opts){opts=opts||{};const isVen=id.startsWith('venue:')||RVP.test(id);const isFood=id.startsWith('food:');const isAdd=/^(hotel|bar|airline|food|venue):/.test(id);const x=(isFood||isVen||isAdd)?null:evById(id);const sn=S.snap[id];
  if(!isFood&&!isVen&&!isAdd&&!isPlace(x)&&!S.rt[id]&&!(eligible(id)&&ended(id))&&!opts.force&&!(window.kkTripPastEv&&kkTripPastEv.has(id))){note(L2('notYet'));return;}
  document.querySelectorAll('.ks-modal').forEach(z=>z.remove());
  const title=titleOf(id);
  const art=x&&x.c==='Live Music'?artistOf(x):(!isVen&&sn&&sn.art)||'';const my=S.rt[id]||{};const myA=art?(S.rt['artist:'+art]||{}):{};
  const SB=!!(window.kkSB&&kkSB.uid());const keep=(my.ph||[]).slice(0,4);const add=[];const acc=Object.assign({},my.acc||{});
  const starVis=n=>{n=to5s(n||0);const f=Math.max(0,Math.min(5,Math.round(n)));return '★★★★★'.slice(0,f)+'☆☆☆☆☆'.slice(0,5-f);};
  const row=(k,lab,v)=>{const cur=v.s==null||v.s===''?'':to5s(v.s);const shown=cur===''?0:cur;return `<div class="ks-rrow"><span>${esc(lab)}</span><div class="ks-slide" data-kskey="${esc(k)}"><input type="range" min="0" max="5" step="0.1" value="${shown}" data-ksslide aria-label="${esc(lab)}"><output data-ksout>${(Math.round(shown*10)/10).toFixed(1)}</output><span class="ks-st" aria-hidden="true">${starVis(shown)}</span></div></div>`;};
  const accRow=k=>`<div class="ks-accq"><span>${esc(kkSB.ACC_LONG[k])}</span><div class="ks-seg3" role="group">${[['1','Yes'],['0','No'],['','Skip']].map(([v,l])=>`<button type="button" class="ks-b" data-ksacc="${k}" data-v="${v}" aria-pressed="${v==='1'?acc[k]===true:v==='0'?acc[k]===false:acc[k]==null}">${l}</button>`).join('')}</div></div>`;
  const m=document.createElement('div');m.className='ks-modal';const fin=sv=>{m.remove();if(opts.onClose)try{opts.onClose(sv);}catch(z){}};
  m.innerHTML=`<div class="ks-card" role="dialog" aria-modal="true"><button type="button" class="ks-x" data-ksclose aria-label="${L2('close')}">✕</button>
    <h3>${esc(L2('yourRating'))}</h3><p class="ks-sub">${esc(title)}</p>
    ${row(id,isVen?'Rate this '+typeOf(id):isFood?L2('rateFood'):L2('rate')+((x||sn)?' · '+((x||sn).c||''):''),my)}${art?row('artist:'+art,art,myA):''}
    <label class="ks-lab">${L2('comment')}<textarea maxlength="${SB?1000:200}" rows="${SB?3:2}" data-kscomment>${esc(my.c||'')}</textarea></label>
    <label class="ks-lab">${esc(window.kkEZ?kkEZ('ctx'):'What were you doing there?')}<input type="text" maxlength="160" data-ksctx value="${esc(my.x||(window.kkCtxDef?kkCtxDef(id,title):''))}"></label>
    ${SB?`<div class="ks-lab">Access (optional)</div>${ACCK().map(accRow).join('')}<div class="ks-lab">Photos (up to 4)</div><div class="ks-phs" data-ksphs></div><input type="file" accept="image/*" multiple hidden data-ksfile><button type="button" class="ks-b" data-ksaddph>+ Add photos</button>`:''}
    <p class="ks-err" role="alert"></p>
    <div class="ks-acts"><button type="button" class="ks-b" data-ksclear>${L2('clear')}</button><button type="button" class="ks-b ks-pri" data-ksdone>${L2('done')}</button></div></div>`;
  const err=m.querySelector('.ks-err');const fi=m.querySelector('[data-ksfile]');
  const phs=()=>{const b=m.querySelector('[data-ksphs]');if(!b)return;b.innerHTML=keep.map((p,i)=>`<div class="ks-ph1"><img loading="lazy" decoding="async" src="${esc(kkSB.photoUrl(p))}" alt=""><button type="button" data-ksrm="k${i}" aria-label="Remove photo">✕</button></div>`).join('')+add.map((f,i)=>`<div class="ks-ph1"><img loading="lazy" decoding="async" src="${esc(f._u||(f._u=URL.createObjectURL(f)))}" alt=""><button type="button" data-ksrm="a${i}" aria-label="Remove photo">✕</button></div>`).join('');
    const ab=m.querySelector('[data-ksaddph]');if(ab)ab.hidden=keep.length+add.length>=4;};
  if(fi)fi.addEventListener('change',()=>{[...fi.files].forEach(f=>{if(keep.length+add.length<4&&/^image\//.test(f.type||'image/'))add.push(f);});fi.value='';phs();});
  const tmp={};tmp[id]=my.s==null||my.s===''?null:to5s(my.s);if(art)tmp['artist:'+art]=myA.s==null||myA.s===''?null:to5s(myA.s);
  const setSlide=(box,val)=>{tmp[box.dataset.kskey]=val;const o=box.querySelector('[data-ksout]'),inp=box.querySelector('[data-ksslide]'),st=box.querySelector('.ks-st');if(o)o.textContent=(Math.round(val*10)/10).toFixed(1);if(inp)inp.value=val;if(st)st.textContent=starVis(val);};
  m.addEventListener('input',e=>{const inp=e.target.closest&&e.target.closest('[data-ksslide]');if(!inp)return;const box=inp.closest('[data-kskey]');if(box)setSlide(box,+inp.value);});
  m.addEventListener('click',async e=>{const st_=e.target.closest('[data-ksstar]');if(st_){const box=st_.closest('[data-kskey]')||st_.parentElement;setSlide(box,+st_.dataset.ksstar);return;}
    const ac=e.target.closest('[data-ksacc]');if(ac){const k=ac.dataset.ksacc,v=ac.dataset.v;if(v==='')delete acc[k];else acc[k]=v==='1';ac.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===ac));return;}
    if(e.target.closest('[data-ksaddph]')){if(fi)fi.click();return;}
    const rm=e.target.closest('[data-ksrm]');if(rm){const v=rm.dataset.ksrm;if(v[0]==='k')keep.splice(+v.slice(1),1);else add.splice(+v.slice(1),1);phs();return;}
    if(e.target.closest('[data-ksclear]')){delete S.rt[id];if(art)delete S.rt['artist:'+art];push();fin(false);rescore();
      if(SB){kkSB.deleteReview(id).catch(z=>note('Couldn’t delete your review: '+(z&&z.message||z)));if(art)kkSB.deleteReview('artist:'+art).catch(()=>{});}return;}
    const dn=e.target.closest('[data-ksdone]');
    if(dn){const c=m.querySelector('[data-kscomment]').value.trim().slice(0,SB?1000:200);
      if(SB&&tmp[id]==null&&(c||add.length||keep.length||Object.keys(acc).length)){err.textContent='Choose a 0–5 rating first.';return;}
      for(const k in tmp){if(tmp[k]!=null){const o=S.rt[k]||{};S.rt[k]={s:+(+tmp[k]).toFixed(1),c:k===id?c:'',n:k===id?title:k.slice(7),k:k.startsWith('artist:')?'artist':isVen||isAdd?typeOf(id):isFood?'food':'event',d:new Date().toISOString().slice(0,10)};if(o.rid)S.rt[k].rid=o.rid;if(o.ph)S.rt[k].ph=o.ph;}}
      if(S.rt[id]){const cx=m.querySelector('[data-ksctx]');const cv=cx?cx.value.trim().slice(0,160):'';if(cv)S.rt[id].x=cv;else delete S.rt[id].x;const mt=window.kkRevMeta&&kkRevMeta[id];if(mt){S.rt[id].k=mt.type||S.rt[id].k;if(mt.city)S.rt[id].city=mt.city;}}
      if(S.rt[id]){if(Object.keys(acc).length)S.rt[id].acc=Object.assign({},acc);else delete S.rt[id].acc;}
      if(SB&&tmp[id]!=null){dn.disabled=true;dn.textContent=add.length?'Uploading…':'Saving…';err.textContent='';
        try{const r=await kkSB.saveReview({key:id,type:typeOf(id),name:title,stars:tmp[id],body:c,keep,files:add,acc:Object.keys(acc).length?acc:null});S.rt[id].rid=r.id;S.rt[id].ph=r.photo_paths||[];}
        catch(z){dn.disabled=false;dn.textContent=L2('done');err.textContent='Couldn’t save your review: '+(z&&z.message||z);return;}}
      if(SB&&art&&tmp['artist:'+art])kkSB.saveReview({key:'artist:'+art,type:'artist',name:art,stars:tmp['artist:'+art],body:''}).then(r=>{if(S.rt['artist:'+art]){S.rt['artist:'+art].rid=r.id;saveLocal();}}).catch(()=>{});
      push();fin(true);rescore();refreshProfile();return;}
    if(e.target===m||e.target.closest('[data-ksclose]'))fin(false);});
  document.body.appendChild(m);phs();}
function fullReview(id){const v=S.rt[id];if(!v){rateSheet(id,{force:true});return;}const Z=window.kkEZ||(k=>k);const title=v.n||titleOf(id);
  const pu=p=>{try{return window.kkSB?kkSB.photoUrl(p):p;}catch(e){return p;}};const ph=(v.ph||[]).map(pu).filter(Boolean);
  const ctx=v.x||(window.kkCtxDef?kkCtxDef(id,title):'');
  sheet(`<div class="ks-fullrev" data-ksid="${esc(id)}"><h3>${esc(Z('full'))}</h3><p class="ks-sub">${esc(title)}${v.city?' · '+esc(v.city):''}</p>
   <div><span class="ks-st">${stars(v.s)}</span> <b>${esc((Math.round(to5s(v.s)*10)/10).toFixed(1))}/5</b>${v.d?' · '+esc(v.d):''}</div>${ctx?`<p class="ks-ctx">${esc(ctx)}</p>`:''}${v.c?`<p>“${esc(v.c)}”</p>`:''}
   <div class="ks-frph" data-ksfrph>${ph.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener"><img decoding="async" src="${esc(u)}" alt="" loading="lazy"></a>`).join('')}</div>${ph.length?'':`<p class="kq-note" data-ksnoph>${esc(Z('nophoto'))}</p>`}
   <div class="ks-acts"><button type="button" class="ks-b ks-pri" data-ks="rate">${esc(Z('edit'))}</button></div></div>`);
  if(!ph.length&&window.kkSB&&kkSB.uid&&kkSB.uid()&&kkSB.reviewsFor){kkSB.reviewsFor(id).then(rows=>{const mine=(rows||[]).find(r=>r.mine);if(!mine||!mine.urls||!mine.urls.length)return;v.ph=mine.photo_paths||[];saveLocal();
    const box=document.querySelector('.ks-fullrev [data-ksfrph]');if(box){box.innerHTML=mine.urls.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener"><img decoding="async" src="${esc(u)}" alt="" loading="lazy"></a>`).join('');const n=document.querySelector('.ks-fullrev [data-ksnoph]');if(n)n.remove();}}).catch(()=>{});}}
async function reviewsSheet(key){const title=titleOf(key);
  sheet(`<h3>★ ${key.startsWith('venue:')?'Venue reviews':'Reviews'}</h3><p class="ks-sub">${esc(title)}</p><div data-ksrvl data-ksid="${esc(key)}"><p class="ks-empty">Loading…</p></div>`);
  const box=document.querySelector('[data-ksrvl]');let L=[];
  try{if(!window.kkSB)throw new Error('');L=await kkSB.reviewsFor(key);}catch(e){if(box)box.innerHTML=`<p class="ks-empty">Couldn’t load reviews right now.</p>`;return;}
  if(!box||!box.isConnected)return;
  const avg=L.length?L.reduce((a,r)=>a+r.stars,0)/L.length:0;const mine=L.find(r=>r.mine);const tags=kkSB.accTags(key);
  const accLine=r=>{const a=ACCK().filter(k=>r[k]===true||r[k]===false).map(k=>kkSB.ACC_LONG[k]+': '+(r[k]?'Yes':'No'));return a.length?`<small>${esc(a.join(' · '))}</small>`:'';};
  box.innerHTML=`${L.length?`<p class="ks-rvs"><b>★ ${avg.toFixed(1)}</b> · ${L.length} review${L.length>1?'s':''}</p>`:`<p class="ks-empty">No reviews yet.</p>`}
   ${tags.length?`<div class="ks-accb" style="margin:0 0 8px">${tags.map(k=>`<span class="ks-acc">${esc(kkSB.ACC_LONG[k])}</span>`).join('')}</div>`:''}
   ${mine?'':`<div class="ks-acts" style="justify-content:flex-start"><button type="button" class="ks-b ks-pri" data-ks="rate">★ Write a review</button></div>`}
   <ul class="ks-rvl">${L.map(r=>`<li class="ks-rv"><div class="ks-rvh"><b>${esc(r.name)}${r.mine?' (you)':''}</b><span class="ks-st">${stars(r.stars)}</span></div><small>${esc(String(r.updated_at||r.created_at||'').slice(0,10))}</small>${r.body?`<p>${esc(r.body)}</p>`:''}${accLine(r)}${r.urls.length?`<div class="ks-rvp">${r.urls.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener"><img decoding="async" src="${esc(u)}" alt="Review photo" loading="lazy"></a>`).join('')}</div>`:''}${r.mine?`<div class="ks-acts" style="justify-content:flex-start"><button type="button" class="ks-b" data-ks="rate">Edit</button><button type="button" class="ks-b" data-ksrvdel>Delete</button></div>`:''}</li>`).join('')}</ul>`;}
document.addEventListener('click',e=>{const t=e.target;const rv=t.closest&&t.closest('[data-ksrevs]');if(rv){e.preventDefault();e.stopPropagation();const k=(rv.closest('[data-ksid]')||{}).dataset?.ksid;if(k)reviewsSheet(k);return;}
  const d=t.closest&&t.closest('[data-ksrvdel]');if(d){e.preventDefault();e.stopPropagation();if(d.dataset.sure!=='1'){d.dataset.sure='1';d.textContent='Tap again to delete';return;}
    const k=(d.closest('[data-ksid]')||{}).dataset?.ksid;if(!k||!window.kkSB)return;d.disabled=true;
    kkSB.deleteReview(k).then(()=>{delete S.rt[k];push();rescore();reviewsSheet(k);}).catch(()=>{d.disabled=false;d.textContent='Couldn’t delete. Try again';d.dataset.sure='';});}},true);

/* ---------- clicks ---------- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ks]');if(!b)return;e.preventDefault();e.stopPropagation();
  if(!prof())return; // ui2 opens the sign-in modal first
  const k=b.dataset.ks;const id=(b.closest('[data-ksid]')||{}).dataset?.ksid;
  if(k==='going'){if(!id)return;const i=S.going.indexOf(id);if(i>=0)S.going.splice(i,1);else{S.going.push(id);remember(id);}push();decorate();try{window.kkSB&&kkSB.setRsvp(id,S.going.includes(id));}catch(x){}return;}
  if(k==='rate'){if(id)rateSheet(id,{force:!!S.rt[id]});return;}
  if(k==='full'){if(id)fullReview(id);return;}
  if(k==='people'){peopleSheet();return;}
  if(k==='person'){personSheet(b.dataset.ksu);return;}
  if(k==='profsave'){profSave(b);return;}
  if(k==='photo'){const f=document.getElementById('ksFile');if(f)f.click();return;}
  if(k==='photox'){S.photo='';push();refreshProfile();return;}
  if(k==='vis'){S.vis=b.dataset.v;push();refreshProfile();return;}
},true);

document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||!prof())return;const art=a.closest('article.ev');if(!art)return;
  const sv=art.querySelector('[data-save]');if(!sv)return;const id=sv.dataset.save;const x=evById(id);if(!x)return;
  const h=a.getAttribute('href')||'';const tix=x.tix&&h===x.tix;const lab=/ticket|entradas|ingresso|bigliett|チケット/i.test(a.textContent||'');
  if((tix||lab)&&!S.tix.includes(id)){S.tix.push(id);remember(id);push();}},true);
/* ---------- profile section in My Korner ---------- */
function profileHtml(){const p=prof()||{};const age=window.kkAgeYears?kkAgeYears():null;
  return `<div class="kq-sec ks-prof"><h3>${L2('prof')}</h3>
   <div class="ks-ph">${S.photo?`<img loading="lazy" decoding="async" src="${esc(S.photo)}" alt="" class="ks-av">`:`<div class="ks-av ks-avph">${esc((S.name||p.name||'?').slice(0,1).toUpperCase())}</div>`}
    <div class="ks-phb"><button type="button" class="ks-b" data-ks="photo">${L2(S.photo?'change':'photo')}</button>${S.photo?`<button type="button" class="ks-b" data-ks="photox">${L2('remove')}</button>`:''}
    <input type="file" id="ksFile" accept="image/*" hidden></div></div>
   <label class="ks-lab">${L2('name')}<input id="ksName" maxlength="40" value="${esc(S.name||p.name||'')}"></label>
   <label class="ks-lab">${L2('bio')}<textarea id="ksBio" maxlength="200" rows="2">${esc(S.bio||'')}</textarea></label>
   <div class="ks-seg" role="group" aria-label="${L2('vis')}"><button type="button" class="ks-b" data-ks="vis" data-v="private" aria-pressed="${S.vis!=='public'}">🔒 ${L2('priv')}</button><button type="button" class="ks-b" data-ks="vis" data-v="public" aria-pressed="${S.vis==='public'}">🌐 ${L2('pub')}</button></div>
   <p class="kq-note">${L2('pubNote')}</p>
   <label class="ks-chk"><input type="checkbox" id="ksAge" ${S.showAge?'checked':''}> ${L2('showAge')}${age?` (${age})`:''}</label>
   <label class="ks-chk"><input type="checkbox" id="ksFav" ${S.showFav?'checked':''}> ${L2('showFav')}</label>
   <div class="ks-acts"><button type="button" class="ks-b" data-ks="people">👥 ${L2('people')}</button><button type="button" class="ks-b ks-pri" data-ks="profsave">${L2('save')}</button>${window.kkSB&&kkSB.uid()?'<button type="button" class="ks-b" data-kkaout>Sign out</button>':''}</div>
   ${(DB&&UID)||(window.kkSB&&kkSB.uid())?'':`<p class="kq-note">${L2('deviceOnly')}</p>`}
   ${pastHtml()}${listsHtml(mine(),true)}</div>`;}
function pastHtml(){const ids=pastIds();
  return `<div class="ks-past"><h4>${L2('pastEv')} <small>${ids.length}</small></h4><p class="kq-note">${L2('rateHint')}</p>${ids.length?`<ul>${ids.slice(0,30).map(id=>{const s=S.snap[id];const my=S.rt[id];
    return `<li data-ksid="${esc(id)}"><div><b>${esc(s.n)}</b><small>${esc(s.e||s.s)} · ${esc(s.v||s.a)}${S.tix.includes(id)?' · 🎟 '+L2('ticketed'):''}</small></div><button type="button" class="ks-b${my?'':' ks-pri'}" data-ks="${my?'full':'rate'}">${my?'★ '+my.s:'☆ '+L2('rateIt')}</button></li>`;}).join('')}</ul>`:`<p class="ks-empty">${L2('empty')}</p>`}</div>`;}
function listsHtml(p,self){const sn=p.snap||{};const evl=ids=>ids.map(id=>evById(id)||(sn[id]?Object.assign({id,lab:sn[id].e},sn[id]):null)).filter(Boolean).slice(-12).reverse();
  const g=evl(p.going||[]),b=evl(p.been||[]);const rts=Object.entries(p.rt||{}).sort((a,b)=>(b[1].d||'').localeCompare(a[1].d||'')).slice(0,15);
  const li=x=>`<li><button type="button" class="ks-ev" data-kkev="${esc(x.id)}">${esc(x.n&&!x.oc?x.n:NMx(x))}</button><small>${esc((x.lab||'')||(x.s||''))} · ${esc(x.a||'')}</small></li>`;
  return `<div class="ks-lists"><h4>${L2('plans')} <small>${(p.going||[]).length}</small></h4>${g.length?`<ul>${g.map(li).join('')}</ul>`:`<p class="ks-empty">${L2('empty')}</p>`}
   <h4>${L2('past')} <small>${(p.been||[]).length}</small></h4>${b.length?`<ul>${b.map(li).join('')}</ul>`:`<p class="ks-empty">${L2('empty')}</p>`}
   <h4>${L2('ratings')} <small>${Object.keys(p.rt||{}).length}</small></h4>${self?`<button type="button" class="ks-b kk-airbtn" data-kkairform>${esc(window.kkEZ?kkEZ('airBtn'):'Airline')}</button>`:''}${rts.length?`<ul>${rts.map(([k,v])=>`<li${self?` data-ksid="${esc(k)}"`:''}>${self?`<button type="button" class="ks-full" data-ks="full" aria-label="${esc(window.kkEZ?kkEZ('full'):'Full review')}"><span class="ks-st">${stars(v.s)}</span></button>`:`<span class="ks-st">${stars(v.s)}</span>`} ${esc(v.n||k)}${v.c?`<small>“${esc(v.c)}”</small>`:''}</li>`).join('')}</ul>`:`<p class="ks-empty">${L2('empty')}</p>`}</div>`;}
function refreshProfile(){document.querySelectorAll('.ks-prof').forEach(s=>{s.outerHTML=profileHtml();});bindFile();}
function bindFile(){const f=document.getElementById('ksFile');if(!f||f._b)return;f._b=1;
  f.addEventListener('change',()=>{const file=f.files&&f.files[0];if(!file)return;const rd=new FileReader();
    rd.onload=()=>{const im=new Image();im.onload=()=>{const z=192,c=document.createElement('canvas');c.width=c.height=z;const g=c.getContext('2d');
      const s=Math.min(im.width,im.height);g.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,z,z);S.photo=c.toDataURL('image/jpeg',0.78);push();refreshProfile();};im.src=rd.result;};rd.readAsDataURL(file);});}
function profSave(b){const n=document.getElementById('ksName'),bio=document.getElementById('ksBio'),a=document.getElementById('ksAge'),fv=document.getElementById('ksFav');
  if(n)S.name=n.value.trim().slice(0,40);if(bio)S.bio=bio.value.trim().slice(0,200);if(a)S.showAge=a.checked;if(fv)S.showFav=fv.checked;push();b.textContent='✓ '+L2('saved');setTimeout(refreshProfile,900);}
/*KK-PERF:kq-obs*/new MutationObserver(ms=>{let hit=false;for(const m of ms){if(m.target.nodeType===1&&m.target.closest&&m.target.closest('.kq-panel')){hit=true;break;}for(const n of m.addedNodes){if(n.nodeType===1&&(n.classList.contains('kq-panel')||n.querySelector('.kq-panel'))){hit=true;break;}}if(hit)break;}if(!hit)return;document.querySelectorAll('.kq-panel').forEach(pn=>{if(pn.querySelector('.ks-prof'))return;const h=pn.querySelector('.kq-h');
  const tmp=document.createElement('div');tmp.innerHTML=profileHtml();const sec=tmp.firstElementChild;if(h&&h.nextSibling)h.parentNode.insertBefore(sec,h.nextElementSibling?h.nextElementSibling.nextSibling:null);else pn.appendChild(sec);bindFile();});})
  .observe(document.documentElement,{childList:true,subtree:true});

/* ---------- people ---------- */
function sheet(inner){document.querySelectorAll('.ks-modal').forEach(m=>m.remove());const m=document.createElement('div');m.className='ks-modal';
  m.innerHTML=`<div class="ks-card ks-wide" role="dialog" aria-modal="true"><button type="button" class="ks-x" data-ksclose aria-label="${L2('close')}">✕</button>${inner}</div>`;
  m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-ksclose]'))m.remove();if(e.target.closest('[data-kkev]'))m.remove();});document.body.appendChild(m);}
function avatar(p){return p.photo?`<img loading="lazy" decoding="async" src="${esc(p.photo)}" alt="" class="ks-av">`:`<div class="ks-av ks-avph">${esc((p.name||'?').slice(0,1).toUpperCase())}</div>`;}
function peopleSheet(){const L=Object.entries(PUB).filter(([u,p])=>p&&p.name).sort((a,b)=>(b[1].updated||'').localeCompare(a[1].updated||''));
  sheet(`<h3>👥 ${L2('people')} <small>${L.length}</small></h3>${L.length?`<div class="ks-grid">${L.map(([u,p])=>`<button type="button" class="ks-person" data-ks="person" data-ksu="${esc(u)}">${avatar(p)}<b>${esc(p.name)}</b><small>${(p.going||[]).length} ${L2('goingN')} · ${Object.keys(p.rt||{}).length} ${L2('ratings').toLowerCase()}</small></button>`).join('')}</div>`:`<p class="ks-empty">${L2('noPeople')}</p>`}`);}
function personSheet(u){const p=PUB[u];if(!p)return;const fav=[...(p.genres||[]),...(p.types||[])];
  sheet(`<div class="ks-ph">${avatar(p)}<div><h3>${esc(p.name)}</h3>${p.age?`<small>${L2('age')} ${esc(p.age)}</small>`:''}${p.bio?`<p class="ks-bio">${esc(p.bio)}</p>`:''}</div></div>
   ${fav.length?`<h4>${L2('fav')}</h4><div class="ks-chips">${fav.map(f=>`<span class="ks-chip">${esc(typeof L==='function'?L(f):f)}</span>`).join('')}</div>`:''}${listsHtml(p,false)}`);}

/* ---------- live data ---------- */
(async()=>{try{const u=await window.claude?.use?.('user');if(u){try{UID=await u.id();}catch(e){}}
  DB=await window.claude?.use?.('db');
  if(DB)DB.collection('pub').onSnapshot(sn=>{const n={};sn.docs.forEach(d=>{const v=d.data();if(v&&v.vis==='public')n[d.id]=v;});PUB=n;
    if(UID&&PUB[UID]&&!S._synced){const r=PUB[UID];S._synced=1;['going','been'].forEach(k=>{(r[k]||[]).forEach(id=>{if(!S[k].includes(id))S[k].push(id);});});S.rt=Object.assign({},r.rt||{},S.rt);if(!S.photo&&r.photo)S.photo=r.photo;saveLocal();}
    AGG=null;rescore();},()=>{});
  if(DB&&UID&&S.vis==='public')push();}catch(e){}
  decorate();})();
try{const _r=render;render=function(){const r=_r.apply(this,arguments);decorate();return r;};}catch(e){}
new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.nodeType===1&&(n.classList.contains('kk-evm')||n.querySelector&&n.querySelector('.jg-card')))))decorate();}).observe(document.body,{childList:true,subtree:true});
/*KK-PERF:srv-rescore*/let SRsig;const srSig=d=>d&&(Object.keys(d.r||{}).length||Object.keys(d.g||{}).length)?JSON.stringify(d):'empty';
/* setServer used to re-render the whole app (all ~600 cards, then re-decorate them) even when the member-star / going data had not changed (the usual case) */
window.kkSocial={state:()=>S,agg,decorate,pub:()=>PUB,rescore,setServer:d=>{const prev=SRsig===undefined?srSig(SR):SRsig;SRsig=srSig(d);SR=d||null;AGG=null;if(SRsig!==prev)rescore();},saveLocal,refreshProfile,remember,typeOf,reviewsSheet,rateSheet,fullReview,push};
if(window.kkSB){const _sv=kkSB.server();if(_sv){SR=_sv;AGG=null;}}
decorate();
})();

