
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
      refs:"Orígenes más frecuentes",sections:"Secciones más abiertas",outbound:"Clics de salida más frecuentes",activity:"Actividad (30 días)",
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
      unique:"Visitatori unici",views:"Pagine viste",today:"Oggi",d7:"Ultimi 7 giorni",d30:"Ultimi 30 giorni",all:"Da sempre",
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
      unique:"Unieke bezoekers",views:"Paginaweergaven",today:"Vandaag",d7:"Laatste 7 dagen",d30:"Laatste 30 dagen",all:"Totaal",
      overTime:"Bezoeken in de tijd",days30:"30 dagen",days90:"90 dagen",newRet:"Nieuw vs. terugkerend (30 dagen)",
      newV:"Nieuw",retV:"Terugkerend",byRegion:"Bezoeken per regio",byLang:"Bezoeken per taal",byDev:"Bezoeken per apparaat",
      refs:"Belangrijkste verwijzers",sections:"Meest geopende onderdelen",outbound:"Uitgaande klikken",activity:"Activiteit (30 dagen)",
      saves:"Bewaard",searches:"Zoekopdrachten",news:"Aanmeldingen voor de nieuwsbrief",filters:"Gebruikte filters",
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
      col:"Name, E-Mail, Region, Heimatstadt, Newsletter-Status, Anmeldedatum, Quelle und Erstelldatum. Keine Passwörter oder andere Geheimnisse.",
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
  ,"th":{"btn":"การเข้าชมเว็บไซต์","title":"การเข้าชมเว็บไซต์","close":"ปิด","setup":"ยังไม่ได้ตั้งค่าตัวนับการเข้าชม","loading":"กำลังโหลด…","err":"โหลดสถิติการเข้าชมไม่ได้ในขณะนี้","unauth":"เฉพาะแอดมิน KUBO เท่านั้นที่ดูได้","unique":"ผู้เข้าชมที่ไม่ซ้ำ","views":"การดูหน้าเว็บ","today":"วันนี้","d7":"7 วันที่ผ่านมา","d30":"30 วันที่ผ่านมา","all":"ทั้งหมด","overTime":"การเข้าชมตามช่วงเวลา","days30":"30 วัน","days90":"90 วัน","newRet":"ใหม่ vs กลับมา (30 วัน)","newV":"ใหม่","retV":"กลับมา","byRegion":"การเข้าชมตามภูมิภาค","byLang":"การเข้าชมตามภาษา","byDev":"การเข้าชมตามอุปกรณ์","refs":"แหล่งอ้างอิงยอดนิยม","sections":"ส่วนที่เปิดมากที่สุด","outbound":"ลิงก์ออกที่คลิกมากที่สุด","activity":"กิจกรรม (30 วัน)","saves":"การบันทึก","searches":"การค้นหา","news":"การสมัครจดหมายข่าว","filters":"ตัวกรองที่ใช้","topEv":"อีเวนต์ที่เปิดมากที่สุด","topRest":"ร้านอาหารที่เปิดมากที่สุด","topHot":"โรงแรมที่เปิดมากที่สุด","exports":"ดาวน์โหลดโปรไฟล์ (CSV)","exAll":"โปรไฟล์ทั้งหมด","exNews":"ผู้สมัครรับจดหมายข่าว","exNot":"ไม่ได้สมัคร","exOk":"เริ่มดาวน์โหลดแล้ว","exFail":"สร้างไฟล์ CSV นั้นไม่ได้","exSetup":"ยังไม่ได้ตั้งค่าตัวนับการเข้าชม","exDenied":"เฉพาะแอดมิน KUBO เท่านั้นที่ดาวน์โหลดได้","col":"ชื่อ อีเมล ภูมิภาค เมืองที่อยู่ สถานะจดหมายข่าว วันที่สมัคร แหล่งที่มา และวันที่สร้าง ไม่มีรหัสผ่านหรือข้อมูลลับอื่นๆ","priv":"ตัวนับนี้ไม่ระบุตัวตน: ไม่เก็บที่อยู่ IP ไม่เก็บข้อมูลเบราว์เซอร์แบบเต็ม และไม่เก็บชื่อผู้เข้าชม ไม่มีการเก็บข้อความที่ค้นหา","region":"ภูมิภาค","lang":"ภาษา","device":"อุปกรณ์","domain":"โดเมน","section":"ส่วน","category":"หมวดหมู่","filter":"ตัวกรอง","item":"ชื่อ","count":"จำนวน","none":"ยังไม่มีข้อมูล"},"vi":{"btn":"Lượt truy cập","title":"Lượt truy cập","close":"Đóng","setup":"Bộ đếm lượt truy cập chưa được thiết lập.","loading":"Đang tải…","err":"Hiện không tải được thống kê truy cập.","unauth":"Chỉ quản trị viên KUBO mới xem được mục này.","unique":"Khách truy cập (không trùng lặp)","views":"Lượt xem trang","today":"Hôm nay","d7":"7 ngày qua","d30":"30 ngày qua","all":"Mọi thời gian","overTime":"Lượt truy cập theo thời gian","days30":"30 ngày","days90":"90 ngày","newRet":"Mới và quay lại (30 ngày)","newV":"Mới","retV":"Quay lại","byRegion":"Lượt truy cập theo khu vực","byLang":"Lượt truy cập theo ngôn ngữ","byDev":"Lượt truy cập theo thiết bị","refs":"Nguồn giới thiệu hàng đầu","sections":"Mục được mở nhiều nhất","outbound":"Lượt nhấp ra ngoài hàng đầu","activity":"Hoạt động (30 ngày)","saves":"Lượt lưu","searches":"Lượt tìm kiếm","news":"Lượt đăng ký bản tin","filters":"Bộ lọc đã dùng","topEv":"Sự kiện được mở nhiều nhất","topRest":"Nhà hàng được mở nhiều nhất","topHot":"Khách sạn được mở nhiều nhất","exports":"Tải hồ sơ (CSV)","exAll":"Tất cả hồ sơ","exNews":"Người đăng ký bản tin","exNot":"Chưa đăng ký","exOk":"Đã bắt đầu tải xuống.","exFail":"Không tạo được tệp CSV đó.","exSetup":"Bộ đếm lượt truy cập chưa được thiết lập.","exDenied":"Chỉ quản trị viên KUBO mới tải được mục này.","col":"Tên, email, khu vực, thành phố sinh sống, trạng thái bản tin, ngày đồng ý, nguồn và ngày tạo. Không có mật khẩu hay thông tin bí mật nào khác.","priv":"Bộ đếm này ẩn danh: không có địa chỉ IP, không có thông tin trình duyệt đầy đủ và không có tên khách truy cập. Nội dung tìm kiếm không được lưu.","region":"Khu vực","lang":"Ngôn ngữ","device":"Thiết bị","domain":"Tên miền","section":"Mục","category":"Danh mục","filter":"Bộ lọc","item":"Tên","count":"Số lượng","none":"Chưa có gì ở đây."},"id":{"btn":"Kunjungan situs","title":"Kunjungan situs","close":"Tutup","setup":"Penghitung kunjungan belum disiapkan.","loading":"Memuat…","err":"Statistik kunjungan tidak bisa dimuat sekarang.","unauth":"Hanya admin KUBO yang bisa melihat ini.","unique":"Pengunjung unik","views":"Tayangan halaman","today":"Hari ini","d7":"7 hari terakhir","d30":"30 hari terakhir","all":"Sepanjang waktu","overTime":"Kunjungan dari waktu ke waktu","days30":"30 hari","days90":"90 hari","newRet":"Baru vs kembali (30 hari)","newV":"Baru","retV":"Kembali","byRegion":"Kunjungan per wilayah","byLang":"Kunjungan per bahasa","byDev":"Kunjungan per perangkat","refs":"Perujuk teratas","sections":"Bagian yang paling sering dibuka","outbound":"Klik keluar teratas","activity":"Aktivitas (30 hari)","saves":"Disimpan","searches":"Pencarian","news":"Pendaftaran newsletter","filters":"Filter yang dipakai","topEv":"Acara yang paling sering dibuka","topRest":"Restoran yang paling sering dibuka","topHot":"Hotel yang paling sering dibuka","exports":"Unduh profil (CSV)","exAll":"Semua profil","exNews":"Pelanggan newsletter","exNot":"Tidak berlangganan","exOk":"Unduhan dimulai.","exFail":"CSV itu tidak bisa dibuat.","exSetup":"Penghitung kunjungan belum disiapkan.","exDenied":"Hanya admin KUBO yang bisa mengunduh ini.","col":"Nama, email, wilayah, kota asal, status newsletter, tanggal opt-in, sumber, dan tanggal dibuat. Tanpa kata sandi atau data rahasia lain.","priv":"Penghitung ini anonim: tanpa alamat IP, tanpa info browser lengkap, dan tanpa nama pengunjung. Teks pencarian tidak disimpan.","region":"Wilayah","lang":"Bahasa","device":"Perangkat","domain":"Domain","section":"Bagian","category":"Kategori","filter":"Filter","item":"Nama","count":"Jumlah","none":"Belum ada apa-apa di sini."},"ca":{"btn":"Visites al web","title":"Visites al web","close":"Tanca","setup":"El comptador de visites encara no està configurat.","loading":"Carregant…","err":"Ara mateix no s’han pogut carregar les estadístiques de visites.","unauth":"Només els administradors de KUBO poden veure això.","unique":"Visitants únics","views":"Pàgines vistes","today":"Avui","d7":"Últims 7 dies","d30":"Últims 30 dies","all":"Des de sempre","overTime":"Visites al llarg del temps","days30":"30 dies","days90":"90 dies","newRet":"Nous vs recurrents (30 dies)","newV":"Nous","retV":"Recurrents","byRegion":"Visites per regió","byLang":"Visites per idioma","byDev":"Visites per dispositiu","refs":"Principals orígens","sections":"Seccions més obertes","outbound":"Clics de sortida principals","activity":"Activitat (30 dies)","saves":"Desats","searches":"Cerques","news":"Subscripcions al butlletí","filters":"Filtres utilitzats","topEv":"Esdeveniments més oberts","topRest":"Restaurants més oberts","topHot":"Hotels més oberts","exports":"Baixa els perfils (CSV)","exAll":"Tots els perfils","exNews":"Subscriptors del butlletí","exNot":"No subscrits","exOk":"Baixada iniciada.","exFail":"No s’ha pogut generar el CSV.","exSetup":"El comptador de visites encara no està configurat.","exDenied":"Només els administradors de KUBO poden baixar això.","col":"Nom, correu, regió, ciutat de residència, estat del butlletí, data d’alta, origen i data de creació. Sense contrasenyes ni altres secrets.","priv":"Aquest comptador és anònim: sense adreces IP, sense dades completes del navegador i sense noms de visitants. El text de les cerques no es desa.","region":"Regió","lang":"Idioma","device":"Dispositiu","domain":"Domini","section":"Secció","category":"Categoria","filter":"Filtre","item":"Nom","count":"Nombre","none":"Encara no hi ha res."},"af":{"btn":"Webwerfbesoeke","title":"Webwerfbesoeke","close":"Maak toe","setup":"Die besoekteller is nog nie opgestel nie.","loading":"Laai…","err":"Kon nie nou besoekstatistiek laai nie.","unauth":"Slegs KUBO-admins kan dit sien.","unique":"Unieke besoekers","views":"Bladsybesigtigings","today":"Vandag","d7":"Laaste 7 dae","d30":"Laaste 30 dae","all":"Sedert begin","overTime":"Besoeke oor tyd","days30":"30 dae","days90":"90 dae","newRet":"Nuut teenoor terugkerend (30 dae)","newV":"Nuut","retV":"Terugkerend","byRegion":"Besoeke per streek","byLang":"Besoeke per taal","byDev":"Besoeke per toestel","refs":"Top-verwysers","sections":"Mees oopgemaakte afdelings","outbound":"Meeste uitgaande klieke","activity":"Aktiwiteit (30 dae)","saves":"Gestoorde items","searches":"Soektogte","news":"Nuusbrief-inskrywings","filters":"Filters gebruik","topEv":"Mees oopgemaakte geleenthede","topRest":"Mees oopgemaakte restaurante","topHot":"Mees oopgemaakte hotelle","exports":"Laai profiele af (CSV)","exAll":"Alle profiele","exNews":"Nuusbriefintekenaars","exNot":"Nie ingeteken nie","exOk":"Aflaai het begin.","exFail":"Kon nie daardie CSV saamstel nie.","exSetup":"Die besoekteller is nog nie opgestel nie.","exDenied":"Slegs KUBO-admins kan dit aflaai.","col":"Naam, e-pos, streek, tuisstad, nuusbriefstatus, intekendatum, bron en skeppingsdatum. Geen wagwoorde of ander geheime nie.","priv":"Hierdie teller is anoniem: geen IP-adresse, geen volledige blaaierinligting en geen name van besoekers nie. Soekteks word nie gestoor nie.","region":"Streek","lang":"Taal","device":"Toestel","domain":"Domein","section":"Afdeling","category":"Kategorie","filter":"Filter","item":"Naam","count":"Aantal","none":"Nog niks hier nie."},"zu":{"btn":"Ukuvakashelwa kwesayithi","title":"Ukuvakashelwa kwesayithi","close":"Vala","setup":"Isibali sokuvakasha asikasethwa.","loading":"Iyalayisha…","err":"Ayikwazanga ukulayisha izibalo zokuvakasha okwamanje.","unauth":"Abaphathi be-KUBO kuphela abangakubona lokhu.","unique":"Izivakashi ezihlukile","views":"Ukubukwa kwamakhasi","today":"Namuhla","d7":"Izinsuku ezi-7 ezedlule","d30":"Izinsuku ezingu-30 ezedlule","all":"Sonke isikhathi","overTime":"Ukuvakasha ngokuhamba kwesikhathi","days30":"Izinsuku ezingu-30","days90":"Izinsuku ezingu-90","newRet":"Abasha nababuyayo (izinsuku ezingu-30)","newV":"Abasha","retV":"Ababuyayo","byRegion":"Ukuvakasha ngesifunda","byLang":"Ukuvakasha ngolimi","byDev":"Ukuvakasha ngedivayisi","refs":"Abathumeli abaphezulu","sections":"Izigaba ezivulwe kakhulu","outbound":"Ukuchofoza kwangaphandle okuphezulu","activity":"Umsebenzi (izinsuku ezingu-30)","saves":"Okulondoloziwe","searches":"Ukusesha","news":"Ababhalisele incwadi yezindaba","filters":"Izihlungi ezisetshenzisiwe","topEv":"Imicimbi evulwe kakhulu","topRest":"Amarestshurenti avulwe kakhulu","topHot":"Amahhotela avulwe kakhulu","exports":"Landa amaphrofayela (CSV)","exAll":"Wonke amaphrofayela","exNews":"Ababhalisele incwadi yezindaba","exNot":"Abangabhalisile","exOk":"Ukulanda kuqalile.","exFail":"Ayikwazanga ukwakha leyo CSV.","exSetup":"Isibali sokuvakasha asikasethwa.","exDenied":"Abaphathi be-KUBO kuphela abangakulanda lokhu.","col":"Igama, i-imeyili, isifunda, idolobha lasekhaya, isimo sencwadi yezindaba, usuku lokubhalisa, umthombo, nosuku lokwakhiwa. Awekho amaphasiwedi noma ezinye izimfihlo.","priv":"Lesi sibali asidaluli muntu: awekho amakheli e-IP, ayikho imininingwane egcwele yebhrawuza, futhi awekho amagama ezivakashi. Umbhalo wosesho awugcinwa.","region":"Isifunda","lang":"Ulimi","device":"Idivayisi","domain":"Isizinda","section":"Isigaba","category":"Isigaba","filter":"Isihlungi","item":"Igama","count":"Inani","none":"Akukho lutho lapha okwamanje."},"mi":{"btn":"Toronga pae","title":"Toronga pae","close":"Kati","setup":"Kāore anō te kaitatau toronga kia whakaritea.","loading":"E uta ana…","err":"Kāore i taea te uta i ngā tatauranga toronga i tēnei wā.","unauth":"Mā ngā kaiwhakahaere KUBO anake tēnei e kite.","unique":"Manuhiri ahurei","views":"Tirohanga whārangi","today":"Tēnei rā","d7":"7 rā kua hipa","d30":"30 rā kua hipa","all":"Mai i te tīmatanga","overTime":"Ngā toronga i roto i te wā","days30":"30 rā","days90":"90 rā","newRet":"Hōu, hoki mai rānei (30 rā)","newV":"Hōu","retV":"Hoki mai","byRegion":"Toronga mā te rohe","byLang":"Toronga mā te reo","byDev":"Toronga mā te pūrere","refs":"Ngā kaituku matua","sections":"Ngā wāhanga i huakina nuitia","outbound":"Ngā pāwhiri ki waho matua","activity":"Ngohe (30 rā)","saves":"Tiaki","searches":"Rapunga","news":"Rēhitatanga pānui","filters":"Ngā tātari i whakamahia","topEv":"Ngā takahanga i huakina nuitia","topRest":"Ngā wharekai i huakina nuitia","topHot":"Ngā hōtēra i huakina nuitia","exports":"Tikiake kōtaha (CSV)","exAll":"Ngā kōtaha katoa","exNews":"Kaiohauru pānui","exNot":"Kāore i ohauru","exOk":"Kua tīmata te tikiake.","exFail":"Kāore i taea te hanga i taua CSV.","exSetup":"Kāore anō te kaitatau toronga kia whakaritea.","exDenied":"Mā ngā kaiwhakahaere KUBO anake tēnei e tikiake.","col":"Ingoa, īmēra, rohe, tāone kāinga, tūnga pānui, rā whakaae, pūtake me te rā i hangaia. Kāore he kupuhipa, he muna kē atu rānei.","priv":"He ingoa-kore tēnei kaitatau: kāore he wāhitau IP, kāore he mōhiohio pūtirotiro katoa, kāore he ingoa manuhiri. Kāore e tiakina ngā kupu rapu.","region":"Rohe","lang":"Reo","device":"Pūrere","domain":"Rohe ipurangi","section":"Wāhanga","category":"Kāwai","filter":"Tātari","item":"Ingoa","count":"Tatau","none":"Kāore anō he mea i konei."},"fj":{"btn":"Sikovi ni mataveilawa","title":"Sikovi ni mataveilawa","close":"Sogota","setup":"Na wilika ni sikovi e se sega ni vakarautaki.","loading":"Vakacurumi tiko…","err":"A sega ni rawa ni vakacurumi na iwiliwili ni sikovi ena gauna oqo.","unauth":"Na iliuliu ga ni KUBO e rawa ni ra raica oqo.","unique":"Vulagi duidui","views":"Raici ni tabana","today":"Nikua","d7":"7 na siga sa oti","d30":"30 na siga sa oti","all":"Gauna kece","overTime":"Sikovi ena gauna","days30":"30 na siga","days90":"90 na siga","newRet":"Vou se lesu mai (30 na siga)","newV":"Vou","retV":"Lesu mai","byRegion":"Sikovi ena yasana","byLang":"Sikovi ena vosa","byDev":"Sikovi ena iyaya","refs":"Isema e levu duadua na vulagi mai kina","sections":"Tabana e dolavi vakalevu duadua","outbound":"Tabaki e levu duadua ki tuba","activity":"Cakacaka (30 na siga)","saves":"Maroroi","searches":"Vakasaqara","news":"Curu ena niusileta","filters":"Ivakasivi e vakayagataki","topEv":"Soqo e dolavi vakalevu duadua","topRest":"Valenikana e dolavi vakalevu duadua","topHot":"Otela e dolavi vakalevu duadua","exports":"Lavetaka na parofaili (CSV)","exAll":"Parofaili kece","exNews":"Ko ira e curu ena niusileta","exNot":"Sega ni curu","exOk":"Sa tekivu na lavetaki.","exFail":"A sega ni rawa ni caka na CSV oya.","exSetup":"Na wilika ni sikovi e se sega ni vakarautaki.","exDenied":"Na iliuliu ga ni KUBO e rawa ni ra lavetaka oqo.","col":"Yaca, imeli, yasana, koro ni vale, tuvaki ni niusileta, siga ni curu, vu, kei na siga ni bulia. E sega ni dua na password se ka vuni tale eso.","priv":"Na wilika oqo e sega ni kilai kina na yaca: sega na itikotiko ni IP, sega na itukutuku taucoko ni browser, sega na yaca ni vulagi. E sega ni maroroi na vosa ni vakasaqara.","region":"Yasana","lang":"Vosa","device":"Iyaya","domain":"Domain","section":"Tabana","category":"Mataqali","filter":"Ivakasivi","item":"Yaca","count":"Iwiliwili","none":"E se sega ni dua na ka eke."},"sm":{"btn":"Asiasiga i le upega","title":"Asiasiga i le upega","close":"Tapuni","setup":"E leʻi faʻatūina le faitau asiasiga.","loading":"O loʻo utaina…","err":"E lē mafai ona utaina fuainumera o asiasiga i le taimi nei.","unauth":"Naʻo pule o KUBO e mafai ona vaʻai i lenei.","unique":"Tagata asiasi eseese","views":"Vaʻaiga o itulau","today":"Aso nei","d7":"7 aso talu ai","d30":"30 aso talu ai","all":"Taimi uma","overTime":"Asiasiga i le aluga o taimi","days30":"30 aso","days90":"90 aso","newRet":"Fou ma toe foʻi mai (30 aso)","newV":"Fou","retV":"Toe foʻi mai","byRegion":"Asiasiga i itulagi","byLang":"Asiasiga i gagana","byDev":"Asiasiga i masini","refs":"Puna sili o asiasiga","sections":"Vaega e sili ona tatala","outbound":"Kiliki i fafo e sili ona tele","activity":"Gaioiga (30 aso)","saves":"Teuga","searches":"Suʻesuʻega","news":"Saini mo le tusi talafou","filters":"Filifiliga na faʻaaogā","topEv":"Faʻamoemoe e sili ona tatala","topRest":"Faleʻaiga e sili ona tatala","topHot":"Faletalimālō e sili ona tatala","exports":"Laʻu mai polofaila (CSV)","exAll":"Polofaila uma","exNews":"Tagata ua saini i le tusi talafou","exNot":"E leʻi saini","exOk":"Ua amata le laʻu mai.","exFail":"E lē mafai ona fau lena CSV.","exSetup":"E leʻi faʻatūina le faitau asiasiga.","exDenied":"Naʻo pule o KUBO e mafai ona laʻu mai lenei.","col":"Igoa, imeli, itulagi, taulaga e nofo ai, tulaga i le tusi talafou, aso na ioe ai, puna, ma le aso na faia ai. E leai ni upu faʻalilolilo po o isi mea faʻalilolilo.","priv":"E lē faʻailoaina tagata e lenei faitau: e leai ni tuatusi IP, e leai ni faʻamatalaga atoa o le pulounaua, ma e leai ni igoa o tagata asiasi. E lē teuina upu o suʻesuʻega.","region":"Itulagi","lang":"Gagana","device":"Masini","domain":"Tomeni","section":"Vaega","category":"Matāupu","filter":"Filifiliga","item":"Igoa","count":"Aofaʻi","none":"E leai se mea iinei i le taimi nei."},"to":{"btn":"ʻAʻahi ki he uepisaiti","title":"ʻAʻahi ki he uepisaiti","close":"Tāpuni","setup":"ʻOku teʻeki fokotuʻu ʻa e lau ʻaʻahi.","loading":"ʻOku lolotonga ʻomi…","err":"ʻOku ʻikai lava ʻo ʻomi ʻa e fika ʻaʻahi he taimi ni.","unauth":"Ko e kau pule pē ʻo KUBO ʻoku lava ʻo sio ki he meʻa ni.","unique":"Kau ʻaʻahi kehekehe","views":"Sio ki he peesi","today":"ʻAho ni","d7":"ʻAho ʻe 7 kuo hili","d30":"ʻAho ʻe 30 kuo hili","all":"Taimi kotoa","overTime":"ʻAʻahi ʻi he faai mai ʻa e taimi","days30":"ʻAho ʻe 30","days90":"ʻAho ʻe 90","newRet":"Foʻou mo e toe foki mai (ʻaho ʻe 30)","newV":"Foʻou","retV":"Toe foki mai","byRegion":"ʻAʻahi ʻo fakatatau ki he vahefonua","byLang":"ʻAʻahi ʻo fakatatau ki he lea","byDev":"ʻAʻahi ʻo fakatatau ki he naunau","refs":"Matavai lahi taha ʻo e ʻaʻahi","sections":"Konga naʻe fakaava lahi taha","outbound":"Lomiʻi ki tuʻa lahi taha","activity":"Ngāue (ʻaho ʻe 30)","saves":"Tauhi","searches":"Kumi","news":"Lesisita ki he tohi talafou","filters":"Fili naʻe ngāueʻaki","topEv":"Polokalama naʻe fakaava lahi taha","topRest":"Falekaiʻanga naʻe fakaava lahi taha","topHot":"Hōtele naʻe fakaava lahi taha","exports":"Fakahifo polofaila (CSV)","exAll":"Polofaila kotoa","exNews":"Kau lesisita ki he tohi talafou","exNot":"Teʻeki lesisita","exOk":"Kuo kamata ʻa e fakahifo.","exFail":"Naʻe ʻikai lava ʻo faʻu ʻa e CSV ko ia.","exSetup":"ʻOku teʻeki fokotuʻu ʻa e lau ʻaʻahi.","exDenied":"Ko e kau pule pē ʻo KUBO ʻoku lava ʻo fakahifo ʻeni.","col":"Hingoa, ʻīmeili, vahefonua, kolo nofoʻanga, tuʻunga tohi talafou, ʻaho naʻe loto ki ai, matavai, mo e ʻaho naʻe faʻu ai. ʻOku ʻikai ha lea fufū pe ha meʻa fufū kehe.","priv":"ʻOku taʻehingoa ʻa e lau ko ʻeni: ʻikai ha tuʻasila IP, ʻikai ha fakamatala kakato ʻo e palausa, pea ʻikai ha hingoa ʻo e kau ʻaʻahi. ʻOku ʻikai tauhi ʻa e ngaahi lea naʻe kumi.","region":"Vahefonua","lang":"Lea","device":"Naunau","domain":"Tōmeini","section":"Konga","category":"Kalasi","filter":"Fili","item":"Hingoa","count":"Lau","none":"ʻOku teʻeki ha meʻa heni."}};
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

