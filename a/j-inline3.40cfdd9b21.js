
const ADULT_ORDER=['Burlesque','Adult Parties','Nightlife'];
const CAT_ORDER=['Live Music','Comedy','Sports','Festivals','Hula','Markets','Nonprofit','Nightlife','Burlesque','Adult Parties','Food & Drink','Arts & Theater','Holiday','Kids & Family','Community','Outdoors'];
const REGION_NAME={pt:'Portugal',uk:'United Kingdom',tw:'Taiwan',mx:'Mexico',nz:'New Zealand',th:'Thailand',vn:'Vietnam',idn:'Indonesia',au:'Australia',cr:'Costa Rica',col:'Colombia',za:'South Africa',sp:'South Pacific',be:'Belgium',fr:'France',it:'Italy',pa:'Panama',pr:'Puerto Rico',de:'Germany',nl:'Netherlands',es:'Spain',jp:'Japan',bay:'SF Bay Area',nc:'NorCal',pnw:'Pacific NW',lv:'Nevada',ny:'New York',mia:'Miami',tx:'Texas',co:'Colorado',atl:'Atlanta',slc:'Salt Lake City',nola:'New Orleans',sac:'Sacramento',cc:'Central California',la:'Los Angeles',sd:'San Diego',socal:'SoCal Desert & Inland',hi:'Hawaiʻi'};
const REGIONS=['bay','nc','sac','cc','la','sd','socal','hi','jp','pnw','lv','ny','mia','tx','co','atl','slc','nola','pt','es','de','nl','uk','tw','mx','pa','pr','nz','sp','th','vn','idn','au','cr','col','za','be','fr','it'];
const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const WD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const WHEN=[['today','Today'],['weekend','This weekend'],['week','Next 7 days'],['month','Next 90 days'],['year','Next 12 months'],['all','All dates']];
function kkWhen(w){return w==='tonight'?'today':w;}
const D=s=>new Date(s+'T00:00:00');
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const safeUrl=u=>/^https:\/\//i.test(u||'')?u:'';
const fmt=d=>MON[d.getMonth()].charAt(0)+MON[d.getMonth()].slice(1).toLowerCase()+' '+d.getDate();
const today=new Date();today.setHours(0,0,0,0);
const $=id=>document.getElementById(id);

let FEED={updated:null,tx:[],co:[],atl:[],slc:[],nola:[],pt:[],uk:[],tw:[],mx:[],nz:[],th:[],vn:[],idn:[],au:[],cr:[],col:[],za:[],sp:[],be:[],fr:[],it:[],pa:[],pr:[],de:[],nl:[],pnw:[],lv:[],ny:[],mia:[],es:[],jp:[],bay:[],nc:[],sac:[],cc:[],la:[],sd:[],socal:[],hi:[]};
try{const s=JSON.parse($('seed').textContent);FEED.updated=s.updated;REGIONS.forEach(r=>FEED[r]=s[r]||[]);}catch(e){}
let EV=[];
/* A time = a clock time (7pm, 7:30, 19:00, 20h, 19時, 7 Uhr) or noon / midnight / all day. "Time TBA", "See source", "Daily", "Evenings" are not times. */
const KK_TIME_RE=/\d{1,2}\s*(?::\d{2})?\s*(?:a\.?\s?m\b|p\.?\s?m\b|h\b|uhr\b|時)|\b\d{1,2}[:.h]\d{2}\b|\bnoon\b|\bmidnight\b|\ball[- ]day\b|正午|終日|午前|午後|mediod[ií]a|medianoche|todo el d[ií]a|toute la journ[ée]e|ganzt[äa]gig|tutto il giorno|o dia todo|hele dag|全天/i;
function kkHasDate(x){return !!(x&&x.s&&/^\d{4}-\d{2}-\d{2}/.test(String(x.s)));}
function kkHasTime(x){return !!(x&&KK_TIME_RE.test(String(x.t||'')));}
window.kkHasDate=kkHasDate;window.kkHasTime=kkHasTime;window.kkDated=x=>kkHasDate(x)&&kkHasTime(x);window.kkHidden={nodate:0,notime:0};
function prep(){
  EV=[];window.kkHidden={nodate:0,notime:0};
  for(const r of REGIONS)for(const x of (FEED[r]||[])){
    if(!x||!x.n)continue;
    if(!kkHasDate(x)){window.kkHidden.nodate++;continue;}
    if(!kkHasTime(x)){window.kkHidden.notime++;continue;}
    const ev=Object.assign({},x,{r});ev.sd=D(ev.s);ev.ed=D(ev.e||ev.s);
    if(isNaN(ev.sd))continue;if(isNaN(ev.ed))ev.ed=ev.sd;
    EV.push(ev);
  }
}
prep();window.EV=EV;

const st={r:'bay',area:'all',when:'month',cat:'all',genre:'all',entry:'all',q:'',group:'date',ageOk:false};
st.country='us';st.lang='en';
try{const h=location.hash.slice(1);if(['bay','nc','pnw','lv','ny','mia','tx','co','atl','slc','nola','sac','cc','la','sd','socal','hi','adult','jp','pt','es','de','nl','uk','tw','mx','pa','pr','nz','sp','th','vn','idn','au','cr','col','za','be','fr','it'].includes(h))st.r=h;if(h==='jp')st.country='jp';if(h==='es')st.country='es';if(h==='es-adult'){st.r='adult';st.country='es';}if(h==='de'||h==='nl'||h==='uk'||h==='tw'||h==='mx'||h==='nz'||h==='th'||h==='vn'||h==='idn'||h==='au'||h==='cr'||h==='col'||h==='za'||h==='sp'||h==='be'||h==='fr'||h==='it'||h==='pa'||h==='pr'||h==='mx'||h==='nz'||h==='th'||h==='vn'||h==='idn'||h==='au'||h==='cr'||h==='col'||h==='za'||h==='sp'||h==='be'||h==='fr'||h==='it'||h==='pa'||h==='pr'||h==='nz'||h==='th'||h==='vn'||h==='idn'||h==='au'||h==='cr'||h==='col'||h==='za'||h==='sp'||h==='be'||h==='fr'||h==='it'||h==='be'||h==='fr'||h==='it'||h==='pt')st.country=h;if(h==='de-adult'||h==='nl-adult'||h==='uk-adult'||h==='pt-adult'){st.r='adult';st.country=h.slice(0,2);}if(h==='jp-adult'){st.r='adult';st.country='jp';}}catch(e){}
try{{const lg=localStorage.getItem('kk-lang');if(['ja','es','it','en','de','pt','nl','fr','zh'].includes(lg))st.lang=lg;}}catch(e){}
let SAVED=new Set();try{SAVED=new Set(JSON.parse(localStorage.getItem('kk-saved')||'[]'));}catch(e){}
const saveSaved=()=>{try{localStorage.setItem('kk-saved',JSON.stringify([...SAVED]));}catch(e){}try{window.kkSB&&kkSB.syncSaved(SAVED);}catch(e){}};
st.saved=false;st.round=false;
try{st.ageOk=localStorage.getItem('kk-21')==='yes';}catch(e){}
if(st.r==='hi'||st.r==='jp'||st.r==='es'||st.r==='de'||st.r==='nl'||st.r==='uk'||st.r==='tw'||st.r==='mx'||st.r==='pa'||st.r==='pr'||st.r==='nz'||st.r==='th'||st.r==='vn'||st.r==='idn'||st.r==='au'||st.r==='cr'||st.r==='col'||st.r==='za'||st.r==='sp'||st.r==='be'||st.r==='fr'||st.r==='it'||st.r==='pt')st.group='area';


const toMin=(h,m,ap)=>{h=+h%12;if(ap==='pm')h+=12;return h*60+(+m||0);};
const DAYN=['sun','mon','tue','wed','thu','fri','sat'];
const dIdx=d=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const idxDate=i=>D(new Date(i*864e5).toISOString().slice(0,10));
const wday=i=>(((i+4)%7)+7)%7; // day 0 (1970-01-01) was a Thursday
const norm=t=>String(t||'').toLowerCase().replace(/a\.m\./g,'am').replace(/p\.m\./g,'pm').replace(/\bnoon\b/g,'12pm').replace(/\bmidnight\b/g,'12am');
function endOf(s){
  const ranges=[...s.matchAll(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*(?:–|—|-|to)\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)/g)];
  if(ranges.length){
    let best=null;
    for(const r of ranges){const end=toMin(r[4],r[5],r[6]),start=toMin(r[1],r[2],r[3]||r[6]);const v=end<=start?end+1440:end;if(best==null||v>best)best=v;}
    return best;
  }
  return null; /*KK-12M: start-only / vague words expire at midnight (sessionEnd 1440)*/
}
function dayMentions(seg){
  const m=new Set();
  for(const r of seg.matchAll(/\b(sun|mon|tue|wed|thu|fri|sat)[a-z]*\b(?:\s*(?:–|—|-|to|through)\s*(sun|mon|tue|wed|thu|fri|sat)[a-z]*\b)?/g)){
    const a=DAYN.indexOf(r[1]);
    if(r[2]){const b=DAYN.indexOf(r[2]);for(let i=a,n=0;n<7;i=(i+1)%7,n++){m.add(i);if(i===b)break;}}else m.add(a);
  }
  return m;
}
// Minutes after that day's midnight when the day's session ends (past 1440 = runs past midnight).
function sessionEnd(x,w,last){
  if(last&&x.et&&/^\d{1,2}:\d{2}$/.test(x.et)){const [h,m]=x.et.split(':');return +h*60+(+m);}
  const s=norm(x.t);const segs=s.split(/·|;|\|/);
  let best=null,anyDay=false;
  for(const g of segs){const m=dayMentions(g);if(m.size){anyDay=true;if(!m.has(w))continue;}const e=endOf(g);if(e!=null&&(best==null||e>best))best=e;}
  if(best==null&&anyDay)best=endOf(s);
  return best==null?1440:best;
}
// Expiry: each day's session leaves the list when it ends, in the event's own time zone (Pacific for Bay Area and L.A., Hawaii time for Hawaiʻi).
const TZ={de:'Europe/Berlin',nl:'Europe/Amsterdam',uk:'Europe/London',tw:'Asia/Taipei',mx:'America/Mexico_City',nz:'Pacific/Auckland',th:'Asia/Bangkok',vn:'Asia/Ho_Chi_Minh',idn:'Asia/Makassar',au:'Australia/Sydney',cr:'America/Costa_Rica',col:'America/Bogota',za:'Africa/Johannesburg',sp:'Pacific/Fiji',be:'Europe/Brussels',fr:'Europe/Paris',it:'Europe/Rome',pa:'America/Panama',pr:'America/Puerto_Rico',pt:'Europe/Lisbon',es:'Europe/Madrid',jp:'Asia/Tokyo',nc:'America/Los_Angeles',pnw:'America/Los_Angeles',lv:'America/Los_Angeles',ny:'America/New_York',mia:'America/New_York',tx:'America/Chicago',co:'America/Denver',atl:'America/New_York',slc:'America/Denver',nola:'America/Chicago',bay:'America/Los_Angeles',sac:'America/Los_Angeles',cc:'America/Los_Angeles',la:'America/Los_Angeles',sd:'America/Los_Angeles',socal:'America/Los_Angeles',hi:'Pacific/Honolulu'};
const nowCache={};
function nowIn(tz){
  if(nowCache[tz]!=null)return nowCache[tz];
  let v;
  try{
    const p={};new Intl.DateTimeFormat('en-US',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(window.kkClockMs!=null?window.kkClockMs:Date.now())).forEach(o=>p[o.type]=o.value);
    v=Date.UTC(+p.year,+p.month-1,+p.day)/864e5*1440+(+p.hour%24)*60+(+p.minute);
  }catch(e){const d=new Date();v=dIdx(d)*1440+d.getHours()*60+d.getMinutes();}
  return nowCache[tz]=v;
}
const regionNow=x=>nowIn(TZ[x.r]||'America/Los_Angeles');
// Next day (as a day index) on which this event still has a session that hasn't ended, or null if it's over.
function nextOcc(x){
  const nowM=regionNow(x),T=Math.floor(nowM/1440),m=nowM-T*1440;
  const s=dIdx(x.sd),e=dIdx(x.ed);
  const ok=i=>i>=s&&i<=e&&(!x.dow||!x.dow.length||x.dow.includes(wday(i)));
  if(ok(T-1)){const se=sessionEnd(x,wday(T-1),T-1===e);if(se>1440&&m<se-1440)return T-1;}
  for(let i=Math.max(s,T),n=0;i<=e&&n<400;i++,n++){
    if(!ok(i))continue;
    if(i===T&&m>=sessionEnd(x,wday(i),i===e))continue;
    return i;
  }
  return null;
}
function refreshOcc(){for(const k in nowCache)delete nowCache[k];var _w=(typeof st==="object"&&st.when)||"month";var _span=(_w==="all"||_w==="year")?400:(_w==="week"||_w==="weekend"||_w==="today"||_w==="tonight")?14:120;EV.forEach(x=>{var T=Math.floor(regionNow(x)/1440),s=dIdx(x.sd),e=dIdx(x.ed);if(e<T-1){x.oc=null;return;}if(s>T+_span){x.oc=s;return;}x.oc=nextOcc(x);});}
function expired(x){return x.oc==null;}window.expired=expired;window.refreshOcc=refreshOcc;window.kkEventLive=function(x){try{return !expired(x);}catch(e){return true;}};

const JA={'Live Music':'ライブ音楽','Comedy':'お笑い','Sports':'スポーツ','Festivals':'フェス・祭り','Markets':'マーケット','Nonprofit':'チャリティ','Food & Drink':'グルメ','Arts & Theater':'アート・舞台','Holiday':'ホリデー','Community':'地域イベント','Kids & Family':'子ども・ファミリー','Outdoors':'アウトドア','Nightlife':'ナイトライフ','Burlesque':'バーレスク','Adult Parties':'大人のパーティー','R&B/Soul':'R&B・ソウル','Hip-Hop/Rap':'ヒップホップ','Reggae/Island':'レゲエ','Rock':'ロック','Indie/Alternative':'インディー','Pop':'ポップ','Jazz':'ジャズ','Blues':'ブルース','Funk':'ファンク','Electronic/Dance':'エレクトロ・ダンス','Latin':'ラテン','Country/Americana':'カントリー','Folk/Acoustic':'フォーク','Classical':'クラシック','Metal/Punk':'メタル・パンク','Gospel':'ゴスペル','Hawaiian':'ハワイアン','Other':'その他',
'Tokyo':'東京','Yokohama':'横浜','Osaka':'大阪','Kyoto':'京都','Kobe':'神戸','Nagoya':'名古屋','Fukuoka':'福岡','Sapporo & Hokkaido':'札幌・北海道','Hiroshima':'広島','Okinawa':'沖縄','Japan':'日本',
'Next 30 days':'30日以内','Tonight':'今夜','This weekend':'今週末','Today':'今日','Next 7 days':'7日以内','All dates':'すべての日程',
'When':'日程','City':'都市','Type':'タイプ','Genre':'ジャンル','All':'すべて','Free':'無料','Tickets':'有料','By date':'日付順','By city':'都市別','All types':'すべてのタイプ','All genres':'すべてのジャンル',
'♥ Saved':'♥ 保存済み','♡ Save':'♡ 保存','Share':'共有','Google Calendar':'Googleカレンダー','Apple/Outlook (.ics)':'Apple/Outlook (.ics)','▶ Spotify app':'▶ Spotifyアプリ','web':'Web','Buy tickets':'チケット購入','Event page':'イベントページ','See event page':'詳細はイベントページへ',
"KUBO Picks":'クボのおすすめ','Pick':'おすすめ','KUBO Pick':'クボのおすすめ','Benefit':'チャリティ','Verify':'要確認','Weekly and ongoing':'毎週・開催中','Weekend roundup':'週末まとめ','Copy roundup':'まとめをコピー',
'Search artists, teams, venues, towns':'アーティスト、チーム、会場、地域で検索','21+ Adults':'20歳以上','All of Japan':'日本全国','Updated':'更新',
'event':'件','events':'件','Nothing matches yet':'該当するイベントがありません','Try a wider date range, another area, or clear the search.':'日程や都市を広げるか、検索をクリアしてください。',
'Event details copied. Paste them anywhere to share.':'イベント情報をコピーしました。貼り付けて共有できます。','Roundup copied':'まとめをコピーしました','Copy this text:':'このテキストをコピーしてください：','Calendar file not saved.':'カレンダーファイルを保存できませんでした。','Site visits':'サイトの訪問数','Family':'ファミリー','Family review':'ファミリーの確認'};
const ES={"Live Music": "Música en directo", "Comedy": "Comedia", "Sports": "Deportes", "Festivals": "Festivales", "Markets": "Mercados", "Nonprofit": "Benéfico", "Food & Drink": "Gastronomía", "Arts & Theater": "Artes escénicas", "Arts & Exhibits": "Arte y exposiciones", "Holiday": "Navidad y fiestas", "Community": "Comunidad", "Kids & Family": "Niños y familia", "Outdoors": "Aire libre", "Nightlife": "Ocio nocturno", "Burlesque": "Burlesque", "Adult Parties": "Fiestas para adultos", "R&B/Soul": "R&B y soul", "Hip-Hop/Rap": "Hip-hop y rap", "Reggae/Island": "Reggae", "Rock": "Rock", "Indie/Alternative": "Indie y alternativo", "Pop": "Pop", "Jazz": "Jazz", "Blues": "Blues", "Funk": "Funk", "Electronic/Dance": "Electrónica", "Latin": "Latina", "Flamenco": "Flamenco", "Folk/Acoustic": "Folk y acústico", "Classical": "Clásica", "Metal/Punk": "Metal y punk", "Gospel": "Góspel", "Other": "Otros", "Seville": "Sevilla", "Catalonia": "Cataluña", "Basque Country": "País Vasco", "Canary Islands": "Canarias", "Granada & Córdoba": "Granada y Córdoba", "Valencia & Alicante": "Valencia y Alicante", "Málaga & Costa del Sol": "Málaga y Costa del Sol", "Cádiz & Jerez": "Cádiz y Jerez", "Navarra & La Rioja": "Navarra y La Rioja", "Asturias & Cantabria": "Asturias y Cantabria", "Castilla-La Mancha & Extremadura": "Castilla-La Mancha y Extremadura", "Mallorca & Menorca": "Mallorca y Menorca", "Spain": "España", "Next 30 days": "Próximos 30 días", "Tonight": "Esta noche", "This weekend": "Este fin de semana", "Today": "Hoy", "Next 7 days": "Próximos 7 días", "All dates": "Todas las fechas", "When": "Cuándo", "City": "Ciudad", "Type": "Tipo", "Genre": "Género", "All": "Todo", "Free": "Gratis", "Tickets": "De pago", "By date": "Por fecha", "By city": "Por ciudad", "By area": "Por zona", "Sort": "Ordenar", "Entry": "Entrada", "All types": "Todos los tipos", "All genres": "Todos los géneros", "♥ Saved": "♥ Guardados", "♡ Save": "♡ Guardar", "Share": "Compartir", "Google Calendar": "Google Calendar", "▶ Spotify app": "▶ App de Spotify", "web": "Web", "Buy tickets": "Comprar entradas", "Event page": "Página del evento", "See event page": "Ver la página del evento", "KUBO Picks": "Selección de KUBO", "Pick": "Selección", "KUBO Pick": "Selección de KUBO", "Benefit": "Benéfico", "Verify": "Comprobar", "Weekly and ongoing": "Semanal y permanente", "Weekend roundup": "Resumen del fin de semana", "Copy roundup": "Copiar resumen", "Search artists, teams, venues, towns": "Busca artistas, equipos, salas, ciudades", "All of Spain": "Toda España", "Updated": "Actualizado", "event": "evento", "events": "eventos", "Nothing matches yet": "Todavía no hay resultados", "Try a wider date range, another area, or clear the search.": "Prueba con más fechas, otra zona o borra la búsqueda.", "Event details copied. Paste them anywhere to share.": "Datos del evento copiados. Pégalos donde quieras para compartirlos.", "Roundup copied": "Resumen copiado", "Copy this text:": "Copia este texto:", "Calendar file not saved.": "No se ha guardado el archivo del calendario.", "Site visits": "Visitas al sitio", "Family": "Familia", "Family review": "Revisión familiar"};const MON_ES=['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];const WD_ES=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];const isJA=()=>st.lang==='ja';const isES=()=>st.lang==='es';const isIT=()=>st.lang==='it';const KKX_DATA={"zh":{"MON": ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"], "WD": ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"], "MONTH": ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"], "sfmt": "{m}{d}日", "hfmt": "{M}{d}日 {w}", "D": {"Live Music": "現場音樂", "Comedy": "喜劇表演", "Sports": "運動賽事", "Festivals": "音樂祭與節慶", "Markets": "市集", "Nonprofit": "公益", "Food & Drink": "美食與飲品", "Arts & Theater": "藝文與戲劇", "Arts & Exhibits": "藝術與展覽", "Theater & Arts": "戲劇與藝文", "Museums & Aquariums": "博物館與水族館", "Holiday": "節日", "Community": "社區", "Kids & Family": "親子", "Outdoors": "戶外", "Nightlife": "夜生活", "Burlesque": "輕歌舞秀", "Adult Parties": "成人派對", "R&B/Soul": "R&B/靈魂樂", "Hip-Hop/Rap": "嘻哈/饒舌", "Reggae/Island": "雷鬼/島嶼音樂", "Rock": "搖滾", "Indie/Alternative": "獨立/另類", "Pop": "流行", "Jazz": "爵士", "Blues": "藍調", "Funk": "放克", "Electronic/Dance": "電子/舞曲", "Latin": "拉丁", "Flamenco": "佛朗明哥", "Folk/Acoustic": "民謠/木吉他", "Classical": "古典", "Metal/Punk": "金屬/龐克", "Gospel": "福音", "Other": "其他", "Seville": "塞維亞", "Catalonia": "加泰隆尼亞", "Basque Country": "巴斯克地區", "Canary Islands": "加那利群島", "Granada & Córdoba": "格拉納達與哥多華", "Valencia & Alicante": "瓦倫西亞與阿利坎特", "Málaga & Costa del Sol": "馬拉加與太陽海岸", "Cádiz & Jerez": "加的斯與赫雷斯", "Navarra & La Rioja": "納瓦拉與拉里奧哈", "Asturias & Cantabria": "阿斯圖里亞斯與坎塔布里亞", "Castilla y León": "卡斯提亞與萊昂", "Castilla-La Mancha & Extremadura": "卡斯提亞-拉曼查與埃斯特雷馬杜拉", "Mallorca & Menorca": "馬略卡與梅諾卡", "Galicia": "加利西亞", "Aragón": "亞拉岡", "Ibiza": "伊維薩", "Murcia": "穆爾西亞", "Barcelona": "巴塞隆納", "Madrid": "馬德里", "Spain": "西班牙", "Next 30 days": "未來 30 天", "Next 90 days": "未來 90 天", "Next 12 months": "未來 12 個月", "Tonight": "今晚", "This weekend": "本週末", "Today": "今天", "Next 7 days": "未來 7 天", "All dates": "所有日期", "When": "時間", "City": "城市", "Type": "類型", "Genre": "曲風", "All": "全部", "Free": "免費", "Tickets": "票券", "By date": "依日期", "By city": "依城市", "By area": "依地區", "By region": "依區域", "Sort": "排序", "Entry": "入場", "All types": "所有類型", "All genres": "所有曲風", "♥ Saved": "♥ 已收藏", "♡ Save": "♡ 收藏", "Save": "收藏", "Share": "分享", "Google Calendar": "Google 日曆", "▶ Spotify app": "▶ Spotify 應用程式", "web": "網頁", "Buy tickets": "購買票券", "Event page": "活動頁面", "See event page": "查看活動頁面", "KUBO Picks": "KUBO 精選", "Pick": "精選", "Top": "熱門", "Germany": "德國", "Netherlands": "荷蘭", "All of Germany": "全德國", "All of the Netherlands": "全荷蘭", "Rest of Germany": "德國其他地區", "Rest of Netherlands": "荷蘭其他地區", "Munich": "慕尼黑", "Cologne": "科隆", "The Hague": "海牙", "KUBO Pick": "KUBO 精選", "Benefit": "義演", "Verify": "待確認", "Weekly and ongoing": "每週與長期活動", "Weekend roundup": "週末活動總整理", "Copy roundup": "複製總整理", "Search artists, teams, venues, towns": "搜尋藝人、球隊、場地、城鎮", "All of Spain": "全西班牙", "All of Japan": "全日本", "Updated": "更新於", "event": "場活動", "events": "場活動", "Nothing matches yet": "目前沒有符合的結果", "Try a wider date range, another area, or clear the search.": "請試試更長的日期範圍、其他地區，或清除搜尋條件。", "Event details copied. Paste them anywhere to share.": "活動資訊已複製，可貼到任何地方分享。", "Roundup copied": "總整理已複製", "Copy this text:": "請複製這段文字：", "Calendar file not saved.": "日曆檔案未儲存。", "Bay Area": "灣區", "SF Bay Area": "舊金山灣區", "NorCal": "北加州", "Central California": "中加州", "SoCal Desert & Inland": "南加州沙漠與內陸", "Northern & Central California": "北加州與中加州", "Southern California": "南加州", "More U.S. regions": "更多美國地區", "Asia-Pacific": "亞太地區", "Latin America": "拉丁美洲", "Europe": "歐洲", "Africa": "非洲", "North America": "北美洲", "Thailand": "泰國", "Vietnam": "越南", "Indonesia": "印尼", "Australia": "澳洲", "Costa Rica": "哥斯大黎加", "Colombia": "哥倫比亞", "South Africa": "南非", "All of Thailand": "泰國全區", "All of Vietnam": "越南全區", "All of Indonesia": "印尼全區", "All of Australia": "澳洲全區", "All of Costa Rica": "哥斯大黎加全區", "All of Colombia": "哥倫比亞全區", "All of South Africa": "南非全區", "Pacific NW": "太平洋西北地區", "Sacramento": "沙加緬度", "Los Angeles": "洛杉磯", "San Diego": "聖地牙哥", "Hawaiʻi": "夏威夷", "Las Vegas": "拉斯維加斯", "New York": "紐約", "Miami": "邁阿密", "United States": "美國", "21+ Adults": "21 歲以上", "20+ Adults": "20 歲以上", "18+ Adults": "18 歲以上", "Food · Click for picks": "美食・點擊看精選", "★ My Korner": "★ 我的 Korner", "Suggest an event or restaurant": "推薦活動或餐廳", "Review suggestions": "檢視推薦", "Near me": "我附近", "Area": "地區", "Island": "島嶼", "Home": "首頁", "Events": "活動", "Weekend": "週末", "Food": "美食", "My Korner": "我的 Korner", "Mobile": "行動版", "Desktop": "桌面版", "For you": "為你推薦", "Hidden": "隱藏", "Include": "包含", "places": "個地點", "Bikini Coffee": "比基尼咖啡", "Home city": "所在城市", "Open the site to": "開啟網站時前往", "Favorite genres": "喜愛的曲風", "Favorite types": "喜愛的類型", "Saved events": "已收藏的活動", "KUBO Picks calendar": "KUBO 精選日曆", "All regions": "所有區域", "Show my saved events": "顯示我收藏的活動", "Google Maps": "Google 地圖", "Ride & parking": "交通與停車", "Eat nearby": "附近美食", "Delivery": "外送", "Instagram": "Instagram", "Filters": "篩選", "All of Taiwan": "全台灣", "Pick a date": "選擇日期", "Roundup": "總整理", "Saved": "已收藏", "Hide filters": "收起篩選", "Hide picks": "收起精選", "Sign in": "登入", "Where": "地點", "Reservations recommended": "建議訂位", "Walk-ins only": "僅接受現場候位", "Website": "網站", "Directions": "路線", "Closed": "休息", "Night market": "夜市", "Museums": "博物館", "Art & museums": "藝術與博物館", "Soon": "即將推出", "No events found": "找不到活動", "Taiwan": "台灣", "Taipei": "台北", "New Taipei": "新北", "Taichung": "台中", "Tainan": "台南", "Kaohsiung": "高雄", "Site visits": "網站瀏覽次數"}},"de": {"MON": ["JAN", "FEB", "MÄR", "APR", "MAI", "JUN", "JUL", "AUG", "SEP", "OKT", "NOV", "DEZ"], "WD": ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"], "MONTH": ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"], "sfmt": "{d}. {m}", "hfmt": "{w}, {d}. {M}", "D": {"Live Music": "Live-Musik", "Comedy": "Comedy", "Sports": "Sport", "Festivals": "Festivals", "Markets": "Märkte", "Nonprofit": "Gemeinnützig", "Food & Drink": "Essen & Trinken", "Arts & Theater": "Theater & Kunst", "Arts & Exhibits": "Kunst & Ausstellungen", "Theater & Arts": "Theater & Kunst", "Museums & Aquariums": "Museen & Aquarien", "Holiday": "Feiertage", "Community": "Gemeinschaft", "Kids & Family": "Kinder & Familie", "Outdoors": "Draußen", "Nightlife": "Nachtleben", "Burlesque": "Burlesque", "Adult Parties": "Erwachsenen-Partys", "R&B/Soul": "R&B/Soul", "Hip-Hop/Rap": "Hip-Hop/Rap", "Reggae/Island": "Reggae/Insel", "Rock": "Rock", "Indie/Alternative": "Indie/Alternative", "Pop": "Pop", "Jazz": "Jazz", "Blues": "Blues", "Funk": "Funk", "Electronic/Dance": "Elektronik/Dance", "Latin": "Latin", "Flamenco": "Flamenco", "Folk/Acoustic": "Folk/Akustik", "Classical": "Klassik", "Metal/Punk": "Metal/Punk", "Gospel": "Gospel", "Other": "Sonstiges", "Seville": "Sevilla", "Catalonia": "Katalonien", "Basque Country": "Baskenland", "Canary Islands": "Kanarische Inseln", "Granada & Córdoba": "Granada & Córdoba", "Valencia & Alicante": "Valencia & Alicante", "Málaga & Costa del Sol": "Málaga & Costa del Sol", "Cádiz & Jerez": "Cádiz & Jerez", "Navarra & La Rioja": "Navarra & La Rioja", "Asturias & Cantabria": "Asturien & Kantabrien", "Castilla y León": "Kastilien und León", "Castilla-La Mancha & Extremadura": "Kastilien-La Mancha & Extremadura", "Mallorca & Menorca": "Mallorca & Menorca", "Galicia": "Galicien", "Aragón": "Aragonien", "Ibiza": "Ibiza", "Murcia": "Murcia", "Barcelona": "Barcelona", "Madrid": "Madrid", "Spain": "Spanien", "Next 30 days": "Nächste 30 Tage", "Next 90 days": "Nächste 90 Tage", "Next 12 months": "Nächste 12 Monate", "Tonight": "Heute Abend", "This weekend": "Dieses Wochenende", "Today": "Heute", "Next 7 days": "Nächste 7 Tage", "All dates": "Alle Termine", "When": "Wann", "City": "Stadt", "Type": "Art", "Genre": "Genre", "All": "Alle", "Free": "Kostenlos", "Tickets": "Mit Ticket", "By date": "Nach Datum", "By city": "Nach Stadt", "By area": "Nach Gebiet", "By region": "Nach Region", "Sort": "Sortieren", "Entry": "Eintritt", "All types": "Alle Arten", "All genres": "Alle Genres", "♥ Saved": "♥ Gespeichert", "♡ Save": "♡ Speichern", "Save": "Speichern", "Share": "Teilen", "Google Calendar": "Google Kalender", "▶ Spotify app": "▶ Spotify-App", "web": "Web", "Buy tickets": "Tickets kaufen", "Event page": "Eventseite", "See event page": "Eventseite ansehen", "KUBO Picks": "KUBO Picks", "Pick": "Pick", "Top": "Top", "Germany": "Deutschland", "Netherlands": "Niederlande", "All of Germany": "Ganz Deutschland", "All of the Netherlands": "Ganze Niederlande", "Rest of Germany": "Übriges Deutschland", "Rest of Netherlands": "Übrige Niederlande", "Munich": "München", "Cologne": "Köln", "The Hague": "Den Haag", "KUBO Pick": "KUBO Pick", "Benefit": "Benefiz", "Verify": "Prüfen", "Weekly and ongoing": "Wöchentlich & laufend", "Weekend roundup": "Wochenend-Überblick", "Copy roundup": "Überblick kopieren", "Search artists, teams, venues, towns": "Künstler, Teams, Locations, Orte suchen", "All of Spain": "Ganz Spanien", "All of Japan": "Ganz Japan", "Updated": "Aktualisiert", "event": "Veranstaltung", "events": "Veranstaltungen", "Nothing matches yet": "Noch keine Treffer", "Try a wider date range, another area, or clear the search.": "Versuche einen größeren Zeitraum, ein anderes Gebiet oder lösche die Suche.", "Event details copied. Paste them anywhere to share.": "Eventdetails kopiert. Zum Teilen einfach irgendwo einfügen.", "Roundup copied": "Überblick kopiert", "Copy this text:": "Diesen Text kopieren:", "Calendar file not saved.": "Kalenderdatei nicht gespeichert.", "Bay Area": "Bay Area", "SF Bay Area": "SF Bay Area", "NorCal": "Nordkalifornien", "Central California": "Zentralkalifornien", "SoCal Desert & Inland": "Südkalifornien: Wüste & Inland", "Northern & Central California": "Nord- & Zentralkalifornien", "Southern California": "Südkalifornien", "More U.S. regions": "Weitere US-Regionen", "Asia-Pacific": "Asien-Pazifik", "Latin America": "Lateinamerika", "Europe": "Europa", "Africa": "Afrika", "North America": "Nordamerika", "Thailand": "Thailand", "Vietnam": "Vietnam", "Indonesia": "Indonesien", "Australia": "Australien", "Costa Rica": "Costa Rica", "Colombia": "Kolumbien", "South Africa": "Südafrika", "All of Thailand": "Ganz Thailand", "All of Vietnam": "Ganz Vietnam", "All of Indonesia": "Ganz Indonesien", "All of Australia": "Ganz Australien", "All of Costa Rica": "Ganz Costa Rica", "All of Colombia": "Ganz Kolumbien", "All of South Africa": "Ganz Südafrika", "Pacific NW": "Pazifischer Nordwesten", "Sacramento": "Sacramento", "Los Angeles": "Los Angeles", "San Diego": "San Diego", "Hawaiʻi": "Hawaii", "Las Vegas": "Las Vegas", "New York": "New York", "Miami": "Miami", "United States": "USA", "21+ Adults": "Erwachsene 21+", "20+ Adults": "Erwachsene 20+", "18+ Adults": "Erwachsene 18+", "Food · Click for picks": "Essen · Tipps ansehen", "★ My Korner": "★ Mein Korner", "Suggest an event or restaurant": "Event oder Restaurant vorschlagen", "Review suggestions": "Vorschläge prüfen", "Near me": "In meiner Nähe", "Area": "Gebiet", "Island": "Insel", "Home": "Start", "Events": "Events", "Weekend": "Wochenende", "Food": "Essen", "My Korner": "Mein Korner", "Mobile": "Mobil", "Desktop": "Desktop", "For you": "Für dich", "Hidden": "Aus", "Include": "Einbeziehen", "places": "Orte", "Bikini Coffee": "Bikini-Kaffee", "Home city": "Heimatstadt", "Open the site to": "Website öffnen bei", "Favorite genres": "Lieblingsgenres", "Favorite types": "Lieblingsarten", "Saved events": "Gespeicherte Events", "KUBO Picks calendar": "KUBO-Picks-Kalender", "All regions": "Alle Regionen", "Show my saved events": "Meine gespeicherten Events zeigen", "Google Maps": "Google Maps", "Ride & parking": "Anfahrt & Parken", "Eat nearby": "Essen in der Nähe", "Delivery": "Lieferung", "Instagram": "Instagram", "Filters": "Filter", "Site visits": "Website-Besuche"}}, "pt": {"MON": ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"], "WD": ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"], "MONTH": ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"], "sfmt": "{d} {m}", "hfmt": "{w}, {d} de {M}", "D": {"Live Music": "Música ao vivo", "Comedy": "Comédia", "Sports": "Desporto", "Festivals": "Festivais", "Markets": "Feiras e mercados", "Nonprofit": "Solidário", "Food & Drink": "Comida e bebida", "Arts & Theater": "Teatro e artes", "Arts & Exhibits": "Artes e exposições", "Theater & Arts": "Teatro e artes", "Museums & Aquariums": "Museus e aquários", "Holiday": "Feriados e Natal", "Community": "Comunidade", "Kids & Family": "Crianças e família", "Outdoors": "Ao ar livre", "Nightlife": "Vida noturna", "Burlesque": "Burlesco", "Adult Parties": "Festas adultas", "R&B/Soul": "R&B/Soul", "Hip-Hop/Rap": "Hip-Hop/Rap", "Reggae/Island": "Reggae/Ilhas", "Rock": "Rock", "Indie/Alternative": "Indie/Alternativo", "Pop": "Pop", "Jazz": "Jazz", "Blues": "Blues", "Funk": "Funk", "Electronic/Dance": "Eletrónica/Dance", "Latin": "Latina", "Flamenco": "Flamenco", "Folk/Acoustic": "Folk/Acústico", "Classical": "Clássica", "Metal/Punk": "Metal/Punk", "Gospel": "Gospel", "Other": "Outros", "Seville": "Sevilha", "Catalonia": "Catalunha", "Basque Country": "País Basco", "Canary Islands": "Ilhas Canárias", "Granada & Córdoba": "Granada e Córdoba", "Valencia & Alicante": "Valência e Alicante", "Málaga & Costa del Sol": "Málaga e Costa del Sol", "Cádiz & Jerez": "Cádis e Jerez", "Navarra & La Rioja": "Navarra e La Rioja", "Asturias & Cantabria": "Astúrias e Cantábria", "Castilla y León": "Castela e Leão", "Castilla-La Mancha & Extremadura": "Castela-La Mancha e Extremadura", "Mallorca & Menorca": "Maiorca e Menorca", "Galicia": "Galiza", "Aragón": "Aragão", "Ibiza": "Ibiza", "Murcia": "Múrcia", "Barcelona": "Barcelona", "Madrid": "Madrid", "Spain": "Espanha", "Next 30 days": "Próximos 30 dias", "Next 90 days": "Próximos 90 dias", "Next 12 months": "Próximos 12 meses", "Tonight": "Esta noite", "This weekend": "Neste fim de semana", "Today": "Hoje", "Next 7 days": "Próximos 7 dias", "All dates": "Todas as datas", "When": "Quando", "City": "Cidade", "Type": "Tipo", "Genre": "Género", "All": "Todos", "Free": "Grátis", "Tickets": "Bilhetes", "By date": "Por data", "By city": "Por cidade", "By area": "Por zona", "By region": "Por região", "Sort": "Ordenar", "Entry": "Entrada", "All types": "Todos os tipos", "All genres": "Todos os géneros", "♥ Saved": "♥ Guardado", "♡ Save": "♡ Guardar", "Save": "Guardar", "Share": "Partilhar", "Google Calendar": "Google Agenda", "▶ Spotify app": "▶ Aplicação Spotify", "web": "web", "Buy tickets": "Comprar bilhetes", "Event page": "Página do evento", "See event page": "Ver página do evento", "KUBO Picks": "Escolhas do KUBO", "Pick": "Escolha", "Top": "Top", "Germany": "Alemanha", "Netherlands": "Países Baixos", "All of Germany": "Toda a Alemanha", "All of the Netherlands": "Todos os Países Baixos", "Munich": "Munique", "Cologne": "Colónia", "The Hague": "Haia", "KUBO Pick": "Escolha do KUBO", "Benefit": "Solidário", "Verify": "Confirmar", "Weekly and ongoing": "Semanais e contínuos", "Weekend roundup": "Resumo do fim de semana", "Copy roundup": "Copiar resumo", "Search artists, teams, venues, towns": "Pesquisar artistas, equipas, locais, localidades", "All of Spain": "Toda a Espanha", "All of Japan": "Todo o Japão", "Updated": "Atualizado", "event": "evento", "events": "eventos", "Nothing matches yet": "Ainda não há resultados", "Try a wider date range, another area, or clear the search.": "Experimente um intervalo de datas maior, outra zona ou limpe a pesquisa.", "Event details copied. Paste them anywhere to share.": "Detalhes do evento copiados. Cole-os onde quiser para partilhar.", "Roundup copied": "Resumo copiado", "Copy this text:": "Copie este texto:", "Calendar file not saved.": "Ficheiro de calendário não guardado.", "Bay Area": "Baía de São Francisco", "SF Bay Area": "Baía de São Francisco", "NorCal": "Norte da Califórnia", "Central California": "Califórnia Central", "SoCal Desert & Inland": "Deserto e interior do sul da Califórnia", "Northern & Central California": "Norte e centro da Califórnia", "Southern California": "Sul da Califórnia", "More U.S. regions": "Mais regiões dos EUA", "Asia-Pacific": "Ásia-Pacífico", "Latin America": "América Latina", "Europe": "Europa", "Africa": "África", "North America": "América do Norte", "Thailand": "Tailândia", "Vietnam": "Vietname", "Indonesia": "Indonésia", "Australia": "Austrália", "Costa Rica": "Costa Rica", "Colombia": "Colômbia", "South Africa": "África do Sul", "All of Thailand": "Todo Tailândia", "All of Vietnam": "Todo Vietname", "All of Indonesia": "Todo Indonésia", "All of Australia": "Todo Austrália", "All of Costa Rica": "Todo Costa Rica", "All of Colombia": "Todo Colômbia", "All of South Africa": "Todo África do Sul", "Pacific NW": "Noroeste do Pacífico", "Sacramento": "Sacramento", "Los Angeles": "Los Angeles", "San Diego": "San Diego", "Hawaiʻi": "Havai", "Las Vegas": "Las Vegas", "New York": "Nova Iorque", "Miami": "Miami", "United States": "Estados Unidos", "21+ Adults": "Adultos 21+", "20+ Adults": "Adultos 20+", "18+ Adults": "Adultos 18+", "Food · Click for picks": "Comida · Ver escolhas", "★ My Korner": "★ O meu Korner", "Suggest an event or restaurant": "Sugerir um evento ou restaurante", "Review suggestions": "Rever sugestões", "Near me": "Perto de mim", "Area": "Zona", "Island": "Ilha", "Home": "Início", "Events": "Eventos", "Weekend": "Fim de semana", "Food": "Comida", "My Korner": "O meu Korner", "Mobile": "Telemóvel", "Desktop": "Computador", "For you": "Para si", "Hidden": "Oculto", "Include": "Incluir", "places": "locais", "Bikini Coffee": "Café de biquíni", "Home city": "Cidade de residência", "Open the site to": "Abrir o site em", "Favorite genres": "Géneros favoritos", "Favorite types": "Tipos favoritos", "Saved events": "Eventos guardados", "KUBO Picks calendar": "Calendário das Escolhas do KUBO", "All regions": "Todas as regiões", "Show my saved events": "Mostrar os meus eventos guardados", "Google Maps": "Google Maps", "Ride & parking": "Transporte e estacionamento", "Eat nearby": "Comer por perto", "Delivery": "Entregas", "Instagram": "Instagram", "Filters": "Filtros", "Portugal": "Portugal", "All of Portugal": "Todo o Portugal", "Lisbon": "Lisboa", "Porto": "Porto", "Algarve": "Algarve", "Madeira": "Madeira", "Azores": "Açores", "Coimbra & Centre": "Coimbra e Centro", "Braga & the North": "Braga e Norte", "Rest of Portugal": "Resto de Portugal", "United Kingdom": "Reino Unido", "All of the United Kingdom": "Todo o Reino Unido", "Japan": "Japão", "Edinburgh": "Edimburgo", "Brighton": "Brighton", "Site visits": "Visitas do site"}}, "nl": {"MON": ["JAN", "FEB", "MRT", "APR", "MEI", "JUN", "JUL", "AUG", "SEP", "OKT", "NOV", "DEC"], "WD": ["Zondag", "Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag"], "MONTH": ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"], "sfmt": "{d} {m}", "hfmt": "{w} {d} {M}", "D": {"Live Music": "Livemuziek", "Comedy": "Comedy", "Sports": "Sport", "Festivals": "Festivals", "Markets": "Markten", "Nonprofit": "Goede doelen", "Food & Drink": "Eten & drinken", "Arts & Theater": "Theater & kunst", "Arts & Exhibits": "Kunst & exposities", "Theater & Arts": "Theater & kunst", "Museums & Aquariums": "Musea & aquaria", "Holiday": "Feestdagen", "Community": "Gemeenschap", "Kids & Family": "Kinderen & gezin", "Outdoors": "Buiten", "Nightlife": "Uitgaan", "Burlesque": "Burlesque", "Adult Parties": "Feesten voor volwassenen", "R&B/Soul": "R&B/Soul", "Hip-Hop/Rap": "Hiphop/Rap", "Reggae/Island": "Reggae/Island", "Rock": "Rock", "Indie/Alternative": "Indie/Alternative", "Pop": "Pop", "Jazz": "Jazz", "Blues": "Blues", "Funk": "Funk", "Electronic/Dance": "Elektronisch/Dance", "Latin": "Latin", "Flamenco": "Flamenco", "Folk/Acoustic": "Folk/Akoestisch", "Classical": "Klassiek", "Metal/Punk": "Metal/Punk", "Gospel": "Gospel", "Other": "Overig", "Seville": "Sevilla", "Catalonia": "Catalonië", "Basque Country": "Baskenland", "Canary Islands": "Canarische Eilanden", "Granada & Córdoba": "Granada & Córdoba", "Valencia & Alicante": "Valencia & Alicante", "Málaga & Costa del Sol": "Málaga & Costa del Sol", "Cádiz & Jerez": "Cádiz & Jerez", "Navarra & La Rioja": "Navarra & La Rioja", "Asturias & Cantabria": "Asturië & Cantabrië", "Castilla y León": "Castilië en León", "Castilla-La Mancha & Extremadura": "Castilië-La Mancha & Extremadura", "Mallorca & Menorca": "Mallorca & Menorca", "Galicia": "Galicië", "Aragón": "Aragón", "Ibiza": "Ibiza", "Murcia": "Murcia", "Barcelona": "Barcelona", "Madrid": "Madrid", "Spain": "Spanje", "Next 30 days": "Komende 30 dagen", "Next 90 days": "Komende 90 dagen", "Next 12 months": "Komende 12 maanden", "Tonight": "Vanavond", "This weekend": "Dit weekend", "Today": "Vandaag", "Next 7 days": "Komende 7 dagen", "All dates": "Alle data", "When": "Wanneer", "City": "Stad", "Type": "Soort", "Genre": "Genre", "All": "Alle", "Free": "Gratis", "Tickets": "Met ticket", "By date": "Op datum", "By city": "Op stad", "By area": "Op gebied", "By region": "Op regio", "Sort": "Sorteren", "Entry": "Toegang", "All types": "Alle soorten", "All genres": "Alle genres", "♥ Saved": "♥ Bewaard", "♡ Save": "♡ Bewaren", "Save": "Bewaren", "Share": "Delen", "Google Calendar": "Google Agenda", "▶ Spotify app": "▶ Spotify-app", "web": "web", "Buy tickets": "Tickets kopen", "Event page": "Eventpagina", "See event page": "Eventpagina bekijken", "KUBO Picks": "KUBO Picks", "Pick": "Pick", "Top": "Top", "KUBO Pick": "KUBO Pick", "Benefit": "Benefiet", "Verify": "Controleren", "Weekly and ongoing": "Wekelijks & doorlopend", "Weekend roundup": "Weekendoverzicht", "Copy roundup": "Overzicht kopiëren", "Search artists, teams, venues, towns": "Zoek artiesten, teams, locaties, plaatsen", "All of Spain": "Heel Spanje", "All of Japan": "Heel Japan", "Updated": "Bijgewerkt", "event": "evenement", "events": "evenementen", "Nothing matches yet": "Nog geen resultaten", "Try a wider date range, another area, or clear the search.": "Kies een ruimere periode, een ander gebied of wis de zoekopdracht.", "Event details copied. Paste them anywhere to share.": "Eventgegevens gekopieerd. Plak ze waar je wilt om te delen.", "Roundup copied": "Overzicht gekopieerd", "Copy this text:": "Kopieer deze tekst:", "Calendar file not saved.": "Agendabestand niet opgeslagen.", "Bay Area": "Bay Area", "SF Bay Area": "SF Bay Area", "NorCal": "Noord-Californië", "Central California": "Midden-Californië", "SoCal Desert & Inland": "Zuid-Californië: woestijn & binnenland", "Northern & Central California": "Noord- & Midden-Californië", "Southern California": "Zuid-Californië", "More U.S. regions": "Meer Amerikaanse regio’s", "Asia-Pacific": "Azië-Pacific", "Latin America": "Latijns-Amerika", "Europe": "Europa", "Africa": "Afrika", "North America": "Noord-Amerika", "Thailand": "Thailand", "Vietnam": "Vietnam", "Indonesia": "Indonesië", "Australia": "Australië", "Costa Rica": "Costa Rica", "Colombia": "Colombia", "South Africa": "Zuid-Afrika", "All of Thailand": "Heel Thailand", "All of Vietnam": "Heel Vietnam", "All of Indonesia": "Heel Indonesië", "All of Australia": "Heel Australië", "All of Costa Rica": "Heel Costa Rica", "All of Colombia": "Heel Colombia", "All of South Africa": "Heel Zuid-Afrika", "Pacific NW": "Pacific Northwest", "Sacramento": "Sacramento", "Los Angeles": "Los Angeles", "San Diego": "San Diego", "Hawaiʻi": "Hawaï", "Las Vegas": "Las Vegas", "New York": "New York", "Miami": "Miami", "United States": "VS", "21+ Adults": "Volwassenen 21+", "20+ Adults": "Volwassenen 20+", "18+ Adults": "18+ volwassenen", "Food · Click for picks": "Eten · Bekijk de tips", "★ My Korner": "★ Mijn Korner", "Suggest an event or restaurant": "Event of restaurant voorstellen", "Review suggestions": "Voorstellen beoordelen", "Near me": "In de buurt", "Area": "Gebied", "Island": "Eiland", "Home": "Start", "Events": "Events", "Weekend": "Weekend", "Food": "Eten", "My Korner": "Mijn Korner", "Mobile": "Mobiel", "Desktop": "Desktop", "For you": "Voor jou", "Hidden": "Uit", "Include": "Meenemen", "places": "plekken", "Bikini Coffee": "Bikinikoffie", "Home city": "Thuisstad", "Open the site to": "Site openen bij", "Favorite genres": "Favoriete genres", "Favorite types": "Favoriete soorten", "Saved events": "Bewaarde events", "KUBO Picks calendar": "KUBO Picks-agenda", "All regions": "Alle regio’s", "Show my saved events": "Mijn bewaarde events tonen", "Google Maps": "Google Maps", "Ride & parking": "Vervoer & parkeren", "Eat nearby": "Eten in de buurt", "Delivery": "Bezorging", "Instagram": "Instagram", "Filters": "Filters", "Germany": "Duitsland", "Netherlands": "Nederland", "All of Germany": "Heel Duitsland", "All of the Netherlands": "Heel Nederland", "Rest of Germany": "Overig Duitsland", "Rest of Netherlands": "Overig Nederland", "Munich": "München", "Cologne": "Keulen", "The Hague": "Den Haag", "Site visits": "Sitebezoeken"}}};const kkX=()=>KKX_DATA[st.lang]||null;const kkXs=d=>{const x=kkX();return x.sfmt.replace('{d}',d.getDate()).replace('{m}',x.MON[d.getMonth()].charAt(0)+x.MON[d.getMonth()].slice(1).toLowerCase());};const kkXh=d=>{const x=kkX();return x.hfmt.replace('{w}',x.WD[d.getDay()]).replace('{d}',d.getDate()).replace('{M}',x.MONTH[d.getMonth()]);};const IT={"Live Music": "Musica dal vivo", "Comedy": "Comicità", "Sports": "Sport", "Festivals": "Festival", "Markets": "Mercati", "Nonprofit": "Beneficenza", "Food & Drink": "Cibo e bevande", "Arts & Theater": "Teatro e spettacoli", "Arts & Exhibits": "Arte e mostre", "Holiday": "Feste e Natale", "Community": "Comunità", "Kids & Family": "Bambini e famiglia", "Outdoors": "All'aperto", "Nightlife": "Vita notturna", "Burlesque": "Burlesque", "Adult Parties": "Feste per adulti", "R&B/Soul": "R&B e soul", "Hip-Hop/Rap": "Hip-hop e rap", "Reggae/Island": "Reggae", "Rock": "Rock", "Indie/Alternative": "Indie e alternativa", "Pop": "Pop", "Jazz": "Jazz", "Blues": "Blues", "Funk": "Funk", "Electronic/Dance": "Elettronica", "Latin": "Latina", "Flamenco": "Flamenco", "Folk/Acoustic": "Folk e acustica", "Classical": "Classica", "Metal/Punk": "Metal e punk", "Gospel": "Gospel", "Other": "Altro", "Seville": "Siviglia", "Catalonia": "Catalogna", "Basque Country": "Paesi Baschi", "Canary Islands": "Isole Canarie", "Granada & Córdoba": "Granada e Cordova", "Valencia & Alicante": "Valencia e Alicante", "Málaga & Costa del Sol": "Málaga e Costa del Sol", "Cádiz & Jerez": "Cadice e Jerez", "Navarra & La Rioja": "Navarra e La Rioja", "Asturias & Cantabria": "Asturie e Cantabria", "Castilla y León": "Castiglia e León", "Castilla-La Mancha & Extremadura": "Castiglia-La Mancia ed Estremadura", "Mallorca & Menorca": "Maiorca e Minorca", "Galicia": "Galizia", "Aragón": "Aragona", "Ibiza": "Ibiza", "Murcia": "Murcia", "Barcelona": "Barcellona", "Madrid": "Madrid", "Spain": "Spagna", "Next 30 days": "Prossimi 30 giorni", "Tonight": "Stasera", "This weekend": "Questo weekend", "Today": "Oggi", "Next 7 days": "Prossimi 7 giorni", "All dates": "Tutte le date", "When": "Quando", "City": "Città", "Type": "Tipo", "Genre": "Genere", "All": "Tutto", "Free": "Gratis", "Tickets": "A pagamento", "By date": "Per data", "By city": "Per città", "By area": "Per zona", "Sort": "Ordina", "Entry": "Ingresso", "All types": "Tutti i tipi", "All genres": "Tutti i generi", "♥ Saved": "♥ Salvati", "♡ Save": "♡ Salva", "Share": "Condividi", "Google Calendar": "Google Calendar", "▶ Spotify app": "▶ App Spotify", "web": "Web", "Buy tickets": "Compra i biglietti", "Event page": "Pagina dell'evento", "See event page": "Vedi la pagina dell'evento", "KUBO Picks": "Scelte di KUBO", "Pick": "Scelta", "KUBO Pick": "Scelta di KUBO", "Benefit": "Beneficenza", "Verify": "Verifica", "Weekly and ongoing": "Settimanali e permanenti", "Weekend roundup": "Riepilogo del weekend", "Copy roundup": "Copia il riepilogo", "Search artists, teams, venues, towns": "Cerca artisti, squadre, locali, città", "All of Spain": "Tutta la Spagna", "Updated": "Aggiornato", "event": "evento", "events": "eventi", "Nothing matches yet": "Ancora nessun risultato", "Try a wider date range, another area, or clear the search.": "Prova con più date, un'altra zona o cancella la ricerca.", "Event details copied. Paste them anywhere to share.": "Dettagli copiati. Incollali dove vuoi per condividerli.", "Roundup copied": "Riepilogo copiato", "Copy this text:": "Copia questo testo:", "Calendar file not saved.": "File del calendario non salvato.", "Site visits": "Visite al sito", "Family": "Famiglia", "Family review": "Revisione famiglia"};const MON_IT=['GEN','FEB','MAR','APR','MAG','GIU','LUG','AGO','SET','OTT','NOV','DIC'];const WD_IT=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'];const MESI=["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
(function(){const a={"Bay Area": "ベイエリア", "SF Bay Area": "ベイエリア", "NorCal": "北カリフォルニア", "Central California": "中部カリフォルニア", "SoCal Desert & Inland": "南カリフォルニア砂漠・内陸部", "Northern & Central California": "北・中部カリフォルニア", "Southern California": "南カリフォルニア", "More U.S. regions": "その他の米国エリア", "Asia-Pacific": "アジア太平洋", "Latin America": "ラテンアメリカ", "Europe": "ヨーロッパ", "Africa": "アフリカ", "North America": "北米", "Thailand": "タイ", "Vietnam": "ベトナム", "Indonesia": "インドネシア", "Australia": "オーストラリア", "Costa Rica": "コスタリカ", "Colombia": "コロンビア", "South Africa": "南アフリカ", "All of Thailand": "タイ全域", "All of Vietnam": "ベトナム全域", "All of Indonesia": "インドネシア全域", "All of Australia": "オーストラリア全域", "All of Costa Rica": "コスタリカ全域", "All of Colombia": "コロンビア全域", "All of South Africa": "南アフリカ全域", "Pacific NW": "太平洋岸北西部", "Sacramento": "サクラメント", "Los Angeles": "ロサンゼルス", "Las Vegas": "ラスベガス", "Nevada": "ネバダ", "Reno": "リノ", "Texas": "テキサス", "Colorado": "コロラド", "Atlanta": "アトランタ", "Salt Lake City": "ソルトレイクシティ", "New Orleans": "ニューオーリンズ", "New York": "ニューヨーク", "Miami": "マイアミ", "San Diego": "サンディエゴ", "Hawaiʻi": "ハワイ", "United States": "アメリカ", "21+ Adults": "21歳以上", "20+ Adults": "20歳以上", "18+ Adults": "18歳以上", "All of Japan": "日本全国", "All of Spain": "スペイン全体", "♥ Saved": "♥ 保存済み", "Weekend roundup": "週末まとめ", "Food · Click for picks": "グルメ · おすすめを見る", "★ My Korner": "★ マイコーナー", "Suggest an event or restaurant": "イベント・お店を提案", "Review suggestions": "提案を確認", "All": "すべて", "Free": "無料", "Tickets": "有料", "By date": "日付順", "By area": "エリア別", "By city": "都市別", "Near me": "近い順", "When": "日程", "Area": "エリア", "City": "都市", "Island": "島", "Type": "タイプ", "Genre": "ジャンル", "Home": "ホーム", "Events": "イベント", "Weekend": "週末", "Food": "グルメ", "My Korner": "マイコーナー", "Mobile": "モバイル", "Desktop": "デスクトップ", "KUBO Picks": "クボのおすすめ", "For you": "あなたへ", "Hidden": "非表示", "Include": "含める", "places": "件", "Bikini Coffee": "ビキニコーヒー", "Hula": "フラ", "Arts & Exhibits": "アート・展示", "Burlesque": "バーレスク", "Home city": "ホームの都市", "Open the site to": "最初に開く地域", "Favorite genres": "好きなジャンル", "Favorite types": "好きなタイプ", "Saved events": "保存したイベント", "KUBO Picks calendar": "クボのおすすめカレンダー", "All regions": "全地域", "Show my saved events": "保存したイベントを見る", "Save": "保存", "Share": "共有", "Google Maps": "Googleマップ", "Ride & parking": "配車・駐車場", "Eat nearby": "近くのグルメ", "Delivery": "デリバリー", "Instagram": "Instagram", "Event page": "イベントページ", "Buy tickets": "チケット購入", "Weekly and ongoing": "毎週・開催中", "Next 90 days": "90日以内", "Next 12 months": "12か月以内", "Filters": "フィルター", "By region": "地域別", "Today": "今日", "Tonight": "今夜", "This weekend": "今週末", "Next 30 days": "30日以内", "Next 7 days": "7日以内", "All dates": "すべての日程", "All types": "すべてのタイプ", "All genres": "すべてのジャンル", "Live Music": "ライブ音楽"},b={"Bay Area": "Área de la Bahía", "Mexico": "México", "New Zealand": "Nueva Zelanda", "South Pacific": "Pacífico Sur", "Panama": "Panamá", "Puerto Rico": "Puerto Rico", "SF Bay Area": "Área de la Bahía", "NorCal": "Norte de California", "Central California": "California Central", "SoCal Desert & Inland": "Desierto e interior del sur de California", "Northern & Central California": "Norte y centro de California", "Southern California": "Sur de California", "More U.S. regions": "Más regiones de EE. UU.", "Asia-Pacific": "Asia-Pacífico", "Latin America": "América Latina", "Europe": "Europa", "Africa": "África", "North America": "Norteamérica", "Thailand": "Tailandia", "Vietnam": "Vietnam", "Indonesia": "Indonesia", "Australia": "Australia", "Costa Rica": "Costa Rica", "Colombia": "Colombia", "South Africa": "Sudáfrica", "All of Thailand": "Todo Tailandia", "All of Vietnam": "Todo Vietnam", "All of Indonesia": "Todo Indonesia", "All of Australia": "Todo Australia", "All of Costa Rica": "Todo Costa Rica", "All of Colombia": "Todo Colombia", "All of South Africa": "Todo Sudáfrica", "Pacific NW": "Noroeste del Pacífico", "Sacramento": "Sacramento", "Los Angeles": "Los Ángeles", "Las Vegas": "Las Vegas", "New York": "Nueva York", "Miami": "Miami", "San Diego": "San Diego", "Hawaiʻi": "Hawái", "United States": "Estados Unidos", "21+ Adults": "Adultos 21+", "20+ Adults": "Adultos 20+", "18+ Adults": "Adultos 18+", "All of Japan": "Todo Japón", "All of Spain": "Toda España", "♥ Saved": "♥ Guardados", "Weekend roundup": "Resumen del fin de semana", "Food · Click for picks": "Comida · Ver selección", "★ My Korner": "★ Mi Korner", "Suggest an event or restaurant": "Sugiere un evento o restaurante", "Review suggestions": "Revisar sugerencias", "All": "Todo", "Free": "Gratis", "Tickets": "De pago", "By date": "Por fecha", "By area": "Por zona", "By city": "Por ciudad", "Near me": "Cerca de mí", "When": "Cuándo", "Area": "Zona", "City": "Ciudad", "Island": "Isla", "Type": "Tipo", "Genre": "Género", "Home": "Inicio", "Events": "Eventos", "Weekend": "Finde", "Food": "Comida", "My Korner": "Mi Korner", "Mobile": "Móvil", "Desktop": "Escritorio", "KUBO Picks": "Selección de KUBO", "For you": "Para ti", "Hidden": "Ocultos", "Include": "Incluir", "places": "lugares", "Bikini Coffee": "Café en bikini", "Arts & Exhibits": "Arte y exposiciones", "Burlesque": "Burlesque", "Home city": "Ciudad de origen", "Open the site to": "Abrir el sitio en", "Favorite genres": "Géneros favoritos", "Favorite types": "Tipos favoritos", "Saved events": "Eventos guardados", "KUBO Picks calendar": "Calendario de KUBO", "All regions": "Todas las regiones", "Show my saved events": "Ver mis eventos guardados", "Save": "Guardar", "Share": "Compartir", "Google Maps": "Google Maps", "Ride & parking": "Transporte y parking", "Eat nearby": "Comer cerca", "Delivery": "A domicilio", "Instagram": "Instagram", "Event page": "Página del evento", "Buy tickets": "Comprar entradas", "Weekly and ongoing": "Semanal y permanente", "Next 90 days": "Próximos 90 días", "Next 12 months": "Próximos 12 meses", "Filters": "Filtros", "By region": "Por región", "Today": "Hoy", "Tonight": "Esta noche", "This weekend": "Este fin de semana", "Next 30 days": "Próximos 30 días", "Next 7 days": "Próximos 7 días", "All dates": "Todas las fechas", "All types": "Todos los tipos", "All genres": "Todos los géneros", "Live Music": "Música en directo"},c={"Bay Area": "Bay Area", "SF Bay Area": "SF Bay Area", "NorCal": "California del Nord", "Central California": "California centrale", "SoCal Desert & Inland": "Deserto ed entroterra della California del Sud", "Northern & Central California": "California del Nord e centrale", "Southern California": "California del Sud", "More U.S. regions": "Altre regioni degli USA", "Asia-Pacific": "Asia-Pacifico", "Latin America": "America Latina", "Europe": "Europa", "Africa": "Africa", "North America": "Nord America", "Thailand": "Thailandia", "Vietnam": "Vietnam", "Indonesia": "Indonesia", "Australia": "Australia", "Costa Rica": "Costa Rica", "Colombia": "Colombia", "South Africa": "Sudafrica", "All of Thailand": "Tutto Thailandia", "All of Vietnam": "Tutto Vietnam", "All of Indonesia": "Tutto Indonesia", "All of Australia": "Tutto Australia", "All of Costa Rica": "Tutto Costa Rica", "All of Colombia": "Tutto Colombia", "All of South Africa": "Tutto Sudafrica", "Pacific NW": "Nord-ovest Pacifico", "Sacramento": "Sacramento", "Los Angeles": "Los Angeles", "Las Vegas": "Las Vegas", "New York": "New York", "Miami": "Miami", "San Diego": "San Diego", "Hawaiʻi": "Hawaii", "United States": "Stati Uniti", "21+ Adults": "Adulti 21+", "20+ Adults": "Adulti 20+", "18+ Adults": "Adulti 18+", "All of Japan": "Tutto il Giappone", "All of Spain": "Tutta la Spagna", "♥ Saved": "♥ Salvati", "Weekend roundup": "Riepilogo del weekend", "Food · Click for picks": "Cibo · Vedi i consigli", "★ My Korner": "★ Il mio Korner", "Suggest an event or restaurant": "Suggerisci un evento o un ristorante", "Review suggestions": "Rivedi i suggerimenti", "All": "Tutto", "Free": "Gratis", "Tickets": "A pagamento", "By date": "Per data", "By area": "Per zona", "By city": "Per città", "Near me": "Vicino a me", "When": "Quando", "Area": "Zona", "City": "Città", "Island": "Isola", "Type": "Tipo", "Genre": "Genere", "Home": "Home", "Events": "Eventi", "Weekend": "Weekend", "Food": "Cibo", "My Korner": "Il mio Korner", "Mobile": "Mobile", "Desktop": "Desktop", "KUBO Picks": "Scelte di KUBO", "For you": "Per te", "Hidden": "Nascosti", "Include": "Includi", "places": "luoghi", "Bikini Coffee": "Caffè in bikini", "Arts & Exhibits": "Arte e mostre", "Burlesque": "Burlesque", "Home city": "Città di casa", "Open the site to": "Apri il sito su", "Favorite genres": "Generi preferiti", "Favorite types": "Tipi preferiti", "Saved events": "Eventi salvati", "KUBO Picks calendar": "Calendario di KUBO", "All regions": "Tutte le regioni", "Show my saved events": "Mostra i miei eventi salvati", "Save": "Salva", "Share": "Condividi", "Google Maps": "Google Maps", "Ride & parking": "Passaggi e parcheggio", "Eat nearby": "Mangiare vicino", "Delivery": "Consegna", "Instagram": "Instagram", "Event page": "Pagina dell'evento", "Buy tickets": "Compra i biglietti", "Weekly and ongoing": "Settimanali e permanenti", "Next 90 days": "Prossimi 90 giorni", "Next 12 months": "Prossimi 12 mesi", "Filters": "Filtri", "By region": "Per regione", "Today": "Oggi", "Tonight": "Stasera", "This weekend": "Questo weekend", "Next 30 days": "Prossimi 30 giorni", "Next 7 days": "Prossimi 7 giorni", "All dates": "Tutte le date", "All types": "Tutti i tipi", "All genres": "Tutti i generi", "Live Music": "Musica dal vivo"};JA['21+ Adults']='21歳以上';for(const k in a){if(!(k in JA))JA[k]=a[k];if(!(k in ES))ES[k]=b[k];if(!(k in IT))IT[k]=c[k];}})();
const L=s=>(isJA()&&JA[s])||(isES()&&ES[s])||(isIT()&&IT[s])||(kkX()&&kkX().D[s])||s;
const NM=x=>(isJA()&&x.nj)||(isES()&&x.nes)||(st.lang==='pt'&&x.npt)||(st.lang==='zh'&&x.nz)||x.n;
const VN=x=>(isJA()&&x.vj)||(isES()&&x.ves)||(st.lang==='pt'&&x.vpt)||(st.lang==='zh'&&x.vz)||x.v;
const fmtL=d=>kkX()?kkXs(d):isJA()?`${d.getMonth()+1}月${d.getDate()}日`:isES()?`${d.getDate()} ${MON_ES[d.getMonth()].toLowerCase()}`:isIT()?`${d.getDate()} ${MON_IT[d.getMonth()].toLowerCase()}`:fmt(d);
const wdL=d=>kkX()?kkX().WD[d.getDay()]:isJA()?'日月火水木金土'[d.getDay()]:isES()?WD_ES[d.getDay()]:isIT()?WD_IT[d.getDay()]:WD[d.getDay()];
const dayHead=d=>kkX()?kkXh(d):isJA()?`${d.getMonth()+1}月${d.getDate()}日（${wdL(d)}）`:isIT()?`${WD_IT[d.getDay()]} ${d.getDate()} ${MESI[d.getMonth()]}`:isES()?`${WD_ES[d.getDay()]}, ${d.getDate()} de ${['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'][d.getMonth()]}`:`${WD[d.getDay()]}, ${fmt(d)}`;
const countryOf=x=>x.r==='jp'?'jp':x.r==='es'?'es':x.r==='de'?'de':x.r==='nl'?'nl':x.r==='nz'?'nz':x.r==='th'?'th':x.r==='vn'?'vn':x.r==='idn'?'idn':x.r==='au'?'au':x.r==='cr'?'cr':x.r==='col'?'col':x.r==='za'?'za':x.r==='sp'?'sp':x.r==='be'?'be':x.r==='fr'?'fr':x.r==='it'?'it':x.r==='mx'?'mx':x.r==='pa'?'pa':x.r==='pr'?'pr':x.r==='tw'?'tw':x.r==='uk'?'uk':x.r==='pt'?'pt':'us';
function isAdult(x){return !!(x.adult||x.age>=21);}
function inRegion(x){
  if(st.r==='adult')return isAdult(x)&&countryOf(x)===st.country&&/^(Live Music|Nightlife)$/.test(x.c);
  return x.r===st.r&&!x.adult;
}
function areaOf(x){return st.r==='adult'&&st.country==='us'?REGION_NAME[x.r]:x.a;}
function rangeFor(x){
  const T=Math.floor(regionNow(x)/1440);
  if(st.when==='date'&&st.dateIdx!=null)return [st.dateIdx,st.dateIdx];
  if(st.when==='today'||st.when==='tonight')return [T,T];
  if(st.when==='week')return [T,T+6];
  if(st.when==='month')return [T,T+89];
  if(st.when==='year')return [T,T+364];
  if(st.when==='weekend'){const w=wday(T);const sat=w===0?T-1:T+(6-w);return [Math.max(sat,T),sat+1];}
  return null;
}
function hitsRange(x,r){
  const a=Math.max(x.oc,r[0]),b=Math.min(dIdx(x.ed),r[1]);
  if(a>b)return false;
  if(!x.dow||!x.dow.length)return true;
  for(let i=a;i<=b&&i<a+8;i++)if(x.dow.includes(wday(i)))return true;
  return false;
}
function baseMatch(x){
  if(expired(x))return false;
  if(st.saved)return SAVED.has(x.id)&&(!x.adult||st.ageOk);
  if(!inRegion(x))return false;
  if(st.entry==='free'&&x.f!==1)return false;
  if(st.entry==='paid'&&x.f!==0)return false;
  if(st.q){const h=(x.n+' '+(x.v||'')+' '+(x.a||'')+' '+x.c+' '+(x.g||'')+' '+(x.nj||'')+' '+(x.vj||'')+' '+(typeof L==='function'?L(x.c)+' '+(x.g?L(x.g):''):'')).toLowerCase();if(!h.includes(st.q))return false;}
  const w=rangeFor(x);
  if(w&&!hitsRange(x,w))return false;
  return true;
}
function match(x){
  if(!baseMatch(x))return false;
  if(st.saved)return true;
  if(st.area!=='all'&&areaOf(x)!==st.area)return false;
  if(st.cat!=='all'&&x.c!==st.cat)return false;
  if(st.genre!=='all'&&!(x.c==='Live Music'&&x.g===st.genre))return false;
  return true;
}
const catRank=c=>{if(st.r==='adult'){const j=ADULT_ORDER.indexOf(c);if(j>=0)return j-10;}const i=CAT_ORDER.indexOf(c);return i<0?99:i;};
function spanText(x){
  if(x.lab)return x.lab;
  if(+x.sd!==+x.ed)return fmt(x.sd)+' – '+fmt(x.ed);
  return '';
}
function priceHtml(x){
  if(x.f===1)return `<span class="price free">${esc(x.p||L('Free'))}</span>`;
  return `<span class="price">${esc(x.p||L('See event page'))}</span>`;
}

const GICON={'Hip-Hop/Rap':'hiphop','Reggae/Island':'reggae','Hawaiian':'reggae','Pop':'pop','Metal/Punk':'metal','Rock':'grunge','Indie/Alternative':'retro','Folk/Acoustic':'folk','Jazz':'jazz','Classical':'classical','Gospel':'classical','Country/Americana':'country','Electronic/Dance':'edm','Latin':'latin','Holiday':'holiday','R&B/Soul':'disco','Funk':'disco','Blues':'blues'};
const CICON={'Live Music':'music','Comedy':'comedy','Sports':'sports','Festivals':'festivals','Markets':'markets','Nonprofit':'nonprofit','Nightlife':'nightlife','Food & Drink':'food','Arts & Theater':'arts','Holiday':'holiday','Community':'community','Outdoors':'outdoors','Burlesque':'nightlife','Adult Parties':'nightlife'};
function thumbSrc(u){try{const o=new URL(u);if(/(^|\.)imgix\.net$/.test(o.hostname)){o.search='';o.searchParams.set('w','160');o.searchParams.set('h','160');o.searchParams.set('fit','crop');o.searchParams.set('auto','format,compress');return o.href;}if(o.protocol==='https:'){if(/(^|\.)(wsrv\.nl|images\.weserv\.nl)$/.test(o.hostname)||/\.svg$/i.test(o.pathname))return o.href;/* smaller copy: resized to 480px wide WebP (falls back to the original on error) */return 'https://wsrv.nl/?url='+encodeURIComponent(o.href)+'&w=480&we&output=webp&q=78';}}catch(e){}return '';}
function thumbHtml(x){
  const orig=safeUrl(x.img)||'',img=thumbSrc(orig);
  if(img)return `<div class="thumb"><img decoding="async" src="${esc(img)}"${img!==orig?` data-o="${esc(orig)}"`:''} alt="" loading="lazy" onerror="if(this.dataset.o){this.src=this.dataset.o;this.removeAttribute('data-o')}else this.remove()"></div>`;
  if(x.c==='Live Music'){
    if(/karaoke|open mic/i.test(x.n))return '<div class="thumb gi ic-g-karaoke" aria-hidden="true"></div>';
    if(GICON[x.g])return `<div class="thumb gi ic-g-${GICON[x.g]}" aria-hidden="true"></div>`;
  }
  return `<div class="thumb ci ic-c-${CICON[x.c]||'community'}" aria-hidden="true"></div>`;
}
const pad=n=>String(n).padStart(2,'0');
const ymd=i=>new Date(i*864e5).toISOString().slice(0,10).replace(/-/g,'');
function segText(x,w){
  const segs=norm(x.t).split(/·|;|\|/);let any=false;const out=[];
  for(const g of segs){const m=dayMentions(g);if(m.size){any=true;if(!m.has(w))continue;}out.push(g);}
  return out.length?out.join(' '):norm(x.t);
}
function startMinutes(x,w){
  const s=segText(x,w);
  const r=s.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*(?:–|—|-|to)\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)/);
  const tm=s.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)/);
  if(r&&(!tm||s.indexOf(r[0])<=s.indexOf(tm[0])))return toMin(r[1],r[2],r[3]||r[6]);
  return tm?toMin(tm[1],tm[2],tm[3]):null;
}
// When the event happens on its next session: [day index, start minutes or null, end minutes or null]
function whenOf(x){
  const day=x.oc,w=wday(day);const s=startMinutes(x,w);let e=sessionEnd(x,w,day===dIdx(x.ed));
  if(s==null)return [day,null,null];
  if(e<=s)e=s+180;
  return [day,s,e];
}
const stamp=(day,m)=>{const d=day+Math.floor(m/1440);m%=1440;return ymd(d)+'T'+pad(Math.floor(m/60))+pad(m%60)+'00';};
function gcalUrl(x){
  const [day,s,e]=whenOf(x);
  const dates=s==null?ymd(day)+'/'+ymd(day+1):stamp(day,s)+'/'+stamp(day,e);
  const q=new URLSearchParams({action:'TEMPLATE',text:x.n,dates,ctz:TZ[x.r],location:x.v||'',details:(x.u||'')+(x.tix?'\nTickets: '+x.tix:'')});
  return 'https://calendar.google.com/calendar/render?'+q.toString();
}

function tzInstant(tz,st){const M=tzInstant.m||(tzInstant.m=new Map()),k=tz+'|'+st;let v=M.get(k);if(v===undefined){v=tzInstant0(tz,st).getTime();M.set(k,v);}return new Date(v);}
function tzInstant0(tz,st){const Y=+st.slice(0,4),M=+st.slice(4,6),D=+st.slice(6,8),hh=+st.slice(9,11),mm=+st.slice(11,13);
  const guess=Date.UTC(Y,M-1,D,hh,mm,0);
  try{const FC=tzInstant0.f||(tzInstant0.f={});const f=FC[tz]||(FC[tz]=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}));
    const off=t=>{const p={};f.formatToParts(new Date(t)).forEach(o=>p[o.type]=+o.value);return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-t;};
    let o=off(guess);o=off(guess-o);return new Date(guess-o);}catch(e){return new Date(guess);}}
const zStamp=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
function outlookUrl(x){
  const [day,s,e]=whenOf(x);const tz=TZ[x.r];
  const q={path:'/calendar/action/compose',rru:'addevent',subject:x.n,location:x.v||'',body:(x.u||'')+(x.tix?'\nTickets: '+x.tix:'')};
  const dd=n=>{const t=ymd(n);return t.slice(0,4)+'-'+t.slice(4,6)+'-'+t.slice(6,8);};
  if(s==null){q.allday='true';q.startdt=dd(day);q.enddt=dd(day+1);}
  else{q.startdt=tzInstant(tz,stamp(day,s)).toISOString().slice(0,19)+'Z';q.enddt=tzInstant(tz,stamp(day,e)).toISOString().slice(0,19)+'Z';}
  return 'https://outlook.live.com/calendar/0/deeplink/compose?'+new URLSearchParams(q).toString();
}
function icsText(x){
  const [day,s,e]=whenOf(x);const tz=TZ[x.r];
  const escI=v=>String(v||'').replace(/([,;\\])/g,'\\$1').replace(/\n/g,'\\n');
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//KUBO//EN','BEGIN:VEVENT','UID:'+x.id+'@kimoskorner','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'];
  if(s==null){L.push('DTSTART;VALUE=DATE:'+ymd(day),'DTEND;VALUE=DATE:'+ymd(day+1));}
  else{L.push('DTSTART:'+zStamp(tzInstant(tz,stamp(day,s))),'DTEND:'+zStamp(tzInstant(tz,stamp(day,e))));}
  L.push('SUMMARY:'+escI(x.n),'LOCATION:'+escI(x.v),'DESCRIPTION:'+escI((x.u||'')+(x.tix?' Tickets: '+x.tix:'')),'URL:'+(x.u||''),'END:VEVENT','END:VCALENDAR');
  return L.join('\r\n');
}
/*KX-PRIORITY v1*/
const KX_FEAT=['bay','nc','sac','cc','la','sd','socal','hi','jp'];
const KX_PHOTOS=(function(){try{return localStorage.getItem('kk-photos')!=='0';}catch(e){return true;}})(); /*KX-PHOTOS-FLAG on by default; localStorage kk-photos=0 turns photos off*/
const KX_PHM=/*KXPHM*/{"k18bay01a":"d-ph-k18bay01a.e296adfd20.js","k18bay01b":"d-ph-k18bay01b.27d0929356.js","k18bay02a":"d-ph-k18bay02a.d107cde44c.js","k18bay02b":"d-ph-k18bay02b.29893f8a9d.js","k18bay03a":"d-ph-k18bay03a.3ce16f9434.js","k18bay03b":"d-ph-k18bay03b.db0f9f04e8.js","k18bay04a":"d-ph-k18bay04a.0ea8fd3654.js","k18bay04b":"d-ph-k18bay04b.b9b73b1332.js","k18bay05a":"d-ph-k18bay05a.d139e5dca6.js","k18bay05b":"d-ph-k18bay05b.41d3cea197.js","k18bay06a":"d-ph-k18bay06a.15e6f71773.js","k18bay06b":"d-ph-k18bay06b.c522dcff13.js","k18bay07a":"d-ph-k18bay07a.fac4335fab.js","k18bay07b":"d-ph-k18bay07b.f63b361d2f.js","k18bay08":"d-ph-k18bay08.545b9e1eeb.js","k18cc01a":"d-ph-k18cc01a.d451aba037.js","k18cc01b":"d-ph-k18cc01b.fbda2d2681.js","k18cc02a":"d-ph-k18cc02a.6a9c7d01a9.js","k18cc02b":"d-ph-k18cc02b.81c2e54856.js","k18cc03a":"d-ph-k18cc03a.87ee94386a.js","k18cc03b":"d-ph-k18cc03b.1c6fcebca2.js","k18cc04a":"d-ph-k18cc04a.7d6051f60b.js","k18cc04b":"d-ph-k18cc04b.2ea6c2f619.js","k18hi01a":"d-ph-k18hi01a.caeaae2675.js","k18hi01b":"d-ph-k18hi01b.b86a613fcb.js","k18hi01c":"d-ph-k18hi01c.63e04d7a17.js","k18hi02a":"d-ph-k18hi02a.541901baab.js","k18hi02b":"d-ph-k18hi02b.b1edac7db5.js","k18hi03a":"d-ph-k18hi03a.1091a9eca5.js","k18hi03b":"d-ph-k18hi03b.b4c6f4657d.js","k18hi04":"d-ph-k18hi04.412c6b9eef.js","k18jp01a":"d-ph-k18jp01a.f62c60b58a.js","k18jp01b":"d-ph-k18jp01b.caa88f0cc2.js","k18jp02a":"d-ph-k18jp02a.95e44740e9.js","k18jp02b":"d-ph-k18jp02b.dc51c2388a.js","k18jp03a":"d-ph-k18jp03a.99041e618c.js","k18jp03b":"d-ph-k18jp03b.b631a4ff4f.js","k18jp04a":"d-ph-k18jp04a.5b0ba93d0c.js","k18jp04b":"d-ph-k18jp04b.c468802e47.js","k18jp05a":"d-ph-k18jp05a.1fc983202b.js","k18jp05b":"d-ph-k18jp05b.1e75e77d92.js","k18jp06a":"d-ph-k18jp06a.57a0956c3e.js","k18jp06b":"d-ph-k18jp06b.98552b4e1d.js","k18jp07a":"d-ph-k18jp07a.00f256e9ea.js","k18jp07b":"d-ph-k18jp07b.4c7d6c65b8.js","k18jp08a":"d-ph-k18jp08a.bffd580330.js","k18jp08b":"d-ph-k18jp08b.870d0d2c46.js","k18jp09a":"d-ph-k18jp09a.54fda20f36.js","k18jp09b":"d-ph-k18jp09b.570c7535a6.js","k18jp10a":"d-ph-k18jp10a.0c0df2e804.js","k18jp10b":"d-ph-k18jp10b.ce0a98f206.js","k18jp11a":"d-ph-k18jp11a.00a7d0ffce.js","k18jp11b":"d-ph-k18jp11b.583ee4ea7e.js","k18la01a":"d-ph-k18la01a.ce351aab03.js","k18la01b":"d-ph-k18la01b.97ef789e9c.js","k18la02a":"d-ph-k18la02a.6d151a0de9.js","k18la02b":"d-ph-k18la02b.a08828accf.js","k18la03a":"d-ph-k18la03a.b5c33e500e.js","k18la03b":"d-ph-k18la03b.6bc34e022e.js","k18la04a":"d-ph-k18la04a.704df7e144.js","k18la04b":"d-ph-k18la04b.47b9559077.js","k18nc01":"d-ph-k18nc01.1e9f52954c.js","k18sac01a":"d-ph-k18sac01a.98b1863b33.js","k18sac01b":"d-ph-k18sac01b.f9c65c5959.js","k18sac01c":"d-ph-k18sac01c.ae09ed8a1e.js","k18sac02":"d-ph-k18sac02.d180ad89b1.js","k18sd01a":"d-ph-k18sd01a.d6e09c1eff.js","k18sd01b":"d-ph-k18sd01b.4e089e85ae.js","k18sd02a":"d-ph-k18sd02a.239d660d1f.js","k18sd02b":"d-ph-k18sd02b.506f324a41.js","k18socal01a":"d-ph-k18socal01a.ec0a404bc1.js","k18socal01b":"d-ph-k18socal01b.dc183d3590.js","k18socal02":"d-ph-k18socal02.cc987111a1.js"}/*KXPHM-END*/;
const KX_T={"en":{"featured":"Featured","featuredFull":"Featured: California · Hawaiʻi · Japan","more":"More regions","details":"Details","lineup":"Lineup","doors":"Doors","verified":"Verified on {s}","photo":"Photo: {s}"},"es":{"featured":"Destacados","featuredFull":"Destacados: California · Hawái · Japón","more":"Más regiones","details":"Detalles","lineup":"Cartel","doors":"Puertas","verified":"Verificado en {s}","photo":"Foto: {s}"},"it":{"featured":"In evidenza","featuredFull":"In evidenza: California · Hawaiʻi · Giappone","more":"Altre regioni","details":"Dettagli","lineup":"Line-up","doors":"Apertura porte","verified":"Verificato su {s}","photo":"Foto: {s}"},"ja":{"featured":"注目エリア","featuredFull":"注目：カリフォルニア・ハワイ・日本","more":"その他の地域","details":"詳細","lineup":"出演","doors":"開場","verified":"{s} で確認済み","photo":"写真：{s}"},"de":{"featured":"Im Fokus","featuredFull":"Im Fokus: Kalifornien · Hawaiʻi · Japan","more":"Weitere Regionen","details":"Details","lineup":"Line-up","doors":"Einlass","verified":"Geprüft auf {s}","photo":"Foto: {s}"},"pt":{"featured":"Em destaque","featuredFull":"Em destaque: Califórnia · Havai · Japão","more":"Mais regiões","details":"Detalhes","lineup":"Cartaz","doors":"Abertura de portas","verified":"Verificado em {s}","photo":"Foto: {s}"},"nl":{"featured":"Uitgelicht","featuredFull":"Uitgelicht: Californië · Hawaï · Japan","more":"Meer regio’s","details":"Details","lineup":"Line-up","doors":"Deuren open","verified":"Gecontroleerd op {s}","photo":"Foto: {s}"},"fr":{"featured":"À la une","featuredFull":"À la une : Californie · Hawaï · Japon","more":"Autres régions","details":"Détails","lineup":"Programme","doors":"Ouverture des portes","verified":"Vérifié sur {s}","photo":"Photo : {s}"},"zh":{"featured":"精選地區","featuredFull":"精選：加州・夏威夷・日本","more":"更多地區","details":"詳情","lineup":"演出陣容","doors":"入場","verified":"已在 {s} 核實","photo":"照片：{s}"}};
function kxLg(){try{return (typeof st==='object'&&st&&st.lang)||'en';}catch(e){return 'en';}}
function kxT(k,s){const d=KX_T[kxLg()]||KX_T.en;return String(d[k]||KX_T.en[k]||k).split('{s}').join(s==null?'':s);}
function kxHost(u){try{return new URL(u).hostname.replace(/^www\./,'');}catch(e){return '';}}
function kxHasPh(x){if(!KX_PHOTOS||!x||!x.ph||!x.pc)return false;const k=String(x.ph).split('/')[0];return !!KX_PHM[k]&&!!safeUrl(x.pu||x.vu);}
function kxInfo(x){
  const vu=safeUrl(x.vu),ph=kxHasPh(x);
  if(!(x.d||x.ln||x.dr||vu||ph))return '';
  const dl=(x.ln||x.dr)?`<dl class="kx-dl">${x.ln?`<div><dt>${esc(kxT('lineup'))}</dt><dd>${esc(x.ln)}</dd></div>`:''}${x.dr?`<div><dt>${esc(kxT('doors'))}</dt><dd>${esc(x.dr)}</dd></div>`:''}</dl>`:'';
  const body=x.d?`<p class="kx-d">${esc(x.d)}</p>`:'';
  const det=(body||dl)?`<details class="kx-x"><summary>${body}<span class="kx-mo">${esc(kxT('details'))}</span></summary>${dl}</details>`:'';
  const links=(vu||ph)?`<div class="kx-links">${vu?`<a class="kx-vs" href="${esc(vu)}" target="_blank" rel="noopener">${esc(kxT('verified',kxHost(vu)))}</a>`:''}${ph?`<a class="kx-cr" href="${esc(safeUrl(x.pu||x.vu))}" target="_blank" rel="noopener" data-ph="${esc(x.ph)}">${esc(kxT('photo',x.pc))}</a>`:''}</div>`:'';
  return `<div class="kx-info">${det}${links}</div>`;
}
const KX_PK={};
function kxBase(){try{if(window.__kkRG&&__kkRG.base)return __kkRG.base;}catch(e){}const l=document.querySelector('link[href*="a/c-"],script[src*="a/j-"],script[src*="a/d-"]');if(l){const h=l.getAttribute('href')||l.getAttribute('src');return h.slice(0,h.lastIndexOf('a/'));}return '';}
function kxPack(k){if(KX_PK[k])return KX_PK[k];const f=KX_PHM[k];if(!f)return Promise.resolve(0);
  KX_PK[k]=new Promise(res=>{const s=document.createElement('script');s.src=kxBase()+'a/'+f;s.async=true;s.onload=()=>res(1);s.onerror=()=>res(0);document.head.appendChild(s);});return KX_PK[k];}
let KX_IO=null;
function kxShow(i){const id=i.dataset.ph||'';const k=id.split('/')[0];kxPack(k).then(()=>{const src=(window.__kkPH||{})[id.split('/')[1]];if(!src)return;i.onload=()=>{i.classList.add('kx-on');const p=i.parentNode;if(p)p.classList.add('kx-ph-on');};i.src=src;});}
/*KX-LAZY-MOB: on phones (html.kk-mob or <=640px) a pack is fetched only when a photo card really intersects the viewport
  (margin 0), and watching starts only after the first events have rendered. Desktop keeps the 300px pre-load.*/
function kxMob(){try{return document.documentElement.classList.contains('kk-mob')||window.matchMedia('(max-width:640px)').matches;}catch(e){return false;}}
let KX_Q=[],KX_GO=false,KX_ARM=0;
function kxWatch(i){if(!('IntersectionObserver' in window)){kxShow(i);return;}
  if(!KX_IO)KX_IO=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){KX_IO.unobserve(e.target);kxShow(e.target);}});},{rootMargin:kxMob()?'0px':'300px 0px'});KX_IO.observe(i);}
function kxStart(){if(KX_GO)return;KX_GO=true;const q=KX_Q;KX_Q=[];q.forEach(kxWatch);}
function kxArm(){if(KX_ARM)return;KX_ARM=1;const t=setInterval(()=>{const L=document.getElementById('list');if(L&&L.querySelector('article.ev')){clearInterval(t);requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(kxStart,0)));}},50);}
function kxObs(i){if(!kxMob()||KX_GO){kxWatch(i);return;}KX_Q.push(i);kxArm();}
function kxPhoto(x,art,th){if(!kxHasPh(x))return;[art,th].forEach(el=>{if(!el||el.querySelector('.kx-ph'))return;const i=document.createElement('img');i.className='kx-ph';i.alt='';i.setAttribute('loading','lazy');i.decoding='async';i.dataset.ph=x.ph;el.classList.add('kx-has-ph');el.insertBefore(i,el.firstChild);kxObs(i);});}
window.kxPhoto=kxPhoto;window.kxInfo=kxInfo;window.kxT=kxT;window.KX_FEAT=KX_FEAT;
function kxFeatH(){return `<div class="kx-feat-h" data-kxh="feat">${esc(kxT('featuredFull'))}</div>`;}
function kxMoreH(){return `<div class="kx-feat-h" data-kxh="more">${esc(kxT('more'))}</div>`;}
function kxRegName(r){try{return r==='jp'?'日本 Japan':(REGION_NAME[r]||r);}catch(e){return r;}}
function kxGo(r){try{const ck=s=>{const b=document.querySelector(s);if(b){b.click();return true;}return false;};
  if(r==='jp')ck('.tabs.country [data-country="jp"]');
  else{if(typeof st==='object'&&st&&st.country!=='us')ck('.tabs.country [data-country="us"]');if(!ck('#usTabs [data-r="'+r+'"]')&&typeof pickRegion==='function')pickRegion(r);}
  const bg=document.querySelector('.kk-sheetbg');if(bg&&!bg.hidden)setTimeout(()=>{bg.hidden=true;},120);setTimeout(kxStrip,200);}catch(e){}}
function kxNav(cls){const cur=(typeof st==='object'&&st)?st.r:'';return `<span class="kx-feat-l">${esc(kxT('featured'))}</span>`+KX_FEAT.map(r=>`<button type="button" class="kx-fb" data-kxreg="${r}" aria-pressed="${cur===r}">${esc(kxRegName(r))}</button>`).join('');}
function kxPut(id,cls,place){let n=document.getElementById(id);const h=kxNav();if(!n){n=document.createElement('nav');n.id=id;n.className='kx-feat '+cls;if(!place(n))return;}
  n.setAttribute('aria-label',kxT('featuredFull'));if(n.dataset.k!==h){n.innerHTML=h;n.dataset.k=h;}}
function kxStrip(){try{
  document.querySelectorAll('.kx-feat-h[data-kxh]').forEach(h=>{const v=kxT(h.dataset.kxh==='more'?'more':'featuredFull');if(h.textContent!==v)h.textContent=v;});
  kxPut('kxFeat','kx-feat-page',n=>{const host=[...document.querySelectorAll('p.lede')].find(e=>e.offsetParent!==null)||document.querySelector('p.lede');if(!host)return false;host.after(n);return true;});
  kxPut('kxFeatSheet','kx-feat-sheet',n=>{const b=document.querySelector('.kk-sh-body');if(!b)return false;b.insertBefore(n,b.firstChild);return true;});
}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kxreg]');if(!b)return;e.preventDefault();kxGo(b.dataset.kxreg);});
(function(){const s=document.createElement('style');s.id='kx-css';s.textContent=".kx-info{margin:8px 0 4px;display:flex;flex-direction:column;gap:6px;font-size:13px;line-height:1.45;min-width:0;max-width:100%}\n.kx-x{min-width:0}.kx-x>summary{list-style:none;cursor:pointer;outline-offset:2px}.kx-x>summary::-webkit-details-marker{display:none}\n.kx-d{margin:0;opacity:.86;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;word-break:normal}\n.kx-x[open] .kx-d{display:block;-webkit-line-clamp:unset}\n.kx-mo{display:inline-flex;align-items:center;gap:4px;margin-top:3px;font-weight:600;font-size:12px;color:var(--coral,#FF5A5F)}\n.kx-mo::after{content:\"\";width:6px;height:6px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-2px);transition:transform .15s}\n.kx-x[open] .kx-mo::after{transform:rotate(-135deg) translate(-1px,-1px)}\n.kx-dl{margin:6px 0 0;display:grid;gap:4px}.kx-dl>div{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px}\n.kx-dl dt{font-weight:600}.kx-dl dd{margin:0;opacity:.86;overflow-wrap:anywhere}\n.kx-links{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:11.5px;line-height:1.35}\n.kx-vs,.kx-cr{color:inherit;opacity:.72;text-decoration:none;overflow-wrap:anywhere}.kx-vs:hover,.kx-cr:hover{opacity:1;text-decoration:underline}\n.kx-vs::before{content:\"✓ \";color:#3ccf91;opacity:1}\n.kk-art.kx-has-ph .kx-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;opacity:0;transition:opacity .25s}\n.kk-art.kx-has-ph .kx-ph.kx-on{opacity:1}\nhtml.kk-mob .kk-art.kx-has-ph .kx-ph:not(.kx-on),html.kk-mob .kk-th.kx-has-ph .kx-ph:not(.kx-on){opacity:1;background:rgba(127,127,127,.22)}\n@media (max-width:640px){.kk-art.kx-has-ph .kx-ph:not(.kx-on),.kk-th.kx-has-ph .kx-ph:not(.kx-on){opacity:1;background:rgba(127,127,127,.22)}}\n.kk-art.kx-has-ph::after{content:\"\";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.7),rgba(0,0,0,.18) 52%,rgba(0,0,0,.45))}\n.kk-art.kx-has-ph .kk-art-top{z-index:2}.kk-art.kx-has-ph.kx-ph-on .kk-glyph{opacity:0}\n.kk-th.kx-has-ph{position:relative;overflow:hidden}.kk-th.kx-has-ph .kx-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .25s}.kk-th.kx-has-ph .kx-ph.kx-on{opacity:1}\n.kx-feat{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:10px 0 4px;max-width:100%}\n.kx-feat-l{font:700 11px/1.2 var(--font,system-ui);letter-spacing:.08em;text-transform:uppercase;opacity:.7;margin-right:2px}\n.kx-fb{appearance:none;border:1px solid rgba(255,90,95,.55);background:rgba(255,90,95,.08);color:inherit;border-radius:999px;padding:5px 11px;font:600 12.5px/1.2 var(--font,system-ui);cursor:pointer;white-space:nowrap}\n.kx-fb[aria-pressed=\"true\"]{background:var(--coral,#FF5A5F);border-color:var(--coral,#FF5A5F);color:#fff}\n.kx-feat-sheet{margin:0 0 12px;padding-bottom:10px;border-bottom:1px solid rgba(127,127,127,.25)}\n.kx-feat-h{font:700 11.5px/1.2 var(--font,system-ui);letter-spacing:.08em;text-transform:uppercase;opacity:.7;margin:12px 6px 6px}\n.rwrap.kx-feat-r .rrow{border-left:3px solid var(--coral,#FF5A5F)}\n@media (max-width:600px){.kx-feat{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:2px}.kx-feat::-webkit-scrollbar{display:none}.kx-info{font-size:13.5px}}\n";(document.head||document.documentElement).appendChild(s);
  const go=()=>{kxStrip();setInterval(kxStrip,1500);/*KK-UXFIX:kx-lang*/try{new MutationObserver(()=>kxStrip()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}catch(e){}document.addEventListener('click',e=>{if(e.target&&e.target.closest&&e.target.closest('[data-kzsetlang],[data-lang]')){setTimeout(kxStrip,0);setTimeout(kxStrip,120);}},true);};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else setTimeout(go,0);})();
function headliner(n){return n.split(/\s+(?:with|w\/|feat\.?|featuring|plus|and friends)\s+|\s*\(|:\s|\s+at\s+Blue Note|\s+[–-]\s+/i)[0].trim();}
const BY_ID={};
let HAS_DL=false;
function row(x,d){
  const u=safeUrl(x.u),tix=safeUrl(x.tix),img=safeUrl(x.img);
  const span=spanText(x);
  const meta=[x.t,VN(x)].filter(Boolean).map(esc).join(' · ');
  const title=u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(NM(x))}</a>`:esc(NM(x));
  const thumb=thumbHtml(x);BY_ID[x.id]=x;
  const sv=SAVED.has(x.id);
  const acts=`<div class="acts"><button type="button" class="act" data-save="${esc(x.id)}" aria-pressed="${sv}">${sv?L('♥ Saved'):L('♡ Save')}</button><button type="button" class="act" data-share="${esc(x.id)}">${L('Share')}</button><a class="act" href="${esc(gcalUrl(x))}" target="_blank" rel="noopener">${L('Google Calendar')}</a><a class="act" href="${esc(outlookUrl(x))}" target="_blank" rel="noopener">Outlook</a><button type="button" class="act ics" data-ics="${esc(x.id)}">Apple Calendar</button>${x.c==='Live Music'?`<a class="act spot" href="https://open.spotify.com/search/${encodeURIComponent(headliner(x.n))}" target="_blank" rel="noopener">${L('▶ Spotify app').replace(/\s*app$/i,'')||'▶ Spotify'}</a>`:''}</div>`;
  return `<article class="ev">
    ${thumb}
    <div class="date"><b>${d.getDate()}</b><span>${isJA()?(d.getMonth()+1)+'月 '+wdL(d):(kkX()?kkX().MON:isES()?MON_ES:isIT()?MON_IT:MON)[d.getMonth()]}</span></div>
    <div class="main">
      <h3 class="title">${title}</h3>
      <div class="meta">${meta}</div>
      <div class="tags"><span class="cat">${esc(L(x.c))}</span>${x.g&&x.c==='Live Music'?`<span class="${isPref(x)?'genre pref':'cat'}">${esc(L(x.g))}</span>`:''}<span class="cat">${esc(L(areaOf(x)))}</span>${span?`<span class="cat">${esc(span)}</span>`:''}${x.pick&&!NOPICK.includes(x.g)?`<span class="badge">${L('KUBO Pick')}</span>`:''}${x.nt?`<span class="note">${esc(x.nt)}</span>`:''}${x.np?`<span class="np">${L('Benefit')}</span>`:''}${(x.age||(x.adult?kkAgeLitR(x.r):0))?'<span class="age">'+(x.age||kkAgeLitR(x.r))+'+</span>':''}${x.vf?`<span class="verify">${L('Verify')}: ${esc(x.vf)}</span>`:''}</div>${kxInfo(x)}
      ${acts}
    </div>
    <div class="side">${priceHtml(x)}${tix?`<a class="buy" href="${esc(tix)}" target="_blank" rel="noopener">${L('Buy tickets')}</a>`:''}${u?`<a class="src" href="${esc(u)}" target="_blank" rel="noopener">${L('Event page')} · ${esc(x.src||'')}</a>`:''}</div>
  </article>`;
}
function renderPicks(){
  if(st.r==='adult'){$('picks').innerHTML='';return;}
  const T0=EV.length?Math.min(...EV.filter(x=>!expired(x)).map(x=>x.oc)):0;
  const sc=x=>!!x.pick*4+isPref(x)*2+isPrefEv(x)+(x.c==='Live Music');
  const picks=EV.filter(x=>!expired(x)&&inRegion(x)&&!NOPICK.includes(x.g)&&x.pick).sort((a,b)=>(sc(b)-sc(a))||a.oc-b.oc).filter((x,i,arr)=>arr.findIndex(y=>y.oc===x.oc)===i||arr.length<8).slice(0,4);
  $('picks').innerHTML=picks.length?`<h2>${L("KUBO Picks")}</h2><div class="pick-row">${picks.map(x=>{
    const d=idxDate(x.oc);const u=safeUrl(x.u);
    return `<a class="pick" href="${esc(u)}" target="_blank" rel="noopener">${thumbHtml(x)}<span class="badge" style="align-self:flex-start">${L('KUBO Pick')}</span><b>${esc(NM(x))}</b><small>${esc(spanText(x)||fmtL(d))} · ${esc(L(x.a))}</small></a>`;}).join('')}</div>`:'';
}
function chip(val,label,n,on,attr){return `<button type="button" class="chip" data-${attr}="${esc(val)}" aria-pressed="${on}">${esc(label)}${n!=null?`<span class="n">${n}</span>`:''}</button>`;}
function renderFilters(){
  $('when').innerHTML=WHEN.map(([v,l])=>chip(v,L(l),null,v===st.when,'w')).join('');
  const pool=EV.filter(baseMatch);
  const ac={};pool.forEach(x=>{const a=areaOf(x);ac[a]=(ac[a]||0)+1;});
  const areas=Object.keys(ac).sort((a,b)=>ac[b]-ac[a]);
  if(st.area!=='all'&&!ac[st.area])areas.push(st.area);
  const jpC=st.country!=='us';
  $('areaLbl').textContent=jpC?L('City'):st.r==='hi'?'Island':(st.r==='adult'?'Region':'Area');
  $('groupArea').textContent=jpC?L('By city'):st.r==='hi'?'By island':(st.r==='adult'?'By region':'By area');
  $('areas').innerHTML=chip('all',st.r==='hi'?'All islands':L('All'),pool.length,st.area==='all','a')+areas.map(a=>chip(a,L(a),ac[a]||0,a===st.area,'a')).join('');
  const cp=pool.filter(x=>st.area==='all'||areaOf(x)===st.area);
  const cc={};cp.forEach(x=>{cc[x.c]=(cc[x.c]||0)+1;});/*KK-FX4*/const kkU=st.saved?[]:EV.filter(x=>!expired(x)&&inRegion(x));kkU.forEach(x=>{if(!(x.c in cc))cc[x.c]=0;});
  const cats=Object.keys(cc).sort((a,b)=>catRank(a)-catRank(b)||a.localeCompare(b));
  if(st.cat!=='all'&&!(st.cat in cc))cats.push(st.cat);
  $('cats').innerHTML=chip('all',L('All types'),cp.length,st.cat==='all','c')+cats.map(c=>chip(c,L(c),cc[c]||0,c===st.cat,'c')).join('');
  const showG=(st.cat==='all'||st.cat==='Live Music');
  $('genreRow').querySelector('.lbl').hidden=!showG;$('genres').hidden=!showG;
  if(!showG&&st.genre!=='all')st.genre='all';
  if(showG){
    const gc={};cp.forEach(x=>{if(x.c==='Live Music'&&x.g)gc[x.g]=(gc[x.g]||0)+1;});kkU.forEach(x=>{if(x.c==='Live Music'&&x.g&&!(x.g in gc))gc[x.g]=0;});
    const gs=Object.keys(gc).sort((a,b)=>{const pa=PREF.indexOf(a),pb=PREF.indexOf(b);if(pa>=0||pb>=0)return (pa<0?9:pa)-(pb<0?9:pb);return gc[b]-gc[a];});
    if(st.genre!=='all'&&!(st.genre in gc))gs.push(st.genre);
    $('genres').innerHTML=chip('all',L('All genres'),null,st.genre==='all','g')+gs.map(g=>chip(g,L(g),gc[g]||0,g===st.genre,'g')).join('');
  }
  document.querySelectorAll('#entry button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.entry));
  document.querySelectorAll('#group button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.group));
}
const PREF=['Hip-Hop/Rap','Reggae/Island','Electronic/Dance','R&B/Soul'];
const NOPICK=['Country/Americana','Classical'];
const isFestMusic=x=>x.c==='Live Music'&&/fest|festival|rave|countdown|dreamstate|time warp/i.test(x.n);
const isPref=x=>x.c==='Live Music'&&(PREF.includes(x.g)||isFestMusic(x));
const isPrefEv=x=>isPref(x)||x.c==='Festivals'||x.c==='Food & Drink';
const rankEv=x=>(x.kpick?-400:0)-(x.rt?((x.rt*(x.rcnt||0)+4*15)/((x.rcnt||0)+15))*(x.ongoing?12:1):0)-(window.kkFav&&kkFav(x)?30:0)+(x.pick&&!NOPICK.includes(x.g)?-200+(x.c==='Live Music'?0:10):0)+(isPref(x)?-60+Math.max(0,PREF.indexOf(x.g)):(x.c==='Festivals'?-30:x.c==='Food & Drink'?-29:x.c==='Live Music'?-20:catRank(x.c)));
const sortEv=(a,b)=>a.oc-b.oc||rankEv(a)-rankEv(b)||a.n.localeCompare(b.n);
function dayList(list){
  const dated=list.filter(x=>!x.ongoing),ong=list.filter(x=>x.ongoing);
  const groups={};
  dated.forEach(x=>{const d=idxDate(x.oc);(groups[key(d)]=groups[key(d)]||[]).push(x);});
  let html='';
  Object.keys(groups).sort().forEach(k=>{
    const d=D(k);groups[k].sort((a,b)=>rankEv(a)-rankEv(b)||a.n.localeCompare(b.n));
    html+=`<section class="day"><h2>${dayHead(d)}${+d===+today?' · '+L('Today'):''}</h2>${groups[k].map(x=>row(x,d)).join('')}</section>`;
  });
  if(ong.length){
    ong.sort((a,b)=>rankEv(a)-rankEv(b)||a.n.localeCompare(b.n));
    html+=`<section class="day"><h2>${L('Weekly and ongoing')}</h2>${ong.map(x=>row(x,idxDate(x.oc))).join('')}</section>`;
  }
  return html;
}
function renderList(){
  const hits=EV.filter(match);
  $('count').textContent=hits.length+(isJA()?'件':(hits.length===1?' '+L('event'):' '+L('events')));
  let pickSig='',saveSig='';
  try{pickSig=EV.filter(function(x){return x.pick;}).map(function(x){return x.id;}).join();}catch(e){}
  try{if(typeof SAVED!=='undefined')saveSig=String(SAVED.size)+':'+Array.from(SAVED).join();}catch(e){}
  const sig=[st.r,st.when,st.area,st.cat,st.genre,st.entry,st.group,st.saved,st.q,st.dateIdx,st.lang,hits.length,hits[0]&&hits[0].id,hits[hits.length-1]&&hits[hits.length-1].id,pickSig,saveSig].join('|');
  if(!hits.length){
    const none=!EV.some(inRegion);
    let html='';
    if(none&&st.r==='la')html='<div class="empty"><b>Los Angeles is loading in</b>The first L.A. listings (concerts, comedy, games, street fairs and farmers markets) arrive with the next automatic refresh. Check back soon.</div>';
    else if(none&&st.r==='adult')html='<div class="empty"><b>'+kkAgeLit()+'+ listings are on the way</b>'+kkAgeLit()+'-and-over concerts and nightclubs arrive with the next automatic refresh.</div>';
    else html=`<div class="empty"><b>${L('Nothing matches yet')}</b>${L('Try a wider date range, another area, or clear the search.')}</div>`;
    $('list').innerHTML=html;
    window.__kkList={gen:(window.__kkList&&__kkList.gen||0)+1,pending:false,sig:sig};
    try{document.dispatchEvent(new CustomEvent('kk-list-ready'));}catch(e){}
    return;
  }
  const L0=window.__kkList;
  const again=!!(L0&&L0.armed);
  if(L0&&L0.sig===sig&&document.querySelector('#list article.ev')){
    if(L0.pending&&L0.flush){if(L0.urgent)L0.flush();return;}
    if(!L0.pending)return;
  }
  const secs=[];
  const add=(title,items,dayof)=>{secs.push({title:title,items:items.map(x=>({x:x,d:dayof(x)}))});};
  if(st.group==='area'){
    const g={};hits.forEach(x=>{const a=areaOf(x);(g[a]=g[a]||[]).push(x);});
    Object.keys(g).sort((a,b)=>g[b].length-g[a].length).forEach(a=>{
      const list=g[a].slice().sort(sortEv);
      add(`${esc(L(a))} · ${list.length}${isJA()?'件':(list.length===1?' '+L('event'):' '+L('events'))}`,list,x=>idxDate(x.oc));
    });
  } else if(st.when==='date'&&st.dateIdx!=null){
    const dd=idxDate(st.dateIdx),ls=hits.slice().sort((a,b)=>rankEv(a)-rankEv(b)||a.n.localeCompare(b.n));
    add(`${dayHead(dd)}${st.dateIdx===dIdx(today)?' · '+L('Today'):''}`,ls,()=>dd);
  } else {
    const dated=hits.filter(x=>!x.ongoing),ong=hits.filter(x=>x.ongoing);
    const groups={};
    dated.forEach(x=>{const d=idxDate(x.oc);(groups[key(d)]=groups[key(d)]||[]).push(x);});
    Object.keys(groups).sort().forEach(k=>{
      const d=D(k);groups[k].sort((a,b)=>rankEv(a)-rankEv(b)||a.n.localeCompare(b.n));
      add(`${dayHead(d)}${+d===+today?' · '+L('Today'):''}`,groups[k],()=>d);
    });
    if(ong.length){
      ong.sort((a,b)=>rankEv(a)-rankEv(b)||a.n.localeCompare(b.n));
      add(L('Weekly and ongoing'),ong,x=>idxDate(x.oc));
    }
  }
  const my=(L0&&L0.gen||0)+1;
  const stt={gen:my,pending:true,sig:sig,urgent:!!(L0&&L0.urgent),armed:true};
  window.__kkList=stt;
  let si=0,ii=0,secEl=null;
  function ensure(s){
    if(secEl&&secEl._kk===s&&secEl.isConnected)return secEl;
    secEl=document.createElement('section');secEl.className='day';secEl._kk=s;
    secEl.innerHTML='<h2>'+s.title+'</h2>';
    $('list').appendChild(secEl);return secEl;
  }
  function paint(n){
    let left=n;
    while(si<secs.length&&left>0){
      const s=secs[si],el=ensure(s),buf=[];
      while(ii<s.items.length&&left>0){const it=s.items[ii++];buf.push(row(it.x,it.d));left--;}
      if(buf.length)el.insertAdjacentHTML('beforeend',buf.join(''));
      if(ii>=s.items.length){si++;ii=0;secEl=null;}
    }
  }
  function done(){
    if(!window.__kkList||__kkList.gen!==my)return;
    __kkList.pending=false;
    try{document.dispatchEvent(new CustomEvent('kk-list-ready'));}catch(e){}
  }
  function step(){
    if(!window.__kkList||__kkList.gen!==my)return;
    try{
      if(__kkList.urgent){var t0=performance.now();while(si<secs.length&&(performance.now()-t0)<8)paint(16);}
      else paint(2);
    }catch(e){done();return;}
    if(si<secs.length)setTimeout(step,__kkList.urgent?0:16);
    else done();
  }
  var started=false;
  function start(){if(started||!window.__kkList||__kkList.gen!==my)return;started=true;step();}
  stt.flush=function(){stt.urgent=true;started=true;try{while(si<secs.length)paint(80);}catch(e){}done();};
  $('list').innerHTML='';
  if(stt.urgent||again){
    stt.flush();
  }else{
    paint(32);
    if(si<secs.length){
      try{window.addEventListener('scroll',start,{once:true,passive:true});}catch(e){}
      try{var l=$('list');if(l)l.addEventListener('touchstart',start,{once:true,passive:true});}catch(e){}
      setTimeout(start,10000);
    }else done();
  }
}
function renderStamp(live){
  if(live===undefined)live=renderStamp.live;renderStamp.live=live;
  const u=FEED.updated?new Date(FEED.updated):null;
  $('stamp').textContent=u&&!isNaN(u)?L('Updated')+' '+fmtL(u)+', '+u.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}):'';
  $('dot').classList.toggle('live',!!live);
  $('dot').title=live?'Live: updates appear automatically':'Showing saved listings';
}
function renderGate(){
  const need=st.r==='adult'&&!st.ageOk;
  $('gate').hidden=!need;$('content').hidden=need;
  if(need&&isJA())$('gate').innerHTML='<div class="gate"><h2>20歳以上の方のみ</h2><p>このタブには20歳以上限定のコンサートとナイトクラブが含まれます。</p><button type="button" id="ageYes">20歳以上です</button></div>';
  else if(need)$('gate').innerHTML='<div class="gate"><h2>21 and over only</h2><p>This tab lists concerts and nightclubs limited to guests 21 and older.</p><button type="button" id="ageYes">I am 21 or older</button></div>';
}

function toast(msg,text){
  const el=$('toast');el.innerHTML=esc(msg)+(text?`<textarea readonly>${esc(text)}</textarea>`:'');el.hidden=false;
  if(text){const ta=el.querySelector('textarea');ta.focus();ta.select();}
  clearTimeout(toast.t);toast.t=setTimeout(()=>{el.hidden=true;},text?12000:2500);
}
async function copyText(text,okMsg){
  try{await navigator.clipboard.writeText(text);toast(okMsg);}catch(e){toast(L('Copy this text:'),text);}
}
function shareText(x){
  const d=idxDate(x.oc);
  return `${NM(x)}\n${dayHead(d)}${x.t?' · '+x.t:''}\n${VN(x)||''}\n${x.u||''}${x.tix?'\nTickets: '+x.tix:''}\nFound on KUBO`;
}
function weekendRange(T){const w=wday(T);let fri=w===0?T-2:(w===6?T-1:T+(5-w));return [Math.max(fri,T),fri+2];}
function renderRoundup(){
  const el=$('roundup');el.hidden=!st.round;if(!st.round)return;
  const pool=EV.filter(x=>!expired(x)&&inRegion(x)&&!x.dow);
  const sel=pool.filter(x=>{const T=Math.floor(regionNow(x)/1440);return hitsRange(x,weekendRange(T));})
    .sort((a,b)=>rankEv(a)-rankEv(b)||a.oc-b.oc).slice(0,12).sort((a,b)=>a.oc-b.oc||rankEv(a)-rankEv(b));
  const name=st.r==='adult'?kkAgeLit()+'+':L(REGION_NAME[st.r]);
  if(!sel.length){el.innerHTML=`<h2>${esc(name)} weekend roundup</h2><p>No weekend events found yet.</p>`;return;}
  const first=idxDate(sel[0].oc),last=idxDate(sel[sel.length-1].oc);
  const title=`${name} weekend roundup · ${fmt(first)}${+first!==+last?' – '+fmt(last):''}`;
  const lines=sel.map(x=>{const d=idxDate(x.oc);return `${wdL(d).slice(0,3)} ${fmtL(d)} · ${NM(x)} · ${VN(x)||''}${x.tix?' · Tickets: '+x.tix:(x.u?' · '+x.u:'')}`;});
  el.roundText=`KUBO: ${title}\n\n`+lines.join('\n')+`\n\nEvery listing, ticket link and more at KUBO.`;
  el.innerHTML=`<h2>${esc(title)}</h2><small style="color:var(--muted)">The ${sel.length} top events this weekend, KUBO Picks and R&B, hip-hop and reggae first. Copy it for Instagram, a group chat or a newsletter.</small><ol>${sel.map(x=>{const d=idxDate(x.oc);return `<li><b>${esc(NM(x))}</b> <small>${wdL(d).slice(0,3)} ${fmtL(d)} · ${esc(VN(x)||'')}</small></li>`;}).join('')}</ol><div class="acts"><button type="button" class="act" id="copyRound">${L('Copy roundup')}</button></div>`;
}
function applyLang(){
  const jp=st.country==='jp';
  document.querySelectorAll('[data-country]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.country===st.country));
  $('usTabs').hidden=st.country!=='us';$('jpTabs').hidden=!jp;$('esTabs').hidden=st.country!=='es';$('deTabs').hidden=st.country!=='de';$('nlTabs').hidden=st.country!=='nl';$('ukTabs').hidden=st.country!=='uk';$('twTabs').hidden=st.country!=='tw';$('mxTabs').hidden=st.country!=='mx';$('paTabs').hidden=st.country!=='pa';$('prTabs').hidden=st.country!=='pr';$('nzTabs').hidden=st.country!=='nz';$('thTabs').hidden=st.country!=='th';$('vnTabs').hidden=st.country!=='vn';$('idnTabs').hidden=st.country!=='idn';$('auTabs').hidden=st.country!=='au';$('crTabs').hidden=st.country!=='cr';$('colTabs').hidden=st.country!=='col';$('zaTabs').hidden=st.country!=='za';$('spTabs').hidden=st.country!=='sp';$('beTabs').hidden=st.country!=='be';$('frTabs').hidden=st.country!=='fr';$('itTabs').hidden=st.country!=='it';$('ptTabs').hidden=st.country!=='pt';
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===st.lang));
  document.documentElement.lang=isJA()?'ja':isES()?'es':isIT()?'it':kkX()?st.lang:'en';
  $('jpAll').textContent=L('All of Japan');$('jpAdult').textContent=L('21+ Adults');
  document.querySelector('.lede').textContent=jp?(isJA()?'東京、大阪、京都、沖縄ほか日本各地のライブ、クラブ、フェス、グルメ、イルミネーション情報。':'What\'s happening across Japan: live music, club nights, festivals, food events and illuminations in Tokyo, Osaka, Kyoto, Okinawa and beyond.'):'What\'s happening in your city: live music, comedy, games, street fairs and farmers markets, from Humboldt and Mendocino down through the Bay Area, Sacramento, L.A. and San Diego to Hawaiʻi.';
  $('q').placeholder=L('Search artists, teams, venues, towns');
  renderStamp();
  $('roundBtn').textContent=L('Weekend roundup');
  const lb=document.querySelectorAll('.filters .lbl');if(lb[0])lb[0].textContent=L('When');if(lb[2])lb[2].textContent=L('Type');if(lb[3])lb[3].textContent=L('Genre');
  document.querySelectorAll('#entry button').forEach(b=>b.textContent=L({all:'All',free:'Free',paid:'Tickets'}[b.dataset.v]));
  document.querySelector('#group [data-v="date"]').textContent=L('By date');
  var vis=document.querySelector('[data-kkvisits]');if(vis)vis.textContent=(typeof L==='function'&&L('Site visits'))||vis.textContent;
}
function render(){
  st.when=kkWhen(st.when);
  refreshOcc();
  applyLang();
  document.documentElement.dataset.region=st.r==='adult'?'adult':st.r;
  document.querySelectorAll('[data-r]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===st.r));
  renderGate();
  if(st.r==='adult'&&!st.ageOk)return;
  $('savedBtn').setAttribute('aria-pressed',st.saved);$('savedBtn').textContent=L('♥ Saved')+(SAVED.size?' ('+SAVED.size+')':'');
  $('roundBtn').setAttribute('aria-pressed',st.round);
  renderRoundup();renderPicks();renderFilters();renderList();
}
document.querySelector('header').addEventListener('click',e=>{
  const c=e.target.closest('[data-country]');
  if(c){st.country=c.dataset.country;st.r=st.country==='jp'?'jp':st.country==='es'?'es':st.country==='de'?'de':st.country==='nl'?'nl':st.country==='nz'?'nz':st.country==='th'?'th':st.country==='vn'?'vn':st.country==='idn'?'idn':st.country==='au'?'au':st.country==='cr'?'cr':st.country==='col'?'col':st.country==='za'?'za':st.country==='sp'?'sp':st.country==='be'?'be':st.country==='fr'?'fr':st.country==='it'?'it':st.country==='mx'?'mx':st.country==='pa'?'pa':st.country==='pr'?'pr':st.country==='tw'?'tw':st.country==='uk'?'uk':st.country==='pt'?'pt':'bay';}
  const lg=e.target.closest('[data-lang]');
  if(lg){st.lang=lg.dataset.lang;try{localStorage.setItem('kk-lang',st.lang);}catch(x){}render();return;}
  const b=e.target.closest('[data-r]');
  if(b)st.r=b.dataset.r;
  if(!c&&!b)return;
  st.area='all';st.cat='all';st.genre='all';st.saved=false;st.group=(st.r==='hi'||st.r==='jp'||st.r==='es'||st.r==='de'||st.r==='nl'||st.r==='uk'||st.r==='tw'||st.r==='mx'||st.r==='pa'||st.r==='pr'||st.r==='nz'||st.r==='th'||st.r==='vn'||st.r==='idn'||st.r==='au'||st.r==='cr'||st.r==='col'||st.r==='za'||st.r==='sp'||st.r==='be'||st.r==='fr'||st.r==='it'||st.r==='pt')?'area':'date';
  try{history.replaceState(null,'','#'+(st.r==='adult'&&st.country!=='us'?st.country+'-adult':st.r));}catch(x){}
  render();
});
$('savedBtn').addEventListener('click',()=>{st.saved=!st.saved;render();});
$('roundBtn').addEventListener('click',()=>{st.round=!st.round;render();});
$('roundup').addEventListener('click',e=>{if(e.target.id==='copyRound')copyText($('roundup').roundText||'',L('Roundup copied'));});
$('list').addEventListener('click',async e=>{
  const s=e.target.closest('[data-save]');
  if(s){const id=s.dataset.save;if(SAVED.has(id))SAVED.delete(id);else SAVED.add(id);saveSaved();render();return;}
  const sh=e.target.closest('[data-share]');
  if(sh){const x=BY_ID[sh.dataset.share];if(x)copyText(shareText(x),L('Event details copied. Paste them anywhere to share.'));return;}
  const ic=e.target.closest('[data-ics]');
  if(ic){const x=BY_ID[ic.dataset.ics];if(!x)return;
    try{const dl=await window.claude?.use?.('downloads');if(!dl){toast('Apple Calendar needs a download, which this view blocks. Use Google or Outlook.');return;}
      await dl.save({filename:(x.n.replace(/[^\w]+/g,'-').slice(0,50)||'event')+'.ics',data:icsText(x)});}
    catch(err){toast('Calendar file not saved.');}
  }
});
(async()=>{try{const dl=await window.claude?.use?.('downloads');if(dl){HAS_DL=true;if(!(st.r==='adult'&&!st.ageOk))renderList();}}catch(e){}})();
$('gate').addEventListener('click',e=>{if(e.target.id==='ageYes'){st.ageOk=true;try{localStorage.setItem('kk-21','yes');}catch(x){}render();}});
$('when').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;st.when=(kkWhen(b.dataset.w)===st.when&&st.when!=='month')?'month':kkWhen(b.dataset.w);renderFilters();renderList();});
$('areas').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;st.area=(b.dataset.a===st.area&&st.area!=='all')?'all':b.dataset.a;renderFilters();renderList();});
$('genres').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;st.genre=(b.dataset.g===st.genre&&st.genre!=='all')?'all':b.dataset.g;renderFilters();renderList();});
$('cats').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;st.cat=(b.dataset.c===st.cat&&st.cat!=='all')?'all':b.dataset.c;renderFilters();renderList();});
$('entry').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.entry=(b.dataset.v===st.entry&&st.entry!=='all')?'all':b.dataset.v;renderFilters();renderList();});
$('group').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.group=b.dataset.v;renderFilters();renderList();});
$('q').addEventListener('input',e=>{st.q=e.target.value.trim().toLowerCase();renderFilters();renderList();});
renderStamp(false);
render();
setInterval(()=>{refreshOcc();const t=new Date();t.setHours(0,0,0,0);today.setTime(t.getTime());if(!(st.r==='adult'&&!st.ageOk)){renderRoundup();renderPicks();renderFilters();renderList();}},60000);

// Live data: the 3-hourly refresh writes feed/bay, feed/la and feed/hi. The embedded copy shows until they arrive.
(async()=>{
  try{
    const db=await window.claude?.use?.('db');
    if(!db)return;
    db.collection('feed').onSnapshot(snap=>{
      let changed=false,newest=FEED.updated;
      const parts={};
      snap.docs.forEach(d=>{
        const v=d.data();const r=d.id.split('-')[0];
        if(!v||!Array.isArray(v.events)||!REGION_NAME[r])return;
        (parts[r]=parts[r]||[]).push([d.id,v.events]);changed=true;
        if(v.updated&&(!newest||v.updated>newest))newest=v.updated;
      });
      for(const r in parts){parts[r].sort((a,b)=>a[0].localeCompare(b[0]));FEED[r]=[].concat(...parts[r].map(p=>p[1]));}
      if(changed){FEED.updated=newest;prep();render();}
      renderStamp(!snap.metadata.fromCache);
    },()=>renderStamp(false));
  }catch(e){}
})();

;/*KK-NEWREG v1*/(function(){var T={"Northern & Central California": {"es": "Norte y centro de California", "it": "California del Nord e centrale", "ja": "北・中部カリフォルニア", "de": "Nord- & Zentralkalifornien", "pt": "Norte e centro da Califórnia", "nl": "Noord- & Midden-Californië", "fr": "Nord et centre de la Californie", "zh": "北加州與中加州"}, "Southern California": {"es": "Sur de California", "it": "California del Sud", "ja": "南カリフォルニア", "de": "Südkalifornien", "pt": "Sul da Califórnia", "nl": "Zuid-Californië", "fr": "Californie du Sud", "zh": "南加州"}, "More U.S. regions": {"es": "Más regiones de EE. UU.", "it": "Altre regioni degli USA", "ja": "その他の米国エリア", "de": "Weitere US-Regionen", "pt": "Mais regiões dos EUA", "nl": "Meer Amerikaanse regio’s", "fr": "Autres régions des États-Unis", "zh": "更多美國地區"}, "North America": {"es": "Norteamérica", "it": "Nord America", "ja": "北米", "de": "Nordamerika", "pt": "América do Norte", "nl": "Noord-Amerika", "fr": "Amérique du Nord", "zh": "北美洲"}, "Asia-Pacific": {"es": "Asia-Pacífico", "it": "Asia-Pacifico", "ja": "アジア太平洋", "de": "Asien-Pazifik", "pt": "Ásia-Pacífico", "nl": "Azië-Pacific", "fr": "Asie-Pacifique", "zh": "亞太地區"}, "Latin America": {"es": "América Latina", "it": "America Latina", "ja": "ラテンアメリカ", "de": "Lateinamerika", "pt": "América Latina", "nl": "Latijns-Amerika", "fr": "Amérique latine", "zh": "拉丁美洲"}, "Europe": {"es": "Europa", "it": "Europa", "ja": "ヨーロッパ", "de": "Europa", "pt": "Europa", "nl": "Europa", "fr": "Europe", "zh": "歐洲"}, "Africa": {"es": "África", "it": "Africa", "ja": "アフリカ", "de": "Afrika", "pt": "África", "nl": "Afrika", "fr": "Afrique", "zh": "非洲"}};function lg(){try{return (typeof st==="object"&&st&&st.lang)||"en";}catch(e){return "en";}}function run(){var l=lg();document.querySelectorAll(".kk-nr-h[data-nrh]").forEach(function(h){var k=h.getAttribute("data-nrh");var v=(T[k]&&T[k][l])||k;if(h.textContent!==v)h.textContent=v;});}document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-lang],[data-kzlang],#langBtn,.kk-langpill"))setTimeout(run,60);},true);if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();setInterval(run,1500);})();
