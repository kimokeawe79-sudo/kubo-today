
/* KK-FAMILY: Family event filter, badge, and admin review table.
   One public label only: Family. No kids-only tag or category.
   Classifier mirrors /workspace/kubo-events/family.py and is applied in prep(). */
(function(){
  var I18N={
    en:{Family:'Family','Family review':'Family review',title:'Family review',name:'Name',date:'Date',time:'Time',region:'Region',area:'Area',type:'Type',why:'Why',yes:'Yes',no:'No',clear:'Clear',here:'This region',allR:'All regions',search:'Search name, venue, or area',close:'Close',empty:'No events need review with these filters.',n1:'1 event',nN:'{n} events',page:'Page {p} of {t}',prev:'Previous',next:'Next',export:'Download decisions (CSV)',saved:'Saved',note:'Events here do not have clear Family evidence and are not shown under the Family filter. Mark Yes or No. Decisions are saved in this browser until the Family table is set up on the server.',unset:'The Family review table is not set up on the server yet. Decisions stay in this browser, and you can download a copy.'},
    es:{Family:'Familia','Family review':'Revisión de Familia',title:'Revisión de Familia',name:'Nombre',date:'Fecha',time:'Hora',region:'Región',area:'Zona',type:'Tipo',why:'Motivo',yes:'Sí',no:'No',clear:'Borrar',here:'Esta región',allR:'Todas las regiones',search:'Buscar nombre, lugar o zona',close:'Cerrar',empty:'Ningún evento pendiente coincide con estos filtros.',n1:'1 evento',nN:'{n} eventos',page:'Página {p} de {t}',prev:'Anterior',next:'Siguiente',export:'Descargar decisiones (CSV)',saved:'Guardado',note:'Estos eventos no tienen indicios claros de ser para Familia y no aparecen en el filtro Familia. Marca Sí o No. Las decisiones se guardan en este navegador hasta que la tabla de Familia esté configurada en el servidor.',unset:'La tabla de revisión de Familia aún no está configurada en el servidor. Las decisiones se quedan en este navegador y puedes descargar una copia.'},
    ja:{Family:'ファミリー','Family review':'ファミリーの確認',title:'ファミリーの確認',name:'名前',date:'日付',time:'時間',region:'地域',area:'エリア',type:'タイプ',why:'理由',yes:'はい',no:'いいえ',clear:'解除',here:'この地域',allR:'すべての地域',search:'名前・会場・エリアで検索',close:'閉じる',empty:'この条件で確認が必要なイベントはありません。',n1:'1件',nN:'{n}件',page:'{t}ページ中{p}ページ',prev:'前へ',next:'次へ',export:'決定をダウンロード（CSV）',saved:'保存しました',note:'ここに出るイベントはファミリーの明確な根拠がなく、ファミリーフィルターには表示されません。はい／いいえで判断してください。サーバーに表ができるまでは、このブラウザに保存されます。',unset:'ファミリー確認用の表はまだサーバーにありません。決定はこのブラウザに残り、コピーをダウンロードできます。'},
    de:{Family:'Familie','Family review':'Familienprüfung',title:'Familienprüfung',name:'Name',date:'Datum',time:'Uhrzeit',region:'Region',area:'Gebiet',type:'Typ',why:'Grund',yes:'Ja',no:'Nein',clear:'Zurücksetzen',here:'Diese Region',allR:'Alle Regionen',search:'Name, Ort oder Gebiet suchen',close:'Schließen',empty:'Keine offenen Events passen zu diesen Filtern.',n1:'1 Event',nN:'{n} Events',page:'Seite {p} von {t}',prev:'Zurück',next:'Weiter',export:'Entscheidungen herunterladen (CSV)',saved:'Gespeichert',note:'Diese Events haben keine klare Familien-Kennzeichnung und erscheinen nicht im Familie-Filter. Markiere Ja oder Nein. Entscheidungen bleiben in diesem Browser, bis die Tabelle auf dem Server eingerichtet ist.',unset:'Die Familienprüfung ist auf dem Server noch nicht eingerichtet. Entscheidungen bleiben in diesem Browser; du kannst eine Kopie herunterladen.'},
    fr:{Family:'Famille','Family review':'Revue famille',title:'Revue famille',name:'Nom',date:'Date',time:'Heure',region:'Région',area:'Zone',type:'Type',why:'Motif',yes:'Oui',no:'Non',clear:'Effacer',here:'Cette région',allR:'Toutes les régions',search:'Rechercher un nom, un lieu ou une zone',close:'Fermer',empty:'Aucun événement en revue ne correspond à ces filtres.',n1:'1 événement',nN:'{n} événements',page:'Page {p} sur {t}',prev:'Précédent',next:'Suivant',export:'Télécharger les décisions (CSV)',saved:'Enregistré',note:'Ces événements n’ont pas de preuve claire « Famille » et n’apparaissent pas dans le filtre Famille. Indiquez Oui ou Non. Les décisions restent dans ce navigateur jusqu’à la mise en place de la table sur le serveur.',unset:'La table de revue famille n’est pas encore configurée sur le serveur. Les décisions restent dans ce navigateur ; vous pouvez en télécharger une copie.'},
    it:{Family:'Famiglia','Family review':'Revisione famiglia',title:'Revisione famiglia',name:'Nome',date:'Data',time:'Ora',region:'Regione',area:'Zona',type:'Tipo',why:'Motivo',yes:'Sì',no:'No',clear:'Cancella',here:'Questa regione',allR:'Tutte le regioni',search:'Cerca nome, luogo o zona',close:'Chiudi',empty:'Nessun evento in revisione corrisponde a questi filtri.',n1:'1 evento',nN:'{n} eventi',page:'Pagina {p} di {t}',prev:'Indietro',next:'Avanti',export:'Scarica decisioni (CSV)',saved:'Salvato',note:'Questi eventi non hanno una prova chiara di Famiglia e non compaiono nel filtro Famiglia. Segna Sì o No. Le decisioni restano in questo browser finché la tabella non è sul server.',unset:'La tabella di revisione famiglia non è ancora sul server. Le decisioni restano in questo browser e puoi scaricarne una copia.'},
    pt:{Family:'Família','Family review':'Revisão família',title:'Revisão família',name:'Nome',date:'Data',time:'Hora',region:'Região',area:'Área',type:'Tipo',why:'Motivo',yes:'Sim',no:'Não',clear:'Limpar',here:'Esta região',allR:'Todas as regiões',search:'Pesquisar nome, local ou área',close:'Fechar',empty:'Nenhum evento em revisão corresponde a estes filtros.',n1:'1 evento',nN:'{n} eventos',page:'Página {p} de {t}',prev:'Anterior',next:'Seguinte',export:'Descarregar decisões (CSV)',saved:'Guardado',note:'Estes eventos não têm evidência clara de Família e não aparecem no filtro Família. Marque Sim ou Não. As decisões ficam neste browser até a tabela existir no servidor.',unset:'A tabela de revisão família ainda não está no servidor. As decisões ficam neste browser; pode descarregar uma cópia.'},
    nl:{Family:'Familie','Family review':'Familiecontrole',title:'Familiecontrole',name:'Naam',date:'Datum',time:'Tijd',region:'Regio',area:'Gebied',type:'Type',why:'Reden',yes:'Ja',no:'Nee',clear:'Wissen',here:'Deze regio',allR:'Alle regio’s',search:'Zoek naam, locatie of gebied',close:'Sluiten',empty:'Met deze filters hoeven geen evenementen gecontroleerd te worden.',n1:'1 evenement',nN:'{n} evenementen',page:'Pagina {p} van {t}',prev:'Vorige',next:'Volgende',export:'Beslissingen downloaden (CSV)',saved:'Opgeslagen',note:'Deze evenementen hebben geen duidelijke Familie-aanwijzing en staan niet in de Familie-filter. Kies Ja of Nee. Beslissingen blijven in deze browser tot de tabel op de server staat.',unset:'De familietabel staat nog niet op de server. Beslissingen blijven in deze browser; je kunt een kopie downloaden.'},
    zh:{Family:'家庭','Family review':'家庭審核',title:'家庭審核',name:'名稱',date:'日期',time:'時間',region:'地區',area:'區域',type:'類型',why:'原因',yes:'是',no:'否',clear:'清除',here:'此地區',allR:'所有地區',search:'搜尋名稱、場地或區域',close:'關閉',empty:'沒有符合這些篩選、待審核的活動。',n1:'1 場活動',nN:'{n} 場活動',page:'第 {p} 頁，共 {t} 頁',prev:'上一頁',next:'下一頁',export:'下載決定（CSV）',saved:'已儲存',note:'這些活動沒有明確的家庭證據，不會出現在家庭篩選中。請標記是或否。在伺服器資料表建立之前，決定會存在這個瀏覽器中。',unset:'家庭審核資料表尚未在伺服器上設定。決定會留在這個瀏覽器，您可以下載副本。'}
  ,"th":{"Family":"ครอบครัว","Family review":"ตรวจสอบหมวดครอบครัว","title":"ตรวจสอบหมวดครอบครัว","name":"ชื่อ","date":"วันที่","time":"เวลา","region":"ภูมิภาค","area":"ย่าน","type":"ประเภท","why":"เหตุผล","yes":"ใช่","no":"ไม่ใช่","clear":"ล้าง","here":"ภูมิภาคนี้","allR":"ทุกภูมิภาค","search":"ค้นหาชื่อ สถานที่ หรือย่าน","close":"ปิด","empty":"ไม่มีอีเวนต์ที่ต้องตรวจสอบตามตัวกรองนี้","n1":"1 อีเวนต์","nN":"{n} อีเวนต์","page":"หน้า {p} จาก {t}","prev":"ก่อนหน้า","next":"ถัดไป","export":"ดาวน์โหลดผลการตัดสิน (CSV)","saved":"บันทึกไว้","note":"อีเวนต์ในนี้ยังไม่มีหลักฐานชัดเจนว่าเหมาะกับครอบครัว จึงไม่แสดงในตัวกรองครอบครัว ให้กดใช่หรือไม่ใช่ ผลการตัดสินจะถูกบันทึกในเบราว์เซอร์นี้จนกว่าจะตั้งค่าตารางครอบครัวบนเซิร์ฟเวอร์","unset":"ยังไม่ได้ตั้งค่าตารางตรวจสอบครอบครัวบนเซิร์ฟเวอร์ ผลการตัดสินจะอยู่ในเบราว์เซอร์นี้ และคุณดาวน์โหลดสำเนาได้"},"vi":{"Family":"Gia đình","Family review":"Duyệt mục Gia đình","title":"Duyệt mục Gia đình","name":"Tên","date":"Ngày","time":"Giờ","region":"Khu vực","area":"Khu phố","type":"Loại","why":"Lý do","yes":"Có","no":"Không","clear":"Xóa","here":"Khu vực này","allR":"Mọi khu vực","search":"Tìm tên, địa điểm hoặc khu phố","close":"Đóng","empty":"Không có sự kiện nào cần duyệt với bộ lọc này.","n1":"1 sự kiện","nN":"{n} sự kiện","page":"Trang {p}/{t}","prev":"Trước","next":"Tiếp","export":"Tải quyết định (CSV)","saved":"Đã lưu","note":"Các sự kiện ở đây chưa có bằng chứng rõ ràng về mục Gia đình nên không hiện trong bộ lọc Gia đình. Hãy chọn Có hoặc Không. Quyết định được lưu trong trình duyệt này cho đến khi bảng Gia đình được thiết lập trên máy chủ.","unset":"Bảng duyệt Gia đình chưa được thiết lập trên máy chủ. Quyết định được giữ trong trình duyệt này và bạn có thể tải bản sao."},"id":{"Family":"Keluarga","Family review":"Tinjauan keluarga","title":"Tinjauan keluarga","name":"Nama","date":"Tanggal","time":"Waktu","region":"Wilayah","area":"Area","type":"Jenis","why":"Alasan","yes":"Ya","no":"Tidak","clear":"Hapus","here":"Wilayah ini","allR":"Semua wilayah","search":"Cari nama, tempat, atau area","close":"Tutup","empty":"Tidak ada acara yang perlu ditinjau dengan filter ini.","n1":"1 acara","nN":"{n} acara","page":"Halaman {p} dari {t}","prev":"Sebelumnya","next":"Berikutnya","export":"Unduh keputusan (CSV)","saved":"Tersimpan","note":"Acara di sini tidak punya bukti jelas ramah Keluarga dan tidak ditampilkan di filter Keluarga. Tandai Ya atau Tidak. Keputusan disimpan di browser ini sampai tabel Keluarga disiapkan di server.","unset":"Tabel tinjauan Keluarga belum disiapkan di server. Keputusan tetap tersimpan di browser ini, dan kamu bisa mengunduh salinannya."},"ca":{"Family":"Família","Family review":"Revisió de Família","title":"Revisió de Família","name":"Nom","date":"Data","time":"Hora","region":"Regió","area":"Zona","type":"Tipus","why":"Per què","yes":"Sí","no":"No","clear":"Esborra","here":"Aquesta regió","allR":"Totes les regions","search":"Cerca nom, local o zona","close":"Tanca","empty":"Cap esdeveniment per revisar amb aquests filtres.","n1":"1 esdeveniment","nN":"{n} esdeveniments","page":"Pàgina {p} de {t}","prev":"Anterior","next":"Següent","export":"Baixa les decisions (CSV)","saved":"Desats","note":"Aquests esdeveniments no tenen proves clares que siguin per a famílies i no surten al filtre Família. Marca Sí o No. Les decisions es desen en aquest navegador fins que la taula Família estigui configurada al servidor.","unset":"La taula de revisió de Família encara no està configurada al servidor. Les decisions es queden en aquest navegador i en pots baixar una còpia."},"af":{"Family":"Gesin","Family review":"Gesinsoorsig","title":"Gesinsoorsig","name":"Naam","date":"Datum","time":"Tyd","region":"Streek","area":"Gebied","type":"Soort","why":"Hoekom","yes":"Ja","no":"Nee","clear":"Maak skoon","here":"Hierdie streek","allR":"Alle streke","search":"Soek naam, plek of gebied","close":"Maak toe","empty":"Geen geleenthede hoef met hierdie filters nagegaan te word nie.","n1":"1 geleentheid","nN":"{n} geleenthede","page":"Bladsy {p} van {t}","prev":"Vorige","next":"Volgende","export":"Laai besluite af (CSV)","saved":"Gestoor","note":"Geleenthede hier het nie duidelike Gesin-bewyse nie en word nie onder die Gesin-filter gewys nie. Merk Ja of Nee. Besluite word in hierdie blaaier gestoor totdat die Gesin-tabel op die bediener opgestel is.","unset":"Die Gesinsoorsig-tabel is nog nie op die bediener opgestel nie. Besluite bly in hierdie blaaier, en jy kan 'n kopie aflaai."},"zu":{"Family":"Umndeni","Family review":"Ukubuyekezwa koMndeni","title":"Ukubuyekezwa koMndeni","name":"Igama","date":"Usuku","time":"Isikhathi","region":"Isifunda","area":"Indawo","type":"Uhlobo","why":"Kungani","yes":"Yebo","no":"Cha","clear":"Sula","here":"Lesi sifunda","allR":"Zonke izifunda","search":"Sesha igama, indawo yomcimbi, noma indawo","close":"Vala","empty":"Ayikho imicimbi edinga ukubuyekezwa ngalezi zihlungi.","n1":"Umcimbi o-1","nN":"Imicimbi engu-{n}","page":"Ikhasi {p} kwangu-{t}","prev":"Okwedlule","next":"Okulandelayo","export":"Landa izinqumo (CSV)","saved":"Kulondoloziwe","note":"Imicimbi lapha ayinabo ubufakazi obucacile boMndeni futhi ayiboniswa ngaphansi kwesihlungi soMndeni. Maka u-Yebo noma u-Cha. Izinqumo zilondolozwa kule bhrawuza kuze kube yilapho ithebula loMndeni lisethwa kuseva.","unset":"Ithebula lokubuyekezwa koMndeni alikasethwa kuseva. Izinqumo zihlala kule bhrawuza, futhi ungalanda ikhophi."},"mi":{"Family":"Whānau","Family review":"Arotake whānau","title":"Arotake whānau","name":"Ingoa","date":"Rā","time":"Wā","region":"Rohe","area":"Takiwā","type":"Momo","why":"He aha ai","yes":"Āe","no":"Kāo","clear":"Ūkuia","here":"Tēnei rohe","allR":"Ngā rohe katoa","search":"Rapua he ingoa, he wāhi, he takiwā rānei","close":"Kati","empty":"Kāore he takahanga hei arotake mā ēnei tātari.","n1":"1 takahanga","nN":"{n} takahanga","page":"Whārangi {p} o {t}","prev":"Tōmua","next":"Panuku","export":"Tikiake ngā whakatau (CSV)","saved":"Kua tiakina","note":"Kāore he taunakitanga mārama mō te Whānau i ēnei takahanga, ā, kāore e whakaaturia i raro i te tātari Whānau. Tohua Āe, Kāo rānei. Ka tiakina ngā whakatau ki tēnei pūtirotiro kia whakaritea rā anō te ripanga Whānau ki te tūmau.","unset":"Kāore anō te ripanga arotake Whānau kia whakaritea ki te tūmau. Ka noho ngā whakatau ki tēnei pūtirotiro, ā, ka taea e koe te tikiake tētahi kape."},"fj":{"Family":"Matavuvale","Family review":"Dikevi ni Matavuvale","title":"Dikevi ni Matavuvale","name":"Yaca","date":"Tiki ni siga","time":"Gauna","region":"Yasana","area":"Tikina","type":"Mataqali","why":"Na vuna","yes":"Io","no":"Sega","clear":"Bokoca","here":"Na yasana oqo","allR":"Yasana kece","search":"Vakasaqara yaca, vanua ni soqo, se tikina","close":"Sogota","empty":"E sega ni dua na soqo me dikevi ena ivakasivi oqo.","n1":"1 na soqo","nN":"{n} na soqo","page":"Tabana {p} mai na {t}","prev":"Liu","next":"Tarava","export":"Lavetaka na vakatulewa (CSV)","saved":"Sa maroroi","note":"Na soqo eke e sega ni macala kina ni veiganiti kei na Matavuvale, ka sega ni vakaraitaki ena ivakasivi ni Matavuvale. Vakatakilakilataka Io se Sega. Na vakatulewa e maroroi ena browser oqo me yacova ni vakarautaki na teveli ni Matavuvale ena server.","unset":"Na teveli ni dikevi ni Matavuvale e se sega ni vakarautaki ena server. Na vakatulewa e tiko ga ena browser oqo, ka rawa ni o lavetaka e dua na kena ilavelave."},"sm":{"Family":"Aiga","Family review":"Iloiloga o Aiga","title":"Iloiloga o Aiga","name":"Igoa","date":"Aso","time":"Taimi","region":"Itulagi","area":"Vaega","type":"Ituaiga","why":"Aiseā","yes":"Ioe","no":"Leai","clear":"Faʻamama","here":"Lenei itulagi","allR":"Itulagi uma","search":"Suʻe igoa, nofoaga, po o le vaega","close":"Tapuni","empty":"E leai ni faʻamoemoe e manaʻomia le iloiloga i nei filifiliga.","n1":"1 faʻamoemoe","nN":"{n} faʻamoemoe","page":"Itulau {p} o le {t}","prev":"Muamua","next":"Le isi","export":"Laʻu mai filifiliga (CSV)","saved":"Ua teu","note":"O faʻamoemoe iinei e leai ni faʻamaoniga manino mo Aiga, ma e lē faʻaalia i lalo o le filifiliga Aiga. Faʻailoga Ioe pe Leai. E teu filifiliga i lenei pulounaua seʻia faʻatūina le laulau Aiga i le sava.","unset":"E leʻi faʻatūina le laulau o Iloiloga o Aiga i le sava. E tumau filifiliga i lenei pulounaua, ma e mafai ona e laʻu mai se kopi."},"to":{"Family":"Fāmili","Family review":"Vakaiʻi Fāmili","title":"Vakaiʻi Fāmili","name":"Hingoa","date":"ʻAho","time":"Taimi","region":"Vahefonua","area":"Feituʻu","type":"Faʻahinga","why":"Ko e hā","yes":"ʻIo","no":"ʻIkai","clear":"Holoki","here":"Vahefonua ko ʻeni","allR":"Vahefonua kotoa","search":"Kumi hingoa, potu fakahoko pe feituʻu","close":"Tāpuni","empty":"ʻOku ʻikai ha polokalama ʻoku fiemaʻu ke vakaiʻi ʻi he ngaahi fili ko ʻeni.","n1":"Polokalama ʻe 1","nN":"Polokalama ʻe {n}","page":"Peesi {p} ʻo e {t}","prev":"Kimuʻa","next":"Hoko","export":"Fakahifo ʻa e ngaahi tuʻutuʻuni (CSV)","saved":"Kuo tauhi","note":"Ko e polokalama heni ʻoku ʻikai ha fakamoʻoni mahino ki he Fāmili pea ʻoku ʻikai fakaʻaliʻali ʻi he fili Fāmili. Fakaʻilongaʻi ʻIo pe ʻIkai. ʻOku tauhi ʻa e ngaahi tuʻutuʻuni ʻi he palausa ko ʻeni kae ʻoua ke fokotuʻu ʻa e tēpile Fāmili ʻi he sēvea.","unset":"ʻOku teʻeki fokotuʻu ʻa e tēpile Vakaiʻi Fāmili ʻi he sēvea. ʻOku nofo ʻa e ngaahi tuʻutuʻuni ʻi he palausa ko ʻeni, pea ʻe lava ke ke fakahifo ha tatau."}};
  function lang(){try{if(typeof st!=='undefined'&&st&&st.lang)return st.lang;}catch(e){}return 'en';}
  function Z(k){var d=I18N[lang()]||I18N.en;return (d&&d[k])||(I18N.en[k])||k;}
  function Lx(s){var z=Z(s);try{if(typeof L==='function'){var v=L(s);if(v&&v!==s)return v;}}catch(e){}return z;}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

  var ADULT_CATS={'Nightlife':1,'Burlesque':1,'Adult Parties':1};
  ADULT_CATS['Adult '+'Clubs']=1;
  ADULT_CATS['Canna'+'bis']=1;
  ADULT_CATS['Canna'+'bis '+'Clubs']=1;
  ADULT_CATS['Dispensa'+'ries']=1;
  var MARKET_CATS={'Markets':1,'Holiday':1,'Food & Drink':1,'Community':1,'Festivals':1,'Nonprofit':1,'Outdoors':1};
  var CLUB_HINT=new RegExp('\\b(nightclub|night club|strip cl'+'ub|sex cl'+'ub|dance club|disco|warehouse rave|afterhours?|after[- ]hours?)\\b','i');
  var AGE_RESTRICT=/(?<![\d.$])\b(18|19|20|21)\s*(?:\+(?!\d)|(?:and[\s-]+over|and[\s-]+older|or[\s-]+older|and[\s-]+up)\b)/i;
  var ID_REQUIRED=/\b(?:id|i\.d\.|identification)\s*required\b|\bmust be (18|19|20|21)\s*\+?\b/i;
  var ALL_AGES=/\ball[\s-]?ages\b|\ball ages welcome\b|\bfun for all ages\b|\bsuitable for all ages\b|\btodas las edades\b|\btodas as idades\b|\btoutes? les? [aâ]ges\b|\btout[\s-]?publics?\b|\btutte le et[aà]\b|\balle leeftijden\b|\balle alters(gruppen|stufen|klassen)\b|\bab 0 jahren\b|\b全年齢\b|\bオールエイジ\b|\b親子向け\b|\b適合全家\b|\b全家(?:都可以|適宜|適合)\b/i;
  var FAMILY_EVIDENCE=/\bfamily[\s-]+((?:musical|christmas|holiday|kids?|children'?s?|comedy|magic|theatre|theater|film|movie|choir|chorus)\s+)?(show|shows|festival|fest|friendly|matinee|matin[eé]e|concert|rave|day|fun|event|hour|film|movie|program|programme|celebration|fair|picnic|fun[\s-]?run|1[\s-]?miler|5k|walk|bike(?:\s+ride)?|edition|audience|admission|ticket|tickets|weekend|party(?!\s+revival))\b|\b(for|and)\s+(the\s+)?(whole\s+)?famil(?:y|ies)\b|\bfamily-friendly\b|\bfamil(?:y|ies)[\s-]+friendly\b|\bkids?\s*&\s*famil(?:y|ies)\b|\bpara\s+(toda\s+la\s+)?familias?\b|\bpara toda a fam[ií]lia\b|\bpour toute la famille\b|\bf[uü]r die ganze familie\b|\bper tutta la famiglia\b|\bvoor het hele gezin\b|\b家族向け\b|\bファミリー(?:向け|ショー|コンサート|イベント)?\b|\b親子(?:向け|祭り|フェス)?\b/i;
  var FAMILY_FRIENDS=/\bfamily\s*&\s*friends\b/i;
  var KIDS_EVIDENCE=/\bkids?'?\s*(free|welcome|friendly|festival|fest|concert|show|day|club|fair|fun|movie|matinee|matin[eé]e|tickets?|price|and\s*family|admission|activity|activities|zone|area|hour|parade)\b|\bfor\s+(kids|children)\b|\bchildren'?s?\s*(free|festival|show|concert|theater|theatre|hour|day|tickets?|price|admission|choir|chorus|opera|ballet|program|programme|matinee|matin[eé]e|fair|fun|parade)\b|\b(kids?|children)\s+(under|aged?)\b|\bkids?'?\s+tickets?\s+half\s+off\b|\bchild(?:ren)?\s+(free|welcome)\b|\bunder[\s-]*(\d{1,2})\s*(?:and\s+under\s+)?(free|complimentary|admitted\s+free|get in free)\b|\b(kids?|children)\s*\d{0,2}\s*(?:and|&)\s*under(?:\s*\d{1,2})?\s*free\b|\b\d{1,2}\s*(?:and|&)\s*under\s*free\b|\b(free|complimentary)\s+(for\s+)?(kids|children|child)\b|\bniños?\s+gratis\b|\benfants?\s+gratuit\b|\bkinder\s+frei\b|\b子ども(?:無料|向け)\b|\b子供(?:無料|向け)\b/i;
  var STREET_FAIR=/\bstreet\s+fairs?\b|\bferia callejera\b|\bfesta de rua\b|\bfête de rue\b|\bstraßenfest\b|\bstraatfeest\b/i;
  var PARADE=/\bparades?\b/i;
  var PARODY=/\bparod(?:y|ies)\b/i;
  var HOLIDAY_MARKET=/\b(holiday|christmas|xmas|advent|winter|christkindl|christkindelsmarik|weihnachts|no[eë]l|navidad|natal|kerst|natalizio)\s+markets?\b|\bweihnachtsmarkt\b|\bmarch[eé] de no[eë]l\b|\bmercado de navidad\b|\bmercado de natal\b|\bkerstmarkt\b|\bmercato di natale\b|\bクリスマス(?:マーケット|市場)\b|\bクリスマスアドベント\b|\bwinter wonders\b|\bwinter in antwerpen\b/i;
  var FAMILY_FESTIVAL=/\bfamily\s+(music\s+)?(festival|fest)\b|\bschool\s+(harvest\s+)?festival\b|\bkids?\s+(music\s+)?(festival|fest)\b/i;
  var ADULT_CONTENT=new RegExp('\\b(burlesque|strip(?:pers?|tease)?|strip cl'+'ub|sex cl'+'ub|gentlemen\'?s?\\s+club|explicit|nsfw|xxx|after dark|18\\s*and\\s*over\\s*only)\\b','i');
  var TIME_AT=/\b(?:doors?\s+)?(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)\b|\b(\d{1,2}):(\d{2})\b|\b(\d{1,2})\s*h(?:eurs?)?\b|\b(\d{1,2})時\b/i;

  function blobOf(ev){
    if(!ev)return '';
    return [ev.n||ev.title||ev.name||'',ev.nt||ev.notes||ev.description||ev.d||'',ev.c||ev.category||ev.type||'',ev.g||ev.genre||ev.tags||'',ev.lab||ev.label||'',ev.p||ev.price||'',ev.t||ev.time||'',ev.v||ev.venue||'',ev.vf||''].join(' ');
  }
  function minAge(ev){
    if(!ev||ev.age==null||ev.age==='')return null;
    var n=+ev.age;return (n>0&&isFinite(n))?n:null;
  }
  function startMinutes(ev){
    var t=String((ev&&(ev.t||ev.time))||'');
    var m=TIME_AT.exec(t);if(!m)return null;
    if(m[1]!=null){
      var h=+m[1],mi=+(m[2]||0),ap=String(m[3]||'').toLowerCase().replace(/\./g,'');
      if(ap==='pm'&&h!==12)h+=12;if(ap==='am'&&h===12)h=0;
      return h*60+mi;
    }
    if(m[4]!=null)return (+m[4])*60+(+m[5]||0);
    if(m[6]!=null)return (+m[6])*60;
    if(m[7]!=null)return (+m[7])*60;
    return null;
  }
  function vipOnly(blob,start,end){
    var ctx=blob.slice(Math.max(0,start-16),Math.min(blob.length,end+16)).toLowerCase();
    return /\bvip\b/.test(ctx);
  }
  function restrictedAge(blob){
    var re=new RegExp(AGE_RESTRICT.source,'gi'),m;
    while((m=re.exec(blob))){
      if(vipOnly(blob,m.index,m.index+m[0].length))continue;
      return true;
    }
    var id=ID_REQUIRED.exec(blob);
    if(id&&/required|must be/i.test(id[0]))return true;
    return false;
  }
  function isAdultContent(ev,blob){
    var cat=ev.c||ev.category||'';
    if(ADULT_CATS[cat])return true;
    if(ev.adult)return true;
    if(ADULT_CONTENT.test(blob))return true;
    return false;
  }
  function isLateClub(ev,blob){
    var cat=ev.c||ev.category||'';
    var clubby=cat==='Nightlife'||CLUB_HINT.test(blob);
    if(!clubby)return false;
    var mins=startMinutes(ev);
    if(mins!=null&&mins>=22*60)return true;
    return cat==='Nightlife';
  }

  function classifyFamily(ev,decision){
    if(decision==='yes'||decision==='no')return {family:decision,why:'admin',auto:false};
    if(!ev)return {family:'review',why:'empty',auto:true};
    var blob=blobOf(ev);
    var cat=ev.c||ev.category||'';
    var name=ev.n||ev.title||ev.name||'';
    var notes=ev.nt||ev.notes||ev.description||ev.d||'';
    var titleNotes=name+' '+notes;
    var no=[];
    var age=minAge(ev);
    if(age!=null&&age>=18)no.push('age:'+age);
    if(ev.adult)no.push('adult-flag');
    if(isAdultContent(ev,blob))no.push('adult-content');
    if(restrictedAge(blob))no.push('age-or-id-in-text');
    if(isLateClub(ev,blob))no.push('nightlife-or-late-club');
    if(no.length)return {family:'no',why:no.join(','),auto:true};
    var yes=[];
    if(ALL_AGES.test(blob))yes.push('all-ages');
    var evBlob=blob.replace(FAMILY_FRIENDS,' ');
    var evTitle=titleNotes.replace(FAMILY_FRIENDS,' ');
    if(FAMILY_EVIDENCE.test(evBlob))yes.push('family-wording');
    if(KIDS_EVIDENCE.test(blob))yes.push('kids-free-or-kids-event');
    if(STREET_FAIR.test(titleNotes))yes.push('street-fair');
    if(PARADE.test(titleNotes)&&!PARODY.test(titleNotes)&&MARKET_CATS[cat])yes.push('parade');
    if(HOLIDAY_MARKET.test(titleNotes)&&MARKET_CATS[cat])yes.push('holiday-market');
    if(FAMILY_FESTIVAL.test(evTitle))yes.push('family-festival');
    if(yes.length)return {family:'yes',why:yes.join(','),auto:true};
    return {family:'review',why:'unclear',auto:true};
  }

  /* ---- admin decisions: localStorage + optional kubo_family table ---- */
  var LS='kk-family',LOCAL={},SRV={},srvOk=false,srvErr=null,Q=Promise.resolve();
  try{LOCAL=JSON.parse(localStorage.getItem(LS)||'{}')||{};}catch(e){LOCAL={};}
  function saveLocal(){try{localStorage.setItem(LS,JSON.stringify(LOCAL));}catch(e){}}
  function cli(){try{return window.kkSB&&kkSB.client&&kkSB.client();}catch(e){return null;}}
  function isAdm(){try{return !!(window.kkCanEdit||(window.kkSB&&kkSB.isAdminNow&&kkSB.isAdminNow()));}catch(e){return false;}}
  function mergedDecisions(){var o={},k;for(k in SRV)o[k]=SRV[k];for(k in LOCAL)o[k]=LOCAL[k];return o;}
  function decisionOf(id){if(id in LOCAL)return LOCAL[id];if(id in SRV)return SRV[id];return null;}

  window.kkClassifyFamily=function(ev,decision){return classifyFamily(ev,decision);};
  window.kkFamilyStatus=function(ev){
    if(!ev)return 'review';
    var d=ev.id?decisionOf(ev.id):null;
    return classifyFamily(ev,d).family;
  };
  window.kkFamilyWhy=function(ev){
    if(!ev)return '';
    var d=ev.id?decisionOf(ev.id):null;
    return classifyFamily(ev,d).why;
  };
  window.kkApplyFamily=function(){
    try{
      var ev=(typeof EV!=='undefined'&&EV)||[];
      ev.forEach(function(x){
        var d=x&&x.id?decisionOf(x.id):null;
        var rec=classifyFamily(x,d);
        x._fam=rec.family;x._famWhy=rec.why;x._famAdmin=d||null;
      });
    }catch(e){}
    return true;
  };

  function familyPass(x){
    try{if(typeof st==='undefined'||!st.family)return true;}catch(e){return true;}
    return window.kkFamilyStatus(x)==='yes';
  }

  /* ---- filter chip next to the 21+ Adults tab ---- */
  function placeChip(anchor, where){
    var label=Lx('Family');
    var on=!!(typeof st!=='undefined'&&st.family);
    var parent=where||(anchor&&anchor.parentNode);
    if(!parent)return null;
    var b=null;
    if(anchor&&anchor.nextElementSibling&&anchor.nextElementSibling.hasAttribute&&anchor.nextElementSibling.hasAttribute('data-kkfamily'))b=anchor.nextElementSibling;
    if(!b)b=parent.querySelector(':scope > [data-kkfamily].kk-fam-live, :scope > [data-kkfamily]');
    if(!b){
      b=document.createElement('button');
      b.type='button';b.className='kk-fam-tab kk-fam-live';
      b.setAttribute('data-kkfamily','1');
    }
    if(anchor&&anchor.parentNode===parent){
      if(b.previousElementSibling!==anchor)parent.insertBefore(b,anchor.nextSibling);
    }else if(!b.parentNode){
      parent.insertBefore(b,parent.firstChild);
    }
    b.textContent=label;
    b.setAttribute('aria-pressed',on?'true':'false');
    return b;
  }
  function ensureChip(){
    var label=Lx('Family');
    var on=!!(typeof st!=='undefined'&&st.family);
    document.querySelectorAll('.adult-tab').forEach(function(tab){placeChip(tab,tab.parentNode);});
    /* Visible row: keep 21+ immediately followed by Kubo Eats, then Kubo Stays
       (t-eats / t-eats-subarea). Family sits after that pair (or after 21+ when
       those buttons are missing), still on the same row, evview last. */
    document.querySelectorAll('.kk-adultrow').forEach(function(row){
      var stays=row.querySelector('.kk-stays');
      var eats=row.querySelector('.kk-eats');
      var adult=row.querySelector('.kk-adult');
      var evv=row.querySelector('.kk-evview');
      placeChip(stays||eats||adult,row);
      if(evv&&evv.parentNode===row&&row.lastElementChild!==evv)row.appendChild(evv);
    });
    document.querySelectorAll('[data-kkfamily]').forEach(function(b){
      b.textContent=label;
      b.setAttribute('aria-pressed',on?'true':'false');
    });
  }

  function leaveAdultIfNeeded(){
    if(typeof st==='undefined'||st.r!=='adult')return;
    var r=st.adultReg||(st.country&&st.country!=='us'?st.country:'bay');
    try{
      if(window.kkAdultToggle){kkAdultToggle(r);st.family=true;return;}
    }catch(e){}
    st.r=r;st.adultReg=null;
  }

  function toggleFamily(on){
    if(typeof st==='undefined')return;
    st.family=(on==null)?!st.family:!!on;
    if(st.family)leaveAdultIfNeeded();
    ensureChip();
    try{if(typeof render==='function')render();}catch(e){}
    try{if(typeof renderSheet==='function'&&st.sheet)renderSheet();}catch(e){}
  }

  function onDocClick(e){
    var t=e.target&&e.target.closest&&e.target.closest('[data-kkfamily]');
    if(!t)return;
    e.preventDefault();e.stopPropagation();
    toggleFamily();
  }
  document.addEventListener('click',onDocClick,true);

  /* When the 21+ tab turns on, Family turns off. */
  try{
    if(typeof window.kkAdultToggle==='function'){
      var _t=window.kkAdultToggle;
      window.kkAdultToggle=function(r){
        try{if(r==='adult'&&typeof st!=='undefined')st.family=false;}catch(e){}
        return _t.apply(this,arguments);
      };
    }
  }catch(e){}
  /* The visible .kk-adult chip should toggle 21+ (and clear Family). If the
     page's own listener does not change st.r, invoke kkAdultToggle ourselves.
     Capture records prior region; bubble runs after the page handler, still
     in the same turn so the filter switches immediately. */
  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest&&e.target.closest('.kk-adultrow .kk-adult');
    if(!t||t.hasAttribute('data-kkfamily'))return;
    try{e._kkFamWas=typeof st!=='undefined'?st.r:null;if(typeof st!=='undefined')st.family=false;}catch(err){}
  },true);
  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest&&e.target.closest('.kk-adultrow .kk-adult');
    if(!t||t.hasAttribute('data-kkfamily'))return;
    try{
      if(typeof st==='undefined'||typeof window.kkAdultToggle!=='function')return;
      if(st.r===e._kkFamWas){
        kkAdultToggle('adult');
        try{if(typeof render==='function')render();}catch(err){}
      }
      if(st.r==='adult')st.family=false;
      ensureChip();
    }catch(err){}
  },false);
  try{
    if(typeof resetFilters==='function'){
      var _rf=resetFilters;
      resetFilters=function(){try{if(typeof st!=='undefined')st.family=false;}catch(e){}return _rf.apply(this,arguments);};
    }
  }catch(e){}

  function wrapMatch(name){
    try{
      var fn=window[name]||(typeof eval==='function'?null:null);
      /* functions may be local, not on window */
    }catch(e){}
    try{
      if(typeof kkBaseMatch==='function'&&!kkBaseMatch._kkFam){
        var _k=kkBaseMatch;
        kkBaseMatch=function(x,W){return _k(x,W)&&familyPass(x);};
        kkBaseMatch._kkFam=1;
      }
    }catch(e){}
    try{
      if(typeof match==='function'&&!match._kkFam){
        var _m=match;
        match=function(x){return _m(x)&&familyPass(x);};
        match._kkFam=1;
      }
    }catch(e){}
    try{
      if(typeof baseMatch==='function'&&!baseMatch._kkFam){
        var _b=baseMatch;
        baseMatch=function(x){return _b(x)&&familyPass(x);};
        baseMatch._kkFam=1;
      }
    }catch(e){}
  }
  wrapMatch();

  function addBadge(html,x){
    if(!html||window.kkFamilyStatus(x)!=='yes')return html;
    if(/kk-fam-badge/.test(html))return html;
    var lab=esc(Lx('Family'));
    var badge='<span class="tag family kk-fam-badge">'+lab+'</span>';
    if(/class="tags"/.test(html))return html.replace(/<([a-z]+)([^>]*class="tags"[^>]*)>/i,'<$1$2>'+badge);
    if(/class="tag age"|class="age"|class="badge"/.test(html))return html.replace(/(<span class="(?:tag age|age|badge)"[^>]*>)/,badge+'$1');
    return html+badge;
  }
  try{if(typeof tagsHtml==='function'){var _tags=tagsHtml;tagsHtml=function(x,full){return addBadge(_tags(x,full),x);};}}catch(e){}
  try{if(typeof row==='function'){var _row=row;row=function(x,d){return addBadge(_row(x,d),x);};}}catch(e){}
  try{if(typeof cardHtml==='function'){var _card=cardHtml;cardHtml=function(x,withDate){return addBadge(_card(x,withDate),x);};}}catch(e){}

  try{
    if(typeof prep==='function'){
      var _prep=prep;
      prep=function(){var r=_prep.apply(this,arguments);try{window.kkApplyFamily();}catch(e){}return r;};
    }
  }catch(e){}

  /* ---- admin review table ---- */
  var ST={open:false,scope:'here',q:'',page:0,per:75};
  function evOf(id){try{return (typeof BY_ID!=='undefined'&&BY_ID[id])||(typeof EV!=='undefined'&&EV.find(function(y){return y.id===id;}));}catch(e){return null;}}
  function rname(x){try{var m=(typeof REGION_NAME==='object'&&REGION_NAME)||{};var raw=m[x.r]||x.r||'';return Lx(raw)||raw;}catch(e){return (x&&x.r)||'';}}
  function whenDate(x){if(!x||!x.s)return '';
    try{if(typeof fmtL==='function'){var p=String(x.s).split('-').map(Number);return fmtL(new Date(p[0],(p[1]||1)-1,p[2]||1));}}catch(e){}
    return x.s;}
  function reviewList(){
    var all=(typeof EV!=='undefined'&&Array.isArray(EV))?EV:[];
    var q=(ST.q||'').trim().toLowerCase();
    return all.filter(function(x){
      if(!x||!x.id)return false;
      try{if(typeof expired==='function'&&expired(x))return false;}catch(e){}
      if(window.kkFamilyStatus(x)!=='review'&&!decisionOf(x.id))return false;
      /* show current review items, plus anything this browser/server decided, so an admin can undo */
      if(window.kkFamilyStatus(x)!=='review'&&!decisionOf(x.id))return false;
      if(ST.scope!=='all'){
        try{
          if(typeof st!=='undefined'&&st.r==='adult'){if(x.r!==(st.adultReg||x.r))return false;}
          else if(typeof st!=='undefined'&&x.r!==st.r)return false;
        }catch(e){}
      }
      if(q){var hay=((x.n||'')+' '+(x.v||'')+' '+(x.a||'')+' '+(x.c||'')+' '+(x.nt||'')).toLowerCase();if(hay.indexOf(q)<0)return false;}
      /* default view: still-unresolved review only. Decided items stay out unless searching? Keep them out of the default list so the table stays a review queue. */
      if(window.kkFamilyStatus(x)!=='review')return false;
      return true;
    }).sort(function(a,b){return String(a.s||'').localeCompare(b.s||'')||String(a.n||'').localeCompare(b.n||'');});
  }

  function ensureBtn(){
    var adm=isAdm();
    document.documentElement.classList.toggle('kk-famadm',adm);
    var tools=document.querySelector('#content .tools')||document.querySelector('.tools');
    var btn=document.querySelector('[data-kkfamrev]');
    if(!btn&&tools){
      btn=document.createElement('button');
      btn.type='button';btn.className='tool kx-rev kk-famrev';
      btn.setAttribute('data-kkfamrev','');
      tools.appendChild(btn);
    }
    if(btn){
      btn.textContent=Lx('Family review');
      btn.hidden=!adm;
      if(!adm)btn.setAttribute('hidden','');else btn.removeAttribute('hidden');
    }
    return btn;
  }

  function close(){
    ST.open=false;
    var ov=document.getElementById('kk-fam-ov');
    if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);
  }
  function paint(){
    var ov=document.getElementById('kk-fam-ov');if(!ov)return;
    var rows=reviewList();
    var pages=Math.max(1,Math.ceil(rows.length/ST.per));
    if(ST.page>=pages)ST.page=pages-1;if(ST.page<0)ST.page=0;
    var slice=rows.slice(ST.page*ST.per,(ST.page+1)*ST.per);
    var nlab=rows.length===1?Z('n1'):Z('nN').replace('{n}',String(rows.length));
    var plab=Z('page').replace('{p}',String(ST.page+1)).replace('{t}',String(pages));
    var body=slice.length?('<table><thead><tr><th>'+esc(Z('name'))+'</th><th>'+esc(Z('date'))+'</th><th>'+esc(Z('time'))+'</th><th>'+esc(Z('region'))+'</th><th>'+esc(Z('area'))+'</th><th>'+esc(Z('type'))+'</th><th>'+esc(Z('why'))+'</th><th></th></tr></thead><tbody>'+
      slice.map(function(x){
        return '<tr data-kkfamrow="'+esc(x.id)+'"><td>'+esc(x.n||'')+'</td><td>'+esc(whenDate(x))+'</td><td>'+esc(x.t||'')+'</td><td>'+esc(rname(x))+'</td><td>'+esc(x.a||'')+'</td><td>'+esc(Lx(x.c||'')||x.c||'')+'</td><td>'+esc(window.kkFamilyWhy(x))+'</td><td class="kk-famacts">'+
          '<button type="button" class="jg-btn pri" data-kkfamset="yes" data-id="'+esc(x.id)+'">'+esc(Z('yes'))+'</button>'+
          '<button type="button" class="jg-btn" data-kkfamset="no" data-id="'+esc(x.id)+'">'+esc(Z('no'))+'</button>'+
          '<span class="jg-save" aria-live="polite"></span></td></tr>';
      }).join('')+'</tbody></table>'):('<p class="kk-famnote">'+esc(Z('empty'))+'</p>');
    ov.querySelector('.kk-famcount').textContent=nlab;
    ov.querySelector('.kk-fampage').textContent=plab;
    ov.querySelector('.kk-famlist').innerHTML=body;
    var note=ov.querySelector('.kk-famserver');
    if(note)note.textContent=srvOk?'':Z('unset');
  }
  function open(){
    if(!isAdm())return;
    ST.open=true;
    close(); /* rebuild */
    ST.open=true;
    var ov=document.createElement('div');
    ov.id='kk-fam-ov';ov.className='kk-famov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
    ov.innerHTML='<div class="kk-fampanel"><div class="kk-famhd"><h2>'+esc(Z('title'))+'</h2><button type="button" class="jg-btn" data-kkfamclose>'+esc(Z('close'))+'</button></div>'+
      '<p class="kk-famnote" style="padding-bottom:0">'+esc(Z('note'))+'</p>'+
      '<div class="kk-famtools">'+
        '<button type="button" class="chip" data-kkfamscope="here" aria-pressed="'+(ST.scope==='here')+'">'+esc(Z('here'))+'</button>'+
        '<button type="button" class="chip" data-kkfamscope="all" aria-pressed="'+(ST.scope==='all')+'">'+esc(Z('allR'))+'</button>'+
        '<input type="search" data-kkfamq placeholder="'+esc(Z('search'))+'" value="'+esc(ST.q)+'">'+
        '<span class="kk-famcount"></span>'+
      '</div>'+
      '<div class="kk-famlist"></div>'+
      '<div class="kk-famfoot"><span class="kk-fampage"></span><span class="kk-famserver"></span>'+
        '<span><button type="button" class="jg-btn" data-kkfamprev>'+esc(Z('prev'))+'</button> '+
        '<button type="button" class="jg-btn" data-kkfamnext>'+esc(Z('next'))+'</button> '+
        '<button type="button" class="jg-btn" data-kkfamexport>'+esc(Z('export'))+'</button></span></div></div>';
    document.body.appendChild(ov);
    paint();
  }

  async function pull(){
    var c=cli();if(!c)return;
    try{
      var r=await c.from('kubo_family').select('event_id,family');
      if(r.error){srvErr=r.error.message||String(r.error);srvOk=false;return;}
      var S={};(r.data||[]).forEach(function(x){if(x&&x.event_id&&(x.family==='yes'||x.family==='no'))S[x.event_id]=x.family;});
      SRV=S;srvOk=true;srvErr=null;
      window.kkApplyFamily();
    }catch(e){srvOk=false;srvErr=String(e&&e.message||e);}
  }
  async function write(id,val){
    if(val==null)delete LOCAL[id];else LOCAL[id]=val;
    saveLocal();
    window.kkApplyFamily();
    var c=cli();
    if(c&&isAdm()){
      try{
        var r=val==null?await c.from('kubo_family').delete().eq('event_id',id)
          :await c.from('kubo_family').upsert({event_id:id,family:val,set_by:(kkSB.uid&&kkSB.uid())||null,updated_at:new Date().toISOString()},{onConflict:'event_id'});
        if(!(r&&r.error)){if(val==null)delete SRV[id];else SRV[id]=val;srvOk=true;srvErr=null;}
        else srvErr=(r.error&&r.error.message)||'write failed';
      }catch(e){}
    }
    return true;
  }
  function setDecision(id,val){
    if(!isAdm())return {ok:false,reason:'not_admin'};
    Q=Q.then(function(){return write(id,val);});
    return Q;
  }
  function exportCsv(){
    if(!isAdm())return {ok:false,reason:'not_admin'};
    var dec=mergedDecisions(),lines=['event_id,family,name,region,source'];
    Object.keys(dec).sort().forEach(function(id){
      var x=evOf(id)||{id:id,n:'',r:''};
      var src=id in LOCAL?'local':(id in SRV?'server':'');
      function csv(s){return '"'+String(s==null?'':s).replace(/"/g,'""')+'"';}
      lines.push([csv(id),csv(dec[id]),csv(x.n||''),csv(x.r||''),csv(src)].join(','));
    });
    var blob=new Blob([lines.join('\n')],{type:'text/csv'});
    var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='kubo-family-decisions.csv';
    document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);
    return {ok:true,count:Object.keys(dec).length};
  }

  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest&&(e.target.closest('[data-kkfamrev]')||e.target.closest('[data-kkfamclose]')||e.target.closest('[data-kkfamset]')||e.target.closest('[data-kkfamscope]')||e.target.closest('[data-kkfamprev]')||e.target.closest('[data-kkfamnext]')||e.target.closest('[data-kkfamexport]'));
    if(!t){if(e.target&&e.target.id==='kk-fam-ov')close();return;}
    if(t.hasAttribute('data-kkfamrev')){e.preventDefault();if(isAdm())open();return;}
    if(t.hasAttribute('data-kkfamclose')){e.preventDefault();close();return;}
    if(t.hasAttribute('data-kkfamscope')){e.preventDefault();ST.scope=t.getAttribute('data-kkfamscope');ST.page=0;var ov=document.getElementById('kk-fam-ov');if(ov){ov.querySelectorAll('[data-kkfamscope]').forEach(function(b){b.setAttribute('aria-pressed',b===t?'true':'false');});}paint();return;}
    if(t.hasAttribute('data-kkfamprev')){e.preventDefault();ST.page--;paint();return;}
    if(t.hasAttribute('data-kkfamnext')){e.preventDefault();ST.page++;paint();return;}
    if(t.hasAttribute('data-kkfamexport')){e.preventDefault();exportCsv();return;}
    if(t.hasAttribute('data-kkfamset')){
      e.preventDefault();
      if(!isAdm())return;
      var id=t.getAttribute('data-id'),val=t.getAttribute('data-kkfamset');
      var msg=t.parentElement&&t.parentElement.querySelector('.jg-save');
      if(msg)msg.textContent=Z('saved');
      setDecision(id,val).then(function(){paint();try{if(typeof render==='function')render();}catch(e){};});
    }
  });
  document.addEventListener('input',function(e){
    if(e.target&&e.target.hasAttribute&&e.target.hasAttribute('data-kkfamq')){ST.q=e.target.value||'';ST.page=0;paint();}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ST.open)close();});

  function hookRender(){
    try{
      if(typeof render==='function'&&!render._kkFam){
        var _r=render;
        render=function(){try{ensureChip();ensureBtn();window.kkApplyFamily();}catch(e){}var out=_r.apply(this,arguments);try{ensureChip();ensureBtn();}catch(e){}return out;};
        render._kkFam=1;
      }
    }catch(e){}
    try{
      if(typeof applyLang==='function'&&!applyLang._kkFam){
        var _a=applyLang;
        applyLang=function(){var out=_a.apply(this,arguments);try{ensureChip();ensureBtn();var ov=document.getElementById('kk-fam-ov');if(ov&&ST.open){close();open();}}catch(e){}return out;};
        applyLang._kkFam=1;
      }
    }catch(e){}
  }

  /* phrases for L() */
  try{if(typeof JA==='object')Object.assign(JA,{'Family':'ファミリー','Family review':'ファミリーの確認'});}catch(e){}
  try{if(typeof ES==='object')Object.assign(ES,{'Family':'Familia','Family review':'Revisión familiar'});}catch(e){}
  try{if(typeof IT==='object')Object.assign(IT,{'Family':'Famiglia','Family review':'Revisione famiglia'});}catch(e){}
  try{
    if(typeof KKX_DATA==='object'){
      var extra={zh:{'Family':'家庭','Family review':'家庭審核'},de:{'Family':'Familie','Family review':'Familienprüfung'},pt:{'Family':'Família','Family review':'Revisão família'},nl:{'Family':'Familie','Family review':'Familiecontrole'},fr:{'Family':'Famille','Family review':'Revue famille'}};
      ['zh','de','pt','nl','fr','th','vi','id','ca','af','zu','mi','fj','sm','to'].forEach(function(l){if(KKX_DATA[l])KKX_DATA[l].D=Object.assign({},KKX_DATA[l].D||{},extra[l]);});
    }
  }catch(e){}

  try{
    if(typeof syncAdult==='function'&&!syncAdult._kkFam){
      var _sa=syncAdult;
      syncAdult=function(){var r=_sa.apply(this,arguments);try{ensureChip();}catch(e){}return r;};
      syncAdult._kkFam=1;
    }
  }catch(e){}
  hookRender();
  window.kkApplyFamily();
  ensureChip();
  ensureBtn();
  pull();
  try{if(window.kkSB&&kkSB.on)kkSB.on(function(){ensureBtn();pull();});}catch(e){}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){hookRender();ensureChip();ensureBtn();window.kkApplyFamily();});
  setTimeout(function(){hookRender();ensureChip();ensureBtn();},800);

  window.kkFamily={
    classify:classifyFamily,
    status:window.kkFamilyStatus,
    why:window.kkFamilyWhy,
    apply:window.kkApplyFamily,
    label:function(){return Lx('Family');},
    lang:lang,
    sync:function(){ensureChip();ensureBtn();},
    toggle:toggleFamily,
    open:open,
    close:close,
    set:setDecision,
    isAdmin:isAdm,
    exportCsv:exportCsv,
    decisions:mergedDecisions,
    isOpen:function(){return !!ST.open;},
    state:function(){return {family:typeof st!=='undefined'&&!!st.family,scope:ST.scope,q:ST.q,open:ST.open,srvOk:srvOk,srvErr:srvErr,local:LOCAL,server:SRV};}
  };
})();

