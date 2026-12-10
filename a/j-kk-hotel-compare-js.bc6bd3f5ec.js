
/* KK-HOTEL-COMPARE: side-by-side hotel comparison for regular visitors. */
(function(){
  "use strict";
  var KEY='kk-compare';
  var MAX=3;
  var US_CITY={'San Francisco':'bay','Oakland':'bay','Half Moon Bay':'bay','Menlo Park':'bay','Napa Valley':'bay','Healdsburg':'bay','Sacramento':'sac','Los Angeles':'la','San Diego':'sd','Fresno':'cc','Bakersfield':'cc','Santa Barbara':'cc','Monterey':'cc','Santa Cruz':'cc','San Luis Obispo':'cc','Palm Springs':'socal','Temecula':'socal','Lancaster':'socal','Big Bear Lake':'socal','Honolulu':'hi','Kāneʻohe':'hi','North Shore':'hi','Leeward Oʻahu':'hi','Haleʻiwa':'hi','Kailua (Oʻahu)':'hi','Kāʻanapali':'hi','Kahului':'hi','Nāpili':'hi','Lahaina':'hi','Wailuku':'hi','Kaunakakai':'hi','Wailea':'hi','Kīhei':'hi','Makawao':'hi','Kula':'hi','Paʻia':'hi','Haʻikū':'hi','Hāna':'hi','Kailua-Kona':'hi','Kona':'hi','Waikoloa':'hi','Waimea':'hi','Kohala':'hi','Princeville':'hi','Kapaʻa':'hi','Poʻipū':'hi','Līhuʻe':'hi','Hilo':'hi','Volcano':'hi','Puna':'hi','Kōloa':'hi','Hanalei':'hi','Honokaʻa':'hi','Hanapēpē':'hi','Lānaʻi City':'hi','Wailua':'hi','Seattle':'pnw','Portland':'pnw','Las Vegas':'lv','New York':'ny','Miami':'mia','Austin':'tx','Denver':'co','Atlanta':'atl','Salt Lake City':'slc','New Orleans':'nola'};
  var TYPE_LAB={'Five-star':'htFive','Resort':'htResort','Bed and breakfast':'htBnb','Hotel':'htHotel','Boutique':'htBoutique','Hostel':'htHostel','Inn & motel':'htInn','Guesthouse':'htGuest','Aparthotel':'htApart','Ryokan':'htRyokan','Capsule hotel':'htCapsule','Vacation rental':'htVac'};
  var I18N={
    en:{cmp:'Compare',cmpTitle:'Compare hotels',cmpCount:'{n} of 3 selected',cmpOpen:'Compare',cmpNeed2:'Pick at least 2 hotels to compare.',cmpMax:'You can compare up to 3 hotels. Remove one to add another.',cmpClear:'Clear',cmpClose:'Close',cmpRemove:'Remove',cmpPhoto:'Photo',cmpName:'Name',cmpCity:'City / area',cmpType:'Type',cmpRating:'Combined rating',cmpGoogle:'Google',cmpYelp:'Yelp',cmpReviews:'reviews',cmpPrice:'Price',cmpStars:'Stars',cmpDog:'Dog friendly',cmpPool:'Pool',cmpAddr:'Address',cmpMap:'Map',cmpSite:'Website',cmpBook:'Book',cmpYes:'Yes',cmpNo:'No',cmpUnknown:'Not listed',cmpBest:'Best',cmpShare:'Copy link',cmpShared:'Link copied',cmpNone:'Those hotels could not be found.'},
    es:{cmp:'Comparar',cmpTitle:'Comparar hoteles',cmpCount:'{n} de 3 seleccionados',cmpOpen:'Comparar',cmpNeed2:'Elige al menos 2 hoteles para comparar.',cmpMax:'Puedes comparar hasta 3 hoteles. Quita uno para añadir otro.',cmpClear:'Borrar',cmpClose:'Cerrar',cmpRemove:'Quitar',cmpPhoto:'Foto',cmpName:'Nombre',cmpCity:'Ciudad / zona',cmpType:'Tipo',cmpRating:'Puntuación combinada',cmpGoogle:'Google',cmpYelp:'Yelp',cmpReviews:'reseñas',cmpPrice:'Precio',cmpStars:'Estrellas',cmpDog:'Admite perros',cmpPool:'Piscina',cmpAddr:'Dirección',cmpMap:'Mapa',cmpSite:'Sitio web',cmpBook:'Reservar',cmpYes:'Sí',cmpNo:'No',cmpUnknown:'No indicado',cmpBest:'Mejor',cmpShare:'Copiar enlace',cmpShared:'Enlace copiado',cmpNone:'No se han encontrado esos hoteles.'},
    ja:{cmp:'比較',cmpTitle:'ホテルを比較',cmpCount:'3件中 {n} 件を選択',cmpOpen:'比較する',cmpNeed2:'比較するにはホテルを2件以上選んでください。',cmpMax:'比較できるのは3件までです。追加するには1件外してください。',cmpClear:'クリア',cmpClose:'閉じる',cmpRemove:'外す',cmpPhoto:'写真',cmpName:'名前',cmpCity:'都市 / エリア',cmpType:'タイプ',cmpRating:'総合評価',cmpGoogle:'Google',cmpYelp:'Yelp',cmpReviews:'件のクチコミ',cmpPrice:'価格帯',cmpStars:'星',cmpDog:'犬同伴OK',cmpPool:'プール',cmpAddr:'住所',cmpMap:'地図',cmpSite:'ウェブサイト',cmpBook:'予約',cmpYes:'あり',cmpNo:'なし',cmpUnknown:'未記載',cmpBest:'最高',cmpShare:'リンクをコピー',cmpShared:'コピーしました',cmpNone:'それらのホテルは見つかりませんでした。'},
    de:{cmp:'Vergleichen',cmpTitle:'Hotels vergleichen',cmpCount:'{n} von 3 ausgewählt',cmpOpen:'Vergleichen',cmpNeed2:'Wähle mindestens 2 Hotels zum Vergleichen.',cmpMax:'Du kannst bis zu 3 Hotels vergleichen. Entferne eines, um ein weiteres hinzuzufügen.',cmpClear:'Leeren',cmpClose:'Schließen',cmpRemove:'Entfernen',cmpPhoto:'Foto',cmpName:'Name',cmpCity:'Stadt / Gegend',cmpType:'Typ',cmpRating:'Kombinierte Bewertung',cmpGoogle:'Google',cmpYelp:'Yelp',cmpReviews:'Bewertungen',cmpPrice:'Preisniveau',cmpStars:'Sterne',cmpDog:'Hunde willkommen',cmpPool:'Pool',cmpAddr:'Adresse',cmpMap:'Karte',cmpSite:'Website',cmpBook:'Buchen',cmpYes:'Ja',cmpNo:'Nein',cmpUnknown:'Nicht angegeben',cmpBest:'Beste',cmpShare:'Link kopieren',cmpShared:'Link kopiert',cmpNone:'Diese Hotels wurden nicht gefunden.'},
    fr:{cmp:'Comparer',cmpTitle:'Comparer les hôtels',cmpCount:'{n} sur 3 sélectionnés',cmpOpen:'Comparer',cmpNeed2:'Choisissez au moins 2 hôtels à comparer.',cmpMax:'Vous pouvez comparer jusqu’à 3 hôtels. Retirez-en un pour en ajouter un autre.',cmpClear:'Effacer',cmpClose:'Fermer',cmpRemove:'Retirer',cmpPhoto:'Photo',cmpName:'Nom',cmpCity:'Ville / quartier',cmpType:'Type',cmpRating:'Note combinée',cmpGoogle:'Google',cmpYelp:'Yelp',cmpReviews:'avis',cmpPrice:'Prix',cmpStars:'Étoiles',cmpDog:'Chiens acceptés',cmpPool:'Piscine',cmpAddr:'Adresse',cmpMap:'Plan',cmpSite:'Site web',cmpBook:'Réserver',cmpYes:'Oui',cmpNo:'Non',cmpUnknown:'Non indiqué',cmpBest:'Meilleur',cmpShare:'Copier le lien',cmpShared:'Lien copié',cmpNone:'Ces hôtels sont introuvables.'},
    it:{cmp:'Confronta',cmpTitle:'Confronta hotel',cmpCount:'{n} di 3 selezionati',cmpOpen:'Confronta',cmpNeed2:'Scegli almeno 2 hotel da confrontare.',cmpMax:'Puoi confrontare fino a 3 hotel. Rimuovine uno per aggiungerne un altro.',cmpClear:'Cancella',cmpClose:'Chiudi',cmpRemove:'Rimuovi',cmpPhoto:'Foto',cmpName:'Nome',cmpCity:'Città / zona',cmpType:'Tipo',cmpRating:'Valutazione combinata',cmpGoogle:'Google',cmpYelp:'Yelp',cmpReviews:'recensioni',cmpPrice:'Prezzo',cmpStars:'Stelle',cmpDog:'Cani ammessi',cmpPool:'Piscina',cmpAddr:'Indirizzo',cmpMap:'Mappa',cmpSite:'Sito web',cmpBook:'Prenota',cmpYes:'Sì',cmpNo:'No',cmpUnknown:'Non indicato',cmpBest:'Migliore',cmpShare:'Copia link',cmpShared:'Link copiato',cmpNone:'Questi hotel non sono stati trovati.'},
    pt:{cmp:'Comparar',cmpTitle:'Comparar hotéis',cmpCount:'{n} de 3 selecionados',cmpOpen:'Comparar',cmpNeed2:'Escolha pelo menos 2 hotéis para comparar.',cmpMax:'Pode comparar até 3 hotéis. Remova um para adicionar outro.',cmpClear:'Limpar',cmpClose:'Fechar',cmpRemove:'Remover',cmpPhoto:'Foto',cmpName:'Nome',cmpCity:'Cidade / zona',cmpType:'Tipo',cmpRating:'Classificação combinada',cmpGoogle:'Google',cmpYelp:'Yelp',cmpReviews:'avaliações',cmpPrice:'Preço',cmpStars:'Estrelas',cmpDog:'Aceita cães',cmpPool:'Piscina',cmpAddr:'Morada',cmpMap:'Mapa',cmpSite:'Website',cmpBook:'Reservar',cmpYes:'Sim',cmpNo:'Não',cmpUnknown:'Não indicado',cmpBest:'Melhor',cmpShare:'Copiar ligação',cmpShared:'Ligação copiada',cmpNone:'Esses hotéis não foram encontrados.'},
    nl:{cmp:'Vergelijken',cmpTitle:'Hotels vergelijken',cmpCount:'{n} van 3 geselecteerd',cmpOpen:'Vergelijken',cmpNeed2:'Kies minstens 2 hotels om te vergelijken.',cmpMax:'Je kunt maximaal 3 hotels vergelijken. Verwijder er één om er een toe te voegen.',cmpClear:'Wissen',cmpClose:'Sluiten',cmpRemove:'Verwijderen',cmpPhoto:'Foto',cmpName:'Naam',cmpCity:'Stad / buurt',cmpType:'Type',cmpRating:'Gecombineerde score',cmpGoogle:'Google',cmpYelp:'Yelp',cmpReviews:'beoordelingen',cmpPrice:'Prijsniveau',cmpStars:'Sterren',cmpDog:'Honden welkom',cmpPool:'Zwembad',cmpAddr:'Adres',cmpMap:'Kaart',cmpSite:'Website',cmpBook:'Boeken',cmpYes:'Ja',cmpNo:'Nee',cmpUnknown:'Niet vermeld',cmpBest:'Beste',cmpShare:'Link kopiëren',cmpShared:'Link gekopieerd',cmpNone:'Die hotels zijn niet gevonden.'},
    zh:{cmp:'比較',cmpTitle:'比較飯店',cmpCount:'已選 {n} / 3 間',cmpOpen:'比較',cmpNeed2:'請至少選 2 間飯店再比較。',cmpMax:'最多可以比較 3 間飯店。請先移除一間再新增。',cmpClear:'清除',cmpClose:'關閉',cmpRemove:'移除',cmpPhoto:'照片',cmpName:'名稱',cmpCity:'城市 / 地區',cmpType:'類型',cmpRating:'綜合評分',cmpGoogle:'Google',cmpYelp:'Yelp',cmpReviews:'則評論',cmpPrice:'價位',cmpStars:'星級',cmpDog:'可帶狗狗',cmpPool:'泳池',cmpAddr:'地址',cmpMap:'地圖',cmpSite:'網站',cmpBook:'預訂',cmpYes:'有',cmpNo:'無',cmpUnknown:'未列出',cmpBest:'最佳',cmpShare:'複製連結',cmpShared:'已複製連結',cmpNone:'找不到這些飯店。'}
  ,"th":{"cmp":"เปรียบเทียบ","cmpTitle":"เปรียบเทียบโรงแรม","cmpCount":"เลือกแล้ว {n} จาก 3","cmpOpen":"เปรียบเทียบ","cmpNeed2":"เลือกอย่างน้อย 2 โรงแรมเพื่อเปรียบเทียบ","cmpMax":"เปรียบเทียบได้สูงสุด 3 โรงแรม ลบหนึ่งแห่งเพื่อเพิ่มแห่งอื่น","cmpClear":"ล้าง","cmpClose":"ปิด","cmpRemove":"ลบ","cmpPhoto":"รูปภาพ","cmpName":"ชื่อ","cmpCity":"เมือง / ย่าน","cmpType":"ประเภท","cmpRating":"คะแนนรวม","cmpGoogle":"Google","cmpYelp":"Yelp","cmpReviews":"รีวิว","cmpPrice":"ราคา","cmpStars":"ดาว","cmpDog":"พาสุนัขเข้าได้","cmpPool":"สระว่ายน้ำ","cmpAddr":"ที่อยู่","cmpMap":"แผนที่","cmpSite":"เว็บไซต์","cmpBook":"จอง","cmpYes":"ใช่","cmpNo":"ไม่ใช่","cmpUnknown":"ไม่ระบุ","cmpBest":"ดีที่สุด","cmpShare":"คัดลอกลิงก์","cmpShared":"คัดลอกลิงก์แล้ว","cmpNone":"ไม่พบโรงแรมเหล่านั้น"},"vi":{"cmp":"So sánh","cmpTitle":"So sánh khách sạn","cmpCount":"Đã chọn {n}/3","cmpOpen":"So sánh","cmpNeed2":"Chọn ít nhất 2 khách sạn để so sánh.","cmpMax":"Bạn có thể so sánh tối đa 3 khách sạn. Xóa một khách sạn để thêm khách sạn khác.","cmpClear":"Xóa","cmpClose":"Đóng","cmpRemove":"Xóa","cmpPhoto":"Ảnh","cmpName":"Tên","cmpCity":"Thành phố / địa bàn","cmpType":"Loại","cmpRating":"Điểm tổng hợp","cmpGoogle":"Google","cmpYelp":"Yelp","cmpReviews":"đánh giá","cmpPrice":"Giá","cmpStars":"Hạng sao","cmpDog":"Cho phép chó","cmpPool":"Hồ bơi","cmpAddr":"Địa chỉ","cmpMap":"Bản đồ","cmpSite":"Trang web","cmpBook":"Đặt","cmpYes":"Có","cmpNo":"Không","cmpUnknown":"Không ghi","cmpBest":"Tốt nhất","cmpShare":"Sao chép liên kết","cmpShared":"Đã sao chép liên kết","cmpNone":"Không tìm thấy các khách sạn đó."},"id":{"cmp":"Bandingkan","cmpTitle":"Bandingkan hotel","cmpCount":"{n} dari 3 dipilih","cmpOpen":"Bandingkan","cmpNeed2":"Pilih minimal 2 hotel untuk dibandingkan.","cmpMax":"Kamu bisa membandingkan hingga 3 hotel. Hapus satu untuk menambah yang lain.","cmpClear":"Hapus","cmpClose":"Tutup","cmpRemove":"Hapus","cmpPhoto":"Foto","cmpName":"Nama","cmpCity":"Kota / area","cmpType":"Jenis","cmpRating":"Nilai gabungan","cmpGoogle":"Google","cmpYelp":"Yelp","cmpReviews":"ulasan","cmpPrice":"Harga","cmpStars":"Bintang","cmpDog":"Ramah anjing","cmpPool":"Kolam renang","cmpAddr":"Alamat","cmpMap":"Peta","cmpSite":"Situs web","cmpBook":"Pesan","cmpYes":"Ya","cmpNo":"Tidak","cmpUnknown":"Tidak tercantum","cmpBest":"Terbaik","cmpShare":"Salin tautan","cmpShared":"Tautan disalin","cmpNone":"Hotel-hotel itu tidak ditemukan."},"ca":{"cmp":"Compara","cmpTitle":"Compara hotels","cmpCount":"{n} de 3 seleccionats","cmpOpen":"Compara","cmpNeed2":"Tria com a mínim 2 hotels per comparar.","cmpMax":"Pots comparar fins a 3 hotels. Treu-ne un per afegir-ne un altre.","cmpClear":"Esborra","cmpClose":"Tanca","cmpRemove":"Treu","cmpPhoto":"Foto","cmpName":"Nom","cmpCity":"Ciutat / zona","cmpType":"Tipus","cmpRating":"Valoració combinada","cmpGoogle":"Google","cmpYelp":"Yelp","cmpReviews":"ressenyes","cmpPrice":"Preu","cmpStars":"Estrelles","cmpDog":"S’hi admeten gossos","cmpPool":"Piscina","cmpAddr":"Adreça","cmpMap":"Mapa","cmpSite":"Web","cmpBook":"Reserva","cmpYes":"Sí","cmpNo":"No","cmpUnknown":"No indicat","cmpBest":"Millor","cmpShare":"Copia l’enllaç","cmpShared":"Enllaç copiat","cmpNone":"No s’han trobat aquests hotels."},"af":{"cmp":"Vergelyk","cmpTitle":"Vergelyk hotelle","cmpCount":"{n} van 3 gekies","cmpOpen":"Vergelyk","cmpNeed2":"Kies minstens 2 hotelle om te vergelyk.","cmpMax":"Jy kan tot 3 hotelle vergelyk. Verwyder een om nog een by te voeg.","cmpClear":"Maak skoon","cmpClose":"Maak toe","cmpRemove":"Verwyder","cmpPhoto":"Foto","cmpName":"Naam","cmpCity":"Stad / gebied","cmpType":"Soort","cmpRating":"Gekombineerde gradering","cmpGoogle":"Google","cmpYelp":"Yelp","cmpReviews":"resensies","cmpPrice":"Prys","cmpStars":"Sterre","cmpDog":"Hondvriendelik","cmpPool":"Swembad","cmpAddr":"Adres","cmpMap":"Kaart","cmpSite":"Webwerf","cmpBook":"Bespreek","cmpYes":"Ja","cmpNo":"Nee","cmpUnknown":"Nie gelys nie","cmpBest":"Beste","cmpShare":"Kopieer skakel","cmpShared":"Skakel gekopieer","cmpNone":"Daardie hotelle kon nie gevind word nie."},"zu":{"cmp":"Qhathanisa","cmpTitle":"Qhathanisa amahhotela","cmpCount":"{n} kwangu-3 akhethiwe","cmpOpen":"Qhathanisa","cmpNeed2":"Khetha okungenani amahhotela angu-2 ukuze uqhathanise.","cmpMax":"Ungaqhathanisa amahhotela afika ku-3. Susa elilodwa ukuze wengeze elinye.","cmpClear":"Sula","cmpClose":"Vala","cmpRemove":"Susa","cmpPhoto":"Isithombe","cmpName":"Igama","cmpCity":"Idolobha / indawo","cmpType":"Uhlobo","cmpRating":"Isilinganiso esihlanganisiwe","cmpGoogle":"Google","cmpYelp":"Yelp","cmpReviews":"izibuyekezo","cmpPrice":"Intengo","cmpStars":"Izinkanyezi","cmpDog":"Zamukela izinja","cmpPool":"Ichibi lokubhukuda","cmpAddr":"Ikheli","cmpMap":"Imephu","cmpSite":"Iwebhusayithi","cmpBook":"Bhukha","cmpYes":"Yebo","cmpNo":"Cha","cmpUnknown":"Akubhaliwe","cmpBest":"Okuhamba phambili","cmpShare":"Kopisha isixhumanisi","cmpShared":"Isixhumanisi sikopishiwe","cmpNone":"Lawo mahhotela awatholakalanga."},"mi":{"cmp":"Whakatairite","cmpTitle":"Whakatairitea ngā hōtēra","cmpCount":"{n} o te 3 kua tīpakohia","cmpOpen":"Whakatairite","cmpNeed2":"Kōwhiria kia 2 hōtēra, neke atu, hei whakatairite.","cmpMax":"Ka taea te whakatairite kia 3 hōtēra. Tangohia tētahi kia tāpiri i tētahi atu.","cmpClear":"Ūkuia","cmpClose":"Kati","cmpRemove":"Tangohia","cmpPhoto":"Whakaahua","cmpName":"Ingoa","cmpCity":"Tāone / takiwā","cmpType":"Momo","cmpRating":"Whakatauranga kotahi","cmpGoogle":"Google","cmpYelp":"Yelp","cmpReviews":"arotake","cmpPrice":"Utu","cmpStars":"Whetū","cmpDog":"Pai mō te kurī","cmpPool":"Puna kaukau","cmpAddr":"Wāhitau","cmpMap":"Mahere","cmpSite":"Pae tukutuku","cmpBook":"Tāpui","cmpYes":"Āe","cmpNo":"Kāo","cmpUnknown":"Kāore i rārangitia","cmpBest":"Pai rawa","cmpShare":"Tāruatia te hononga","cmpShared":"Kua tāruatia te hononga","cmpNone":"Kāore i kitea aua hōtēra."},"fj":{"cmp":"Vakatautauvatataka","cmpTitle":"Vakatautauvatataka na otela","cmpCount":"{n} mai na 3 e digitaki","cmpOpen":"Vakatautauvatataka","cmpNeed2":"Digitaka e rua se vuqa na otela mo vakatautauvatataka.","cmpMax":"E rawa ni o vakatautauvatataka e 3 ga na otela. Kauta laivi e dua mo vakuria e dua tale.","cmpClear":"Bokoca","cmpClose":"Sogota","cmpRemove":"Kauta laivi","cmpPhoto":"iTaba","cmpName":"Yaca","cmpCity":"Koro levu / tikina","cmpType":"Mataqali","cmpRating":"Ivakatagedegede kece","cmpGoogle":"Google","cmpYelp":"Yelp","cmpReviews":"ivakasama","cmpPrice":"Isau","cmpStars":"Kalokalo","cmpDog":"Ciqomi na koli","cmpPool":"Vanua ni qalo","cmpAddr":"Itikotiko","cmpMap":"Mape","cmpSite":"Mataveilawa","cmpBook":"Vakarautaka","cmpYes":"Io","cmpNo":"Sega","cmpUnknown":"Sega ni lisi","cmpBest":"Vinaka duadua","cmpShare":"Kopitaka na isema","cmpShared":"Sa kopitaki na isema","cmpNone":"A sega ni kunei na otela oya."},"sm":{"cmp":"Faʻatusatusa","cmpTitle":"Faʻatusatusa faletalimālō","cmpCount":"{n} o le 3 ua filifilia","cmpOpen":"Faʻatusatusa","cmpNeed2":"Filifili ia le itiiti ifo ma le 2 faletalimālō e faʻatusatusa.","cmpMax":"E mafai ona e faʻatusatusaina e oʻo i le 3 faletalimālō. Aveese se tasi e faʻaopoopo ai se isi.","cmpClear":"Faʻamama","cmpClose":"Tapuni","cmpRemove":"Aveese","cmpPhoto":"Ata","cmpName":"Igoa","cmpCity":"Taulaga / vaega","cmpType":"Ituaiga","cmpRating":"Togi tuʻufaʻatasi","cmpGoogle":"Google","cmpYelp":"Yelp","cmpReviews":"iloiloga","cmpPrice":"Tau","cmpStars":"Fetu","cmpDog":"Faʻatagaina maile","cmpPool":"Vaitaʻele","cmpAddr":"Tuatusi","cmpMap":"Faʻafanua","cmpSite":"Upega tafaʻilagi","cmpBook":"Faʻamau","cmpYes":"Ioe","cmpNo":"Leai","cmpUnknown":"E leʻi lisiina","cmpBest":"Sili","cmpShare":"Kopi le fesoʻotaʻiga","cmpShared":"Ua kopi le fesoʻotaʻiga","cmpNone":"E lē maua na faletalimālō."},"to":{"cmp":"Fakahoa","cmpTitle":"Fakahoa hōtele","cmpCount":"{n} ʻi he 3 kuo fili","cmpOpen":"Fakahoa","cmpNeed2":"Fili ha hōtele ʻe 2 pe lahi ange ke fakahoa.","cmpMax":"ʻE lava ke ke fakahoa ha hōtele ʻe 3. Toʻo ha taha ke tānaki ha taha kehe.","cmpClear":"Holoki","cmpClose":"Tāpuni","cmpRemove":"Toʻo","cmpPhoto":"Tā","cmpName":"Hingoa","cmpCity":"Kolo / feituʻu","cmpType":"Faʻahinga","cmpRating":"Maaka fakatahaʻi","cmpGoogle":"Google","cmpYelp":"Yelp","cmpReviews":"fakamatala","cmpPrice":"Totongi","cmpStars":"Fetuʻu","cmpDog":"Ngofua ʻa e kulī","cmpPool":"Pūlu kaukau","cmpAddr":"Tuʻasila","cmpMap":"Mape","cmpSite":"Uepisaiti","cmpBook":"Tauhi","cmpYes":"ʻIo","cmpNo":"ʻIkai","cmpUnknown":"ʻIkai ʻi he lisi","cmpBest":"Lelei taha","cmpShare":"Kopi ʻa e fehokotakiʻanga","cmpShared":"Kuo kopi ʻa e fehokotakiʻanga","cmpNone":"Naʻe ʻikai maʻu ʻa e ngaahi hōtele ko ia."}};

  function lg(){
    try{if(typeof st==='object'&&st&&st.lang&&I18N[st.lang])return st.lang;}catch(e){}
    try{if(window.st&&window.st.lang&&I18N[window.st.lang])return window.st.lang;}catch(e){}
    try{var hl=document.documentElement.lang;if(I18N[hl])return hl;}catch(e){}
    try{var k=localStorage.getItem('kk-lang');if(I18N[k])return k;}catch(e){}
    return 'en';
  }
  function T(k,o){var pack=I18N[lg()]||I18N.en;var s=(pack&&pack[k])||I18N.en[k]||k;if(o)for(var q in o)s=s.split('{'+q+'}').join(o[q]);return s;}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function safeUrl(u){try{var x=new URL(/^(https?:)/i.test(u||'')?u:'https://'+u);if(!/^https?:$/i.test(x.protocol))return '';x.protocol='https:';return x.href;}catch(e){return '';}}
  function hostOf(u){try{return new URL(safeUrl(u)||u).hostname.replace(/^www\./i,'');}catch(e){return '';}}
  function curR(){try{return st.r||'bay';}catch(e){return 'bay';}}
  function idOf(o){return (o.r||'')+'|'+(o.city||'')+'|'+(o.n||'');}

  var sel=[];
  var msgKey='';
  var hushHash=false;
  var shareTimer=0;

  function load(){
    try{
      var raw=JSON.parse(localStorage.getItem(KEY)||'[]');
      if(!Array.isArray(raw))return [];
      return raw.map(function(o){
        if(!o)return null;
        if(typeof o==='string'){var p=o.split('|');return p.length>=3?{r:p[0],city:p[1],n:p.slice(2).join('|')}:null;}
        return {r:o.r||'',city:o.city||o.c||'',n:o.n||o.name||''};
      }).filter(function(o){return o&&o.n&&o.city;}).slice(0,MAX);
    }catch(e){return [];}
  }
  function save(){
    try{localStorage.setItem(KEY,JSON.stringify(sel.map(function(o){return {r:o.r,city:o.city,n:o.n};})));}catch(e){}
  }

  function allHotels(){
    var rec=window.kkStayRec||{};
    var out=[];
    Object.keys(rec).forEach(function(rk){
      var cities=rec[rk];
      if(!cities||typeof cities!=='object'||Array.isArray(cities))return;
      Object.keys(cities).forEach(function(city){
        var arr=cities[city];
        if(!Array.isArray(arr))return;
        var region=rk==='us'?(US_CITY[city]||'us'):rk;
        arr.forEach(function(h){out.push({h:h,city:city,r:region});});
      });
    });
    return out;
  }
  function findHotel(r,city,n){
    var list=allHotels();
    var i,o,hit=null;
    for(i=0;i<list.length;i++){
      o=list[i];
      if(o.city===city&&o.h&&o.h.n===n){
        if(r&&o.r===r)return o;
        if(!hit)hit=o;
      }
    }
    return hit;
  }
  function resolve(item){var found=findHotel(item.r,item.city,item.n);return found?{h:found.h,city:found.city,r:found.r,n:found.h.n||item.n}:{h:null,city:item.city,r:item.r,n:item.n};}

  function typesOf(h){if(h&&Array.isArray(h.t)&&h.t.length)return h.t.slice();return ['Hotel'];}
  function typeLab(t){
    var k=TYPE_LAB[t];
    if(k&&window.kkEZ){try{var v=kkEZ(k);if(v&&v!==k)return v;}catch(e){}}
    return t;
  }
  function typeSym(t){
    if(typeof window.kkStayTypeSym==='function'){try{var s=window.kkStayTypeSym(t);if(s)return s;}catch(e){}}
    if(t==='Five-star')return '★';
    if(t==='Resort')return '🌴';
    return '';
  }
  function score(h){var g=h&&h.gr!=null?+h.gr:null,y=h&&h.yr!=null?+h.yr:null;return g!=null&&y!=null?(g+y)/2:(g!=null?g:y);}
  function fmtN(n){return Number(n||0).toLocaleString((lg()==='ja'?'ja-JP':lg()==='zh'?'zh-TW':lg()==='de'?'de-DE':lg()==='fr'?'fr-FR':lg()==='es'?'es':({"th":"th-TH","vi":"vi-VN","id":"id-ID","ca":"ca-ES","af":"af-ZA","zu":"zu-ZA","mi":"mi-NZ","fj":"fj-FJ","sm":"sm-WS","to":"to-TO"}[lg()]||'en-US')));}
  function poolVal(h){if(!h)return null;if(h.pool===true||h.hasPool===true||h.has_pool===true||h.pool==='yes'||h.pool===1)return true;if(h.pool===false||h.hasPool===false||h.has_pool===false||h.pool==='no'||h.pool===0)return false;return null;}
  function mapsUrl(h,city){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(((h&&h.n)||'')+' '+((h&&h.a)||'')+' '+(city||''));}
  function siteUrl(h,city){return safeUrl(h&&h.u)||mapsUrl(h,city);}
  function booksOf(h,city){try{if(window.kkStayBooks)return kkStayBooks(h,city)||[];}catch(e){}return [];}
  function bookLab(b){if(b&&b.p&&window.kkEZ){try{return kkEZ('bookOn',{p:b.p});}catch(e){}}if(window.kkEZ){try{return kkEZ('book');}catch(e){}}return T('cmpBook');}
  function siteLab(){if(window.kkEZ){try{return kkEZ('site');}catch(e){}}return T('cmpSite');}
  function mapLab(){if(window.kkEZ){try{return kkEZ('maps');}catch(e){}}return T('cmpMap');}

  function recFromEl(el){
    var host=el.closest('[data-kkstay-ref],[data-kkstay]')||el;
    var raw=host.getAttribute('data-kkstay-ref')||host.getAttribute('data-kkstay')||'';
    var cut=raw.lastIndexOf('|');
    if(cut<0)return null;
    var n=raw.slice(0,cut),city=raw.slice(cut+1),r=host.getAttribute('data-kkcmpr')||curR();
    var found=findHotel(r,city,n);
    if(found)return {h:found.h,city:found.city,r:found.r,n:(found.h&&found.h.n)||n};
    return {h:null,city:city,r:r,n:n};
  }

  function has(item){var id=idOf(item);return sel.some(function(s){return idOf(s)===id;});}

  function setMsg(k){msgKey=k||'';var el=document.getElementById('kk-cmp-msg');if(el)el.textContent=msgKey?T(msgKey):'';}

  function add(item){
    var n=item&&(item.n||(item.h&&item.h.n));
    if(!item||!n||!item.city)return false;
    item={r:item.r,city:item.city,n:n};
    if(has(item))return true;
    if(sel.length>=MAX){setMsg('cmpMax');paintTray();return false;}
    sel.push(item);
    save();setMsg('');paint();return true;
  }
  function remove(item){
    var id=idOf(item);
    sel=sel.filter(function(s){return idOf(s)!==id;});
    save();setMsg('');paint();
    if(document.getElementById('kk-cmp-ov')){
      if(sel.length>=2)renderOverlay();
      else closeOverlay(false);
    }
  }
  function clearAll(){sel=[];save();setMsg('');paint();closeOverlay(true);}

  function toggleFromEl(el,want){
    var rec=recFromEl(el);
    if(!rec)return;
    if(want){
      if(!add(rec)){
        var box=el.querySelector?el.querySelector('[data-kkcmp]'):null;
        if(el.matches&&el.matches('[data-kkcmp]'))box=el;
        if(box)box.checked=false;
        var lab=box&&box.closest('.kk-cmp-lab');
        if(lab)lab.classList.remove('is-on');
      }
    }else{
      remove(rec);
    }
  }

  function decorate(){
    var nodes=document.querySelectorAll('#list [data-kkstay]');
    nodes.forEach(function(node){
      if(node.closest('.kk-cmp-lab'))return;
      var card=node.classList.contains('kk-staycard')?node:node.closest('.kk-staycard');
      var wrap=node.closest('.kk-fwrap');
      if((card&&card.querySelector('[data-kkcmp]'))||(wrap&&wrap.querySelector('[data-kkcmp]'))||node.querySelector('[data-kkcmp]'))return;
      var lab=document.createElement('label');
      lab.className='kk-cmp-lab';
      lab.setAttribute('data-kkstay-ref',node.getAttribute('data-kkstay')||'');
      lab.setAttribute('data-kkcmpr',curR());
      lab.innerHTML='<input type="checkbox" data-kkcmp="1"><span class="kk-cmp-labt"></span>';
      lab.querySelector('.kk-cmp-labt').textContent=T('cmp');
      lab.addEventListener('click',function(e){e.stopPropagation();});
      lab.addEventListener('pointerdown',function(e){e.stopPropagation();});
      if(card){
        var art=card.querySelector('.kk-art')||card;
        art.appendChild(lab);
      }else if(wrap){
        var book=wrap.querySelector('.kk-fbook')||wrap;
        book.appendChild(lab);
      }else{
        return;
      }
    });
    syncChecks();
    relabel();
    paintTray();
  }

  function syncChecks(){
    document.querySelectorAll('#list [data-kkcmp]').forEach(function(box){
      var rec=recFromEl(box);
      var on=!!(rec&&has(rec));
      box.checked=on;
      var lab=box.closest('.kk-cmp-lab');
      if(lab)lab.classList.toggle('is-on',on);
    });
  }
  function relabel(){
    document.querySelectorAll('.kk-cmp-labt').forEach(function(t){t.textContent=T('cmp');});
    var open=document.getElementById('kk-cmp-open');if(open)open.textContent=T('cmpOpen');
    var clr=document.getElementById('kk-cmp-clear');if(clr)clr.textContent=T('cmpClear');
    var sh=document.getElementById('kk-cmp-share');if(sh&&!sh.dataset.copied)sh.textContent=T('cmpShare');
    var title=document.getElementById('kk-cmp-title');if(title)title.textContent=T('cmpTitle');
    var close=document.getElementById('kk-cmp-x');if(close)close.setAttribute('aria-label',T('cmpClose'));
    var count=document.getElementById('kk-cmp-count');if(count)count.textContent=T('cmpCount',{n:String(sel.length)});
    var m=document.getElementById('kk-cmp-msg');if(m)m.textContent=msgKey?T(msgKey):'';
  }

  function ensureTray(){
    var t=document.getElementById('kk-cmp-tray');
    if(t)return t;
    t=document.createElement('div');
    t.id='kk-cmp-tray';
    t.innerHTML='<div class="kk-cmp-tray-in"><div class="kk-cmp-count" id="kk-cmp-count"></div><div class="kk-cmp-picks" id="kk-cmp-picks"></div><div class="kk-cmp-acts"><button type="button" class="kk-cmp-btn pri" id="kk-cmp-open"></button><button type="button" class="kk-cmp-btn" id="kk-cmp-clear"></button></div><p class="kk-cmp-msg" id="kk-cmp-msg" aria-live="polite"></p></div>';
    document.body.appendChild(t);
    t.addEventListener('click',function(e){
      if(e.target.closest('#kk-cmp-open')){e.preventDefault();openOverlay();return;}
      if(e.target.closest('#kk-cmp-clear')){e.preventDefault();clearAll();return;}
      var rm=e.target.closest('[data-kkcmprm]');
      if(rm){e.preventDefault();remove({r:rm.dataset.r,city:rm.dataset.city,n:rm.dataset.n});}
    });
    return t;
  }
  function paintTray(){
    var t=ensureTray();
    document.documentElement.classList.toggle('kk-cmp-on',sel.length>0);
    t.setAttribute('aria-hidden',sel.length?'false':'true');
    var count=document.getElementById('kk-cmp-count');
    if(count)count.textContent=T('cmpCount',{n:String(sel.length)});
    var picks=document.getElementById('kk-cmp-picks');
    if(picks)picks.innerHTML=sel.map(function(o){
      return '<span class="kk-cmp-pick"><b>'+esc(o.n)+'</b><button type="button" class="kk-cmp-x" data-kkcmprm="1" data-r="'+esc(o.r)+'" data-city="'+esc(o.city)+'" data-n="'+esc(o.n)+'" aria-label="'+esc(T('cmpRemove'))+'">×</button></span>';
    }).join('');
    var open=document.getElementById('kk-cmp-open');
    if(open){open.textContent=T('cmpOpen');open.disabled=false;open.setAttribute('aria-disabled',sel.length<2?'true':'false');}
    var clr=document.getElementById('kk-cmp-clear');
    if(clr)clr.textContent=T('cmpClear');
    var m=document.getElementById('kk-cmp-msg');
    if(m)m.textContent=msgKey?T(msgKey):'';
  }

  function bestSet(vals,mode){
    var nums=[],i,v,best=null;
    for(i=0;i<vals.length;i++){
      v=vals[i];
      if(v==null||v===''||(typeof v==='number'&&!isFinite(v)))continue;
      nums.push({i:i,v:v});
    }
    if(nums.length<1)return {};
    if(mode==='truthy'){
      var any=nums.some(function(x){return !!x.v;});
      var anyNo=vals.some(function(x,idx){return vals[idx]===false||vals[idx]==null;});
      if(!any||!anyNo)return {};
      var out={};nums.forEach(function(x){if(x.v)out[x.i]=1;});return out;
    }
    best=nums[0].v;
    for(i=1;i<nums.length;i++){
      if(mode==='min'?nums[i].v<best:nums[i].v>best)best=nums[i].v;
    }
    var allSame=nums.every(function(x){return x.v===best;});
    if(allSame&&nums.length===vals.length)return {};
    if(allSame)return {};
    var set={};nums.forEach(function(x){if(x.v===best)set[x.i]=1;});return set;
  }
  function priceRank(p){if(!p)return null;var n=String(p).replace(/[^$€£¥]/g,'').length;return n||null;}

  function hashFrom(list){return '#kkcmp='+encodeURIComponent(JSON.stringify(list.map(function(o){return {r:o.r,c:o.city,n:o.n};})));}
  function listFromHash(){
    var h=location.hash||'';
    if(h.indexOf('#kkcmp=')!==0)return null;
    try{
      var raw=decodeURIComponent(h.slice(7));
      var arr=JSON.parse(raw);
      if(!Array.isArray(arr))return null;
      return arr.map(function(o){return {r:o.r||'',city:o.c||o.city||'',n:o.n||''};}).filter(function(o){return o.n&&o.city;}).slice(0,MAX);
    }catch(e){return null;}
  }
  function writeHash(list){
    var want=list&&list.length>=2?hashFrom(list):'';
    var cur=location.hash||'';
    var next;
    if(want){next=location.pathname+location.search+want;}
    else if(cur.indexOf('#kkcmp=')===0){next=location.pathname+location.search;}
    else return;
    if((location.pathname+location.search+cur)===next)return;
    hushHash=true;
    try{history.replaceState(null,'',next);}catch(e){try{location.hash=want?want.slice(1):'';}catch(x){}}
    setTimeout(function(){hushHash=false;},0);
  }

  function cell(html,best){return '<div class="kk-cmp-cell'+(best?' kk-cmp-best':'')+'">'+(html||esc(T('cmpUnknown')))+(best?'<span class="kk-cmp-bestmark">'+esc(T('cmpBest'))+'</span>':'')+'</div>';}
  function lab(k){return '<div class="kk-cmp-labcell">'+esc(T(k))+'</div>';}

  function renderOverlay(){
    var items=sel.map(resolve).filter(function(o){return o.h;});
    if(items.length<2){closeOverlay(false);setMsg('cmpNeed2');return;}
    var ov=document.getElementById('kk-cmp-ov');
    if(!ov){
      ov=document.createElement('div');
      ov.id='kk-cmp-ov';
      ov.setAttribute('role','dialog');
      ov.setAttribute('aria-modal','true');
      ov.innerHTML='<div class="kk-cmp-c"><div class="kk-cmp-h"><h2 id="kk-cmp-title"></h2><div class="kk-cmp-hacts"><button type="button" class="kk-cmp-share" id="kk-cmp-share"></button><button type="button" class="kk-cmp-xbtn" id="kk-cmp-x" aria-label="">×</button></div></div><div class="kk-cmp-scroll" id="kk-cmp-body"></div></div>';
      document.body.appendChild(ov);
      ov.addEventListener('click',function(e){
        if(e.target===ov){closeOverlay(true);return;}
        if(e.target.closest('#kk-cmp-x')){closeOverlay(true);return;}
        if(e.target.closest('#kk-cmp-share')){e.preventDefault();copyShare();return;}
        var rm=e.target.closest('[data-kkcmprm]');
        if(rm){e.preventDefault();remove({r:rm.dataset.r,city:rm.dataset.city,n:rm.dataset.n});}
      });
    }
    ov.setAttribute('aria-labelledby','kk-cmp-title');
    document.getElementById('kk-cmp-title').textContent=T('cmpTitle');
    var sh=document.getElementById('kk-cmp-share');
    sh.textContent=T('cmpShare');
    sh.dataset.copied='';
    document.getElementById('kk-cmp-x').setAttribute('aria-label',T('cmpClose'));

    var n=items.length;
    var ratings=items.map(function(o){return score(o.h);});
    var gScores=items.map(function(o){return o.h.gr!=null?+o.h.gr:null;});
    var yScores=items.map(function(o){return o.h.yr!=null?+o.h.yr:null;});
    var prices=items.map(function(o){return priceRank(o.h.p);});
    var stars=items.map(function(o){return o.h.st!=null?+o.h.st:null;});
    var dogs=items.map(function(o){return o.h.df===1?true:(o.h.df===0?false:null);});
    var pools=items.map(function(o){return poolVal(o.h);});
    var br=bestSet(ratings,'max'),bg=bestSet(gScores,'max'),by=bestSet(yScores,'max'),bp=bestSet(prices,'min'),bs=bestSet(stars,'max'),bd=bestSet(dogs,'truthy'),bpl=bestSet(pools,'truthy');

    function yn(v){return v===true?T('cmpYes'):v===false?T('cmpNo'):T('cmpUnknown');}
    function rateHtml(h){
      var c=score(h);
      if(c==null)return esc(T('cmpUnknown'));
      return '★'+(Math.round(c*10)/10).toFixed(1);
    }
    function gHtml(h){
      if(h.gr==null)return esc(T('cmpUnknown'));
      var s=String(h.gr);
      if(h.gn)s+=' ('+fmtN(h.gn)+' '+T('cmpReviews')+')';
      return esc(s);
    }
    function yHtml(h){
      if(h.yr==null)return esc(T('cmpUnknown'));
      var s=String(h.yr);
      if(h.yn)s+=' ('+fmtN(h.yn)+' '+T('cmpReviews')+')';
      return esc(s);
    }
    function typeHtml(h){
      return typesOf(h).map(function(t){
        var sy=typeSym(t);
        return (sy?'<span class="kk-cmp-sym">'+esc(sy)+'</span>':'')+esc(typeLab(t));
      }).join(' · ');
    }
    function booksHtml(o){
      var href=siteUrl(o.h,o.city);
      var own=safeUrl(o.h.u);
      var html='<div class="kk-cmp-books">';
      html+='<a class="kk-btn pri" href="'+esc(href)+'" target="_blank" rel="noopener">'+esc(own?siteLab():mapLab())+'</a>';
      booksOf(o.h,o.city).forEach(function(b){
        html+='<a class="kk-btn" data-kkbook="'+esc(b.id)+'" href="'+esc(b.href)+'" target="_blank" rel="noopener">'+esc(bookLab(b))+'</a>';
      });
      html+='</div>';
      return html;
    }
    function initials(name){return String(name||'').split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w.charAt(0);}).join('').toUpperCase()||'·';}

    var html='<div class="kk-cmp-grid" data-n="'+n+'" style="--n:'+n+'">';
    html+='<div class="kk-cmp-labcell">'+esc(T('cmpPhoto'))+'</div>';
    items.forEach(function(o){
      html+='<div class="kk-cmp-head"><div class="kk-cmp-art"><span class="kk-cmp-mono">'+esc(initials(o.h.n))+'</span>'+(o.h.p?'<span class="kk-cmp-pricebadge">'+esc(o.h.p)+'</span>':'')+'</div><button type="button" class="kk-cmp-rm" data-kkcmprm="1" data-r="'+esc(o.r)+'" data-city="'+esc(o.city)+'" data-n="'+esc(o.n)+'">'+esc(T('cmpRemove'))+'</button></div>';
    });
    html+=lab('cmpName');
    items.forEach(function(o){html+=cell('<div class="kk-cmp-name"><a href="'+esc(siteUrl(o.h,o.city))+'" target="_blank" rel="noopener">'+esc(o.h.n||'')+'</a></div>',false);});
    html+=lab('cmpCity');
    items.forEach(function(o){html+=cell(esc([o.h.a,o.city].filter(Boolean).join(' · ')),false);});
    html+=lab('cmpType');
    items.forEach(function(o){html+=cell(typeHtml(o.h),false);});
    html+=lab('cmpRating');
    items.forEach(function(o,i){html+=cell(rateHtml(o.h),!!br[i]);});
    html+=lab('cmpGoogle');
    items.forEach(function(o,i){html+=cell(gHtml(o.h),!!bg[i]);});
    html+=lab('cmpYelp');
    items.forEach(function(o,i){html+=cell(yHtml(o.h),!!by[i]);});
    html+=lab('cmpPrice');
    items.forEach(function(o,i){html+=cell(esc(o.h.p||T('cmpUnknown')),!!bp[i]);});
    html+=lab('cmpStars');
    items.forEach(function(o,i){html+=cell(o.h.st!=null?esc(String(o.h.st)):esc(T('cmpUnknown')),!!bs[i]);});
    html+=lab('cmpDog');
    items.forEach(function(o,i){html+=cell(esc(yn(o.h.df===1?true:(o.h.df===0?false:null))),!!bd[i]);});
    html+=lab('cmpPool');
    items.forEach(function(o,i){html+=cell(esc(yn(poolVal(o.h))),!!bpl[i]);});
    html+=lab('cmpAddr');
    items.forEach(function(o){
      var map=mapsUrl(o.h,o.city);
      var addr=o.h.a||o.city||T('cmpUnknown');
      html+=cell('<a class="kk-cmp-link" href="'+esc(map)+'" target="_blank" rel="noopener">'+esc(addr)+' · '+esc(T('cmpMap'))+'</a>',false);
    });
    html+=lab('cmpSite');
    items.forEach(function(o){
      var u=safeUrl(o.h.u);
      html+=cell(u?'<a class="kk-cmp-link" href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(hostOf(u)||T('cmpSite'))+'</a>':esc(T('cmpUnknown')),false);
    });
    html+=lab('cmpBook');
    items.forEach(function(o){html+=cell(booksHtml(o),false);});
    html+='</div>';
    document.getElementById('kk-cmp-body').innerHTML=html;
    writeHash(sel);
  }

  function openOverlay(){
    if(sel.length<2){setMsg('cmpNeed2');paintTray();return;}
    var ok=sel.some(function(s){return resolve(s).h;});
    if(sel.filter(function(s){return resolve(s).h;}).length<2){setMsg('cmpNone');paintTray();return;}
    renderOverlay();
  }
  function closeOverlay(clearHash){
    var ov=document.getElementById('kk-cmp-ov');
    if(ov)ov.remove();
    if(clearHash)writeHash([]);
  }
  function copyShare(){
    var url=location.origin+location.pathname+hashFrom(sel);
    function done(){var sh=document.getElementById('kk-cmp-share');if(!sh)return;sh.textContent=T('cmpShared');sh.dataset.copied='1';clearTimeout(shareTimer);shareTimer=setTimeout(function(){sh.textContent=T('cmpShare');sh.dataset.copied='';},1600);}
    try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done).catch(function(){window.prompt?window.prompt('',url):done();});return;}}catch(e){}
    done();
  }

  function paint(){syncChecks();paintTray();if(document.getElementById('kk-cmp-ov')&&sel.length>=2)renderOverlay();relabel();}

  function hookRender(){
    try{
      var rl=window.renderList;
      if(typeof rl!=='function'||rl.__kkCmp)return;
      var _rl=rl;
      window.renderList=function(){var ret=_rl.apply(this,arguments);try{decorate();}catch(e){}return ret;};
      window.renderList.__kkCmp=1;
    }catch(e){}
  }
  function hookLang(){
    try{
      var al=window.applyLang;
      if(typeof al!=='function'||al.__kkCmp)return;
      var _al=al;
      window.applyLang=function(){_al.apply(this,arguments);try{relabel();if(document.getElementById('kk-cmp-ov'))renderOverlay();decorate();}catch(e){}};
      window.applyLang.__kkCmp=1;
    }catch(e){}
  }
  function hookSetStays(){
    try{
      var s=window.kkSetStays;
      if(typeof s!=='function'||s.__kkCmp)return;
      window.kkSetStays=function(){var ret=s.apply(this,arguments);try{decorate();}catch(e){}return ret;};
      window.kkSetStays.__kkCmp=1;
    }catch(e){}
  }
  var listMo=null;
  function watchList(){
    var l=document.getElementById('list');
    if(!l||l.__kkCmpWatch)return;
    if(!listMo)listMo=new MutationObserver(function(){try{decorate();}catch(e){}});
    listMo.observe(l,{childList:true,subtree:false});
    l.__kkCmpWatch=1;
  }

  function onHash(){
    if(hushHash)return;
    var from=listFromHash();
    if(!from){if(document.getElementById('kk-cmp-ov'))closeOverlay(false);return;}
    sel=from.slice(0,MAX);
    save();
    paint();
    if(sel.length>=2)openOverlay();
  }

  document.addEventListener('change',function(e){
    var box=e.target&&e.target.closest&&e.target.closest('[data-kkcmp]');
    if(!box)return;
    e.stopPropagation();
    toggleFromEl(box,box.checked);
  },true);
  document.addEventListener('click',function(e){
    var lab=e.target&&e.target.closest&&e.target.closest('.kk-cmp-lab');
    if(lab)e.stopPropagation();
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&document.getElementById('kk-cmp-ov')){e.preventDefault();closeOverlay(true);}
  });
  window.addEventListener('hashchange',onHash);

  function boot(){
    hookRender();
    hookLang();
    hookSetStays();
    watchList();
    sel=load();
    var from=listFromHash();
    if(from&&from.length){sel=from.slice(0,MAX);save();}
    ensureTray();
    decorate();
    if(sel.length>=2&&from)openOverlay();
    else paintTray();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
  else boot();
  setTimeout(function(){hookRender();hookLang();hookSetStays();watchList();decorate();},0);
  setTimeout(function(){hookRender();hookLang();hookSetStays();watchList();decorate();},400);
  setTimeout(function(){hookRender();hookLang();hookSetStays();watchList();decorate();},1200);
  document.addEventListener('click',function(e){
    if(e.target&&e.target.closest&&e.target.closest('.kk-stays,[data-kkeview],.kk-sview')){
      setTimeout(function(){try{decorate();}catch(x){}},0);
      setTimeout(function(){try{decorate();}catch(x){}},300);
    }
  },true);
  window.kkHotelCompare={T:T,sel:function(){return sel.slice();},open:openOverlay,clear:clearAll,add:add,langs:I18N,relabel:relabel,decorate:decorate,lg:lg};
})();

