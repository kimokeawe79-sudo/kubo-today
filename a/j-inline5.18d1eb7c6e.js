
/* KUBO guides: food (KUBO picks first, then top rated up to 33), art and area guide.
   One component, rendered in both the web and phone views, plus "Eat nearby" for each event. */
(function(){
const DATA=JSON.parse(document.getElementById('kkguides').textContent);
const MAXF=33;
const T={
 en:{food:'Food',art:'Art & museums',guide:'Guide',map:'Map',site:'Website',noRes:'No reservations',check:'Check website for reservations',
   tickets:'Tickets',info:'Details',tbc:'Dates to confirm',pick:"KUBO PICK",artPick:"KUBO PICK",ongoing:'Now – ',
   noArt:'No art shows or museums listed here yet. More are being added.',eat:'Eat nearby',more:'See all food in',hrsNote:'Same area as this event. Opening hours aren\u2019t verified yet, so check before you go.',
   foodNote:'KUBO Picks first, then the best-rated spots in KUBO cuisine order (ramen and Japanese, other Asian, Italian, Latin). Showing 33 places. Ratings shown only where a source listed one.'},
 ja:{food:'グルメ',art:'アート・美術館',guide:'ガイド',map:'地図',site:'公式サイト',noRes:'予約不可',check:'予約はウェブサイトで確認',
   tickets:'チケット',info:'詳細',tbc:'日程要確認',pick:'クボのおすすめ',artPick:'クボのおすすめ',ongoing:'開催中 – ',
   noArt:'このエリアのアート情報は準備中です。',eat:'近くのグルメ',more:'グルメ一覧：',hrsNote:'イベント会場と同じエリアのお店です。営業時間は未確認のため、お出かけ前にご確認ください。',
   foodNote:'クボのおすすめを先頭に、ラーメン・和食、アジア料理、イタリアン、ラテンの順で高評価店を最大33件掲載。評価は情報源に記載がある場合のみ表示。'}
, es:{food:'Comida',art:'Arte y museos',guide:'Guía',map:'Mapa',site:'Web',noRes:'Sin reservas',check:'Reservas en su web',tickets:'Entradas',info:'Detalles',tbc:'Fechas por confirmar',pick:'SELECCIÓN DE KUBO',artPick:'SELECCIÓN DE KUBO',ongoing:'Hasta – ',
   noArt:'Todavía no hay arte ni museos aquí. Se están añadiendo más.',eat:'Comer cerca',more:'Ver toda la comida en',hrsNote:'Misma zona que el evento. Comprueba el horario antes de ir.',
   foodNote:'Primero la selección de KUBO, luego los sitios mejor valorados en su orden de cocina (ramen y japonesa, otra asiática, italiana, latina), hasta 33. Valoraciones solo cuando una fuente las publica.'},
 it:{food:'Cibo',art:'Arte e musei',guide:'Guida',map:'Mappa',site:'Sito',noRes:'Senza prenotazione',check:'Prenota sul sito',tickets:'Biglietti',info:'Dettagli',tbc:'Date da confermare',pick:'SCELTA DI KUBO',artPick:'SCELTA DI KUBO',ongoing:'Fino a – ',
   noArt:'Ancora nessuna mostra o museo qui. Ne stiamo aggiungendo altri.',eat:'Mangiare vicino',more:'Tutto il cibo a',hrsNote:"Stessa zona dell'evento. Controlla gli orari prima di andare.",
   foodNote:'Prima le scelte di KUBO, poi i locali meglio recensiti nel suo ordine di cucina (ramen e giapponese, altre asiatiche, italiana, latina), fino a 33. Valutazioni solo se una fonte le riporta.'},
pt:{food:'Comida',art:'Arte e museus',guide:'Guia',map:'Mapa',site:'Site',noRes:'Sem reservas',check:'Reserve no site',tickets:'Bilhetes',info:'Detalhes',tbc:'Datas por confirmar',pick:'ESCOLHA DO KUBO',artPick:'ESCOLHA DO KUBO',ongoing:'Até – ',
   noArt:'Ainda não há arte nem museus listados aqui. Estão a ser acrescentados mais.',eat:'Comer por perto',more:'Ver toda a comida em',hrsNote:'Mesma zona do evento. Os horários ainda não foram verificados, por isso confirme antes de ir.',
   foodNote:'Primeiro as escolhas do KUBO, depois os locais mais bem avaliados, pela ordem de cozinhas dele (ramen e japonesa, outras asiáticas, italiana, latina), até 33. Notas só quando uma fonte as indica.'},
 nl:{"food": "Eten", "art": "Kunst & musea", "guide": "Gids", "map": "Kaart", "site": "Website", "noRes": "Geen reservering", "check": "Check de website voor reserveren", "tickets": "Tickets", "info": "Details", "tbc": "Data nog niet bevestigd", "pick": "KUBO PICK", "artPick": "KUBO PICK", "ongoing": "Nu – ", "noArt": "Hier staan nog geen kunstshows of musea. Er komen er meer bij.", "eat": "Eten in de buurt", "more": "Alle eetadressen in", "hrsNote": "Zelfde gebied als dit event. Openingstijden zijn nog niet gecontroleerd, dus check ze voordat je gaat.", "foodNote": "Eerst KUBO Picks, daarna de best beoordeelde plekken in KUBO keukenvolgorde (ramen en Japans, andere Aziatische, Italiaanse, Latijns-Amerikaanse keuken), tot 33. Beoordelingen alleen waar een bron er een noemde."},
 de:{food:'Essen',art:'Kunst & Museen',guide:'Guide',map:'Karte',site:'Website',noRes:'Keine Reservierung',check:'Reservierung auf der Website prüfen',tickets:'Tickets',info:'Details',tbc:'Termine zu bestätigen',pick:'KUBO PICK',artPick:'KUBO PICK',ongoing:'Bis – ',
   noArt:'Hier sind noch keine Kunstshows oder Museen gelistet. Weitere folgen.',eat:'Essen in der Nähe',more:'Alles Essen in',hrsNote:'Gleiches Gebiet wie das Event. Öffnungszeiten sind noch nicht geprüft, bitte vorher nachsehen.',
   foodNote:'Zuerst KUBO Picks, dann die bestbewerteten Lokale in KUBO Küchenreihenfolge (Ramen und Japanisch, andere asiatische, italienische, lateinamerikanische Küche), bis zu 33. Bewertungen nur, wenn eine Quelle sie nennt.'}
};
const GJA={kanto:'関東',kansai:'関西',chubu:'中部・北陸',west:'西日本・九州・沖縄',north:'北海道・東北'};
const state={};
const ja=()=>typeof isJA==='function'&&isJA();
const L=()=>T[(typeof st==='object'&&T[st.lang])?st.lang:'en'];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^https?:\/\//i.test(u||'')?u:'';
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const ART_RX=/art|exhibit|museum|gallery|teamlab|graffiti|street|banksy|murakami|kaws|mural|biennale|triennale|アート|展|美術|ギャラリー/i;
const PICK_RX=/graffiti|street art|street-art|urban|banksy|murakami|kaws|teamlab|mural|hip.?hop|sneaker|streetwear|anime|manga|グラフィティ|ストリート|村上/i;
const CU=[/ramen|tsukemen|mazemen|saimin|soba|udon|noodle/i,/sushi|sashimi|kaisen|poke|seafood/i,/yakiniku|korean|izakaya|yakitori|tempura|tonkatsu|kaiseki|japanese|okonomiyaki|gyutan|teppan|unagi|eel|wagyu/i,/thai|vietnam|pho|indian|curry|burmese|lao/i,/italian|pizza|pasta/i,/mexican|taco|puerto|latin|brazil/i];
const cuRank=c=>{for(let i=0;i<CU.length;i++)if(CU[i].test(c||''))return i;return CU.length;};
const ORDER={};let CAN_EDIT=false,DB=null;
/* KK-PICKS food rule: a listing is an automatic KUBO Pick only when top rated on BOTH Google and Yelp.
   Reads grt/gcnt + yrt/ycnt (new fields; filled once the Google Places + Yelp hookup is approved),
   else parses "Google 4.6 (1,234)" / "Yelp 4.5 (321)" from rsrc, else uses rt when rsrc is labelled Google or Yelp. */
const KK_GY={g:4.5,gn:100,y:4.5,yn:50};
function kkRtOf(f,src,fr,fc){const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isNaN(n)?null:n;};
  if(f[fr]!=null&&f[fr]!==''){return {r:num(f[fr]),n:f[fc]!=null?parseInt(String(f[fc]).replace(/[^\d]/g,''),10):null};}
  const t=String(f.rsrc||'');const m=t.match(new RegExp(src+'\\s*:?\\s*([0-5](?:[.,]\\d)?)(?:\\s*★)?(?:\\s*\\(([\\d.,]+)\\s*(k)?)?','i'));
  if(m){let n=m[2]?parseFloat(m[2].replace(/,/g,'')):null;if(n!=null&&m[3])n*=1000;return {r:num(m[1]),n:n==null?null:Math.round(n)};}
  if(f.rt!=null&&new RegExp('^\\s*'+src+'\\b','i').test(t)&&!t.includes('·')&&!t.includes(';'))return {r:num(f.rt),n:null};
  return {r:null,n:null};}
function kkFoodGY(f,check){if(!f)return false;const g=kkRtOf(f,'Google','grt','gcnt'),y=kkRtOf(f,'Yelp','yrt','ycnt');
  const ok=g.r!=null&&y.r!=null&&g.r>=KK_GY.g&&y.r>=KK_GY.y&&(g.n==null||g.n>=KK_GY.gn)&&(y.n==null||y.n>=KK_GY.yn);
  if(check)return ok;
  if(f._fcur===undefined)f._fcur=f.pick?1:0;
  f._gy=ok?1:undefined;f.pick=!!(f._fcur||ok);f._ap=(!f._fcur&&ok)?1:undefined;return ok;}
window.kkFoodGY=kkFoodGY;window.KK_GY=KK_GY;
function rankedFood(a,reg){const add=(window.kkFoodAdds&&reg&&kkFoodAdds[reg+'__'+a.k])||[];const gone=add.filter(x=>x.closed).map(x=>x.en);const base=rankedFoodBase(add.length?Object.assign({},a,{fd:a.fd.map(f=>{const u=add.find(x=>x.en===f.en&&!x.closed);return u?Object.assign({},f,u):f;}).concat(add.filter(x=>!x.closed&&!a.fd.some(f=>f.en===x.en))).filter(f=>!gone.includes(f.en))}):a);const o=reg&&ORDER[reg+'__'+a.k];if(!o||!o.length)return base;
  const by=new Map(base.map(f=>[f.en,f]));const out=[];o.forEach(n=>{if(by.has(n)){out.push(by.get(n));by.delete(n);}});return out.concat([...by.values()]);}
function rankedFoodBase(a){a.fd.forEach(f=>kkFoodGY(f));const picks=a.fd.filter(f=>f.pick),rest=a.fd.filter(f=>!f.pick).map((f,i)=>({f,i}));
  const _ks=f=>{const k=window.kkScore?kkScore(f,'food:'+f.en):null;return (k?k.s:(f.rt||0));};/*KK-PICKS: no My Korner food boost*/rest.sort((x,y)=>_ks(y.f)-_ks(x.f)||cuRank(x.f.cu)-cuRank(y.f.cu)||x.i-y.i);
  return picks.concat(rest.map(x=>x.f)).slice(0,Math.max(MAXF,picks.length));}
const nm=x=>ja()&&x.ja?x.ja:(x.en||x.ja);
const alt=x=>ja()?(x.ja&&x.en&&x.ja!==x.en?x.en:''):(x.ja&&x.ja!==x.en?x.ja:'');
function fmtD(d){const [y,m,dd]=d.split('-').map(Number);const dt=new Date(Date.UTC(y,m-1,dd,12));
  return ja()?`${m}月${dd}日`:dt.toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});}
function hostLabel(u,t){try{const h=new URL(u).hostname.replace(/^www\./,'');if(/tabelog/.test(h))return 'Tabelog';if(/opentable/.test(h))return 'OpenTable';if(/resy/.test(h))return 'Resy';if(/yelp/.test(h))return 'Yelp';
  if(/hamoni|savorjapan|byfood|tripadvisor|jasumo|trip\.com|tablejourney|gurunavi|hotpepper|wanderlog/.test(h))return h.split('.')[0].replace(/^./,c=>c.toUpperCase());}catch(e){}return t.site;}
function resLabel(r,t){if(!r)return '';if(/check/i.test(r))return t.check;if(/no reserv|walk-in/i.test(r))return t.noRes;if(/^https?:/i.test(r)){const h=r.replace(/^https?:\/\/(www\.)?/,'').split('/')[0];return 'Reservations: '+(/opentable/.test(h)?'OpenTable':/resy/.test(h)?'Resy':/exploretock|tock/.test(h)?'Tock':/thefork|eltenedor/.test(h)?'TheFork':/yelp/.test(h)?'Yelp':h);}return r;}
const WDN=['sun','mon','tue','wed','thu','fri','sat'];
function hoursLine(f){if(!f.hrs||typeof f.hrs!=='object')return '';const k=WDN[(window.kkDay||new Date()).getDay()];const h=f.hrs[k];if(!h)return '';return `<div class="jg-m"><b>${window.kkDay?'That day':'Today'}: ${esc(h)}</b></div>`;}
const TD=f=>{const m=window.kkTD;return (m&&f&&m[(f.en||'')+'|'+(f.ad||'')])||null;};
const tdHas=(f,w)=>{const d=TD(f);if(!d)return false;return w==='to'?d[0]===1:w==='dl'?d[1]===1:(d[0]===1||d[1]===1);};
const TDL={en:['Takeout & Delivery','Takeout','Delivery','All','Only places where takeout or delivery was confirmed on the restaurant’s own website or a delivery-app listing (checked Nov 2026). Places not listed here may still offer it, so check before you go.','No confirmed places for this filter in this area yet.'],
 es:['Para llevar y a domicilio','Para llevar','A domicilio','Todos','Solo locales donde se confirmó comida para llevar o a domicilio en su web o en una app de reparto (revisado nov. 2026). Otros locales pueden ofrecerlo también.','Aún no hay locales confirmados para este filtro en esta zona.'],
 ja:['テイクアウト・デリバリー','テイクアウト','デリバリー','すべて','店の公式サイトまたはデリバリーアプリでテイクアウト・デリバリーを確認できた店のみ（2026年11月確認）。ここにない店でも対応している場合があります。','このエリアで確認済みの店はまだありません。'],
 de:['Abholung & Lieferung','Zum Mitnehmen','Lieferung','Alle','Nur Lokale, bei denen Abholung oder Lieferung auf der eigenen Website des Restaurants oder in einer Liefer-App bestätigt wurde (geprüft Nov. 2026). Nicht aufgeführte Lokale bieten es eventuell auch an, also vorher nachsehen.','Für diesen Filter gibt es in dieser Gegend noch keine bestätigten Lokale.'],fr:['À emporter & livraison','À emporter','Livraison','Tout','Uniquement les adresses dont la vente à emporter ou la livraison a été confirmée sur le site du restaurant ou dans une appli de livraison (vérifié en nov. 2026). Les adresses absentes de la liste peuvent aussi le proposer : vérifiez avant d’y aller.','Aucune adresse confirmée pour ce filtre dans ce secteur pour l’instant.'],it:['Asporto e consegna','Asporto','Consegna','Tutti','Solo locali in cui asporto o consegna sono confermati sul sito del ristorante o su un’app di consegna (verificato a nov. 2026). Anche i locali non elencati potrebbero offrirli: controlla prima di andare.','Ancora nessun locale confermato per questo filtro in questa zona.'],
 pt:['Take-away e entrega','Take-away','Entrega','Todos','Só locais onde o take-away ou a entrega foram confirmados no site do restaurante ou numa app de entregas (verificado em nov. 2026). Locais que não estão aqui também podem ter: confirme antes de ir.','Ainda não há locais confirmados para este filtro nesta zona.'],nl:['Afhalen & bezorgen','Afhalen','Bezorgen','Alle','Alleen plekken waar afhalen of bezorgen is bevestigd op de eigen website van het restaurant of in een bezorgapp (gecontroleerd nov. 2026). Plekken die hier niet staan, bieden het misschien ook aan: check het even.','Nog geen bevestigde plekken voor dit filter in dit gebied.'],zh:['外帶與外送','外帶','外送','全部','只列出已在餐廳官網或外送平台頁面確認提供外帶或外送的店家（2026年11月查核）。未列出的店家也可能提供，出發前請先確認。','此區目前尚無符合此篩選的已確認店家。'],"th":["สั่งกลับบ้านและเดลิเวอรี","สั่งกลับบ้าน","เดลิเวอรี","ทั้งหมด","แสดงเฉพาะร้านที่ยืนยันแล้วว่ามีบริการสั่งกลับบ้านหรือเดลิเวอรีบนเว็บไซต์ของร้านเองหรือในแอปเดลิเวอรี (ตรวจสอบเมื่อ พ.ย. 2026) ร้านที่ไม่อยู่ในรายการนี้อาจมีบริการเช่นกัน โปรดตรวจสอบก่อนไป","ยังไม่มีร้านที่ยืนยันแล้วสำหรับตัวกรองนี้ในย่านนี้"],"vi":["Mang về & giao hàng","Mang về","Giao hàng","Tất cả","Chỉ gồm những quán đã xác nhận có mang về hoặc giao hàng trên trang web của chính quán hoặc trên ứng dụng giao đồ ăn (kiểm tra tháng 11/2026). Quán không có trong danh sách vẫn có thể có dịch vụ này, nên hãy kiểm tra trước khi đi.","Chưa có quán nào được xác nhận cho bộ lọc này ở khu vực này."],"id":["Bawa pulang & antar","Bawa pulang","Antar","Semua","Hanya tempat yang layanan bawa pulang atau antarnya sudah dikonfirmasi di situs restoran sendiri atau di aplikasi pesan antar (dicek Nov 2026). Tempat yang tidak tercantum di sini mungkin tetap menyediakannya, jadi cek dulu sebelum pergi.","Belum ada tempat terkonfirmasi untuk filter ini di area ini."],"ca":["Per emportar i a domicili","Per emportar","A domicili","Tots","Només locals on s’ha confirmat el servei per emportar o a domicili al web del restaurant o en una app de repartiment (revisat el nov. 2026). Els locals que no surten aquí també el poden oferir, així que comprova-ho abans d’anar-hi.","Encara no hi ha locals confirmats per a aquest filtre en aquesta zona."],"af":["Wegneem en aflewering","Wegneem","Aflewering","Alles","Slegs plekke waar wegneem of aflewering op die restaurant se eie webwerf of 'n afleweringsapp-inskrywing bevestig is (nagegaan Nov 2026). Plekke wat nie hier gelys is nie, bied dit dalk ook aan, so maak seker voor jy gaan.","Nog geen bevestigde plekke vir hierdie filter in hierdie gebied nie."],"zu":["Ukuthatha nokulethwa","Ukuthatha","Ukulethwa","Konke","Izindawo kuphela lapho ukuthatha noma ukulethwa kuqinisekisiwe kuwebhusayithi yerestshurenti uqobo noma ohlwini lwe-app yokulethwa (kuhlolwe ngoNov 2026). Izindawo ezingekho lapha zingase zikunikeze nazo, ngakho hlola ngaphambi kokuthi uhambe.","Azikho izindawo eziqinisekisiwe zalesi sihlungi kule ndawo okwamanje."],"mi":["Tango atu me te tuku kai","Tango atu","Tuku kai","Katoa","Ko ngā wāhi anake i manatokona te tango atu, te tuku kai rānei i te pae tukutuku ake o te wharekai, i tētahi rārangi taupānga tuku kai rānei (i tirohia i Whiringa-ā-rangi 2026). Tērā pea ka whakaratoa tonutia e ētahi wāhi kāore i konei, nō reira me tirotiro i mua i tō haere.","Kāore anō he wāhi kua manatokona mō tēnei tātari i tēnei takiwā."],"fj":["Kauta yani kei na Vakauta mai","Kauta yani","Vakauta mai","Kece","Na vanua ga e vakadeitaki kina na kauta yani se vakauta mai ena mataveilawa ni valenikana se ena dua na app ni vakauta kakana (vakadeitaki ena Noveba 2026). E rawa ni ra vakarautaka tale ga na vanua e sega ni lisi tu eke, mo taroga ni bera ni o lako.","E se sega ni dua na vanua e vakadeitaki me baleta na ivakasivi oqo ena tikina oqo."],"sm":["Ave i fafo ma Tiliva","Ave i fafo","Tiliva","Uma","Naʻo nofoaga ua faʻamaonia ai le ave i fafo po o le tiliva i le upega tafaʻilagi a le faleʻaiga po o se lisi i se app tiliva (siaki Novema 2026). O nofoaga e lē o lisiina iinei e ono maua pea, o lea ia siaki ae e te leʻi alu.","E leʻi iai ni nofoaga faʻamaonia mo lenei filifiliga i lenei vaega."],"to":["Toʻo ʻave mo e ʻAve ki ʻapi","Toʻo ʻave","ʻAve ki ʻapi","Kotoa","Ko e ngaahi feituʻu pē kuo fakapapauʻi ai ʻa e toʻo ʻave pe ʻave ki ʻapi ʻi he uepisaiti ʻa e falekaiʻanga pe ha lisi ʻi ha app ʻave meʻakai (sivi ʻi Nōvema 2026). ʻE ala ʻoatu pē ia ʻe he ngaahi feituʻu ʻoku ʻikai ʻi he lisi heni, ko ia vakaiʻi kimuʻa pea ke ʻalu.","ʻOku teʻeki ai ha feituʻu fakapapauʻi ki he fili ko ʻeni ʻi he feituʻu ko ʻeni."]};
const tdL=i=>{const lg=(typeof st==='object'&&st&&st.lang)||'en';const r=TDL[lg]||TDL.en;return r[i]||TDL.en[i];};
function tdTags(f){const d=TD(f);if(!d||!(d[0]===1||d[1]===1))return '';const tg=(on,cls,lab,src)=>on?(safeUrl(src)?`<a class="jg-tag ${cls}" href="${esc(src)}" target="_blank" rel="noopener" title="Source">${esc(lab)}</a>`:`<span class="jg-tag ${cls}">${esc(lab)}</span>`):'';
  return `<div class="jg-tags jg-td">${tg(d[0]===1,'jg-to',tdL(1),d[2])}${tg(d[1]===1,'jg-dl',tdL(2),d[3])}</div>`;}
function tdAll(a,reg){const add=(window.kkFoodAdds&&reg&&kkFoodAdds[reg+'__'+a.k])||[];const gone=new Set(add.filter(x=>x.closed).map(x=>x.en));const r=rankedFood(a,reg);const seen=new Set(r.map(f=>f.en));return r.concat(a.fd.filter(f=>!seen.has(f.en)&&!gone.has(f.en))).filter(f=>tdHas(f,'any'));}
function togoHtml(reg,a,s,t){const all=tdAll(a,reg);const w=s.td||'all';const n={all:all.length,to:all.filter(f=>tdHas(f,'to')).length,dl:all.filter(f=>tdHas(f,'dl')).length};
  const list=w==='all'?all:all.filter(f=>tdHas(f,w));
  const sub=[['all',tdL(3)],['to',tdL(1)],['dl',tdL(2)]].map(([k,l])=>`<button type="button" class="jg-chip jg-tdf" data-jgr="${reg}" data-jgtd="${k}" aria-pressed="${w===k}">${esc(l)} <small>${n[k]}</small></button>`).join('');
  return `<div class="jg-tdbar" role="group" aria-label="${esc(tdL(0))}">${sub}</div>${list.length?`<div class="jg-list">${list.map((f,i)=>foodCard(f,i,t,false)).join('')}</div>`:`<div class="jg-empty">${esc(tdL(5))}</div>`}<p class="jg-note">${esc(tdL(4))}</p>`;}
function foodCard(f,i,t,edit){kkFoodGY(f);const q=encodeURIComponent((f.en||f.ja)+' '+(f.adj||f.ad||f.nb||''));const w=safeUrl(f.w);
  const ad=ja()&&f.adj?f.adj:(f.ad&&!/check/i.test(f.ad)?f.ad:(f.adj||''));const rt=f.rt!=null?`${(function(n){n=+n;if(!isFinite(n))return String(f.rt);if(n>5)n=n/2;return (Math.round(n*10)/10).toFixed(1);})(f.rt)}${f.rsrc?' · '+f.rsrc.replace(/\s*\(.*\)$/,''):''}`:'';
  const rs=resLabel(f.rs,t);const ot=f.pick&&!w?`https://www.opentable.com/s?term=${encodeURIComponent(f.en+' '+f.nb)}`:'';
  return `<article class="jg-card${f.pick?' kp':''}${edit?' jg-ed':''}" data-jgname="${esc(f.en)}">${edit?`<div class="jg-edbar"><button type="button" class="jg-drag" aria-label="Drag to reorder" title="Drag to reorder">⠿</button><button type="button" class="jg-mv" data-jgmv="-1" aria-label="Move up">▲</button><button type="button" class="jg-mv" data-jgmv="1" aria-label="Move down">▼</button></div>`:''}<div class="jg-k"><span class="jg-n">#${i+1}</span>${f.cu?' · '+esc(f.cu):''}${f.nb?' · '+esc(f.nb):''}</div><h3>${esc(nm(f))}</h3>${alt(f)?`<div class="jg-alt">${esc(alt(f))}</div>`:''}
  ${ad?`<div class="jg-m">${esc(ad)}</div>`:''}<div class="jg-tags">${f._os==='open'?'<span class="jg-tag jg-open">Open around showtime</span>':''}${f.pick?`<span class="jg-tag jg-pk">${esc(t.pick)}</span>`:''}${window.kkFoodFav&&kkFoodFav(f)?'<span class="jg-tag jg-fy">For you</span>':''}${f.uv?`<span class="jg-tag warn"><span class="ic" data-ic="clock"></span>Not yet confirmed open</span>`:''}${rt?`<span class="jg-tag">★ ${esc(rt)}</span>`:''}${(()=>{const k=window.kkScore?kkScore(f,'food:'+f.en):null;return k&&k.n?`<span class="jg-tag jg-kks">Korner ★ ${k.s.toFixed(1)} · ${k.n} member${k.n>1?'s':''}</span>`:'';})()}${rs?`<span class="jg-tag">${esc(rs)}</span>`:''}</div>
  ${hoursLine(f)}${tdTags(f)}
  <div class="jg-acts">${w?`<a class="jg-btn pri" href="${esc(w)}" target="_blank" rel="noopener">${esc(hostLabel(w,t))}</a>`:''}<a class="jg-btn${w?'':' pri'}" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Google</a><a class="jg-btn" href="https://www.yelp.com/search?find_desc=${encodeURIComponent(f.en||f.ja)}&find_loc=${encodeURIComponent(f.nb||'')}" target="_blank" rel="noopener">Yelp</a>${safeUrl(f.ig)?`<a class="jg-btn" href="${esc(f.ig)}" target="_blank" rel="noopener">Instagram</a>`:''}${safeUrl(f.dd)?`<a class="jg-btn" href="${esc(f.dd)}" target="_blank" rel="noopener">DoorDash</a>`:''}${safeUrl(f.ue)?`<a class="jg-btn" href="${esc(f.ue)}" target="_blank" rel="noopener">Uber Eats</a>`:''}${ot?`<a class="jg-btn" href="${esc(ot)}" target="_blank" rel="noopener">OpenTable</a>`:''}</div></article>`;}
function artEventCard(e,t){const v=ja()&&e.vja?e.vja:(e.ven||e.vja);const td=today();const u=safeUrl(e.u),tx=safeUrl(e.tix);
  const w=e.s<td&&e.e>td?t.ongoing+fmtD(e.e):(e.e&&e.e!==e.s?fmtD(e.s)+' – '+fmtD(e.e):fmtD(e.s));
  return `<article class="jg-card"><div class="jg-k jg-when">${esc(w)}</div><h3>${esc(nm(e))}</h3>${alt(e)?`<div class="jg-alt">${esc(alt(e))}</div>`:''}<div class="jg-m">${esc(v)}</div>${e.p?`<div class="jg-m">${esc(e.p)}</div>`:''}
  <div class="jg-tags"><span class="jg-tag">Museums & Aquariums</span>${e.tbc||/unconfirm|not confirmed|approx|infer/i.test(e.nt||'')?`<span class="jg-tag warn">${esc(t.tbc)}</span>`:''}</div>
  <div class="jg-acts">${tx?`<a class="jg-btn pri" href="${esc(tx)}" target="_blank" rel="noopener">${esc(t.tickets)}</a>`:''}${u?`<a class="jg-btn${tx?'':' pri'}" href="${esc(u)}" target="_blank" rel="noopener">${esc(t.info)}</a>`:''}</div></article>`;}
function artPlaceCard(p,t){const w=safeUrl(p.w);const q=encodeURIComponent(p.en+' '+(p.ad||p.town||''));
  return `<article class="jg-card"><div class="jg-k">${esc(p.kind||'')}${p.town?' · '+esc(p.town):''}</div><h3>${esc(p.en)}</h3>${p.nt?`<div class="jg-m">${esc(p.nt)}</div>`:''}${p.ad?`<div class="jg-m">${esc(p.ad)}</div>`:''}
  
  <div class="jg-acts"><a class="jg-btn pri" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">${esc(t.map)}</a>${w?`<a class="jg-btn" href="${esc(w)}" target="_blank" rel="noopener">${esc(t.site)}</a>`:''}</div></article>`;}
function html(reg){const R=DATA[reg];if(!R)return '';const t=L();const s=state[reg]||(state[reg]={area:R.areas[0].k,tab:'food'});
  let a=R.areas.find(x=>x.k===s.area)||R.areas[0];const td=today();
  const artEv=(a.ev||[]).filter(e=>(e.e||e.s)>=td&&(e.c==='Arts & Theater'||e.c==='Theater & Arts'||ART_RX.test(e.en+' '+e.ja+' '+e.ven)));
  const artN=artEv.length+(a.art||[]).length;const hasGuide=a.gd&&(a.gd.en||[]).length;
  const tdN=tdAll(a,reg).length;const tabs=[['food',t.food,a.fd.length?Math.min(a.fd.length,Math.max(MAXF,a.fd.filter(f=>f.pick).length)):0],['togo',tdL(0),tdN],['art',t.art,artN],['guide',t.guide,hasGuide?'':null]].filter(x=>x[2]!==null&&(x[0]!=='art'||artN||reg==='jp'||reg==='hi'));
  if(!tabs.find(x=>x[0]===s.tab))s.tab='food';
  const groups=Object.keys(R.groups);
  const chips=groups.map(g=>{const as=R.areas.filter(x=>x.g===g);if(!as.length)return '';
    return `<div class="jg-grp">${groups.length>1?`<span>${esc(ja()&&GJA[g]?GJA[g]:R.groups[g][0])}</span>`:''}${as.map(x=>`<button type="button" class="jg-chip" data-jgr="${reg}" data-jga="${x.k}" aria-pressed="${x.k===a.k}">${esc(ja()?x.ja:x.en)}${x.fd.some(f=>f.pick)?' <i aria-hidden="true">★</i>':''}</button>`).join('')}</div>`;}).join('');
  const tb=tabs.map(([k,l,n])=>`<button type="button" class="jg-tab" data-jgr="${reg}" data-jgt="${k}" aria-pressed="${s.tab===k}">${esc(l)}${n!==''&&n!=null?` <small>${n}</small>`:''}</button>`).join('');
  let body;
  if(s.tab==='togo'){body=togoHtml(reg,a,s,t);}
  else if(s.tab==='food'){const ed=CAN_EDIT;body=`${CAN_EDIT?`<div class="jg-edrow"><span class="jg-note" style="margin:0">Owner: drag any box by ⠿ (or use ▲▼) to reorder. Numbers update and the order is saved for everyone.</span><span class="jg-save" aria-live="polite"></span></div>`:''}<div class="jg-edrow"><button type="button" class="jg-btn" data-kxfoodlink="${reg}-${a.k}">Copy link to this list</button></div><div class="jg-list" data-jgorder="${reg}__${a.k}">${rankedFood(a,reg).slice(0,Math.max(MAXF,a.fd.filter(f=>f.pick).length)).map((f,i)=>foodCard(f,i,t,ed)).join('')}</div><p class="jg-note">${esc(t.foodNote.replace(/33/g,String(Math.min(a.fd.length,Math.max(MAXF,a.fd.filter(f=>f.pick).length)))))}</p>`;}
  else if(s.tab==='art')body=artN?`<div class="jg-list">${artEv.map(e=>artEventCard(e,t)).join('')}${(a.art||[]).map(p=>artPlaceCard(p,t)).join('')}</div>`:`<div class="jg-empty">${esc(t.noArt)}</div>`;
  else body=`<ul class="jg-guide">${((a.gd&&(a.gd[ja()?'ja':'en']||a.gd.en))||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
  return `<h2 class="jg-h">${esc(R.title[ja()?1:0])}</h2><div class="jg-areas">${chips}</div>${s.closed?'':`<div class="jg-tabs" role="group">${tb}</div>${body}`}`;}
/* ---- Eat nearby for one event ---- */
const FOOD_EVENT=/food (?:festival|fest|truck|fair|expo|crawl)|foodie|farmers'? market|night market|holiday market|street food|taste of|tasting|feast\b|beer (?:fest|garden)|brew(?:fest| fest)|wine (?:fest|walk|tasting)|chili cook|bbq (?:fest|cook)|barbecue fest|culinary|coffee (?:fest|festival)|ramen|sushi|poke fest|grinds|食|グルメ|マルシェ|市場|フードフェス/i;
function isFoodEvent(x){return x.c==='Markets'||x.c==='Food & Drink'||FOOD_EVENT.test((x.n||'')+' '+(x.nj||''));}
function areaFor(x){const reg=x.r==='adult'?null:x.r;const R=DATA[reg];if(!R)return null;const hay=((x.v||'')+' | '+(x.a||'')+' | '+(x.vj||''));
  let best=null,bl=0,city='';for(const a of R.areas){if(a.isl&&x.a&&a.isl!==x.a)continue;for(const k of (a.kw||[])){if(k&&hay.includes(k)&&k.length>bl){best=a;bl=k.length;city=k;}}}
  return best?{reg,a:best,city}:null;}
/* ---- open around the event: parse the event start and each place's hours for that weekday ---- */
function evStartMin(x){const t=String(x.t||'');let m=t.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i);if(m)return (+m[1]%12+(/pm/i.test(m[3])?12:0))*60+(+m[2]||0);
  m=t.match(/\b(\d{1,2}):(\d{2})\b/);if(m)return +m[1]*60+(+m[2]);return null;}
function ranges(h){if(!h)return null;if(/closed|cerrado|定休/i.test(h)&&!/\d/.test(h))return [];const out=[];
  const re=/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*[–\-—~to]+\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/gi;let m;
  while((m=re.exec(h))){let a=+m[1],b=+m[4];const ap1=(m[3]||'').toLowerCase(),ap2=(m[6]||'').toLowerCase();
    if(ap1||ap2){if(ap1==='pm'&&a<12)a+=12;if(ap1==='am'&&a===12)a=0;if(ap2==='pm'&&b<12)b+=12;if(ap2==='am'&&b===12)b=0;if(!ap1&&ap2==='pm'&&a<12&&a+12<=b)a+=12;}
    let s=a*60+(+m[2]||0),e=b*60+(+m[5]||0);if(/late|close/i.test(h)&&!e)e=26*60;if(e<=s)e+=24*60;out.push([s,e]);}
  return out.length?out:null;}
function openAround(f,x){if(!f.hrs||typeof f.hrs!=='object')return 'unknown';const day=(x.oc!=null&&typeof idxDate==='function')?idxDate(x.oc):new Date(x.s+'T12:00:00');
  const h=f.hrs[['sun','mon','tue','wed','thu','fri','sat'][day.getDay()]];const rs=ranges(h);if(rs==null)return 'unknown';if(!rs.length)return 'closed';
  const st0=evStartMin(x);const s=st0==null?18*60:st0;const w0=s-120,w1=s+180;return rs.some(([a,b])=>a<w1&&b>w0)?'open':'closed';}
function nearby(x){if(!x||isFoodEvent(x))return null;const m=areaFor(x);if(!m||!m.a.fd.length)return null;const all=rankedFood(m.a,m.reg);const same=all.filter(f=>f.nb&&m.city&&(f.nb.includes(m.city)||m.city.includes(f.nb)));
  const ord=same.concat(all.filter(f=>!same.includes(f))).map(f=>Object.assign({},f,{_os:openAround(f,x)})).filter(f=>f._os!=='closed');
  const list=ord.filter(f=>f._os==='open').concat(ord.filter(f=>f._os!=='open')).slice(0,12);
  return {reg:m.reg,a:m.a,list};}
function nearbyHtml(x,cls){const n=nearby(x);if(!n)return '';const t=L();
  return `<section class="jg jg-near ${cls||''}"><h3 class="jg-nh">${esc(t.eat)} · ${esc(ja()?n.a.ja:n.a.en)}</h3><p class="jg-note" style="margin:0 0 10px">${esc(t.hrsNote)}</p><div class="jg-list">${n.list.map((f,i)=>foodCard(f,i,t)).join('')}</div>
  <button type="button" class="jg-btn" data-jgr="${n.reg}" data-jgopen="${n.a.k}">${esc(t.more)} ${esc(ja()?n.a.ja:n.a.en)} →</button></section>`;}
function show(el,reg){if(!el)return;const on=!!DATA[reg];el.hidden=!on;if(on){el.dataset.jgRegion=reg;el.innerHTML=html(reg);}}
const NO_DELIVERY=/stadium|arena|ballpark|\bfield\b|speedway|raceway|dome|coliseum|fairground|motor ?sports|levi'?s|oracle park|chase center|sap center|golden 1|kia forum|crypto\.com|honda center|pechanga|sofi|petco|dodger|aloha stadium|ching athletics|stan sheriff|drag strip|golf club|botanical|national park|state park|beach|trail|harbor cruise|bay \(|at sea/i;
function instacartOk(x){if(!x||isFoodEvent(x)||x.r==='jp'||(x.r==='adult'&&x.a&&/Japan|日本/.test(x.a)))return false;const v=(x.v||'')+' '+(x.n||'');if(!x.v||/various|see event|tba|online|virtual/i.test(x.v))return false;return !NO_DELIVERY.test(v);}
function eatBtn(x){const n=nearby(x)||(x&&window.kkFoodPopHtml?{five:1}:null),ic=instacartOk(x);if(!x)return '';const extra=window.kkExtras?kkExtras.rowBtns(x):'';
  const ig=x.ig&&/^https:\/\/(www\.)?instagram\.com\//.test(x.ig)?`<a class="jg-eat jg-ig" href="${esc(x.ig)}" target="_blank" rel="noopener">Instagram</a>`:'';
  return `<div class="jg-eatrow">${extra}${ig}${n?`<button type="button" class="jg-eat" data-jgeat="${esc(x.id)}" aria-expanded="false">${esc(L().eat)}</button>`:''}${ic?`<button type="button" class="jg-eat jg-ic" data-jgdel="${esc(x.id)}" aria-expanded="false">Delivery</button>`:''}</div>${n?'<div class="jg-eatbox" hidden></div>':''}${ic?'<div class="jg-delbox" hidden></div>':''}`;}
function deliveryHtml(x){const addr=(x.v||'').trim();const q=encodeURIComponent(addr);
  return `<section class="jg jg-near"><h3 class="jg-nh">Get food delivered to this event</h3>
  <p class="jg-note" style="margin:0 0 8px">Use the venue as your delivery address:</p>
  <div class="jg-addr"><code>${esc(addr)}</code> <button type="button" class="jg-btn" data-jgcopy="${esc(addr)}">Copy address</button></div>
  <div class="jg-acts" style="margin-top:10px"><a class="jg-btn pri" href="https://www.doordash.com/" target="_blank" rel="noopener">DoorDash</a><a class="jg-btn pri" href="https://www.ubereats.com/" target="_blank" rel="noopener">Uber Eats</a><a class="jg-btn" href="https://www.instacart.com/store" target="_blank" rel="noopener">Instacart</a><a class="jg-btn" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Venue on map</a></div>
  <p class="jg-note">Each app asks for the delivery address; paste the venue's. Check the venue allows outside food.</p></section>`;}
/* ---- Museums & aquariums open on a given day ---- */
const WDK=['sun','mon','tue','wed','thu','fri','sat'];
function dayFromHead(txt){let m=txt.match(/(\d{1,2})月(\d{1,2})日/),mo,dd;
  if(m){mo=+m[1]-1;dd=+m[2];}else if((m=txt.match(/(\d{1,2}) (gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)/i))){mo=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'].indexOf(m[2].toLowerCase());dd=+m[1];}else if((m=txt.match(/(\d{1,2}) de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/i))){mo=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'].indexOf(m[2].toLowerCase());dd=+m[1];}else{m=txt.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? (\d{1,2})\b/i);if(!m)return null;
    mo=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].indexOf(m[1].slice(0,3).toLowerCase());dd=+m[2];}
  const now=new Date();let y=now.getFullYear();if(mo<now.getMonth()-1)y++;return new Date(y,mo,dd);}
function musHtml(reg,day,area){const all=(DATA._mus||{})[reg];if(!all||!day)return '';const k=WDK[day.getDay()];
  let list=all.filter(m=>m.hrs&&m.hrs[k]&&!/^closed/i.test(m.hrs[k]));if(area&&area!=='all'){const a2=list.filter(m=>m.area===area);if(a2.length)list=a2;}
  if(!list.length)return '';const AQ=/aquarium|aquarius|sea life|sealife|oceanarium/i;const isAq=m=>AQ.test((m.en||'')+' '+(m.kind||''));list.sort((a,b)=>(isAq(b)-isAq(a))||a.en.localeCompare(b.en));
  const cards=list.map(m=>{const w=safeUrl(m.w),tx=safeUrl(m.tix);const q=encodeURIComponent(m.en+' '+(m.ad||''));
    return `<article class="jg-card${isAq(m)?' kp':''}"><div class="jg-k">${esc(m.kind||'')}${m.area?' · '+esc(m.area):''}${isAq(m)?' · <span class="jg-tag jg-pk">KUBO Pick</span>':''}</div><h3>${esc(m.en)}</h3>
    <div class="jg-m"><b>${esc(m.hrs[k])}</b></div>${m.price?`<div class="jg-m">${esc(m.price)}</div>`:''}${m.free?`<div class="jg-m">${esc(m.free)}</div>`:''}${m.nt?`<div class="jg-m">${esc(m.nt)}</div>`:''}
    ${m.ad?`<div class="jg-m">${esc(m.ad)}</div>`:''}${m.phone?`<div class="jg-m">☎ <span class="kx-sel">${esc(m.phone)}</span>${m.email?` · <span class="kx-sel">${esc(m.email)}</span>`:''}</div>`:(m.email?`<div class="jg-m"><span class="kx-sel">${esc(m.email)}</span></div>`:'')}
    <div class="jg-acts">${tx?`<a class="jg-btn pri" href="${esc(tx)}" target="_blank" rel="noopener">Tickets</a>`:''}${w?`<a class="jg-btn${tx?'':' pri'}" href="${esc(w)}" target="_blank" rel="noopener">Website</a>`:''}<a class="jg-btn" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Google Maps</a>${m.phone?`<a class="jg-btn" href="tel:${esc(m.phone.replace(/[^+\d]/g,''))}">Call</a>`:''}</div></article>`;}).join('');
  return `<details class="jg kk-mus"><summary>Museums & aquariums open this day <small>${list.length}</small></summary><p class="jg-note" style="margin:6px 0 10px">Hours from each museum's official site; confirm before you go.</p><div class="jg-list">${cards}</div></details>`;}
function addMuseums(root,reg,area){if(!root||!reg||!(DATA._mus||{})[reg])return;
  if(typeof st==='object'&&st&&st.cat==='Museums & Aquariums'){
    root.querySelectorAll('.kk-mus').forEach(e=>e.remove());
    const secs=[...root.querySelectorAll('section.day')];
    const today=new Date();today.setHours(0,0,0,0);let day=today;
    if(st.when==='weekend'&&secs.length){const d0=dayFromHead(((secs[0].querySelector('h2,h3')||{}).textContent)||'');if(d0)day=d0;}
    const lim=new Date(today);lim.setDate(lim.getDate()+6);
    let html=musHtml(reg,day,area);if(!html)return;
    const lab=day.getTime()===today.getTime()?'today':day.toLocaleDateString('en-US',{weekday:'long'});
    html=html.replace('<details class="jg kk-mus">','<details class="jg kk-mus kk-mus-pin" open>').replace('open this day','open '+lab);
    let anchor=null;secs.forEach(sec=>{const d=dayFromHead(((sec.querySelector('h2,h3')||{}).textContent)||'');if(d&&d<=lim)anchor=sec;});
    if(anchor)anchor.insertAdjacentHTML('afterend',html);
    else if(secs[0])secs[0].insertAdjacentHTML('beforebegin',html);
    else (root.querySelector('#list')||root).insertAdjacentHTML('beforeend',html);
    return;}
  root.querySelectorAll('section.day').forEach(sec=>{if(sec.querySelector(':scope > .kk-mus'))return;const h=sec.querySelector('h2,h3');if(!h)return;
    const html=musHtml(reg,dayFromHead(h.textContent),area);if(html)sec.insertAdjacentHTML('beforeend',html);});}
/* ---- weather on outdoor events ---- */
const WX={};
const OUTDOOR=/park|beach|plaza|street|garden|amphithe|bowl\b|fairground|outdoor|square|pier|harbor|harbour|marina|field|stadium|parade|market|lawn|shell\b|trail|festival|fest\b|farm|vineyard|winery|courtyard|terrace|rooftop|ballpark|speedway|lake|river|bay \(|shore|park,|公園|広場|通り|ビーチ|球場|スタジアム/i;
const INDOOR=/ballroom|theat(?:er|re)|hall\b|club\b|lounge|bar\b|arena|center\b|centre\b|museum|gallery|church|cathedral|auditorium|casino|studio|cafe|café|brewery|tavern|pub\b|saloon|dome/i;
function isOutdoor(x){if(!x)return false;const t=(x.n||'')+' '+(x.v||'');if(['Markets','Festivals','Outdoors'].includes(x.c))return true;if(x.c==='Holiday'&&/parade|lights|tree|market/i.test(t))return true;return OUTDOOR.test(t)&&!INDOOR.test(x.v||'');}
const JMA={1:'Sunny',2:'Cloudy',3:'Rain',4:'Snow'};
function wxFor(x){const reg=x.r==='adult'?null:x.r;const W=reg&&WX[reg];if(!W||!isOutdoor(x))return null;const hay=(x.v||'')+' | '+(x.a||'')+' | '+(x.vj||'');
  let best=null,bl=0;for(const [name,t] of Object.entries(W.towns)){for(const k of (t.kw||[name])){if(k&&hay.includes(k)&&k.length>bl){best=[name,t];bl=k.length;}}}
  if(!best)return null;const [name,t]=best;const day=(x.oc!=null&&typeof idxDate==='function')?idxDate(x.oc):new Date(x.s+'T12:00:00');
  const ds=day.getFullYear()+'-'+String(day.getMonth()+1).padStart(2,'0')+'-'+String(day.getDate()).padStart(2,'0');
  if(t.p){const ps=t.p.filter(p=>p.t&&p.t.slice(0,10)===ds);if(!ps.length)return null;const d=ps.find(p=>p.hi)||ps[0],n=ps.find(p=>!p.hi);
    const pop=Math.max(...ps.map(p=>p.pop||0));return {name,txt:`${d.w}${d.hi?` · ${d.temp}°`:''}${n?`/${n.temp}°F`:'°F'}${pop?` · ${pop}% rain`:''}`};}
  if(t.days){const d=t.days.find(z=>z.d===ds);if(!d)return null;const c=d.w||JMA[String(d.code||'')[0]]||'';return {name,txt:`${c}${d.max!=null?` · ${d.max}°`:''}${d.min!=null?`/${d.min}°C`:''}${d.pop?` · ${d.pop}% rain`:''}`};}
  return null;}
function wxHtml(x){const w=wxFor(x);return w?`<div class="kx-wx" title="Forecast for ${esc(w.name)} (National Weather Service / JMA / AEMET)">⛅ ${esc(w.txt)} <small>${esc(w.name)}</small></div>`:'';}
window.kkGuides={wxHtml,card:(f,i)=>foodCard(f,i,L()),setArea:(r,k)=>{if(!DATA[r])return;const s=state[r]||(state[r]={area:DATA[r].areas[0].k,tab:'food'});if(DATA[r].areas.some(a=>a.k===k))s.area=k;s.tab='food';s.closed=false;},html,show,nearby,nearbyHtml,eatBtn,has:r=>!!DATA[r],musN:r=>((DATA._mus||{})[r]||[]).length,isFoodEvent,addMuseums};
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('[data-jgcopy]');if(c){e.stopPropagation();const v=c.dataset.jgcopy;
    try{navigator.clipboard.writeText(v).then(()=>{c.textContent='Copied';},()=>{c.textContent='Select the address above';});}catch(x){c.textContent='Select the address above';}return;}
  const d=e.target.closest&&e.target.closest('[data-jgdel]');if(d){e.stopPropagation();const w=d.closest('.kk-eatwrap');const box=w&&w.querySelector('.jg-delbox');if(!box)return;
    const open=d.getAttribute('aria-expanded')==='true';if(open){box.hidden=true;d.setAttribute('aria-expanded','false');return;}
    const x=(typeof BY_ID!=='undefined'&&BY_ID[d.dataset.jgdel])||(typeof EV!=='undefined'&&EV.find(y=>y.id===d.dataset.jgdel));box.innerHTML=deliveryHtml(x);box.hidden=false;d.setAttribute('aria-expanded','true');return;}},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-jgeat]');if(!b)return;e.stopPropagation();
  const box=b.closest('.kk-eatwrap')&&b.closest('.kk-eatwrap').querySelector('.jg-eatbox');if(!box)return;const open=b.getAttribute('aria-expanded')==='true';
  if(open){box.hidden=true;b.setAttribute('aria-expanded','false');return;}
  const x=(typeof BY_ID!=='undefined'&&BY_ID[b.dataset.jgeat])||(typeof EV!=='undefined'&&EV.find(y=>y.id===b.dataset.jgeat));
  box.innerHTML=window.kkFoodPopHtml?`<section class="jg jg-near kk-pop">${kkFoodPopHtml(x)}</section>`:nearbyHtml(x);box.hidden=false;b.setAttribute('aria-expanded','true');},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-jgr]');if(!b)return;const reg=b.dataset.jgr;
  const s=state[reg]||(state[reg]={area:DATA[reg].areas[0].k,tab:'food'});
  if(b.dataset.jgedit){s.edit=!s.edit;}else if(b.dataset.jga){if(s.area===b.dataset.jga)s.closed=!s.closed;else{s.area=b.dataset.jga;s.closed=false;}}else if(b.dataset.jgtd){s.td=b.dataset.jgtd;}else if(b.dataset.jgt)s.tab=b.dataset.jgt;else if(b.dataset.jgopen){s.area=b.dataset.jgopen;s.tab='food';s.closed=false;}
  document.querySelectorAll('[data-jg-host]').forEach(h=>{if(h.dataset.jgRegion===reg&&!h.hidden)h.innerHTML=html(reg);});
  if(b.dataset.jgopen){const h=[...document.querySelectorAll('[data-jg-host]')].find(h=>h.dataset.jgRegion===reg&&h.offsetParent);
    if(window.kkGuideOpen)window.kkGuideOpen(reg);else if(h)h.scrollIntoView({behavior:'smooth',block:'start'});}
  e.stopPropagation();},true);

/* ---- owner reordering: drag (mouse or touch) or ▲▼, renumbered live, saved for everyone ---- */
function renumber(list){[...list.querySelectorAll(':scope > .jg-card')].forEach((c,i)=>{const n=c.querySelector('.jg-n');if(n)n.textContent='#'+(i+1);});}
let saveT=null;
function save(list){renumber(list);const id=list.dataset.jgorder;const names=[...list.querySelectorAll(':scope > .jg-card')].map(c=>c.dataset.jgname);ORDER[id]=names;
  const msg=list.parentElement.querySelector('.jg-save');if(msg)msg.textContent='Saving…';
  clearTimeout(saveT);saveT=setTimeout(async()=>{try{if(!DB)throw 0;await DB.doc('foodorder/'+id).set({names,updated:new Date().toISOString()});if(msg)msg.textContent='Saved';}
    catch(e){if(msg)msg.textContent='Couldn’t save. Only the site owner can reorder.';}},500);}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-jgmv]');if(!b)return;e.stopPropagation();
  const card=b.closest('.jg-card'),list=card.parentElement,d=+b.dataset.jgmv;
  if(d<0&&card.previousElementSibling)list.insertBefore(card,card.previousElementSibling);
  else if(d>0&&card.nextElementSibling)list.insertBefore(card.nextElementSibling,card);
  save(list);b.focus();},true);
let drag=null;
document.addEventListener('pointerdown',e=>{const h=e.target.closest&&e.target.closest('.jg-drag');if(!h)return;const card=h.closest('.jg-card');
  drag={card,list:card.parentElement,id:e.pointerId};card.classList.add('jg-dragging');try{h.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();});
document.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;e.preventDefault();
  let over=null;{const kk=drag.card.closest('#kkapp');const z=kk?(parseFloat(getComputedStyle(kk).zoom)||1):1;for(const f of [1,1/z,z]){const u=document.elementFromPoint(e.clientX*f,e.clientY*f);const c=u&&u.closest('.jg-card');if(c&&c.parentElement===drag.list){over=c;break;}}}
  if(over&&over!==drag.card&&over.parentElement===drag.list){const r=over.getBoundingClientRect();
    const sameRow=Math.abs(r.top-drag.card.getBoundingClientRect().top)<r.height/2;
    const after=sameRow?(e.clientX>r.left+r.width/2):(e.clientY>r.top+r.height/2);
    drag.list.insertBefore(drag.card,after?over.nextElementSibling:over);renumber(drag.list);}
  if(e.clientY<60)window.scrollBy(0,-12);else if(e.clientY>innerHeight-60)window.scrollBy(0,12);},{passive:false});
function end(e){if(!drag||(e&&e.pointerId!==drag.id))return;drag.card.classList.remove('jg-dragging');save(drag.list);drag=null;}
document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
(async()=>{try{const u=await window.claude?.use?.('user');CAN_EDIT=!!(u&&((await u.isOwner())||(await u.canEdit())));}catch(e){}
  try{const db=await window.claude?.use?.('db');if(db){
    db.collection('places').onSnapshot(sn=>{let ch=false;sn.docs.forEach(d=>{const v=d.data();if(d.id.startsWith('mus-')&&v&&Array.isArray(v.items)&&v.items.length){DATA._mus=DATA._mus||{};DATA._mus[d.id.slice(4)]=v.items;ch=true;}});if(ch&&typeof render==='function')try{render();}catch(e){}},()=>{});
    db.collection('weather').onSnapshot(sn=>{sn.docs.forEach(d=>{const v=d.data();if(v&&v.towns)WX[d.id]=v;});if(typeof render==='function')try{render();}catch(e){}},()=>{});}}catch(e){}
  try{DB=await window.claude?.use?.('db');if(DB)DB.collection('foodorder').onSnapshot(snap=>{let ch=false;snap.docs.forEach(d=>{const v=d.data();if(v&&Array.isArray(v.names)){ORDER[d.id]=v.names;ch=true;}});
    if(ch&&!drag)document.querySelectorAll('[data-jg-host]').forEach(h=>{if(!h.hidden&&h.dataset.jgRegion)h.innerHTML=html(h.dataset.jgRegion);});},()=>{});}catch(e){}
  if(CAN_EDIT)document.querySelectorAll('[data-jg-host]').forEach(h=>{if(!h.hidden&&h.dataset.jgRegion)h.innerHTML=html(h.dataset.jgRegion);});})();

})();

