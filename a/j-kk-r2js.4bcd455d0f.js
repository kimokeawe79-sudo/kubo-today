(function(){
if(window.__kkr2)return;window.__kkr2=1;
const H=document.documentElement;H.classList.add('kk-r2');
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* icon sprite (Lucide-style, 1.75 stroke) */
const sp=document.createElement('div');
sp.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+
'<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>'+
'<symbol id="i-bookmark" viewBox="0 0 24 24"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></symbol>'+
'<symbol id="i-ticket" viewBox="0 0 24 24"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 11v2M13 17v2"/></symbol>'+
'<symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></symbol>'+
'<symbol id="i-car" viewBox="0 0 24 24"><path d="M19 17h2v-4.5a2 2 0 0 0-.6-1.4L18 9l-1.6-3.2A1.5 1.5 0 0 0 15 5H9a1.5 1.5 0 0 0-1.4.8L6 9l-2.4 2.1a2 2 0 0 0-.6 1.4V17h2"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/><path d="M9.5 17h5M6 9h12"/></symbol>'+
'<symbol id="i-food" viewBox="0 0 24 24"><path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3Zm0 0v7"/></symbol>'+
'<symbol id="i-calplus" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4"/></symbol>'+
'<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></symbol>'+
'<symbol id="i-share" viewBox="0 0 24 24"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4M12 2v13"/></symbol>'+
'<symbol id="i-more" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></symbol>'+
'<symbol id="i-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>'+
'<symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></symbol>'+
'<symbol id="i-star" viewBox="0 0 24 24"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></symbol>'+
'<symbol id="i-sparkles" viewBox="0 0 24 24"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></symbol>'+
'<symbol id="i-user" viewBox="0 0 24 24"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></symbol>'+
'<symbol id="i-alert" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></symbol>'+
'<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>'+
'<symbol id="i-music" viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></symbol>'+
'<symbol id="i-mic" viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"/></symbol>'+
'<symbol id="i-ball" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20M2 12h20"/></symbol>'+
'<symbol id="i-bag" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></symbol>'+
'<symbol id="i-tag" viewBox="0 0 24 24"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></symbol>'+
'</svg>';
document.body.appendChild(sp.firstChild);
const SP2=document.createElement('div');SP2.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-laugh" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M7.5 9.5h.01M16.5 9.5h.01"/><path d="M6.5 13.5h11a5.5 5.5 0 0 1-11 0z"/></symbol><symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></symbol><symbol id="i-violin" viewBox="0 0 24 24"><path d="M12 7c2.600 0 4 1.300 4 3.200 0 1.600-1.400 2-1.400 3.200 0 1.300 2 1.800 2 4C16.600 19.500 14.500 21 12 21s-4.600-1.500-4.600-3.600c0-2.200 2-2.700 2-4C9.400 12.200 8 11.800 8 10.200 8 8.300 9.400 7 12 7z"/><path d="M12 7V2M10 3.500h4M10.500 14h3M12 15v3"/></symbol><symbol id="i-piano" viewBox="0 0 24 24"><rect x="2.500" y="5" width="19" height="14" rx="2"/><path d="M8.800 12.500V19M15.200 12.500V19M7 5v7.500h3.600V5M13.400 5v7.500H17V5"/></symbol><symbol id="i-hat" viewBox="0 0 24 24"><path d="M3 15c3 1.500 15 1.500 18 0-1.500-1-2-2.500-2-4.500 0-3-1.600-4.500-3.500-4.500-1 0-1.500.8-3.500.8S9.500 6 8.500 6C6.600 6 5 7.500 5 10.500c0 2-.5 3.500-2 4.500z"/><path d="M5.500 12h13"/></symbol><symbol id="i-guitar" viewBox="0 0 24 24"><path d="m14.500 9.500 6-6M18 2l4 4"/><path d="M11.500 8.500c1.500-.5 3 .5 3 2.500 0 1.400-.8 2-.8 3.200 0 2.800-2.300 6.300-5.700 6.300-3 0-5.500-2-5.500-4.800 0-3 3.200-4.200 4.600-4.700 1.800-.6 3-1 4.400-2.500z"/><circle cx="9" cy="14.500" r="1"/></symbol><symbol id="i-leaf" viewBox="0 0 24 24"><path d="M11 20A7 7 0 0 1 9.800 6.100C15.500 5 17 4.500 19 2c1 2 2 4.200 2 8 0 5.500-4.800 10-10 10z"/><path d="M2 21c0-3 1.900-5.500 5-6.500C9.500 13.700 12 13 14 11"/></symbol><symbol id="i-sparkles" viewBox="0 0 24 24"><path d="M12 3l1.900 5.800L20 10.500l-6.100 1.700L12 18l-1.900-5.800L4 10.500l6.100-1.700z"/><path d="M19 15v4M17 17h4M5 3v3M3.500 4.500h3"/></symbol><symbol id="i-eq" viewBox="0 0 24 24"><path d="M4 10v4M8 6v12M12 3v18M16 8v8M20 11v2"/></symbol><symbol id="i-palm" viewBox="0 0 24 24"><path d="M12.500 21c-.3-5 .3-8 1.500-11"/><path d="M14 10C13 6.500 9.500 5 6 6.500c3-.5 5 .5 6.500 2.500"/><path d="M14 10c1-3 4-5 7.500-3.500-3-.2-5 .8-6.500 3"/><path d="M14 10c3 .2 5.500 2.500 5 5.500-1-2.300-3-3.500-5-4"/><path d="M14 10c-3 .5-5.500 3-4.500 6 .5-2.300 2.300-3.800 4.500-4.200"/><path d="M9 21h8"/></symbol><symbol id="i-flower" viewBox="0 0 24 24"><circle cx="12.00" cy="7.00" r="3.2"/><circle cx="16.76" cy="10.45" r="3.2"/><circle cx="14.94" cy="16.05" r="3.2"/><circle cx="9.06" cy="16.05" r="3.2"/><circle cx="7.24" cy="10.45" r="3.2"/><circle cx="12" cy="12" r="1.200"/></symbol><symbol id="i-heart" viewBox="0 0 24 24"><path d="M19 14c1.500-1.500 3-3.200 3-5.500A5.500 5.500 0 0 0 16.500 3C14.800 3 13.300 3.800 12 5.300 10.700 3.800 9.200 3 7.500 3A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7z"/></symbol><symbol id="i-disc" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3.500"/><path d="M12 12h.01M4.500 8.500A8 8 0 0 1 8.500 4.500"/></symbol><symbol id="i-maracas" viewBox="0 0 24 24"><ellipse cx="7" cy="8" rx="3.500" ry="4.500" transform="rotate(-30 7 8)"/><path d="m9.500 12 3.500 8.500"/><ellipse cx="17" cy="8" rx="3.500" ry="4.500" transform="rotate(30 17 8)"/><path d="m14.500 12-3.500 8.500"/></symbol><symbol id="i-disco" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 2v3M4 13h16M12 5v16M5.500 8.500c4 1.500 9 1.500 13 0M5.500 17.500c4-1.500 9-1.500 13 0"/></symbol><symbol id="i-harp" viewBox="0 0 24 24"><rect x="2.500" y="8" width="19" height="8" rx="2"/><path d="M7 8v8M11 8v8M15 8v8M19 8v8" opacity=".0"/><path d="M6.500 11h.01M10.500 11h.01M14.500 11h.01M18.500 11h.01M6.500 13.500h.01M10.500 13.500h.01M14.500 13.500h.01M18.500 13.500h.01"/></symbol><symbol id="i-church" viewBox="0 0 24 24"><path d="M12 2v5M10 4h4"/><path d="M12 7 5 12v10h14V12z"/><path d="M10 22v-5a2 2 0 0 1 4 0v5M2 22h20"/></symbol><symbol id="i-gift" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v14M19 12v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9"/><path d="M7.500 8a2.500 2.500 0 0 1 0-5C11 3 12 8 12 8s1-5 4.500-5a2.500 2.500 0 0 1 0 5"/></symbol><symbol id="i-trophy" viewBox="0 0 24 24"><path d="M6 4h12v6a6 6 0 0 1-12 0z"/><path d="M6 6H3v2a3 3 0 0 0 3 3M18 6h3v2a3 3 0 0 1-3 3M12 16v3M8 21h8M9 19h6"/></symbol><symbol id="i-store" viewBox="0 0 24 24"><path d="M3 9 5 3h14l2 6"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12.500V21h14v-8.500M10 21v-5h4v5"/></symbol><symbol id="i-tent" viewBox="0 0 24 24"><path d="M3 21 12 4l9 17z"/><path d="M12 4V2M9.500 21l2.500-5 2.500 5M12 16V8" opacity=".0"/><path d="M12 21v-6l-3.500 6M12 15l3.500 6"/></symbol><symbol id="i-utensils" viewBox="0 0 24 24"><path d="M7 2v8a2 2 0 0 1-2 2 2 2 0 0 1-2-2V2M5 2v20M7 2v20" opacity=".0"/><path d="M4 2v7a3 3 0 0 0 6 0V2M7 2v20M18 22V2c-2.500 1-4 4-4 8 0 2.500 1.500 4 4 4"/></symbol><symbol id="i-masks" viewBox="0 0 24 24"><path d="M3 4h11v7a5.500 5.500 0 0 1-11 0z"/><path d="M6 8h.01M11 8h.01M6 12c1.500 1.500 3.500 1.500 5 0"/><path d="M17 8h4v7a5 5 0 0 1-8 4"/><path d="M17.500 13h.01M20 13h.01" opacity=".0"/></symbol><symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.500"/><path d="M2.500 21v-1a6 6 0 0 1 6-6h1a6 6 0 0 1 6 6v1"/><circle cx="17" cy="9" r="2.800"/><path d="M17.500 14.200A5 5 0 0 1 21.500 19v2"/></symbol><symbol id="i-martini" viewBox="0 0 24 24"><path d="M3 3h18l-9 10z"/><path d="M12 13v8M7.500 21h9M7 7h10" /></symbol><symbol id="i-moon" viewBox="0 0 24 24"><path d="M20.500 14.500A8.500 8.500 0 0 1 9.500 3.500 9 9 0 1 0 20.500 14.500z"/><path d="M17 3v4M15 5h4"/></symbol><symbol id="i-feather" viewBox="0 0 24 24"><path d="M20.200 12.200a6 6 0 0 0-8.500-8.500L5 10.500V19h8.500z"/><path d="M16 8 2 22M17.500 15H9"/></symbol><symbol id="i-mountain" viewBox="0 0 24 24"><path d="m8 3 4 8 5-5 5 15H2z"/></symbol><symbol id="i-fish" viewBox="0 0 24 24"><path d="M2 12c3-5 8-6.500 13-4.500l3-3v5.500l3 3-3 3V17l-3-3c-5 2-10 .5-13-2z" opacity=".0"/><path d="M3 12c3-5 9-6 13-3l5-3v12l-5-3c-4 3-10 2-13-3z"/><path d="M7.500 11h.01"/></symbol></svg>';document.body.appendChild(SP2.firstChild);
const GEN={'hip-hop/rap':'mic','metal/punk':'bolt','classical':'violin','jazz':'piano','country/americana':'hat','rock':'guitar','folk/acoustic':'leaf','pop':'sparkles','electronic/dance':'eq','reggae/island':'palm','hawaiian':'flower','r&b/soul':'heart','indie/alternative':'disc','latin':'maracas','funk':'disco','blues':'harp','gospel':'church','holiday':'gift','other':'music'};
const CAT2={'comedy':'laugh','sports':'trophy','markets':'store','festivals':'tent','food & drink':'utensils','theater & arts':'masks','holiday':'gift','community':'users','nonprofit':'heart','nightlife':'moon','adult parties':'martini','burlesque':'feather','outdoors':'mountain','museums & aquariums':'fish'};
function glyphOf(ev,fb){if(!ev)return fb;const c=(ev.c||'').toLowerCase(),g=(ev.g||'').toLowerCase();if(c==='live music'||c==='nightlife'){if(GEN[g])return GEN[g];if(c==='nightlife')return 'moon';return 'music';}return CAT2[c]||fb;}

const D={"en": {"pickdate": "Pick a date", "tickets": "Tickets", "tfrom": "Tickets · from {p}", "tprice": "Tickets · {p}", "freeadd": "Free · Add to plans", "free": "FREE", "map": "Map", "rides": "Rides", "food": "Food", "cal": "Calendar", "more": "More", "share": "Share", "delivery": "Delivery", "eventpage": "Event page", "going": "Going", "unv": "Time unverified", "ver": "Verify", "ev1": "event", "evn": "events", "tonight": "Tonight", "today": "Today", "t0": "Events", "t1": "Roundup", "t2": "Food", "t3": "Saved", "t4": "My Korner", "where": "Where are you?", "info": "Info", "pick": "PICK", "kpick": "KUBO PICK", "freeb": "Free"}, "pt": {"pickdate": "Escolher data", "tickets": "Bilhetes", "tfrom": "Bilhetes · desde {p}", "tprice": "Bilhetes · {p}", "freeadd": "Grátis · Adicionar aos planos", "free": "GRÁTIS", "map": "Mapa", "rides": "Boleias", "food": "Comida", "cal": "Agenda", "more": "Mais", "share": "Partilhar", "delivery": "Entrega", "eventpage": "Página do evento", "going": "Vou", "unv": "Hora por confirmar", "ver": "Confirmar", "ev1": "evento", "evn": "eventos", "tonight": "Hoje à noite", "today": "Hoje", "t0": "Eventos", "t1": "Resumo", "t2": "Comida", "t3": "Guardados", "t4": "O meu Korner", "where": "Onde está?", "info": "Info", "pick": "ESCOLHA", "kpick": "ESCOLHA KUBO", "freeb": "Grátis"}, "es": {"pickdate": "Elegir fecha", "tickets": "Entradas", "tfrom": "Entradas · desde {p}", "tprice": "Entradas · {p}", "freeadd": "Gratis · Añadir a mis planes", "free": "GRATIS", "map": "Mapa", "rides": "Cómo ir", "food": "Comer", "cal": "Calendario", "more": "Más", "share": "Compartir", "delivery": "A domicilio", "eventpage": "Página del evento", "going": "Voy", "unv": "Hora sin confirmar", "ver": "Verificar", "ev1": "evento", "evn": "eventos", "tonight": "Esta noche", "today": "Hoy", "t0": "Eventos", "t1": "Resumen", "t2": "Comida", "t3": "Guardados", "t4": "Mi Korner", "where": "¿Dónde estás?", "info": "Info", "pick": "SELECCIÓN", "kpick": "SELECCIÓN KUBO", "freeb": "Gratis"}, "it": {"pickdate": "Scegli data", "tickets": "Biglietti", "tfrom": "Biglietti · da {p}", "tprice": "Biglietti · {p}", "freeadd": "Gratis · Aggiungi ai piani", "free": "GRATIS", "map": "Mappa", "rides": "Come arrivare", "food": "Cibo", "cal": "Calendario", "more": "Altro", "share": "Condividi", "delivery": "Consegna", "eventpage": "Pagina evento", "going": "Ci vado", "unv": "Orario da verificare", "ver": "Verifica", "ev1": "evento", "evn": "eventi", "tonight": "Stasera", "today": "Oggi", "t0": "Eventi", "t1": "Riepilogo", "t2": "Cibo", "t3": "Salvati", "t4": "Il mio Korner", "where": "Dove sei?", "info": "Info", "pick": "SCELTA", "kpick": "SCELTA KUBO", "freeb": "Gratis"}, "de": {"pickdate": "Datum wählen", "tickets": "Tickets", "tfrom": "Tickets · ab {p}", "tprice": "Tickets · {p}", "freeadd": "Kostenlos · Zu Plänen", "free": "GRATIS", "map": "Karte", "rides": "Anreise", "food": "Essen", "cal": "Kalender", "more": "Mehr", "share": "Teilen", "delivery": "Lieferung", "eventpage": "Eventseite", "going": "Ich komme", "unv": "Zeit unbestätigt", "ver": "Prüfen", "ev1": "Event", "evn": "Events", "tonight": "Heute Abend", "today": "Heute", "t0": "Events", "t1": "Überblick", "t2": "Essen", "t3": "Gespeichert", "t4": "Mein Korner", "where": "Wo bist du?", "info": "Info", "pick": "PICK", "kpick": "KUBO PICK", "freeb": "Gratis"}, "nl": {"pickdate": "Kies datum", "tickets": "Tickets", "tfrom": "Tickets · vanaf {p}", "tprice": "Tickets · {p}", "freeadd": "Gratis · Toevoegen aan plannen", "free": "GRATIS", "map": "Kaart", "rides": "Vervoer", "food": "Eten", "cal": "Agenda", "more": "Meer", "share": "Delen", "delivery": "Bezorging", "eventpage": "Evenementpagina", "going": "Ik ga", "unv": "Tijd niet bevestigd", "ver": "Check", "ev1": "evenement", "evn": "evenementen", "tonight": "Vanavond", "today": "Vandaag", "t0": "Events", "t1": "Overzicht", "t2": "Eten", "t3": "Bewaard", "t4": "Mijn Korner", "where": "Waar ben je?", "info": "Info", "pick": "PICK", "kpick": "KUBO PICK", "freeb": "Gratis"}, "ja": {"pickdate": "日付を選ぶ", "tickets": "チケット", "tfrom": "チケット · {p}〜", "tprice": "チケット · {p}", "freeadd": "無料 · 予定に追加", "free": "無料", "map": "地図", "rides": "移動", "food": "グルメ", "cal": "カレンダー", "more": "その他", "share": "共有", "delivery": "デリバリー", "eventpage": "イベントページ", "going": "行く", "unv": "時間未確認", "ver": "要確認", "ev1": "件", "evn": "件", "tonight": "今夜", "today": "今日", "t0": "イベント", "t1": "まとめ", "t2": "グルメ", "t3": "保存", "t4": "マイKorner", "where": "地域を選択", "info": "情報", "pick": "おすすめ", "kpick": "クボのおすすめ", "freeb": "無料"}};const LOC={"en": "en-US", "pt": "pt-PT", "es": "es-ES", "it": "it-IT", "de": "de-DE", "nl": "nl-NL", "ja": "ja-JP", "zh": "zh-TW", "fr": "fr-FR"};
D.zh={"pickdate": "選擇日期", "tickets": "票券", "tfrom": "票券・{p} 起", "tprice": "票券・{p}", "freeadd": "免費・加入行程", "free": "免費", "map": "地圖", "rides": "交通", "food": "美食", "cal": "日曆", "more": "更多", "share": "分享", "delivery": "外送", "eventpage": "活動頁面", "going": "我要去", "unv": "時間未確認", "ver": "待確認", "ev1": "場活動", "evn": "場活動", "tonight": "今晚", "today": "今天", "t0": "活動", "t1": "總整理", "t2": "美食", "t3": "已收藏", "t4": "我的 Korner", "where": "你在哪裡？", "info": "資訊", "pick": "精選", "kpick": "KUBO 精選", "freeb": "免費"};
D.fr={"pickdate": "Choisir une date", "tickets": "Billets", "tfrom": "Billets · dès {p}", "tprice": "Billets · {p}", "freeadd": "Gratuit · Ajouter au programme", "free": "GRATUIT", "map": "Carte", "rides": "Trajets", "food": "Manger", "cal": "Calendrier", "more": "Plus", "share": "Partager", "delivery": "Livraison", "eventpage": "Page de l’événement", "going": "J’y vais", "unv": "Heure non vérifiée", "ver": "Vérifier", "ev1": "événement", "evn": "événements", "tonight": "Ce soir", "today": "Aujourd’hui", "t0": "Événements", "t1": "Récap", "t2": "Manger", "t3": "Enregistrés", "t4": "Mon Korner", "where": "Où es-tu ?", "info": "Infos", "pick": "CHOIX", "kpick": "CHOIX KUBO", "freeb": "Gratuit"};
const lg=()=>(typeof st!=='undefined'&&st&&D[st.lang])?st.lang:'en';const T=k=>(D[lg()][k]!=null?D[lg()][k]:D.en[k]);
const nEv=n=>lg()==='ja'?n+'件':n+' '+(n===1?T('ev1'):T('evn'));
const ic=(n,c)=>'<svg class="kk-i '+(c||'')+'" aria-hidden="true"><use href="#i-'+n+'"/></svg>';
const CATS=[[/comed/,'comedy','mic'],[/sport|game|match|football|soccer|basket|baseball/,'sports','ball'],[/market|food|fair|festival|bazaar|swap/,'markets','bag'],[/music|nightlife|concert|dj|club|jazz|rock|hip|opera|orchestra/,'music','music']];
function catOf(t){t=(t||'').toLowerCase();for(const c of CATS)if(c[0].test(t))return c;return [null,'other','ticket'];}
const MON={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};
function wkd(m,d){const n=new Date();let y=n.getFullYear();let t=new Date(y,m,d);if(t-n<-60*864e5)t=new Date(y+1,m,d);if(t-n>300*864e5)t=new Date(y-1,m,d);return t.toLocaleDateString(LOC[lg()]||'en-US',{weekday:'short'}).replace(/\.$/,'').toUpperCase();}
let EVM=null,EVN=0;
function evOf(id){try{if(typeof EV==='undefined'||!EV)return null;if(!EVM||EVN!==EV.length){EVM=new Map();EV.forEach(x=>{if(x&&x.id)EVM.set(x.id,x)});EVN=EV.length;}return EVM.get(id)||null;}catch(e){return null;}}
/* ---------- header, region sheet ---------- */
function buildHeader(){
  const header=$('header');if(!header||$('.kk-hdr'))return;
  const hdr=document.createElement('div');hdr.className='kk-hdr';
  hdr.innerHTML='<a class="kk-wm" href="#" aria-label="KUBO" onclick="window.scrollTo(0,0);return false">KUB<span class="o"></span></a><div class="kk-hr"><button type="button" class="kk-regpill" aria-haspopup="dialog"><i class="dot"></i><span class="kk-rn">Region</span>'+ic('chev')+'</button><button type="button" class="kk-avatar" aria-label="Account">'+ic('user')+'</button></div>';
  header.insertBefore(hdr,header.firstChild);
  const wm0=$('.kk-wm',hdr);$$('.kubo-torii',header).slice().reverse().forEach(t=>{if(t.closest('.kk-hdr'))return;const c=t.cloneNode(true);c.classList.add('kk-torii');c.removeAttribute('style');wm0.insertBefore(c,wm0.firstChild);});
  const bg=document.createElement('div');bg.className='kk-sheetbg';bg.hidden=true;
  bg.innerHTML='<div class="kk-sheet" role="dialog" aria-label="Region"><div class="kk-sh-h"><b>Where are you?</b><button type="button" class="kk-sh-x" aria-label="Close">'+ic('x')+'</button></div><div class="kk-sh-body"></div><div class="kk-sh-menu"></div></div>';
  header.appendChild(bg);
  const body=$('.kk-sh-body',bg);
  $$('header > .tabs').forEach(t=>body.appendChild(t));
  const menu=$('.kk-sh-menu',bg);
  [['.kx-sug','Suggest an event or restaurant'],['.kx-rev','Review suggestions'],['.kq-tool','My Korner'],['.kk-prof','Sign in']].forEach(([sel,lab])=>{
    const b=document.createElement('button');b.type='button';b.textContent=lab;b.dataset.kkmenu=sel;menu.appendChild(b);});
  const open=()=>{bg.hidden=false;$$('.kk-sh-menu button',bg).forEach(b=>{const o=$(b.dataset.kkmenu);b.hidden=!o||o.hidden||o.offsetParent===null&&getComputedStyle(o).display==='none'&&false;});};
  const close=()=>{bg.hidden=true;};
  hdr.addEventListener('click',e=>{
    if(e.target.closest('.kk-regpill'))open();
    else if(e.target.closest('.kk-avatar')){const p=$('.kk-prof');if(p)p.click();}
  });
  bg.addEventListener('click',e=>{
    if(e.target===bg||e.target.closest('.kk-sh-x'))close();
    const m=e.target.closest('[data-kkmenu]');if(m){close();const o=$(m.dataset.kkmenu);if(o)o.click();}
    if(e.target.closest('[data-r]'))setTimeout(close,160);
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
}
function paintRegion(){
  const n=$('.kk-rn');if(!n)return;
  const b=$$('.kk-sheet .tabs [data-r][aria-pressed="true"]').find(x=>{const t=x.closest('.tabs');return !t.hidden&&t.style.display!=='none'&&x.dataset.r!=='adult';});
  const c=$$('.kk-sheet .tabs.country [aria-pressed="true"]')[0];
  const t=(b&&b.textContent.trim())||(c&&c.textContent.trim().replace(/^[^\wÀ-ɏ]+/,''))||'Region';
  const t2=window.kkPillText?kkPillText(t):t;if(n.textContent!==t2)n.textContent=t2;if(n.title!==t)n.title=t;if(window.kkPillFit)kkPillFit();
}
/* ---------- filters: quick chips, filter dot ---------- */
const QC=[['Today','#when [data-w="today"]'],['This weekend','#when [data-w="weekend"]'],['Free','#entry [data-v="free"]'],['Tickets','#entry [data-v="paid"]'],['Next 7 days','#when [data-w="week"]']];
function buildQuick(){
  const F=$('.filters');if(!F||$('.kk-qrow',F))return;
  const r=document.createElement('div');r.className='kk-qrow';
  r.innerHTML=QC.map((q,i)=>'<button type="button" class="chip" data-kkq="'+i+'" aria-pressed="false">'+q[0]+'</button>').join('');
  const first=F.firstElementChild;first.after(r);
  r.addEventListener('click',e=>{const b=e.target.closest('[data-kkq]');if(!b)return;const o=$(QC[b.dataset.kkq][1]);if(o)o.click();setTimeout(syncFilters,40);});
}
function syncFilters(){
  const F=$('.filters');if(!F)return;
  $$('.kk-qrow [data-kkq]',F).forEach(b=>{const o=$(QC[b.dataset.kkq][1]);const v=o&&o.getAttribute('aria-pressed')==='true'?'true':'false';if(b.getAttribute('aria-pressed')!==v)b.setAttribute('aria-pressed',v);});
  const rows=$$('.frow',F);
  const on=$$('#entry [aria-pressed="true"],#group [aria-pressed="true"],#genreRow .chip[aria-pressed="true"],.frow:nth-child(4) .chip[aria-pressed="true"]',F).some(b=>!/^(all|by date)/i.test(b.textContent.trim()));
  const fb=$('.kk-fbtn',F);if(fb)fb.classList.toggle('kk-fon',on);
}

/* ---------- pick a calendar date ---------- */
function dateIdxOf(v){const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||'');return m?Math.round(Date.UTC(+m[1],+m[2]-1,+m[3])/864e5):null;}
function dateLabel(v){const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||'');if(!m)return '';const d=new Date(+m[1],+m[2]-1,+m[3]);return d.toLocaleDateString(LOC[lg()]||'en-US',{weekday:'short',month:'short',day:'numeric'});}
function ymd(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
let dateVal='';
function applyDate(v){
  const i=dateIdxOf(v);
  if(i==null){clearDate();return;}
  dateVal=v;st.dateIdx=i;st.when='date';st.area='all';
  try{render();}catch(e){}
  setTimeout(()=>{syncDate();syncFilters();},30);
}
function clearDate(){
  dateVal='';st.dateIdx=null;
  if(st.when==='date')st.when='month';
  $$('.kk-dateinp').forEach(i=>{i.value='';});
  try{render();}catch(e){}
  setTimeout(()=>{syncDate();syncFilters();},30);
}
function mkDateInput(){
  const i=document.createElement('input');i.type='date';i.className='kk-dateinp';i.setAttribute('aria-label',T('pickdate'));
  const t=new Date();i.min=ymd(t);const mx=new Date(t.getTime()+400*864e5);i.max=ymd(mx);
  i.addEventListener('change',()=>applyDate(i.value));
  i.addEventListener('click',()=>{try{i.showPicker&&i.showPicker();}catch(e){}});
  return i;
}
function buildDate(){
  const F=$('.filters');if(!F||$('.kk-datechip',F))return;
  const chip=document.createElement('span');chip.className='kk-datechip chip';chip.innerHTML=ic('calplus')+'<span class="kk-dl"></span>';chip.appendChild(mkDateInput());
  const w=$('#when');if(w&&w.parentElement)w.after(chip);
  const ico=document.createElement('span');ico.className='kk-dateico';ico.innerHTML=ic('calplus');ico.appendChild(mkDateInput());
  const fb=$('.kk-fbtn',F);if(fb)fb.before(ico);
  const x=document.createElement('button');x.type='button';x.className='kk-datex';x.hidden=true;x.innerHTML=ic('cal')+'<span></span>'+ic('x');
  x.addEventListener('click',clearDate);
  const q=$('.kk-qrow',F);if(q)q.prepend(x);
}
function syncDate(){
  const F=$('.filters');if(!F)return;
  if(st.when!=='date'&&st.dateIdx!=null){st.dateIdx=null;dateVal='';$$('.kk-dateinp').forEach(i=>{i.value='';});}
  const on=st.when==='date'&&st.dateIdx!=null;
  const lab=on?dateLabel(dateVal):'';
  const dc=$('.kk-datechip',F);if(dc){if(dc.getAttribute('aria-pressed')!==(on?'true':'false'))dc.setAttribute('aria-pressed',on?'true':'false');dc.classList.toggle('kk-on',on);const l=$('.kk-dl',dc);const t=on?lab:T('pickdate');if(l.textContent!==t)l.textContent=t;}
  const di=$('.kk-dateico',F);if(di){di.classList.toggle('kk-on',on);if(di.getAttribute('aria-label')!==T('pickdate'))di.setAttribute('aria-label',T('pickdate'));}
  const dx=$('.kk-datex',F);if(dx){if(dx.hidden!==!on)dx.hidden=!on;const sp=$('span',dx);if(sp.textContent!==lab)sp.textContent=lab;}
  $$('.kk-dateinp',F).forEach(i=>{if(i.title!==T('pickdate'))i.title=T('pickdate');});
}
/* ---------- day headers ---------- */
function decDay(d){
  const h=$('h2',d);if(!h||h.dataset.kk)return;h.dataset.kk='1';
  const n=$$('article.ev',d).length;h.dataset.n=nEv(n);
  const parts=h.textContent.trim().split(/\s*·\s*/);let main=parts[0];
  const m=main.match(/^(\w+),\s+(\w+ \d+)$/);if(m&&lg()==='en')main=m[1].slice(0,3)+', '+m[2];
  let tw='Today';try{tw=L('Today')}catch(e){}const isT=parts.length>1&&(parts[parts.length-1]===tw||parts[parts.length-1]==='Today');
  h.innerHTML='<span>'+(isT?'<em>'+esc(T('today'))+'</em>':'')+esc(main)+'</span>';
}
/* ---------- event card ---------- */
function decEv(a){
  if(a.dataset.kk)return;const main=$('.main',a);if(!main)return;a.dataset.kk='1';a.classList.add('kk-card');
  const cat=$('.tags .cat',a)?.textContent.trim()||'';const genre=$('.tags .genre',a)?.textContent.trim()||'';
  const ev0=evOf($('[data-save]',a)?.dataset.save);const ci=catOf((ev0&&ev0.c)||(cat+' '+genre));const key=ci[1],glyph=glyphOf(ev0,ci[2]);a.dataset.category=key;a.dataset.genre=((ev0&&ev0.g)||'').toLowerCase();
  const dn=($('.date b',a)?.textContent||'').trim(),mo=($('.date span',a)?.textContent||'').trim();
  let wk='';const nd=($('.kk-nd',a)?.textContent||'').match(/(\d+)\/(\d+)/);if(nd)wk=wkd(+nd[1]-1,+nd[2]);
  const txt=a.textContent;const isPick=!!$('.badge,.kk-pickb',a)||/KUBO Pick/i.test($('.tags',a)?.textContent||'');
  const price=($('.side .price',a)?.textContent||'').trim();
  const free=!!$('.np',a)||/^free\b/i.test(price);
  const buy=$('.side .buy',a),src=$('.side .src',a);
  if(isPick)a.classList.add('is-pick');
  /* meta */
  const meta=($('.meta',a)?.textContent||'').trim();const parts=meta.split(' · ');
  const venue=parts.length>1?parts[parts.length-1]:parts[0];const time=parts.length>1?parts.slice(0,-1).join(' · '):'';
  const vp=venue.split(', ');const v1=vp.shift();const city=vp.join(', ');
  const unv=/see source|tba|tbc|tbd/i.test(time);
  /* art */
  const chip=isPick?'<span class="kk-badge-pick">'+ic('star')+esc(($('.badge',a)?.textContent||T('kpick')).trim().toUpperCase())+'</span>':free?'<span class="kk-badge-free">'+esc(T('free'))+'</span>':(genre||cat)?'<span class="kk-badge-n">'+esc(genre||cat)+'</span>':'';
  const art=document.createElement('div');art.className='kk-art';
  art.innerHTML='<div class="kk-art-top"><div class="kk-date"><span class="d">'+esc(dn.padStart(2,'0'))+'</span><span class="m">'+esc((wk?wk+' · ':'')+mo)+'</span></div>'+chip+'</div>'+ic(glyph,'kk-glyph');
  const th=document.createElement('div');th.className='kk-th';th.innerHTML=ic(glyph);
  a.insertBefore(th,a.firstChild);a.insertBefore(art,a.firstChild);if(window.kxPhoto)kxPhoto(ev0,art,th);
  /* card meta */
  const m2=document.createElement('div');m2.className='kk-meta2';
  m2.innerHTML='<div>'+ic('pin')+'<span><b>'+esc(v1||'')+'</b>'+(city?' · '+esc(city):'')+'</span></div>'+(time?'<div>'+ic('clock')+'<span>'+esc(time)+'</span></div>':'');
  const cat2=document.createElement('div');cat2.className='kk-cat2';
  cat2.innerHTML='<span class="kk-dot">'+esc([cat,genre].filter(Boolean).join(' · ')||'Event')+'</span>'+(unv?'<span class="verify" title="">'+ic('alert')+esc(T('unv'))+'</span>':'');
  const sub=document.createElement('div');sub.className='kk-sub';sub.textContent=[venue,(!unv&&time)?time:''].filter(Boolean).join(' · ');
  const rc=document.createElement('div');rc.className='kk-rowcat';
  rc.innerHTML='<span class="kk-dot">'+esc(genre||cat||'Event')+'</span>'+(unv?'<span class="verify">'+ic('alert')+esc(T('ver'))+'</span>':'')+(/^[\$€£¥]|from/i.test(price)?'<span class="kk-price">'+esc(price)+'</span>':free?'<span class="kk-price">'+esc(T('freeb'))+'</span>':'');
  const title=$('.title',main);title.after(m2);m2.after(cat2);cat2.after(sub);sub.after(rc);
  /* primary buttons (proxies keep every original handler) */
  const saveO=$('[data-save]',a);const sv=saveO&&saveO.getAttribute('aria-pressed')==='true'?'true':'false';
  const pri=document.createElement('div');pri.className='kk-primary';
  let priHtml='';
  if(free&&saveO)priHtml='<button type="button" class="kk-btn pri" data-kkp="[data-save]">'+ic('calplus')+esc(T('freeadd'))+'</button>';
  else if(buy){const lbl=/^[\$€£¥]/.test(price)?T('tfrom').replace('{p}',price):(/from|desde|ab |da |vanaf|〜/i.test(price)?T('tprice').replace('{p}',price):T('tickets'));priHtml='<a class="kk-btn pri" href="'+esc(buy.getAttribute('href'))+'" target="_blank" rel="noopener">'+ic('ticket')+esc(lbl)+'</a>';}
  else if(src)priHtml='<a class="kk-btn pri" href="'+esc(src.getAttribute('href'))+'" target="_blank" rel="noopener">'+ic('ticket')+esc(T('eventpage'))+'</a>';
  if(saveO)priHtml+='<button type="button" class="kk-btn ico kk-save" data-kkp="[data-save]" aria-pressed="'+sv+'" aria-label="Save event">'+ic('bookmark')+'</button>';
  pri.innerHTML=priHtml;
  /* secondary row */
  const mapA=$('.jg-eatrow a.jg-eat',a);
  const sec=document.createElement('div');sec.className='kk-sec';
  sec.innerHTML=(mapA?'<a class="kk-s" href="'+esc(mapA.getAttribute('href'))+'" target="_blank" rel="noopener">'+ic('pin')+esc(T('map'))+'</a>':'')+
    '<button type="button" class="kk-s" data-kkm="rides" aria-expanded="false">'+ic('car')+esc(T('rides'))+'</button>'+
    '<button type="button" class="kk-s" data-kkm="food" aria-expanded="false">'+ic('food')+esc(T('food'))+'</button>'+
    '<button type="button" class="kk-s" data-kkm="cal" aria-expanded="false">'+ic('calplus')+esc(T('cal'))+'</button>'+
    '<button type="button" class="kk-s" data-kkm="more" aria-expanded="false">'+ic('more')+esc(T('more'))+'</button>';
  const cal=document.createElement('div');cal.className='kk-pop';cal.dataset.pop='cal';cal.hidden=true;
  let ch='';$$('.acts a.act',a).forEach(l=>{const h=l.getAttribute('href')||'';if(/calendar\.google/.test(h))ch+='<a class="kk-pi" href="'+esc(h)+'" target="_blank" rel="noopener">'+ic('cal')+'Google</a>';else if(/outlook/.test(h))ch+='<a class="kk-pi" href="'+esc(h)+'" target="_blank" rel="noopener">'+ic('cal')+'Outlook</a>';});
  if($('[data-ics]',a))ch+='<button type="button" class="kk-pi" data-kkp="[data-ics]">'+ic('cal')+'Apple</button>';
  cal.innerHTML=ch;
  const more=document.createElement('div');more.className='kk-pop';more.dataset.pop='more';more.hidden=true;
  let mh='';
  if($('[data-share]',a))mh+='<button type="button" class="kk-pi" data-kkp="[data-share]">'+ic('share')+esc(T('share'))+'</button>';
  if($('[data-jgdel]',a))mh+='<button type="button" class="kk-pi" data-kkp="[data-jgdel]">'+ic('bag')+esc(T('delivery'))+'</button>';
  const sp2=$('.acts a.spot',a);if(sp2)mh+='<a class="kk-pi" href="'+esc(sp2.getAttribute('href'))+'" target="_blank" rel="noopener">'+ic('music')+'Spotify</a>';
  if(src)mh+='<a class="kk-pi" href="'+esc(src.getAttribute('href'))+'" target="_blank" rel="noopener">'+ic('tag')+esc(T('eventpage'))+'</a>';
  if($('[data-ks="going"]',a))mh+='<button type="button" class="kk-pi" data-kkp="[data-ks=&quot;going&quot;]">'+ic('star')+esc(T('going'))+'</button>';
  more.innerHTML=mh;
  const rdp=document.createElement('div');rdp.className='kk-pop kk-pop-rides';rdp.dataset.pop='rides';rdp.hidden=true;
  const fdp=document.createElement('div');fdp.className='kk-pop kk-pop-food';fdp.dataset.pop='food';fdp.hidden=true;
  const wrap=$('.kk-eatwrap',main);
  const anchor=wrap||main.lastElementChild;
  if(wrap){wrap.before(pri);pri.after(sec);sec.after(cal);cal.after(more);more.after(rdp);rdp.after(fdp);}else{main.appendChild(pri);main.appendChild(sec);main.appendChild(cal);main.appendChild(more);main.appendChild(rdp);main.appendChild(fdp);}
  /* phone row actions */
  const ra=document.createElement('div');ra.className='kk-rowact';
  let rh='';
  if(saveO)rh+='<button type="button" class="kk-save" data-kkp="[data-save]" aria-pressed="'+sv+'" aria-label="Save event">'+ic('bookmark')+'</button>';
  if(free&&saveO)rh+='<button type="button" class="kk-pill" data-kkp="[data-save]">'+esc(T('freeb'))+'</button>';
  else if(buy)rh+='<a class="kk-pill" href="'+esc(buy.getAttribute('href'))+'" target="_blank" rel="noopener">'+esc(T('tickets'))+'</a>';
  else if(src)rh+='<a class="kk-pill" href="'+esc(src.getAttribute('href'))+'" target="_blank" rel="noopener">'+esc(T('info'))+'</a>';
  ra.innerHTML=rh;a.appendChild(ra);
}
/* ---------- picks ---------- */
function decPick(b){
  if(b.dataset.kk)return;b.dataset.kk='1';
  const bd=$('.badge',b);const bt=(bd?bd.textContent:'KUBO Pick').trim();
  const title=$('b',b)?.textContent||'';const when=$('.pk-when',b)?.textContent.trim()||'';let time=$('.pk-time',b)?.textContent.trim()||'';
  const where=$('.pk-where',b)?.textContent.trim()||'';const ke=$('.pk-kind',b);
  const kind=ke?[...ke.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim():'';
  const ev0=evOf(b.dataset.kkev);const ci=catOf((ev0&&ev0.c)||kind);b.dataset.category=ci[1];const pg=glyphOf(ev0,ci[2]);
  let lab='';const m=when.match(/([A-Za-z]{3})[a-z]*\.?\s+(\d+)/);
  if(m&&MON[m[1].toLowerCase()]!=null)lab=wkd(MON[m[1].toLowerCase()],+m[2])+' · '+m[1].toUpperCase()+' '+m[2];else lab=when.toUpperCase();
  const tm=time.match(/^(\d{1,2})(?::(\d\d))?\s*(am|pm)$/i);if(tm)lab+=' · '+tm[1]+(tm[2]&&tm[2]!=='00'?':'+tm[2]:'')+' '+tm[3].toUpperCase();
  const isPick=!/for you|para ti|para si|per te|für dich|voor jou|あなた/i.test(bt);
  const pid=b.dataset.kkev||'';b.innerHTML='<span class="pk-art">'+ic(pg,'kk-glyph pk-glyph')+'<span class="pk-bm" role="button" tabindex="0" data-kkpk="'+esc(pid)+'" aria-pressed="false" aria-label="Save">'+ic('bookmark')+'</span>'+(isPick?'<span class="kk-badge-pick">'+ic('star')+esc(lg()==='en'?'KUBO PICK':bt.toUpperCase())+'</span>':'<span class="kk-badge-n">'+esc(bt.toUpperCase())+'</span>')+'<span class="pk-dt">'+esc(lab)+'</span></span><span class="pk-bd"><b>'+esc(title)+'</b><span class="pk-wh">'+esc(where)+'</span><span class="kk-dot">'+esc(kind)+'</span></span>';
}
/* ---------- tab bar ---------- */
const TABS=[['Events','cal','[data-kkgo="events"]'],['Roundup','sparkles','[data-kkgo="weekend"]'],['Food','food','[data-kkgo="food"]'],['Saved','bookmark','#savedBtn'],['My Korner','user','[data-kkgo="korner"]']];
function buildTabs(){
  if($('.kk-tabbar'))return;const nav=document.createElement('nav');nav.className='kk-tabbar';nav.setAttribute('aria-label','Main');
  nav.innerHTML=TABS.map((t,i)=>'<button type="button" class="kk-tab" data-kkt="'+i+'"'+(i===0?' aria-current="page"':'')+'>'+ic(t[1])+'<span class="kk-tl">'+esc(T('t'+i))+'</span></button>').join('');
  document.body.appendChild(nav);
  nav.addEventListener('click',e=>{const b=e.target.closest('[data-kkt]');if(!b)return;const t=TABS[b.dataset.kkt];const o=$(t[2]);
    $$('.kk-tab',nav).forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','page');if(o)o.click();});
}
/* ---------- proxy + popover clicks ---------- */
document.addEventListener('click',e=>{
  const p=e.target.closest('[data-kkp]');
  if(p){const a=p.closest('article.ev');const o=a&&$(p.dataset.kkp,a);if(o){e.preventDefault();e.stopPropagation();o.click();setTimeout(()=>{if(a.isConnected)syncSaves(a);},60);}return;}
  const m=e.target.closest('[data-kkm]');
  if(m){e.preventDefault();e.stopPropagation();const a=m.closest('article.ev');const want=m.dataset.kkm;const pop=$('.kk-pop[data-pop="'+want+'"]',a);
    const open=pop.hidden;$$('.kk-pop',a).forEach(x=>x.hidden=true);$$('[data-kkm]',a).forEach(x=>x.setAttribute('aria-expanded','false'));
    if(open){pop.hidden=false;m.setAttribute('aria-expanded','true');}}
},true);
document.addEventListener('click',e=>{const k=e.target.closest&&e.target.closest('[data-kkpk]');if(!k)return;e.preventDefault();e.stopPropagation();
  const l=$('#list');if(!l)return;const t=document.createElement('button');t.type='button';t.hidden=true;t.dataset.save=k.dataset.kkpk;l.appendChild(t);t.click();t.remove();setTimeout(sched,80);},true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('[data-kkpk]')){e.preventDefault();e.target.closest('[data-kkpk]').click();}},true);
function syncPickSaves(){$$('.pk-bm').forEach(k=>{let on=false;try{on=typeof SAVED!=='undefined'&&SAVED.has(k.dataset.kkpk);}catch(e){}const v=on?'true':'false';if(k.getAttribute('aria-pressed')!==v)k.setAttribute('aria-pressed',v);});}
function syncSaves(a){const o=$('[data-save]',a);if(!o)return;const v=o.getAttribute('aria-pressed')==='true'?'true':'false';$$('.kk-save',a).forEach(b=>{if(b.getAttribute('aria-pressed')!==v)b.setAttribute('aria-pressed',v);});}/*KK-PERF:r2-loops*/

/* ---------- description under the title, in the reader's language ---------- */
const LEDE_US={"en": "What\u2019s happening in your city: live music, comedy, sports, street fairs and farmers markets, from Seattle down the West Coast to San Diego and Hawai\u02bbi, plus Las Vegas, Texas, Colorado, Salt Lake City, New Orleans, Atlanta, Miami and New York.", "es": "Lo que pasa en tu ciudad: m\u00fasica en directo, comedia, deportes, ferias callejeras y mercados de productores, desde Seattle por toda la costa oeste hasta San Diego y Hawai\u02bbi, adem\u00e1s de Las Vegas, Texas, Colorado, Salt Lake City, Nueva Orleans, Atlanta, Miami y Nueva York.", "it": "Cosa succede nella tua citt\u00e0: musica dal vivo, comicit\u00e0, sport, fiere di strada e mercati contadini, da Seattle gi\u00f9 lungo la costa ovest fino a San Diego e alle Hawai\u02bbi, pi\u00f9 Las Vegas, Texas, Colorado, Salt Lake City, New Orleans, Atlanta, Miami e New York.", "ja": "\u3042\u306a\u305f\u306e\u8857\u3067\u4eca\u8d77\u304d\u3066\u3044\u308b\u3053\u3068\u3002\u30e9\u30a4\u30d6\u97f3\u697d\u3001\u30b3\u30e1\u30c7\u30a3\u3001\u30b9\u30dd\u30fc\u30c4\u3001\u30b9\u30c8\u30ea\u30fc\u30c8\u30d5\u30a7\u30a2\u3001\u30d5\u30a1\u30fc\u30de\u30fc\u30ba\u30de\u30fc\u30b1\u30c3\u30c8\u3092\u3001\u30b7\u30a2\u30c8\u30eb\u304b\u3089\u897f\u6d77\u5cb8\u6cbf\u3044\u306b\u30b5\u30f3\u30c7\u30a3\u30a8\u30b4\u3068\u30cf\u30ef\u30a4\u307e\u3067\u3001\u3055\u3089\u306b\u30e9\u30b9\u30d9\u30ac\u30b9\u3001\u30c6\u30ad\u30b5\u30b9\u3001\u30b3\u30ed\u30e9\u30c9\u3001\u30bd\u30eb\u30c8\u30ec\u30a4\u30af\u30b7\u30c6\u30a3\u3001\u30cb\u30e5\u30fc\u30aa\u30fc\u30ea\u30f3\u30ba\u3001\u30a2\u30c8\u30e9\u30f3\u30bf\u3001\u30de\u30a4\u30a2\u30df\u3001\u30cb\u30e5\u30fc\u30e8\u30fc\u30af\u307e\u3067\u3054\u7d39\u4ecb\u3057\u307e\u3059\u3002", "de": "Was in deiner Stadt los ist: Livemusik, Comedy, Sport, Stra\u00dfenfeste und Wochenm\u00e4rkte, von Seattle die Westk\u00fcste hinunter bis San Diego und Hawai\u02bbi, dazu Las Vegas, Texas, Colorado, Salt Lake City, New Orleans, Atlanta, Miami und New York.", "pt": "O que se passa na sua cidade: m\u00fasica ao vivo, com\u00e9dia, desporto, feiras de rua e mercados de produtores, de Seattle at\u00e9 San Diego ao longo da costa oeste e no Havai, al\u00e9m de Las Vegas, Texas, Colorado, Salt Lake City, Nova Orle\u00e3es, Atlanta, Miami e Nova Iorque.", "nl": "Wat er speelt in jouw stad: livemuziek, comedy, sport, straatfeesten en boerenmarkten, van Seattle langs de westkust tot San Diego en Hawai\u02bbi, plus Las Vegas, Texas, Colorado, Salt Lake City, New Orleans, Atlanta, Miami en New York.", "zh": "\u57ce\u5e02\u88e1\u6b63\u5728\u767c\u751f\u7684\u4e8b\uff1a\u73fe\u5834\u97f3\u6a02\u3001\u812b\u53e3\u79c0\u3001\u9ad4\u80b2\u8cfd\u4e8b\u3001\u8857\u982d\u5e02\u96c6\u8207\u8fb2\u592b\u5e02\u96c6\uff0c\u7bc4\u570d\u5f9e\u897f\u96c5\u5716\u6cbf\u897f\u5cb8\u5357\u4e0b\u5230\u8056\u5730\u7259\u54e5\u8207\u590f\u5a01\u5937\uff0c\u53e6\u6db5\u84cb\u62c9\u65af\u7dad\u52a0\u65af\u3001\u5fb7\u5dde\u3001\u79d1\u7f85\u62c9\u591a\u3001\u9e7d\u6e56\u57ce\u3001\u7d10\u5967\u826f\u3001\u4e9e\u7279\u862d\u5927\u3001\u9081\u963f\u5bc6\u8207\u7d10\u7d04\u3002", "fr": "Ce qui se passe dans ta ville : concerts, humour, sport, f\u00eates de rue et march\u00e9s de producteurs, de Seattle jusqu\u2019\u00e0 San Diego et Hawai\u02bbi en longeant la c\u00f4te ouest, plus Las Vegas, le Texas, le Colorado, Salt Lake City, La Nouvelle-Orl\u00e9ans, Atlanta, Miami et New York."};
const LEDE_X={"pt": {"en": "What’s on in Portugal: concerts, club nights, festivals, football, markets, food and museums, from Lisbon and Porto to the Algarve, Madeira and the Azores.", "es": "Qué pasa en Portugal: conciertos, noches de club, festivales, fútbol, mercados, gastronomía y museos, de Lisboa y Oporto al Algarve, Madeira y las Azores.", "it": "Cosa succede in Portogallo: concerti, serate in discoteca, festival, calcio, mercati, cibo e musei, da Lisbona e Porto all’Algarve, a Madeira e alle Azzorre.", "ja": "ポルトガル各地のライブ、クラブ、フェス、サッカー、市場、グルメ、美術館を、リスボンとポルトからアルガルヴェ、マデイラ、アゾレス諸島まで。", "de": "Was in Portugal los ist: Konzerte, Clubnächte, Festivals, Fußball, Märkte, Essen und Museen, von Lissabon und Porto bis zur Algarve, Madeira und den Azoren.", "pt": "O que se passa em Portugal: concertos, noites de clube, festivais, futebol, mercados, gastronomia e museus, de Lisboa e do Porto ao Algarve, à Madeira e aos Açores.", "nl": "Wat er te doen is in Portugal: concerten, clubnachten, festivals, voetbal, markten, eten en musea, van Lissabon en Porto tot de Algarve, Madeira en de Azoren.", "zh": "葡萄牙活動總覽：演唱會、夜店派對、音樂節、足球、市集、美食與博物館，從里斯本、波多到阿爾加維、馬德拉與亞速群島。", "fr": "Ce qui se passe au Portugal : concerts, soirées en club, festivals, football, marchés, gastronomie et musées, de Lisbonne et Porto à l’Algarve, Madère et les Açores."}, "jp": {"en": "What’s on across Japan: concerts, club nights, festivals, food events and illuminations, in Tokyo, Osaka, Kyoto, Okinawa and more.", "es": "Qué pasa en todo Japón: conciertos, clubes, festivales, eventos gastronómicos e iluminaciones en Tokio, Osaka, Kioto, Okinawa y más.", "it": "Cosa succede in tutto il Giappone: concerti, serate in club, festival, eventi gastronomici e luminarie a Tokyo, Osaka, Kyoto, Okinawa e non solo.", "ja": "日本各地のライブ、クラブ、フェス、グルメイベント、イルミネーションを、東京、大阪、京都、沖縄などで。", "de": "Was in ganz Japan los ist: Konzerte, Clubnächte, Festivals, Food-Events und Illuminationen in Tokio, Osaka, Kyoto, Okinawa und mehr.", "pt": "O que se passa em todo o Japão: concertos, noites de clube, festivais, eventos gastronómicos e iluminações, em Tóquio, Osaka, Quioto, Okinawa e muito mais.", "nl": "Wat er in heel Japan te doen is: concerten, clubnachten, festivals, foodevenementen en lichtshows in Tokio, Osaka, Kyoto, Okinawa en meer.", "zh": "日本各地活動總覽：演唱會、夜店派對、音樂節、美食活動與燈光秀，遍及東京、大阪、京都、沖繩等地。", "fr": "Ce qui se passe partout au Japon : concerts, soirées en club, festivals, événements gastronomiques et illuminations à Tokyo, Osaka, Kyoto, Okinawa et ailleurs."}, "uk": {"en": "What’s on across the United Kingdom: concerts, club nights, festivals, Christmas markets, Premier League and Scottish football, rugby, comedy, West End theatre, food and museums, from London and Manchester to Edinburgh, Glasgow, Cardiff and Belfast.", "es": "Qué pasa en el Reino Unido: conciertos, clubes, festivales, mercadillos navideños, Premier League y fútbol escocés, rugby, comedia, teatro del West End, gastronomía y museos, de Londres y Mánchester a Edimburgo, Glasgow, Cardiff y Belfast.", "it": "Cosa succede nel Regno Unito: concerti, serate in club, festival, mercatini di Natale, Premier League e calcio scozzese, rugby, comicità, teatro del West End, cibo e musei, da Londra e Manchester a Edimburgo, Glasgow, Cardiff e Belfast.", "ja": "イギリス各地のコンサート、クラブ、フェス、クリスマスマーケット、プレミアリーグとスコットランドのサッカー、ラグビー、コメディ、ウエストエンドの舞台、グルメ、美術館を、ロンドンやマンチェスターからエディンバラ、グラスゴー、カーディフ、ベルファストまで。", "de": "Was im Vereinigten Königreich los ist: Konzerte, Clubnächte, Festivals, Weihnachtsmärkte, Premier League und schottischer Fußball, Rugby, Comedy, West-End-Theater, Essen und Museen, von London und Manchester bis Edinburgh, Glasgow, Cardiff und Belfast.", "pt": "O que se passa no Reino Unido: concertos, noites de clube, festivais, mercados de Natal, Premier League e futebol escocês, râguebi, comédia, teatro do West End, gastronomia e museus, de Londres e Manchester a Edimburgo, Glasgow, Cardiff e Belfast.", "nl": "Wat er te doen is in het Verenigd Koninkrijk: concerten, clubnachten, festivals, kerstmarkten, Premier League en Schots voetbal, rugby, comedy, West End-theater, eten en musea, van Londen en Manchester tot Edinburgh, Glasgow, Cardiff en Belfast.", "zh": "英國活動總覽：演唱會、夜店派對、音樂節、聖誕市集、英超與蘇格蘭足球、橄欖球、喜劇、西區劇場、美食與博物館，從倫敦、曼徹斯特到愛丁堡、格拉斯哥、卡地夫與貝爾法斯特。", "fr": "Ce qui se passe au Royaume-Uni : concerts, soirées en club, festivals, marchés de Noël, Premier League et football écossais, rugby, comédie, théâtre du West End, gastronomie et musées, de Londres et Manchester à Édimbourg, Glasgow, Cardiff et Belfast."}, "de": {"en": "What’s on across Germany: concerts, club nights, festivals, Christmas markets, Bundesliga, comedy, food and museums, from Berlin and Hamburg to Munich, Cologne, Frankfurt, Düsseldorf, Stuttgart and Leipzig.", "es": "Qué pasa en Alemania: conciertos, clubes, festivales, mercadillos navideños, Bundesliga, comedia, gastronomía y museos, de Berlín y Hamburgo a Múnich, Colonia, Fráncfort, Düsseldorf, Stuttgart y Leipzig.", "it": "Cosa succede in Germania: concerti, serate in club, festival, mercatini di Natale, Bundesliga, comicità, cibo e musei, da Berlino e Amburgo a Monaco, Colonia, Francoforte, Düsseldorf, Stoccarda e Lipsia.", "ja": "ドイツ各地のコンサート、クラブ、フェス、クリスマスマーケット、ブンデスリーガ、コメディ、グルメ、美術館を、ベルリンやハンブルクからミュンヘン、ケルン、フランクフルト、デュッセルドルフ、シュトゥットガルト、ライプツィヒまで。", "de": "Was in Deutschland los ist: Konzerte, Clubnächte, Festivals, Weihnachtsmärkte, Bundesliga, Comedy, Essen und Museen, von Berlin und Hamburg bis München, Köln, Frankfurt, Düsseldorf, Stuttgart und Leipzig.", "pt": "O que se passa na Alemanha: concertos, noites de clube, festivais, mercados de Natal, Bundesliga, comédia, gastronomia e museus, de Berlim e Hamburgo a Munique, Colónia, Frankfurt, Düsseldorf, Estugarda e Leipzig.", "nl": "Wat er te doen is in Duitsland: concerten, clubnachten, festivals, kerstmarkten, Bundesliga, comedy, eten en musea, van Berlijn en Hamburg tot München, Keulen, Frankfurt, Düsseldorf, Stuttgart en Leipzig.", "zh": "德國活動總覽：演唱會、夜店派對、音樂節、聖誕市集、德甲、喜劇、美食與博物館，從柏林、漢堡到慕尼黑、科隆、法蘭克福、杜塞道夫、斯圖加特與萊比錫。", "fr": "Ce qui se passe en Allemagne : concerts, soirées en club, festivals, marchés de Noël, Bundesliga, comédie, gastronomie et musées, de Berlin et Hambourg à Munich, Cologne, Francfort, Düsseldorf, Stuttgart et Leipzig."}, "nl": {"en": "What’s on across the Netherlands: concerts, club nights, festivals, Sinterklaas and Christmas markets, Eredivisie, comedy, food and museums, from Amsterdam and Rotterdam to The Hague, Utrecht, Eindhoven and Groningen.", "es": "Qué pasa en los Países Bajos: conciertos, clubes, festivales, Sinterklaas y mercadillos navideños, Eredivisie, comedia, gastronomía y museos, de Ámsterdam y Róterdam a La Haya, Utrecht, Eindhoven y Groninga.", "it": "Cosa succede nei Paesi Bassi: concerti, serate in club, festival, Sinterklaas e mercatini di Natale, Eredivisie, comicità, cibo e musei, da Amsterdam e Rotterdam a L’Aia, Utrecht, Eindhoven e Groninga.", "ja": "オランダ各地のコンサート、クラブ、フェス、シンタクラースとクリスマスマーケット、エールディヴィジ、コメディ、グルメ、美術館を、アムステルダムやロッテルダムからハーグ、ユトレヒト、アイントホーフェン、フローニンゲンまで。", "de": "Was in den Niederlanden los ist: Konzerte, Clubnächte, Festivals, Sinterklaas und Weihnachtsmärkte, Eredivisie, Comedy, Essen und Museen, von Amsterdam und Rotterdam bis Den Haag, Utrecht, Eindhoven und Groningen.", "pt": "O que se passa nos Países Baixos: concertos, noites de clube, festivais, Sinterklaas e mercados de Natal, Eredivisie, comédia, gastronomia e museus, de Amesterdão e Roterdão a Haia, Utreque, Eindhoven e Groninga.", "nl": "Wat er te doen is in Nederland: concerten, clubnachten, festivals, Sinterklaas en kerstmarkten, Eredivisie, comedy, eten en musea, van Amsterdam en Rotterdam tot Den Haag, Utrecht, Eindhoven en Groningen.", "zh": "荷蘭活動總覽：演唱會、夜店派對、音樂節、聖尼古拉節與聖誕市集、荷甲、喜劇、美食與博物館，從阿姆斯特丹、鹿特丹到海牙、烏特勒支、恩荷芬與格羅寧根。", "fr": "Ce qui se passe aux Pays-Bas : concerts, soirées en club, festivals, Sinterklaas et marchés de Noël, Eredivisie, comédie, gastronomie et musées, d’Amsterdam et Rotterdam à La Haye, Utrecht, Eindhoven et Groningue."}, "es": {"en": "What’s on across Spain: concerts, clubs, festivals, football, markets and food, from Barcelona to Madrid, Valencia, Seville, Málaga, Bilbao and the islands.", "es": "Qué pasa en España: conciertos, clubes, festivales, fútbol, mercados y gastronomía, de Barcelona a Madrid, Valencia, Sevilla, Málaga, Bilbao y las islas.", "it": "Cosa succede in Spagna: concerti, club, festival, calcio, mercati e cibo, da Barcellona a Madrid, Valencia, Siviglia, Malaga, Bilbao e le isole.", "ja": "スペイン各地のコンサート、クラブ、フェス、サッカー、市場、グルメを、バルセロナからマドリード、バレンシア、セビリア、マラガ、ビルバオ、島々まで。", "de": "Was in Spanien los ist: Konzerte, Clubs, Festivals, Fußball, Märkte und Essen, von Barcelona bis Madrid, Valencia, Sevilla, Málaga, Bilbao und zu den Inseln.", "pt": "O que se passa em Espanha: concertos, clubes, festivais, futebol, mercados, gastronomia e clubes sociais de canábis, de Barcelona a Madrid, Valência, Sevilha, Málaga, Bilbau e às ilhas.", "nl": "Wat er te doen is in Spanje: concerten, clubs, festivals, voetbal, markten en eten, van Barcelona tot Madrid, Valencia, Sevilla, Málaga, Bilbao en de eilanden.", "zh": "西班牙活動總覽：演唱會、夜店、音樂節、足球、市集與美食，從巴塞隆納到馬德里、瓦倫西亞、塞維亞、馬拉加、畢爾包與各島嶼。", "fr": "Ce qui se passe en Espagne : concerts, clubs, festivals, football, marchés et gastronomie, de Barcelone à Madrid, Valence, Séville, Málaga, Bilbao et les îles."}, "mx": {"en": "What’s on in Mexico: live music, lucha libre, soccer, festivals, theater and nightlife, from Mexico City and Guadalajara to Monterrey, Tijuana and Cancún.", "es": "Qué pasa en México: música en vivo, lucha libre, fútbol, festivales, teatro y vida nocturna, de la Ciudad de México y Guadalajara a Monterrey, Tijuana y Cancún.", "it": "Cosa succede in Messico: musica dal vivo, lucha libre, calcio, festival, teatro e vita notturna, da Città del Messico e Guadalajara a Monterrey, Tijuana e Cancún.", "ja": "メキシコ各地のライブ音楽、ルチャリブレ、サッカー、フェス、演劇、ナイトライフを、メキシコシティとグアダラハラからモンテレイ、ティファナ、カンクンまで。", "de": "Was in Mexiko los ist: Livemusik, Lucha Libre, Fußball, Festivals, Theater und Nachtleben, von Mexiko-Stadt und Guadalajara bis Monterrey, Tijuana und Cancún.", "pt": "O que se passa no México: música ao vivo, lucha libre, futebol, festivais, teatro e vida noturna, da Cidade do México e Guadalajara a Monterrey, Tijuana e Cancún.", "nl": "Wat er te doen is in Mexico: livemuziek, lucha libre, voetbal, festivals, theater en nachtleven, van Mexico-Stad en Guadalajara tot Monterrey, Tijuana en Cancún.", "zh": "墨西哥活動總覽：現場音樂、墨西哥摔角、足球、節慶、劇場與夜生活，從墨西哥城、瓜達拉哈拉到蒙特雷、蒂華納與坎昆。", "fr": "Ce qui se passe au Mexique : musique live, lucha libre, football, festivals, théâtre et vie nocturne, de Mexico et Guadalajara à Monterrey, Tijuana et Cancún."}, "nz": {"en": "What’s on in Aotearoa New Zealand: live music, rugby and cricket, festivals, Māori and Pasifika culture, food and wine, from Auckland and Wellington to Christchurch, Queenstown, Dunedin and Rotorua.", "es": "Qué pasa en Aotearoa Nueva Zelanda: música en vivo, rugby y críquet, festivales, cultura maorí y pasifika, gastronomía y vino, de Auckland y Wellington a Christchurch, Queenstown, Dunedin y Rotorua.", "it": "Cosa succede in Aotearoa Nuova Zelanda: musica dal vivo, rugby e cricket, festival, cultura māori e pasifika, cibo e vino, da Auckland e Wellington a Christchurch, Queenstown, Dunedin e Rotorua.", "ja": "アオテアロア・ニュージーランド各地のライブ音楽、ラグビー、クリケット、フェス、マオリとパシフィカの文化、グルメとワインを、オークランドとウェリントンからクライストチャーチ、クイーンズタウン、ダニーデン、ロトルアまで。", "de": "Was in Aotearoa Neuseeland los ist: Livemusik, Rugby und Cricket, Festivals, Māori- und Pasifika-Kultur, Essen und Wein, von Auckland und Wellington bis Christchurch, Queenstown, Dunedin und Rotorua.", "pt": "O que se passa em Aotearoa Nova Zelândia: música ao vivo, râguebi e críquete, festivais, cultura maori e pasifika, gastronomia e vinho, de Auckland e Wellington a Christchurch, Queenstown, Dunedin e Rotorua.", "nl": "Wat er te doen is in Aotearoa Nieuw-Zeeland: livemuziek, rugby en cricket, festivals, Māori- en Pasifika-cultuur, eten en wijn, van Auckland en Wellington tot Christchurch, Queenstown, Dunedin en Rotorua.", "zh": "紐西蘭（奧特亞羅瓦）活動總覽：現場音樂、橄欖球與板球、節慶、毛利與太平洋島民文化、美食與葡萄酒，從奧克蘭、威靈頓到基督城、皇后鎮、但尼丁與羅托魯阿。", "fr": "Ce qui se passe en Aotearoa Nouvelle-Zélande : musique live, rugby et cricket, festivals, culture māori et pasifika, gastronomie et vin, d’Auckland et Wellington à Christchurch, Queenstown, Dunedin et Rotorua."}, "sp": {"en": "What’s on across the South Pacific: festivals, concerts, rugby, canoe races and island culture in Fiji, Samoa, Tonga, Tahiti, the Cook Islands, Vanuatu, New Caledonia, Papua New Guinea and beyond.", "es": "Qué pasa en todo el Pacífico Sur: festivales, conciertos, rugby, regatas de canoas y cultura isleña en Fiyi, Samoa, Tonga, Tahití, las islas Cook, Vanuatu, Nueva Caledonia, Papúa Nueva Guinea y más.", "it": "Cosa succede in tutto il Pacifico meridionale: festival, concerti, rugby, regate di canoe e cultura insulare a Figi, Samoa, Tonga, Tahiti, nelle Isole Cook, a Vanuatu, in Nuova Caledonia, Papua Nuova Guinea e non solo.", "ja": "南太平洋各地のフェス、コンサート、ラグビー、カヌーレース、島の文化を、フィジー、サモア、トンガ、タヒチ、クック諸島、バヌアツ、ニューカレドニア、パプアニューギニアなどで。", "de": "Was im gesamten Südpazifik los ist: Festivals, Konzerte, Rugby, Kanurennen und Inselkultur auf Fidschi, Samoa, Tonga, Tahiti, den Cookinseln, Vanuatu, Neukaledonien, Papua-Neuguinea und mehr.", "pt": "O que se passa em todo o Pacífico Sul: festivais, concertos, râguebi, corridas de canoas e cultura insular nas Fiji, Samoa, Tonga, Taiti, Ilhas Cook, Vanuatu, Nova Caledónia, Papua-Nova Guiné e muito mais.", "nl": "Wat er te doen is in de Zuidelijke Stille Oceaan: festivals, concerten, rugby, kanowedstrijden en eilandcultuur op Fiji, Samoa, Tonga, Tahiti, de Cookeilanden, Vanuatu, Nieuw-Caledonië, Papoea-Nieuw-Guinea en meer.", "zh": "南太平洋活動總覽：音樂節、演唱會、橄欖球、獨木舟競賽與島嶼文化，遍及斐濟、薩摩亞、東加、大溪地、庫克群島、萬那杜、新喀里多尼亞、巴布亞紐幾內亞等地。", "fr": "Ce qui se passe dans tout le Pacifique Sud : festivals, concerts, rugby, courses de pirogues et culture insulaire à Fidji, aux Samoa, aux Tonga, à Tahiti, aux îles Cook, au Vanuatu, en Nouvelle-Calédonie, en Papouasie-Nouvelle-Guinée et au-delà."}, "pa": {"en": "What’s on in Panama: concerts, baseball and soccer, festivals, theater and nightlife, from Panama City to Colón, David and Bocas del Toro.", "es": "Qué pasa en Panamá: conciertos, béisbol y fútbol, festivales, teatro y vida nocturna, de la Ciudad de Panamá a Colón, David y Bocas del Toro.", "it": "Cosa succede a Panama: concerti, baseball e calcio, festival, teatro e vita notturna, da Panama City a Colón, David e Bocas del Toro.", "ja": "パナマ各地のコンサート、野球、サッカー、フェス、演劇、ナイトライフを、パナマシティからコロン、ダビ、ボカス・デル・トロまで。", "de": "Was in Panama los ist: Konzerte, Baseball und Fußball, Festivals, Theater und Nachtleben, von Panama-Stadt bis Colón, David und Bocas del Toro.", "pt": "O que se passa no Panamá: concertos, basebol e futebol, festivais, teatro e vida noturna, da Cidade do Panamá a Colón, David e Bocas del Toro.", "nl": "Wat er te doen is in Panama: concerten, honkbal en voetbal, festivals, theater en nachtleven, van Panama-Stad tot Colón, David en Bocas del Toro.", "zh": "巴拿馬活動總覽：演唱會、棒球與足球、節慶、劇場與夜生活，從巴拿馬城到科隆、達維德與博卡斯德爾托羅。", "fr": "Ce qui se passe au Panama : concerts, baseball et football, festivals, théâtre et vie nocturne, de Panama à Colón, David et Bocas del Toro."}, "pr": {"en": "What’s on in Puerto Rico: live music, salsa and reggaetón, baseball, festivals, theater and nightlife, from San Juan to Ponce, Mayagüez, Rincón and Fajardo.", "es": "Qué pasa en Puerto Rico: música en vivo, salsa y reguetón, béisbol, festivales, teatro y vida nocturna, de San Juan a Ponce, Mayagüez, Rincón y Fajardo.", "it": "Cosa succede a Porto Rico: musica dal vivo, salsa e reggaeton, baseball, festival, teatro e vita notturna, da San Juan a Ponce, Mayagüez, Rincón e Fajardo.", "ja": "プエルトリコ各地のライブ音楽、サルサとレゲトン、野球、フェス、演劇、ナイトライフを、サンファンからポンセ、マヤグエス、リンコン、ファハルドまで。", "de": "Was in Puerto Rico los ist: Livemusik, Salsa und Reggaetón, Baseball, Festivals, Theater und Nachtleben, von San Juan bis Ponce, Mayagüez, Rincón und Fajardo.", "pt": "O que se passa em Porto Rico: música ao vivo, salsa e reggaeton, basebol, festivais, teatro e vida noturna, de San Juan a Ponce, Mayagüez, Rincón e Fajardo.", "nl": "Wat er te doen is in Puerto Rico: livemuziek, salsa en reggaeton, honkbal, festivals, theater en nachtleven, van San Juan tot Ponce, Mayagüez, Rincón en Fajardo.", "zh": "波多黎各活動總覽：現場音樂、騷莎與雷鬼頓、棒球、節慶、劇場與夜生活，從聖胡安到龐塞、馬亞圭斯、林孔與法哈多。", "fr": "Ce qui se passe à Porto Rico : musique live, salsa et reggaeton, baseball, festivals, théâtre et vie nocturne, de San Juan à Ponce, Mayagüez, Rincón et Fajardo."}, "tw": {"en": "What’s on in Taiwan: live music, comedy, sports, festivals, night markets and theater, from Taipei and New Taipei to Taichung, Tainan and Kaohsiung.", "es": "Qué pasa en Taiwán: música en vivo, comedia, deportes, festivales, mercados nocturnos y teatro, de Taipéi y Nuevo Taipéi a Taichung, Tainan y Kaohsiung.", "it": "Cosa succede a Taiwan: musica dal vivo, comicità, sport, festival, mercati notturni e teatro, da Taipei e Nuova Taipei a Taichung, Tainan e Kaohsiung.", "ja": "台湾各地のライブ音楽、コメディ、スポーツ、フェス、夜市、舞台を、台北と新北から台中、台南、高雄まで。", "de": "Was in Taiwan los ist: Livemusik, Comedy, Sport, Festivals, Nachtmärkte und Theater, von Taipeh und Neu-Taipeh bis Taichung, Tainan und Kaohsiung.", "pt": "O que se passa em Taiwan: música ao vivo, comédia, desporto, festivais, mercados noturnos e teatro, de Taipé e Nova Taipé a Taichung, Tainan e Kaohsiung.", "nl": "Wat er te doen is in Taiwan: livemuziek, comedy, sport, festivals, nachtmarkten en theater, van Taipei en New Taipei tot Taichung, Tainan en Kaohsiung.", "zh": "台灣活動總覽：現場音樂、喜劇、運動賽事、節慶、夜市與戲劇表演，從台北、新北到台中、台南、高雄。", "fr": "Ce qui se passe à Taïwan : musique live, comédie, sport, festivals, marchés nocturnes et théâtre, de Taipei et Nouveau Taipei à Taichung, Tainan et Kaohsiung."}, "be": {"en": "What’s on across Belgium: concerts, club nights, festivals, football, markets, food and museums, from Brussels, Antwerp and Ghent to Bruges, Liège and Leuven.", "es": "Qué pasa en toda Bélgica: conciertos, clubes, festivales, fútbol, mercadillos, gastronomía y museos, de Bruselas, Amberes y Gante a Brujas, Lieja y Lovaina.", "it": "Cosa succede in tutto il Belgio: concerti, serate in club, festival, calcio, mercati, cibo e musei, da Bruxelles, Anversa e Gand a Bruges, Liegi e Lovanio.", "ja": "ベルギー各地のコンサート、クラブ、フェス、サッカー、市場、グルメ、美術館を、ブリュッセル、アントワープ、ゲントからブルージュ、リエージュ、ルーヴェンまで。", "de": "Was in ganz Belgien los ist: Konzerte, Clubnächte, Festivals, Fußball, Märkte, Essen und Museen, von Brüssel, Antwerpen und Gent bis Brügge, Lüttich und Löwen.", "pt": "O que se passa em toda a Bélgica: concertos, noites de clube, festivais, futebol, mercados, gastronomia e museus, de Bruxelas, Antuérpia e Gante a Bruges, Liège e Lovaina.", "nl": "Wat er te doen is in heel België: concerten, clubnachten, festivals, voetbal, markten, eten en musea, van Brussel, Antwerpen en Gent tot Brugge, Luik en Leuven.", "zh": "比利時活動總覽：演唱會、夜店派對、音樂節、足球、市集、美食與博物館，從布魯塞爾、安特衛普、根特到布魯日、列日與魯汶。", "fr": "Ce qui se passe partout en Belgique : concerts, soirées en club, festivals, football, marchés, gastronomie et musées, de Bruxelles, Anvers et Gand à Bruges, Liège et Louvain."}, "fr": {"en": "What’s on across France: concerts, club nights, festivals, football, rugby, markets, food and museums, from Paris, Lyon and Marseille to Nice, Bordeaux, Toulouse, Lille, Strasbourg and Nantes.", "es": "Qué pasa en toda Francia: conciertos, clubes, festivales, fútbol, rugby, mercados, gastronomía y museos, de París, Lyon y Marsella a Niza, Burdeos, Toulouse, Lille, Estrasburgo y Nantes.", "it": "Cosa succede in tutta la Francia: concerti, serate in club, festival, calcio, rugby, mercati, cibo e musei, da Parigi, Lione e Marsiglia a Nizza, Bordeaux, Tolosa, Lilla, Strasburgo e Nantes.", "ja": "フランス各地のコンサート、クラブ、フェス、サッカー、ラグビー、市場、グルメ、美術館を、パリ、リヨン、マルセイユからニース、ボルドー、トゥールーズ、リール、ストラスブール、ナントまで。", "de": "Was in ganz Frankreich los ist: Konzerte, Clubnächte, Festivals, Fußball, Rugby, Märkte, Essen und Museen, von Paris, Lyon und Marseille bis Nizza, Bordeaux, Toulouse, Lille, Straßburg und Nantes.", "pt": "O que se passa em toda a França: concertos, noites de clube, festivais, futebol, râguebi, mercados, gastronomia e museus, de Paris, Lyon e Marselha a Nice, Bordéus, Toulouse, Lille, Estrasburgo e Nantes.", "nl": "Wat er te doen is in heel Frankrijk: concerten, clubnachten, festivals, voetbal, rugby, markten, eten en musea, van Parijs, Lyon en Marseille tot Nice, Bordeaux, Toulouse, Lille, Straatsburg en Nantes.", "zh": "法國活動總覽：演唱會、夜店派對、音樂節、足球、橄欖球、市集、美食與博物館，從巴黎、里昂、馬賽到尼斯、波爾多、圖盧茲、里爾、史特拉斯堡與南特。", "fr": "Ce qui se passe partout en France : concerts, soirées en club, festivals, football, rugby, marchés, gastronomie et musées, de Paris, Lyon et Marseille à Nice, Bordeaux, Toulouse, Lille, Strasbourg et Nantes."}, "it": {"en": "What’s on across Italy: concerts, club nights, festivals, football, markets, food and museums, from Rome, Milan and Turin to Florence, Venice, Bologna, Naples and Palermo.", "es": "Qué pasa en toda Italia: conciertos, clubes, festivales, fútbol, mercados, gastronomía y museos, de Roma, Milán y Turín a Florencia, Venecia, Bolonia, Nápoles y Palermo.", "it": "Cosa succede in tutta Italia: concerti, serate in club, festival, calcio, mercati, cibo e musei, da Roma, Milano e Torino a Firenze, Venezia, Bologna, Napoli e Palermo.", "ja": "イタリア各地のコンサート、クラブ、フェス、サッカー、市場、グルメ、美術館を、ローマ、ミラノ、トリノからフィレンツェ、ヴェネツィア、ボローニャ、ナポリ、パレルモまで。", "de": "Was in ganz Italien los ist: Konzerte, Clubnächte, Festivals, Fußball, Märkte, Essen und Museen, von Rom, Mailand und Turin bis Florenz, Venedig, Bologna, Neapel und Palermo.", "pt": "O que se passa em toda a Itália: concertos, noites de clube, festivais, futebol, mercados, gastronomia e museus, de Roma, Milão e Turim a Florença, Veneza, Bolonha, Nápoles e Palermo.", "nl": "Wat er te doen is in heel Italië: concerten, clubnachten, festivals, voetbal, markten, eten en musea, van Rome, Milaan en Turijn tot Florence, Venetië, Bologna, Napels en Palermo.", "zh": "義大利活動總覽：演唱會、夜店派對、音樂節、足球、市集、美食與博物館，從羅馬、米蘭、杜林到佛羅倫斯、威尼斯、波隆那、那不勒斯與巴勒摩。", "fr": "Ce qui se passe partout en Italie : concerts, soirées en club, festivals, football, marchés, gastronomie et musées, de Rome, Milan et Turin à Florence, Venise, Bologne, Naples et Palerme."}};
function fixLede(){
  if(typeof st==='undefined')return;const l=$('header .lede');if(!l)return;
  if(st.country==='us'){const d=LEDE_US[st.lang]||LEDE_US.en;if(l.textContent!==d)l.textContent=d;{const lg_=LEDE_US[st.lang]?st.lang:'en';if(l.getAttribute('lang')!==lg_)l.setAttribute('lang',lg_);}}
  else{const lx=LEDE_X[st.country];const x=lx&&(lx[st.lang]||lx.en);if(x){if(l.textContent!==x)l.textContent=x;if(l.getAttribute('lang')!==st.lang)l.setAttribute('lang',st.lang);}}
}

function relabel(){
  $$('.kk-tab .kk-tl').forEach((e,i)=>{const v=T('t'+i);if(e.textContent!==v)e.textContent=v;});
  const w=$('.kk-sh-h b');if(w&&w.textContent!==T('where'))w.textContent=T('where');
  QC.forEach((q,i)=>{const o=$(q[1]);const b=$('.kk-qrow [data-kkq="'+i+'"]');if(o&&b){const cl=o.cloneNode(true);cl.querySelectorAll('.n,.kk-n,.cnt,.count').forEach(e=>e.remove());const v=cl.textContent.replace(/\s+/g,' ').trim();if(v&&b.textContent!==v)b.textContent=v;}});
}

/* ---------- phone filter bottom sheet + 21+ switch ---------- */
function filterSheet(){
  const F=$('.filters');if(!F)return;
  let ph=$('.kk-fph');if(!ph){ph=document.createElement('div');ph.className='kk-fph';F.before(ph);}
  let hd=$('.kk-fsh-h',F);const fb=$('.kk-fbtn',F);
  if(!hd){hd=document.createElement('div');hd.className='kk-fsh-h';hd.innerHTML='<b></b><button type="button" class="kk-sh-x" aria-label="Close">'+ic('x')+'</button>';F.appendChild(hd);
    hd.querySelector('button').addEventListener('click',()=>{const b=$('.kk-fbtn',F);if(b)b.click();});}
  const t=fb?fb.textContent.replace(/\s+/g,' ').trim():'Filters';const b0=$('b',hd);if(t&&b0.textContent!==t)b0.textContent=t;
  let bd=$('.kk-fbd');if(!bd){bd=document.createElement('div');bd.className='kk-fbd';document.body.appendChild(bd);bd.addEventListener('click',()=>{const b=$('.kk-fbtn',F);if(b)b.click();});}
  const open=F.classList.contains('kk-fopen')&&H.classList.contains('kk-mob');
  H.classList.toggle('kk-fsheet',open);
  if(!open&&F.offsetHeight)ph.style.height=F.offsetHeight+'px';
  if(!$('.kk-adultrow',F)){const r=document.createElement('div');r.className='kk-adultrow';r.innerHTML='<button type="button" class="kk-adult" aria-pressed="false" hidden></button><button type="button" class="kk-evview" aria-controls="list"></button>';F.appendChild(r);
    $('.kk-adult',r).addEventListener('click',()=>{const a=adultTab();if(a)a.click();setTimeout(sched,80);});
    $('.kk-evview',r).addEventListener('click',e=>{e.preventDefault();EVV.manual=(EVV.mode==='rows'?'cards':'rows');syncEvView();setTimeout(sched,80);});}
}
/* KK-EVVIEW: event list layout. Default: Next 12 months -> rows, every other date view -> cards.
   A click on the toggle overrides until the date chip changes (session only, never saved). */
const EVV={key:null,manual:null,mode:null};
const EVV_TX={en:['View as rows','View as cards'],es:['Ver en filas','Ver en tarjetas'],ja:['行で表示','カードで表示'],de:['Als Zeilen','Als Karten'],fr:['Vue en lignes','Vue en cartes'],it:['Vista a righe','Vista a schede'],pt:['Ver em linhas','Ver em cartões'],nl:['Weergeven als rijen','Weergeven als kaarten'],zh:['以列表顯示','以卡片顯示']};
try{const add=(d,l)=>{if(d&&EVV_TX[l]){d['View as rows']=EVV_TX[l][0];d['View as cards']=EVV_TX[l][1];}};
  if(typeof JA!=='undefined')add(JA,'ja');if(typeof ES!=='undefined')add(ES,'es');if(typeof IT!=='undefined')add(IT,'it');
  if(typeof KKX_DATA!=='undefined')['de','fr','pt','nl','zh'].forEach(l=>{if(KKX_DATA[l]&&KKX_DATA[l].D)add(KKX_DATA[l].D,l);});}catch(e){}
function evvLabel(k){const l=(typeof st!=='undefined'&&st.lang)||'en';const i=k==='View as rows'?0:1;const tx=EVV_TX[l]||EVV_TX.en;return tx[i]||EVV_TX.en[i];}
function syncEvView(){
  if(typeof st==='undefined')return;
  const key=st.when+'|'+(st.when==='date'?st.dateIdx:'');
  if(key!==EVV.key){EVV.key=key;EVV.manual=null;}
  const mode=EVV.manual||(st.when==='year'?'rows':'cards');EVV.mode=mode;
  if(H.classList.contains('kk-evrows')!==(mode==='rows'))H.classList.toggle('kk-evrows',mode==='rows');
  if(H.classList.contains('kk-evcards')!==(mode==='cards'))H.classList.toggle('kk-evcards',mode==='cards');
  const b=$('.kk-evview');if(!b)return;
  const txt=evvLabel(mode==='rows'?'View as cards':'View as rows');
  if(b.textContent!==txt)b.textContent=txt;if(b.getAttribute('aria-label')!==txt)b.setAttribute('aria-label',txt);if(b.title!==txt)b.title=txt;
  if(b.dataset.mode!==mode)b.dataset.mode=mode;
}
window.kkEvView=()=>({mode:EVV.mode,manual:EVV.manual,key:EVV.key});
/* desktop rows: a tap on the row opens its details, like the phone rows */
document.addEventListener('click',e=>{const t=e.target;if(H.classList.contains('kk-mob')||!H.classList.contains('kk-evrows'))return;
  const row=t.closest&&t.closest('#list article.ev');if(!row)return;if(t.closest('a,button,input,select,summary,details,.kk-eatwrap,.jg'))return;row.classList.toggle('kk-open');});
function adultTab(){return $$('.kk-sheet .adult-tab').find(b=>{const t=b.closest('.tabs');return t&&!t.hidden&&t.style.display!=='none'&&b.offsetWidth+b.offsetHeight>=0&&getComputedStyle(t).display!=='none';})||null;}
function syncAdult(){const r=$('.kk-adultrow');if(!r)return;const a=adultTab();if(r.hidden)r.hidden=false;const b=$('.kk-adult',r);if(!b)return;if(b.hidden!==!a)b.hidden=!a;if(r.classList.contains('kk-noage')!==!a)r.classList.toggle('kk-noage',!a);if(!a)return;const t=a.textContent.trim();if(b.textContent!==t)b.textContent=t;const v=a.getAttribute('aria-pressed')==='true'?'true':'false';if(b.getAttribute('aria-pressed')!==v)b.setAttribute('aria-pressed',v);}
/* phone: start on Tonight like the mockup, unless the user already chose something or tonight is empty */
document.addEventListener('click',e=>{if(!e.isTrusted||!e.target.closest)return;if(e.target.closest('[data-country]'))window.__kkUT=0;else if(e.target.closest('[data-w="tonight"],[data-kkq="0"]'))window.__kkUT=1;},true);
let touched=false;document.addEventListener('click',e=>{if(e.isTrusted&&e.target.closest&&e.target.closest('.filters,.kk-tabbar,.kk-sheet'))touched=true;},true);
function autoTonight(){return;/*KK-12M: phone starts on Next 90 days like desktop*/let n=0;const iv=setInterval(()=>{n++;if(touched||n>24){clearInterval(iv);return;}
  if(!H.classList.contains('kk-mob')){return;}
  const o=$('#when [data-w="tonight"]');if(!o||!$$('#list article.ev').length)return;clearInterval(iv);
  if(o.getAttribute('aria-pressed')==='true')return;
  o.click();setTimeout(()=>{if(!$$('#list article.ev').length&&!touched){const t=$('#when [data-w="tonight"]');if(t&&t.getAttribute('aria-pressed')==='true')t.click();}sched();},600);},500);}
/* ---------- run ---------- */
let t=0;
function run(){
  t=0;lastFull=performance.now();
  buildHeader();fixLede();paintRegion();relabel();buildQuick();buildDate();syncDate();buildTabs();syncFilters();
  try{if(typeof st!=='undefined'&&H.classList.contains('kk-mob')&&false&&st.when==='tonight'&&!window.__kkUT&&!window.__kkFb&&$$('#list article.ev').length===0&&$('#list')){window.__kkFb=1;setTimeout(()=>{try{if(false&&st.when==='tonight'&&!window.__kkUT&&!$$('#list article.ev').length){const w=$('#when [data-w="week"]');if(w)w.click();}}catch(e){}setTimeout(()=>{window.__kkFb=0;},600);},350);}}catch(e){}
  try{if(typeof st!=='undefined'&&window.__kkLang!==st.lang){const first=window.__kkLang===undefined;window.__kkLang=st.lang;if(!first)setTimeout(()=>{try{render()}catch(e){}},80);}}catch(e){}
  $$('#list section.day').forEach(decDay);
  /*KK-PERF:r2-slice*/decCards(true);
  $$('.pick-row .pick').forEach(decPick);syncPickSaves();filterSheet();syncAdult();syncEvView();
}
/* card decoration in time slices (was: one 1-3 s task over every card on 4x-CPU phones). Same decEv/syncSaves, same order. */
let sliceT=0,sliceGen=0;
function decCards(full){
  const todo=$$('#list article.ev:not([data-kk])');
  if(!todo.length){if(full)$$('#list article.ev[data-kk]').forEach(syncSaves);return;}
  const gen=++sliceGen;clearTimeout(sliceT);let i=0;const seen=new Set();
  const step=()=>{
    if(gen!==sliceGen)return;
    const t0=performance.now();let k=0;
    while(i<todo.length){const a=todo[i++];if(!a.isConnected||seen.has(a))continue;seen.add(a);decEv(a);if(a.dataset.kk)syncSaves(a);k++;
      if(i>12&&k>=1&&performance.now()-t0>22)break;}
    if(i<todo.length){sliceT=setTimeout(step,0);return;}
    sliceT=0;$$('#list article.ev[data-kk]').forEach(syncSaves);
  };
  step();
}
/*KK-PERF:r2-sched*/let lastFull=-1e9,fullT=0;
function sched(){if(t||fullT)return;const w=300-(performance.now()-lastFull);if(w>0){fullT=setTimeout(()=>{fullT=0;if(!t)t=requestAnimationFrame(run);},w);return;}t=requestAnimationFrame(run);}
let lt=0;function schedLight(){if(t||fullT||lt)return;lt=requestAnimationFrame(()=>{lt=0;$$('#list section.day').forEach(decDay);decCards(false);});}
const inList=n=>{const e=n&&n.nodeType===1?n:(n&&n.parentNode);return !!(e&&e.closest&&e.closest('#list'));};
const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes'||!inList(m.target)){sched();return;}}schedLight();});
['#list','#picks','.filters','#content'].forEach(s=>{const e=$(s);if(e)mo.observe(e,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','aria-current','hidden']});});
const hd=$('header');if(hd)mo.observe(hd,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','hidden','style']});
document.addEventListener('click',()=>setTimeout(sched,80),true);
run();autoTonight();
})();
