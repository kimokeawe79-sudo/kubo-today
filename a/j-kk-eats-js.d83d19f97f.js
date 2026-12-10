/* KK-EATS: Food/Rides event pops, Kubo Eats + Kubo Stays, My Korner add buttons, review context helpers. */
(function(){
"use strict";
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>{try{const x=new URL(u);return /^https?:$/.test(x.protocol)?x.href:'';}catch(e){return '';}};
const EZ={
 en:{eats:'Kubo Eats',stays:'Kubo Stays',ty:'Food type',hty:'Hotel type',upto:'Pick up to 3 types',max:'Up to 3 types at once. Unselect one to pick another.',all:'All types',places:'places',staysN:'stays',none:'No food listed for these filters yet.',noneS:'No stays listed for these filters yet.',near:'Food within 5 miles · nearest first',nofood:'No KUBO food spots within 5 miles of this venue yet.',fload:'Finding food near this venue…',fmore:'More food near this venue on Google Maps',unr:'Not rated',inT:'in {t}',mi:'~{d} mi',rides:'Ride there with',rnote:'Opens the app with {v} as your destination.',lnote:'Lyft: the venue address is copied, paste it as your destination.',myk:'★ My Korner',mykR:'Add a restaurant to My Korner',mykH:'Add a hotel to My Korner',ctx:'What were you doing there?',eat:'Eating at {n}',stay:'Staying at {n}',be:'Being at {n}',drink:'Having drinks at {n}',full:'My Korner · Full review',nophoto:'No photos added.',edit:'Edit review',name:'Name',city:'City',next:'Next: rate it',restaurant:'Restaurant',hotel:'Hotel',need:'Add a name.',pick:'KUBO Pick',area:'Area',allA:'All areas',region:'Region',pool:'Pool',poolAll:'All',poolYes:'Has a pool',poolNo:'No pool',htHotel:'Hotel',htFive:'Five-star',htResort:'Resort',htBnb:'Bed and breakfast',viewRows:'View as rows',viewCards:'View as cards',site:'Website',maps:'Map',drag:'Drag to rearrange',bar:'Bar',venue:'Venue',airline:'Airline',airport:'Airport',addAp:'Add airport',rmAp:'Remove airport',mykB:'Add a bar to My Korner',mykV:'Add a venue to My Korner',mykA:'Add an airline to My Korner',airBtn:'Airline',airForm:'Airline review',airFlown:'Airports flown',fly:'Flying with {n}',needAir:'Pick an airline.',needAp:'Pick at least one airport.',airHelp:'Choose the airline you flew.',book:'Book',bookOn:'Book on {p}'},
 es:{eats:'Kubo Eats',stays:'Kubo Stays',ty:'Tipo de comida',hty:'Tipo de hotel',upto:'Elige hasta 3 tipos',max:'Hasta 3 tipos a la vez. Quita uno para elegir otro.',all:'Todos los tipos',places:'lugares',staysN:'alojamientos',none:'Aún no hay comida para estos filtros.',noneS:'Aún no hay alojamientos para estos filtros.',near:'Comida a menos de 8 km · lo más cerca primero',nofood:'Aún no hay sitios de comida KUBO a menos de 8 km de este lugar.',unr:'Sin valoración',inT:'en {t}',mi:'~{d} mi',rides:'Ir con',rnote:'Abre la app con {v} como destino.',lnote:'Lyft: la dirección se copió; pégala como destino.',myk:'★ Mi Korner',mykR:'Añadir un restaurante a Mi Korner',mykH:'Añadir un hotel a Mi Korner',ctx:'¿Qué hacías allí?',eat:'Comiendo en {n}',stay:'Alojado en {n}',be:'En {n}',drink:'Tomando algo en {n}',full:'Mi Korner · Reseña completa',nophoto:'Sin fotos.',edit:'Editar reseña',name:'Nombre',city:'Ciudad',next:'Siguiente: valorar',restaurant:'Restaurante',hotel:'Hotel',need:'Añade un nombre.',pick:'Elección KUBO',area:'Zona',allA:'Todas las zonas',region:'Región',pool:'Piscina',poolAll:'Todas',poolYes:'Con piscina',poolNo:'Sin piscina',htHotel:'Hotel',htFive:'Cinco estrellas',htResort:'Resort',htBnb:'Bed and breakfast',viewRows:'Ver en filas',viewCards:'Ver en tarjetas',site:'Web',maps:'Mapa',drag:'Arrastra para reordenar',bar:'Bar',venue:'Local',airline:'Aerolínea',airport:'Aeropuerto',addAp:'Añadir aeropuerto',rmAp:'Quitar aeropuerto',mykB:'Añadir un bar a Mi Korner',mykV:'Añadir un local a Mi Korner',mykA:'Añadir una aerolínea a Mi Korner',airBtn:'Aerolínea',airForm:'Reseña de aerolínea',airFlown:'Aeropuertos en los que volaste',fly:'Volando con {n}',needAir:'Elige una aerolínea.',needAp:'Elige al menos un aeropuerto.',airHelp:'Elige la aerolínea con la que volaste.',book:'Reservar',bookOn:'Reservar en {p}'},
 ja:{eats:'Kubo Eats',stays:'Kubo Stays',ty:'料理の種類',hty:'ホテルの種類',upto:'最大3種類まで選択',max:'一度に選べるのは3種類までです。別の種類を選ぶには1つ外してください。',all:'すべての種類',places:'件',staysN:'件',none:'この条件の飲食店はまだありません。',noneS:'この条件の宿泊施設はまだありません。',near:'8km以内のグルメ・近い順',nofood:'この会場から8km以内にKUBOの飲食店はまだありません。',unr:'評価なし',inT:'{t}',mi:'約{d}マイル',rides:'配車アプリ',rnote:'{v}を目的地にしてアプリを開きます。',lnote:'Lyft：会場の住所をコピーしました。目的地に貼り付けてください。',myk:'★ マイKorner',mykR:'レストランをマイKornerに追加',mykH:'ホテルをマイKornerに追加',ctx:'そこで何をしていましたか？',eat:'{n}で食事',stay:'{n}に宿泊',be:'{n}にいました',drink:'{n}で一杯',full:'マイKorner・レビュー全文',nophoto:'写真はありません。',edit:'レビューを編集',name:'名前',city:'都市',next:'次へ：評価する',restaurant:'レストラン',hotel:'ホテル',need:'名前を入力してください。',pick:'KUBOピック',area:'エリア',allA:'すべてのエリア',region:'地域',pool:'プール',poolAll:'すべて',poolYes:'プールあり',poolNo:'プールなし',htHotel:'ホテル',htFive:'五つ星',htResort:'リゾート',htBnb:'ベッド&ブレックファスト',viewRows:'行で表示',viewCards:'カードで表示',site:'サイト',maps:'地図',drag:'ドラッグして並び替え',bar:'バー',venue:'会場',airline:'航空会社',airport:'空港',addAp:'空港を追加',rmAp:'空港を削除',mykB:'バーをマイKornerに追加',mykV:'会場をマイKornerに追加',mykA:'航空会社をマイKornerに追加',airBtn:'航空会社',airForm:'航空会社のレビュー',airFlown:'利用した空港',fly:'{n}で飛行',needAir:'航空会社を選んでください。',needAp:'空港を1つ以上選んでください。',airHelp:'利用した航空会社を選んでください。',book:'予約',bookOn:'{p}で予約'},
 de:{eats:'Kubo Eats',stays:'Kubo Stays',ty:'Küche',hty:'Hoteltyp',upto:'Bis zu 3 Arten wählen',max:'Höchstens 3 Arten gleichzeitig. Entferne eine, um eine andere zu wählen.',all:'Alle Arten',places:'Orte',staysN:'Unterkünfte',none:'Für diese Filter gibt es noch kein Essen.',noneS:'Für diese Filter gibt es noch keine Unterkünfte.',near:'Essen im Umkreis von 8 km · nächste zuerst',nofood:'Noch keine KUBO-Lokale im Umkreis von 8 km.',unr:'Nicht bewertet',inT:'in {t}',mi:'~{d} mi',rides:'Hinfahren mit',rnote:'Öffnet die App mit {v} als Ziel.',lnote:'Lyft: Die Adresse wurde kopiert, füge sie als Ziel ein.',myk:'★ Mein Korner',mykR:'Restaurant zu Mein Korner hinzufügen',mykH:'Hotel zu Mein Korner hinzufügen',ctx:'Was hast du dort gemacht?',eat:'Essen bei {n}',stay:'Übernachtung im {n}',be:'Dabei bei {n}',drink:'Drinks im {n}',full:'Mein Korner · Ganze Bewertung',nophoto:'Keine Fotos.',edit:'Bewertung bearbeiten',name:'Name',city:'Stadt',next:'Weiter: bewerten',restaurant:'Restaurant',hotel:'Hotel',need:'Gib einen Namen ein.',pick:'KUBO Pick',area:'Gebiet',allA:'Alle Gebiete',region:'Region',pool:'Pool',poolAll:'Alle',poolYes:'Mit Pool',poolNo:'Ohne Pool',htHotel:'Hotel',htFive:'Fünf-Sterne',htResort:'Resort',htBnb:'Frühstückspension',viewRows:'Als Zeilen',viewCards:'Als Karten',site:'Website',maps:'Karte',drag:'Zum Neuordnen ziehen',bar:'Bar',venue:'Location',airline:'Fluggesellschaft',airport:'Flughafen',addAp:'Flughafen hinzufügen',rmAp:'Flughafen entfernen',mykB:'Bar zu Mein Korner hinzufügen',mykV:'Location zu Mein Korner hinzufügen',mykA:'Fluggesellschaft zu Mein Korner hinzufügen',airBtn:'Fluggesellschaft',airForm:'Bewertung der Fluggesellschaft',airFlown:'Geflogene Flughäfen',fly:'Flug mit {n}',needAir:'Wähle eine Fluggesellschaft.',needAp:'Wähle mindestens einen Flughafen.',airHelp:'Wähle die Fluggesellschaft, mit der du geflogen bist.',book:'Buchen',bookOn:'Bei {p} buchen'},
 fr:{eats:'Kubo Eats',stays:'Kubo Stays',ty:'Type de cuisine',hty:'Type d’hôtel',upto:'Choisis jusqu’à 3 types',max:'3 types maximum à la fois. Retires-en un pour en choisir un autre.',all:'Tous les types',places:'adresses',staysN:'hébergements',none:'Pas encore de restos pour ces filtres.',noneS:'Pas encore d’hébergements pour ces filtres.',near:'À manger à moins de 8 km · le plus proche d’abord',nofood:'Pas encore de resto KUBO à moins de 8 km de ce lieu.',unr:'Non noté',inT:'à {t}',mi:'~{d} mi',rides:'Y aller avec',rnote:'Ouvre l’appli avec {v} comme destination.',lnote:'Lyft : l’adresse est copiée, colle-la comme destination.',myk:'★ Mon Korner',mykR:'Ajouter un resto à Mon Korner',mykH:'Ajouter un hôtel à Mon Korner',ctx:'Qu’est-ce que tu faisais là ?',eat:'Repas chez {n}',stay:'Séjour à {n}',be:'Présent à {n}',drink:'Un verre à {n}',full:'Mon Korner · Avis complet',nophoto:'Aucune photo.',edit:'Modifier l’avis',name:'Nom',city:'Ville',next:'Suivant : noter',restaurant:'Restaurant',hotel:'Hôtel',need:'Ajoute un nom.',pick:'Choix KUBO',area:'Zone',allA:'Toutes les zones',region:'Région',pool:'Piscine',poolAll:'Toutes',poolYes:'Avec piscine',poolNo:'Sans piscine',htHotel:'Hôtel',htFive:'Cinq étoiles',htResort:'Resort',htBnb:'Chambre d’hôtes',viewRows:'Vue en lignes',viewCards:'Vue en cartes',site:'Site',maps:'Carte',drag:'Glisser pour réordonner',bar:'Bar',venue:'Lieu',airline:'Compagnie aérienne',airport:'Aéroport',addAp:'Ajouter un aéroport',rmAp:'Retirer l’aéroport',mykB:'Ajouter un bar à Mon Korner',mykV:'Ajouter un lieu à Mon Korner',mykA:'Ajouter une compagnie à Mon Korner',airBtn:'Compagnie aérienne',airForm:'Avis compagnie aérienne',airFlown:'Aéroports fréquentés',fly:'En vol avec {n}',needAir:'Choisis une compagnie.',needAp:'Choisis au moins un aéroport.',airHelp:'Choisis la compagnie avec laquelle tu as volé.',book:'Réserver',bookOn:'Réserver sur {p}'},
 it:{eats:'Kubo Eats',stays:'Kubo Stays',ty:'Tipo di cucina',hty:'Tipo di hotel',upto:'Scegli fino a 3 tipi',max:'Massimo 3 tipi insieme. Togline uno per sceglierne un altro.',all:'Tutti i tipi',places:'locali',staysN:'soggiorni',none:'Ancora nessun locale per questi filtri.',noneS:'Ancora nessun soggiorno per questi filtri.',near:'Cibo entro 8 km · prima i più vicini',nofood:'Ancora nessun locale KUBO entro 8 km da qui.',unr:'Senza voto',inT:'a {t}',mi:'~{d} mi',rides:'Vai con',rnote:'Apre l’app con {v} come destinazione.',lnote:'Lyft: indirizzo copiato, incollalo come destinazione.',myk:'★ Il mio Korner',mykR:'Aggiungi un ristorante al mio Korner',mykH:'Aggiungi un hotel al mio Korner',ctx:'Cosa facevi lì?',eat:'A mangiare da {n}',stay:'Soggiorno a {n}',be:'Presente a {n}',drink:'Un drink a {n}',full:'Il mio Korner · Recensione completa',nophoto:'Nessuna foto.',edit:'Modifica recensione',name:'Nome',city:'Città',next:'Avanti: vota',restaurant:'Ristorante',hotel:'Hotel',need:'Aggiungi un nome.',pick:'Scelta KUBO',area:'Zona',allA:'Tutte le zone',region:'Regione',pool:'Piscina',poolAll:'Tutte',poolYes:'Con piscina',poolNo:'Senza piscina',htHotel:'Hotel',htFive:'Cinque stelle',htResort:'Resort',htBnb:'Bed and breakfast',viewRows:'Vista a righe',viewCards:'Vista a schede',site:'Sito',maps:'Mappa',drag:'Trascina per riordinare',bar:'Bar',venue:'Locale',airline:'Compagnia aerea',airport:'Aeroporto',addAp:'Aggiungi aeroporto',rmAp:'Rimuovi aeroporto',mykB:'Aggiungi un bar al mio Korner',mykV:'Aggiungi un locale al mio Korner',mykA:'Aggiungi una compagnia al mio Korner',airBtn:'Compagnia aerea',airForm:'Recensione compagnia aerea',airFlown:'Aeroporti usati',fly:'In volo con {n}',needAir:'Scegli una compagnia.',needAp:'Scegli almeno un aeroporto.',airHelp:'Scegli la compagnia con cui hai volato.',book:'Prenota',bookOn:'Prenota su {p}'},
 pt:{eats:'Kubo Eats',stays:'Kubo Stays',ty:'Tipo de comida',hty:'Tipo de hotel',upto:'Escolhe até 3 tipos',max:'No máximo 3 tipos ao mesmo tempo. Tira um para escolher outro.',all:'Todos os tipos',places:'locais',staysN:'estadias',none:'Ainda não há comida para estes filtros.',noneS:'Ainda não há estadias para estes filtros.',near:'Comida a menos de 8 km · mais perto primeiro',nofood:'Ainda nenhum restaurante KUBO a menos de 8 km deste local.',unr:'Sem avaliação',inT:'em {t}',mi:'~{d} mi',rides:'Ir de',rnote:'Abre a app com {v} como destino.',lnote:'Lyft: a morada foi copiada, cola-a como destino.',myk:'★ O meu Korner',mykR:'Adicionar um restaurante ao meu Korner',mykH:'Adicionar um hotel ao meu Korner',ctx:'O que estavas a fazer lá?',eat:'A comer no {n}',stay:'Hospedado no {n}',be:'No {n}',drink:'A beber no {n}',full:'O meu Korner · Avaliação completa',nophoto:'Sem fotos.',edit:'Editar avaliação',name:'Nome',city:'Cidade',next:'Seguinte: avaliar',restaurant:'Restaurante',hotel:'Hotel',need:'Adiciona um nome.',pick:'Escolha KUBO',area:'Zona',allA:'Todas as zonas',region:'Região',pool:'Piscina',poolAll:'Todas',poolYes:'Com piscina',poolNo:'Sem piscina',htHotel:'Hotel',htFive:'Cinco estrelas',htResort:'Resort',htBnb:'Bed and breakfast',viewRows:'Ver em linhas',viewCards:'Ver em cartões',site:'Site',maps:'Mapa',drag:'Arrasta para reordenar',bar:'Bar',venue:'Espaço',airline:'Companhia aérea',airport:'Aeroporto',addAp:'Adicionar aeroporto',rmAp:'Remover aeroporto',mykB:'Adicionar um bar ao meu Korner',mykV:'Adicionar um espaço ao meu Korner',mykA:'Adicionar uma companhia ao meu Korner',airBtn:'Companhia aérea',airForm:'Avaliação da companhia',airFlown:'Aeroportos voados',fly:'A voar com {n}',needAir:'Escolhe uma companhia.',needAp:'Escolhe pelo menos um aeroporto.',airHelp:'Escolhe a companhia com que voaste.',book:'Reservar',bookOn:'Reservar no {p}'},
 nl:{eats:'Kubo Eats',stays:'Kubo Stays',ty:'Soort eten',hty:'Soort hotel',upto:'Kies tot 3 soorten',max:'Maximaal 3 soorten tegelijk. Haal er één weg om een andere te kiezen.',all:'Alle soorten',places:'plekken',staysN:'verblijven',none:'Nog geen eten voor deze filters.',noneS:'Nog geen verblijven voor deze filters.',near:'Eten binnen 8 km · dichtstbij eerst',nofood:'Nog geen KUBO-eetplekken binnen 8 km van deze locatie.',unr:'Geen beoordeling',inT:'in {t}',mi:'~{d} mi',rides:'Ga met',rnote:'Opent de app met {v} als bestemming.',lnote:'Lyft: het adres is gekopieerd, plak het als bestemming.',myk:'★ Mijn Korner',mykR:'Restaurant toevoegen aan Mijn Korner',mykH:'Hotel toevoegen aan Mijn Korner',ctx:'Wat deed je daar?',eat:'Eten bij {n}',stay:'Overnachten in {n}',be:'Aanwezig bij {n}',drink:'Borrel bij {n}',full:'Mijn Korner · Volledige review',nophoto:'Geen foto’s.',edit:'Review bewerken',name:'Naam',city:'Stad',next:'Volgende: beoordelen',restaurant:'Restaurant',hotel:'Hotel',need:'Voeg een naam toe.',pick:'KUBO Pick',area:'Gebied',allA:'Alle gebieden',region:'Regio',pool:'Zwembad',poolAll:'Alle',poolYes:'Met zwembad',poolNo:'Zonder zwembad',htHotel:'Hotel',htFive:'Vijf sterren',htResort:'Resort',htBnb:'Bed and breakfast',viewRows:'Weergeven als rijen',viewCards:'Weergeven als kaarten',site:'Website',maps:'Kaart',drag:'Sleep om te herschikken',bar:'Bar',venue:'Locatie',airline:'Luchtvaartmaatschappij',airport:'Luchthaven',addAp:'Luchthaven toevoegen',rmAp:'Luchthaven verwijderen',mykB:'Bar toevoegen aan Mijn Korner',mykV:'Locatie toevoegen aan Mijn Korner',mykA:'Luchtvaartmaatschappij toevoegen aan Mijn Korner',airBtn:'Luchtvaartmaatschappij',airForm:'Review luchtvaartmaatschappij',airFlown:'Gevlogen luchthavens',fly:'Vliegen met {n}',needAir:'Kies een luchtvaartmaatschappij.',needAp:'Kies minstens één luchthaven.',airHelp:'Kies de maatschappij waarmee je vloog.',book:'Boeken',bookOn:'Boeken bij {p}'},
 zh:{eats:'Kubo Eats',stays:'Kubo Stays',ty:'料理類型',hty:'飯店類型',upto:'最多選 3 種',max:'一次最多 3 種類型。取消一個才能選其他。',all:'所有類型',places:'間',staysN:'間',none:'此篩選目前沒有餐廳。',noneS:'此篩選目前沒有住宿。',near:'8 公里內美食・由近到遠',nofood:'此場地 8 公里內尚無 KUBO 餐廳。',unr:'尚無評分',inT:'位於{t}',mi:'約 {d} 英里',rides:'叫車',rnote:'以{v}為目的地開啟 App。',lnote:'Lyft：已複製場地地址，請貼上為目的地。',myk:'★ 我的 Korner',mykR:'新增餐廳到我的 Korner',mykH:'新增飯店到我的 Korner',ctx:'你在那裡做什麼？',eat:'在{n}用餐',stay:'入住{n}',be:'在{n}',drink:'在{n}小酌',full:'我的 Korner · 完整評論',nophoto:'沒有照片。',edit:'編輯評論',name:'名稱',city:'城市',next:'下一步：評分',restaurant:'餐廳',hotel:'飯店',need:'請輸入名稱。',pick:'KUBO 精選',area:'地區',allA:'所有地區',region:'區域',pool:'泳池',poolAll:'全部',poolYes:'有泳池',poolNo:'無泳池',htHotel:'飯店',htFive:'五星',htResort:'度假村',htBnb:'民宿／B&B',viewRows:'以列表顯示',viewCards:'以卡片顯示',site:'網站',maps:'地圖',drag:'拖曳以重新排序',bar:'酒吧',venue:'場地',airline:'航空公司',airport:'機場',addAp:'新增機場',rmAp:'移除機場',mykB:'新增酒吧到我的 Korner',mykV:'新增場地到我的 Korner',mykA:'新增航空公司到我的 Korner',airBtn:'航空公司',airForm:'航空公司評論',airFlown:'搭乘過的機場',fly:'搭乘{n}',needAir:'請選擇航空公司。',needAp:'請至少選擇一個機場。',airHelp:'請選擇你搭乘的航空公司。',book:'預訂',bookOn:'在 {p} 預訂'}};
const lg=()=>{try{return (typeof st==='object'&&st&&st.lang)||'en';}catch(e){return 'en';}};
const Z=(k,o)=>{let s=(EZ[lg()]||EZ.en)[k]||EZ.en[k]||k;if(o)for(const q in o)s=s.split('{'+q+'}').join(o[q]);return s;};
window.kkEZ=Z;
const US_REGS=['bay','nc','sac','cc','la','sd','socal','hi','pnw','lv','ny','mia','tx','co','atl','slc','nola'];
const ALL_REGS=(typeof REGIONS!=='undefined'&&Array.isArray(REGIONS))?REGIONS:US_REGS.concat(['jp','pt','es','de','nl','uk','tw','mx','pa','pr','nz','sp','th','vn','idn','au','cr','col','za','be','fr','it']);
const isAdm=()=>{try{return !!(window.kkCanEdit||(window.kkSB&&kkSB.isAdminNow&&kkSB.isAdminNow()));}catch(e){return false;}};
const viewLab=mode=>{try{if(typeof evvLabel==='function')return evvLabel(mode==='rows'?'View as rows':'View as cards');}catch(e){}return Z(mode==='rows'?'viewRows':'viewCards');};
/* ---------- data: food guides + town gazetteer ---------- */
let G=null,GAZ=null;
/*KK-UXFIX:eats-guides*/let GBAD=null,GK=0,SK=0;
function guides(){if(G)return G;const el=document.getElementById('kkguides');if(!el)return {};const tx=el.textContent||'';if(GBAD&&GBAD.el===el&&GBAD.n===tx.length)return {};try{const v=JSON.parse(tx);if(v&&typeof v==='object'&&Object.keys(v).length){G=v;GBAD=null;return G;}}catch(e){}GBAD={el:el,n:tx.length};return {};}
function guidesOk(){return !!G||(guides(),!!G);}
function kkReEats(){try{if(EA.on||ST.on)renderList();}catch(e){}}
function kkGuidesKick(){if(GK||guidesOk())return;const g=window.__kkRG;if(!g||typeof g.loadGuides!=='function'){GK=2;return;}GK=1;Promise.resolve().then(()=>g.loadGuides()).then(()=>{GK=guidesOk()?0:2;},()=>{GK=guidesOk()?0:2;}).then(kkReEats);}
function kkStayKick(){if(SK||window.__kkSTAYREC)return;const g=window.__kkRG;if(!g||typeof g.loadStay!=='function'){SK=2;return;}SK=1;Promise.resolve().then(()=>g.loadStay()).then(()=>{SK=window.__kkSTAYREC?0:2;},()=>{SK=window.__kkSTAYREC?0:2;}).then(kkReEats);}
document.addEventListener('kk-guides-ready',()=>{if(guidesOk()){GK=0;kkReEats();}});
document.addEventListener('kk-stay-ready',()=>{if(window.__kkSTAYREC){SK=0;kkReEats();}});
const KK_WAIT={en:['Loading food places…','Food places did not load. Tap Kubo Eats to try again.','Loading stays…'],es:['Cargando lugares para comer…','No se pudieron cargar los lugares. Toca Kubo Eats para reintentar.','Cargando alojamientos…'],it:['Caricamento dei locali…','Impossibile caricare i locali. Tocca Kubo Eats per riprovare.','Caricamento degli alloggi…'],ja:['飲食店を読み込み中…','飲食店を読み込めませんでした。Kubo Eats をもう一度タップしてください。','宿泊施設を読み込み中…'],de:['Restaurants werden geladen…','Restaurants konnten nicht geladen werden. Tippe erneut auf Kubo Eats.','Unterkünfte werden geladen…'],pt:['A carregar restaurantes…','Não foi possível carregar os restaurantes. Toque em Kubo Eats para tentar de novo.','A carregar alojamentos…'],nl:['Eetgelegenheden laden…','Eetgelegenheden konden niet laden. Tik opnieuw op Kubo Eats.','Verblijven laden…'],fr:['Chargement des restaurants…','Impossible de charger les restaurants. Touchez Kubo Eats pour réessayer.','Chargement des hébergements…'],zh:['正在載入餐廳…','無法載入餐廳。請再點一次 Kubo Eats。','正在載入住宿…']};
function kkWaitHtml(kind,fail){const m=KK_WAIT[lg()]||KK_WAIT.en;const msg=kind==='stays'?m[2]:(fail?m[1]:m[0]);return `<section class="kk-eatsl" data-kk${kind}="1" data-kkwait="${fail?'fail':'1'}" aria-busy="${fail?'false':'true'}"><div class="kk-eh"><h2>${esc(Z(kind==='stays'?'stays':'eats'))}</h2></div><div class="empty kk-eload" role="status"><b>${esc(msg)}</b></div></section>`;}
function gaz(){if(GAZ)return GAZ;try{GAZ=JSON.parse(document.getElementById('kkgaz').textContent);}catch(e){GAZ={};}return GAZ;}
function town(r,hay){const L=gaz()[r];if(!L||!hay)return null;const h=String(hay).toLowerCase();let best=null,bl=0;
  for(const t of L)for(const k of [t[0]].concat(t[3]||[])){const kl=String(k||'').toLowerCase();if(kl&&kl.length>bl&&h.includes(kl)){best=t;bl=kl.length;}}return best;}
const num=v=>{const n=parseFloat(v);return isNaN(n)?null:n;};
function evPt(x){if(x&&num(x.lat)!=null&&num(x.lng)!=null)return {lat:+x.lat,lon:+x.lng,t:''};const t=town(x.r,[x.v,x.a,x.n].filter(Boolean).join(' | '));return t?{lat:t[1],lon:t[2],t:t[0]}:null;}
function fdPt(r,f,a){if(num(f.lat)!=null&&num(f.lng)!=null)return {lat:+f.lat,lon:+f.lng,t:''};const t=town(r,[f.ad,f.nb].filter(Boolean).join(' | '))||(f.ad||f.nb?null:town(r,a&&a.en));return t?{lat:t[1],lon:t[2],t:t[0]}:null;}
function km(a,b,c,d){const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(x));}
const MI2=8.04672; /* 5 miles */
function score(f){const g=num(f.grt),y=num(f.yrt);if(g!=null&&y!=null)return (g+y)/2;if(g!=null)return g;if(y!=null)return y;return num(f.rt);}
function allFood(r){const g=guides()[r];if(!g||!Array.isArray(g.areas))return [];const out=[];
  const adds=window.kkFoodAdds||{};
  g.areas.forEach(a=>{const add=adds[r+'__'+a.k]||[];const gone=new Set(add.filter(x=>x.closed).map(x=>x.en));
    a.fd.concat(add.filter(x=>!x.closed&&!a.fd.some(f=>f.en===x.en))).forEach(f=>{if(gone.has(f.en))return;try{window.kkFoodGY&&kkFoodGY(f);}catch(e){}out.push({f,a});});});return out;}
window.kkFoodNear=function(x,n){n=n||10;if(!x)return {pt:null,list:[]};const p=evPt(x);if(!p)return {pt:null,list:[]};
  const L=[];const seen=new Set();allFood(x.r).forEach(({f,a})=>{if(seen.has(f.en))return;const q=fdPt(x.r,f,a);if(!q)return;const d=km(p.lat,p.lon,q.lat,q.lon);if(d>MI2)return;seen.add(f.en);L.push({f,a,d,t:q.t,s:score(f)});});
  L.sort((u,v)=>(u.d-v.d)||((v.s||0)-(u.s||0))||String(u.f.en).localeCompare(v.f.en));return {pt:p,list:L.slice(0,n)};};
function fLink(f){return safe(f.w)||('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((f.en||f.ja||'')+' '+(f.ad||f.nb||'')));}
function fName(f){try{return (lg()==='ja'&&f.ja)?f.ja:(f.en||f.ja);}catch(e){return f.en;}}
function fRow(o,showD){const f=o.f;const s=o.s!=null?o.s:score(f);const dl=showD?(o.d<0.15?Z('inT',{t:o.t||''}):Z('mi',{d:(o.d*0.621).toFixed(1)})):'';
  const drag=isAdm()?' draggable="true" title="'+esc(Z('drag'))+'"':'';
  return `<a class="kk-frow" href="${esc(fLink(f))}" target="_blank" rel="noopener" data-kkfood="${esc(f.en)}"${drag}><b>${esc(fName(f))}${f.pick?`<span class="kk-fpk">${esc(Z('pick'))}</span>`:''}</b><span class="kk-frt">${s!=null?'★ '+esc((function(n){n=+n;if(!isFinite(n))return '';if(n>5)n=n/2;return (Math.round(n*10)/10).toFixed(1);})(s)):esc(Z('unr'))}</span><span class="kk-fm">${esc([f.cu,f.nb||(o.a&&o.a.en)].filter(Boolean).join(' · '))}</span><span class="kk-fd">${esc(dl)}</span></a>`;}
const evOf=id=>{try{return (typeof BY_ID!=='undefined'&&BY_ID[id])||EV.find(y=>y.id===id);}catch(e){return null;}};
function ridesHtml(x){const a=(x.v||'').trim();const q=encodeURIComponent(a);
  const uber=`https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=${q}`;
  const lyft=x.lat&&x.lng?`https://lyft.com/ride?id=lyft&destination[latitude]=${x.lat}&destination[longitude]=${x.lng}`:'https://ride.lyft.com/';
  return `<p class="kk-fh">${esc(Z('rides'))}</p><div class="kk-ride2"><a class="kk-rbtn kk-lyft" href="${esc(lyft)}" target="_blank" rel="noopener"${x.lat&&x.lng?'':` data-kxlyft="${esc(a)}"`}>Lyft</a><a class="kk-rbtn kk-uber" href="${esc(uber)}" target="_blank" rel="noopener">Uber</a></div><p class="kk-rnote">${esc(Z('rnote',{v:a||'the venue'}))}${x.lat&&x.lng?'':' '+esc(Z('lnote'))}</p>`;}
function fMore(x){const v=[x.v,x.a].filter(Boolean).join(', ');const u='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('restaurants near '+(v||x.n||''));
  return `<a class="kk-frow kk-fmore" href="${esc(u)}" target="_blank" rel="noopener"><b>${esc(Z('fmore'))} →</b></a>`;}
function foodHtml(x){if(!guidesOk())return `<p class="kk-fh">${esc(Z('near'))}</p><p class="kk-fnote">${esc(Z('fload'))}</p>${fMore(x)}`;
  const r=window.kkFoodNear(x,12);
  if(!r.list.length)return `<p class="kk-fh">${esc(Z('near'))}</p><p class="kk-fnote">${esc(Z('nofood'))}</p>${fMore(x)}`;
  return `<p class="kk-fh">${esc(Z('near'))}</p><div class="kk-flist">${r.list.map(o=>fRow(o,true)).join('')}</div>${fMore(x)}`;}
window.kkRidesHtml=ridesHtml;window.kkFoodPopHtml=foodHtml;
document.addEventListener('click',e=>{const m=e.target.closest&&e.target.closest('[data-kkm="food"],[data-kkm="rides"]');if(!m)return;
  const a=m.closest('article.ev');if(!a)return;const pop=a.querySelector('.kk-pop[data-pop="'+m.dataset.kkm+'"]');if(!pop||pop.hidden)return;
  const sv=a.querySelector('[data-save]');const x=sv&&evOf(sv.dataset.save);if(!x){pop.innerHTML='';return;}
  pop.innerHTML=m.dataset.kkm==='rides'?ridesHtml(x):foodHtml(x);
  /* food guide not downloaded yet: fetch it now, then fill the list */
  if(m.dataset.kkm==='food'&&!guidesOk()){const g=window.__kkRG;Promise.resolve(g&&g.loadGuides?g.loadGuides():null).catch(()=>{}).then(()=>{if(pop.isConnected&&!pop.hidden)pop.innerHTML=foodHtml(x);});}},true);
/* ---------- shared filter helpers ---------- */
const BAY_GROUPS=[{k:'san-francisco',en:'San Francisco',keys:['san-francisco']},{k:'berkeley-east-bay',en:'Berkeley & East Bay',keys:['alameda-county','contra-costa-county']},{k:'north-bay',en:'North Bay',keys:['marin-county','napa-county','sonoma-county-south']},{k:'san-jose-south-bay',en:'San Jose & South Bay',keys:['santa-clara-county']},{k:'peninsula',en:'Peninsula',keys:['san-mateo-county']}];
function areaLabel(a){const l=lg();const pick=l==='ja'?a.ja:l==='zh'?a.zh:l==='mi'?a.mi:null;return (pick&&String(pick).trim())||a.en||a.ja||a.zh||a.mi||a.k;}
function subAreas(r){const g=guides()[r];const areas=(g&&Array.isArray(g.areas))?g.areas:[];
  if(r==='bay')return BAY_GROUPS.map(gr=>({k:gr.k,lab:gr.en,keys:gr.keys.slice()}));
  return areas.map(a=>({k:a.k,lab:areaLabel(a),keys:[a.k]}));}
window.kkEatsSubAreas=subAreas;
function regionLabel(r){try{const b=document.querySelector('[data-r="'+r+'"]');if(b&&b.textContent.trim())return b.textContent.trim();}catch(e){}
  try{if(typeof REGION_NAME==='object'&&REGION_NAME[r])return REGION_NAME[r];}catch(e){}return r;}
function setRegion(r){if(!r||r==='adult')return;try{
  st.r=r;st.country=US_REGS.includes(r)?'us':r;st.area='all';st.cat='all';st.genre='all';st.saved=false;
  st.group=(r==='hi'||!US_REGS.includes(r))?'area':'date';
  try{history.replaceState(null,'','#'+r);}catch(x){}
}catch(e){}EA.r=r;EA.area='all';ST.r=r;ST.area='all';try{render();}catch(e){}}
window.kkEatsSetRegion=setRegion;
const ALIAS={'east bay':['alameda','contra costa','oakland','berkeley','emeryville'],'north bay':['marin','sonoma','napa','san rafael','petaluma'],'peninsula':['san mateo','palo alto','redwood city'],'south bay':['santa clara','san jose','sunnyvale'],'wine country':['napa','sonoma']};
function areaOk(r,o){let A='all';try{A=st.area;}catch(e){}if(!A||A==='all')return true;const al=String(A).toLowerCase();
  const hay=[o.a&&o.a.en,o.f&&o.f.nb,o.f&&o.f.ad,o.city,o.h&&o.h.a,o.h&&o.h.n].filter(Boolean).join(' | ').toLowerCase();if(hay.includes(al))return true;
  if((ALIAS[al]||[]).some(k=>hay.includes(k)))return true;const ta=town(r,A),tf=town(r,hay);return !!(ta&&tf&&ta[0]===tf[0]);}
function qOkFood(o){let q='';try{q=st.q||'';}catch(e){}if(!q)return true;return [o.f.en,o.f.ja,o.f.cu,o.f.nb,o.f.ad,o.a&&o.a.en].filter(Boolean).join(' ').toLowerCase().includes(String(q).toLowerCase());}
function qOkStay(o){let q='';try{q=st.q||'';}catch(e){}if(!q)return true;return [o.h.n,o.h.a,o.h.w,o.city].filter(Boolean).join(' ').toLowerCase().includes(String(q).toLowerCase());}
const tyOf=f=>[...new Set(String(f.cu||'').replace(/\([^)]*\)/g,' ').split(/\s*(?:\/|,|;|·|&|\+|\band\b|\bor\b|\by\b)\s*/i).map(s=>s.trim()).filter(s=>s&&s.length<=28&&!/^\d/.test(s)).map(s=>s.charAt(0).toUpperCase()+s.slice(1)))];
window.kkFoodTypes=tyOf;
/* order persist (admin drag) */
function loadOrd(kind,r){try{return JSON.parse(localStorage.getItem('kk-'+kind+'-ord-'+r)||'[]');}catch(e){return [];}}
function saveOrd(kind,r,ids){try{localStorage.setItem('kk-'+kind+'-ord-'+r,JSON.stringify(ids));}catch(e){}}
function applyOrd(list,kind,r,idFn){const o=loadOrd(kind,r);if(!o||!o.length)return list;return list.slice().sort((a,b)=>{const ia=o.indexOf(idFn(a)),ib=o.indexOf(idFn(b));return (ia<0?9999:ia)-(ib<0?9999:ib);});}
function selHtml(lab,id,attr,allLab,allVal,opts,cur){return `<div class="kk-eabar"><label class="kk-ealab" for="${esc(id)}">${esc(lab)}</label><select id="${esc(id)}" class="kk-earea" ${attr} aria-label="${esc(lab)}"><option value="${esc(allVal)}"${!cur||cur===allVal?' selected':''}>${esc(allLab)}</option>${opts.map(x=>`<option value="${esc(x.k)}"${cur===x.k?' selected':''}>${esc(x.lab)}</option>`).join('')}</select></div>`;}
function viewBtn(mode){if(!isAdm())return '';const next=mode==='rows'?'cards':'rows';return `<button type="button" class="kk-eview" data-kkeview="${next}" aria-pressed="${mode==='cards'?'true':'false'}">${esc(viewLab(next))}</button>`;}
function fCard(o){const f=o.f,s=o.s!=null?o.s:score(f),name=fName(f),href=fLink(f),place=[f.nb,o.a&&o.a.en].filter(Boolean).join(' · ');
  const drag=isAdm()?' draggable="true" title="'+esc(Z('drag'))+'"':'';
  return `<article class="kk-card kk-eatcard${f.pick?' is-pick':''}" data-kkfood="${esc(f.en)}" data-category="other"${drag}>
    <div class="kk-art"><div class="kk-art-top"><div class="kk-date"><span class="d">${s!=null?'★':''}</span><span class="m">${s!=null?esc((function(n){n=+n;if(!isFinite(n))return '';if(n>5)n=n/2;return (Math.round(n*10)/10).toFixed(1);})(s)):esc(Z('unr'))}</span></div>${f.pick?`<span class="kk-badge-pick">${esc(Z('pick'))}</span>`:''}</div></div>
    <div class="main"><h3 class="title"><a href="${esc(href)}" target="_blank" rel="noopener">${esc(name)}${f.pick?`<span class="kk-fpk">${esc(Z('pick'))}</span>`:''}</a></h3>
    <div class="kk-meta2">${place?`<div><span>${esc(place)}</span></div>`:''}${f.cu?`<div><span>${esc(f.cu)}</span></div>`:''}${f.ad?`<div><span>${esc(f.ad)}</span></div>`:''}</div>
    <div class="kk-cat2"><span class="kk-dot">${esc([f.cu,o.a&&o.a.en].filter(Boolean).join(' · ')||'')}</span></div>
    <div class="kk-primary"><a class="kk-btn pri" href="${esc(href)}" target="_blank" rel="noopener">${esc(safe(f.w)?Z('site'):Z('maps'))}</a></div></div></article>`;}
function regionSel(){const r=EA.r||'bay';const opts=ALL_REGS.filter(x=>x!=='adult').map(x=>`<option value="${esc(x)}"${x===r?' selected':''}>${esc(regionLabel(x))}</option>`).join('');
  return `<div class="kk-eabar"><label class="kk-ealab" for="kk-ereg">${esc(Z('region'))}</label><select id="kk-ereg" class="kk-earea" data-kkereg="1" aria-label="${esc(Z('region'))}">${opts}</select></div>`;}
/* ---------- Kubo Eats ---------- */
const EA={on:false,ty:[],note:'',area:'all',r:'',view:'rows'};
window.kkEats=()=>({on:EA.on,types:EA.ty.slice(),area:EA.area||'all',view:EA.view||'rows'});
function subOk(o){if(!EA.area||EA.area==='all')return true;const g=subAreas(EA.r||'bay').find(s=>s.k===EA.area);return !!(g&&o.a&&g.keys.includes(o.a.k));}
function eatsReg(){let r='bay';try{r=st.r;}catch(e){}if(EA.r!==r){EA.r=r;EA.area='all';}else if(EA.area&&EA.area!=='all'&&!subAreas(r).some(s=>s.k===EA.area))EA.area='all';return r;}
function eatsPool(){const r=eatsReg();if(r==='adult')return [];return allFood(r).filter(o=>areaOk(r,o)&&subOk(o)&&qOkFood(o));}
function eatsHtml(){if(!guidesOk()){kkGuidesKick();return kkWaitHtml('eats',GK===2);}const pool=eatsPool();const tc={};pool.forEach(o=>tyOf(o.f).forEach(t=>{tc[t]=(tc[t]||0)+1;}));
  EA.ty=EA.ty.filter(t=>tc[t]);const types=Object.keys(tc).sort((a,b)=>tc[b]-tc[a]||a.localeCompare(b)).slice(0,40);EA.ty.forEach(t=>{if(!types.includes(t))types.push(t);});
  let list=pool.filter(o=>!EA.ty.length||tyOf(o.f).some(t=>EA.ty.includes(t))).map(o=>Object.assign(o,{s:score(o.f)}))
    .sort((u,v)=>(!!v.f.pick-!!u.f.pick)||((v.s!=null)-(u.s!=null))||((v.s||0)-(u.s||0))||String(u.f.en).localeCompare(v.f.en));
  list=applyOrd(list,'eats',EA.r,o=>o.f.en);
  const full=EA.ty.length>=3;
  const chips=`<button type="button" class="chip" data-kkety="" aria-pressed="${!EA.ty.length}">${esc(Z('all'))}</button>`+types.map(t=>{const on=EA.ty.includes(t);return `<button type="button" class="chip" data-kkety="${esc(t)}" aria-pressed="${on}"${full&&!on?' aria-disabled="true"':''}>${esc(t)}<span class="n">${tc[t]}</span></button>`;}).join('');
  const body=list.length?(EA.view==='cards'?`<div class="kk-egrid">${list.map(fCard).join('')}</div>`:`<div class="kk-flist">${list.map(o=>fRow(o,false)).join('')}</div>`):`<div class="empty"><b>${esc(Z('none'))}</b></div>`;
  return `<section class="kk-eatsl${EA.view==='cards'?' kk-cards':''}" data-kkeats="1"><div class="kk-eh"><h2>${esc(Z('eats'))}</h2><button type="button" class="kk-myk" data-kkmyk="restaurant" title="${esc(Z('mykR'))}" aria-label="${esc(Z('mykR'))}">${esc(Z('myk'))}</button></div>
   ${regionSel()}
   ${selHtml(Z('area'),'kk-earea','data-kkearea="1"',Z('allA'),'all',subAreas(EA.r||'bay'),EA.area)}
   <div class="kk-tybar" role="group" aria-label="${esc(Z('ty'))}">${chips}</div><p class="kk-tyn" aria-live="polite">${esc(EA.note||Z('upto'))}</p>
   ${viewBtn(EA.view||'rows')}
   ${body}</section>`;}
window.kkEatsHtml=eatsHtml;
/* ---------- Kubo Stays ---------- */
(function(){const A={"en": {"htBoutique": "Boutique", "htHostel": "Hostel", "htInn": "Inn & motel", "htGuest": "Guesthouse", "htApart": "Aparthotel", "htRyokan": "Ryokan", "htCapsule": "Capsule hotel", "dog": "Dog friendly", "dogSg": "Dogs allowed per the hotel’s Google Hotels listing", "dogSo": "Dogs allowed per the hotel’s own website", "dogSc": "Dogs allowed under the chain’s all-hotel pet policy", "amen": "Amenities", "clr": "Clear filters", "poolC": "Pool", "htVac": "Vacation rental"}, "es": {"htBoutique": "Boutique", "htHostel": "Hostel", "htInn": "Posada y motel", "htGuest": "Casa de huéspedes", "htApart": "Apartahotel", "htRyokan": "Ryokan", "htCapsule": "Hotel cápsula", "dog": "Admite perros", "dogSg": "Admite perros según su ficha de Google Hotels", "dogSo": "Admite perros según la web del hotel", "dogSc": "Admite perros según la política de mascotas de la cadena", "amen": "Servicios", "clr": "Borrar filtros", "poolC": "Piscina", "htVac": "Alquiler vacacional"}, "ja": {"htBoutique": "ブティック", "htHostel": "ホステル", "htInn": "イン・モーテル", "htGuest": "ゲストハウス", "htApart": "アパートメントホテル", "htRyokan": "旅館", "htCapsule": "カプセルホテル", "dog": "犬同伴OK", "dogSg": "Google ホテルの掲載情報で犬の同伴可", "dogSo": "ホテル公式サイトで犬の同伴可", "dogSc": "チェーン全体のペットポリシーで犬の同伴可", "amen": "設備", "clr": "フィルターをクリア", "poolC": "プール", "htVac": "バケーションレンタル"}, "de": {"htBoutique": "Boutique", "htHostel": "Hostel", "htInn": "Gasthof & Motel", "htGuest": "Pension", "htApart": "Aparthotel", "htRyokan": "Ryokan", "htCapsule": "Kapselhotel", "dog": "Hunde willkommen", "dogSg": "Hunde erlaubt laut Google-Hotels-Eintrag", "dogSo": "Hunde erlaubt laut Website des Hotels", "dogSc": "Hunde erlaubt laut Haustierregel der Kette", "amen": "Ausstattung", "clr": "Filter löschen", "poolC": "Pool", "htVac": "Ferienunterkunft"}, "fr": {"htBoutique": "Boutique", "htHostel": "Auberge de jeunesse", "htInn": "Auberge et motel", "htGuest": "Maison d’hôtes", "htApart": "Appart’hôtel", "htRyokan": "Ryokan", "htCapsule": "Hôtel capsule", "dog": "Chiens acceptés", "dogSg": "Chiens acceptés selon la fiche Google Hotels", "dogSo": "Chiens acceptés selon le site de l’hôtel", "dogSc": "Chiens acceptés selon la politique de la chaîne", "amen": "Équipements", "clr": "Effacer les filtres", "poolC": "Piscine", "htVac": "Location de vacances"}, "it": {"htBoutique": "Boutique", "htHostel": "Ostello", "htInn": "Locanda e motel", "htGuest": "Pensione", "htApart": "Residence", "htRyokan": "Ryokan", "htCapsule": "Hotel capsula", "dog": "Cani ammessi", "dogSg": "Cani ammessi secondo la scheda Google Hotels", "dogSo": "Cani ammessi secondo il sito dell’hotel", "dogSc": "Cani ammessi secondo la policy della catena", "amen": "Servizi", "clr": "Cancella filtri", "poolC": "Piscina", "htVac": "Casa vacanze"}, "pt": {"htBoutique": "Boutique", "htHostel": "Hostel", "htInn": "Pousada e motel", "htGuest": "Casa de hóspedes", "htApart": "Apart-hotel", "htRyokan": "Ryokan", "htCapsule": "Hotel cápsula", "dog": "Aceita cães", "dogSg": "Aceita cães segundo a ficha no Google Hotels", "dogSo": "Aceita cães segundo o site do hotel", "dogSc": "Aceita cães segundo a política da rede", "amen": "Comodidades", "clr": "Limpar filtros", "poolC": "Piscina", "htVac": "Aluguel de temporada"}, "nl": {"htBoutique": "Boutique", "htHostel": "Hostel", "htInn": "Herberg & motel", "htGuest": "Pension", "htApart": "Appartementhotel", "htRyokan": "Ryokan", "htCapsule": "Capsulehotel", "dog": "Honden welkom", "dogSg": "Honden toegestaan volgens Google Hotels", "dogSo": "Honden toegestaan volgens de website van het hotel", "dogSc": "Honden toegestaan volgens het huisdierbeleid van de keten", "amen": "Voorzieningen", "clr": "Filters wissen", "poolC": "Zwembad", "htVac": "Vakantiewoning"}, "zh": {"htBoutique": "精品酒店", "htHostel": "青年旅舍", "htInn": "旅馆／汽车旅馆", "htGuest": "家庭旅馆", "htApart": "公寓式酒店", "htRyokan": "日式旅馆", "htCapsule": "胶囊旅馆", "dog": "可带狗狗", "dogSg": "据 Google 酒店信息可携带狗狗", "dogSo": "据酒店官网可携带狗狗", "dogSc": "据连锁酒店宠物政策可携带狗狗", "amen": "设施", "clr": "清除筛选", "poolC": "泳池", "htVac": "度假租屋"}};for(const l in A){if(EZ[l])Object.assign(EZ[l],A[l]);}})();
const ST={on:false,ty:[],note:'',area:'all',r:'',view:(function(){try{return localStorage.getItem('kk-stview')==='cards'?'cards':'rows';}catch(e){return 'rows';}})(),pool:'all',am:[]};
window.kkStays=()=>({on:ST.on,types:ST.ty.slice(),area:ST.area||'all',view:ST.view||'rows',pool:ST.am.includes('pool')?'yes':'all',amen:ST.am.slice()});
const US_CITY={'San Francisco':'bay','Oakland':'bay','Park City':'slc','Boulder':'co','Reno':'lv','San Jose':'bay','Half Moon Bay':'bay','Menlo Park':'bay','Napa Valley':'bay','Healdsburg':'bay','Sacramento':'sac','Los Angeles':'la','San Diego':'sd','Fresno':'cc','Bakersfield':'cc','Santa Barbara':'cc','Monterey':'cc','Santa Cruz':'cc','San Luis Obispo':'cc','Palm Springs':'socal','Temecula':'socal','Lancaster':'socal','Big Bear Lake':'socal','Honolulu':'hi','Kāneʻohe':'hi','North Shore':'hi','Leeward Oʻahu':'hi','Haleʻiwa':'hi','Kailua (Oʻahu)':'hi','Kāʻanapali':'hi','Kahului':'hi','Nāpili':'hi','Lahaina':'hi','Wailuku':'hi','Kaunakakai':'hi','Wailea':'hi','Kīhei':'hi','Makawao':'hi','Kula':'hi','Paʻia':'hi','Haʻikū':'hi','Hāna':'hi','Kailua-Kona':'hi','Kona':'hi','Waikoloa':'hi','Waimea':'hi','Kohala':'hi','Princeville':'hi','Kapaʻa':'hi','Poʻipū':'hi','Līhuʻe':'hi','Hilo':'hi','Volcano':'hi','Puna':'hi','Kōloa':'hi','Hanalei':'hi','Honokaʻa':'hi','Hanapēpē':'hi','Lānaʻi City':'hi','Wailua':'hi','Seattle':'pnw','Portland':'pnw','Las Vegas':'lv','New York':'ny','Miami':'mia','Austin':'tx','Denver':'co','Atlanta':'atl','Salt Lake City':'slc','New Orleans':'nola','Santa Rosa':'nc','Eureka':'nc','Ukiah':'nc','Fort Bragg':'nc','Mendocino':'nc','Lakeport':'nc'};
const KK_HT=['Five-star','Resort','Boutique','Bed and breakfast','Guesthouse','Inn & motel','Hostel','Aparthotel','Vacation rental','Ryokan','Capsule hotel','Hotel'];
function stayTypes(h){if(h&&Array.isArray(h.t)&&h.t.length)return h.t.slice();const t=((h&&h.n)||'')+' '+((h&&h.w)||'');const out=[];
  if(/\bresorts?\b/i.test(t))out.push('Resort');
  if(/bed\s*(?:&|and)\s*breakfast|\bb&b\b|\bbnb\b/i.test(t))out.push('Bed and breakfast');
  if(!out.length)out.push('Hotel');return out;}
function stayTypeLab(k){const m={'Five-star':'htFive','Resort':'htResort','Bed and breakfast':'htBnb','Hotel':'htHotel','Boutique':'htBoutique','Hostel':'htHostel','Inn & motel':'htInn','Guesthouse':'htGuest','Aparthotel':'htApart','Ryokan':'htRyokan','Capsule hotel':'htCapsule','Vacation rental':'htVac'};return m[k]?Z(m[k]):k;}
function stDog(h){return !!(h&&h.df===1);}
function stDogSrc(h){return h&&h.ds==='o'?Z('dogSo'):h&&h.ds==='c'?Z('dogSc'):Z('dogSg');}
function stDogB(h){return stDog(h)?`<span class="kk-dogb" title="${esc(stDogSrc(h))}">${esc(Z('dog'))}</span>`:'';}
function stViewBtn(mode){const next=mode==='rows'?'cards':'rows';return `<button type="button" class="kk-eview kk-sview" data-kkeview="${next}" aria-pressed="${mode==='cards'?'true':'false'}">${esc(viewLab(next))}</button>`;}

function stayAreaKey(r,city,h){if(r==='bay'){const s=city+' '+((h&&h.a)||'');
    if(/san francisco/i.test(city))return 'san-francisco';
    if(/oakland|berkeley|alameda|emeryville|contra costa/i.test(s))return 'berkeley-east-bay';
    if(/marin|napa|sonoma|san rafael|petaluma/i.test(s))return 'north-bay';
    if(/san jose|santa clara|sunnyvale|cupertino/i.test(s))return 'san-jose-south-bay';
    if(/san mateo|palo alto|redwood|peninsula/i.test(s))return 'peninsula';
    return 'city:'+city;}
  const areas=(guides()[r]&&guides()[r].areas)||[];const cl=String(city||'').toLowerCase();
  for(const a of areas){const names=[a.k,a.en,a.ja,a.zh,a.mi].filter(Boolean).map(s=>String(s).toLowerCase());
    if(names.some(n=>n&&(cl===n||cl.includes(n)||n.includes(cl))))return a.k;}
  return 'city:'+city;}
function stayAll(r){const rec=window.kkStayRec||{};const out=[];
  if(US_REGS.includes(r)){const cities=(rec.us||{});
    Object.keys(cities).forEach(city=>{if(US_CITY[city]!==r)return;(cities[city]||[]).forEach(h=>out.push({h,city,r,aKey:stayAreaKey(r,city,h)}));});}
  else{const cities=(rec[r]||{});Object.keys(cities).forEach(city=>{(cities[city]||[]).forEach(h=>out.push({h,city,r,aKey:stayAreaKey(r,city,h)}));});}
  return out;}
function staySubs(r){const base=subAreas(r).map(s=>({k:s.k,lab:s.lab,keys:s.keys||[s.k]}));
  const seen=new Set(base.map(s=>s.k));
  stayAll(r).forEach(o=>{if(o.aKey&&!seen.has(o.aKey)&&!(base.some(s=>(s.keys||[]).includes(o.aKey)))){const lab=o.aKey.indexOf('city:')===0?o.aKey.slice(5):o.city;base.push({k:o.aKey,lab,keys:[o.aKey]});seen.add(o.aKey);}});
  return base;}
function staySubOk(o){if(!ST.area||ST.area==='all')return true;const g=staySubs(ST.r||'bay').find(s=>s.k===ST.area);
  if(g)return (g.keys||[g.k]).includes(o.aKey)||o.aKey===ST.area;return o.aKey===ST.area;}
function poolKnown(h){return h&&(h.pool!=null||h.hasPool!=null||h.has_pool!=null);}
function poolVal(h){if(!h)return null;if(h.pool===true||h.hasPool===true||h.has_pool===true||h.pool==='yes'||h.pool===1)return true;if(h.pool===false||h.hasPool===false||h.has_pool===false||h.pool==='no'||h.pool===0)return false;return null;}
function poolOk(h){return stAmOk(h,ST.am);}
function stAmOk(h,am){for(const a of am){if(a==='pool'&&poolVal(h)!==true)return false;if(a==='dog'&&!stDog(h))return false;}return true;}
function staysReg(){let r='bay';try{r=st.r;}catch(e){}if(ST.r!==r){ST.r=r;ST.area='all';}else if(ST.area&&ST.area!=='all'&&!staySubs(r).some(s=>s.k===ST.area))ST.area='all';return r;}
function staysPool(){const r=staysReg();if(r==='adult')return [];return stayAll(r).filter(o=>areaOk(r,o)&&staySubOk(o)&&qOkStay(o)&&poolOk(o.h));}
function sLink(h,city){return safe(h.u)||('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((h.n||'')+' '+(h.a||'')+' '+(city||'')));}
function kkSc(h){const g=h&&h.gr!=null?+h.gr:null,y=h&&h.yr!=null?+h.yr:null;return g!=null&&y!=null?(g+y)/2:(g!=null?g:y);}
function kkScTxt(h){const c=kkSc(h);return c==null?'':'★'+(Math.round(c*10)/10).toFixed(1);}
function kkScSrc(h){const f=n=>Number(n||0).toLocaleString('en-US');return [h.gr!=null?'Google '+h.gr+(h.gn?' ('+f(h.gn)+')':''):'',h.yr!=null?'Yelp '+h.yr+(h.yn?' ('+f(h.yn)+')':''):''].filter(Boolean).join(' · ');}
function kkStayCmp(u,v){const a=u.h,b=v.h,ca=kkSc(a),cb=kkSc(b);if((ca==null)!==(cb==null))return ca==null?1:-1;if(ca!=null){const d=Math.round(cb*10)-Math.round(ca*10);if(d)return d;}const ma=a.mv?0:1,mb=b.mv?0:1;if(ma!==mb)return ma-mb;const ra=(a.gn||0)+(a.yn||0),rb=(b.gn||0)+(b.yn||0);if(ra!==rb)return rb-ra;return String(a.n||'').localeCompare(b.n||'');}
function sRow(o){const h=o.h,drag=isAdm()?' draggable="true" title="'+esc(Z('drag'))+'"':'';
  const sBooks=(window.kkStayBooks?kkStayBooks(h,o.city):[]).map(b=>`<a class="kk-btn" data-kkbook="${esc(b.id)}" href="${esc(b.href)}" target="_blank" rel="noopener">${esc(b.p?Z('bookOn',{p:b.p}):Z('book'))}</a>`).join('');
  return `<div class="kk-fwrap"><a class="kk-frow" href="${esc(sLink(h,o.city))}" target="_blank" rel="noopener" data-kkstay="${esc((h.n||'')+'|'+(o.city||''))}"${drag}><b>${esc(h.n||'')}${stDogB(h)}</b><span class="kk-frt">${esc([kkScTxt(h),h.p].filter(Boolean).join(' '))}</span><span class="kk-fm">${esc([stayTypes(h).map(stayTypeLab).join(', '),h.a||o.city].filter(Boolean).join(' · '))}</span><span class="kk-fd">${esc(kkScSrc(h))}</span></a><span class="kk-fbook">${sBooks}</span></div>`;}
function sCard(o){const h=o.h,href=sLink(h,o.city),drag=isAdm()?' draggable="true" title="'+esc(Z('drag'))+'"':'';
  return `<article class="kk-card kk-staycard" data-kkstay="${esc((h.n||'')+'|'+(o.city||''))}" data-category="other"${drag}>
    <div class="kk-art"><div class="kk-art-top"><div class="kk-date"><span class="d">${esc((h.p||'').slice(0,4)||'·')}</span><span class="m">${esc(stayTypeLab(stayTypes(h)[0]||'Hotel'))}</span></div></div></div>
    <div class="main"><h3 class="title"><a href="${esc(href)}" target="_blank" rel="noopener">${esc(h.n||'')}</a></h3>${stDogB(h)}
    <div class="kk-meta2">${o.city||h.a?`<div><span>${esc([h.a,o.city].filter(Boolean).join(' · '))}</span></div>`:''}${h.w?`<div><span>${esc(h.w)}</span></div>`:''}${kkSc(h)!=null?`<div><span>${esc(kkScTxt(h)+' · '+kkScSrc(h))}</span></div>`:''}</div>
    <div class="kk-cat2"><span class="kk-dot">${esc(stayTypes(h).map(stayTypeLab).join(' · '))}</span></div>
    <div class="kk-primary"><a class="kk-btn pri" href="${esc(href)}" target="_blank" rel="noopener">${esc(safe(h.u)?Z('site'):Z('maps'))}</a>${(window.kkStayBooks?kkStayBooks(h,o.city):[]).map(b=>`<a class="kk-btn" data-kkbook="${esc(b.id)}" href="${esc(b.href)}" target="_blank" rel="noopener">${esc(b.p?Z('bookOn',{p:b.p}):Z('book'))}</a>`).join('')}</div></div></article>`;}
function staysHtml(){if(!window.__kkSTAYREC&&SK!==2&&window.__kkRG&&typeof __kkRG.loadStay==='function'){kkStayKick();if(!window.__kkSTAYREC)return kkWaitHtml('stays',false);}const r=staysReg();const all=r==='adult'?[]:stayAll(r).filter(o=>areaOk(r,o)&&qOkStay(o));
  const subs=staySubs(ST.r||'bay');const subN={};all.forEach(o=>{subs.forEach(g=>{if((g.keys||[g.k]).includes(o.aKey)||o.aKey===g.k)subN[g.k]=(subN[g.k]||0)+1;});});
  const inArea=all.filter(o=>staySubOk(o));
  const amPool=inArea.filter(o=>stAmOk(o.h,ST.am));
  const tc={};amPool.forEach(o=>stayTypes(o.h).forEach(t=>{tc[t]=(tc[t]||0)+1;}));
  const tcAll={};inArea.forEach(o=>stayTypes(o.h).forEach(t=>{tcAll[t]=1;}));
  ST.ty=ST.ty.filter(t=>tcAll[t]);
  const types=KK_HT.filter(t=>tcAll[t]).concat(Object.keys(tcAll).filter(t=>!KK_HT.includes(t)).sort());
  const tyOk=o=>!ST.ty.length||stayTypes(o.h).some(t=>ST.ty.includes(t));
  const tyPool=inArea.filter(tyOk);
  const amN=k=>tyPool.filter(o=>stAmOk(o.h,ST.am.filter(x=>x!==k).concat([k]))).length;
  let list=amPool.filter(tyOk).sort(kkStayCmp);
  list=applyOrd(list,'stays',ST.r,o=>(o.h.n||'')+'|'+(o.city||''));
  const chip=(attr,val,on,lab,n)=>`<button type="button" class="chip" ${attr}="${esc(val)}" aria-pressed="${on}">${esc(lab)}${n!=null?`<span class="n">${n}</span>`:''}</button>`;
  const areaChips=subs.length?`<div class="kk-tybar kk-sarow" role="group" aria-label="${esc(Z('area'))}">${chip('data-kkhsa','all',!ST.area||ST.area==='all',Z('allA'),all.length)}${subs.filter(g=>subN[g.k]).map(g=>chip('data-kkhsa',g.k,ST.area===g.k,g.lab,subN[g.k])).join('')}</div>`:'';
  const tyChips=chip('data-kkhty','',!ST.ty.length,Z('all'),null)+types.map(t=>chip('data-kkhty',t,ST.ty.includes(t),stayTypeLab(t),tc[t]||0)).join('');
  const amChips=[['dog',Z('dog')],['pool',Z('poolC')]].map(([k,l])=>chip('data-kkham',k,ST.am.includes(k),l,amN(k))).join('');
  const any=(ST.area&&ST.area!=='all')||ST.ty.length||ST.am.length;
  const body=list.length?(ST.view==='cards'?`<div class="kk-egrid">${list.map(sCard).join('')}</div>`:`<div class="kk-flist">${list.map(sRow).join('')}</div>`):`<div class="empty"><b>${esc(Z('noneS'))}</b></div>`;
  return `<section class="kk-eatsl${ST.view==='cards'?' kk-cards':''}" data-kkstays="1"><div class="kk-eh"><h2>${esc(Z('stays'))}</h2><button type="button" class="kk-myk" data-kkmyk="hotel" title="${esc(Z('mykH'))}" aria-label="${esc(Z('mykH'))}">${esc(Z('myk'))}</button></div>
   ${areaChips}
   <div class="kk-tybar kk-styrow" role="group" aria-label="${esc(Z('hty'))}">${tyChips}</div>
   <div class="kk-tybar kk-samrow" role="group" aria-label="${esc(Z('amen'))}">${amChips}${any?`<button type="button" class="chip kk-sclr" data-kkhclr="1">${esc(Z('clr'))}</button>`:''}</div>
   <p class="kk-tyn" aria-live="polite">${esc(ST.note||'')}</p>
   ${stViewBtn(ST.view||'rows')}
   ${body}</section>`;}
window.kkStaysHtml=staysHtml;

function hookList(){if(typeof renderList!=='function'||renderList.__kkEats)return;const _rl=renderList;
  renderList=function(){if(!EA.on&&!ST.on)return _rl.apply(this,arguments);const l=document.getElementById('list');if(!l)return;l.innerHTML=ST.on?staysHtml():eatsHtml();
    const c=document.getElementById('count');if(c){const n=l.querySelectorAll('.kk-frow,.kk-eatcard,.kk-staycard').length;c.textContent=n+' '+(ST.on?Z('staysN'):Z('places'));}};renderList.__kkEats=1;}
function setEats(on){EA.on=!!on;if(EA.on&&GK===2)GK=0;if(EA.on)ST.on=false;EA.note='';document.documentElement.classList.toggle('kk-eatson',EA.on);document.documentElement.classList.toggle('kk-stayson',ST.on);syncEats();try{render();}catch(e){}}
function setStays(on){ST.on=!!on;if(ST.on&&SK===2)SK=0;if(ST.on)EA.on=false;ST.note='';document.documentElement.classList.toggle('kk-eatson',EA.on);document.documentElement.classList.toggle('kk-stayson',ST.on);syncEats();try{render();}catch(e){}}
window.kkSetEats=setEats;window.kkSetStays=setStays;
function syncEats(){const row=document.querySelector('.kk-adultrow');if(!row)return;
  let b=row.querySelector('.kk-eats');
  if(!b){b=document.createElement('button');b.type='button';b.className='kk-eats';b.dataset.kkeatsbtn='1';const ag=row.querySelector('.kk-adult');if(ag)ag.after(b);else row.insertBefore(b,row.firstChild);}
  let s=row.querySelector('.kk-stays');
  if(!s){s=document.createElement('button');s.type='button';s.className='kk-stays';s.dataset.kkstaysbtn='1';b.after(s);}
  const te=Z('eats');if(b.textContent!==te)b.textContent=te;const pe=String(EA.on);if(b.getAttribute('aria-pressed')!==pe)b.setAttribute('aria-pressed',pe);b.setAttribute('aria-controls','list');
  const ts=Z('stays');if(s.textContent!==ts)s.textContent=ts;const ps=String(ST.on);if(s.getAttribute('aria-pressed')!==ps)s.setAttribute('aria-pressed',ps);s.setAttribute('aria-controls','list');}

document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
  if(t.closest('[data-kkeatsbtn]')){e.preventDefault();e.stopPropagation();e.__kkEatsDone=1;setEats(!EA.on);return;}
  if(t.closest('[data-kkstaysbtn]')){e.preventDefault();e.stopPropagation();e.__kkEatsDone=1;setStays(!ST.on);return;}
  const vw=t.closest('[data-kkeview]');if(vw){e.preventDefault();e.stopPropagation();if(!ST.on&&!isAdm())return;const next=vw.dataset.kkeview||'rows';if(ST.on){ST.view=next;try{localStorage.setItem('kk-stview',next);}catch(x){}}else EA.view=next;try{renderList();}catch(x){}return;}
  const c=t.closest('[data-kkety]');if(c){e.preventDefault();e.stopPropagation();const v=c.dataset.kkety;
    if(!v){EA.ty=[];EA.note='';}else if(EA.ty.includes(v)){EA.ty=EA.ty.filter(x=>x!==v);EA.note='';}else if(EA.ty.length>=3){EA.note=Z('max');}else{EA.ty.push(v);EA.note='';}
    try{renderList();}catch(x){}return;}
  const h=t.closest('[data-kkhty]');if(h){e.preventDefault();e.stopPropagation();const v=h.dataset.kkhty;
    if(!v){ST.ty=[];}else if(ST.ty.includes(v)){ST.ty=ST.ty.filter(x=>x!==v);}else{ST.ty.push(v);}ST.note='';
    try{renderList();}catch(x){}return;}
  const ha=t.closest('[data-kkham]');if(ha){e.preventDefault();e.stopPropagation();const v=ha.dataset.kkham;ST.am=ST.am.includes(v)?ST.am.filter(x=>x!==v):ST.am.concat([v]);try{renderList();}catch(x){}return;}
  const hs=t.closest('[data-kkhsa]');if(hs){e.preventDefault();e.stopPropagation();ST.area=hs.dataset.kkhsa||'all';try{renderList();}catch(x){}return;}
  if(t.closest('[data-kkhclr]')){e.preventDefault();e.stopPropagation();ST.ty=[];ST.am=[];ST.area='all';ST.note='';try{renderList();}catch(x){}return;}
},true);
document.addEventListener('change',e=>{const el=e.target&&e.target.closest&&(e.target.closest('[data-kkereg],[data-kkearea],[data-kksarea],[data-kkspool]'));if(!el)return;
  if(el.hasAttribute('data-kkereg')){setRegion(el.value);return;}
  if(el.hasAttribute('data-kkearea')){EA.area=el.value||'all';try{renderList();}catch(x){}return;}
  if(el.hasAttribute('data-kksarea')){ST.area=el.value||'all';try{renderList();}catch(x){}return;}
  if(el.hasAttribute('data-kkspool')){ST.pool=el.value||'all';try{renderList();}catch(x){}return;}
},true);
/* admin drag-to-rearrange */
let dragEl=null;
document.addEventListener('dragstart',e=>{if(!isAdm()){e.preventDefault();return;}const el=e.target.closest&&e.target.closest('[data-kkfood],[data-kkstay]');if(!el)return;dragEl=el;try{e.dataTransfer.setData('text/plain',el.dataset.kkfood||el.dataset.kkstay||'');e.dataTransfer.effectAllowed='move';}catch(x){}},true);
document.addEventListener('dragover',e=>{if(!dragEl)return;const el=e.target.closest&&e.target.closest('[data-kkfood],[data-kkstay]');if(!el||el===dragEl)return;e.preventDefault();el.classList.add('kk-dragover');},true);
document.addEventListener('dragleave',e=>{const el=e.target.closest&&e.target.closest('[data-kkfood],[data-kkstay]');if(el)el.classList.remove('kk-dragover');},true);
document.addEventListener('drop',e=>{if(!isAdm()||!dragEl)return;const el=e.target.closest&&e.target.closest('[data-kkfood],[data-kkstay]');if(!el||el===dragEl)return;e.preventDefault();el.classList.remove('kk-dragover');
  const parent=el.parentElement;if(parent)parent.insertBefore(dragEl,el);
  const kind=ST.on?'stays':'eats';const r=ST.on?ST.r:EA.r;const ids=[...parent.querySelectorAll(ST.on?'[data-kkstay]':'[data-kkfood]')].map(n=>n.dataset.kkstay||n.dataset.kkfood);
  saveOrd(kind,r,ids);dragEl=null;},true);
document.addEventListener('dragend',()=>{document.querySelectorAll('.kk-dragover').forEach(n=>n.classList.remove('kk-dragover'));dragEl=null;},true);

/* ---------- My Korner add buttons (Food guide, Kubo Eats, Stay) ---------- */
function slug(t){return String(t||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,80);}
/* airline + airport lists (used by the review forms; not user-editable free text) */
const KK_AIRLINES=["Aer Lingus","Aeromexico","Air Canada","Air China","Air France","Air New Zealand","Air Tahiti Nui","Alaska Airlines","American Airlines","ANA","Asiana","Austrian Airlines","Avianca","British Airways","Caribbean Airlines","Cathay Pacific","China Airlines","China Eastern","China Southern","Copa Airlines","Delta Air Lines","easyJet","Emirates","Ethiopian Airlines","Etihad","EVA Air","Finnair","Frontier","Hawaiian Airlines","Iberia","ITA Airways","Japan Airlines","JetBlue","KLM","Korean Air","LATAM","Lufthansa","Malaysia Airlines","Philippine Airlines","Porter","Qantas","Qatar Airways","Ryanair","SAS","Singapore Airlines","Southwest","Spirit","Sun Country","SWISS","TAP Air Portugal","Thai Airways","Turkish Airlines","United","Virgin Atlantic","Volaris","WestJet"];
const KK_AIRPORTS=[["ATL","Atlanta"],["LAX","Los Angeles"],["ORD","Chicago O'Hare"],["DFW","Dallas/Fort Worth"],["DEN","Denver"],["JFK","New York JFK"],["SFO","San Francisco"],["SEA","Seattle"],["LAS","Las Vegas"],["MCO","Orlando"],["EWR","Newark"],["CLT","Charlotte"],["PHX","Phoenix"],["IAH","Houston Intercontinental"],["MIA","Miami"],["BOS","Boston"],["MSP","Minneapolis"],["FLL","Fort Lauderdale"],["DTW","Detroit"],["PHL","Philadelphia"],["LGA","New York LaGuardia"],["BWI","Baltimore"],["SLC","Salt Lake City"],["SAN","San Diego"],["IAD","Washington Dulles"],["DCA","Washington Reagan"],["TPA","Tampa"],["PDX","Portland"],["HNL","Honolulu"],["STL","St. Louis"],["BNA","Nashville"],["AUS","Austin"],["MDW","Chicago Midway"],["RDU","Raleigh-Durham"],["MSY","New Orleans"],["SJC","San Jose"],["OAK","Oakland"],["SMF","Sacramento"],["SNA","Orange County"],["BUR","Burbank"],["ONT","Ontario CA"],["SAT","San Antonio"],["HOU","Houston Hobby"],["DAL","Dallas Love"],["MCI","Kansas City"],["CLE","Cleveland"],["PIT","Pittsburgh"],["IND","Indianapolis"],["CMH","Columbus"],["CVG","Cincinnati"],["MKE","Milwaukee"],["JAX","Jacksonville"],["RSW","Fort Myers"],["PBI","West Palm Beach"],["OGG","Kahului Maui"],["KOA","Kona"],["LIH","Lihue Kauai"],["ANC","Anchorage"],["ABQ","Albuquerque"],["TUS","Tucson"],["BOI","Boise"],["GEG","Spokane"],["RNO","Reno"],["FAT","Fresno"],["PSP","Palm Springs"],["YVR","Vancouver"],["YYZ","Toronto Pearson"],["YUL","Montreal"],["YYC","Calgary"],["YOW","Ottawa"],["CUN","Cancun"],["MEX","Mexico City"],["GDL","Guadalajara"],["SJU","San Juan"],["PTY","Panama City"],["GRU","São Paulo"],["GIG","Rio de Janeiro"],["BOG","Bogota"],["LIM","Lima"],["EZE","Buenos Aires"],["LHR","London Heathrow"],["LGW","London Gatwick"],["CDG","Paris Charles de Gaulle"],["ORY","Paris Orly"],["AMS","Amsterdam"],["FRA","Frankfurt"],["MUC","Munich"],["MAD","Madrid"],["BCN","Barcelona"],["FCO","Rome Fiumicino"],["MXP","Milan Malpensa"],["LIS","Lisbon"],["OPO","Porto"],["DUB","Dublin"],["ZRH","Zurich"],["VIE","Vienna"],["CPH","Copenhagen"],["ARN","Stockholm"],["OSL","Oslo"],["HEL","Helsinki"],["BRU","Brussels"],["ATH","Athens"],["IST","Istanbul"],["NRT","Tokyo Narita"],["HND","Tokyo Haneda"],["KIX","Osaka Kansai"],["ITM","Osaka Itami"],["NGO","Nagoya"],["FUK","Fukuoka"],["CTS","Sapporo"],["ICN","Seoul Incheon"],["GMP","Seoul Gimpo"],["TPE","Taipei Taoyuan"],["KHH","Kaohsiung"],["HKG","Hong Kong"],["SIN","Singapore"],["BKK","Bangkok"],["SYD","Sydney"],["MEL","Melbourne"],["AKL","Auckland"],["WLG","Wellington"],["CHC","Christchurch"],["DXB","Dubai"],["AUH","Abu Dhabi"],["DOH","Doha"],["CAI","Cairo"],["JNB","Johannesburg"],["NBO","Nairobi"],["ADD","Addis Ababa"],["PEK","Beijing Capital"],["PKX","Beijing Daxing"],["PVG","Shanghai Pudong"],["SHA","Shanghai Hongqiao"],["CAN","Guangzhou"],["KUL","Kuala Lumpur"],["MNL","Manila"],["SGN","Ho Chi Minh City"],["HAN","Hanoi"],["CGK","Jakarta"]];

function typTitle(ty){return Z(ty==='hotel'?'mykH':ty==='bar'?'mykB':ty==='venue'?'mykV':ty==='airline'?'mykA':'mykR');}
function typBtns(cur){const keys=['bar','venue','hotel','airline'];
  const extra=cur==='restaurant'||true;const row=(extra?['restaurant']:[]).concat(keys);
  return `<div class="ks-seg kk-addty" role="group">${row.map(k=>`<button type="button" class="ks-b" data-kkaddty="${k}" aria-pressed="${k===cur}">${esc(Z(k))}</button>`).join('')}</div>`;}
function airOpts(sel){return `<option value="">${esc(Z('airline'))}</option>`+KK_AIRLINES.map(n=>`<option value="${esc(n)}"${n===sel?' selected':''}>${esc(n)}</option>`).join('');}
function apOpts(sel){return `<option value="">${esc(Z('airport'))}</option>`+KK_AIRPORTS.map(([c,n])=>`<option value="${esc(c)}"${c===sel?' selected':''}>${esc(c+' — '+n)}</option>`).join('');}
function airNameField(sel){return `<label class="ks-lab kk-airname">${esc(Z('airline'))}<input type="search" class="kk-filt" data-kkfilt="kkaddair" autocomplete="off"><select data-kkaddair>${airOpts(sel)}</select></label><p class="kk-airhelp">${esc(Z('airHelp'))}</p>`;}
function placeFields(n,c){return `<div class="kk-plfields"><label class="ks-lab">${esc(Z('name'))}<input type="text" maxlength="120" data-kkaddn value="${esc(n||'')}"></label><label class="ks-lab">${esc(Z('city'))}<input type="text" maxlength="60" data-kkaddc value="${esc(c||'')}"></label></div>`;}
function filtSelect(root){root.addEventListener('input',e=>{const f=e.target.closest&&e.target.closest('[data-kkfilt]');if(!f)return;
  const sel=f.parentElement.querySelector('select[data-'+f.dataset.kkfilt+'],select[data-kkaddap]');if(!sel)return;
  const q=f.value.trim().toLowerCase();[...sel.options].forEach((o,i)=>{if(!i){o.hidden=false;return;}o.hidden=!!q&&!((o.value+' '+o.textContent).toLowerCase().includes(q));});});}
function syncFields(m,cur){const pl=m.querySelector('.kk-plfields'),air=m.querySelector('.kk-airsimple');
  if(pl)pl.hidden=cur==='airline';if(air)air.hidden=cur!=='airline';
  m.querySelectorAll('[data-kkaddty]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kkaddty===cur));
  const h=m.querySelector('h3');if(h)h.textContent=typTitle(cur);
  const card=m.querySelector('.ks-card');if(card)card.setAttribute('aria-label',typTitle(cur));}
function savePlace(cur,m){const err=m.querySelector('.ks-err');
  if(cur==='airline'){const air=(m.querySelector('[data-kkaddair]')||{}).value||'';if(!air){err.textContent=Z('needAir');return null;}
    const key='airline:'+slug(air);window.kkRevMeta=window.kkRevMeta||{};kkRevMeta[key]={name:air,type:'airline',airline:air};return key;}
  const n=m.querySelector('[data-kkaddn]').value.trim(),c=m.querySelector('[data-kkaddc]').value.trim();if(!n){err.textContent=Z('need');return null;}
  const key=cur==='hotel'?'hotel:'+slug(n+(c?' '+c:'')):cur==='bar'?'bar:'+slug(n+(c?' '+c:'')):cur==='venue'?'venue:'+slug(n+(c?' '+c:'')):'food:'+n;
  window.kkRevMeta=window.kkRevMeta||{};kkRevMeta[key]={name:n,type:cur,city:c};return key;}
function addSheet(ty){document.querySelectorAll('.ks-modal').forEach(m=>m.remove());const known=['restaurant','hotel','bar','venue','airline'];
  let cur=known.includes(ty)?ty:'restaurant';
  const m=document.createElement('div');m.className='ks-modal kk-addpl';
  m.innerHTML=`<div class="ks-card" role="dialog" aria-modal="true" aria-label="${esc(typTitle(cur))}"><button type="button" class="ks-x" data-kkaddx aria-label="Close">✕</button>
   <h3>${esc(typTitle(cur))}</h3>
   ${typBtns(cur)}
   ${placeFields('','')}
   <div class="kk-airsimple" hidden>${airNameField('')}</div>
   <p class="ks-err" role="alert"></p><div class="ks-acts"><button type="button" class="ks-b ks-pri" data-kkaddgo>${esc(Z('next'))}</button></div></div>`;
  syncFields(m,cur);filtSelect(m);
  m.addEventListener('click',e=>{const tb=e.target.closest('[data-kkaddty]');if(tb){cur=tb.dataset.kkaddty;syncFields(m,cur);return;}
    if(e.target===m||e.target.closest('[data-kkaddx]')){m.remove();return;}
    if(e.target.closest('[data-kkaddgo]')){const key=savePlace(cur,m);if(!key)return;m.remove();
      if(window.kkSocial&&kkSocial.rateSheet)kkSocial.rateSheet(key,{force:true,ctxType:cur});}});
  document.body.appendChild(m);setTimeout(()=>{const i=cur==='airline'?m.querySelector('[data-kkfilt]'):m.querySelector('[data-kkaddn]');if(i)i.focus();},30);}
function apRow(sel){return `<label class="ks-lab kk-aprow">${esc(Z('airport'))}<input type="search" class="kk-filt" data-kkfilt="kkaddap" autocomplete="off"><select data-kkaddap>${apOpts(sel||'')}</select><button type="button" class="ks-b kk-aprm" data-kkaprm hidden>${esc(Z('rmAp'))}</button></label>`;}
function airlineSheet(){document.querySelectorAll('.ks-modal').forEach(m=>m.remove());
  const m=document.createElement('div');m.className='ks-modal kk-airpl';
  m.innerHTML=`<div class="ks-card" role="dialog" aria-modal="true" aria-label="${esc(Z('airForm'))}"><button type="button" class="ks-x" data-kkaddx aria-label="Close">✕</button>
   <h3>${esc(Z('airForm'))}</h3>
   <label class="ks-lab">${esc(Z('airline'))}<input type="search" class="kk-filt" data-kkfilt="kkaddair" autocomplete="off"><select data-kkaddair>${airOpts('')}</select></label>
   <div class="kk-airports"><p class="kk-airflown">${esc(Z('airFlown'))}</p>${apRow('')}</div>
   <button type="button" class="ks-b" data-kkaddaplus>${esc(Z('addAp'))}</button>
   <p class="ks-err" role="alert"></p><div class="ks-acts"><button type="button" class="ks-b ks-pri" data-kkaddgo>${esc(Z('next'))}</button></div></div>`;
  const syncRm=()=>{const rows=m.querySelectorAll('.kk-aprow');rows.forEach(r=>{const b=r.querySelector('[data-kkaprm]');if(b)b.hidden=rows.length<2;});};
  filtSelect(m);syncRm();
  m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-kkaddx]')){m.remove();return;}
    if(e.target.closest('[data-kkaddaplus]')){m.querySelector('.kk-airports').insertAdjacentHTML('beforeend',apRow(''));syncRm();return;}
    if(e.target.closest('[data-kkaprm]')){const rows=m.querySelectorAll('.kk-aprow');if(rows.length>1){e.target.closest('.kk-aprow').remove();syncRm();}return;}
    if(e.target.closest('[data-kkaddgo]')){const air=(m.querySelector('[data-kkaddair]')||{}).value||'';const aps=[...m.querySelectorAll('[data-kkaddap]')].map(s=>s.value).filter(Boolean);
      const err=m.querySelector('.ks-err');if(!air){err.textContent=Z('needAir');return;}if(!aps.length){err.textContent=Z('needAp');return;}
      const key='airline:'+slug(air+' '+aps.join(' '));window.kkRevMeta=window.kkRevMeta||{};kkRevMeta[key]={name:air,type:'airline',airline:air,airports:aps};
      m.remove();if(window.kkSocial&&kkSocial.rateSheet)kkSocial.rateSheet(key,{force:true,ctxType:'airline'});}});
  document.body.appendChild(m);setTimeout(()=>{const i=m.querySelector('[data-kkfilt]');if(i)i.focus();},30);}
window.kkAirlineSheet=airlineSheet;
window.kkAddPlace=async function(ty){const T=['restaurant','hotel','bar','venue','airline'];ty=T.includes(ty)?ty:'restaurant';
  if(isAdm()&&window.kkKZAdd&&(ty==='hotel'||ty==='restaurant')){try{if(await kkKZAdd(ty))return 'korner';}catch(e){}}
  addSheet(ty);return 'member';};

document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kkmyk]');if(!b)return;e.preventDefault();e.stopPropagation();window.kkAddPlace(b.dataset.kkmyk);},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kkairform]');if(!b)return;e.preventDefault();e.stopPropagation();airlineSheet();},true);
function mykBtn(ty){return `<div class="kk-mykbar"><button type="button" class="kk-myk" data-kkmyk="${ty}" title="${esc(Z(ty==='hotel'?'mykH':'mykR'))}" aria-label="${esc(Z(ty==='hotel'?'mykH':'mykR'))}">${esc(Z('myk'))}</button></div>`;}
function decorate(){const jg=document.getElementById('jgWeb');if(jg&&!jg.hidden&&jg.firstElementChild&&!jg.querySelector('[data-kkmyk]'))jg.insertAdjacentHTML('afterbegin',mykBtn('restaurant'));
  const kz=document.getElementById('kk-korner');if(kz&&!kz.hidden){const s=kz.querySelector('.kz-stay');if(s&&!kz.querySelector('[data-kkmyk="hotel"]'))s.insertAdjacentHTML('beforebegin',mykBtn('hotel'));}
  syncEats();}
let pend=false;const soon=()=>{if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;decorate();});};
new MutationObserver(soon).observe(document.body,{childList:true,subtree:true});
/* ---------- review context ---------- */
window.kkCtxDef=function(id,title){const mt=window.kkRevMeta&&kkRevMeta[id];let ty=mt&&mt.type;
  if(!ty){if(/^food:/.test(id))ty='restaurant';else if(/^hotel:/.test(id))ty='hotel';else if(/^bar:/.test(id))ty='bar';else if(/^airline:/.test(id))ty='airline';else if(/^(venue|place):/.test(id))ty='venue';else ty='event';}
  return Z(ty==='restaurant'?'eat':ty==='hotel'?'stay':ty==='bar'?'drink':ty==='airline'?'fly':'be',{n:title||''});};
const boot=()=>{hookList();syncEats();decorate();};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();setTimeout(boot,800);
try{if(window.kkSB&&kkSB.on)kkSB.on(()=>{syncEats();if(EA.on||ST.on)try{renderList();}catch(e){}});}catch(e){}
})();
