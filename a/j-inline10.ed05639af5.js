
/* KUBO ui2: theater/museum split, Kornering the Market header, member profile + age gate */
(function(){
/* ---------- categories: Theater & Arts / Museums & Aquariums ---------- */
const MUS=/\b(museum|museums|aquarium|aquariums|planetarium|exploratorium|moma|lacma|moca|getty|the broad|de young|legion of honor|autry|petersen|science center|academy of sciences|natural history|zoo)\b|博物館|美術館|水族館|科学館|museo|museu|acuario|acquario/i;
function recat(){try{
  EV.forEach(x=>{if(x._rc)return;x._rc=1;
    if(x.c==='Arts & Exhibits')x.c=MUS.test((x.v||'')+' '+(x.n||'')+' '+(x.nt||''))?'Museums & Aquariums':'Theater & Arts';
    else if(x.c==='Arts & Theater')x.c=MUS.test(x.v||'')?'Museums & Aquariums':'Theater & Arts';
    if(x.r==='hi'&&(x.a==='Big Island'||x.a==='Hawaiʻi Island')){const s=(x.v||'')+' '+(x.n||'');
      x.a=/Hilo|Volcano|P[aā]hoa|Kea[ʻ']?au|Puna|H[aā]m[aā]kua|Hon[oō]ka[ʻ']?a|Laup[aā]hoehoe|Pepe[ʻ']?ekeo|Kurtistown|Mountain View|Banyan|Ka[ʻ']?[uū]|N[aā][ʻ']?[aā]lehu|Pahala|Waiākea|Kapoho/i.test(s)?'Big Island · Hilo':'Big Island · Kona';}});
  if(typeof CAT_ORDER!=='undefined'&&!CAT_ORDER.includes('Theater & Arts')){
    const i=Math.max(0,CAT_ORDER.indexOf('Arts & Theater'));
    const rest=CAT_ORDER.filter(c=>c!=='Arts & Exhibits'&&c!=='Arts & Theater');
    CAT_ORDER.length=0;rest.forEach((c,k)=>{if(k===i)CAT_ORDER.push('Theater & Arts','Museums & Aquariums');CAT_ORDER.push(c);});
    if(!CAT_ORDER.includes('Theater & Arts'))CAT_ORDER.push('Theater & Arts','Museums & Aquariums');
    if(typeof CICON==='object'){CICON['Theater & Arts']=CICON['Arts & Theater']||'arts';CICON['Museums & Aquariums']=CICON['Arts & Exhibits']||'arts';}
    const T={'Theater & Arts':['演劇・アート','Teatro y arte','Teatro e arte'],'Museums & Aquariums':['博物館・水族館','Museos y acuarios','Musei e acquari']};
    [typeof JA!=='undefined'?JA:null,typeof ES!=='undefined'?ES:null,typeof IT!=='undefined'?IT:null].forEach((d,k)=>{if(d)for(const c in T)d[c]=T[c][k];});}
  /* one age per country: US 21+, Japan 20+, Spain 18+ on every age-limited or adult listing */
  EV.forEach(x=>{if(x._ag)return;x._ag=1;if(!(x.adult||x.age))return;if(x.age>=21||x.adult)x._ad=1;x.age=(x.r==='es'||x.r==='de'||x.r==='nl'||x.r==='uk'||x.r==='tw'||x.r==='mx'||x.r==='pa'||x.r==='nz'||x.r==='th'||x.r==='vn'||x.r==='idn'||x.r==='au'||x.r==='cr'||x.r==='col'||x.r==='za'||x.r==='sp'||x.r==='be'||x.r==='fr'||x.r==='it'||x.r==='pt')?18:x.r==='jp'?20:21;});
  autoPick();
}catch(e){window.kkRecatErr=String(e&&e.stack||e);}}
window.kkRecat=recat;
try{const _ia=isAdult;isAdult=function(x){return !!(x&&(x.adult||x._ad))||_ia(x);};}catch(e){}
/* KUBO Picks everywhere: reggae always; up to 5 preferred-genre/festival/food events per region; top 3 rated places per region & kind */

/* Korner score: 50% in-house (multi-source public rating + KUBO picks) and 50% members' star ratings.
   Members' half phases in over the first 3 ratings so one vote can't swing a listing. */
window.kkInHouse=function(x){if(!x)return null;const rt=x.rt!=null&&x.rt!==''?+x.rt:null;
  const kp=x.pick&&!x._ap;if(x.kpick)return 5;if(rt==null)return kp?4.5:null;const r5=rt>5?rt/2:rt;return Math.min(5,r5+(kp?0.25:0));};
window.kkScore=function(x,key){const ih=kkInHouse(x);const m=window.kkMember?kkMember(key||(x&&x.id)):null;
  if(!m||!m.n)return ih==null?null:{s:ih,ih,m:null,n:0};const avg=m.sum/m.n;if(ih==null)return {s:avg,ih:null,m:avg,n:m.n};
  const w=0.5*Math.min(1,m.n/3);return {s:(1-w)*ih+w*avg,ih,m:avg,n:m.n};};
const PLACE_KINDS=['Bikini Coffee'];
/* KK-PICKS: KPREF cap-5 pool removed */
const KPICKS=[/^grey area/i,/*KK-SEEDPICK*/ /\bseed\s*(?:swaps?|shows?|raves?|exchanges?|expos?|librar(?:y|ies)|fairs?|festivals?)\b|\bterpnami\b/i];const AQ=/aquarium|aquarius|sea life|artis|burgers.? zoo ocean|oceanarium|sealife/i;
/* KK-PICKS: KUBO Picks = Kimo's definition (not tied to any profile).
   Events: reggae, hip-hop, music festival, street fair, food festival, beer festival, or told directly
   (curated pick/kpick in the data, KPICKS names, or the admin "KUBO Pick" button).
   Food/places: top rated on BOTH Google and Yelp (see kkGYTop). No caps. */
const KK_EXCL=/\b(gay|lgbt\w*|queer|drag|pride)\b/i;
const KK_MUSIC_WORDS=/music|jazz|blues|beats|rhythm|sound|rave|edm|\bdj\b|concert|reggae|hip[\s-]?hop|\brock\b|folk|ultra|laneway|mutek|countdown|electronic|techno|samba|carnival|soul|funk|punk|metal/i;
function kkPickWhy(x){if(!x||x.adult||PLACE_KINDS.includes(x.c))return '';
  const n=String(x.n||''),c=x.c||'',g=x.g||'';
  /*KK-CANNAPICK*/if((c||'').toLowerCase()==='cannabis'||/\b(?:cannabis|marijuana)\b/i.test(n)||/\bhash\s*holes?\b/i.test(n)||/\bhashholes?\b/i.test(n)||/h@sh\s*h0le/i.test(n))return 'cannabis';
  /*KK-SEEDPICK: seed swaps / seed shows (e.g. Terpnami) are always KUBO Picks*/if(/\bseed\s*(?:swaps?|shows?|raves?|exchanges?|expos?|librar(?:y|ies)|fairs?|festivals?)\b|\bterpnami\b/i.test(n))return 'seeds';
  if((g==='Reggae/Island'||/\breggae\b/i.test(n))&&!/reggaet[oó]n/i.test(n))return 'reggae';
  const ex=KK_EXCL.test(n+' '+(x.nt||''));
  if(!ex&&(g==='Hip-Hop/Rap'||/\bhip[\s-]?hop\b/i.test(n)))return 'hiphop';
  if(ex)return '';
  if(/\b(beer|brew|ale|cider|craft beer)s?\b[^,;:]{0,25}\b(fest|festival|fair)\b|brewfest|beerfest|bierfest|oktoberfest/i.test(n))return 'beer';
  if(/\bstreet\s+(fair|faire|festival|fest|party|fiesta)\b|\bblock\s+party\b|stra(ss|ß)enfest|straatfeest|f[êe]te de (la )?rue|fiesta de la calle/i.test(n))return 'street';
  const fw=/\b(fest|festival|festa|feria|fair)\b|\w(fest|festival)\b/i;
  if(/\bfood\s*(&\s*\w+\s*)?(fest|festival|fair)\b|\bfood\s*fest|street food (fest|festival|market)|\b(wine|culinary|chili|bbq|barbecue|garlic|seafood|taco|ramen|pho|noodle|dumpling|chocolate|cheese|vegan)\s*(&\s*\w+\s*)?(fest|festival)\b|vegfest/i.test(n)
     ||(/\btaste of\b/i.test(n)&&/^(Food & Drink|Festivals|Markets|Community|Holiday)$/.test(c))
     ||(c==='Food & Drink'&&fw.test(n)))return 'food';
  if(((c==='Live Music'||c==='Nightlife')&&(fw.test(n)||/countdown japan|dreamstate|time warp/i.test(n))&&!/manifest/i.test(n))
     ||(c==='Festivals'&&(KK_MUSIC_WORDS.test(n)||(g&&g!=='Holiday'))))return 'music_fest';
  return '';}
window.kkPickWhy=kkPickWhy;
function kkGYTop(f){return !!(window.kkFoodGY&&kkFoodGY(f,true));}
function autoPick(){const M=(window.kkAdminPicks&&kkAdminPicks())||{};
  EV.forEach(x=>{
    if(x._cur===undefined){x._cur=(x.pick&&!x._ap)?1:0;x._kp0=x.kpick?1:0;}
    if(KPICKS.some(re=>re.test(x.n||''))){x._kp0=1;x._cur=1;}
    if(x.c==='Museums & Aquariums'&&AQ.test((x.n||'')+' '+(x.v||'')))x._aq=1;
    const why=kkPickWhy(x)||(PLACE_KINDS.includes(x.c)&&kkGYTop(x)?'gy':'');
    const auto=(x._cur||x._kp0||x._aq||why)?1:0;
    const m=M[x.id];
    x._mp=m===1?1:undefined;x._mu=m===0?1:undefined;
    x.pick=m===1?1:m===0?0:auto;
    x.kpick=m===1?1:m===0?0:(x._kp0?1:undefined);
    x._ap=(m==null&&!x._cur&&!x._kp0&&!x._aq&&why)?1:undefined;x._pr=why||undefined;});
  const live=EV.filter(x=>!expired(x));
  // places: keep the top-3 ranking label (x.top) used by the 21+ strip, but it no longer makes anything a pick
  const grp={};live.forEach(x=>{if(!PLACE_KINDS.includes(x.c)||(x.rt==null&&!(window.kkMember&&kkMember(x.id))))return;(grp[x.r+'|'+x.c]=grp[x.r+'|'+x.c]||[]).push(x);});
  for(const k in grp){const L=grp[k];const sc=x=>{const k=kkScore(x);return (k?k.s:+x.rt)*Math.log10(10+(+x.rcnt||0)+((k&&k.n)||0));};
    L.forEach(x=>{if(x._at||x.top){x.top=undefined;}});
    const rank=[...L].sort((a,b)=>(b.kpick?1:0)-(a.kpick?1:0)||sc(b)-sc(a));
    rank.slice(0,3).forEach((x,i)=>{x.top=i+1;x._at=1;});}
}
window.kkAutoPick=autoPick;

/* ---------- member profile + age rules ---------- */
const KEY='kk-profile';
const AGE={us:21,jp:20,es:18,de:18,nl:18,uk:18,tw:18,mx:18,nz:18,th:20,vn:18,idn:21,au:18,cr:18,col:18,za:18,sp:18,be:18,fr:18,it:18,pa:18,pr:21,pt:18};
const CTZ={us:'America/Los_Angeles',jp:'Asia/Tokyo',es:'Europe/Madrid',de:'Europe/Berlin',nl:'Europe/Amsterdam',uk:'Europe/London',tw:'Asia/Taipei',mx:'America/Mexico_City',nz:'Pacific/Auckland',th:'Asia/Bangkok',vn:'Asia/Ho_Chi_Minh',idn:'Asia/Makassar',au:'Australia/Sydney',cr:'America/Costa_Rica',col:'America/Bogota',za:'Africa/Johannesburg',sp:'Pacific/Fiji',be:'Europe/Brussels',fr:'Europe/Paris',it:'Europe/Rome',pa:'America/Panama',pr:'America/Puerto_Rico',pt:'Europe/Lisbon'};
const RTZ={hi:'Pacific/Honolulu',tx:'America/Chicago',co:'America/Denver',atl:'America/New_York',slc:'America/Denver',nola:'America/Chicago',ny:'America/New_York',mia:'America/New_York',jp:'Asia/Tokyo',es:'Europe/Madrid',de:'Europe/Berlin',nl:'Europe/Amsterdam',uk:'Europe/London',tw:'Asia/Taipei',mx:'America/Mexico_City',nz:'Pacific/Auckland',th:'Asia/Bangkok',vn:'Asia/Ho_Chi_Minh',idn:'Asia/Makassar',au:'Australia/Sydney',cr:'America/Costa_Rica',col:'America/Bogota',za:'Africa/Johannesburg',sp:'Pacific/Fiji',be:'Europe/Brussels',fr:'Europe/Paris',it:'Europe/Rome',pa:'America/Panama',pr:'America/Puerto_Rico',pt:'Europe/Lisbon'};
const MINREG=13;
let prof=null,legacy=null;try{const c0=JSON.parse(localStorage.getItem(KEY)||'null');if(c0&&c0.uid){if(window.kkSB&&kkSB.hasToken())prof=c0;}else if(c0)legacy=c0;}catch(e){}
let guest=null;try{guest=JSON.parse(localStorage.getItem('kk-guest')||'null');}catch(e){}
const dobOf=()=>prof&&prof.dob?prof.dob:(guest?(guest.dob||(guest.by+'-12-31')):null);
window.kkGuest=()=>guest;
window.kkProf=()=>prof;window.kkAgeYears=()=>{try{if(!prof||!prof.dob)return null;const d=new Date(prof.dob+'T00:00:00'),n=new Date();let a=n.getFullYear()-d.getFullYear();if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))a--;return a;}catch(e){return null;}};
const D={
 en:{signin:'Sign in',hi:'Hi',title:'Create your Korner profile',sub:'Browse everything for free. A profile unlocks My Korner, saving events, sharing and roundups.',name:'Name',email:'Email',dob:'Date of birth',why:'We use your date of birth only to check which adult sections you may open in each country (Spain 18+, Japan 20+, United States 21+). Your details are stored privately and never shown to other visitors.',go:'Create profile',cancel:'Not now',errName:'Please enter your name.',errEmail:'Please enter a valid email.',errDob:'Please enter a valid date of birth.',errYoung:'Sorry, you must be at least 13 to create a profile. You can still browse every event.',gateH:'Adults only',gateP:'Create a free profile (name, email, date of birth) so we can confirm your age for this section.',gateB:'Create profile',signedAs:'Signed in as',signout:'Sign out',members:'Download member list (CSV)',close:'Close',notYet:'Your profile is saved. This section opens on your birthday when you turn',savedLocal:'Profile saved on this device.',edit:'Edit profile',save:'Save',guestH:'Quick age check',guestP:'Enter your birth year to continue as a guest. Guests can browse, search and open every link; saving, sharing, roundups and downloads need a free profile.',by:'Birth year',guestGo:'Continue as guest',orCreate:'Create a free profile instead',errBy:'Please enter a 4-digit birth year.',needDay:'You turn the required age this year, so we need your exact date of birth.',guest:'Guest',guestTooYoung:'Thanks. This section is for ages',guestSaved:'Guest mode on. Enjoy browsing.'},
 es:{signin:'Entrar',hi:'Hola',title:'Crea tu perfil de Korner',sub:'Explora todo gratis. Un perfil desbloquea Mi Korner, guardar eventos, compartir y resúmenes.',name:'Nombre',email:'Correo electrónico',dob:'Fecha de nacimiento',why:'Usamos tu fecha de nacimiento solo para comprobar qué secciones para adultos puedes abrir en cada país (España 18+, Japón 20+, EE. UU. 21+). Tus datos se guardan en privado y nunca se muestran a otros visitantes.',go:'Crear perfil',cancel:'Ahora no',errName:'Escribe tu nombre.',errEmail:'Escribe un correo válido.',errDob:'Escribe una fecha de nacimiento válida.',errYoung:'Lo sentimos, necesitas al menos 13 años para crear un perfil. Puedes seguir explorando todos los eventos.',gateH:'Solo adultos',gateP:'Crea un perfil gratis (nombre, correo y fecha de nacimiento) para confirmar tu edad en esta sección.',gateB:'Crear perfil',signedAs:'Sesión de',signout:'Cerrar sesión',members:'Descargar lista de miembros (CSV)',close:'Cerrar',notYet:'Tu perfil está guardado. Esta sección se abre en tu cumpleaños cuando cumplas',savedLocal:'Perfil guardado en este dispositivo.',edit:'Editar perfil',save:'Guardar',guestH:'Verificación de edad',guestP:'Escribe tu año de nacimiento para continuar como invitado. Los invitados pueden ver, buscar y abrir todos los enlaces; guardar, compartir, resúmenes y descargas requieren un perfil gratis.',by:'Año de nacimiento',guestGo:'Continuar como invitado',orCreate:'Crear un perfil gratis',errBy:'Escribe un año de 4 cifras.',needDay:'Cumples la edad requerida este año, así que necesitamos tu fecha de nacimiento exacta.',guest:'Invitado',guestTooYoung:'Gracias. Esta sección es para mayores de',guestSaved:'Modo invitado activado.'},
 it:{signin:'Accedi',hi:'Ciao',title:'Crea il tuo profilo Korner',sub:'Sfoglia tutto gratis. Un profilo sblocca Il mio Korner, salvataggi, condivisioni e riepiloghi.',name:'Nome',email:'Email',dob:'Data di nascita',why:'Usiamo la data di nascita solo per verificare quali sezioni per adulti puoi aprire in ogni paese (Spagna 18+, Giappone 20+, USA 21+). I dati sono privati e non vengono mai mostrati ad altri visitatori.',go:'Crea profilo',cancel:'Non ora',errName:'Inserisci il tuo nome.',errEmail:'Inserisci un’email valida.',errDob:'Inserisci una data di nascita valida.',errYoung:'Spiacenti, servono almeno 13 anni per creare un profilo. Puoi comunque sfogliare tutti gli eventi.',gateH:'Solo adulti',gateP:'Crea un profilo gratuito (nome, email, data di nascita) per confermare l’età per questa sezione.',gateB:'Crea profilo',signedAs:'Accesso come',signout:'Esci',members:'Scarica elenco iscritti (CSV)',close:'Chiudi',notYet:'Il tuo profilo è salvato. Questa sezione si apre al tuo compleanno quando compirai',savedLocal:'Profilo salvato su questo dispositivo.',edit:'Modifica profilo',save:'Salva',guestH:'Verifica dell’età',guestP:'Inserisci l’anno di nascita per continuare come ospite. Gli ospiti possono sfogliare, cercare e aprire ogni link; salvataggi, condivisioni, riepiloghi e download richiedono un profilo gratuito.',by:'Anno di nascita',guestGo:'Continua come ospite',orCreate:'Crea un profilo gratuito',errBy:'Inserisci un anno di 4 cifre.',needDay:'Compi l’età richiesta quest’anno: serve la data di nascita esatta.',guest:'Ospite',guestTooYoung:'Grazie. Questa sezione è per chi ha almeno',guestSaved:'Modalità ospite attiva.'},
pt:{signin:'Entrar',hi:'Olá',title:'Crie o seu perfil do Korner',sub:'Navegue por tudo gratuitamente. Um perfil desbloqueia O meu Korner, guardar eventos, partilhar e resumos.',name:'Nome',email:'E-mail',dob:'Data de nascimento',why:'Usamos a sua data de nascimento apenas para verificar que secções para adultos pode abrir em cada país (Portugal e Espanha 18+, Japão 20+, Estados Unidos 21+). Os seus dados ficam guardados em privado e nunca aparecem a outros visitantes.',go:'Criar perfil',cancel:'Agora não',errName:'Introduza o seu nome.',errEmail:'Introduza um e-mail válido.',errDob:'Introduza uma data de nascimento válida.',errYoung:'Desculpe, tem de ter pelo menos 13 anos para criar um perfil. Pode continuar a ver todos os eventos.',gateH:'Apenas para adultos',gateP:'Crie um perfil gratuito (nome, e-mail e data de nascimento) para confirmarmos a sua idade nesta secção.',gateB:'Criar perfil',signedAs:'Sessão iniciada como',signout:'Terminar sessão',members:'Descarregar lista de membros (CSV)',close:'Fechar',notYet:'O seu perfil foi guardado. Esta secção abre no seu aniversário, quando fizer',savedLocal:'Perfil guardado neste dispositivo.',edit:'Editar perfil',save:'Guardar',guestH:'Verificação de idade',guestP:'Introduza o seu ano de nascimento para continuar como visitante. Os visitantes podem navegar, pesquisar e abrir todas as ligações; guardar, partilhar, resumos e descarregamentos exigem um perfil gratuito.',by:'Ano de nascimento',guestGo:'Continuar como visitante',orCreate:'Criar um perfil gratuito',errBy:'Introduza um ano com 4 dígitos.',needDay:'Completa a idade exigida este ano, por isso precisamos da data exata de nascimento.',guest:'Visitante',guestTooYoung:'Obrigado. Esta secção é para maiores de',guestSaved:'Modo de visitante ativado.'},
 nl:{"signin": "Inloggen", "hi": "Hoi", "title": "Maak je Korner-profiel aan", "sub": "Alles is gratis te bekijken. Met een profiel krijg je Mijn Korner, events bewaren, delen en overzichten.", "name": "Naam", "email": "E-mail", "dob": "Geboortedatum", "why": "We gebruiken je geboortedatum alleen om te checken welke onderdelen voor volwassenen je per land mag openen (Spanje 18+, Japan 20+, VS 21+). Je gegevens worden privé bewaard en nooit aan andere bezoekers getoond.", "go": "Profiel aanmaken", "cancel": "Niet nu", "errName": "Vul je naam in.", "errEmail": "Vul een geldig e-mailadres in.", "errDob": "Vul een geldige geboortedatum in.", "errYoung": "Sorry, je moet minstens 13 zijn om een profiel aan te maken. Je kunt nog steeds alle events bekijken.", "gateH": "Alleen voor volwassenen", "gateP": "Maak een gratis profiel aan (naam, e-mail, geboortedatum) zodat we je leeftijd voor dit onderdeel kunnen bevestigen.", "gateB": "Profiel aanmaken", "signedAs": "Ingelogd als", "signout": "Uitloggen", "members": "Ledenlijst downloaden (CSV)", "close": "Sluiten", "notYet": "Je profiel is opgeslagen. Dit onderdeel gaat open op je verjaardag, zodra je deze leeftijd bereikt:", "savedLocal": "Profiel opgeslagen op dit apparaat.", "edit": "Profiel bewerken", "save": "Opslaan", "guestH": "Snelle leeftijdscheck", "guestP": "Vul je geboortejaar in om als gast verder te gaan. Gasten kunnen alles bekijken, zoeken en elke link openen; voor bewaren, delen, overzichten en downloads heb je een gratis profiel nodig.", "by": "Geboortejaar", "guestGo": "Verder als gast", "orCreate": "Liever een gratis profiel aanmaken", "errBy": "Vul een geboortejaar van 4 cijfers in.", "needDay": "Je bereikt dit jaar de vereiste leeftijd, dus we hebben je exacte geboortedatum nodig.", "guest": "Gast", "guestTooYoung": "Bedankt. Dit onderdeel is alleen voor", "guestSaved": "Gastmodus aan. Veel plezier met kijken."},
 de:{signin:'Anmelden',hi:'Hallo',title:'Erstelle dein Korner-Profil',sub:'Alles ist kostenlos durchsuchbar. Ein Profil schaltet Mein Korner, Speichern, Teilen und Überblicke frei.',name:'Name',email:'E-Mail',dob:'Geburtsdatum',why:'Wir nutzen dein Geburtsdatum nur, um zu prüfen, welche Erwachsenenbereiche du in jedem Land öffnen darfst (Spanien 18+, Japan 20+, USA 21+). Deine Daten werden privat gespeichert und anderen Besuchern nie angezeigt.',go:'Profil erstellen',cancel:'Jetzt nicht',errName:'Bitte gib deinen Namen ein.',errEmail:'Bitte gib eine gültige E-Mail ein.',errDob:'Bitte gib ein gültiges Geburtsdatum ein.',errYoung:'Leider musst du mindestens 13 sein, um ein Profil zu erstellen. Du kannst weiterhin alle Events ansehen.',gateH:'Nur für Erwachsene',gateP:'Erstelle ein kostenloses Profil (Name, E-Mail, Geburtsdatum), damit wir dein Alter für diesen Bereich bestätigen können.',gateB:'Profil erstellen',signedAs:'Angemeldet als',signout:'Abmelden',members:'Mitgliederliste herunterladen (CSV)',close:'Schließen',notYet:'Dein Profil ist gespeichert. Dieser Bereich öffnet sich an deinem Geburtstag, wenn du',savedLocal:'Profil auf diesem Gerät gespeichert.',edit:'Profil bearbeiten',save:'Speichern',guestH:'Kurze Altersprüfung',guestP:'Gib dein Geburtsjahr ein, um als Gast fortzufahren. Gäste können alles ansehen, suchen und jeden Link öffnen; Speichern, Teilen, Überblicke und Downloads brauchen ein kostenloses Profil.',by:'Geburtsjahr',guestGo:'Als Gast fortfahren',orCreate:'Stattdessen kostenloses Profil erstellen',errBy:'Bitte gib ein vierstelliges Geburtsjahr ein.',needDay:'Du erreichst das erforderliche Alter dieses Jahr, daher brauchen wir dein genaues Geburtsdatum.',guest:'Gast',guestTooYoung:'Danke. Dieser Bereich ist ab',guestSaved:'Gastmodus aktiv.'},
 ja:{signin:'ログイン',hi:'こんにちは',title:'Kornerプロフィールを作成',sub:'閲覧は無料です。プロフィールを作成すると、マイKorner、保存、共有、まとめが使えます。',name:'お名前',email:'メールアドレス',dob:'生年月日',why:'生年月日は、各国で開ける成人向けセクション(スペイン18歳以上、日本20歳以上、米国21歳以上)の確認にのみ使用します。情報は非公開で保管され、他の訪問者には表示されません。',go:'プロフィールを作成',cancel:'あとで',errName:'お名前を入力してください。',errEmail:'有効なメールアドレスを入力してください。',errDob:'有効な生年月日を入力してください。',errYoung:'プロフィール作成は13歳以上の方が対象です。イベントの閲覧はそのままご利用いただけます。',gateH:'成人専用',gateP:'このセクションの年齢確認のため、無料プロフィール(名前・メール・生年月日)を作成してください。',gateB:'プロフィールを作成',signedAs:'ログイン中',signout:'ログアウト',members:'会員リストをダウンロード(CSV)',close:'閉じる',notYet:'プロフィールを保存しました。このセクションは次の誕生日に開きます。年齢:',savedLocal:'このデバイスにプロフィールを保存しました。',edit:'プロフィールを編集',save:'保存',guestH:'年齢確認',guestP:'生まれた年を入力するとゲストとして続けられます。ゲストは閲覧・検索・すべてのリンクが利用できます。保存・共有・まとめ・ダウンロードには無料プロフィールが必要です。',by:'生まれた年',guestGo:'ゲストとして続ける',orCreate:'無料プロフィールを作成',errBy:'4桁の年を入力してください。',needDay:'今年が対象年齢になる年のため、正確な生年月日が必要です。',guest:'ゲスト',guestTooYoung:'ありがとうございます。このセクションの対象年齢は',guestSaved:'ゲストモードになりました。'}
};
const T=k=>((D[(typeof st!=='undefined'&&st.lang)||'en']||D.en)[k])||D.en[k];
const country=()=>(typeof st!=='undefined'&&st.country)||'us';
function today(tz){return new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
function reached(dob,yrs,tz){const p=dob.split('-');return today(tz)>=((+p[0]+yrs)+'-'+p[1]+'-'+p[2]);}
function tzNow(){const c=country();if(c!=='us')return CTZ[c];const r=st.adultReg||(st.r!=='adult'?st.r:'');return RTZ[r]||CTZ.us;}
const minAge=()=>AGE[country()]||21;
const eligible=()=>{const d=dobOf();return !!d&&reached(d,minAge(),tzNow());};
const esc2=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function persist(p){prof=p;try{localStorage.setItem(KEY,JSON.stringify(p));}catch(e){}}
async function dbSave(p){try{const user=await window.claude?.use?.('user');const db=await window.claude?.use?.('db');if(!user||!db)return false;const id=await user.id();if(!id)return false;
  await db.doc('profiles/'+id).set({name:p.name,email:p.email,dob:p.dob,created:p.created,updated:new Date().toISOString(),country:country(),lang:st.lang||'en',v:1});return true;}catch(e){return false;}}
async function members(){try{const user=await window.claude?.use?.('user');if(!user||!(await user.isOwner()))return;const db=await window.claude?.use?.('db');const dl=await window.claude?.use?.('downloads');if(!db||!dl)return;
  const snap=await db.collection('profiles').get();const rows=snap.docs.map(d=>typeof d.data==='function'?d.data():d.data);
  const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';const cols=['name','email','dob','country','lang','created','updated'];
  const csv=[cols.join(',')].concat(rows.map(r=>cols.map(c=>q(r[c])).join(','))).join('\n');
  await dl.save({filename:'kimos-korner-members.csv',data:csv});}catch(e){}}
let isOwner=false;(async()=>{try{const u=await window.claude?.use?.('user');isOwner=!!(u&&await u.isOwner());}catch(e){}})();

const SBT={inH:'Sign in to KUBO',inS:'Sign in to use My Korner, saving, ratings, reviews and suggestions on any device.',pw:'Password',pwNew:'Password (8+ characters)',pwOpt:'New password (optional, 8+ characters)',inGo:'Sign in',magic:'Email me a sign-in link',magicUp:'Email me a sign-in link instead',toIn:'Already have an account? Sign in',toUp:'New here? Create a free profile',errPw:'Password must be at least 8 characters.',errPw1:'Please enter your password.',sentH:'Check your email',sentP:'We sent a link to',sentP2:'Open it to finish signing in. It can take a minute, so check spam too.',compH:'Finish your profile',compS:'Add your name and date of birth so we can check which adult sections you may open.',busy:'One moment…',exists:'That email already has an account. Sign in instead.',unconf:'Please confirm your email first. Use the link we sent when you signed up.',bad:'Email or password is incorrect.',noAcct:'There’s no account for that email yet. Create a free profile first.',rate:'Too many emails were sent. Please wait a few minutes and try again.',off:'Sign-in is unavailable right now. Please try again in a minute.',recover:'Choose a new password below.'};
function newsHtml(mode){try{return window.kkNewsHtml?window.kkNewsHtml(mode):'';}catch(e){return '';}}
function sbForm(mode,opts){const L0=prof||legacy||{};const ac=(a,b)=>`<div class="kka-alt">${a||''}${b||''}</div>`;
  const nm=`<label>${T('name')}<input name="n" autocomplete="name" value="${esc2(L0.name||'')}"></label>`;
  const em=`<label>${T('email')}<input name="e" type="email" autocomplete="email" value="${esc2(L0.email||'')}"></label>`;
  const db=`<label>${T('dob')}<input name="d" type="date" max="${today('Etc/UTC')}" autocomplete="bday" value="${esc2(L0.dob||'')}"></label>`;
  const pw=(lab,ac2)=>`<label>${lab}<input name="p" type="password" autocomplete="${ac2}" minlength="8"></label>`;
  const btns=go=>`<p class="kka-err" role="alert"></p><div class="kka-row"><button type="button" class="kka-b" data-kkaclose>${T('cancel')}</button><button type="submit" class="kka-b kka-p">${go}</button></div>`;
  if(mode==='in')return `<h2>${SBT.inH}</h2><p class="kka-s">${SBT.inS}</p><form class="kka-sb" data-mode="in" novalidate>${em}${pw(SBT.pw,'current-password')}${btns(SBT.inGo)}${ac(`<button type="button" class="kka-l" data-kkamagic>${SBT.magic}</button>`,`<button type="button" class="kka-l" data-kkamode="up">${SBT.toUp}</button>`)}</form>`;
  if(mode==='edit'||mode==='complete')return `<h2>${mode==='edit'?T('edit'):SBT.compH}</h2><p class="kka-s">${opts.recover?SBT.recover:mode==='edit'?(T('signedAs')+' '+esc2((prof&&prof.email)||'')):SBT.compS}</p><form class="kka-sb" data-mode="${mode}" novalidate>${nm}${db}<p class="kka-w">${T('why')}</p>${optHtml(mode)}${mode==='edit'?pw(SBT.pwOpt,'new-password'):''}${newsHtml(mode)}${btns(T('save'))}</form>`;
  return `<h2>${T('title')}</h2><p class="kka-s">${T('sub')}</p><form class="kka-sb" data-mode="up" novalidate>${nm}${em}${pw(SBT.pwNew,'new-password')}${db}<p class="kka-w">${T('why')}</p>${newsHtml('up')}${btns(T('go'))}${ac(`<button type="button" class="kka-l" data-kkamagic>${SBT.magicUp}</button>`,`<button type="button" class="kka-l" data-kkamode="in">${SBT.toIn}</button>`)}</form>`;}
function intNote(n){return n>=3?`${n} picked · your private “For you” feed is on`:`${n} picked · pick at least 3 interests to turn on your private feed`;}
function optHtml(mode){const K=window.kkKorner||{};const pf=(window.kkSB&&kkSB.profile&&kkSB.profile())||{};const io=K.interestOptions?K.interestOptions():{genres:[],types:[]};const cur=K.interests?K.interests():(pf.interests||[]);
  const all=[...io.genres,...io.types];const n=cur.filter(g=>all.includes(g)).length;
  return `<details class="kka-opt"${mode==='edit'?' open':''}><summary>More about you (optional)</summary>
  <label>Handle<input name="h" maxlength="30" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="e.g. kimo.k" value="${esc2(pf.handle||'')}"></label><p class="kka-w">3–30 characters: a–z, 0–9, _ and . Must be unique.</p>
  <label>Home city${K.homeSel?K.homeSel('kkaHome'):''}</label><p class="kka-w">Same as Home city in My Korner (used for Near me).</p>
  <label>Short bio<textarea name="b" maxlength="160" rows="2">${esc2(pf.bio||'')}</textarea></label>
  ${mode==='edit'&&window.kkSB&&kkSB.uid()?avHtml(pf):''}
  <div class="kka-lab">Interests</div><div class="kka-ints">${all.map(g=>`<button type="button" class="kka-int" data-kkint="${esc2(g)}" aria-pressed="${cur.includes(g)}">${esc2(g)}</button>`).join('')}</div><p class="kka-w kka-intn">${intNote(n)}</p></details>`;}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.kk-auth [data-kkint]');if(!b)return;e.preventDefault();b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');
  const f=b.closest('form');const n=f.querySelectorAll('[data-kkint][aria-pressed="true"]').length;const t=f.querySelector('.kka-intn');if(t)t.textContent=intNote(n);},true);
function avHtml(pf){const u=(pf&&pf.avatar)||'';return `<div class="kka-av"><span class="kka-avp">${u?`<img loading="lazy" decoding="async" src="${esc2(u)}" alt="" onerror="this.remove()">`:''}</span><div><label class="kka-b kka-avb">${u?'Change picture':'Add a profile picture'}<input type="file" accept="image/*" data-kkavfile hidden></label>${u?'<button type="button" class="kka-l" data-kkavdel>Remove</button>':''}<p class="kka-w kka-avs">Square crop, 512×512. Shown on your profile and in the header.</p></div></div>`;}
document.addEventListener('change',async e=>{const i=e.target.closest&&e.target.closest('.kk-auth [data-kkavfile]');if(!i||!i.files||!i.files[0])return;const w=i.closest('.kka-av');const s=w.querySelector('.kka-avs');
  s.textContent=SBT.busy;try{const url=await kkSB.uploadAvatar(i.files[0]);w.querySelector('.kka-avp').innerHTML=`<img loading="lazy" decoding="async" src="${esc2(url)}" alt="">`;s.textContent='Picture saved.';kkHdrAv();}catch(x){try{console.error('[kk] avatar',x);}catch(y){}s.textContent=(x&&x.message)||'Couldn’t save that picture.';}finally{i.value='';}});
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('.kk-auth [data-kkavdel]');if(!b)return;e.preventDefault();const w=b.closest('.kka-av');const s=w.querySelector('.kka-avs');
  try{await kkSB.removeAvatar();w.querySelector('.kka-avp').innerHTML='';b.remove();s.textContent='Picture removed.';kkHdrAv();}catch(x){s.textContent=(x&&x.message)||'Couldn’t remove the picture.';}},true);
function kkHdrAv(){let url='';try{const p=window.kkSB&&kkSB.uid()&&kkSB.profile();url=(p&&p.avatar)||'';}catch(x){}
  document.querySelectorAll('.kk-avatar').forEach(b=>{let im=b.querySelector('img.kk-avimg');
    if(url){if(!im){im=document.createElement('img');im.className='kk-avimg';im.alt='';im.decoding='async';im.referrerPolicy='no-referrer';im.onload=()=>b.classList.add('kk-hasav');im.onerror=()=>{b.classList.remove('kk-hasav');im.remove();};b.appendChild(im);}
      if(im.getAttribute('src')!==url){b.classList.remove('kk-hasav');im.src=url;}}
    else if(im){im.remove();b.classList.remove('kk-hasav');}});
  kkAvSize();}
function kkAvSize(){const r=document.documentElement;if(!r.classList.contains('kk-mob')){r.style.removeProperty('--kk-avm');return;}
  const wm=document.querySelector('.kk-hdr .kk-wm');if(!wm||!wm.offsetParent)return;let h=0;const o0=wm.querySelector('.o');if(o0)h=o0.getBoundingClientRect().height;
  if(!(h>8))try{const cs=getComputedStyle(wm);const c=document.createElement('canvas').getContext('2d');c.font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;const m=c.measureText('O');h=(m.actualBoundingBoxAscent||0)+(m.actualBoundingBoxDescent||0);}catch(x){}
  if(h>8){h=Math.round(h);if(r.style.getPropertyValue('--kk-avm')!==h+'px')r.style.setProperty('--kk-avm',h+'px');}}
window.kkHdrAv=kkHdrAv;
(function(){let n=0;const t=setInterval(()=>{kkHdrAv();if(++n>20)clearInterval(t);},500);addEventListener('resize',()=>kkAvSize());try{document.fonts&&document.fonts.ready.then(()=>kkAvSize());}catch(x){}
  const go=()=>{if(window.kkSB&&kkSB.on)kkSB.on(()=>setTimeout(kkHdrAv,0));else setTimeout(go,300);};go();})();
function kkPillText(t){if(!document.documentElement.classList.contains('kk-mob'))return t;
  const s=String(t).replace(/^(All of (the )?|Tod[oa]s? (o |a |os |as )?|Tutt[oa] (il |la |l’|l')?|Ganze? |Heel |Tous les |Toute? (le |la |les |l’|l')?|全)/,'').replace(/(全体|全国)$/,'');return s==='United Kingdom'?'UK':(s||t);}
function kkPillFit(){const n=document.querySelector('.kk-hdr .kk-rn');if(!n)return;n.style.fontSize='';if(!document.documentElement.classList.contains('kk-mob'))return;
  let fs=parseFloat(getComputedStyle(n).fontSize)||12;while(n.scrollWidth>n.clientWidth+0.5&&fs>10.5){fs-=0.5;n.style.fontSize=fs+'px';}}
window.kkPillText=kkPillText;window.kkPillFit=kkPillFit;addEventListener('resize',()=>setTimeout(kkPillFit,0));[800,2000,5000].forEach(ms=>setTimeout(kkPillFit,ms));try{document.fonts&&document.fonts.ready.then(()=>kkPillFit());}catch(x){}
function sentHtml(em){return `<h2>${SBT.sentH}</h2><p class="kka-s">${SBT.sentP} <b>${esc2(em)}</b>. ${SBT.sentP2}</p><div class="kka-row"><button type="button" class="kka-b kka-p" data-kkaclose>${T('close')}</button></div>`;}
async function sbMembers(){try{const rows=await kkSB.members();const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';const cols=['name','email','dob','created'];
  const csv=[cols.join(',')].concat(rows.map(r=>cols.map(c=>q(r[c])).join(','))).join('\n');await kkSB.downloads.save({filename:'kimos-korner-members.csv',data:csv});}catch(e){alert2('Couldn’t build the member list.');}}
function close(){document.querySelectorAll('.kk-auth').forEach(m=>m.remove());}
function openModal(opts){opts=opts||{};close();const m=document.createElement('div');m.className='kk-auth';
  let body;
  if(!prof&&opts.adult&&!opts.full){const yr=+today(tzNow()).slice(0,4);body=`<h2>${T('guestH')} · ${minAge()}+</h2><p class="kka-s">${T('guestP')}</p><form class="kka-gform" novalidate><label>${T('by')}<input name="y" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="${yr-25}" value="${guest?guest.by:''}"></label><label class="kka-gd" hidden>${T('dob')}<input name="gd" type="date" max="${today('Etc/UTC')}"></label><p class="kka-w kka-gdn" hidden>${T('needDay')}</p><p class="kka-err" role="alert"></p><div class="kka-row"><button type="button" class="kka-b" data-kkaclose>${T('cancel')}</button><button type="submit" class="kka-b kka-p">${T('guestGo')}</button></div></form><div class="kka-row" style="justify-content:center;margin-top:10px"><button type="button" class="kka-b" data-kkacreate>${T('orCreate')}</button></div>`;}
  else if(opts.sent){body=sentHtml(opts.sent);}
  else if(prof&&(opts.edit||opts.complete||!prof.dob)){body=sbForm(opts.edit?'edit':'complete',opts);}
  else if(prof){body=`<h2>${T('hi')}, ${esc2(prof.name.split(' ')[0])}</h2><p class="kka-s">${T('signedAs')} ${esc2(prof.email)}</p><div class="kka-row"><button type="button" class="kka-b" data-kkaedit>${T('edit')}</button><button type="button" class="kka-b" data-kkaout>${T('signout')}</button>${(isOwner||prof.admin)?`<button type="button" class="kka-b" data-kkamem>${T('members')}</button>`:''}<button type="button" class="kka-b kka-p" data-kkaclose>${T('close')}</button></div>`;}
  else{body=sbForm(opts.mode||(localStorage.getItem('kk-sb-owner')?'in':'up'),opts);}
  m.innerHTML=`<div class="kka-c" role="dialog" aria-modal="true">${body}</div>`;document.body.appendChild(m);m._opts=opts;
  const f=m.querySelector('form');if(f)setTimeout(()=>{try{(f.n||f.e||f.y).focus();}catch(x){}},50);}
document.addEventListener('submit',e=>{const f=e.target.closest&&e.target.closest('.kk-auth form.kka-gform');if(!f)return;e.preventDefault();e.stopImmediatePropagation();
  const er=f.querySelector('.kka-err');const y=+f.y.value.trim();const now=+today(tzNow()).slice(0,4);
  if(!(y>=1900&&y<=now)){er.textContent=T('errBy');return;}
  const border=[18,20,21].some(a=>now-y===a);const gdL=f.querySelector('.kka-gd');let dob=null;
  if(border){if(gdL.hidden){gdL.hidden=false;f.querySelector('.kka-gdn').hidden=false;f.gd.value=y+'-01-01';f.gd.focus();return;}
    const d=f.gd.value;if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||+d.slice(0,4)!==y){er.textContent=T('errDob');return;}dob=d;}
  guest={by:y,dob,at:new Date().toISOString()};try{localStorage.setItem('kk-guest',JSON.stringify(guest));}catch(x){}
  const opts=f.closest('.kk-auth')._opts||{};close();refresh(true);
  if(eligible()){if(opts.then)try{opts.then();}catch(x){}}else alert2(T('guestTooYoung')+' '+minAge()+'+.');},true);
const sbErr=x=>{const c=(x&&x.code)||'',m=String((x&&x.message)||x||'');
  if(c==='invalid_credentials'||/invalid login/i.test(m))return SBT.bad;if(c==='email_not_confirmed'||/not confirmed/i.test(m))return SBT.unconf;
  if(c==='user_already_exists'||/already registered/i.test(m))return SBT.exists;if(c==='otp_disabled'||/signups not allowed/i.test(m))return SBT.noAcct;
  if(/rate.?limit/i.test(c+' '+m))return SBT.rate;return m||SBT.off;};
function sbDone(opts){close();refresh(true);try{render();}catch(x){}
  if(opts.then){const ok=opts.adult?eligible():true;if(ok){try{opts.then();}catch(x){}}else if(opts.adult){alert2(T('notYet')+' '+minAge()+'.');}}}
function sbVal(f,mode,er,magic){const g=k=>f[k]?f[k].value.trim():'';const o={name:g('n'),email:g('e'),password:f.p?f.p.value:'',dob:g('d')};o.newsletter=!!(f.querySelector('[data-kknewson]')||(typeof window!=='undefined'&&(window.__kkNewsPending||window.__kkNewsFromBtn)));
  if(mode!=='in'&&o.name.length<2){er.textContent=T('errName');return null;}
  if((mode==='up'||mode==='in')&&!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(o.email)){er.textContent=T('errEmail');return null;}
  if(mode!=='in'){if(!/^\d{4}-\d{2}-\d{2}$/.test(o.dob)||o.dob>today('Etc/UTC')||+o.dob.slice(0,4)<1900){er.textContent=T('errDob');return null;}
    if(!reached(o.dob,MINREG,'Pacific/Honolulu')){er.textContent=T('errYoung');return null;}}
  if((mode==='edit'||mode==='complete')&&f.querySelector('.kka-opt')){o.extra=true;o.handle=g('h').toLowerCase();o.bio=(f.b?f.b.value.trim():'');
    if(o.handle&&!/^[a-z0-9_.]{3,30}$/.test(o.handle)){er.textContent='Handle: 3–30 characters, only a–z, 0–9, _ and .';return null;}
    if(o.bio.length>160){er.textContent='Bio: 160 characters max.';return null;}
    o.interests=[...f.querySelectorAll('[data-kkint][aria-pressed="true"]')].map(b=>b.dataset.kkint);
    const hs=f.querySelector('[data-kqhome]');o.home=hs&&hs.value?hs.value.slice(hs.value.indexOf('|')+1):null;}
  if(!magic){if(mode==='up'&&o.password.length<8){er.textContent=SBT.errPw;return null;}if(mode==='in'&&!o.password){er.textContent=SBT.errPw1;return null;}
    if(mode==='edit'&&o.password&&o.password.length<8){er.textContent=SBT.errPw;return null;}}
  return o;}
async function sbRun(f,magic){const mode=f.dataset.mode;const er=f.querySelector('.kka-err');const box=f.closest('.kk-auth');const opts=(box&&box._opts)||{};
  const o=sbVal(f,mode,er,magic);if(!o)return;
  if(!window.kkSB||!kkSB.available()){er.textContent=SBT.off;return;}
  const bs=[...f.querySelectorAll('button')];bs.forEach(b=>b.disabled=true);er.textContent=SBT.busy;
  try{
    if(magic){await kkSB.magic(o.email,mode==='up'?{name:o.name,dob:o.dob}:null);openModal(Object.assign({},opts,{sent:o.email}));return;}
    if(mode==='up'){const r=await kkSB.signUp(o);if(r.existing){er.textContent=SBT.exists;return;}if(r.session){sbDone(opts);return;}openModal(Object.assign({},opts,{sent:o.email}));return;}
    if(mode==='in'){await kkSB.signIn(o.email,o.password);if(prof&&!prof.dob){openModal(Object.assign({},opts,{complete:true}));return;}sbDone(opts);return;}
    if(o.extra&&window.kkKorner&&kkKorner.setInterests)kkKorner.setInterests(o.interests);
    await kkSB.updateProfile(o);if(window.kkSBProfileExtraErr){er.textContent='Saved your name and date of birth. '+window.kkSBProfileExtraErr;return;}sbDone(opts);
  }catch(x){er.textContent=sbErr(x);}
  finally{bs.forEach(b=>b.disabled=false);if(er.textContent===SBT.busy)er.textContent='';}}
document.addEventListener('submit',e=>{const f=e.target.closest&&e.target.closest('.kk-auth form.kka-sb');if(!f)return;e.preventDefault();sbRun(f,false);});
function alert2(msg){const t=document.getElementById('toast');if(t){t.textContent=msg;t.hidden=false;setTimeout(()=>{t.hidden=true;},5000);}}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
  if(t.closest('[data-kkaclose]')||t===document.querySelector('.kk-auth')){close();return;}
  if(t.closest('[data-kkaout]')){(async()=>{try{if(window.kkSB)await kkSB.signOut();}catch(x){}prof=null;try{localStorage.removeItem(KEY);}catch(x){}close();refresh(true);try{location.reload();}catch(x){}})();return;}
  if(t.closest('[data-kkaedit]')){openModal({edit:true});return;}
  if(t.closest('[data-kkamode]')){const o=(document.querySelector('.kk-auth')||{})._opts||{};openModal(Object.assign({},o,{mode:t.closest('[data-kkamode]').dataset.kkamode,full:true,sent:null}));return;}
  if(t.closest('[data-kkamagic]')){const bx=t.closest('.kk-auth');const f=bx&&bx.querySelector('form.kka-sb');if(f)sbRun(f,true);return;}
  if(t.closest('[data-kkacreate]')){const o=(document.querySelector('.kk-auth')||{})._opts||{};openModal(Object.assign({},o,{full:true}));return;}
  if(t.closest('[data-kkamem]')){((window.kkSB&&kkSB.isAdminNow())?sbMembers:members)();return;}
  if(t.closest('[data-kkprofile],[data-kkauth]')){e.preventDefault();openModal({adult:!!t.closest('[data-kkauth]'),then:()=>{try{render();}catch(x){}}});return;}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});

/* sign-in required for member features (browsing stays open) */
const SEL='[data-ks],[data-kkmyk],[data-save],[data-share],#copyRound,[data-kxsharepicks],[data-kxshare],[data-kqopenpanel],[data-kkgo="korner"],[data-kqcal],[data-kksuggest],[data-kqopen],#group [data-v="near"],[data-kzopen="trip"],[data-kz="mode"][data-v="trip"],[data-kz="tnew"],[data-kz="tcopy"],[data-copyround],[data-ics],a[href^="https://calendar.google.com/"],a[href^="https://outlook.live.com/calendar"]';
window.addEventListener('click',e=>{if(prof)return;const el=e.target.closest&&e.target.closest(SEL+(guest?'':',.adult-tab[data-r="adult"]'));if(!el)return;
  e.preventDefault();e.stopImmediatePropagation();openModal({adult:el.matches('.adult-tab'),full:!el.matches('.adult-tab'),then:()=>{try{el.click();}catch(x){}}});},true);

/* adult gate */
try{renderGate=function(){const need=st.r==='adult'&&!st.ageOk;$('gate').hidden=!need;$('content').hidden=need;
  if(need)$('gate').innerHTML=`<div class="gate"><h2>${T('gateH')} ${minAge()}+</h2><p>${T('guestP')}</p><button type="button" data-kkauth>${T('guestGo')}</button></div>`;};}catch(e){}
try{Object.defineProperty(st,'ageOk',{configurable:true,get:()=>eligible(),set:()=>{}});}catch(e){}

let sig='';
function refresh(force){try{
  const under=(!!prof||!!guest)&&!eligible();document.documentElement.classList.toggle('kk-underage',under);
  if(under&&st.r==='adult'){st.r=country()==='jp'?'jp':country()==='es'?'es':country()==='de'?'de':country()==='nl'?'nl':country()==='nz'?'nz':country()==='th'?'th':country()==='vn'?'vn':country()==='idn'?'idn':country()==='au'?'au':country()==='cr'?'cr':country()==='col'?'col':country()==='za'?'za':country()==='sp'?'sp':country()==='be'?'be':country()==='fr'?'fr':country()==='it'?'it':country()==='mx'?'mx':country()==='pa'?'pa':country()==='pr'?'pr':country()==='tw'?'tw':country()==='uk'?'uk':country()==='pt'?'pt':'bay';try{render();}catch(e){}}
  document.querySelectorAll('.tools').forEach(t=>{let b=t.querySelector('[data-kkprofile]');if(!b){b=document.createElement('button');b.type='button';b.className='tool kk-prof';b.setAttribute('data-kkprofile','');t.insertBefore(b,t.firstChild);}
    {const _t='👤 '+(prof?prof.name.split(' ')[0]:guest?T('guest')+' · '+T('signin'):T('signin'));if(b.dataset.kkPerfTxt!==_t){b.textContent=_t;b.dataset.kkPerfTxt=_t;}}/*KK-PERF:i10-loops*/});
  sig=country()+'|'+eligible()+'|'+(prof?1:guest?2:0)+'|'+(st.lang||'');}catch(e){}}
function post(){try{refresh();}catch(e){}}
window.kkOpenAuth=o=>openModal(o);
window.kkAuthSet=function(p){if(p){persist(p);legacy=null;}else{if(!prof){refresh(true);return;}prof=null;try{localStorage.removeItem(KEY);}catch(e){}}
  refresh(true);try{render();}catch(e){}if(p&&!p.dob&&!document.querySelector('.kk-auth'))openModal({complete:true});};

/* Kornering the Market */
function market(){try{document.querySelectorAll('.kk-kotm').forEach(x=>x.remove());
  if(st.cat!=='Markets')return;const h=document.querySelector('#list .day h2');if(!h)return;
  h.style.display='flex';h.style.justifyContent='space-between';h.style.alignItems='baseline';h.style.gap='12px';
  h.insertAdjacentHTML('beforeend','<span class="kk-kotm">Kornering the Market</span>');}catch(e){}}


/* Arrange: owner drags any list (events within a day, KUBO Picks, museums) into a custom order, saved for everyone */
const AR={on:false,ord:{},db:null,owner:false};
const arKey=()=>'list__'+(st.r==='adult'?'adult-'+(st.adultReg||st.country):st.r);
const arId=el=>el.dataset.kkev||(el.querySelector('[data-save]')||{}).dataset?.save||el.dataset.jgname||'';
const AR_SEL=[['#list section.day',':scope > article.ev'],['.pick-row',':scope > .pick'],['.kk-mus .jg-list',':scope > .jg-card']];
function arApply(){try{const L=AR.ord[arKey()];
  AR_SEL.forEach(([cs,is])=>document.querySelectorAll(cs).forEach(c=>{const kids=[...c.querySelectorAll(is)];
    if(L&&L.length){const rk=new Map(L.map((id,i)=>[id,i]));const ranked=kids.filter(k=>rk.has(arId(k)));
      if(ranked.length>1){const slots=ranked.map(k=>kids.indexOf(k));const sorted=[...ranked].sort((a,b)=>rk.get(arId(a))-rk.get(arId(b)));
        const nk=[...kids];slots.forEach((s,i)=>nk[s]=sorted[i]);const anchor=kids[kids.length-1].nextSibling;nk.forEach(k=>c.insertBefore(k,anchor));}}
    kids.forEach(k=>{k.classList.toggle('kk-arr',AR.on);let h=k.querySelector(':scope > .kk-arh');
      if(AR.on&&!h){k.insertAdjacentHTML('afterbegin','<span class="kk-arh" title="Drag to reorder" aria-label="Drag to reorder">⠿</span>');}
      else if(!AR.on&&h)h.remove();});}));
  const b=document.getElementById('kkArrBtn');if(b){b.hidden=!AR.owner;b.setAttribute('aria-pressed',AR.on);b.textContent=AR.on?'✓ Done arranging':'⇅ Arrange';}
  else if(AR.owner){const tools=document.querySelector('.tools');if(tools)tools.insertAdjacentHTML('beforeend','<button type="button" id="kkArrBtn" class="kk-arrbtn" aria-pressed="false">⇅ Arrange</button>');}
}catch(e){}}
function arSave(c,is){const key=arKey();const seq=[...c.querySelectorAll(is)].map(arId).filter(Boolean);const L=(AR.ord[key]||[]).filter(id=>!seq.includes(id));
  let pos=L.length;const old=AR.ord[key]||[];const firstOld=old.findIndex(id=>seq.includes(id));if(firstOld>=0)pos=Math.min(pos,old.slice(0,firstOld).filter(id=>!seq.includes(id)).length);
  L.splice(pos,0,...seq);AR.ord[key]=L.slice(0,3000);
  clearTimeout(AR.t);AR.t=setTimeout(async()=>{try{if(AR.db)await AR.db.doc('foodorder/'+key).set({ids:AR.ord[key],updated:new Date().toISOString()});}catch(e){}},600);}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#kkArrBtn');if(!b)return;e.preventDefault();e.stopPropagation();AR.on=!AR.on;document.documentElement.classList.toggle('kk-arranging',AR.on);arApply();},true);
document.addEventListener('click',e=>{if(AR.on&&e.target.closest&&e.target.closest('.kk-arr')&&!e.target.closest('.kk-arh')){const a=e.target.closest('a,button');if(a&&!a.id){e.preventDefault();e.stopPropagation();}}},true);
let ad=null;
document.addEventListener('pointerdown',e=>{if(!AR.on)return;const h=e.target.closest&&e.target.closest('.kk-arh');if(!h)return;const it=h.parentElement;const sel=AR_SEL.find(([cs,is])=>it.parentElement&&it.parentElement.matches(cs));if(!sel)return;
  ad={it,c:it.parentElement,is:sel[1],id:e.pointerId};it.classList.add('kk-dragging');try{h.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();e.stopPropagation();},true);
document.addEventListener('pointermove',e=>{if(!ad||e.pointerId!==ad.id)return;e.preventDefault();
  const u=document.elementFromPoint(e.clientX,e.clientY);const over=u&&[...ad.c.querySelectorAll(ad.is)].find(k=>k.contains(u));
  if(over&&over!==ad.it){const r=over.getBoundingClientRect();const row=Math.abs(r.top-ad.it.getBoundingClientRect().top)<r.height/2;
    const after=row?(e.clientX>r.left+r.width/2):(e.clientY>r.top+r.height/2);ad.c.insertBefore(ad.it,after?over.nextSibling:over);}
  if(e.clientY<70)window.scrollBy(0,-14);else if(e.clientY>innerHeight-70)window.scrollBy(0,14);},{passive:false});
function adEnd(e){if(!ad||(e&&e.pointerId!==ad.id))return;ad.it.classList.remove('kk-dragging');arSave(ad.c,ad.is);ad=null;}
document.addEventListener('pointerup',adEnd);document.addEventListener('pointercancel',adEnd);
(async()=>{try{const u=await window.claude?.use?.('user');AR.owner=!!(u&&((await u.isOwner())||(await u.canEdit())));}catch(e){}
  try{if(location.hash==='#arrange-test')AR.owner=true;}catch(e){}
  try{AR.db=await window.claude?.use?.('db');if(AR.db)AR.db.collection('foodorder').onSnapshot(sn=>{sn.docs.forEach(d=>{const v=d.data();if(d.id.startsWith('list__')&&v&&Array.isArray(v.ids))AR.ord[d.id]=v.ids;});if(!ad)arApply();},()=>{});}catch(e){}
  arApply();})();

/* numeric date on every listing (visible when the day header has scrolled away) */
const numDate=(d,r)=>{const m=d.getMonth()+1,dd=d.getDate();return (r==='es'||r==='de'||r==='nl'||r==='uk'||r==='pt'||r==='mx'||r==='pa'||r==='nz'||r==='th'||r==='vn'||r==='idn'||r==='au'||r==='cr'||r==='col'||r==='za'||r==='sp'||r==='be'||r==='fr'||r==='it')?(r==='es'||r==='uk'||r==='pt'||r==='mx'||r==='pa'||r==='nz'||r==='th'||r==='vn'||r==='idn'||r==='au'||r==='cr'||r==='col'||r==='za'||r==='sp'||r==='be'||r==='fr'||r==='it'?dd+'/'+m:dd+'.'+m+'.'):m+'/'+dd;};
try{const _row=row;row=function(x,d){const h=_row.apply(this,arguments);try{if(!d||!x)return h;const tag='<span class="kk-nd">'+numDate(d,x.r)+'</span>';return h.replace('<div class="main">','<div class="main">'+tag);}catch(e){return h;}};}catch(e){}
/* links inside pick boxes go straight to Spotify / Instagram instead of opening the event */
window.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a.pk-l');if(a)e.stopImmediatePropagation();},true);
/* phone: the dropped-down Filters panel closes once you scroll away from it */
(function kkFiltScroll(){let y0=null;
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-kkfilt]'))setTimeout(()=>{const f=document.querySelector('.filters');y0=f&&f.classList.contains('kk-fopen')?window.scrollY:null;},0);},true);
  window.addEventListener('scroll',()=>{if(y0==null||!document.documentElement.classList.contains('kk-mob'))return;const f=document.querySelector('.filters');if(!f||!f.classList.contains('kk-fopen')){y0=null;return;}
    const r=f.getBoundingClientRect();if(Math.abs(window.scrollY-y0)>120&&(r.bottom<60||r.top>innerHeight-60||Math.abs(window.scrollY-y0)>Math.max(260,f.offsetHeight))){f.classList.remove('kk-fopen');y0=null;}},{passive:true});})();
/* keep expandable panels (museums open this day, etc.) open across live refreshes */
const OPEN=new Set();const dkey=d=>{const s=d.closest('section.day');const h=s&&s.querySelector('h2,h3');return (d.className||'')+'|'+(h?h.textContent.trim():'');};
document.addEventListener('toggle',e=>{const d=e.target;if(!(d instanceof HTMLDetailsElement))return;const k=dkey(d);if(d.open)OPEN.add(k);else OPEN.delete(k);},true);
new MutationObserver(m=>{if(!OPEN.size)return;for(const x of m)for(const n of x.addedNodes)if(n.nodeType===1&&(n.tagName==='DETAILS'||n.querySelector&&n.querySelector('details'))){reopen();return;}}).observe(document.documentElement,{childList:true,subtree:true});
function reopen(){if(!OPEN.size)return;document.querySelectorAll('details').forEach(d=>{if(!d.open&&OPEN.has(dkey(d)))d.open=true;});}
const _r=render;render=function(){recat();const y=window.scrollY;const r=_r.apply(this,arguments);post();market();arApply();reopen();if(OPEN.size&&Math.abs(window.scrollY-y)>2)window.scrollTo(0,y);return r;};
setInterval(()=>{const s0=sig;const cur=country()+'|'+eligible()+'|'+(prof?1:guest?2:0)+'|'+(st.lang||'');if(cur!==s0&&s0){try{render();}catch(e){}}},15000);
try{render();}catch(e){}
let __kkHid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){__kkHid=Date.now();return;}if(__kkHid&&Date.now()-__kkHid>600000){try{render();}catch(e){}}});
})();

;(function(){window.__kkCol=window.__kkCol||{};function tog(h){const k=h.getAttribute('data-kkcol');window.__kkCol[k]=!window.__kkCol[k];const row=h.nextElementSibling;const c=!!window.__kkCol[k];h.setAttribute('aria-expanded',String(!c));if(row)row.hidden=c;}
document.addEventListener('click',function(e){const h=e.target.closest&&e.target.closest('[data-kkcol]');if(h){e.preventDefault();tog(h);}},true);
document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[data-kkcol]')){e.preventDefault();tog(e.target);}});})();

;try{if(typeof CAT_ORDER!=='undefined'&&!CAT_ORDER.includes('Hula'))CAT_ORDER.splice(Math.max(0,CAT_ORDER.indexOf('Festivals')+1),0,'Hula');if(typeof CICON==='object')CICON['Hula']='festivals';if(typeof CAT_ORDER!=='undefined'&&!CAT_ORDER.includes('Kids & Family'))CAT_ORDER.splice(Math.max(0,CAT_ORDER.indexOf('Community')),0,'Kids & Family');if(typeof CICON==='object')CICON['Kids & Family']='kids';}catch(e){}

