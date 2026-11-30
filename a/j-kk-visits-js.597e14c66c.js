
/* KK-VISITS: anonymous visit logging + admin-only analytics portal. Isolated; silent on failure. */
(function(){
  "use strict";
  var T={
    en:{btn:"Site visits",title:"Site visits",close:"Close",setup:"The visit counter is not set up yet.",
      loading:"Loading…",err:"Couldn’t load visit stats right now.",unauth:"Only KUBO admins can see this.",
      unique:"Unique visitors",views:"Page views",today:"Today",d7:"Last 7 days",d30:"Last 30 days",all:"All time",
      overTime:"Visits over time",days30:"30 days",days90:"90 days",newRet:"New vs returning (30 days)",
      newV:"New",retV:"Returning",byRegion:"Visits by region",byLang:"Visits by language",byDev:"Visits by device",
      refs:"Top referrers",sections:"Top sections opened",outbound:"Top outbound clicks",activity:"Activity (30 days)",
      saves:"Saves",searches:"Searches",news:"Newsletter sign-ups",filters:"Filters used",
      topEv:"Top events opened",topRest:"Top restaurants opened",topHot:"Top hotels opened",
      exports:"Download profiles (CSV)",exAll:"All profiles",exNews:"Newsletter subscribers",exNot:"Not subscribed",
      exOk:"Download started.",exFail:"Couldn’t build that CSV.",exSetup:"The visit counter is not set up yet.",
      exDenied:"Only KUBO admins can download this.",
      col:"Name, email, region, home city, newsletter status, opt-in date, source, and created date. No passwords or other secrets.",
      priv:"This counter is anonymous: no IP addresses, no full browser info, and no names of visitors. Search text is not stored.",
      region:"Region",lang:"Language",device:"Device",domain:"Domain",section:"Section",category:"Category",filter:"Filter",item:"Name",count:"Count",none:"Nothing here yet."},
    es:{btn:"Visitas al sitio",title:"Visitas al sitio",close:"Cerrar",setup:"El contador de visitas aún no está configurado.",
      loading:"Cargando…",err:"No se han podido cargar las estadísticas.",unauth:"Solo los administradores de KUBO pueden ver esto.",
      unique:"Visitantes únicos",views:"Páginas vistas",today:"Hoy",d7:"Últimos 7 días",d30:"Últimos 30 días",all:"Todo el tiempo",
      overTime:"Visitas en el tiempo",days30:"30 días",days90:"90 días",newRet:"Nuevos y recurrentes (30 días)",
      newV:"Nuevos",retV:"Recurrentes",byRegion:"Visitas por región",byLang:"Visitas por idioma",byDev:"Visitas por dispositivo",
      refs:"Orígenes más frecuentes",sections:"Secciones más abiertas",outbound:"Clics de salida",activity:"Actividad (30 días)",
      saves:"Guardados",searches:"Búsquedas",news:"Altas al boletín",filters:"Filtros usados",
      topEv:"Eventos más abiertos",topRest:"Restaurantes más abiertos",topHot:"Hoteles más abiertos",
      exports:"Descargar perfiles (CSV)",exAll:"Todos los perfiles",exNews:"Suscritos al boletín",exNot:"No suscritos",
      exOk:"Descarga iniciada.",exFail:"No se ha podido crear el CSV.",exSetup:"El contador de visitas aún no está configurado.",
      exDenied:"Solo los administradores de KUBO pueden descargar esto.",
      col:"Nombre, correo, región, ciudad, estado del boletín, fecha y origen del alta, y fecha de creación. Sin contraseñas ni otros secretos.",
      priv:"Este contador es anónimo: sin IP, sin datos completos del navegador y sin nombres de visitantes. No se guarda el texto de búsqueda.",
      region:"Región",lang:"Idioma",device:"Dispositivo",domain:"Dominio",section:"Sección",category:"Categoría",filter:"Filtro",item:"Nombre",count:"Total",none:"Todavía no hay datos."},
    it:{btn:"Visite al sito",title:"Visite al sito",close:"Chiudi",setup:"Il contatore delle visite non è ancora attivo.",
      loading:"Caricamento…",err:"Impossibile caricare le statistiche.",unauth:"Solo gli amministratori KUBO possono vederlo.",
      unique:"Visitatori unici",views:"Pagine viste",today:"Oggi",d7:"Ultimi 7 giorni",d30:"Ultimi 30 giorni",all:"Di sempre",
      overTime:"Visite nel tempo",days30:"30 giorni",days90:"90 giorni",newRet:"Nuovi e di ritorno (30 giorni)",
      newV:"Nuovi",retV:"Di ritorno",byRegion:"Visite per regione",byLang:"Visite per lingua",byDev:"Visite per dispositivo",
      refs:"Referrer principali",sections:"Sezioni più aperte",outbound:"Clic in uscita",activity:"Attività (30 giorni)",
      saves:"Salvataggi",searches:"Ricerche",news:"Iscrizioni alla newsletter",filters:"Filtri usati",
      topEv:"Eventi più aperti",topRest:"Ristoranti più aperti",topHot:"Hotel più aperti",
      exports:"Scarica i profili (CSV)",exAll:"Tutti i profili",exNews:"Iscritti alla newsletter",exNot:"Non iscritti",
      exOk:"Download avviato.",exFail:"Impossibile creare il CSV.",exSetup:"Il contatore delle visite non è ancora attivo.",
      exDenied:"Solo gli amministratori KUBO possono scaricarlo.",
      col:"Nome, email, regione, città, stato newsletter, data e origine dell’iscrizione, data di creazione. Niente password o altri segreti.",
      priv:"Contatore anonimo: niente IP, niente dati completi del browser, niente nomi dei visitatori. Il testo di ricerca non viene salvato.",
      region:"Regione",lang:"Lingua",device:"Dispositivo",domain:"Dominio",section:"Sezione",category:"Categoria",filter:"Filtro",item:"Nome",count:"Totale",none:"Ancora nessun dato."},
    pt:{btn:"Visitas do site",title:"Visitas do site",close:"Fechar",setup:"O contador de visitas ainda não está configurado.",
      loading:"A carregar…",err:"Não foi possível carregar as estatísticas.",unauth:"Só os administradores KUBO podem ver isto.",
      unique:"Visitantes únicos",views:"Páginas vistas",today:"Hoje",d7:"Últimos 7 dias",d30:"Últimos 30 dias",all:"Desde sempre",
      overTime:"Visitas ao longo do tempo",days30:"30 dias",days90:"90 dias",newRet:"Novos vs. recorrentes (30 dias)",
      newV:"Novos",retV:"Recorrentes",byRegion:"Visitas por região",byLang:"Visitas por idioma",byDev:"Visitas por dispositivo",
      refs:"Principais origens",sections:"Secções mais abertas",outbound:"Cliques de saída",activity:"Atividade (30 dias)",
      saves:"Guardados",searches:"Pesquisas",news:"Inscrições na newsletter",filters:"Filtros usados",
      topEv:"Eventos mais abertos",topRest:"Restaurantes mais abertos",topHot:"Hotéis mais abertos",
      exports:"Descarregar perfis (CSV)",exAll:"Todos os perfis",exNews:"Subscritos da newsletter",exNot:"Não subscritos",
      exOk:"Transferência iniciada.",exFail:"Não foi possível criar o CSV.",exSetup:"O contador de visitas ainda não está configurado.",
      exDenied:"Só os administradores KUBO podem descarregar isto.",
      col:"Nome, email, região, cidade, estado da newsletter, data e origem da inscrição, e data de criação. Sem palavras-passe nem outros segredos.",
      priv:"Contador anónimo: sem IP, sem dados completos do browser e sem nomes de visitantes. O texto da pesquisa não é guardado.",
      region:"Região",lang:"Idioma",device:"Dispositivo",domain:"Domínio",section:"Secção",category:"Categoria",filter:"Filtro",item:"Nome",count:"Total",none:"Ainda não há dados."},
    nl:{btn:"Sitebezoeken",title:"Sitebezoeken",close:"Sluiten",setup:"De bezoekersteller is nog niet ingesteld.",
      loading:"Laden…",err:"De bezoekcijfers konden nu niet worden geladen.",unauth:"Alleen KUBO-beheerders kunnen dit zien.",
      unique:"Unieke bezoekers",views:"Paginaweergaven",today:"Vandaag",d7:"Laatste 7 dagen",d30:"Laatste 30 dagen",all:"Altijd",
      overTime:"Bezoeken in de tijd",days30:"30 dagen",days90:"90 dagen",newRet:"Nieuw vs. terugkerend (30 dagen)",
      newV:"Nieuw",retV:"Terugkerend",byRegion:"Bezoeken per regio",byLang:"Bezoeken per taal",byDev:"Bezoeken per apparaat",
      refs:"Belangrijkste verwijzers",sections:"Meest geopende onderdelen",outbound:"Uitgaande klikken",activity:"Activiteit (30 dagen)",
      saves:"Opgeslagen",searches:"Zoekopdrachten",news:"Aanmeldingen voor de nieuwsbrief",filters:"Gebruikte filters",
      topEv:"Meest geopende evenementen",topRest:"Meest geopende restaurants",topHot:"Meest geopende hotels",
      exports:"Profielen downloaden (CSV)",exAll:"Alle profielen",exNews:"Nieuwsbrief-abonnees",exNot:"Niet geabonneerd",
      exOk:"Download gestart.",exFail:"De CSV kon niet worden gemaakt.",exSetup:"De bezoekersteller is nog niet ingesteld.",
      exDenied:"Alleen KUBO-beheerders kunnen dit downloaden.",
      col:"Naam, e-mail, regio, woonplaats, nieuwsbriefstatus, aanmelddatum en -bron, en aanmaakdatum. Geen wachtwoorden of andere geheimen.",
      priv:"Deze teller is anoniem: geen IP-adressen, geen volledige browsergegevens en geen namen van bezoekers. Zoektekst wordt niet bewaard.",
      region:"Regio",lang:"Taal",device:"Apparaat",domain:"Domein",section:"Onderdeel",category:"Categorie",filter:"Filter",item:"Naam",count:"Aantal",none:"Nog niets te zien."},
    de:{btn:"Website-Besuche",title:"Website-Besuche",close:"Schließen",setup:"Der Besuchszähler ist noch nicht eingerichtet.",
      loading:"Laden…",err:"Die Besuchszahlen konnten gerade nicht geladen werden.",unauth:"Nur KUBO-Admins können das sehen.",
      unique:"Eindeutige Besucher",views:"Seitenaufrufe",today:"Heute",d7:"Letzte 7 Tage",d30:"Letzte 30 Tage",all:"Gesamt",
      overTime:"Besuche im Zeitverlauf",days30:"30 Tage",days90:"90 Tage",newRet:"Neu und wiederkehrend (30 Tage)",
      newV:"Neu",retV:"Wiederkehrend",byRegion:"Besuche nach Region",byLang:"Besuche nach Sprache",byDev:"Besuche nach Gerät",
      refs:"Häufigste Herkunft",sections:"Meist geöffnete Bereiche",outbound:"Ausgehende Klicks",activity:"Aktivität (30 Tage)",
      saves:"Gespeichert",searches:"Suchen",news:"Newsletter-Anmeldungen",filters:"Verwendete Filter",
      topEv:"Meist geöffnete Events",topRest:"Meist geöffnete Restaurants",topHot:"Meist geöffnete Hotels",
      exports:"Profile herunterladen (CSV)",exAll:"Alle Profile",exNews:"Newsletter-Abos",exNot:"Nicht abonniert",
      exOk:"Download gestartet.",exFail:"Die CSV-Datei konnte nicht erstellt werden.",exSetup:"Der Besuchszähler ist noch nicht eingerichtet.",
      exDenied:"Nur KUBO-Admins können das herunterladen.",
      col:"Name, E-Mail, Region, Stadt, Newsletter-Status, Anmeldedatum und Quelle, Erstelldatum. Keine Passwörter oder andere Geheimnisse.",
      priv:"Dieser Zähler ist anonym: keine IP-Adressen, keine vollständigen Browserdaten, keine Namen von Besuchern. Suchtext wird nicht gespeichert.",
      region:"Region",lang:"Sprache",device:"Gerät",domain:"Domain",section:"Bereich",category:"Kategorie",filter:"Filter",item:"Name",count:"Anzahl",none:"Noch keine Daten."},
    ja:{btn:"サイトの訪問数",title:"サイトの訪問数",close:"閉じる",setup:"訪問カウンターはまだ設定されていません。",
      loading:"読み込み中…",err:"訪問データを読み込めませんでした。",unauth:"KUBOの管理者だけがこれを見られます。",
      unique:"ユニーク訪問者",views:"ページビュー",today:"今日",d7:"過去7日",d30:"過去30日",all:"全期間",
      overTime:"訪問の推移",days30:"30日",days90:"90日",newRet:"新規と再訪（30日）",
      newV:"新規",retV:"再訪",byRegion:"地域別の訪問",byLang:"言語別の訪問",byDev:"端末別の訪問",
      refs:"流入元",sections:"よく開かれたセクション",outbound:"外部クリック",activity:"アクティビティ（30日）",
      saves:"保存",searches:"検索",news:"ニュースレター登録",filters:"使われたフィルター",
      topEv:"よく開かれたイベント",topRest:"よく開かれたレストラン",topHot:"よく開かれたホテル",
      exports:"プロフィールをCSVでダウンロード",exAll:"すべてのプロフィール",exNews:"ニュースレター登録者",exNot:"未登録",
      exOk:"ダウンロードを開始しました。",exFail:"CSVを作成できませんでした。",exSetup:"訪問カウンターはまだ設定されていません。",
      exDenied:"KUBOの管理者だけがダウンロードできます。",
      col:"名前、メール、地域、都市、ニュースレターの状態、登録日と経路、作成日。パスワードなどの秘密情報は含みません。",
      priv:"このカウンターは匿名です。IPアドレス、詳しいブラウザ情報、訪問者の名前は保存しません。検索語句も保存しません。",
      region:"地域",lang:"言語",device:"端末",domain:"ドメイン",section:"セクション",category:"種類",filter:"フィルター",item:"名前",count:"件数",none:"まだデータがありません。"},
    fr:{btn:"Visites du site",title:"Visites du site",close:"Fermer",setup:"Le compteur de visites n’est pas encore configuré.",
      loading:"Chargement…",err:"Impossible de charger les statistiques pour le moment.",unauth:"Seuls les administrateurs KUBO peuvent voir ceci.",
      unique:"Visiteurs uniques",views:"Pages vues",today:"Aujourd’hui",d7:"7 derniers jours",d30:"30 derniers jours",all:"Depuis le début",
      overTime:"Visites dans le temps",days30:"30 jours",days90:"90 jours",newRet:"Nouveaux et fidèles (30 jours)",
      newV:"Nouveaux",retV:"Fidèles",byRegion:"Visites par région",byLang:"Visites par langue",byDev:"Visites par appareil",
      refs:"Sources principales",sections:"Sections les plus ouvertes",outbound:"Clics sortants",activity:"Activité (30 jours)",
      saves:"Enregistrements",searches:"Recherches",news:"Inscriptions à la newsletter",filters:"Filtres utilisés",
      topEv:"Événements les plus ouverts",topRest:"Restaurants les plus ouverts",topHot:"Hôtels les plus ouverts",
      exports:"Télécharger les profils (CSV)",exAll:"Tous les profils",exNews:"Inscrits à la newsletter",exNot:"Non inscrits",
      exOk:"Téléchargement lancé.",exFail:"Impossible de créer le CSV.",exSetup:"Le compteur de visites n’est pas encore configuré.",
      exDenied:"Seuls les administrateurs KUBO peuvent télécharger ceci.",
      col:"Nom, e-mail, région, ville, statut newsletter, date et source d’inscription, date de création. Pas de mots de passe ni d’autres secrets.",
      priv:"Compteur anonyme : pas d’IP, pas de données complètes du navigateur, pas de noms de visiteurs. Le texte de recherche n’est pas enregistré.",
      region:"Région",lang:"Langue",device:"Appareil",domain:"Domaine",section:"Section",category:"Catégorie",filter:"Filtre",item:"Nom",count:"Total",none:"Pas encore de données."},
    zh:{btn:"網站瀏覽次數",title:"網站瀏覽次數",close:"關閉",setup:"瀏覽計數器尚未設定。",
      loading:"載入中…",err:"目前無法載入瀏覽統計。",unauth:"只有 KUBO 管理員看得到這個。",
      unique:"不重複訪客",views:"瀏覽次數",today:"今天",d7:"近 7 天",d30:"近 30 天",all:"全部期間",
      overTime:"瀏覽趨勢",days30:"30 天",days90:"90 天",newRet:"新訪與回訪（30 天）",
      newV:"新訪",retV:"回訪",byRegion:"依地區",byLang:"依語言",byDev:"依裝置",
      refs:"主要來源",sections:"最常開啟的區塊",outbound:"外部點擊",activity:"活動（30 天）",
      saves:"收藏",searches:"搜尋",news:"電子報訂閱",filters:"使用的篩選",
      topEv:"最常開啟的活動",topRest:"最常開啟的餐廳",topHot:"最常開啟的飯店",
      exports:"下載個人資料（CSV）",exAll:"全部個人資料",exNews:"已訂閱電子報",exNot:"未訂閱",
      exOk:"已開始下載。",exFail:"無法建立 CSV。",exSetup:"瀏覽計數器尚未設定。",
      exDenied:"只有 KUBO 管理員可以下載。",
      col:"姓名、電子郵件、地區、城市、電子報狀態、訂閱日期與來源、建立日期。不含密碼或其他機密。",
      priv:"此計數器為匿名：不儲存 IP、完整瀏覽器資料或訪客姓名。也不儲存搜尋文字。",
      region:"地區",lang:"語言",device:"裝置",domain:"網域",section:"區塊",category:"類別",filter:"篩選",item:"名稱",count:"次數",none:"尚無資料。"}
  };
  var rpcs=[], chartRange=30, portalOpen=false;
  function lang(){
    try{
      var l=(typeof st==="object"&&st.lang)||document.documentElement.lang||"en";
      return T[l]?l:"en";
    }catch(e){return "en";}
  }
  function VT(k){var d=T[lang()]||T.en;return (d[k]!=null?d[k]:(T.en[k]!=null?T.en[k]:k));}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function isAdm(){
    try{return !!(window.kkCanEdit||(window.kkSB&&kkSB.isAdminNow&&kkSB.isAdminNow()));}catch(e){return false;}
  }
  function vid(){
    try{
      var v=localStorage.getItem("kk-vid");
      if(!v||!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(v)){
        v=(crypto&&crypto.randomUUID)?crypto.randomUUID():null;
        if(!v)return null;
        localStorage.setItem("kk-vid",v);
      }
      return v;
    }catch(e){return null;}
  }
  function device(){
    try{
      if(document.documentElement.classList.contains("kk-mob"))return "mobile";
      if(window.matchMedia&&window.matchMedia("(max-width:700px)").matches)return "mobile";
      var ua=String(navigator.userAgent||"");
      if(/Mobi|Android|iPhone|iPad|iPod/i.test(ua))return "mobile";
    }catch(e){}
    return "desktop";
  }
  function region(){try{return (typeof st==="object"&&st.r)?String(st.r):"";}catch(e){return "";}}
  function uiLang(){return lang();}
  function referrer(){
    try{
      if(!document.referrer)return "";
      var h=new URL(document.referrer).hostname.replace(/^www\./,"").toLowerCase();
      if(!h||h==="kubo.today"||h==="localhost")return "";
      if(/^[0-9.]+$/.test(h))return "";
      return h;
    }catch(e){return "";}
  }
  function sbClient(){
    try{return window.kkSB&&kkSB.client&&kkSB.client();}catch(e){return null;}
  }
  function trackRpc(name,args){rpcs.push({name:name,args:args||{},at:Date.now(),admin:isAdm()});if(rpcs.length>40)rpcs.shift();}
  function unsetErr(err){
    var m=String(err&&(err.message||err.details||err.code||err)||"").toLowerCase();
    return /could not find the function|schema cache|pgrst202|does not exist|undefined function|not find.*function|404/.test(m);
  }
  function callRpc(name,args){
    trackRpc(name,args);
    return Promise.resolve().then(function(){
      var c=sbClient();
      if(!c||!c.rpc)return {error:{message:"not set up",code:"PGRST202"},data:null};
      return c.rpc(name,args||{});
    }).catch(function(e){return {error:e,data:null};});
  }
  function logVisit(){
    try{
      var id=vid();if(!id)return;
      callRpc("log_visit",{
        p_visitor_id:id,
        p_region:region()||null,
        p_lang:uiLang()||null,
        p_device:device(),
        p_referrer_domain:referrer()||null
      });
    }catch(e){}
  }
  function logEvent(kind,category,itemId,label){
    try{
      var id=vid();if(!id)return;
      callRpc("log_visit_event",{
        p_visitor_id:id,
        p_kind:kind,
        p_category:category||null,
        p_item_id:itemId||null,
        p_label:label||null
      });
    }catch(e){}
  }

  function syncBtn(){
    var adm=isAdm();
    var nodes=document.querySelectorAll("[data-kkvisits]");
    for(var i=0;i<nodes.length;i++){
      nodes[i].hidden=!adm;
      nodes[i].textContent=VT("btn");
    }
    if(!adm)closePortal();
  }

  function closePortal(){
    portalOpen=false;
    var ov=document.getElementById("kk-visits-ov");
    if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);
  }

  function openPortal(){
    if(!isAdm())return false;
    portalOpen=true;
    closeThenOpen();
    return true;
  }
  function closeThenOpen(){
    var old=document.getElementById("kk-visits-ov");
    if(old&&old.parentNode)old.parentNode.removeChild(old);
    if(!isAdm()){portalOpen=false;return;}
    var ov=document.createElement("div");
    ov.id="kk-visits-ov";
    ov.setAttribute("role","dialog");
    ov.setAttribute("aria-modal","true");
    ov.setAttribute("aria-labelledby","kk-visits-title");
    ov.innerHTML='<div class="kk-vis-c"><div class="kk-vis-h"><h2 id="kk-visits-title">'+esc(VT("title"))+'</h2><button type="button" class="kk-vis-x" data-kkvisx aria-label="'+esc(VT("close"))+'">✕</button></div><div class="kk-vis-body">'+renderBody("setup",{totals:{}})+'</div></div>';
    document.body.appendChild(ov);
    loadAnalytics(ov);
  }

  function isUnsetData(r){
    if(!r)return true;
    var d=r.data;
    if(d==null)return true;
    if(Array.isArray(d)){
      if(!d.length)return true;
      d=d[0];
    }
    return !(d&&typeof d==="object"&&(d.totals||d.unique_all!=null||d.pageviews_all!=null));
  }

  function unwrap(r){
    var d=r&&r.data;
    if(Array.isArray(d))d=d[0];
    if(d&&d.totals)return d;
    if(d&&d.unique_all!=null)return {totals:d};
    return null;
  }

  function num(v){v=+v;return isFinite(v)?v:0;}
  function card(label,value){return '<div class="kk-vis-card"><b>'+esc(String(value))+'</b><span>'+esc(label)+'</span></div>';}
  function table(headers,rows){
    if(!rows||!rows.length)return '<p class="kk-vis-note">'+esc(VT("none"))+'</p>';
    var h='<table><thead><tr>'+headers.map(function(x){return '<th>'+esc(x)+'</th>';}).join('')+'</tr></thead><tbody>';
    rows.forEach(function(r){h+='<tr>'+r.map(function(c){return '<td>'+esc(c)+'</td>';}).join('')+'</tr>';});
    return h+'</tbody></table>';
  }
  function bars(rows,key){
    if(!rows||!rows.length)return '<p class="kk-vis-note">'+esc(VT("none"))+'</p>';
    var max=1;
    rows.forEach(function(r){var n=num(r[key]);if(n>max)max=n;});
    return '<div class="kk-vis-bars" aria-hidden="true">'+rows.map(function(r){
      var n=num(r[key]);var pct=Math.max(2,Math.round(n/max*100));
      return '<i style="height:'+pct+'%" title="'+esc((r.day||'')+' · '+n)+'"></i>';
    }).join('')+'</div>';
  }

  function renderBody(state,data){
    var tot=(data&&data.totals)||{};
    var html='';
    if(state==="setup")html+='<p class="kk-vis-note kk-vis-err" data-kkvis-setup="1">'+esc(VT("setup"))+'</p>';
    else if(state==="err")html+='<p class="kk-vis-note kk-vis-err">'+esc(VT("err"))+'</p>';
    else if(state==="unauth")html+='<p class="kk-vis-note kk-vis-err">'+esc(VT("unauth"))+'</p>';
    html+='<div class="kk-vis-grid">'+
      card(VT("unique")+' · '+VT("today"),num(tot.unique_today))+
      card(VT("views")+' · '+VT("today"),num(tot.pageviews_today))+
      card(VT("unique")+' · '+VT("d7"),num(tot.unique_7d))+
      card(VT("views")+' · '+VT("d7"),num(tot.pageviews_7d))+
      card(VT("unique")+' · '+VT("d30"),num(tot.unique_30d))+
      card(VT("views")+' · '+VT("d30"),num(tot.pageviews_30d))+
      card(VT("unique")+' · '+VT("all"),num(tot.unique_all))+
      card(VT("views")+' · '+VT("all"),num(tot.pageviews_all))+
      '</div>';
    var daily=chartRange===90?(data&&data.daily_90)||[]:(data&&data.daily_30)||[];
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("overTime"))+'</h3><div class="kk-vis-tog">'+
      '<button type="button" data-kkvisrange="30" aria-pressed="'+(chartRange===30?'true':'false')+'">'+esc(VT("days30"))+'</button>'+
      '<button type="button" data-kkvisrange="90" aria-pressed="'+(chartRange===90?'true':'false')+'">'+esc(VT("days90"))+'</button></div>'+
      bars(daily,"unique_visitors")+'</section>';
    var nv=(data&&data.new_vs_returning)||{};
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("newRet"))+'</h3><div class="kk-vis-grid">'+
      card(VT("newV"),num(nv.new))+card(VT("retV"),num(nv.returning))+'</div></section>';
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("byRegion"))+'</h3>'+table([VT("region"),VT("unique"),VT("views")],((data&&data.by_region)||[]).map(function(r){return [r.region,num(r.unique_visitors),num(r.pageviews)];}))+'</section>';
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("byLang"))+'</h3>'+table([VT("lang"),VT("unique"),VT("views")],((data&&data.by_lang)||[]).map(function(r){return [r.lang,num(r.unique_visitors),num(r.pageviews)];}))+'</section>';
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("byDev"))+'</h3>'+table([VT("device"),VT("unique"),VT("views")],((data&&data.by_device)||[]).map(function(r){return [r.device,num(r.unique_visitors),num(r.pageviews)];}))+'</section>';
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("refs"))+'</h3>'+table([VT("domain"),VT("unique"),VT("views")],((data&&data.referrers)||[]).map(function(r){return [r.domain,num(r.unique_visitors),num(r.pageviews)];}))+'</section>';
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("sections"))+'</h3>'+table([VT("section"),VT("count")],((data&&data.sections)||[]).map(function(r){return [r.category,num(r.n)];}))+'</section>';
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("outbound"))+'</h3>'+table([VT("category"),VT("count")],((data&&data.outbound)||[]).map(function(r){return [r.category,num(r.n)];}))+'</section>';
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("activity"))+'</h3><div class="kk-vis-grid">'+
      card(VT("saves"),num(data&&data.saves))+card(VT("searches"),num(data&&data.searches))+card(VT("news"),num(data&&data.newsletter_signups))+
      '</div></section>';
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("filters"))+'</h3>'+table([VT("filter"),VT("item"),VT("count")],((data&&data.filters)||[]).map(function(r){return [r.category,r.value,num(r.n)];}))+'</section>';
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("topEv"))+'</h3>'+table([VT("item"),VT("count")],((data&&data.top_events)||[]).map(function(r){return [r.label||r.item_id,num(r.n)];}))+'</section>';
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("topRest"))+'</h3>'+table([VT("item"),VT("count")],((data&&data.top_restaurants)||[]).map(function(r){return [r.label||r.item_id,num(r.n)];}))+'</section>';
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("topHot"))+'</h3>'+table([VT("item"),VT("count")],((data&&data.top_hotels)||[]).map(function(r){return [r.label||r.item_id,num(r.n)];}))+'</section>';
    html+='<section class="kk-vis-sec"><h3>'+esc(VT("exports"))+'</h3><p class="kk-vis-note">'+esc(VT("col"))+'</p><div class="kk-vis-exports">'+
      '<button type="button" data-kkviscsv="all">'+esc(VT("exAll"))+'</button>'+
      '<button type="button" data-kkviscsv="newsletter">'+esc(VT("exNews"))+'</button>'+
      '<button type="button" data-kkviscsv="not_newsletter">'+esc(VT("exNot"))+'</button></div><p class="kk-vis-foot" data-kkviscsvmsg></p></section>';
    html+='<p class="kk-vis-foot">'+esc(VT("priv"))+'</p>';
    return html;
  }

  function loadAnalytics(ov){
    if(!isAdm()){closePortal();return;}
    callRpc("get_visit_analytics",{}).then(function(r){
      if(!portalOpen||!ov.isConnected)return;
      if(!isAdm()){closePortal();return;}
      var body=ov.querySelector(".kk-vis-body");if(!body)return;
      var err=r&&r.error;
      var state="ok", data=null;
      if(err&&/not authorized|42501|permission denied/i.test(String(err.message||err.code||"")))state="unauth";
      else if(!r||unsetErr(err)||(!err&&isUnsetData(r))){
        state="setup";
        data=unwrap(r)||{totals:{}};
      }else if(err){state="err";data=unwrap(r)||{totals:{}};}
      else data=unwrap(r)||{totals:{}};
      body.innerHTML=renderBody(state,data);
    });
  }

  function csvVal(v){
    if(v==null||v==="")return "";
    var s=String(v);
    if(/[",\n\r]/.test(s))return '"'+s.replace(/"/g,'""')+'"';
    return s;
  }
  function toCsv(rows){
    var cols=["name","email","region","home_city","newsletter_status","newsletter_opted_at","newsletter_source","created_at"];
    var map={name:"display_name",email:"email",region:"region",home_city:"home_city",newsletter_status:"newsletter_status",newsletter_opted_at:"newsletter_opted_at",newsletter_source:"newsletter_source",created_at:"created_at"};
    var lines=[cols.join(",")];
    (rows||[]).forEach(function(r){
      lines.push(cols.map(function(c){return csvVal(r[map[c]]);}).join(","));
    });
    return lines.join("\n");
  }
  function saveCsv(filename,text){
    try{
      if(window.kkSB&&kkSB.downloads&&kkSB.downloads.save){
        return Promise.resolve(kkSB.downloads.save({filename:filename,data:text,mime:"text/csv;charset=utf-8"}));
      }
    }catch(e){}
    try{
      var blob=new Blob([text],{type:"text/csv;charset=utf-8"});
      var u=URL.createObjectURL(blob);
      var a=document.createElement("a");a.href=u;a.download=filename;a.rel="noopener";
      document.body.appendChild(a);a.click();
      setTimeout(function(){try{a.remove();URL.revokeObjectURL(u);}catch(e){}},500);
      return Promise.resolve(true);
    }catch(e){return Promise.reject(e);}
  }
  function setCsvMsg(text,isErr){
    var el=document.querySelector("#kk-visits-ov [data-kkviscsvmsg]");
    if(el){el.textContent=text||"";el.className="kk-vis-foot"+(isErr?" kk-vis-err":"");}
  }

  function exportProfiles(filter){
    if(!isAdm()){
      setCsvMsg(VT("exDenied"),true);
      return Promise.resolve({ok:false,reason:"not_admin"});
    }
    var f=filter||"all";
    if(f!=="all"&&f!=="newsletter"&&f!=="not_newsletter")f="all";
    return callRpc("admin_export_profiles",{p_filter:f}).then(function(r){
      if(!isAdm())return {ok:false,reason:"not_admin"};
      if(r&&r.error){
        if(unsetErr(r.error)){setCsvMsg(VT("exSetup"),true);return {ok:false,reason:"not_setup"};}
        if(/not authorized|42501|permission denied/i.test(String(r.error.message||r.error.code||""))){setCsvMsg(VT("exDenied"),true);return {ok:false,reason:"denied"};}
        setCsvMsg(VT("exFail"),true);return {ok:false,reason:"error"};
      }
      var rows=r&&r.data;
      if(!Array.isArray(rows)){
        setCsvMsg(VT("exSetup"),true);return {ok:false,reason:"not_setup"};
      }
      var names={all:"kubo-profiles-all.csv",newsletter:"kubo-profiles-newsletter.csv",not_newsletter:"kubo-profiles-not-newsletter.csv"};
      return saveCsv(names[f]||"kubo-profiles.csv",toCsv(rows)).then(function(){setCsvMsg(VT("exOk"),false);return {ok:true,count:rows.length};})
        .catch(function(){setCsvMsg(VT("exFail"),true);return {ok:false,reason:"save"};});
    });
  }

  function outboundCat(href,el){
    var u="";try{u=new URL(href,location.href).hostname.replace(/^www\./,"").toLowerCase();}catch(e){return null;}
    if(!u||u==="kubo.today")return null;
    if(/ticketmaster|livenation|fever\.|eventbrite|axs\.|dice\.fm|seetickets|ticketswap|residentadvisor/.test(u))return "tickets";
    if(/opentable|doordash|ubereats|uber\.com|grubhub|resy\.com/.test(u))return "food";
    if(/agoda|hotels\.com|expedia|booking\.com|hostelworld|priceline|vrbo|marriott|hilton|hyatt|tripadvisor/.test(u))return "booking";
    if(/getyourguide|viator|klook|skyscanner|kayak|rentalcars|discovercars|airalo|holafly|jrpass|japan-rail|worldnomads/.test(u))return "affiliate";
    var tx=((el&&el.textContent)||"")+(el&&el.getAttribute&&el.getAttribute("aria-label")||"");
    if(/ticket|entradas|ingresso|bigliett|チケット|bilhete/i.test(tx))return "tickets";
    if(/book|reserve|reservar|予約|hôtel|hotel/i.test(tx))return "booking";
    if(el&&el.closest&&(el.closest(".kk-fbook")||el.closest("[data-kkaff],.kk-aff"))){
      if(el.closest("[data-kkstay],.kk-fbook")&&/book/i.test(tx+" booking"))return "booking";
      return "affiliate";
    }
    if(el&&el.target==="_blank"&&/^https?:/i.test(href))return "other";
    return null;
  }

  var lastFilter={}, lastSection={}, searchT=null, lastSearch=0;
  function logSection(name){
    var now=Date.now();
    if(lastSection[name]&&now-lastSection[name]<1500)return;
    lastSection[name]=now;
    logEvent("section_open",name,null,null);
  }
  function logFilter(cat,val){
    var key=cat+"|"+val, now=Date.now();
    if(lastFilter[key]&&now-lastFilter[key]<800)return;
    lastFilter[key]=now;
    logEvent("filter",cat,String(val||"").slice(0,64),null);
  }

  function onClick(e){
    var t=e.target;
    if(!t||!t.closest)return;
    if(t.closest("[data-kkvisx]")||(t.id==="kk-visits-ov"&&t===e.target)){
      e.preventDefault();closePortal();return;
    }
    var range=t.closest("[data-kkvisrange]");
    if(range){
      if(!isAdm())return;
      chartRange=+range.getAttribute("data-kkvisrange")===90?90:30;
      var ov=document.getElementById("kk-visits-ov");
      if(ov)loadAnalytics(ov);
      return;
    }
    var csv=t.closest("[data-kkviscsv]");
    if(csv){
      e.preventDefault();
      exportProfiles(csv.getAttribute("data-kkviscsv"));
      return;
    }
    if(t.closest("[data-kkvisits]")){
      e.preventDefault();e.stopPropagation();
      openPortal();
      return;
    }
    if(t.closest("#kk-visits-ov"))return;

    if(t.closest("[data-kkeatsbtn]"))logSection("eats");
    else if(t.closest("[data-kkstaysbtn]"))logSection("stays");
    else if(t.closest("[data-kqopenpanel],.kq-tool"))logSection("korner");
    else if(t.closest("#roundBtn"))logSection("roundup");
    else if(t.closest(".tabs [data-r],#ptAdult,.adult-tab")&&!t.closest("[data-kkeatsbtn],[data-kkstaysbtn]"))logSection("events");

    var sv=t.closest("[data-save]");
    if(sv){
      logEvent("save","event",sv.getAttribute("data-save")||"",null);
    }
    var food=t.closest("[data-kkfood]");
    if(food){
      var fn=food.getAttribute("data-kkfood")||"";
      logEvent("item_open","restaurant",fn,fn);
    }
    var stay=t.closest("[data-kkstay]");
    if(stay){
      var sn=stay.getAttribute("data-kkstay")||"";
      logEvent("item_open","hotel",sn,sn.split("|")[0]||sn);
    }
    var art=t.closest("article.ev");
    if(art&&!sv){
      var sid=art.querySelector("[data-save]");
      var title=(art.querySelector("h3.title")&&art.querySelector("h3.title").textContent)||"";
      logEvent("item_open","event",sid&&sid.getAttribute("data-save")||"",title.slice(0,200));
    }
    if(t.closest("[data-kknewsbtn],.kk-news"))logEvent("newsletter_signup","newsletter",null,null);

    if(t.closest("#when")){
      var w=t.closest("[data-v],.chip,button");
      logFilter("when",(w&&(w.getAttribute("data-v")||w.dataset&&w.dataset.v))||(w&&w.textContent||"").trim().slice(0,40));
    }else if(t.closest("#areas")){
      var a=t.closest("[data-v],.chip,button");
      logFilter("area",(a&&(a.getAttribute("data-v")||a.textContent)||"").trim().slice(0,40));
    }else if(t.closest("#cats")){
      var c=t.closest("[data-v],.chip,button");
      logFilter("type",(c&&(c.getAttribute("data-v")||c.textContent)||"").trim().slice(0,40));
    }else if(t.closest("#genres,#genreRow")){
      var g=t.closest("[data-v],.chip,button");
      logFilter("genre",(g&&(g.getAttribute("data-v")||g.textContent)||"").trim().slice(0,40));
    }else if(t.closest("#entry")){
      var en=t.closest("[data-v],button");
      logFilter("entry",en&&en.getAttribute("data-v")||"");
    }else if(t.closest("#group")){
      var gr=t.closest("[data-v],button");
      logFilter("group",gr&&gr.getAttribute("data-v")||"");
    }else if(t.closest("[data-r]")){
      var rg=t.closest("[data-r]");
      logFilter("region",rg.getAttribute("data-r")||"");
    }

    var link=t.closest("a[href]");
    if(link){
      var cat=outboundCat(link.getAttribute("href")||"",link);
      if(cat)logEvent("outbound_click",cat,null,null);
    }
  }

  function onKey(e){
    if(e.key==="Escape"&&portalOpen)closePortal();
  }
  function onSearch(){
    clearTimeout(searchT);
    searchT=setTimeout(function(){
      var q=document.getElementById("q");
      if(!q)return;
      var v=String(q.value||"").trim();
      if(!v)return;
      var now=Date.now();
      if(now-lastSearch<1500)return;
      lastSearch=now;
      logEvent("search","search",null,null);
    },800);
  }

  function init(){
    document.addEventListener("click",onClick,true);
    document.addEventListener("keydown",onKey,true);
    var q=document.getElementById("q");
    if(q){q.addEventListener("input",onSearch);q.addEventListener("change",onSearch);}
    syncBtn();
    if(window.kkSB&&kkSB.on)kkSB.on(function(){syncBtn();});
    setTimeout(syncBtn,800);
    setTimeout(syncBtn,2500);
    setTimeout(logVisit,0);
    document.addEventListener("click",function(e){
      var t=e.target&&e.target.closest&&e.target.closest("[data-lang]");
      if(t)setTimeout(function(){syncBtn();if(portalOpen){var ov=document.getElementById("kk-visits-ov");if(ov){var title=ov.querySelector("#kk-visits-title");if(title)title.textContent=VT("title");}}},80);
    },true);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
  else init();

  window.kkVisits={
    sync:syncBtn,open:openPortal,close:closePortal,exportProfiles:exportProfiles,
    isAdmin:isAdm,relabel:syncBtn,rpcs:function(){return rpcs.slice();},vt:VT,lang:lang
  };
})();

