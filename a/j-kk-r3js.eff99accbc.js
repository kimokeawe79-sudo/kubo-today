(function(){if(window.__kz)return;window.__kz=1;
const UI={en:{
brand:'KUBO’s Korner',pillK:'★ KUBO’s Korner',pillT:'✈ Trip planner',pillL:'🌐 Language',tabK:'KUBO’s',
m_reviews:'Reviews',m_stay:'Stay',m_go:'Getting around',m_trip:'Trip planner',
sub_reviews:'restaurants, bars & hotels',sub_stay:'where to stay',sub_go:'getting around',sub_trip:'plan a trip',
add:'+ Add review',all:'All',restaurants:'Restaurants',bars:'Bars',hotels:'Hotels',allcities:'All cities',top:'Top rated',newest:'Newest',search:'Search reviews',
ty_restaurant:'Restaurant',ty_bar:'Bar',ty_hotel:'Hotel',ty_place:'Place',
loading:'Loading…',back:'Back',close:'Close',
empty0:'No reviews for {c} yet.',empty0e:' Tap “Add review” to post the first one.',empty0r:' Check back soon — Kimo’s notes are coming.',emptyF:'Nothing matches those filters.',
nodb:'Reviews can’t load right now.',foot:'Ratings are Kimo’s own, out of 5.',
visited:'Visited {d}',overall:'Overall',order:'Order this',skip:'Skip this',notes:'Notes',website:'Website',edit:'Edit',
f_edit:'Edit review',f_new:'New review',f_type:'Type',f_name:'Name',f_city:'City',f_area:'Neighborhood',f_price:'Price',f_date:'Date visited',f_ratings:'Ratings (0–5)',airBtn:'Airline',f_verdict:'One-line verdict',f_critique:'Full critique',f_web:'Website (https)',f_photos:'Photos',f_nophoto:'Photo upload isn’t available in this view.',
save:'Save review',cancel:'Cancel',del:'Delete',del2:'Tap again to delete',uploading:'Uploading…',upfail:'Upload failed: ',needname:'Add a name.',needhttps:'Website must start with https://',nodb2:'Can’t reach the database.',saving:'Saving…',savefail:'Couldn’t save: ',noedit:'you may not have editor access',tryagain:'try again',
s_Food:'Food',s_Service:'Service',s_Ambience:'Ambience',s_Value:'Value',s_Drinks:'Drinks',s_Vibe:'Vibe',s_Room:'Room',s_Location:'Location',s_Cleanliness:'Cleanliness',
st_none:'No KUBO hotel reviews here yet.',st_save:'Save note',st_saved:'Saved',st_fail:'Couldn’t save',st_ph:'Where to stay in {c} and why (neighborhoods, what to avoid)',st_bonvoy:'Marriott Bonvoy hotels',st_google:'Google Hotels',st_booking:'Booking.com',st_badge:'Marriott Bonvoy',
st_foot:'Upscale Marriott Bonvoy properties are listed first, then by rating. Availability and prices come from the booking sites; KUBO doesn’t show rates.',
st_map:'Map',book:'Book',bookOn:'Book on {p}',
g_air:'Airports',g_town:'Airport to town',g_get:'Getting around',g_money:'Money & tipping',g_sim:'Phone & data',g_season:'Best time to go',g_tip:'Good to know',g_flights:'Search flights',g_none:'No travel notes yet.',g_foot:'General guidance. Entry rules and prices change; confirm with official sources before you travel.',
sp:'South Pacific',
lang:'Language',
t_my:'My trips',t_new:'New trip',t_name:'Trip name',t_where:'Where',t_country:'Region',t_city:'City',t_allof:'All of {r}',t_start:'Start date',t_end:'End date',t_create:'Create trip',t_none:'No trips yet. Plan one: pick a place and dates, and KUBO lists what’s on.',
t_needname:'Name your trip.',t_baddates:'End date must be on or after the start date.',t_long:'Trips can be up to 30 days.',
t_plan:'Plan',t_events:'Events',t_places:'Places',t_stay:'Stay & travel',t_day:'Day {n}',t_add:'Add',t_added:'Added',t_remove:'Remove',t_empty_day:'Nothing planned yet.',t_notes:'Notes for this day',
t_ev_n:'{n} events during your trip',t_ev_none:'No events found for these dates.',t_ev_search:'Search events',t_ev_more:'Showing the first {n}. Use search to narrow it down.',
t_pl_none:'No KUBO reviews in this country yet.',t_pl_hint:'From KUBO’s Korner',t_free:'Free',
t_share:'Share trip',t_shared:'Link copied',t_sharelink:'Anyone with this link can view the trip:',t_signin:'Sign in to share a trip link.',t_shareerr:'Couldn’t create a link. Copy the itinerary instead.',
t_ro:'Shared trip (view only)',t_copy:'Make my own copy',t_dtrip:'Delete trip',t_save:'Save itinerary',t_saved:'Itinerary ready',t_hotels:'Hotels for these dates',t_flights:'Flights for these dates',t_basics:'Getting around {c}',t_open:'Open',
t_dates:'{a} – {b}',t_items:'{n} planned',t_loadfail:'That shared trip couldn’t be found.',t_booking:'Booking.com',t_gh:'Google Hotels',t_gf:'Google Flights',
}};

const CITIES={
us:['San Francisco','Oakland','Sacramento','Los Angeles','San Diego','Honolulu','Seattle','Portland','Las Vegas','New York','Miami','Austin','Denver','Atlanta','Salt Lake City','New Orleans'],
jp:['Tokyo','Kyoto','Osaka','Sapporo','Fukuoka'],es:['Madrid','Barcelona','Valencia','Seville','Málaga'],de:['Berlin','Munich','Hamburg','Cologne','Frankfurt'],nl:['Amsterdam','Rotterdam','Utrecht','The Hague'],uk:['London','Manchester','Edinburgh','Glasgow','Bristol'],pt:['Lisbon','Porto','Faro'],tw:['Taipei','Taichung','Kaohsiung','Tainan','New Taipei'],
mx:['Mexico City','Guadalajara','Monterrey','Tijuana','Cancún'],pa:['Panama City','Colón','David','Bocas del Toro'],pr:['San Juan','Ponce','Mayagüez','Rincón','Fajardo'],nz:['Auckland','Wellington','Christchurch','Queenstown','Dunedin','Rotorua'],
be:['Brussels','Antwerp','Ghent','Bruges','Liège','Leuven'],fr:['Paris','Lyon','Marseille','Nice','Bordeaux','Toulouse','Lille','Strasbourg','Nantes'],it:['Rome','Milan','Turin','Florence','Venice','Bologna','Naples','Palermo'],
sp:['Nadi, Fiji','Suva, Fiji','Apia, Samoa','Nukuʻalofa, Tonga','Papeete, Tahiti','Rarotonga, Cook Islands','Pago Pago, American Samoa','Port Vila, Vanuatu','Nouméa, New Caledonia','Port Moresby, Papua New Guinea','Honiara, Solomon Islands','Alofi, Niue'],au:['Sydney','Melbourne','Brisbane','Perth','Adelaide','Gold Coast','Canberra','Cairns'],th:['Bangkok','Chiang Mai','Phuket'],vn:['Ho Chi Minh City','Hanoi','Da Nang'],idn:['Bali','Jakarta'],cr:['San José','Liberia','Tamarindo','Quepos'],col:['Medellín','Bogotá','Cartagena','Cali'],za:['Cape Town','Johannesburg','Durban']};
const TRAVEL={
us:{air:'SFO, OAK and SJC (Bay Area), LAX, SAN, HNL, SEA, LAS, JFK/EWR, MIA, AUS, DEN, ATL, SLC, MSY.',town:'Most big airports have a rail or shuttle link (BART at SFO/OAK, Metro at LAX is a bus transfer). Rideshare is the default elsewhere.',get:'Uber and Lyft everywhere; Clipper (Bay Area), TAP (LA), ORCA (Seattle), OMNY (NYC) for transit. Outside the biggest metros you will want a car.',money:'US dollars. Cards everywhere. Tip 18–20% at sit-down restaurants, $1–2 a drink at bars.',sim:'All major US carriers sell prepaid eSIMs; an eSIM from an app is usually cheaper for short trips.',season:'Hawaiʻi and Southern California are year-round; Pacific Northwest is best July–September; Gulf and Southeast are hot and humid in summer, with hurricane risk June–November.',tip:'Foreign visitors: check ESTA/visa rules on the official US government site before booking.'},
jp:{air:'Tokyo: Haneda (HND) is closest, Narita (NRT) is farther. Osaka/Kyoto: Kansai (KIX). Also CTS (Sapporo), FUK (Fukuoka).',town:'Haneda to central Tokyo is about 30 minutes by train or monorail. Narita to Tokyo is about an hour by Narita Express or Skyliner. KIX to Kyoto is about 80 minutes by Haruka.',get:'Add a Suica, PASMO or ICOCA to Apple Wallet and tap for trains, buses and many shops. Shinkansen for city-to-city (compare a rail pass against point-to-point tickets). Google Maps handles train times well. Taxis: the GO app.',money:'Yen. Cards are widely taken now, but carry cash for small restaurants, shrines and some bars. No tipping.',sim:'eSIM or pocket Wi-Fi at the airport. Free Wi-Fi is patchy.',season:'Late March–April (cherry blossom) and late October–November (autumn color) are the busiest and prettiest; summer is hot and humid; typhoons peak August–September.',tip:'Luggage forwarding (takkyubin) between hotels is cheap and worth using on the Tokyo–Kyoto leg. Trains stop around midnight.'},
es:{air:'Madrid (MAD), Barcelona (BCN), Málaga (AGP), Valencia (VLC), Seville (SVQ).',town:'Madrid has a metro and Cercanías train link; Barcelona has the Aerobús and the L9 Sud metro; Málaga has a short train to the center.',get:'Renfe AVE high-speed trains link the big cities; book ahead. Cabify, Uber and Free Now work in cities. Metro tickets are cheap.',money:'Euro. Cards are normal. Tipping is small: round up or leave a few euros.',sim:'EU roaming works for EU SIMs; others use an eSIM.',season:'Spring and autumn are comfortable. July–August is very hot in the south and interior. Dinner is late, often 9–10 pm.',tip:'Entry rules for non-EU visitors change; check the official source (ETIAS is being phased in).'},
de:{air:'Frankfurt (FRA), Munich (MUC), Berlin (BER), Hamburg (HAM), Düsseldorf/Cologne (DUS/CGN).',town:'S-Bahn or regional trains from every major airport to the center.',get:'DB Navigator app for trains. The Deutschlandticket monthly pass covers regional and local transit nationwide and can be worth it for a longer stay. City transit via BVG (Berlin), MVV (Munich), HVV (Hamburg).',money:'Euro. Germany still uses cash more than most places: carry some, and ask before assuming a restaurant takes cards. Round up the bill, 5–10% for good service.',sim:'EU roaming for EU SIMs; others use an eSIM.',season:'Late spring to early autumn for outdoor events; Christmas markets run late November–December.',tip:'Most shops close on Sundays. Trains are often late; leave buffer for connections.'},
nl:{air:'Amsterdam Schiphol (AMS) handles nearly everything; Eindhoven (EIN) and Rotterdam (RTM) are small alternatives.',town:'Schiphol to Amsterdam Centraal is about 20 minutes by train.',get:'NS trains between cities; tap a contactless card or phone on trams, buses and metro (OVpay) or use an OV-chipkaart. Rent a bike for the city, but watch for bike lanes.',money:'Euro. Many places are card-only, sometimes only debit cards, so bring a card that works. Tipping is small.',sim:'EU roaming for EU SIMs; others use an eSIM.',season:'April–September is best; tulips peak mid-April; King’s Day (April 27) fills the city.',tip:'Book Amsterdam hotels early; they are pricey and sell out for events.'},
uk:{air:'London: Heathrow (LHR), Gatwick (LGW), Stansted (STN), Luton (LTN), City (LCY). Also MAN, EDI, GLA, BRS.',town:'Heathrow Express/Elizabeth line to central London; Gatwick Express and Thameslink from Gatwick.',get:'In London, tap a contactless card or phone at the barrier (no ticket needed). National Rail for between cities; book advance fares early. Uber and Bolt work.',money:'Pounds sterling. Cards everywhere. Tip 10–12.5% if service is not already added to the bill.',sim:'Non-UK SIMs roam at your carrier’s rates; an eSIM is usually cheaper.',season:'May–September is driest and longest-daylight; it can rain any time.',tip:'Many visitors now need an ETA before travel; check the official UK government site.'},
pt:{air:'Lisbon (LIS), Porto (OPO), Faro (FAO).',town:'Lisbon airport is on the metro red line, about 20–25 minutes to center. Porto airport has a metro line to the center. Faro has buses and trains.',get:'Lisbon: Navegante card for metro, trams and buses; Bolt and Uber are cheap. Comboios de Portugal trains link Lisbon, Porto and Coimbra. Hills are steep; wear flat shoes.',money:'Euro. Cards are normal. Tip about 5–10% or round up.',sim:'EU roaming for EU SIMs; others use an eSIM.',season:'April–June and September–October are best; July–August is hot and crowded on the coast.',tip:'Dinner usually starts around 8 pm. Fado houses book up on weekends.'},
tw:{air:'Taipei Taoyuan (TPE) is the main gateway; Songshan (TSA) is the downtown airport for domestic and some regional flights; Kaohsiung (KHH) in the south.',town:'TPE to Taipei by MRT Airport Line is about 40 minutes.',get:'EasyCard or iPASS (also on phone) for MRT, buses, YouBike and convenience stores. High-speed rail (HSR) links Taipei to Kaohsiung in about 90 minutes. Uber and taxis are cheap.',money:'New Taiwan dollars (NT$). Night markets and small shops are cash. No tipping.',sim:'Airport SIM or eSIM; free iTaiwan Wi-Fi in public places.',season:'October–April is pleasant; summer is hot and humid; typhoon season is roughly July–October.',tip:'Convenience stores can handle tickets, parcels and bill payments; very useful.'},
mx:{air:'Mexico City (MEX), Guadalajara (GDL), Monterrey (MTY), Tijuana (TIJ), Cancún (CUN).',town:'Use official airport taxis or a rideshare; avoid unmarked cabs. Tijuana: the CBX bridge links San Diego’s side of the border directly to TIJ.',get:'Uber and DiDi work in the big cities; Mexico City metro and Metrobús use a rechargeable card. Mexico City is at altitude; take it easy the first day.',money:'Pesos. Cards are common in restaurants, but carry cash for street food, markets and taxis. Tip 10–15%.',sim:'Telcel is the best coverage; an eSIM works too.',season:'November–April is dry and comfortable; June–October is rainy (Cancún also has hurricane risk).',tip:'Check your government’s current travel advisory for the specific state before you go.'},
pa:{air:'Tocumen (PTY) is the hub. Bocas del Toro (BOC) is a short domestic flight or a bus plus boat from Almirante.',town:'Taxis and rideshare from Tocumen to Panama City take 30–45 minutes; agree on the fare first.',get:'Uber works in Panama City; the Metro is clean and cheap (Metro/Metrobús card). Intercity buses are comfortable; for Bocas, fly or take the bus + water taxi.',money:'US dollars circulate alongside Panamanian coins (balboas). Cards are common in the city; carry small bills elsewhere. Tip about 10%.',sim:'Local prepaid SIMs are cheap; an eSIM works too.',season:'Dry season is December–April; rainy season brings daily downpours but fewer crowds.',tip:'Ask a local about neighborhoods in Colón before walking around at night.'},
pr:{air:'San Juan (SJU) is the main airport; also BQN (Aguadilla, near Rincón) and PSE (Ponce).',town:'Taxis from SJU to Condado/Old San Juan use set zone fares.',get:'You need a rental car outside San Juan. Tolls use the AutoExpreso system, so ask the rental company. Uber works in the metro area. Ferries to Culebra and Vieques leave from Ceiba/Fajardo and sell out; book early.',money:'US dollars. Tip 15–20%.',sim:'US carriers work as in the mainland; a US SIM roams without charge.',season:'December–April is the best weather; June–November is hurricane season.',tip:'US citizens need no passport to travel from the mainland. Foreign visitors follow US entry rules.'},
nz:{air:'Auckland (AKL), Wellington (WLG), Christchurch (CHC), Queenstown (ZQN), Dunedin (DUD).',town:'Auckland airport to the city by SkyBus or rideshare; Wellington by bus or taxi; Christchurch by bus.',get:'Domestic flights with Air New Zealand and Jetstar; InterCity buses; the Interislander and Bluebridge ferries between the islands. Uber and Zoomy in cities. Driving is on the left; allow longer than the map says on winding roads.',money:'New Zealand dollars. Contactless cards are the norm. No tipping expected.',sim:'Spark, One NZ and 2degrees all have prepaid options; eSIM works.',season:'Seasons are reversed: December–February is summer; June–August is ski season in Queenstown.',tip:'Most visitors need a NZeTA before flying; check the official site. Biosecurity rules are strict; declare outdoor gear and food.'},
be:{air:'Brussels (BRU) is the main airport; Charleroi (CRL) is the budget-airline hub south of Brussels. Antwerp (ANR) is small.',town:'BRU to Brussels is about 20 minutes by train. From Charleroi, take the Flibco shuttle bus to Brussels-Midi (about an hour).',get:'NMBS/SNCB trains link Brussels, Antwerp, Ghent and Bruges; Brussels has metro and trams (STIB), Flanders has De Lijn buses and Wallonia has TEC. Contactless or a MOBIB card works in Brussels. High-speed trains from Brussels-Midi reach Paris, Amsterdam and London.',money:'Euro. Cards are normal; no tipping expected, round up for good service.',sim:'EU roaming for EU SIMs; others use an eSIM.',season:'May–September for outdoor events; December for Christmas markets; beer and music festivals run through summer.',tip:'Brussels is bilingual (French and Dutch); Flanders is Dutch-speaking and Wallonia French-speaking. Rail strikes happen; check before long trips.'},
fr:{air:'Paris Charles de Gaulle (CDG) and Orly (ORY); also Lyon (LYS), Marseille (MRS), Nice (NCE), Bordeaux (BOD), Toulouse (TLS) and Lille (LIL).',town:'CDG to central Paris is about 35 minutes by RER B. Orly connects by tram T7 or the Orlyval/metro line 14. Nice airport has a tram to the center.',get:'Paris Métro, RER and buses run on a Navigo pass or single tickets; get a Navigo Easy card or pass for a week. TGV high-speed trains link the big cities (book ahead; Ouigo is the budget line). Uber and Bolt work in cities. Cities such as Lyon and Marseille have their own metro and tram.',money:'Euro. Cards everywhere. Service is included in the bill; leaving small change is a courtesy, not required.',sim:'EU roaming for EU SIMs; others use an eSIM.',season:'April–June and September–October are best; many Parisians leave in August and some restaurants close; summer on the Riviera is crowded and hot.',tip:'Restaurants often close one or two days a week and book up; reserve ahead. Transport strikes happen; check before travel.'},
it:{air:'Rome: Fiumicino (FCO), Ciampino (CIA). Milan: Malpensa (MXP), Linate (LIN), Bergamo (BGY). Also Venice (VCE), Naples (NAP), Bologna (BLQ), Florence (FLR), Pisa (PSA), Palermo (PMO).',town:'The Leonardo Express runs FCO to Rome Termini in about 30 minutes. Malpensa Express reaches Milan in about 50 minutes. In Venice, take the Alilaguna boat or the bus plus vaporetto.',get:'Trenitalia and Italo high-speed trains link Rome, Milan, Florence, Naples and Venice (book ahead). On regional trains, validate your paper ticket in the machine before boarding. Rome, Milan and Naples have metros. Do not drive into historic centers (ZTL zones carry fines). Use official taxi ranks or an app such as FreeNow.',money:'Euro. Cards are common, but carry some cash for small cafés. A cover charge (coperto) is common; extra tipping is optional.',sim:'EU roaming for EU SIMs; others use an eSIM.',season:'April–June and September–October are best; July–August is hot and crowded, and many businesses close around Ferragosto (August 15).',tip:'Reserve museum slots ahead (Uffizi, Vatican, The Last Supper). Many museums close on Mondays. Strikes (scioperi) happen; check before travel.'},
sp:{air:'Fiji: Nadi (NAN). Samoa: Faleolo (APW). Tonga: Fuaʻamotu (TBU). Tahiti: Faaʻā (PPT). Cook Islands: Rarotonga (RAR). Others via Fiji, Auckland or Sydney; PNG: Port Moresby (POM).',town:'Most islands have a single airport; hotels offer transfers. Book them ahead.',get:'Inter-island flights are limited and can be canceled; build slack into the schedule. Ferries link nearby islands. Buses are cheap but run on island time.',money:'Fijian dollar, Samoan tala, Tongan paʻanga, CFP franc (Tahiti, New Caledonia), NZD (Cook Islands, Niue), USD (American Samoa). Carry cash on outer islands.',sim:'Local SIMs are cheap; eSIM coverage varies by island.',season:'May–October is the drier season; cyclone season is roughly November–April.',tip:'Dress modestly in villages; Sunday is quiet or restricted in Samoa and Tonga. Use reef-safe sunscreen. Entry rules differ for every country here, so check each.'},au:{air:'Sydney (SYD), Melbourne (MEL), Brisbane (BNE), Perth (PER), Adelaide (ADL), Gold Coast (OOL), Canberra (CBR) and Cairns (CNS).',town:'Sydney Airport has the Airport Link train to the city (about 15–20 minutes). Melbourne has SkyBus and trains via Southern Cross; Brisbane has Airtrain; Perth and Adelaide use airport buses or rideshare.',get:'Opal (Sydney), Myki (Melbourne) and go card (Brisbane) for transit. Uber and taxis nationwide. Driving is on the left. Long distances are usually a domestic flight (Qantas, Virgin Australia, Jetstar).',money:'Australian dollars. Cards and tap-to-pay are the default. Tipping is not expected; rounding up is fine.',sim:'Prepaid eSIMs from Telstra, Optus or Vodafone work well; an eSIM app is usually cheaper for short trips.',season:'Seasons are reversed: December–February is summer (hot in the south, wet in the tropical north); June–August is winter (ski season in the southeast alps, dry season in the Top End and on the Queensland coast).',tip:'Most visitors need an ETA or eVisitor before flying; check the official Australian government site. Biosecurity is strict; declare food and outdoor gear.'},th:{air:'Bangkok: Suvarnabhumi (BKK) and Don Mueang (DMK). Also Chiang Mai (CNX) and Phuket (HKT).',town:'Suvarnabhumi has the Airport Rail Link to central Bangkok (about 30 minutes). Don Mueang has buses and taxis. Chiang Mai and Phuket airports are a short taxi or Grab ride to town.',get:'In Bangkok, the BTS Skytrain, MRT and Airport Rail Link are the reliable way across town; the Chao Phraya Express Boat serves the river. Grab is the usual ride app. Trains to Chiang Mai leave from Krung Thep Aphiwat. Up-country, a car or a domestic flight is often easier than the bus.',money:'Thai baht. Cards work in hotels and malls; carry cash for street food and many taxis. ATMs are widespread. Tipping is not required; rounding up is appreciated.',sim:'Tourist eSIMs and airport SIM booths are cheap and easy to find.',season:'November–February is the coolest and driest in most of the country; March–May is very hot; June–October is the rainy season (the south has a more complex monsoon pattern).',tip:'Entry rules and visa exemptions change; check official Thai immigration or your embassy. Dress modestly at temples and remove shoes when asked.'},vn:{air:'Ho Chi Minh City / Tân Sơn Nhất (SGN), Hanoi / Nội Bài (HAN) and Da Nang (DAD).',town:'In Ho Chi Minh City, taxis and ride apps are the usual airport transfer (no rail link yet). Nội Bài has airport buses and taxis to Hanoi’s Old Quarter (about 45–60 minutes). Da Nang airport is close to the city and about 45 minutes by car from Hoi An.',get:'Grab is the standard ride app. Ho Chi Minh City has a short metro line. For longer trips, Vietnam Airlines, VietJet and Bamboo, or the Reunification Express trains. Motorbike rentals are common; you need a valid license, and city traffic is intense.',money:'Vietnamese đồng. Cards in hotels and many restaurants in big cities; cash is still essential for street food and smaller shops. Tipping is not expected; a little is welcomed.',sim:'Cheap prepaid tourist SIMs and eSIMs at the airport and in town.',season:'The climate varies by region. Hanoi has a cooler winter (December–March) and a hot, humid summer. The south is warm year-round and rainier from about May–November. Central Vietnam can see heavy rains and storms around September–November.',tip:'Most visitors need a visa or e-visa before travel; check the official Vietnamese e-visa site. Traffic gives way in ways that surprise newcomers; cross streets slowly and steadily.'},idn:{air:'Jakarta (CGK / Soekarno-Hatta) and Bali / Denpasar (DPS / Ngurah Rai). Other cities often connect through those two.',town:'CGK to central Jakarta is about 45–90 minutes by Airport Railink, bus or rideshare, depending on traffic. DPS to Seminyak or Canggu is a taxi or hotel transfer; Ubud is about 90 minutes.',get:'Grab and Gojek are the usual ride and scooter apps in Jakarta and Bali. Jakarta has commuter rail (KRL) and an MRT. Between islands, fly; official ferries serve shorter hops. Bali traffic is slow; leave extra time.',money:'Indonesian rupiah. Cards in hotels and malls; cash and QRIS payments in warungs and markets. Tipping is not required; rounding up is fine.',sim:'Cheap local prepaid SIMs (Telkomsel, XL, Indosat) and eSIMs; a passport is required to register.',season:'The dry season is roughly April–October and the wetter months November–March, with timing that varies by island. Bali is most crowded in July–August and around year-end holidays.',tip:'Many visitors can enter visa-free or with a visa on arrival; check official Indonesian immigration, as the list changes. Respect temple dress codes. Bali has a tourist levy, paid online before arrival.'},cr:{air:'San José / Juan Santamaría (SJO) is the main international airport; Liberia / Daniel Oduber (LIR) serves Guanacaste and the northwest Pacific beaches.',town:'SJO is about 20–30 minutes from central San José by official taxi. Liberia airport is close to town and about 1–1.5 hours’ drive from Tamarindo, depending on the road.',get:'Uber operates in the San José area. For the coast and mountains, a rental car (a 4x4 helps in the rainy season and on rural roads) or a shared shuttle is the usual choice. Some last-mile park roads are unpaved.',money:'Costa Rican colón. US dollars are often accepted for larger bills, but expect colones in change. Cards are common in towns. A tip of about 10% is typical if service is not already included.',sim:'Kölbi and other local prepaid SIMs and eSIMs work; coverage is weaker in remote parks.',season:'The drier peak season is roughly December–April; May–November is greener and wetter, with short afternoon rains on much of the Pacific side and a more complex pattern on the Caribbean coast.',tip:'Many visitors can enter visa-free for a limited stay; check official Costa Rican immigration or your embassy. Trails and parks can close in heavy rain. Do not leave valuables in a parked car.'},col:{air:'Bogotá (BOG / El Dorado), Medellín (MDE / José María Córdova, in Rionegro), Cartagena (CTG) and Cali (CLO).',town:'El Dorado has a TransMilenio link and official taxis or apps into Bogotá (allow time for traffic and altitude). MDE is about 45–60 minutes from Medellín. Cartagena’s airport is a short ride to the walled city.',get:'Uber and local apps (DiDi, Beat, InDrive) run in the big cities. Bogotá’s TransMilenio (Tullave card) and Medellín’s metro and cable cars are the backbones. Intercity, fly or take a long-distance bus; mountain roads are slow.',money:'Colombian peso. Cards in cities; carry cash for small shops and buses. A tip of around 10% is common, and is sometimes suggested as servicio.',sim:'Claro, Movistar and Tigo prepaid SIMs and eSIMs; a passport is needed to register.',season:'Near the equator, wet and dry periods matter more than hot and cold, and they vary by region. Andean cities are mild year-round; the Caribbean coast is hot. In the Andes, wetter spells often fall around March–May and September–November.',tip:'Many visitors can enter visa-free for a limited stay; check official Migración Colombia. Bogotá sits at about 2,600 m; take the first day easy. Use official taxis or apps at night.'},za:{air:'Cape Town (CPT), Johannesburg / O.R. Tambo (JNB) and Lanseria (HLA), and Durban / King Shaka (DUR).',town:'Cape Town airport is about 20–30 minutes from the City Bowl or Waterfront by official taxi, Uber or the MyCiTi airport bus. O.R. Tambo has the Gautrain to Sandton and Pretoria. King Shaka is about 30–40 minutes north of Durban.',get:'Uber and Bolt are widely used in the big cities. Cape Town has MyCiTi buses; Johannesburg has the Gautrain and limited other transit, so a car or rideshare is usual. Intercity, fly or take a coach (for example Intercape). Driving is on the left.',money:'South African rand. Cards are widely used in cities; keep some cash for tips, tolls and informal vendors. Tipping about 10–15% is customary in restaurants.',sim:'Cheap prepaid SIMs (Vodacom, MTN, Cell C, Telkom) and eSIMs; bring your passport to register (RICA).',season:'Cape Town is driest and busiest around November–March (southern summer); winters are wetter. Johannesburg has summer afternoon thunderstorms (November–March) and a dry, mild winter. Durban is subtropical and humid.',tip:'Many visitors can enter visa-free for a limited stay; check official South African Home Affairs or your embassy. Stay aware of your surroundings, use official taxis or apps, and do not leave valuables visible in a car.'}};

const LANGS=[['en','English'],['es','Español'],['it','Italiano'],['ja','日本語'],['de','Deutsch'],['pt','Português'],['nl','Nederlands'],['fr','Français'],['zh','繁體中文'],["th","ภาษาไทย"],["vi","Tiếng Việt"],["id","Bahasa Indonesia"],["ca","Català"],["af","Afrikaans"],["zu","isiZulu"],["mi","te reo Māori"],["fj","Vosa Vakaviti"],["sm","Gagana Samoa"],["to","lea faka-Tonga"]];
const LOC={en:'en-US',es:'es-ES',it:'it-IT',ja:'ja-JP',de:'de-DE',pt:'pt-PT',nl:'nl-NL',fr:'fr-FR',zh:'zh-TW',th:"th-TH",vi:"vi-VN",id:"id-ID",ca:"ca-ES",af:"af-ZA",zu:"zu-ZA",mi:"mi-NZ",fj:"fj-FJ",sm:"sm-WS",to:"to-TO","th":"th-TH","vi":"vi-VN","id":"id-ID","ca":"ca-ES","af":"af-ZA","zu":"zu-ZA","mi":"mi-NZ","fj":"fj-FJ","sm":"sm-WS","to":"to-TO"};
const TR=window.__kzTr||{ui:{},travel:{}};
Object.keys(TR.ui||{}).forEach(l=>{UI[l]=TR.ui[l];});
const lang=()=>{try{return UI[st.lang]?st.lang:'en';}catch(e){return 'en';}};
const t=(k,v)=>{let s=(UI[lang()]&&UI[lang()][k]!=null)?UI[lang()][k]:(UI.en[k]!=null?UI.en[k]:k);if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s;};
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>/^https:\/\//i.test(u||'')?u:'';
const enc=encodeURIComponent;
const ISO={jp:'JP',es:'ES',de:'DE',nl:'NL',uk:'GB',pt:'PT',tw:'TW',be:'BE',fr:'FR',it:'IT',mx:'MX',pa:'PA',pr:'PR',nz:'NZ',th:'TH',vn:'VN',idn:'ID',au:'AU',cr:'CR',col:'CO',za:'ZA',us:'US'};
function cname(c){if(c==='sp')return t('sp');try{return new Intl.DisplayNames([LOC[lang()]],{type:'region'}).of(ISO[c]||'US');}catch(e){return ISO[c]||c;}}
function rname(r){if(ISO[r]&&r!=='us')return cname(r);if(r==='sp')return t('sp');try{return REGION_NAME[r]||r;}catch(e){return r;}}
const countryOfR=r=>(['jp','es','de','nl','nz','sp','th','vn','idn','au','cr','col','za','mx','pa','pr','tw','uk','pt','be','fr','it'].includes(r)?r:'us');
const TYPES=['restaurant','bar','hotel'];
const SUB={restaurant:['Food','Service','Ambience','Value'],bar:['Drinks','Vibe','Service','Value'],hotel:['Room','Service','Location','Cleanliness','Value']};
const tlab=ty=>t('ty_'+(TYPES.includes(ty)?ty:'place'));
const trv=(c)=>{const o=(TR.travel&&TR.travel[lang()]&&TR.travel[lang()][c])||{};const b=TRAVEL[c]||{};const r={};Object.keys(b).forEach(k=>{r[k]=o[k]||b[k];});return r;};
const fmtD=(ds,o)=>{try{const p=ds.split('-');return new Date(+p[0],+p[1]-1,+p[2],12).toLocaleDateString(LOC[lang()],o||{weekday:'short',month:'short',day:'numeric'});}catch(e){return ds;}};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addDays=(ds,n)=>{const p=ds.split('-');const d=new Date(+p[0],+p[1]-1,+p[2]+n,12);return ymd(d);};
const diffDays=(a,b)=>Math.round((new Date(b.split('-')[0],b.split('-')[1]-1,b.split('-')[2],12)-new Date(a.split('-')[0],a.split('-')[1]-1,a.split('-')[2],12))/864e5);
const nmEv=x=>{try{return (typeof NM==='function'?NM(x):x.n)||x.n;}catch(e){return x.n;}};
const vnEv=x=>{try{return (typeof VN==='function'?VN(x):x.v)||x.v||'';}catch(e){return x.v||'';}};

/* ---- chrome dictionary patches + DOM translator ---- */
const CH=TR.chrome||{};
try{Object.keys(CH).forEach(l=>{const m=CH[l]||{};const mm={};Object.keys(m.left||{}).forEach(k=>{mm[k.replace(/^@/,'')]=m.left[k];});
 if(l==='ja')Object.assign(JA,mm);else if(l==='es')Object.assign(ES,mm);else if(l==='it')Object.assign(IT,mm);else if(l==='fr'){if(m.cal&&m.kkx)KKX_DATA.fr=Object.assign({},m.cal,{D:Object.assign({},m.kkx,mm)});}else if(KKX_DATA[l])Object.assign(KKX_DATA[l].D,mm);});}catch(e){}
/* French dates arrive here, after the first list draw: redraw once so day headings are in French */
try{if(typeof st!=='undefined'&&st.lang==='fr'&&KKX_DATA.fr&&typeof render==='function'){if(window.__kkList)window.__kkList.sig='';render();}}catch(e){}
const TXN=new WeakMap(),ATT=new WeakMap();
function domTr(){
  const l=lang(),map=l==='en'?null:(CH[l]&&CH[l].left)||{};
  const get=k=>map?map[k]:null;
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:n=>{if(n.nodeType===1){const c=n.tagName;if(c==='SCRIPT'||c==='STYLE'||n.id==='kk-korner'||n.matches('article.ev,.pick,#list'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_SKIP;}return NodeFilter.FILTER_ACCEPT;}});
  let n;while(n=w.nextNode()){const orig=TXN.get(n);const cur=n.textContent;
    if(orig!==undefined){const v=get(orig);const want=v||orig;if(cur!==want&&(cur===orig||cur===TXN.get(n+'t'))){n.textContent=want;}else if(cur!==want&&map===null){n.textContent=orig;}continue;}
    const k=cur.replace(/\s+/g,' ').trim();if(k&&map&&map[k]!=null){TXN.set(n,cur);n.textContent=cur.replace(k,map[k]);}}
  document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(e=>{if(e.closest('#kk-korner,article.ev'))return;['aria-label','title','placeholder'].forEach(a=>{const v=e.getAttribute(a);if(v==null)return;const key='@'+a;let o=e.dataset['kzo'+a.replace('-','')];
    if(o===undefined){if(map&&(map['@'+v]!=null)){e.dataset['kzo'+a.replace('-','')]=v;e.setAttribute(a,map['@'+v]);}}
    else{const want=map&&map['@'+o]!=null?map['@'+o]:o;if(v!==want)e.setAttribute(a,want);}});});
}

let DB=null,ASSETS=null,DL=null,CAN=false,UID=null,inited=false,KDB=null;
window.kkKZReset=()=>{inited=false;CAN=false;ASSETS=null;KDB=null;};
if(window.kkSB)kkSB.on(ev=>{if(ev!=='init'&&ev!=='synced')window.kkKZReset();});
const cache={};let cur=null,view={mode:'reviews',type:'all',city:'',q:'',sort:'top'},root=null,stack=[],lastLang=null;
const cc=()=>{try{return st.country||'us';}catch(e){return 'us';}};
async function init(){if(inited)return;inited=true;
  try{DB=await window.claude?.use?.('db');}catch(e){}
  try{const u=await window.claude?.use?.('user');if(u){CAN=!!(await u.isOwner()||await u.canEdit());try{UID=await u.id();}catch(e){}}}catch(e){}
  if(CAN){try{ASSETS=await window.claude?.use?.('assets');}catch(e){}}
  try{DL=await window.claude?.use?.('downloads');}catch(e){}
  KDB=DB;try{if(!DB&&window.kkSB){await kkSB.ready;KDB=kkSB.kornerDB();if(!CAN){CAN=await kkSB.isAdmin();if(CAN){UID=UID||kkSB.uid();ASSETS=ASSETS||kkSB.assets;}}}}catch(e){}
}
async function load(c,force){
  if(cache[c]&&!force)return cache[c];
  let items=[];
  if(KDB){try{const s=await KDB.collection('places').doc('korner-'+c).get();if(s&&s.exists){const d=s.data();if(d&&Array.isArray(d.items))items=d.items;cache[c+'#m']=(d&&d.stay)||{};}}catch(e){}}
  cache[c]=items;return items;
}
function build(){
  if(root)return;root=document.createElement('div');root.id='kk-korner';root.hidden=true;root.setAttribute('role','dialog');root.setAttribute('aria-label',t('brand'));document.body.appendChild(root);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root&&!root.hidden){if($('.kz-lb')){$('.kz-lb').remove();return;}back();}});
}
const top=()=>stack[stack.length-1];
function rerender(){const f=top();if(f)f();}
function back(){if(stack.length>1){stack.pop();rerender();root.scrollTop=0;}else close();}
function close(){if(root)root.hidden=true;stack=[];document.documentElement.style.overflow='';}
async function open(mode){
  build();await init();cur=cc();view.mode=mode||'reviews';root.hidden=false;document.documentElement.style.overflow='hidden';lastLang=lang();
  root.innerHTML='<div class="kz-in"><div class="kz-empty">'+esc(t('loading'))+'</div></div>';
  stack=[mainView];await load(cur,true);mainView();root.scrollTop=0;
}
function mainView(){const m=view.mode;if(m==='stay')return stayView();if(m==='go')return goView();if(m==='trip')return tripList();return listView();}
const overall=it=>typeof it.overall==='number'?it.overall:0;
const to5=n=>{n=+n;if(!isFinite(n))return 0;return n>5?n/2:n;};
const ov5=it=>to5(overall(it));
const fmt=n=>(Math.round(to5(n)*10)/10).toFixed(1);
function langSel(){return '<select class="kz-sel kz-lg" data-kz="lang" aria-label="'+esc(t('lang'))+'">'+LANGS.map(l=>'<option value="'+l[0]+'"'+(lang()===l[0]?' selected':'')+'>'+l[1]+'</option>').join('')+'</select>';}
function head(title,sub,extra){return '<div class="kz-top"><button class="kz-x" data-kz="back" aria-label="'+esc(t('back'))+'">'+(stack.length>1?'‹':'×')+'</button><div style="min-width:0"><h1 class="kz-h">'+title+'</h1>'+(sub?'<p class="kz-sub">'+esc(sub)+'</p>':'')+'</div><span class="kz-gap"></span>'+langSel()+(extra||'')+'</div>';}
function modeTabs(){return '<div class="kz-bar">'+['reviews','stay','go','trip'].map(m=>'<button class="kz-chip" data-kz="mode" data-v="'+m+'" aria-pressed="'+(view.mode===m)+'">'+esc(t('m_'+m))+'</button>').join('')+'</div>';}
const mhead=(sub,extra)=>head(esc(t('brand')),cname(cur)+' · '+t('sub_'+sub),extra);
const addBtn=()=>CAN?'<button class="kz-add" data-kz="add">'+esc(t('add'))+'</button>':'';
/* ---------- reviews ---------- */
function listView(){
  const c=cur,all=cache[c]||[];
  const cities=[...new Set(all.map(i=>i.city).filter(Boolean))].sort();
  let rows=all.filter(i=>(view.type==='all'||i.type===view.type)&&(!view.city||i.city===view.city)&&(!view.q||(i.name+' '+(i.city||'')+' '+(i.area||'')+' '+(i.verdict||'')).toLowerCase().includes(view.q.toLowerCase())));
  rows=rows.slice().sort((a,b)=>view.sort==='new'?String(b.date||b.at||'').localeCompare(String(a.date||a.at||'')):ov5(b)-ov5(a));
  const chips=[['all',t('all')],['restaurant',t('restaurants')],['bar',t('bars')],['hotel',t('hotels')]].map(x=>'<button class="kz-chip" data-kz="type" data-v="'+x[0]+'" aria-pressed="'+(view.type===x[0])+'">'+esc(x[1])+'</button>').join('');
  const cs=cities.length>1?'<select class="kz-sel" data-kz="city" aria-label="'+esc(t('f_city'))+'"><option value="">'+esc(t('allcities'))+'</option>'+cities.map(x=>'<option'+(view.city===x?' selected':'')+' value="'+esc(x)+'">'+esc(x)+'</option>').join('')+'</select>':'';
  const cards=rows.map(i=>{const ph=(i.photos||[]).map(safe).filter(Boolean)[0];
    return '<button class="kz-card" data-kz="open" data-id="'+esc(i.id)+'"><div class="kz-ph">'+(ph?'<img decoding="async" loading="lazy" alt="" src="'+esc(ph)+'">':esc(tlab(i.type)))+'<span class="kz-ty">'+esc(tlab(i.type))+'</span><span class="kz-sc">'+fmt(overall(i))+'</span></div><div class="kz-bd"><b>'+esc(i.name)+'</b><span class="kz-m">'+esc([i.area,i.city,i.price].filter(Boolean).join(' · '))+'</span>'+(i.verdict?'<span class="kz-vd">'+esc(i.verdict)+'</span>':'')+'</div></button>';}).join('');
  const emp=all.length?t('emptyF'):t('empty0',{c:cname(c)})+(CAN?t('empty0e'):t('empty0r'));
  root.innerHTML='<div class="kz-in">'+mhead('reviews',addBtn()+'<button type="button" class="kz-add kk-airbtn" data-kkairform>'+esc(t('airBtn'))+'</button>')+modeTabs()+
   '<div class="kz-bar">'+chips+cs+'<select class="kz-sel" data-kz="sort" aria-label="Sort"><option value="top"'+(view.sort==='top'?' selected':'')+'>'+esc(t('top'))+'</option><option value="new"'+(view.sort==='new'?' selected':'')+'>'+esc(t('newest'))+'</option></select><input class="kz-q" data-kz="q" type="search" placeholder="'+esc(t('search'))+'" value="'+esc(view.q)+'"></div>'+
   (rows.length?'<div class="kz-grid">'+cards+'</div>':'<div class="kz-empty">'+esc(emp)+'</div>')+
   (!KDB?'<p class="kz-ro">'+esc(t('nodb'))+'</p>':'')+'<p class="kz-ro">'+esc(t('foot'))+'</p></div>';
  const q=$('.kz-q',root);if(q&&view._f){q.focus();q.setSelectionRange(q.value.length,q.value.length);view._f=0;}
}
function mtier(n){n=n||'';if(/ritz[- ]carlton|st\.? regis|jw marriott|\bedition\b|luxury collection|bulgari|\bW (hotel|\w+)|westin/i.test(n))return 3;if(/renaissance|sheraton|le m[eé]ridien|autograph collection|tribute portfolio|design hotels|gaylord|\bmarriott\b|delta hotels/i.test(n))return 2;if(/courtyard|residence inn|fairfield|springhill|ac hotel|moxy|element|aloft|towneplace|four points/i.test(n))return 1;return 0;}
const rankH=(a,b)=>((mtier(b.name)>=2?mtier(b.name):0)-(mtier(a.name)>=2?mtier(a.name):0))||ov5(b)-ov5(a);
const bonvoy=n=>mtier(n)>=2?'<span class="kz-bv">'+esc(t('st_badge'))+'</span>':'';
function hotelLinks(q,m,d){
  const bk='https://www.booking.com/searchresults.html?ss='+enc(q)+(d?'&checkin='+d[0]+'&checkout='+d[1]:'');
  const gq='hotels in '+q+(d?' '+d[0]+' to '+d[1]:'');
  return (m?'<a class="kz-btn pri" target="_blank" rel="noopener noreferrer" href="https://www.google.com/travel/search?q='+enc('Ritz-Carlton JW Marriott Westin St. Regis Marriott hotels in '+q+(d?' '+d[0]+' to '+d[1]:''))+'">'+esc(t('st_bonvoy'))+'</a>':'')+'<a class="kz-btn" target="_blank" rel="noopener noreferrer" href="https://www.google.com/travel/search?q='+enc(gq)+'">'+esc(t('st_google'))+'</a><a class="kz-btn" target="_blank" rel="noopener noreferrer" href="'+esc(bk)+'">'+esc(t('st_booking'))+'</a>';}
const STAY_REC=new Proxy({},{get:(_,k)=>(window.__kkSTAYREC||{})[k],has:(_,k)=>k in (window.__kkSTAYREC||{}),ownKeys:()=>Reflect.ownKeys(window.__kkSTAYREC||{}),getOwnPropertyDescriptor:(_,k)=>{var o=window.__kkSTAYREC||{};return Object.getOwnPropertyDescriptor(o,k)||(k in o?{enumerable:true,configurable:true}:undefined);}});window.kkStayRec=STAY_REC;

function kzSc(h){const g=h&&h.gr!=null?+h.gr:null,y=h&&h.yr!=null?+h.yr:null,c=g!=null&&y!=null?(g+y)/2:(g!=null?g:y);if(c==null)return '';const f=n=>Number(n||0).toLocaleString('en-US');return '★'+(Math.round(c*10)/10).toFixed(1)+' ('+[g!=null?'Google '+g+(h.gn?' '+f(h.gn):''):'',y!=null?'Yelp '+y+(h.yn?' '+f(h.yn):''):''].filter(Boolean).join(' / ')+')';}
function kkStayHost(u){try{const x=new URL(/^(https?:)/i.test(u||'')?u:'https://'+u);return (x.hostname||'').replace(/^www\./i,'').toLowerCase();}catch(e){return '';}}
function kkStayClean(u){try{if(!u)return '';const x=new URL(/^(https?:)/i.test(u)?u:'https://'+u);if(!/^https?:$/i.test(x.protocol))return '';x.protocol='https:';x.search='';x.hash='';const h=x.hostname.replace(/^www\./i,'').toLowerCase();if(!h||!/\./.test(h))return '';return x.href;}catch(e){return '';}}
const KK_BP=[
 {id:'marriott',p:'Marriott Bonvoy',host:/(^|\.)marriott\.(com|fr|de|es|it|nl|co\.uk|co\.jp|com\.[a-z]{2}|co\.[a-z]{2})$|(^|\.)ritzcarlton\.com$/i,name:/marriott|ritz[- ]carlton|\bst\.? regis\b|\bwestin\b|\bsheraton\b|le m[ée]ridien|autograph collection|tribute portfolio|luxury collection|\bgaylord\b|jw marriott|\bac hotels?\b|\bac hotel\b|\baloft\b|\bmoxy\b|element by westin|four points|residence inn|towneplace|springhill|fairfield(?: inn| by marriott)|\bcity express\b|\bcourtyard\b|\bdelta hotels\b|\bedition\b|design hotels|protea hotel/i,q:s=>'https://www.marriott.com/search/submitSearch.mi?destinationAddress.destination='+encodeURIComponent(s)+'&searchType=InCity'},
 {id:'hilton',p:'Hilton Honors',host:/(^|\.)hilton\.(com|co\.uk|fr|de|es|it|com\.[a-z]{2}|co\.[a-z]{2})$|(^|\.)(waldorfastoria|conradhotels|doubletree|hamptoninn|embassysuites|homewoodsuites|home2suites)\.com$/i,name:/\bhilton\b|waldorf[\s-]astoria|\bconrad\b|doubletrees?|double tree|embassy suites|hampton inn|hilton garden|\bhomewood suites\b|\bhome2\b|canopy by|curio (?:collection|by)|\btapestry collection\b|\blxr hotels\b|signia by|\bmotto by|\btempo by|\btru by|spark by hilton/i,q:s=>'https://www.hilton.com/en/search/?query='+encodeURIComponent(s)},
 {id:'ihg',p:'IHG One Rewards',host:/(^|\.)(ihg|holidayinn|intercontinental|crowneplaza|kimptonhotels|hotelindigo|sixsenses|staybridge|candlewoodsuites|vocohotels)\.com$/i,name:/holiday inn|crowne plaza|intercontinental|inter-continental|staybridge|candlewood|hotel indigo|\bkimpton\b|\bvoco\b|six senses|hualuxe|\beven hotels?\b|\bavid hotels?\b|atwell suites|vignette collection/i,q:s=>'https://www.ihg.com/hotels/us/en/find-hotels/hotel-search?qDest='+encodeURIComponent(s)},
 {id:'hyatt',p:'World of Hyatt',host:/(^|\.)(hyatt|andaz|thompsonhotels|alilahotels|hyattinclusivecollection)\.com$/i,name:/\bhyatt\b|\bandaz\b|caption by hyatt|unbound collection|destination by hyatt|\bmiraval\b|impression by hyatt|\balila\b/i,q:s=>'https://www.hyatt.com/explore-hotels/search?location='+encodeURIComponent(s)},
 {id:'accor',p:'Accor ALL',host:/(^|\.)((all\.)?accor\.com|ibis\.com|novotel\.com|mercure\.com|adagio-city\.com|sofitel\.com|pullmanhotels\.com|fairmont\.com|raffles\.com|movenpick\.com|swissotel\.com|mama-shelter\.com|thehoxton\.com|25hours-hotels\.com)$/i,name:/\bnovotel\b|\bmercure\b|\bibis\b|\bsofitel\b|\bpullman\b|\bfairmont\b|\braffles\b|m[oö]venpick|swiss[oô]tel|mama shelter|\b25hours\b|\bthe hoxton\b|\bmgallery\b|\brixos\b|\bthe sebel\b/i,q:s=>'https://all.accor.com/ssr/app/accor/hotels/index.en.shtml?destination='+encodeURIComponent(s)},
 {id:'wyndham',p:'Wyndham Rewards',host:/(^|\.)(wyndhamhotels|wyndham|ramada|daysinn|super8|laquinta|laquintainn|wyndhamdestinations|wyndhamhotelgroup)\.(com|de)$/i,name:/\bwyndham\b|\bramada\b|days inn|\bsuper 8\b|\bsuper8\b|\bla quinta\b|\bwingate\b|howard johnson|\bmicrotel\b|\bbaymont\b|\bhawthorn\b|tryp by wyndham|trademark collection|\bamericinn\b|knights inn/i,q:s=>'https://www.wyndhamhotels.com/search-results?searchTerm='+encodeURIComponent(s)},
 {id:'choice',p:'Choice Privileges',host:/(^|\.)choicehotels\.com$/i,name:/comfort inn|comfort suites|quality inn|quality suites|sleep inn|\bclarion\b|\bcambria (?:hotel|suites)\b|ascend (?:hotel|collection)|econo lodge|\brodeway\b|mainstay suites|woodspring|everhome/i,q:s=>'https://www.choicehotels.com/search?q='+encodeURIComponent(s)},
 {id:'bw',p:'Best Western Rewards',host:/(^|\.)bestwestern\.com$/i,name:/best western|surestay|aiden by best western/i,q:s=>'https://www.bestwestern.com/en_US/book/hotel-search.html?destination='+encodeURIComponent(s)}
];
function kkStayProg(h){const n=String((h&&h.n)||'');const cm=/\bcitizenm\b/i.test(n);if(h&&h.mv&&!cm)return KK_BP[0];const ho=kkStayHost(h&&h.u);for(const b of KK_BP){if(b.name.test(n))return b;}if(!cm){for(const b of KK_BP){if(ho&&b.host.test(ho))return b;}}return null;}
function kkStayOwn(h,b){if(!b||cmOf(h))return '';const u=h&&h.u||'';const ho=kkStayHost(u);if(!ho||!b.host.test(ho))return '';if(/wyndhamhotelgroup\./i.test(ho))return '';const id=(u.match(/\/hotel[-/]([A-Za-z0-9]{3,6})(?:[-/]|$)/i)||[])[1];if(b.id==='accor'&&id&&!/(^|\.)(all\.)?accor\.com$/i.test(ho))return 'https://all.accor.com/hotel/'+id+'/index.en.shtml';try{const x=new URL(/^(https?:)/i.test(u)?u:'https://'+u);if((x.pathname||'/')==='/')return '';}catch(e){}return kkStayClean(u);}
function kkStayBooks(h,city){const q=[h&&h.n,city].filter(Boolean).join(', ');const b=kkStayProg(h);const out=[];if(b){const own=kkStayOwn(h,b);out.push({id:b.id,p:b.p,href:own||b.q(q)});}const dl=(u,rx)=>{try{const x=new URL(String(u||''));return x.protocol==='https:'&&rx.test(x.hostname)?x.href:'';}catch(e){return '';}};const bk=dl(h&&h.bk,/(^|\.)booking\.com$/i),ab=dl(h&&h.ab,/(^|\.)airbnb\.com$/i),vr=dl(h&&h.vr,/(^|\.)vrbo\.com$/i);if(bk)out.push({id:'booking',p:'Booking.com',href:bk});if(ab)out.push({id:'airbnb',p:'Airbnb',href:ab});if(vr)out.push({id:'vrbo',p:'Vrbo',href:vr});if(!bk&&!ab&&!vr)out.push({id:'booking',p:null,href:'https://www.booking.com/searchresults.html?ss='+encodeURIComponent(q)});return out.slice(0,2);}
function cmOf(h){return /\bcitizenm\b/i.test(String((h&&h.n)||''));}
window.kkStayBooks=kkStayBooks;window.kkStayProg=h=>((kkStayProg(h)||{}).id||null);
function recCard(h,city){
  const maps='https://www.google.com/maps/search/?api=1&query='+enc([h.n,h.a,city].filter(Boolean).join(' '));
  const site=safe(h.u);
  return '<div class="kz-card kz-hc"><div class="kz-ph">'+esc(tlab('hotel'))+'<span class="kz-ty">'+esc(tlab('hotel'))+'</span></div><div class="kz-bd"><b class="kz-hn">'+esc(h.n)+'</b><span class="kz-m">'+esc([h.a,h.p,kzSc(h)].filter(Boolean).join(' · '))+'</span>'+(h.w?'<span class="kz-vd">'+esc(h.w)+'</span>':'')+'<div class="kz-acts kz-hacts">'+(site?'<a class="kz-btn pri" target="_blank" rel="noopener noreferrer" href="'+esc(site)+'">'+esc(t('website'))+'</a>':'')+'<a class="kz-btn" target="_blank" rel="noopener noreferrer" href="'+esc(maps)+'">'+esc(t('st_map'))+'</a>'+(window.kkStayBooks?kkStayBooks(h,city):[]).map(b=>'<a class="kz-btn" data-kkbook="'+esc(b.id)+'" target="_blank" rel="noopener" href="'+esc(b.href)+'">'+esc(b.p?t('bookOn',{p:b.p}):t('book'))+'</a>').join('')+'</div></div></div>';
}
function stayRecs(city){const c=cur,pack=STAY_REC[c]||{};return pack[city]||pack[city.split(',')[0]]||[];}
function stayView(){
  const c=cur,all=(cache[c]||[]).filter(i=>i.type==='hotel');const notes=cache[c+'#m']||{};
  const cities=[...new Set((CITIES[c]||[]).concat(all.map(i=>i.city).filter(Boolean)).concat(Object.keys(STAY_REC[c]||{})))];
  const sec=cities.map(city=>{const key=city.split(',')[0];let hs=all.filter(i=>(i.city||'')===city);if(!hs.length)hs=all.filter(i=>(i.city||'')===key);hs=hs.slice().sort(rankH);const nt=notes[city]||'';
    const rec=stayRecs(city);
    return '<section class="kz-stay"><h3>'+esc(city)+'</h3>'+(nt&&!CAN?'<p class="kz-note" style="margin:0 0 10px">'+esc(nt)+'</p>':'')+
     (CAN?'<textarea class="kz-nt" data-city="'+esc(city)+'" placeholder="'+esc(t('st_ph',{c:key}))+'">'+esc(nt)+'</textarea><button class="kz-btn" data-kz="staysave" data-city="'+esc(city)+'">'+esc(t('st_save'))+'</button>':'')+
     (rec.length?'<div class="kz-grid" style="margin:10px 0">'+rec.map(h=>recCard(h,city)).join('')+'</div>':'')+
     (hs.length?'<div class="kz-grid" style="margin:10px 0">'+hs.map(i=>{const ph=(i.photos||[]).map(safe).filter(Boolean)[0];return '<button class="kz-card" data-kz="open" data-id="'+esc(i.id)+'"><div class="kz-ph">'+(ph?'<img decoding="async" loading="lazy" alt="" src="'+esc(ph)+'">':esc(tlab('hotel')))+'<span class="kz-sc">'+fmt(overall(i))+'</span></div><div class="kz-bd"><b>'+esc(i.name)+'</b>'+bonvoy(i.name)+'<span class="kz-m">'+esc([i.area,i.price].filter(Boolean).join(' · '))+'</span>'+(i.verdict?'<span class="kz-vd">'+esc(i.verdict)+'</span>':'')+'</div></button>';}).join('')+'</div>':'')+
     (!rec.length&&!hs.length?'<p class="kz-m" style="margin:6px 0 10px">'+esc(t('st_none'))+'</p>':'')+
     '<div class="kz-acts">'+hotelLinks(city,1)+'</div></section>';}).join('');
  root.innerHTML='<div class="kz-in">'+mhead('stay',addBtn())+modeTabs()+sec+'<p class="kz-ro">'+esc(t('st_foot'))+'</p></div>';
}
function goView(){
  const c=cur,x=trv(c);const has=!!TRAVEL[c];
  const row=(k,v)=>v?'<div class="kz-note"><h4>'+esc(t('g_'+k))+'</h4>'+esc(v)+'</div>':'';
  root.innerHTML='<div class="kz-in">'+mhead('go')+modeTabs()+(has?'<div class="kz-det">'+row('air',x.air)+row('town',x.town)+row('get',x.get)+row('money',x.money)+row('sim',x.sim)+row('season',x.season)+row('tip',x.tip)+'<div class="kz-acts"><a class="kz-btn" target="_blank" rel="noopener noreferrer" href="https://www.google.com/travel/flights?q='+enc('flights to '+(CITIES[c]||[cname(c)])[0])+'">'+esc(t('g_flights'))+'</a></div></div>':'<div class="kz-empty">'+esc(t('g_none'))+'</div>')+'<p class="kz-ro">'+esc(t('g_foot'))+'</p></div>';
}
function detailView(id){
  const it=(cache[cur]||[]).find(x=>x.id===id);if(!it){back();return;}
  const ph=(it.photos||[]).map(safe).filter(Boolean);const sc=it.scores||{};
  const bars=Object.keys(sc).map(k=>'<div class="kz-bar1"><span>'+esc(UI.en['s_'+k]?t('s_'+k):k)+'</span><i style="--w:'+Math.max(0,Math.min(100,to5(sc[k])*20))+'%"></i><span>'+fmt(sc[k])+'</span></div>').join('');
  const lk=safe(it.link);
  root.innerHTML='<div class="kz-in">'+head(esc(it.name),[tlab(it.type),it.area,it.city,it.price].filter(Boolean).join(' · '))+'<div class="kz-det">'+
   (ph.length?'<div class="kz-gal">'+ph.map(u=>'<img decoding="async" loading="lazy" data-kz="zoom" alt="" src="'+esc(u)+'">').join('')+'</div>':'')+
   '<div class="kz-big"><span class="kz-sc">'+fmt(overall(it))+'</span><div>'+(it.verdict?'<h2>'+esc(it.verdict)+'</h2>':'<h2>'+esc(t('overall'))+'</h2>')+(it.date?'<p class="kz-sub">'+esc(t('visited',{d:fmtD(it.date,{year:'numeric',month:'short',day:'numeric'})}))+'</p>':'')+'</div></div>'+
   (bars?'<div class="kz-bars">'+bars+'</div>':'')+
   ((it.order||it.skip)?'<div class="kz-two">'+(it.order?'<div class="kz-note ok"><h4>'+esc(t('order'))+'</h4>'+esc(it.order)+'</div>':'')+(it.skip?'<div class="kz-note no"><h4>'+esc(t('skip'))+'</h4>'+esc(it.skip)+'</div>':'')+'</div>':'')+
   (it.notes?'<div class="kz-note"><h4>'+esc(t('notes'))+'</h4>'+esc(it.notes)+'</div>':'')+
   '<div class="kz-acts">'+(lk?'<a class="kz-btn" target="_blank" rel="noopener noreferrer" href="'+esc(lk)+'">'+esc(t('website'))+'</a>':'')+(it.type==='hotel'?hotelLinks(it.name+' '+(it.city||'')):'')+(CAN?'<button class="kz-btn" data-kz="edit" data-id="'+esc(it.id)+'">'+esc(t('edit'))+'</button>':'')+'</div></div></div>';
  root.scrollTop=0;
}
window.kkKZAdd=async function(ty){await open('reviews');if(!CAN)return false;stack.push(()=>formView(null,ty));formView(null,ty);return true;};
function formView(id,ty0){
  const ex=id?(cache[cur]||[]).find(x=>x.id===id):null;
  const f=ex?JSON.parse(JSON.stringify(ex)):{id:'k'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),type:ty0||'restaurant',name:'',city:'',area:'',price:'$$',date:ymd(new Date()),scores:{},photos:[],order:'',skip:'',verdict:'',notes:'',link:'',overall:0,_auto:true};
  if(ex){f._auto=false;if(f.overall>5)f.overall=to5(f.overall);Object.keys(f.scores||{}).forEach(k=>{if(f.scores[k]>5)f.scores[k]=to5(f.scores[k]);});}
  const render=()=>{
    const subs=SUB[f.type];subs.forEach(k=>{if(f.scores[k]==null)f.scores[k]=3.5;});
    Object.keys(f.scores).forEach(k=>{if(!subs.includes(k))delete f.scores[k];});
    const avg=subs.reduce((a,k)=>a+f.scores[k],0)/subs.length;if(f._auto||!f.overall)f.overall=Math.round(avg*10)/10;
    const seg=(name,list,val)=>'<div class="kz-seg">'+list.map(x=>'<button type="button" class="kz-chip" data-kz="'+name+'" data-v="'+x[0]+'" aria-pressed="'+(val===x[0])+'">'+esc(x[1])+'</button>').join('')+'</div>';
    root.innerHTML='<div class="kz-in">'+head(esc(ex?t('f_edit'):t('f_new')),'')+'<form class="kz-form" novalidate>'+
     '<div class="kz-f"><span class="l">'+esc(t('f_type'))+'</span>'+seg('ftype',TYPES.map(x=>[x,t('ty_'+x)]),f.type)+'</div>'+
     '<div class="kz-f"><label>'+esc(t('f_name'))+'</label><input type="text" data-f="name" maxlength="120" value="'+esc(f.name)+'"></div>'+
     '<div class="kz-two"><div class="kz-f"><label>'+esc(t('f_city'))+'</label><input type="text" data-f="city" maxlength="60" value="'+esc(f.city)+'"></div><div class="kz-f"><label>'+esc(t('f_area'))+'</label><input type="text" data-f="area" maxlength="60" value="'+esc(f.area)+'"></div></div>'+
     '<div class="kz-f"><span class="l">'+esc(t('f_price'))+'</span>'+seg('fprice',['$','$$','$$$','$$$$'].map(x=>[x,x]),f.price)+'</div>'+
     '<div class="kz-f"><label>'+esc(t('f_date'))+'</label><input type="date" data-f="date" value="'+esc(f.date)+'"></div>'+
     '<div class="kz-f"><span class="l">'+esc(t('f_ratings'))+'</span>'+subs.map(k=>'<div class="kz-rng"><span>'+esc(t('s_'+k))+'</span><input type="range" min="0" max="5" step="0.1" data-s="'+k+'" value="'+f.scores[k]+'"><output>'+fmt(f.scores[k])+'</output></div>').join('')+
       '<div class="kz-rng"><b>'+esc(t('overall'))+'</b><input type="range" min="0" max="5" step="0.1" data-o="1" value="'+f.overall+'"><output>'+fmt(f.overall)+'</output></div></div>'+
     '<div class="kz-f"><label>'+esc(t('f_verdict'))+'</label><input type="text" data-f="verdict" maxlength="140" value="'+esc(f.verdict)+'"></div>'+
     '<div class="kz-f"><label>'+esc(t('order'))+'</label><textarea data-f="order" maxlength="600">'+esc(f.order)+'</textarea></div>'+
     '<div class="kz-f"><label>'+esc(t('skip'))+'</label><textarea data-f="skip" maxlength="600">'+esc(f.skip)+'</textarea></div>'+
     '<div class="kz-f"><label>'+esc(t('f_critique'))+'</label><textarea data-f="notes" maxlength="3000" style="min-height:120px">'+esc(f.notes)+'</textarea></div>'+
     '<div class="kz-f"><label>'+esc(t('f_web'))+'</label><input type="url" data-f="link" value="'+esc(f.link)+'"></div>'+
     '<div class="kz-f"><span class="l">'+esc(t('f_photos'))+'</span><div class="kz-ths">'+f.photos.map((u,i)=>'<div class="kz-th"><img loading="lazy" decoding="async" alt="" src="'+esc(u)+'"><button type="button" data-kz="rmph" data-i="'+i+'" aria-label="'+esc(t('t_remove'))+'">×</button></div>').join('')+'</div>'+
       (ASSETS?'<input type="file" accept="image/*" multiple data-kz="file">':'<span class="kz-m">'+esc(t('f_nophoto'))+'</span>')+'</div>'+
     '<div class="kz-err" role="alert"></div><div class="kz-acts"><button type="submit" class="kz-btn pri">'+esc(t('save'))+'</button><button type="button" class="kz-btn" data-kz="cancel">'+esc(t('cancel'))+'</button>'+(ex?'<button type="button" class="kz-btn del" data-kz="del">'+esc(t('del'))+'</button>':'')+'</div></form></div>';
    const form=$('form',root);
    form.addEventListener('input',e=>{const x=e.target;
      if(x.dataset.f){f[x.dataset.f]=x.value;}
      else if(x.dataset.s){f.scores[x.dataset.s]=+x.value;x.nextElementSibling.textContent=fmt(+x.value);if(f._auto){const a=subs.reduce((s,k)=>s+f.scores[k],0)/subs.length;f.overall=Math.round(a*10)/10;const o=$('[data-o]',form);o.value=f.overall;o.nextElementSibling.textContent=fmt(f.overall);}}
      else if(x.dataset.o){f.overall=+x.value;f._auto=false;x.nextElementSibling.textContent=fmt(f.overall);}});
    form.addEventListener('click',async e=>{const b=e.target.closest('[data-kz]');if(!b)return;const k=b.dataset.kz;
      if(k==='ftype'){f.type=b.dataset.v;render();}
      else if(k==='fprice'){f.price=b.dataset.v;render();}
      else if(k==='rmph'){f.photos.splice(+b.dataset.i,1);render();}
      else if(k==='cancel'){back();}
      else if(k==='del'){if(b.dataset.armed!=='1'){b.dataset.armed='1';b.textContent=t('del2');return;}await save(f,true,form);}});
    form.addEventListener('change',async e=>{const x=e.target;if(x.dataset.kz!=='file'||!x.files.length)return;
      const err=$('.kz-err',form);err.textContent=t('uploading');
      try{for(const file of [...x.files]){if(f.photos.length>=8)break;const blob=await shrink(file);const r=await ASSETS.upload(blob);if(r&&r.url)f.photos.push(r.url);}render();}catch(z){err.textContent=t('upfail')+(z&&z.message||t('tryagain'));}});
    form.addEventListener('submit',e=>{e.preventDefault();save(f,false,form);});
  };
  render();root.scrollTop=0;
}
function shrink(file){return new Promise((res,rej)=>{if(!/^image\//.test(file.type))return rej(new Error('Not an image'));const u=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{const m=1600,s=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(new Error('Could not process photo')),'image/jpeg',.82);};
  im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('Could not read photo'));};im.src=u;});}
async function saveNote(city,text,btn){
  if(!KDB||!CAN)return;btn.textContent=t('saving');
  try{const ref=KDB.collection('places').doc('korner-'+cur);const s=await ref.get();const base=(s&&s.exists)?s.data():{};const stay=Object.assign({},base.stay||{});if(text)stay[city]=text;else delete stay[city];
    await ref.set(Object.assign({items:[]},base,{stay,updated:new Date().toISOString()}));cache[cur+'#m']=stay;btn.textContent=t('st_saved');setTimeout(()=>{btn.textContent=t('st_save');},1200);}
  catch(x){btn.textContent=t('st_fail');}
}
async function save(f,del,form){
  const err=$('.kz-err',form);
  if(!del&&!f.name.trim()){err.textContent=t('needname');return;}
  if(!del&&f.link&&!safe(f.link)){err.textContent=t('needhttps');return;}
  if(!KDB){err.textContent=t('nodb2');return;}
  err.textContent=t('saving');
  try{
    const ref=KDB.collection('places').doc('korner-'+cur);
    const s=await ref.get();let items=(s&&s.exists&&Array.isArray(s.data().items))?s.data().items:[];
    items=items.filter(x=>x.id!==f.id);
    if(!del){const o={id:f.id,type:f.type,name:f.name.trim(),city:(f.city||'').trim(),area:(f.area||'').trim(),price:f.price,date:f.date||'',overall:Math.round(f.overall*10)/10,scores:f.scores,photos:f.photos,order:(f.order||'').trim(),skip:(f.skip||'').trim(),verdict:(f.verdict||'').trim(),notes:(f.notes||'').trim(),link:safe(f.link),at:new Date().toISOString()};if(UID)o.by=UID;items.push(o);}
    const base=(s&&s.exists)?s.data():{};await ref.set(Object.assign({},base,{updated:new Date().toISOString(),items}));
    cache[cur]=items;stack=[mainView];mainView();root.scrollTop=0;
  }catch(x){err.textContent=t('savefail')+(x&&x.message||t('noedit'));}
}

/* ---------- trip planner (Supabase group trips; device-only fallback) ---------- */
let TRIPS=[],tcur=null,ttab='plan',tq='',tro=false,tpd='';
const lsGet=()=>{try{return JSON.parse(localStorage.getItem('kz-trips')||'[]');}catch(e){return [];}};
const lsSet=()=>{try{localStorage.setItem('kz-trips',JSON.stringify(TRIPS));}catch(e){}};
const tid=()=>'t'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const ART_URL=()=>{try{return ART;}catch(e){return location.href.split('#')[0];}};
Object.assign(UI.en,{t_people:'Trip members ({n})',t_you:'you',t_owner:'Owner',t_editor:'Can edit',t_rmm:'Remove',t_invite:'Copy invite link',t_invoff:'Turn off invite link',t_leave:'Leave trip',
 t_invited:'Invite link copied. Anyone signed in with this link can join and edit:',t_off:'Group trips aren’t switched on yet, so trips are saved on this device only.',t_loadfail2:'Couldn’t load your trips. Check your connection and try again.',
 t_signin_plan:'Sign in to plan trips with friends. Trips below are saved on this device only.',t_members:'{n} going',t_rate:'Rate your stops',t_onplan:'On the plan',t_suggested:'Suggested',t_suggest:'Suggest',t_dismiss:'Dismiss',
 t_noreviews:'Reviews',t_sort:'Sort',s_rec:'Recommended',s_score:'KUBO score',s_member:'Member rating',s_price:'Price (low to high)',s_name:'Name A–Z',t_allareas:'All areas',t_otherareas:'Other areas',t_grouparea:'Group by area',
 t_hlist:'KUBO-reviewed hotels',t_flts:'Our flights',t_airline:'Airline',t_flno:'Flight # (optional)',t_travelers:'Who’s on this flight',t_addfl:'Add flight',t_stays:'Where we’re staying',t_err:'Something went wrong: ',t_sugg:'Suggestions ({n})',t_sugby:'Suggested by {n} · pending',t_approve:'Approve',t_reject:'Reject',t_suggfl:'Suggest flight',t_nosugg:'No pending suggestions.',t_sugg_hint:'The trip owner approves suggestions before they go on the plan.',t_amember:'a member',t_nsugg:'{n} to review',t_joined:'You joined the trip.',t_rmdone:'Removed.'});
function evActive(x,d){if(x.s>d||(x.e||x.s)<d)return false;if(Array.isArray(x.dow)&&x.dow.length){const p=d.split('-');if(!x.dow.includes(new Date(+p[0],+p[1]-1,+p[2],12).getDay()))return false;}return true;}
function tripDays(tr){const n=diffDays(tr.start,tr.end)+1;return Array.from({length:Math.max(0,Math.min(30,n))},(_,i)=>addDays(tr.start,i));}
function tripEvents(tr){
  const days=tripDays(tr);let out=[];
  try{EV.forEach(x=>{if(!x||x.adult||x.r!==tr.r)return;if(typeof expired==='function'&&expired(x))return;if(tr.a&&x.a!==tr.a)return;const d=days.find(d=>evActive(x,d));if(d)out.push({x,d});});}catch(e){}
  out.sort((a,b)=>a.d.localeCompare(b.d)||((b.x.pick?1:0)-(a.x.pick?1:0))||String(a.x.t||'').localeCompare(String(b.x.t||'')));
  return out;
}
function destLabel(tr){return (tr.a?tr.a+', ':'')+rname(tr.r);}
/* server state */
let TOFF=false,SLIST=null,SERR=null,TW=null,TWID=null,tPend=false,hArea='';const STRIPS={};
const SBT=()=>!TOFF&&!!(window.kkSB&&kkSB.uid());
const isS=tr=>!!(tr&&tr._sb);
const isOwn=tr=>isS(tr)&&tr._owner===kkSB.uid();
const stNew=tr=>isOwn(tr)?'approved':'suggested';
const byName=(tr,u)=>{const m=(tr._members||[]).find(x=>x.user_id===u);return m?m.name:t('t_amember');};
const canRm=(tr,it)=>!isS(tr)||isOwn(tr)||(it.st==='suggested'&&!!it.by&&it.by===kkSB.uid());
const pendHtml=(tr,it)=>isS(tr)&&it.st==='suggested'?'<span class="kz-m kz-pend">'+esc(t('t_sugby',{n:byName(tr,it.by)}))+'</span>':'';
function itemCtl(tr,it,ro){if(ro)return '';let h='';
  if(isS(tr)&&it.st==='suggested'&&isOwn(tr))h+='<button class="kz-btn pri" data-kz="tdec" data-v="approved" data-uid="'+esc(it.u)+'">'+esc(t('t_approve'))+'</button><button class="kz-btn" data-kz="tdec" data-v="rejected" data-uid="'+esc(it.u)+'">'+esc(t('t_reject'))+'</button>';
  if(canRm(tr,it))h+='<button class="kz-rm" data-kz="trm" data-uid="'+esc(it.u)+'" aria-label="'+esc(t('t_remove'))+'">×</button>';return h;}
const nSugg=tr=>isS(tr)?tr.items.filter(x=>x.st==='suggested').length:0;
const addLbl=(tr,added,pend)=>pend?t('t_suggested'):added?t('t_added'):(isS(tr)&&!isOwn(tr))?t('t_suggest'):t('t_add');
const siteUrl=()=>{try{return /^https?:$/.test(location.protocol)?location.origin+location.pathname:'https://kubo.today/';}catch(e){return 'https://kubo.today/';}};
const tzOfR=r=>{try{return (typeof TZ==='object'&&TZ[r])||'America/Los_Angeles';}catch(e){return 'America/Los_Angeles';}};
const todayIn=r=>{try{return new Intl.DateTimeFormat('en-CA',{timeZone:tzOfR(r),year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}catch(e){return ymd(new Date());}};
const tripPast=T=>!!T&&!!T.end_date&&todayIn(T.region)>T.end_date;
const reviewDue=o=>tripPast(o.trip)&&(o.review_state==='pending'||(o.review_state==='snoozed'&&(!o.review_snooze_until||new Date(o.review_snooze_until)<=new Date())));
const terr=e=>{if(e&&e.code==='TRIPS_MISSING'){TOFF=true;}return (e&&e.message)||String(e);};
function fromServer(d,ro){const T=d.trip;
  const tr={id:T.id,name:T.name,r:T.region||'bay',a:T.city||'',start:T.start_date,end:T.end_date,items:[],notes:{},_nt:{},_sb:ro?0:1,_owner:T.owner_id||null,_inv:T.invite_token||null,_share:T.share_token||null,_members:d.members||[],_role:d.role||null,_rows:d.items||[]};
  const days=tripDays(tr);
  (d.items||[]).forEach(r=>{const dd=r.day_index!=null?days[r.day_index]||null:null;const D=r.data||{};
    if(r.kind==='note'){if(dd){tr.notes[dd]=D.text||'';tr._nt[dd]=r.id;}return;}
    if(r.status==='rejected')return;const st=r.status==='proposed'?'suggested':(r.status||'approved');const by=r.created_by||null;
    if(r.kind==='event')tr.items.push({u:r.id,k:'ev',by,d:dd,id:r.ref_id,name:D.name||'',t:D.t||'',v:D.v||'',st});
    else if(r.kind==='place')tr.items.push({u:r.id,k:'pl',by,d:dd,pid:r.ref_id,name:D.name||'',type:D.type||'',city:D.city||'',st});
    else if(r.kind==='hotel')tr.items.push({u:r.id,k:'ho',by,d:null,pid:r.ref_id,name:D.name||'',type:'hotel',city:D.city||'',area:D.area||'',st});
    else if(r.kind==='flight')tr.items.push({u:r.id,k:'fl',by,d:dd,airline:D.airline||'',no:D.no||'',travelers:D.travelers||[],name:[D.airline,D.no].filter(Boolean).join(' '),st});
    else if(r.kind==='stay')tr.items.push({u:r.id,k:'st',by,d:dd,name:D.name||'',st});});
  return tr;}
async function loadS(id){const d=await kkSB.loadTrip(id);STRIPS[id]=fromServer(d);return STRIPS[id];}
const tripTop=id=>!!root&&!root.hidden&&window.__tr&&window.__tr.id===id&&!tro;
function refreshTrip(id){return loadS(id).then(()=>{if(!tripTop(id))return;const a=document.activeElement;
  if(a&&root.contains(a)&&/^(TEXTAREA|INPUT|SELECT)$/.test(a.tagName)){tPend=true;return;}const y=root.scrollTop;tripView(id);root.scrollTop=y;}).catch(e=>tmsg(t('t_err')+terr(e)));}
function watch(id){if(TWID===id)return;if(TW)TW.stop();TWID=id;let tm=null;TW=kkSB.watchTrip(id,()=>{clearTimeout(tm);tm=setTimeout(()=>refreshTrip(id),250);});}
function persist(tr){if(isS(tr))return;const i=TRIPS.findIndex(x=>x.id===tr.id);if(i>=0)TRIPS[i]=tr;lsSet();}
function tripCard(id,name,dest,start,end,count,extra,badge){return '<button class="kz-card kz-tc" data-kz="topen" data-id="'+esc(id)+'"><div class="kz-bd"><b>'+esc(name)+'</b>'+(badge?'<span class="kz-bv kz-rbadge">★ '+esc(t('t_rate'))+'</span>':'')+'<span class="kz-m">'+esc(dest)+'</span><span class="kz-m">'+esc(t('t_dates',{a:fmtD(start,{month:'short',day:'numeric'}),b:fmtD(end,{month:'short',day:'numeric',year:'numeric'})}))+' · '+esc(t('t_items',{n:count}))+(extra?' · '+esc(extra):'')+'</span></div></button>';}
function tripList(){
  if(SBT()){if(!SLIST)root.innerHTML='<div class="kz-in">'+mhead('trip')+modeTabs()+'<div class="kz-empty">'+esc(t('loading'))+'</div></div>';else tripListRender();
    kkSB.myTrips().then(L=>{SLIST=L;SERR=null;}).catch(e=>{SERR=e;terr(e);}).then(()=>{if(view.mode==='trip'&&stack.length===1&&root&&!root.hidden)tripListRender();});return;}
  tripListRender();}
function tripListRender(){
  const sb=SBT();let cards='',note='';
  if(sb){cards=(SLIST||[]).map(o=>{const T=o.trip;return tripCard(T.id,T.name,destLabel({r:T.region,a:T.city}),T.start_date,T.end_date,o.count,t('t_members',{n:o.members})+(o.sugg?' · '+t('t_sugg',{n:o.sugg}):''),reviewDue(o));}).join('');if(SERR)note='<p class="kz-ro">'+esc(t('t_loadfail2'))+'</p>';}
  else{TRIPS=lsGet();cards=TRIPS.map(tr=>tripCard(tr.id,tr.name,destLabel(tr),tr.start,tr.end,(tr.items||[]).length)).join('');note='<p class="kz-ro">'+esc(TOFF?t('t_off'):t('t_signin_plan'))+'</p>';}
  root.innerHTML='<div class="kz-in">'+mhead('trip')+modeTabs()+'<div class="kz-bar"><b>'+esc(t('t_my'))+'</b></div>'+(cards?'<div class="kz-grid">'+cards+'</div>':'<div class="kz-empty">'+esc(t('t_none'))+'</div>')+'<div class="kz-acts" style="margin-top:16px"><button class="kz-btn pri" data-kz="tnew">'+esc(t('t_new'))+'</button></div>'+note+'</div>';
}
function regionsList(){return (typeof REGIONS!=='undefined'?REGIONS:[]).filter(r=>r!=='adult');}
function areasOf(r){const m={};try{EV.forEach(x=>{if(x&&x.r===r&&!x.adult&&x.a&&!(typeof expired==='function'&&expired(x)))m[x.a]=(m[x.a]||0)+1;});}catch(e){}return Object.keys(m).sort((a,b)=>m[b]-m[a]);}
function openTrip(id){ttab='plan';stack=[mainView];stack.push(()=>tripView(id));tripView(id);root.scrollTop=0;}
function tripNew(draft){
  const today=ymd(new Date());const f=draft||{name:'',r:(()=>{try{return st.r&&st.r!=='adult'?st.r:'bay';}catch(e){return 'bay';}})(),a:'',start:today,end:addDays(today,3)};
  const render=()=>{
    const ar=areasOf(f.r);
    root.innerHTML='<div class="kz-in">'+head(esc(t('t_new')),'')+'<form class="kz-form" novalidate>'+
     '<div class="kz-f"><label>'+esc(t('t_name'))+'</label><input type="text" data-f="name" maxlength="80" value="'+esc(f.name)+'"></div>'+
     '<div class="kz-two"><div class="kz-f"><label>'+esc(t('t_country'))+'</label><select class="kz-sel kz-fs" data-f="r">'+regionsList().map(r=>'<option value="'+r+'"'+(f.r===r?' selected':'')+'>'+esc(rname(r))+'</option>').join('')+'</select></div>'+
     '<div class="kz-f"><label>'+esc(t('t_city'))+'</label><select class="kz-sel kz-fs" data-f="a"><option value="">'+esc(t('t_allof',{r:rname(f.r)}))+'</option>'+ar.map(a=>'<option value="'+esc(a)+'"'+(f.a===a?' selected':'')+'>'+esc(a)+'</option>').join('')+'</select></div></div>'+
     '<div class="kz-two"><div class="kz-f"><label>'+esc(t('t_start'))+'</label><input type="date" data-f="start" value="'+esc(f.start)+'"></div><div class="kz-f"><label>'+esc(t('t_end'))+'</label><input type="date" data-f="end" value="'+esc(f.end)+'"></div></div>'+
     '<div class="kz-err" role="alert"></div><div class="kz-acts"><button type="submit" class="kz-btn pri">'+esc(t('t_create'))+'</button><button type="button" class="kz-btn" data-kz="cancel">'+esc(t('cancel'))+'</button></div></form></div>';
    const form=$('form',root);
    form.addEventListener('input',e=>{const x=e.target;if(x.dataset.f&&x.tagName==='INPUT')f[x.dataset.f]=x.value;});
    form.addEventListener('change',e=>{const x=e.target;if(!x.dataset.f)return;f[x.dataset.f]=x.value;if(x.dataset.f==='r'){f.a='';render();}});
    form.addEventListener('click',e=>{if(e.target.closest('[data-kz=cancel]'))back();});
    form.addEventListener('submit',e=>{e.preventDefault();const err=$('.kz-err',form);
      if(!f.name.trim()){err.textContent=t('t_needname');return;}
      if(!f.start||!f.end||f.end<f.start){err.textContent=t('t_baddates');return;}
      if(diffDays(f.start,f.end)>29){err.textContent=t('t_long');return;}
      if(SBT()){const sb=$('[type=submit]',form);sb.disabled=true;err.textContent=t('saving');
        kkSB.createTrip({name:f.name.trim(),r:f.r,a:f.a,start:f.start,end:f.end}).then(id=>{SLIST=null;openTrip(id);})
          .catch(z=>{sb.disabled=false;err.textContent=t('t_err')+terr(z);if(TOFF)err.textContent=t('t_off');});return;}
      const tr={id:tid(),name:f.name.trim(),r:f.r,a:f.a,start:f.start,end:f.end,items:[],notes:{}};TRIPS=lsGet();TRIPS.unshift(tr);lsSet();
      openTrip(tr.id);});
  };
  render();root.scrollTop=0;
}
function findTrip(id){return STRIPS[id]||TRIPS.find(x=>x.id===id);}
/* ---- hotels: grouped by area ---- */
const HSORT='kz-hsort',HGRP='kz-hgroup';
const hsort=()=>{try{return localStorage.getItem(HSORT)||'rec';}catch(e){return 'rec';}};
const hgroup=()=>{try{return localStorage.getItem(HGRP)!=='0';}catch(e){return true;}};
const anorm=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[\u02BB\u02BC\u2018\u2019'`]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const priceVal=p=>{const s=String(p||'').replace(/,/g,'');const m=s.match(/\d+(\.\d+)?/);if(m)return +m[0];const c=(s.match(/[$€£¥]/g)||[]).length;return c?c:Infinity;};
const hkey=i=>'hotel:'+i.id;
const memAvg=i=>{try{const m=window.kkMember&&kkMember(hkey(i));return m&&m.n?m.sum/m.n:null;}catch(e){return null;}};
function hsorter(mode){
  if(mode==='score')return (a,b)=>ov5(b)-ov5(a)||rankH(a,b);
  if(mode==='member')return (a,b)=>{const x=memAvg(a),y=memAvg(b);if(x==null&&y==null)return rankH(a,b);if(x==null)return 1;if(y==null)return -1;return y-x||rankH(a,b);};
  if(mode==='price')return (a,b)=>priceVal(a.price)-priceVal(b.price)||rankH(a,b);
  if(mode==='name')return (a,b)=>String(a.name).localeCompare(String(b.name),undefined,{sensitivity:'base'});
  return rankH;}
function areaIndex(hs){const m={};hs.forEach(i=>{const k=anorm(i.area);const o=m[k]||(m[k]={key:k,spell:{},n:0});o.n++;if(k){const s=String(i.area).trim();o.spell[s]=(o.spell[s]||0)+1;}});
  Object.values(m).forEach(o=>{const nice=x=>(/^\p{Lu}/u.test(x)?2:0)+(x.match(/[^\x00-\x7F]/g)||[]).length*0.01;o.label=o.key?Object.entries(o.spell).sort((a,b)=>b[1]-a[1]||nice(b[0])-nice(a[0])||a[0].localeCompare(b[0]))[0][0]:t('t_otherareas');});return m;}
const cityOf=i=>String(i.city||'').split(',')[0].trim();
function tripHotels(tr){const c=countryOfR(tr.r);return (cache[c]||[]).filter(i=>i.type==='hotel'&&(!tr.a||!i.city||i.city===tr.a||cityOf(i)===tr.a));}
function groupOrder(groups,sorted,mode,labelOf,lastKey){const pos=new Map(sorted.map((h,i)=>[h,i]));
  return groups.sort((A,B)=>{if(A.key===lastKey&&B.key!==lastKey)return 1;if(B.key===lastKey&&A.key!==lastKey)return -1;
    if(mode==='name')return labelOf(A).localeCompare(labelOf(B),undefined,{sensitivity:'base'});
    return Math.min(...A.items.map(h=>pos.get(h)))-Math.min(...B.items.map(h=>pos.get(h)));});}
function hcard(i,tr,ro){const ph=(i.photos||[]).map(safe).filter(Boolean)[0];const k=hkey(i);
  try{(window.kkRevMeta=window.kkRevMeta||{})[k]={name:i.name,type:'hotel'};}catch(e){}
  const avg=memAvg(i);const n=(()=>{try{const m=window.kkMember&&kkMember(k);return m?m.n:0;}catch(e){return 0;}})();
  let btn='';if(!ro&&isS(tr)){const own=isOwn(tr);const inT=tr.items.find(x=>x.k==='ho'&&x.pid===i.id);
    if(inT&&inT.st==='approved')btn='<span class="kz-bv">'+esc(t('t_onplan'))+'</span>'+(own?'<button class="kz-btn" data-kz="trm" data-uid="'+esc(inT.u)+'">'+esc(t('t_remove'))+'</button>':'');
    else if(inT)btn=pendHtml(tr,inT)+(own?'<button class="kz-btn pri" data-kz="tdec" data-v="approved" data-uid="'+esc(inT.u)+'">'+esc(t('t_approve'))+'</button><button class="kz-btn" data-kz="tdec" data-v="rejected" data-uid="'+esc(inT.u)+'">'+esc(t('t_reject'))+'</button>':'')+(!own&&canRm(tr,inT)?'<button class="kz-btn" data-kz="trm" data-uid="'+esc(inT.u)+'">'+esc(t('t_remove'))+'</button>':'');
    else btn='<button class="kz-btn'+(own?' pri':'')+'" data-kz="thadd" data-id="'+esc(i.id)+'">'+esc(own?t('t_add'):t('t_suggest'))+'</button>';}
  return '<div class="kz-card kz-hc"><div class="kz-ph" data-kz="open" data-id="'+esc(i.id)+'" role="button" tabindex="0">'+(ph?'<img decoding="async" loading="lazy" alt="" src="'+esc(ph)+'">':esc(tlab('hotel')))+'<span class="kz-sc">'+fmt(overall(i))+'</span></div><div class="kz-bd"><b class="kz-hn" data-kz="open" data-id="'+esc(i.id)+'" role="button" tabindex="0">'+esc(i.name)+'</b>'+bonvoy(i.name)+
    '<span class="kz-m">'+esc([i.area,i.price].filter(Boolean).join(' · '))+'</span>'+(i.verdict?'<span class="kz-vd">'+esc(i.verdict)+'</span>':'')+
    '<span class="kz-m kz-hr" data-ksid="'+esc(k)+'">'+(avg!=null?'★ '+avg.toFixed(1)+' · ':'')+'<button type="button" class="ks-lnk" data-ksrevs>'+(n?n+' review'+(n>1?'s':''):esc(t('t_noreviews')))+'</button></span>'+(btn?'<div class="kz-acts kz-hacts">'+btn+'</div>':'')+'</div></div>';}
function hotelsHtml(tr,ro){
  const pool=tripHotels(tr);const mode=hsort(),grp=hgroup();
  const idx=areaIndex(pool);if(hArea&&!idx[hArea==='__other'?'':hArea])hArea='';
  const shown=pool.filter(i=>!hArea||anorm(i.area)===(hArea==='__other'?'':hArea));const sorted=shown.slice().sort(hsorter(mode));
  const opts=['rec','score','member','price','name'].map(v=>'<option value="'+v+'"'+(mode===v?' selected':'')+'>'+esc(t('s_'+v))+'</option>').join('');
  const chipList=groupOrder(Object.values(idx).map(o=>({key:o.key,label:o.label,n:o.n,items:pool.filter(i=>anorm(i.area)===o.key)})),pool.slice().sort(hsorter(mode)),'name',g=>g.label,'');
  const chips='<button class="kz-chip" data-kz="tharea" data-v="" aria-pressed="'+(!hArea)+'">'+esc(t('t_allareas'))+'</button>'+chipList.map(g=>{const v=g.key||'__other';return '<button class="kz-chip" data-kz="tharea" data-v="'+esc(v)+'" aria-pressed="'+(hArea===v)+'">'+esc(g.label)+' ('+g.n+')</button>';}).join('');
  const ctl='<div class="kz-bar kz-hctl"><select class="kz-sel" data-kz="thsort" aria-label="'+esc(t('t_sort'))+'">'+opts+'</select><label class="kz-chk"><input type="checkbox" data-kz="thgroup"'+(grp?' checked':'')+'> '+esc(t('t_grouparea'))+'</label></div>'+(pool.length?'<div class="kz-bar kz-chips">'+chips+'</div>':'');
  if(!pool.length)return ctl+'<p class="kz-m" style="margin:6px 0 10px">'+esc(t('st_none'))+'</p>';
  const grid=hs=>'<div class="kz-grid" style="margin:10px 0">'+hs.map(i=>hcard(i,tr,ro)).join('')+'</div>';
  if(!grp)return ctl+grid(sorted);
  const areaSecs=hs=>{const m=areaIndex(hs);const gs=groupOrder(Object.values(m).map(o=>({key:o.key,label:o.label,items:hs.filter(i=>anorm(i.area)===o.key)})),hs,mode,g=>g.label,'');
    return gs.map(g=>'<details class="kz-area" open><summary><span>'+esc(g.label)+'</span> <span class="kz-m">('+g.items.length+')</span></summary>'+grid(g.items)+'</details>').join('');};
  const cities=[...new Set(sorted.map(cityOf))];
  if(tr.a||cities.length<2)return ctl+areaSecs(sorted);
  const cg=groupOrder(cities.map(c=>({key:c,label:c||t('t_otherareas'),items:sorted.filter(i=>cityOf(i)===c)})),sorted,mode,g=>g.label,'');
  return ctl+cg.map(g=>'<details class="kz-city" open><summary><span>'+esc(g.label)+'</span> <span class="kz-m">('+g.items.length+')</span></summary>'+areaSecs(g.items)+'</details>').join('');}
function flightsHtml(tr,ro){if(!isS(tr))return '';const me=kkSB.uid();const days=tripDays(tr);const nm=u=>{const m=tr._members.find(x=>x.user_id===u);return m?m.name:'';};
  const fl=tr.items.filter(x=>x.k==='fl');
  return '<h3 class="kz-h3">'+esc(t('t_flts'))+'</h3>'+fl.map(f=>itemRow(tr,f,f.name||t('t_airline'),[f.d?fmtD(f.d):'',f.travelers.map(nm).filter(Boolean).join(', ')].filter(Boolean).join(' · '),ro)).join('')+
   (ro?'':'<form class="kz-form kz-flf" data-kzfl novalidate><div class="kz-two"><div class="kz-f"><label>'+esc(t('t_airline'))+'</label><input name="al" maxlength="60" required></div><div class="kz-f"><label>'+esc(t('t_flno'))+'</label><input name="no" maxlength="12"></div></div>'+
    '<div class="kz-f"><select class="kz-sel kz-fs" name="d">'+days.map((d,i)=>'<option value="'+i+'">'+esc(t('t_day',{n:i+1})+' · '+fmtD(d))+'</option>').join('')+'</select></div>'+
    '<fieldset class="kz-f kz-trv"><legend>'+esc(t('t_travelers'))+'</legend>'+tr._members.map(m=>'<label class="kz-chk"><input type="checkbox" name="tv" value="'+esc(m.user_id)+'"'+(m.user_id===me?' checked':'')+'> '+esc(m.name)+'</label>').join('')+'</fieldset>'+
    '<div class="kz-err" role="alert"></div><div class="kz-acts"><button type="submit" class="kz-btn">'+esc(isOwn(tr)?t('t_addfl'):t('t_suggfl'))+'</button></div></form>');}
const icOf=it=>it.k==='ev'?'🎟':it.k==='fl'?'✈':it.k==='ho'||it.type==='hotel'?'🛏':it.k==='st'?'🛏':it.type==='bar'?'🍸':it.type==='restaurant'?'🍴':'📍';
function itemRow(tr,it,nm,sub,ro){return '<div class="kz-it'+(it.st==='suggested'?' kz-pending':'')+'" data-item="'+esc(it.u)+'"><span class="kz-ic">'+icOf(it)+'</span><div style="min-width:0"><b>'+esc(nm)+'</b>'+(sub?'<span class="kz-m">'+esc(sub)+'</span>':'')+pendHtml(tr,it)+'</div>'+itemCtl(tr,it,ro)+'</div>';}
function itemName(it){const e=it.k==='ev'?evOf2(it.id):null;return e?nmEv(e):it.name;}
function suggHtml(tr,ro){const L=tr.items.filter(x=>x.st==='suggested');
  return '<p class="kz-m">'+esc(t('t_sugg_hint'))+'</p>'+(L.length?L.map(it=>{const kind=it.k==='ev'?t('t_events'):it.k==='fl'?t('t_airline'):it.k==='ho'?tlab('hotel'):it.k==='st'?tlab('hotel'):tlab(it.type);
    return itemRow(tr,it,itemName(it),[kind,it.d?fmtD(it.d):''].filter(Boolean).join(' · '),ro);}).join(''):'<div class="kz-empty">'+esc(t('t_nosugg'))+'</div>');}
function membersHtml(tr){const me=kkSB.uid();const own=isOwn(tr);
  return '<section class="kz-day kz-mem"><h3>'+esc(t('t_people',{n:tr._members.length}))+'</h3>'+tr._members.map(m=>'<div class="kz-it"><span class="kz-ic">'+(m.role==='owner'?'★':'👤')+'</span><div style="min-width:0"><b>'+esc(m.name)+(m.user_id===me?' ('+esc(t('t_you'))+')':'')+'</b><span class="kz-m">'+esc(m.role==='owner'?t('t_owner'):t('t_editor'))+'</span></div>'+(own&&m.user_id!==me?'<button class="kz-btn" data-kz="tmrm" data-uid="'+esc(m.user_id)+'">'+esc(t('t_rmm'))+'</button>':'')+'</div>').join('')+
   '<div class="kz-acts">'+(own?'<button class="kz-btn pri" data-kz="tinv">'+esc(t('t_invite'))+'</button>'+(tr._inv?'<button class="kz-btn" data-kz="tinvoff">'+esc(t('t_invoff'))+'</button>':''):'<button class="kz-btn del" data-kz="tleave">'+esc(t('t_leave'))+'</button>')+'</div></section>';}
function tripView(id,shared){
  let tr=shared||findTrip(id);
  if(!tr&&!shared&&SBT()&&/^[0-9a-f-]{36}$/i.test(String(id))){tcur=id;root.innerHTML='<div class="kz-in">'+head(esc(t('t_my')),'')+'<div class="kz-empty">'+esc(t('loading'))+'</div></div>';
    loadS(id).then(()=>{if(tcur===id&&root&&!root.hidden)tripView(id);}).catch(e=>{if(tcur===id)root.innerHTML='<div class="kz-in">'+head(esc(t('t_my')),'')+'<div class="kz-empty">'+esc(t('t_err')+terr(e))+'</div></div>';});return;}
  if(!tr){TRIPS=lsGet();tr=findTrip(id);}if(!tr){back();return;}
  tcur=tr.id;tro=!!shared;const ro=tro;if(isS(tr))watch(tr.id);
  const c=countryOfR(tr.r);if(!cache[c]&&(ttab==='places'||ttab==='stay'))load(c).then(()=>{if(window.__tr===tr&&!root.hidden)tripView(tr.id,shared||null);});
  if(ttab==='sugg'&&!isS(tr))ttab='plan';const ns=nSugg(tr);
  const tabs=['plan','events','places','stay'].map(k=>'<button class="kz-chip" data-kz="ttab" data-v="'+k+'" aria-pressed="'+(ttab===k)+'">'+esc(t('t_'+k))+'</button>').join('')+(isS(tr)&&!tro?'<button class="kz-chip kz-sgtab'+(ns?' kz-hasn':'')+'" data-kz="ttab" data-v="sugg" aria-pressed="'+(ttab==='sugg')+'">'+esc(t('t_sugg',{n:ns}))+'</button>':'');
  let body='';
  const days=tripDays(tr);
  if(ttab==='sugg'){body=suggHtml(tr,ro);}
  else if(ttab==='plan'){
    const hs=tr.items.filter(x=>x.k==='ho'&&x.st==='approved');
    body=(hs.length?'<section class="kz-day"><h3>'+esc(t('t_stays'))+'</h3>'+hs.map(h=>'<div class="kz-it"><span class="kz-ic">🛏</span><div style="min-width:0"><b>'+esc(h.name)+'</b><span class="kz-m">'+esc([h.area,h.city].filter(Boolean).join(' · '))+'</span></div></div>').join('')+'</section>':'')+
    days.map((d,i)=>{const its=(tr.items||[]).filter(x=>x.d===d&&x.k!=='ho');
      return '<section class="kz-day"><h3>'+esc(t('t_day',{n:i+1}))+' · '+esc(fmtD(d))+'</h3>'+
       (its.length?its.map(it=>{const e=it.k==='ev'?evOf2(it.id):null;const nm=e?nmEv(e):it.name;const sub=it.k==='ev'?[e&&e.t||it.t,e?vnEv(e):it.v].filter(Boolean).join(' · '):it.k==='fl'?t('t_airline'):[it.type?tlab(it.type):'',it.city].filter(Boolean).join(' · ');
        return itemRow(tr,it,nm,sub,ro);}).join(''):'<p class="kz-m">'+esc(t('t_empty_day'))+'</p>')+
       (ro?((tr.notes||{})[d]?'<div class="kz-note">'+esc(tr.notes[d])+'</div>':''):'<textarea class="kz-nt kz-dn" data-d="'+d+'" placeholder="'+esc(t('t_notes'))+'">'+esc((tr.notes||{})[d]||'')+'</textarea>')+'</section>';}).join('');
  }else if(ttab==='events'){
    const all=tripEvents(tr);const q=tq.toLowerCase();const rows=all.filter(o=>!q||(o.x.n+' '+(o.x.v||'')+' '+(o.x.c||'')).toLowerCase().includes(q));const shown=rows.slice(0,120);
    body='<div class="kz-bar"><input class="kz-q" data-kz="tq" type="search" placeholder="'+esc(t('t_ev_search'))+'" value="'+esc(tq)+'"></div><p class="kz-m">'+esc(t('t_ev_n',{n:all.length}))+'</p>'+
     (shown.length?shown.map(o=>{const ex=(tr.items||[]).find(i=>i.k==='ev'&&i.id===o.x.id);const added=!!ex,pend=!!ex&&ex.st==='suggested';return '<div class="kz-it"><div style="min-width:0"><b>'+esc(nmEv(o.x))+(o.x.pick?' ★':'')+'</b><span class="kz-m">'+esc([fmtD(o.d),o.x.t,vnEv(o.x),o.x.f?t('t_free'):''].filter(Boolean).join(' · '))+'</span></div>'+(ro?'':'<button class="kz-btn" data-kz="tadd" data-id="'+esc(o.x.id)+'" data-d="'+o.d+'"'+(added?' disabled':'')+'>'+esc(addLbl(tr,added,pend))+'</button>')+'</div>';}).join(''):'<div class="kz-empty">'+esc(t('t_ev_none'))+'</div>')+
     (rows.length>120?'<p class="kz-ro">'+esc(t('t_ev_more',{n:120}))+'</p>':'');
  }else if(ttab==='places'){
    const all=(cache[c]||[]).filter(i=>i.type!=='hotel'&&(!tr.a||!i.city||i.city===tr.a||i.city.split(',')[0]===tr.a)).slice().sort((a,b)=>ov5(b)-ov5(a));
    if(!tpd||tpd<tr.start||tpd>tr.end)tpd=tr.start;body='<div class="kz-bar"><span class="kz-m">'+esc(t('t_pl_hint'))+'</span>'+(ro?'':'<select class="kz-sel" data-kz="tpday" aria-label="day">'+days.map((d,i)=>'<option value="'+d+'"'+(tpd===d?' selected':'')+'>'+esc(t('t_day',{n:i+1})+' · '+fmtD(d))+'</option>').join('')+'</select>')+'</div>'+(all.length?all.map(i=>{const ex=(tr.items||[]).find(x=>x.k==='pl'&&x.pid===i.id);const added=!!ex,pend=!!ex&&ex.st==='suggested';return '<div class="kz-it"><span class="kz-ic">'+(i.type==='bar'?'🍸':'🍴')+'</span><div style="min-width:0"><b>'+esc(i.name)+'</b><span class="kz-m">'+esc([tlab(i.type),i.area,i.city,fmt(overall(i))+'/5'].filter(Boolean).join(' · '))+'</span></div>'+(ro?'':'<button class="kz-btn" data-kz="tpl" data-id="'+esc(i.id)+'"'+(added?' disabled':'')+'>'+esc(addLbl(tr,added,pend))+'</button>')+'</div>';}).join(''):'<div class="kz-empty">'+esc(t('t_pl_none'))+'</div>');
  }else{
    const city=tr.a||rname(tr.r),dr=[tr.start,addDays(tr.end,1)];const x=trv(c);const row=(k,v)=>v?'<div class="kz-note"><h4>'+esc(t('g_'+k))+'</h4>'+esc(v)+'</div>':'';
    body='<h3 class="kz-h3">'+esc(t('t_hotels'))+'</h3><div class="kz-acts">'+hotelLinks(city,1,dr)+'</div>'+hotelsHtml(tr,ro)+
     '<h3 class="kz-h3">'+esc(t('t_flights'))+'</h3><div class="kz-acts"><a class="kz-btn" target="_blank" rel="noopener noreferrer" href="https://www.google.com/travel/flights?q='+enc('flights to '+city+' on '+tr.start+' returning '+tr.end)+'">'+esc(t('t_gf'))+'</a></div>'+flightsHtml(tr,ro)+
     '<h3 class="kz-h3">'+esc(t('t_basics',{c:cname(c)}))+'</h3>'+(TRAVEL[c]?'<div class="kz-det">'+row('air',x.air)+row('town',x.town)+row('get',x.get)+row('money',x.money)+row('sim',x.sim)+row('season',x.season)+row('tip',x.tip)+'</div>':'');
  }
  const due=isS(tr)&&(()=>{const o=(SLIST||[]).find(o=>o.trip.id===tr.id);return o?reviewDue(o):(tr._members.find(m=>m.user_id===kkSB.uid())||{}).review_state!=='done'&&tripPast({end_date:tr.end,region:tr.r});})();
  const acts=ro?'<button class="kz-btn pri" data-kz="tcopy">'+esc(t('t_copy'))+'</button><button class="kz-btn" data-kz="tsave">'+esc(t('t_save'))+'</button>':
    (due?'<button class="kz-btn pri" data-kz="trev">★ '+esc(t('t_rate'))+'</button>':'')+((!isS(tr)||isOwn(tr))?'<button class="kz-btn'+(due?'':' pri')+'" data-kz="tshare">'+esc(t('t_share'))+'</button>':'')+'<button class="kz-btn" data-kz="tsave">'+esc(t('t_save'))+'</button>'+((!isS(tr)||isOwn(tr))?'<button class="kz-btn del" data-kz="tdel">'+esc(t('t_dtrip'))+'</button>':'');
  root.innerHTML='<div class="kz-in">'+head(esc(tr.name),destLabel(tr)+' · '+t('t_dates',{a:fmtD(tr.start,{month:'short',day:'numeric'}),b:fmtD(tr.end,{month:'short',day:'numeric',year:'numeric'})}))+(ro?'<p class="kz-m">'+esc(t('t_ro'))+'</p>':'')+'<div class="kz-bar">'+tabs+'</div>'+body+(isS(tr)&&!ro?membersHtml(tr):'')+'<div class="kz-acts kz-tacts">'+acts+'</div><p class="kz-msg" role="status"></p></div>';
  window.__tr=tr;
}
function evOf2(id){try{return EV.find(x=>x.id===id)||null;}catch(e){return null;}}
function itineraryText(tr){
  const out=[tr.name,destLabel(tr)+' · '+tr.start+' → '+tr.end,''];
  const hs=(tr.items||[]).filter(x=>x.k==='ho'&&x.st==='approved');if(hs.length){out.push(t('t_stays'));hs.forEach(h=>out.push('  • '+h.name+(h.area?' ('+h.area+')':'')));out.push('');}
  tripDays(tr).forEach((d,i)=>{out.push(t('t_day',{n:i+1})+' — '+fmtD(d,{weekday:'long',year:'numeric',month:'long',day:'numeric'}));
    (tr.items||[]).filter(x=>x.d===d&&x.k!=='ho'&&x.st!=='suggested').forEach(it=>{const e=it.k==='ev'?evOf2(it.id):null;out.push('  • '+(it.k==='fl'?'✈ ':'')+(e?nmEv(e):it.name)+((e&&e.t)||it.t?' ('+((e&&e.t)||it.t)+')':'')+((e&&e.v)||it.v?' — '+((e&&vnEv(e))||it.v):''));});
    if((tr.notes||{})[d])out.push('  '+tr.notes[d]);out.push('');});
  return out.join('\n');
}
function tmsg(s){const m=root&&$('.kz-msg',root);if(m)m.textContent=s;}
async function copyLink(url,label){let ok=false;try{await navigator.clipboard.writeText(url);ok=true;}catch(e){}tmsg((ok?label+' ':t('t_sharelink')+' ')+url);}
async function tripShare(){
  const tr=window.__tr;if(!tr)return;
  if(!isS(tr)){tmsg(SBT()?t('t_off'):t('t_signin'));return;}
  try{const tok=tr._share||await kkSB.rotateShare(tr.id);tr._share=tok;await copyLink(siteUrl()+'?trip='+tok,t('t_shared')+' · '+t('t_sharelink'));}catch(e){tmsg(t('t_shareerr')+' '+terr(e));}
}
async function tripSave(){
  const tr=window.__tr;if(!tr)return;const txt=itineraryText(tr);
  if(DL){try{await DL.save({filename:(tr.name||'trip').replace(/[^\w\-]+/g,'-').slice(0,40)+'.txt',data:txt});tmsg(t('t_saved'));return;}catch(e){}}
  tmsg('');const m=$('.kz-msg',root);if(m){const ta=document.createElement('textarea');ta.className='kz-nt';ta.value=txt;ta.style.minHeight='180px';m.after(ta);ta.select();}
}
async function showTripOverlay(){build();await init();cur=cc();root.hidden=false;document.documentElement.style.overflow='hidden';view.mode='trip';lastLang=lang();}
async function openSharedToken(tok){
  await showTripOverlay();root.innerHTML='<div class="kz-in"><div class="kz-empty">'+esc(t('loading'))+'</div></div>';
  try{if(window.kkSB)await kkSB.ready;const d=await kkSB.getSharedTrip(tok);if(!d||!d.trip)throw new Error('');
    const tr=fromServer({trip:d.trip,items:d.items||[],members:[]},true);await load(countryOfR(tr.r),true);
    stack=[mainView];ttab='plan';stack.push(()=>tripView(null,tr));tripView(null,tr);
  }catch(e){root.innerHTML='<div class="kz-in">'+head(esc(t('brand')),'')+'<div class="kz-empty">'+esc(t('t_loadfail'))+'</div></div>';stack=[mainView];}
}
async function openShared(sid){/* old Claude-artifact share links (#trip-xxxx) */
  await init();build();cur=cc();
  if(!DB){if(window.kkSB&&!window.claude?.use){await showTripOverlay();root.innerHTML='<div class="kz-in">'+head(esc(t('brand')),'')+'<div class="kz-empty">'+esc(t('t_loadfail'))+'</div></div>';stack=[mainView];}return;}
  try{const s=await DB.doc('shares/t-'+sid).get();if(!s||!s.exists||!s.data().trip){build();root.hidden=false;root.innerHTML='<div class="kz-in"><div class="kz-empty">'+esc(t('t_loadfail'))+'</div></div>';return;}
    const d=s.data(),tr=d.trip;root.hidden=false;document.documentElement.style.overflow='hidden';view.mode='trip';lastLang=lang();
    await load(countryOfR(tr.r),true);stack=[mainView];ttab='plan';stack.push(()=>tripView(tr.id,tr));tripView(tr.id,tr);
  }catch(e){}
}
const JKEY='kz-join';
async function processJoin(){let j=null;try{j=JSON.parse(localStorage.getItem(JKEY)||'null');}catch(e){}
  if(!j||!j.tok||Date.now()-(j.at||0)>864e5){try{localStorage.removeItem(JKEY);}catch(e){}return;}
  if(!window.kkSB)return;await kkSB.ready;
  if(!kkSB.uid()){if(!window.__kzJoinAsk&&window.kkOpenAuth){window.__kzJoinAsk=1;kkOpenAuth({full:true,then:()=>processJoin()});}return;}
  if(window.__kzJoining)return;window.__kzJoining=1;
  try{const id=await kkSB.joinTrip(j.tok);try{localStorage.removeItem(JKEY);}catch(e){}SLIST=null;await showTripOverlay();openTrip(id);setTimeout(()=>tmsg(t('t_joined')),50);}
  catch(e){try{localStorage.removeItem(JKEY);}catch(z){}try{kkSB.toast&&kkSB.toast(t('t_err')+terr(e));}catch(z){}}
  finally{window.__kzJoining=0;}}
/* ---- post-trip review queue ---- */
function queueTargets(d){const uid=kkSB.uid();const out=[],seen=new Set();const meta=(window.kkRevMeta=window.kkRevMeta||{});
  const add=(key,type,name,sub)=>{if(!key||seen.has(key))return;seen.add(key);meta[key]=meta[key]||{name,type};out.push({key,type,name,sub});};
  const sl=s=>kkSB.slug(s);
  (d.items||[]).filter(i=>i.status==='approved'&&i.kind!=='note').forEach(i=>{const D=i.data||{};
    if(i.kind==='event'){const x=evOf2(i.ref_id);const nm=x?nmEv(x):D.name;let ty='event';try{ty=window.kkSocial?kkSocial.typeOf(i.ref_id):'event';}catch(e){}add(i.ref_id,ty,nm,ty==='place'?'Place':'Event');
      const vk=kkSB.venueKey(x||{v:D.v,r:d.trip.region,a:d.trip.city});if(vk)add(vk,'venue',kkSB.venueName(vk),'Venue');}
    else if(i.kind==='place'){const ty=D.type==='bar'?'bar':D.type==='hotel'?'hotel':D.type==='restaurant'?'restaurant':'place';add(ty==='restaurant'?'food:'+D.name:ty+':'+i.ref_id,ty,D.name,tlab(D.type));}
    else if(i.kind==='hotel')add('hotel:'+i.ref_id,'hotel',D.name,tlab('hotel'));
    else if(i.kind==='stay'&&D.name)add('hotel:'+(i.ref_id||sl(D.name)),'hotel',D.name,tlab('hotel'));
    else if(i.kind==='flight'&&D.airline&&(D.travelers||[]).includes(uid))add('airline:'+sl(D.airline),'airline',D.airline,'Airline');});
  return out;}
const rated=k=>{try{const r=kkSocial.state().rt[k];return !!(r&&r.s);}catch(e){return false;}};
async function openQueue(tidv){document.querySelectorAll('.kz-rq').forEach(z=>z.remove());
  const m=document.createElement('div');m.className='kz-rq';m.innerHTML='<div class="kz-rqc" role="dialog" aria-modal="true"><p class="kz-m">'+esc(t('loading'))+'</p></div>';document.body.appendChild(m);
  let d;try{d=await kkSB.loadTrip(tidv);}catch(e){m.querySelector('.kz-rqc').innerHTML='<p>'+esc(t('t_err')+terr(e))+'</p><button class="kz-btn" data-rq="x">'+esc(t('close'))+'</button>';m.onclick=e=>{if(e.target.closest('[data-rq=x]'))m.remove();};return;}
  const Q=queueTargets(d);let i=Q.findIndex(q=>!rated(q.key));if(i<0)i=Q.length;
  const fin=async(state,until)=>{try{await kkSB.setReviewState(tidv,state,until);}catch(e){}m.remove();hideBanner(tidv);SLIST=null;try{if(root&&!root.hidden&&view.mode==='trip')rerender();}catch(e){}};
  const draw=()=>{const q=Q[i];const done=Q.filter(x=>rated(x.key)).length;
    m.querySelector('.kz-rqc').innerHTML='<button class="kz-x kz-rqx" data-rq="x" aria-label="'+esc(t('close'))+'">×</button><h3>'+esc(t('t_rate'))+'</h3><p class="kz-m">'+esc(d.trip.name)+' · '+done+'/'+Q.length+'</p>'+
     (q?'<div class="kz-rqcur"><span class="kz-m">'+esc(q.sub)+' · '+(i+1)+' / '+Q.length+'</span><b>'+esc(q.name)+'</b>'+(rated(q.key)?'<span class="kz-bv">✓ Rated</span>':'')+'<div class="kz-acts"><button class="kz-btn pri" data-rq="rate">'+(rated(q.key)?'Edit rating':'★ Rate')+'</button><button class="kz-btn" data-rq="skip">Skip</button></div></div>':'<p class="kz-rqcur"><b>All caught up — thanks!</b></p>')+
     '<ol class="kz-rql">'+Q.map((x,j)=>'<li'+(j===i?' aria-current="true"':'')+'><button type="button" data-rq="go" data-j="'+j+'">'+(rated(x.key)?'✓ ':'')+esc(x.name)+' <span class="kz-m">'+esc(x.sub)+'</span></button></li>').join('')+'</ol>'+
     '<div class="kz-acts"><button class="kz-btn" data-rq="later">Remind me later</button><button class="kz-btn pri" data-rq="done">Done reviewing</button></div>';};
  m.addEventListener('click',e=>{const b=e.target.closest('[data-rq]');if(!b)return;const a=b.dataset.rq;
    if(a==='x'){m.remove();return;}
    if(a==='skip'){i++;draw();return;}
    if(a==='go'){i=+b.dataset.j;draw();return;}
    if(a==='later'){fin('snoozed',new Date(Date.now()+3*864e5).toISOString());return;}
    if(a==='done'){fin('done');return;}
    if(a==='rate'){const q=Q[i];if(!q||!window.kkSocial||!kkSocial.rateSheet)return;kkSocial.rateSheet(q.key,{force:true,onClose:saved=>{if(saved&&rated(q.key)){const n=Q.findIndex((x,j)=>j>i&&!rated(x.key));i=n<0?Q.length:n;}draw();}});}});
  draw();}
function hideBanner(id){document.querySelectorAll('.kz-rbn').forEach(b=>{if(!id||b.dataset.tid===id)b.remove();});}
async function reviewCheck(){if(!SBT())return;let L;try{L=await kkSB.myTrips();}catch(e){terr(e);return;}SLIST=L;
  const past=L.filter(o=>tripPast(o.trip)).map(o=>o.trip.id);try{window.kkTripPastEv=new Set(await kkSB.pastTripEventIds(past));}catch(e){}
  const due=L.filter(reviewDue);hideBanner();if(!due.length)return;let skip={};try{skip=JSON.parse(sessionStorage.getItem('kz-rbn-x')||'{}');}catch(e){}
  const o=due.find(o=>!skip[o.trip.id]);if(!o)return;
  const b=document.createElement('div');b.className='kz-rbn';b.dataset.tid=o.trip.id;b.setAttribute('role','status');
  b.innerHTML='<span>Welcome back from <b>'+esc(o.trip.name)+'</b> — rate your stops</span><button type="button" class="kz-btn pri" data-rbn="go">Rate now</button><button type="button" class="kz-btn" data-rbn="later">Later</button><button type="button" class="kz-x" data-rbn="x" aria-label="Close">×</button>';
  b.addEventListener('click',async e=>{const x=e.target.closest('[data-rbn]');if(!x)return;const a=x.dataset.rbn;
    if(a==='go'){openQueue(o.trip.id);}
    else if(a==='later'){try{await kkSB.setReviewState(o.trip.id,'snoozed',new Date(Date.now()+3*864e5).toISOString());}catch(z){}b.remove();SLIST=null;}
    else{skip[o.trip.id]=1;try{sessionStorage.setItem('kz-rbn-x',JSON.stringify(skip));}catch(z){}b.remove();}});
  document.body.appendChild(b);}
let MIG=null,MIGU=null;function migrateLocal(){const u=kkSB.uid();if(MIG&&MIGU===u)return MIG;MIGU=u;return MIG=migrate0();}
async function migrate0(){if(!SBT())return;const L=lsGet();if(!L.length)return;
  try{await kkSB.migrateTrips(L);localStorage.setItem('kz-trips-migrated',JSON.stringify(L));localStorage.removeItem('kz-trips');TRIPS=[];SLIST=null;}catch(e){terr(e);}}
if(window.kkSB)kkSB.on(ev=>{if(ev==='synced'||ev==='init'||ev==='in'){if(!kkSB.uid()){SLIST=null;hideBanner();return;}
  clearTimeout(window.__kzRC);window.__kzRC=setTimeout(()=>migrateLocal().then(()=>{reviewCheck();processJoin();}),300);}});
window.kkTrips={openQueue,reviewCheck,queueTargets:d=>queueTargets(d),hotelsHtml:(tr,ro)=>hotelsHtml(tr,ro),openTrip:id=>showTripOverlay().then(()=>openTrip(id))};
/* server-trip actions run before the original handler */
async function sAct(p,id){try{await p;await refreshTrip(id);}catch(e){tmsg(t('t_err')+terr(e));}}
document.addEventListener('click',e=>{if(!root||root.hidden||!root.contains(e.target))return;const b=e.target.closest('[data-kz]');if(!b||b.closest('form'))return;const k=b.dataset.kz;const tr=window.__tr;
  if(k==='tharea'){e.stopImmediatePropagation();hArea=b.dataset.v||'';const y=root.scrollTop;tripView(tr.id,tro?tr:null);root.scrollTop=y;return;}
  if(k==='tnew'||k==='topen'||k==='ttab'||k==='tsave'||k==='tshare'||k==='back'||k==='open'||k==='mode')return;
  if(k==='tcopy'&&tr&&SBT()){e.stopImmediatePropagation();(async()=>{try{const id=await kkSB.createTrip({name:tr.name,r:tr.r,a:tr.a,start:tr.start,end:tr.end});const days=tripDays(tr);
      for(const it of tr.items){const di=it.d?days.indexOf(it.d):null;if(it.k==='ev')await kkSB.addTripItem(id,{kind:'event',day_index:di,ref_id:it.id,data:{name:it.name,t:it.t,v:it.v}});else if(it.k==='pl')await kkSB.addTripItem(id,{kind:'place',day_index:di,ref_id:it.pid,data:{name:it.name,type:it.type,city:it.city}});else if(it.k==='ho')await kkSB.addTripItem(id,{kind:'hotel',ref_id:it.pid,data:{name:it.name,city:it.city,area:it.area}});}
      for(const d of Object.keys(tr.notes||{}))if(tr.notes[d])await kkSB.setTripNote(id,days.indexOf(d),tr.notes[d]);SLIST=null;openTrip(id);}catch(z){tmsg(t('t_err')+terr(z));}})();return;}
  if(!isS(tr)||tro)return;e.stopImmediatePropagation();
  const days=tripDays(tr);
  if(k==='tadd'){const x=evOf2(b.dataset.id);if(!x)return;b.disabled=true;sAct(kkSB.addTripItem(tr.id,{kind:'event',day_index:days.indexOf(b.dataset.d),ref_id:x.id,status:stNew(tr),data:{name:x.n,t:x.t||'',v:x.v||''}}),tr.id);}
  else if(k==='tpl'){const i=(cache[countryOfR(tr.r)]||[]).find(z=>z.id===b.dataset.id);if(!i)return;b.disabled=true;sAct(kkSB.addTripItem(tr.id,{kind:'place',day_index:Math.max(0,days.indexOf(tpd||tr.start)),ref_id:i.id,status:stNew(tr),data:{name:i.name,type:i.type,city:i.city||''}}),tr.id);}
  else if(k==='thadd'){const i=tripHotels(tr).find(z=>z.id===b.dataset.id);if(!i)return;b.disabled=true;sAct(kkSB.addTripItem(tr.id,{kind:'hotel',ref_id:i.id,status:stNew(tr),data:{name:i.name,city:i.city||'',area:i.area||'',check_in:tr.start,check_out:tr.end}}),tr.id);}
  else if(k==='tdec'){if(!isOwn(tr))return;b.disabled=true;sAct(kkSB.decideTripItem(b.dataset.uid,b.dataset.v),tr.id);}
  else if(k==='trm'){b.disabled=true;sAct(kkSB.removeTripItem(b.dataset.uid),tr.id);}
  else if(k==='trev'){openQueue(tr.id);}
  else if(k==='tinv'){(async()=>{try{const tok=tr._inv||await kkSB.rotateInvite(tr.id);tr._inv=tok;await copyLink(siteUrl()+'?join='+tok,t('t_invited'));}catch(z){tmsg(t('t_err')+terr(z));}})();}
  else if(k==='tinvoff'){sAct(kkSB.disableInvite(tr.id),tr.id);}
  else if(k==='tmrm'){if(b.dataset.armed!=='1'){b.dataset.armed='1';b.textContent=t('del2');return;}sAct(kkSB.removeMember(tr.id,b.dataset.uid),tr.id);}
  else if(k==='tleave'){if(b.dataset.armed!=='1'){b.dataset.armed='1';b.textContent=t('del2');return;}kkSB.leaveTrip(tr.id).then(()=>{delete STRIPS[tr.id];SLIST=null;if(TW){TW.stop();TW=null;TWID=null;}stack=[mainView];mainView();}).catch(z=>tmsg(t('t_err')+terr(z)));}
  else if(k==='tdel'){if(b.dataset.armed!=='1'){b.dataset.armed='1';b.textContent=t('del2');return;}kkSB.deleteTrip(tr.id).then(()=>{delete STRIPS[tr.id];SLIST=null;if(TW){TW.stop();TW=null;TWID=null;}stack=[mainView];mainView();}).catch(z=>tmsg(t('t_err')+terr(z)));}
},true);
document.addEventListener('input',e=>{const x=e.target;if(!root||!root.contains(x)||!x.classList.contains('kz-dn'))return;const tr=window.__tr;if(!isS(tr)||tro)return;e.stopImmediatePropagation();
  const d=x.dataset.d,v=x.value.slice(0,1000);tr.notes[d]=v;clearTimeout((window.__kzsn=window.__kzsn||{})[d]);
  window.__kzsn[d]=setTimeout(()=>{kkSB.setTripNote(tr.id,tripDays(tr).indexOf(d),v.trim(),tr._nt[d]||null).then(rid=>{if(rid)tr._nt[d]=rid;else delete tr._nt[d];}).catch(z=>tmsg(t('t_err')+terr(z)));},600);},true);
document.addEventListener('focusout',e=>{if(!tPend||!root||!root.contains(e.target))return;setTimeout(()=>{const a=document.activeElement;if(tPend&&!(a&&root.contains(a)&&/^(TEXTAREA|INPUT|SELECT)$/.test(a.tagName))){tPend=false;const tr=window.__tr;if(tr&&isS(tr))tripView(tr.id);}},0);});
document.addEventListener('change',e=>{const x=e.target;if(!root||!root.contains(x))return;const tr=window.__tr;
  if(x.dataset.kz==='thsort'){try{localStorage.setItem(HSORT,x.value);}catch(z){}const y=root.scrollTop;tripView(tr.id,tro?tr:null);root.scrollTop=y;}
  else if(x.dataset.kz==='thgroup'){try{localStorage.setItem(HGRP,x.checked?'1':'0');}catch(z){}const y=root.scrollTop;tripView(tr.id,tro?tr:null);root.scrollTop=y;}});
document.addEventListener('submit',e=>{const f=e.target.closest&&e.target.closest('form[data-kzfl]');if(!f)return;e.preventDefault();const tr=window.__tr;if(!isS(tr))return;
  const al=f.al.value.trim(),no=f.no.value.trim(),err=$('.kz-err',f);if(!al){err.textContent=t('t_airline')+'?';return;}
  const tv=[...f.querySelectorAll('input[name=tv]:checked')].map(i=>i.value);f.querySelector('[type=submit]').disabled=true;
  sAct(kkSB.addTripItem(tr.id,{kind:'flight',day_index:+f.d.value,status:stNew(tr),data:{airline:al,no,travelers:tv}}),tr.id);});

/* ---------- events, mount ---------- */
function curTrip(){return window.__tr;}
function mutate(fn){const tr=curTrip();if(!tr||tro)return;fn(tr);persist(tr);tripView(tr.id,null);}
document.addEventListener('click',e=>{
  const t0=e.target.closest&&e.target.closest('[data-kzopen]');if(t0){e.preventDefault();e.stopPropagation();open(t0.dataset.kzopen==='1'?'reviews':t0.dataset.kzopen);return;}
  const lp=e.target.closest&&e.target.closest('[data-kzlang]');if(lp){e.preventDefault();e.stopPropagation();langMenu(lp);return;}
  const lo=e.target.closest&&e.target.closest('[data-kzsetlang]');if(lo){e.preventDefault();e.stopPropagation();setLang(lo.dataset.kzsetlang);return;}
  const pop=$('.kz-lpop');if(pop&&!e.target.closest('.kz-lpop'))pop.remove();
  if(!root||root.hidden||!root.contains(e.target))return;
  const b=e.target.closest('[data-kz]');if(!b||b.closest('form'))return;const k=b.dataset.kz;
  if(k==='back')back();
  else if(k==='mode'){view.mode=b.dataset.v;stack=[mainView];mainView();root.scrollTop=0;}
  else if(k==='type'){view.type=b.dataset.v;listView();}
  else if(k==='open'){const id=b.dataset.id;stack.push(()=>detailView(id));detailView(id);}
  else if(k==='add'){stack.push(()=>formView());formView();}
  else if(k==='edit'){const id=b.dataset.id;stack.push(()=>formView(id));formView(id);}
  else if(k==='staysave'){const city=b.dataset.city,ta=$$('.kz-nt',root).find(x=>x.dataset.city===city);saveNote(city,ta.value.trim().slice(0,800),b);}
  else if(k==='zoom'){const d=document.createElement('div');d.className='kz-lb';d.innerHTML='<img loading="lazy" decoding="async" alt="" src="'+esc(b.src)+'">';d.onclick=()=>d.remove();document.body.appendChild(d);}
  else if(k==='tnew'){stack.push(()=>tripNew());tripNew();}
  else if(k==='topen'){const id=b.dataset.id;ttab='plan';stack.push(()=>tripView(id));tripView(id);root.scrollTop=0;}
  else if(k==='ttab'){ttab=b.dataset.v;const tr=curTrip();tripView(tr.id,tro?tr:null);}
  else if(k==='tadd'){const x=evOf2(b.dataset.id);if(!x)return;mutate(tr=>{tr.items.push({u:tid(),k:'ev',d:b.dataset.d,id:x.id,name:x.n,t:x.t||'',v:x.v||''});});}
  else if(k==='tpl'){const c=countryOfR(curTrip().r);const i=(cache[c]||[]).find(z=>z.id===b.dataset.id);if(!i)return;mutate(tr=>{tr.items.push({u:tid(),k:'pl',d:tpd||tr.start,pid:i.id,name:i.name,type:i.type,city:i.city||''});});}
  else if(k==='trm'){mutate(tr=>{tr.items=tr.items.filter(z=>z.u!==b.dataset.uid);});}
  else if(k==='tshare')tripShare();
  else if(k==='tsave')tripSave();
  else if(k==='tcopy'){const tr=JSON.parse(JSON.stringify(curTrip()));delete tr.sid;tr.id=tid();TRIPS=lsGet();TRIPS.unshift(tr);lsSet();stack=[mainView];stack.push(()=>tripView(tr.id));ttab='plan';tripView(tr.id);}
  else if(k==='tdel'){if(b.dataset.armed!=='1'){b.dataset.armed='1';b.textContent=t('del2');return;}const tr=curTrip();TRIPS=lsGet().filter(z=>z.id!==tr.id);lsSet();stack=[mainView];mainView();}
},true);
document.addEventListener('input',e=>{const x=e.target;if(!root||!root.contains(x))return;
  if(x.dataset.kz==='q'){view.q=x.value;view._f=1;listView();}
  else if(x.dataset.kz==='tq'){tq=x.value;const tr=curTrip();const p=x.selectionStart;tripView(tr.id,tro?tr:null);const q=$('.kz-q',root);if(q){q.focus();q.setSelectionRange(p,p);}}
  else if(x.classList.contains('kz-dn')){const tr=curTrip();if(!tr||tro)return;tr.notes=tr.notes||{};tr.notes[x.dataset.d]=x.value.slice(0,1000);clearTimeout(window.__kzn);window.__kzn=setTimeout(()=>persist(tr),500);}
});
document.addEventListener('change',e=>{const x=e.target;if(!root||!root.contains(x))return;
  if(x.dataset.kz==='city'){view.city=x.value;listView();}
  else if(x.dataset.kz==='sort'){view.sort=x.value;listView();}
  else if(x.dataset.kz==='lang'){setLang(x.value);}
  else if(x.dataset.kz==='tpday'){tpd=x.value;}
});
function setLang(l){try{st.lang=l;localStorage.setItem('kk-lang',l);}catch(e){}try{render();if(st.sheet)renderSheet();}catch(e){}const p=$('.kz-lpop');if(p)p.remove();after();}
function after(){lastLang=lang();setTimeout(domTr,60);setTimeout(domTr,500);if(root)root.setAttribute('aria-label',t('brand'));if(root&&!root.hidden)rerender();mount(true);}
function langMenu(btn){const old=$('.kz-lpop');if(old){old.remove();return;}const p=document.createElement('div');p.className='kz-lpop';p.innerHTML=LANGS.filter(l=>!window.kkLangsFor||kkLangsFor().indexOf(l[0])>=0).map(l=>'<button type="button" data-kzsetlang="'+l[0]+'"'+(lang()===l[0]?' aria-current="true"':'')+'>'+l[1]+'</button>').join('');document.body.appendChild(p);const r=btn.getBoundingClientRect();p.style.top=Math.min(window.innerHeight-p.offsetHeight-8,r.bottom+6)+'px';p.style.left=Math.max(8,Math.min(window.innerWidth-p.offsetWidth-8,r.left))+'px';}
const STAR='<svg class="kk-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4 6.8 19.2l1-5.9L3.5 9.2l5.9-.8z"/></svg>';
function mount(force){
  const nav=$('.kk-tabbar');if(nav){let b=$('[data-kzopen]',nav);if(!b){b=document.createElement('button');b.type='button';b.className='kz-tab';b.dataset.kzopen='1';b.innerHTML=STAR+'<span class="kk-tl"></span>';const saved=$$('.kk-tab',nav)[3];nav.insertBefore(b,saved||null);}const l=$('.kk-tl',b);if(l&&l.textContent!==t('tabK'))l.textContent=t('tabK');}
  const parents=[$('#savedBtn')&&$('#savedBtn').parentElement,$('.kk-sh-menu')].filter(Boolean);
  parents.forEach(par=>{[['kzopen','1','pillK'],['kzopen','trip','pillT'],['kzlang','1','pillL']].forEach(([a,v,k])=>{
    let el=par.querySelector('[data-'+a+'="'+v+'"]');
    if(!el){const ref=par.querySelector('button:not([data-kzopen]):not([data-kzlang])');el=document.createElement('button');el.type='button';el.className=ref?ref.className:'';el.setAttribute('data-'+a,v);par.insertBefore(el,par.lastElementChild&&par.children.length>1?par.lastElementChild:null);}
    {const v=t(k);if(el.dataset.kzT!==v){if(/<[a-z]/i.test(v))el.innerHTML=v;else el.textContent=v;el.dataset.kzT=v;}}});});
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const p=$('.kz-lpop');if(p)p.remove();}});
function route(){const h=(location.hash||'').slice(1);if(/^trip-[a-z0-9]{4,12}$/.test(h)&&!window.__kzRouted){window.__kzRouted=h;openShared(h.slice(5));return;}
  let sp=null;try{sp=new URLSearchParams(location.search);}catch(e){}if(!sp)return;const jt=sp.get('join'),st_=sp.get('trip');
  if(jt||st_){try{sp.delete('join');sp.delete('trip');const q=sp.toString();history.replaceState(null,'',location.pathname+(q?'?'+q:'')+location.hash);}catch(e){}}
  if(jt&&/^[a-f0-9]{16,80}$/i.test(jt)){try{localStorage.setItem(JKEY,JSON.stringify({tok:jt,at:Date.now()}));}catch(e){}processJoin();}
  else if(st_&&/^[a-f0-9]{16,80}$/i.test(st_)&&!window.__kzRouted){window.__kzRouted=st_;openSharedToken(st_);}}
window.addEventListener('hashchange',()=>{window.__kzRouted=null;route();});
lastLang=lang();mount();setInterval(()=>{mount();if(lang()!=='en'||window.__kzdt)domTr();window.__kzdt=lang()!=='en';if(lastLang!==null&&lastLang!==lang()){after();}},800);setTimeout(route,1200);
window.kkKorner=Object.assign(window.kkKorner||{},{open,t,UI});

})();