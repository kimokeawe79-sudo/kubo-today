
/* KUBO x Supabase: real sign-in, My Korner sync across devices, member reviews with photos and access tags,
   KUBO's Korner storage, suggestions. Browsing stays public; if Supabase can't load, the site still browses. */
(function(){
"use strict";
var W=window;
var SB_URL='https://tmvmqszovjqudpdpnwlw.supabase.co';
var SB_KEY='sb_publishable_fqA9ojrlEh5POArmZJ54_w_RSxL3tbC';
var SB_CDN='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.0/dist/umd/supabase.js';
var TOKEN='sb-tmvmqszovjqudpdpnwlw-auth-token';
var BUCKET='review-photos';
var OWNER='kk-sb-owner';
var STAY='__stay';
var ACC=['kid_friendly','pet_friendly','senior_access','ada_accessible'];
var ACC_SUM={kid_friendly:'kid',pet_friendly:'pet',senior_access:'senior',ada_accessible:'ada'};
var ACC_LAB={kid_friendly:'Kids',pet_friendly:'Pets',senior_access:'Seniors',ada_accessible:'ADA'};
var ACC_LONG={kid_friendly:'Kid-friendly',pet_friendly:'Pet-friendly',senior_access:'Senior access',ada_accessible:'ADA accessible'};
var ls={get:function(k){try{return localStorage.getItem(k);}catch(e){return null;}},set:function(k,v){try{localStorage.setItem(k,v);}catch(e){}},del:function(k){try{localStorage.removeItem(k);}catch(e){}}};
var hasToken=function(){return !!ls.get(TOKEN);};

/* ---- downloads adapter: Apple Calendar / KUBO Picks / trip files work off Claude ---- */
var DL={save:function(o){o=o||{};var fn=o.filename||'download';
  var type=o.mime||o.type||(/\.ics$/i.test(fn)?'text/calendar;charset=utf-8':/\.csv$/i.test(fn)?'text/csv;charset=utf-8':'text/plain;charset=utf-8');
  var blob=(typeof Blob!=='undefined'&&o.data instanceof Blob)?o.data:new Blob([o.data==null?'':String(o.data)],{type:type});
  var u=URL.createObjectURL(blob);var a=document.createElement('a');a.href=u;a.download=fn;a.rel='noopener';a.style.display='none';
  document.body.appendChild(a);a.click();setTimeout(function(){try{URL.revokeObjectURL(u);a.remove();}catch(e){}},4000);return Promise.resolve(true);}};
if(!W.claude){W.claude={use:function(k){return Promise.resolve(k==='downloads'?DL:undefined);}};}

/* ---- state ---- */
var client=null,failed=false,user=null,profile=null,admin=false,dobCache=null;
var subs=[],authDone=false,SV=null,prefsPulled=false,lastPrefsJson={};
var SUM=null;   // review_summary cache: target_id -> row
var domReady=new Promise(function(r){if(document.readyState!=='loading')r();else document.addEventListener('DOMContentLoaded',function(){r();},{once:true});});
var authResolve;var authReady=new Promise(function(r){authResolve=r;});
function resolveAuth(){if(!authDone){authDone=true;authResolve(true);}}
function emit(ev){subs.forEach(function(f){try{f(ev);}catch(e){}});}
function loadLib(){return new Promise(function(res){
  if(W.supabase&&W.supabase.createClient)return res(true);
  var done=false;var fin=function(ok){if(done)return;done=true;res(ok);};
  var s=document.createElement('script');s.src=SB_CDN;s.async=true;s.crossOrigin='anonymous';s.integrity='sha384-uteMfOloLDGt042uDz+xHGF3ym63/WQ6rFq7murQRG8Ih7QrXGEGNtWd8688sb4O';
  s.onload=function(){fin(!!(W.supabase&&W.supabase.createClient));};s.onerror=function(){fin(false);};
  setTimeout(function(){fin(!!(W.supabase&&W.supabase.createClient));},15000);
  (document.head||document.documentElement).appendChild(s);});}
var libReady=loadLib().then(function(ok){
  if(!ok){failed=true;return false;}
  try{client=W.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'implicit',storageKey:TOKEN}});return true;}
  catch(e){failed=true;W.kkSBErr=String(e&&e.stack||e);return false;}});
var ready=Promise.all([libReady,domReady]).then(function(a){
  if(!a[0]){resolveAuth();return false;}
  setTimeout(resolveAuth,10000);
  return authReady.then(function(){return true;});});

/* ---- auth ---- */
var q=Promise.resolve();
function enqueue(ev,session){q=q.then(function(){return applyAuth(ev,session);}).catch(function(e){W.kkSBErr=String(e&&e.stack||e);});return q;}
libReady.then(function(ok){if(!ok)return;domReady.then(function(){
  client.auth.onAuthStateChange(function(ev,session){setTimeout(function(){enqueue(ev,session);},0);});
  urlError();loadPublic();setInterval(function(){if(!document.hidden)loadPublic();},5*60*1000);});});
function urlError(){try{var h=location.hash||'';if(!/error_description=/.test(h))return;var p=new URLSearchParams(h.slice(1));
  var m=p.get('error_description')||'';history.replaceState(history.state,'',location.pathname+location.search);
  setTimeout(function(){toast((/expired|invalid/i.test(m)?'That sign-in link has expired or was already used. Please request a new one.':m));},800);}catch(e){}}
async function applyAuth(ev,session){
  var nu=(session&&session.user)||null;
  if(ev==='TOKEN_REFRESHED'){if(nu)user=nu;return;}
  if(ev==='USER_UPDATED'){if(nu){user=nu;var md=user.user_metadata||{};if(md.birth_date)dobCache=md.birth_date;if(profile&&md.display_name)profile.display_name=md.display_name;if(W.kkAuthSet)W.kkAuthSet(profObj());emit('update');}return;}
  var same=(nu&&nu.id)===(user&&user.id);
  if(same&&ev!=='INITIAL_SESSION'){if(ev==='PASSWORD_RECOVERY'&&W.kkOpenAuth)W.kkOpenAuth({edit:true,recover:true});return;}
  if(same&&ev==='INITIAL_SESSION'&&authDone){return;}
  user=nu;
  if(!user){profile=null;admin=false;dobCache=null;SV=null;prefsPulled=false;if(W.kkAuthSet)W.kkAuthSet(null);resolveAuth();emit('out');return;}
  await loadProfile();
  if(W.kkAuthSet)W.kkAuthSet(profObj());
  resolveAuth();emit('in');
  syncAll().catch(function(e){W.kkSBSyncErr=String(e&&e.message||e);});
  if(ev==='PASSWORD_RECOVERY'&&W.kkOpenAuth)W.kkOpenAuth({edit:true,recover:true});
}
var MYP=false;
async function loadProfile(){
  var md=user.user_metadata||{};var p=null;
  MYP=false;try{var rr=await client.rpc('my_profile');if(!rr.error&&Array.isArray(rr.data)&&rr.data[0]){p=rr.data[0];MYP=true;}}catch(e){}
  if(!p){try{var r=await client.from('profiles').select('id,display_name,is_admin,avatar_url,created_at').eq('id',user.id).maybeSingle();if(!r.error)p=r.data;}catch(e){}}
  profile=p||{id:user.id,display_name:md.display_name||null,is_admin:false};admin=!!profile.is_admin;
  var dob=md.birth_date||null,pdob=null;
  if(MYP)pdob=p.birth_date||null;else{try{var r2=await client.from('profiles').select('birth_date').eq('id',user.id).maybeSingle();if(!r2.error&&r2.data)pdob=r2.data.birth_date;}catch(e){}}
  if(!dob&&pdob)dob=pdob;
  var up={};if(md.birth_date&&pdob!==md.birth_date)up.birth_date=md.birth_date;
  if(md.display_name&&!profile.display_name)up.display_name=md.display_name;
  if(Object.keys(up).length){up.updated_at=new Date().toISOString();try{await client.from('profiles').update(up).eq('id',user.id);}catch(e){}if(up.display_name)profile.display_name=up.display_name;}
  dobCache=dob;}
function profObj(){if(!user)return null;var md=user.user_metadata||{};var em=user.email||'';
  return {uid:user.id,name:String((profile&&profile.display_name)||md.display_name||em.split('@')[0]||'Member'),email:em,dob:dobCache||null,created:user.created_at||new Date().toISOString(),admin:admin,handle:(profile&&profile.handle)||'',bio:(profile&&profile.bio)||'',home_city:(profile&&profile.home_city)||'',interests:(profile&&profile.interests)||[],avatar:(profile&&profile.avatar_url)||'',newsletter:(function(){var n=null;if(profile&&profile.newsletter_opted_in)n={on:true,at:profile.newsletter_opted_at||null,source:profile.newsletter_source||'profile_create'};if((!n||!n.on)&&md.newsletter&&md.newsletter.on)n=md.newsletter;if(!n||!n.on){try{var loc=JSON.parse(localStorage.getItem('kk-newsletter')||'null');if(loc&&loc.on)n=loc;}catch(e){}}return n||undefined;})()};}
function redirect(){try{if(/^https?:$/.test(location.protocol))return location.origin+location.pathname;}catch(e){}return 'https://kubo.today/';}
async function need(){await libReady;if(!client)throw new Error('Sign-in is unavailable right now. Please try again in a minute.');}
async function signUp(o){await need();
  var r=await client.auth.signUp({email:o.email,password:o.password,options:{emailRedirectTo:redirect(),data:{display_name:o.name,birth_date:o.dob,newsletter:o.newsletter?{on:true,source:(typeof window!=='undefined'&&window.__kkNewsFromBtn)?'stays_button':'profile_create'}:null}}});
  if(r.error)throw r.error;var u=r.data&&r.data.user;
  var existing=!!(u&&Array.isArray(u.identities)&&u.identities.length===0);
  if(r.data&&r.data.session)await enqueue('SIGNED_IN',r.data.session);
  return {session:!!(r.data&&r.data.session),existing:existing};}
async function signIn(email,password){await need();
  var r=await client.auth.signInWithPassword({email:email,password:password});if(r.error)throw r.error;
  await enqueue('SIGNED_IN',r.data.session);return true;}
async function magic(email,extra){await need();
  var opts={emailRedirectTo:redirect(),shouldCreateUser:!!extra};if(extra){opts.data={display_name:extra.name,birth_date:extra.dob};if(extra.newsletter||(typeof window!=='undefined'&&window.__kkNewsPending))opts.data.newsletter={on:true,source:extra.newsletterSource||window.__kkNewsPending||'profile_create'};}
  var r=await client.auth.signInWithOtp({email:email,options:opts});if(r.error)throw r.error;return true;}
async function signOut(){
  try{if(client)await client.auth.signOut({scope:'local'});}catch(e){}
  ['kk-profile','kk-saved','kk-korner','kk-social','kk-newsletter',OWNER,TOKEN].forEach(ls.del);user=null;profile=null;admin=false;}
function colMissing(e){var m=String(e&&e.message||'');return !!e&&(e.code==='42703'||e.code==='PGRST204'||/column .* (does not exist|of 'profiles')|Could not find the .* column/i.test(m));}
async function updateProfile(o){await need();if(!user)throw new Error('Please sign in again.');
  var base={display_name:o.name,birth_date:o.dob,updated_at:new Date().toISOString()};var row=Object.assign({},base);W.kkSBProfileExtraErr=null;
  if(o.extra){row.handle=o.handle||null;row.bio=o.bio||null;row.home_city=o.home||null;row.interests=o.interests||[];
    if(o.handle){try{var hv=await client.rpc('handle_available',{h:o.handle});if(!hv.error&&hv.data===false)throw Object.assign(new Error('That handle is taken. Try another one.'),{code:'handle_taken'});}catch(e){if(e&&e.code==='handle_taken')throw e;}}}
  var r=await client.from('profiles').update(row).eq('id',user.id);
  if(r.error&&o.extra&&colMissing(r.error)){W.kkSBProfileExtraErr='Optional profile fields aren\u2019t switched on yet.';r=await client.from('profiles').update(base).eq('id',user.id);}
  if(r.error){if(r.error.code==='23505')throw new Error('That handle is taken. Try another one.');throw r.error;}
  if(o.extra&&!W.kkSBProfileExtraErr){profile=profile||{};profile.handle=row.handle;profile.bio=row.bio;profile.home_city=row.home_city;profile.interests=row.interests;}
  if(o.newsletter){try{var rec={on:true,at:new Date().toISOString(),source:o.newsletterSource||'profile_edit'};var rn=await client.from('profiles').update({newsletter_opted_in:true,newsletter_opted_at:rec.at,newsletter_source:rec.source,updated_at:rec.at}).eq('id',user.id);if(rn.error&&!colMissing(rn.error)){/* keep going; local record still saved */}if(profile){profile.newsletter_opted_in=true;profile.newsletter_opted_at=rec.at;profile.newsletter_source=rec.source;}}catch(e){}}var a={data:{display_name:o.name,birth_date:o.dob}};if(o.newsletter)a.data.newsletter={on:true,source:o.newsletterSource||'profile_edit',at:(profile&&profile.newsletter_opted_at)||new Date().toISOString()};if(o.password)a.password=o.password;
  var r2=await client.auth.updateUser(a);if(r2.error)throw r2.error;
  if(r2.data&&r2.data.user)user=r2.data.user;profile=profile||{};profile.display_name=o.name;dobCache=o.dob;
  if(W.kkAuthSet)W.kkAuthSet(profObj());return true;}
var AVB='avatars';
function avatarUrl(p){if(!p)return '';if(/^(https?:|data:|blob:)/.test(p))return p;return SB_URL+'/storage/v1/object/public/'+AVB+'/'+String(p).split('/').map(encodeURIComponent).join('/');}
function cropSquare(file,size){return new Promise(function(res,rej){var u=URL.createObjectURL(file);var im=new Image();im.onload=function(){try{var s=Math.min(im.naturalWidth,im.naturalHeight);if(!s)throw new Error('bad image');var c=document.createElement('canvas');c.width=c.height=size;var x=c.getContext('2d');x.imageSmoothingQuality='high';
  x.drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2,s,s,0,0,size,size);c.toBlob(function(b){URL.revokeObjectURL(u);b?res(b):rej(new Error('Couldn\u2019t read that picture.'));},'image/jpeg',0.88);}catch(e){URL.revokeObjectURL(u);rej(e);}};im.onerror=function(){URL.revokeObjectURL(u);rej(new Error('That file isn\u2019t a picture we can read. Try a JPG or PNG.'));};im.src=u;});}
async function uploadAvatar(file){await need();if(!user)throw new Error('Please sign in again.');
  if(!file||!/^image\//.test(file.type||''))throw new Error('Please choose a picture (JPG, PNG, WebP or HEIC).');if(file.size>15*1024*1024)throw new Error('That picture is over 15 MB.');
  var blob=await cropSquare(file,512);var path=user.id+'/avatar-'+Date.now()+'.jpg';
  var u=await client.storage.from(AVB).upload(path,blob,{contentType:'image/jpeg',upsert:true,cacheControl:'31536000'});
  if(u.error){var m=String(u.error.message||'');if(/bucket not found|not found|row-level security|policy|unauthorized/i.test(m))throw Object.assign(new Error('Profile pictures aren\u2019t switched on yet.'),{code:'avatars_off'});throw u.error;}
  var url=avatarUrl(path);var r=await client.from('profiles').update({avatar_url:url,updated_at:new Date().toISOString()}).eq('id',user.id).select('id');
  if(r.error||!Array.isArray(r.data)||!r.data.length){client.storage.from(AVB).remove([path]);throw (r.error||new Error('Your picture couldn\u2019t be saved to your profile.'));}
  var old=profile&&profile.avatar_url;profile=profile||{};profile.avatar_url=url;
  if(old&&old.indexOf('/'+AVB+'/'+user.id+'/')>0){var op=decodeURIComponent(old.split('/'+AVB+'/')[1]||'');if(op&&op.indexOf(user.id+'/')===0)client.storage.from(AVB).remove([op]).then(function(){});}
  await (function(KEEP){return client.storage.from(AVB).list(user.id).then(function(l){var x=((l&&l.data)||[]).map(function(o){return o.name;}).filter(function(n){var m=/^avatar-(\d+)\.jpg$/.exec(n);return m&&(!KEEP||+m[1]<KEEP);}).map(function(n){return user.id+'/'+n;});if(x.length)return client.storage.from(AVB).remove(x);}).catch(function(){});})(+((/avatar-(\d+)\.jpg$/.exec(path)||[])[1]||0));
  if(W.kkAuthSet)W.kkAuthSet(profObj());emit('update');return url;}
async function removeAvatar(){await need();if(!user)throw new Error('Please sign in again.');var old=profile&&profile.avatar_url;
  var r=await client.from('profiles').update({avatar_url:null,updated_at:new Date().toISOString()}).eq('id',user.id).select('id');if(r.error)throw r.error;
  profile=profile||{};profile.avatar_url=null;if(old&&old.indexOf('/'+AVB+'/'+user.id+'/')>0){var op=decodeURIComponent(old.split('/'+AVB+'/')[1]||'');client.storage.from(AVB).remove([op]).then(function(){});}
  await (function(KEEP){return client.storage.from(AVB).list(user.id).then(function(l){var x=((l&&l.data)||[]).map(function(o){return o.name;}).filter(function(n){var m=/^avatar-(\d+)\.jpg$/.exec(n);return m&&(!KEEP||+m[1]<KEEP);}).map(function(n){return user.id+'/'+n;});if(x.length)return client.storage.from(AVB).remove(x);}).catch(function(){});})(0);
  if(W.kkAuthSet)W.kkAuthSet(profObj());emit('update');return true;}
var _upA=uploadAvatar;uploadAvatar=async function(f){if(W.__kkAvBusy)throw new Error('Still saving your last picture. Try again in a moment.');W.__kkAvBusy=1;try{return await _upA(f);}finally{W.__kkAvBusy=0;}};
async function members(){await need();if(!admin)return [];
  var r=await client.rpc('admin_members');
  if(!r.error&&Array.isArray(r.data))return r.data.map(function(x){return {name:x.display_name,email:x.email,dob:x.birth_date,created:x.created_at};});
  var r2=await fetchAll(function(){return client.from('profiles').select('id,display_name,birth_date,created_at').order('created_at');});
  return r2.map(function(x){return {name:x.display_name,email:'',dob:x.birth_date,created:x.created_at};});}

/* ---- helpers ---- */
async function fetchAll(mk,max){max=max||10000;var out=[];for(var i=0;i<max;i+=1000){var r=await mk().range(i,i+999);if(r.error)throw r.error;out=out.concat(r.data||[]);if(!r.data||r.data.length<1000)break;}return out;}
function uuid(){try{return crypto.randomUUID();}catch(e){return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c==='x'?r:(r&3|8)).toString(16);});}}
function photoUrl(p){if(!p)return '';if(/^(https?:|data:|blob:)/.test(p))return p;return SB_URL+'/storage/v1/object/public/'+BUCKET+'/'+String(p).split('/').map(encodeURIComponent).join('/');}
function shrink(file,max){max=max||1600;return new Promise(function(res,rej){
  if(!file||!/^image\//.test(file.type||'image/'))return rej(new Error('That file is not a photo.'));
  var u=URL.createObjectURL(file),im=new Image();
  im.onload=function(){try{var s=Math.min(1,max/Math.max(im.naturalWidth||im.width,im.naturalHeight||im.height));var c=document.createElement('canvas');
    c.width=Math.max(1,Math.round((im.naturalWidth||im.width)*s));c.height=Math.max(1,Math.round((im.naturalHeight||im.height)*s));
    var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
    c.toBlob(function(b){b?res(b):rej(new Error('Could not process that photo.'));},'image/jpeg',0.82);}catch(e){rej(e);}};
  im.onerror=function(){URL.revokeObjectURL(u);rej(new Error('Could not read that photo.'));};im.src=u;});}
function toast(m){try{if(typeof W.toast==='function'){W.toast(m);return;}}catch(e){}var t=document.getElementById('toast');if(t){t.textContent=m;t.hidden=false;setTimeout(function(){t.hidden=true;},5000);}}
function noCol(err){var m=String(err&&(err.message||err.details)||'');return err&&(err.code==='PGRST204'||err.code==='42703'||/column .* does not exist|Could not find the .* column/i.test(m));}

/* ---- saved events ---- */
function savedSet(){try{return (typeof SAVED!=='undefined')?SAVED:null;}catch(e){return null;}}
function syncSaved(set){if(!client||!user||!SV||!set)return;var uid=user.id;
  var adds=[],dels=[];set.forEach(function(id){if(!SV.has(id))adds.push(id);});SV.forEach(function(id){if(!set.has(id))dels.push(id);});
  SV=new Set(set);
  if(adds.length)client.from('saved_events').upsert(adds.map(function(id){return {user_id:uid,event_id:id};}),{onConflict:'user_id,event_id',ignoreDuplicates:true}).then(function(r){if(r.error)W.kkSBSyncErr=r.error.message;});
  if(dels.length)client.from('saved_events').delete().eq('user_id',uid).in('event_id',dels).then(function(r){if(r.error)W.kkSBSyncErr=r.error.message;});}
async function pullSaved(merge){var uid=user.id;
  var rows=await fetchAll(function(){return client.from('saved_events').select('event_id').eq('user_id',uid);});
  var srv=new Set(rows.map(function(r){return r.event_id;}));var S0=savedSet();if(!S0){SV=srv;return;}
  var fin=srv;
  if(merge){var add=[];S0.forEach(function(id){if(!srv.has(id))add.push(id);});
    if(add.length){var r=await client.from('saved_events').upsert(add.map(function(id){return {user_id:uid,event_id:id};}),{onConflict:'user_id,event_id',ignoreDuplicates:true});if(r.error)throw r.error;}
    fin=new Set(Array.from(srv).concat(add));}
  SV=new Set(fin);S0.clear();fin.forEach(function(id){S0.add(id);});
  try{saveSaved();}catch(e){ls.set('kk-saved',JSON.stringify(Array.from(fin)));}}

/* ---- My Korner prefs + private social profile (korner_prefs) ---- */
function kp(){try{return (W.kkKorner&&W.kkKorner.prefs)?W.kkKorner.prefs():null;}catch(e){return null;}}
function soc(){try{return (W.kkSocial&&W.kkSocial.state)?W.kkSocial.state():null;}catch(e){return null;}}
function socialSubset(S){if(!S)return null;var snapIds=[].concat(S.going||[],S.tix||[],S.been||[]).slice(-300);var snap={};snapIds.forEach(function(id){if(S.snap&&S.snap[id])snap[id]=S.snap[id];});
  return {vis:S.vis,name:S.name||'',bio:S.bio||'',photo:S.photo||'',showAge:!!S.showAge,showFav:S.showFav!==false,tix:(S.tix||[]).slice(-300),been:(S.been||[]).slice(-300),snap:snap};}
function prefsRow(){var P=kp()||{};var S=soc();var pj=Object.assign({},lastPrefsJson,{home:P.home||null});var sub=socialSubset(S);if(sub)pj.social=sub;lastPrefsJson=pj;
  return {user_id:user.id,home_city:(P.home&&P.home.name)||null,region:P.region||null,fav_genres:P.genres||[],fav_foods:P.foods||[],fav_types:P.types||[],prefs:pj,updated_at:new Date().toISOString()};}
var prefT=null;
function prefsChanged(){if(!client||!user||!prefsPulled)return;clearTimeout(prefT);prefT=setTimeout(function(){
  client.from('korner_prefs').upsert(prefsRow(),{onConflict:'user_id'}).then(function(r){if(r.error)W.kkSBSyncErr=r.error.message;});
  if(MYP&&profile){var P=kp()||{};var ints=[].concat(P.genres||[],P.types||[]);var hc=(P.home&&P.home.name)||null;
    if(JSON.stringify(ints)!==JSON.stringify(profile.interests||[])||hc!==(profile.home_city||null)){profile.interests=ints;profile.home_city=hc;
      client.from('profiles').update({interests:ints,home_city:hc,updated_at:new Date().toISOString()}).eq('id',user.id).then(function(r){if(r.error)W.kkSBSyncErr=r.error.message;});}}},800);}
function prefsFromRow(row){var o={};var pj=row.prefs||{};if(pj.home)o.home=pj.home;if(row.region)o.region=row.region;
  if((row.fav_genres||[]).length)o.genres=row.fav_genres;if((row.fav_foods||[]).length)o.foods=row.fav_foods;if((row.fav_types||[]).length)o.types=row.fav_types;return o;}
async function pullPrefs(merge){
  var r=await client.from('korner_prefs').select('*').eq('user_id',user.id).maybeSingle();if(r.error)throw r.error;
  var row=r.data;var local=kp()||{};var fin;
  if(row){lastPrefsJson=row.prefs||{};var srv=prefsFromRow(row);
    if(merge){fin=Object.assign({},local,srv);['genres','foods','types'].forEach(function(k){var u=Array.from(new Set([].concat(srv[k]||[],local[k]||[])));if(u.length)fin[k]=u;});if(!srv.home&&local.home)fin.home=local.home;}
    else fin=srv;}
  else fin=local;
  if(W.kkKorner&&W.kkKorner.setPrefs)W.kkKorner.setPrefs(fin);
  prefsPulled=true;return row;}

/* ---- reviews, RSVPs ---- */
function kindOf(t){return t==='restaurant'?'food':t==='artist'?'artist':t==='venue'?'venue':'event';}
var REV_COLS='id,target_type,target_id,target_name,stars,body,photo_paths,created_at,updated_at,user_id';
async function selReviews(mk){try{return await fetchAll(function(){return mk(REV_COLS+','+ACC.join(','));});}catch(e){if(noCol(e))return await fetchAll(function(){return mk(REV_COLS);});throw e;}}
function rtFrom(r){var o={s:r.stars,c:r.body||'',n:r.target_name||r.target_id,k:kindOf(r.target_type),d:String(r.updated_at||r.created_at||'').slice(0,10),rid:r.id,ph:r.photo_paths||[]};
  var a={};ACC.forEach(function(k){if(r[k]===true||r[k]===false)a[k]=r[k];});if(Object.keys(a).length)o.acc=a;return o;}
async function pullSocial(merge,prow){var uid=user.id;var S=soc();if(!S)return;
  var rv=await selReviews(function(cols){return client.from('reviews').select(cols).eq('user_id',uid);});
  var rs=await fetchAll(function(){return client.from('rsvps').select('event_id,status').eq('user_id',uid);});
  var srvRt={};rv.forEach(function(r){srvRt[r.target_id]=rtFrom(r);});
  var pushRt=[];
  if(merge){Object.keys(S.rt||{}).forEach(function(k){if(!srvRt[k]&&S.rt[k]&&S.rt[k].s)pushRt.push(k);});S.rt=Object.assign({},S.rt||{},srvRt);}
  else{var keep={};Object.keys(S.rt||{}).forEach(function(k){if(k.indexOf('artist:')===0&&!srvRt[k])keep[k]=S.rt[k];});S.rt=Object.assign(keep,srvRt);}
  var srvGo=rs.filter(function(r){return r.status==='going';}).map(function(r){return r.event_id;});
  var pushGo=merge?(S.going||[]).filter(function(id){return srvGo.indexOf(id)<0;}):[];
  S.going=merge?Array.from(new Set(srvGo.concat(S.going||[]))):srvGo;
  var so=prow&&prow.prefs&&prow.prefs.social;
  if(so){['vis','name','bio','photo','showAge','showFav'].forEach(function(k){if(so[k]===undefined)return;if(!merge||S[k]===undefined||S[k]===''||(k==='vis'&&S.vis==='private'))S[k]=so[k];});
    ['tix','been'].forEach(function(k){S[k]=Array.from(new Set([].concat(so[k]||[],S[k]||[])));});S.snap=Object.assign({},so.snap||{},S.snap||{});}
  (S.going||[]).concat(S.tix||[]).forEach(function(id){if(!S.snap[id]&&W.kkSocial&&W.kkSocial.remember)W.kkSocial.remember(id);});
  try{W.kkSocial.saveLocal();W.kkSocial.refreshProfile();W.kkSocial.rescore();}catch(e){}
  if(pushGo.length){var r=await client.from('rsvps').upsert(pushGo.map(function(id){return {user_id:uid,event_id:id,status:'going'};}),{onConflict:'user_id,event_id'});if(r.error)W.kkSBSyncErr=r.error.message;}
  for(var i=0;i<pushRt.length;i++){var k=pushRt[i],v=S.rt[k];try{var res=await saveReview({key:k,type:typeOf(k),name:v.n,stars:v.s,body:v.c,acc:v.acc});v.rid=res.id;}catch(e){}}
  if(pushRt.length){try{W.kkSocial.saveLocal();}catch(e){}}}
function typeOf(key){try{if(W.kkSocial&&W.kkSocial.typeOf)return W.kkSocial.typeOf(key);}catch(e){}return key.indexOf('food:')===0?'restaurant':key.indexOf('artist:')===0?'artist':key.indexOf('venue:')===0?'venue':'event';}
function setRsvp(id,on){if(!client||!user)return;var uid=user.id;
  var p=on?client.from('rsvps').upsert({user_id:uid,event_id:id,status:'going'},{onConflict:'user_id,event_id'}):client.from('rsvps').delete().eq('user_id',uid).eq('event_id',id);
  p.then(function(r){if(r.error)W.kkSBSyncErr=r.error.message;});}
async function saveReview(o){await need();if(!user)throw new Error('Please sign in first.');var uid=user.id;
  var st=Math.round(+o.stars);if(!(st>=1&&st<=5))throw new Error('Pick 1 to 5 stars.');
  var keep=(o.keep||[]).slice(0,4);var files=(o.files||[]).slice(0,Math.max(0,4-keep.length));var up=[];
  try{for(var i=0;i<files.length;i++){var blob=await shrink(files[i],1600);var path=uid+'/'+uuid()+'.jpg';
      var u=await client.storage.from(BUCKET).upload(path,blob,{contentType:'image/jpeg',upsert:false,cacheControl:'31536000'});if(u.error)throw u.error;up.push(path);}}
  catch(e){if(up.length)client.storage.from(BUCKET).remove(up);throw e;}
  var photo_paths=keep.concat(up);
  var ex=await client.from('reviews').select('id,photo_paths').eq('user_id',uid).eq('target_id',o.key).order('created_at',{ascending:false});
  if(ex.error){if(up.length)client.storage.from(BUCKET).remove(up);throw ex.error;}
  var row={user_id:uid,target_type:o.type||'event',target_id:o.key,target_name:String(o.name||'').slice(0,200),stars:st,body:(o.body||'').trim().slice(0,2000)||null,photo_paths:photo_paths,updated_at:new Date().toISOString()};
  var acc=o.acc||null;var row2=Object.assign({},row);if(acc)ACC.forEach(function(k){row2[k]=(acc[k]===true||acc[k]===false)?acc[k]:null;});
  var go=function(r){return ex.data.length?client.from('reviews').update(r).eq('id',ex.data[0].id).select('id,photo_paths').single():client.from('reviews').insert(r).select('id,photo_paths').single();};
  var res=await go(acc?row2:row);var accSkipped=false;
  if(res.error&&acc&&noCol(res.error)){accSkipped=true;res=await go(row);}
  if(res.error){if(up.length)client.storage.from(BUCKET).remove(up);throw res.error;}
  var dupes=ex.data.slice(1).map(function(r){return r.id;});if(dupes.length)client.from('reviews').delete().in('id',dupes).then(function(){});
  var old=[];ex.data.forEach(function(r){(r.photo_paths||[]).forEach(function(p){old.push(p);});});
  var drop=old.filter(function(p){return photo_paths.indexOf(p)<0&&String(p).indexOf(uid+'/')===0;});if(drop.length)client.storage.from(BUCKET).remove(drop).then(function(){});
  srvSet(o.key,uid,st);refreshSummarySoon();
  return {id:res.data.id,photo_paths:res.data.photo_paths||photo_paths,accSkipped:accSkipped};}
async function deleteReview(key){await need();if(!user)return;var uid=user.id;
  var ex=await client.from('reviews').select('id,photo_paths').eq('user_id',uid).eq('target_id',key);if(ex.error)throw ex.error;if(!ex.data.length)return;
  var r=await client.from('reviews').delete().eq('user_id',uid).eq('target_id',key);if(r.error)throw r.error;
  var ph=[];ex.data.forEach(function(x){(x.photo_paths||[]).forEach(function(p){if(String(p).indexOf(uid+'/')===0)ph.push(p);});});if(ph.length)await client.storage.from(BUCKET).remove(ph);
  srvSet(key,uid,0);refreshSummarySoon();}
async function reviewsFor(key){await need();
  var rows=await selReviews(function(cols){return client.from('reviews').select(cols).eq('target_id',key).order('updated_at',{ascending:false});});
  var ids=Array.from(new Set(rows.map(function(r){return r.user_id;})));var names={};
  if(ids.length){var p=await client.from('profiles').select('id,display_name').in('id',ids);if(!p.error)(p.data||[]).forEach(function(x){names[x.id]=x.display_name;});}
  var me=user&&user.id;
  return rows.map(function(r){return Object.assign({},r,{name:names[r.user_id]||'Member',mine:r.user_id===me,urls:(r.photo_paths||[]).map(photoUrl)});});}

/* ---- public aggregates: member stars + who's going + access summary ---- */
var SR=null;
function srvSet(key,uid,stars){if(!SR)return;SR.r[key]=SR.r[key]||{};if(stars)SR.r[key][uid]=stars;else delete SR.r[key][uid];}
async function loadPublic(){if(!client)return;
  try{var rv=await fetchAll(function(){return client.from('reviews').select('target_id,stars,user_id');});
    var rs=await fetchAll(function(){return client.from('rsvps').select('event_id,user_id').eq('status','going');});
    var R={},G={};rv.forEach(function(x){(R[x.target_id]=R[x.target_id]||{})[x.user_id]=x.stars;});rs.forEach(function(x){(G[x.event_id]=G[x.event_id]||[]).push(x.user_id);});
    SR={r:R,g:G};}catch(e){W.kkSBPubErr=String(e&&e.message||e);}
  await loadSummary();
  try{if(W.kkSocial&&W.kkSocial.setServer)W.kkSocial.setServer(SR);}catch(e){}}
async function loadSummary(){if(!client)return;
  try{var rows=await fetchAll(function(){return client.from('review_summary').select('*');});var m={};rows.forEach(function(r){m[r.target_id]=r;});SUM=m;W.kkSBSumErr=null;}
  catch(e){W.kkSBSumErr=String(e&&e.message||e);}
  accRefresh();}
var sumT=null;function refreshSummarySoon(){clearTimeout(sumT);sumT=setTimeout(function(){loadSummary().then(function(){try{W.kkSocial&&W.kkSocial.rescore();}catch(e){}});},1200);}
var VN={};
function slug(t){return String(t||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&/g,' and ').replace(/['\u2019]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,80);}
function venueKey(x){if(!x||!x.v)return null;var n=String(x.v).split(',')[0].trim();
  if(n.length<2||/^\d/.test(n)||/^(tba|tbd|various|online|virtual|multiple|see |location)/i.test(n))return null;var sl=slug(n);if(!sl)return null;
  var k='venue:'+sl+'--'+(x.r||'');if(!VN[k])VN[k]=n;return k;}
function venueName(k){return VN[k]||String(k||'').replace(/^venue:/,'').replace(/--.*$/,'').replace(/-/g,' ');}
function accTags(key){var r=SUM&&SUM[key];if(!r)return [];return ACC.filter(function(k){var p=ACC_SUM[k];return (+r[p+'_yes']||0)>(+r[p+'_no']||0);});}

/* ---- Access filter chips (Kids, Pets, Seniors, ADA) ---- */
var AF=new Set();
function accPass(x){if(!AF.size)return true;if(!x)return false;var t=accTags(x.id);var vk=venueKey(x);if(vk)t=t.concat(accTags(vk));var ok=true;AF.forEach(function(k){if(t.indexOf(k)<0)ok=false;});return ok;}
function chipsHtml(cls){return ACC.map(function(k){return '<button type="button" class="'+cls+'" data-kkacc="'+k+'" aria-pressed="'+AF.has(k)+'" title="'+ACC_LONG[k]+' (from member reviews of events and venues)">'+ACC_LAB[k]+'</button>';}).join('');}
function accInject(){try{
  var gr=document.getElementById('genreRow');
  if(gr&&!document.getElementById('kkAccRow')){var d=document.createElement('div');d.className=gr.className||'frow';d.id='kkAccRow';
    d.innerHTML='<span class="lbl">Access</span><div class="chips" id="kkAcc"></div>';gr.parentNode.insertBefore(d,gr.nextSibling);}
  var a=document.getElementById('kkAcc');if(a){var h=chipsHtml('chip');if(a.innerHTML!==h)a.innerHTML=h;}
  document.querySelectorAll('.frows').forEach(function(f){if(f.querySelector('.kk-accr'))return;if(!f.querySelector('[data-fc],[data-fg],[data-fe]'))return;
    f.insertAdjacentHTML('beforeend','<div class="frow2 kk-accr"><span class="flab">Access</span><div class="chips">'+chipsHtml('chip')+'</div></div>');});
  document.querySelectorAll('.sh-body').forEach(function(b){if(b.querySelector('.kk-accs'))return;if(!b.querySelector('[data-fc]'))return;
    b.insertAdjacentHTML('beforeend','<p class="sh-sec kk-accs">Access</p><div class="fchips kk-accs">'+chipsHtml('chip fchip')+'</div>');});
  document.querySelectorAll('[data-kkacc]').forEach(function(b){var on=AF.has(b.dataset.kkacc);if(b.getAttribute('aria-pressed')!==String(on))b.setAttribute('aria-pressed',on);});
}catch(e){W.kkAccErr=String(e&&e.stack||e);}}
function accRefresh(){accInject();if(AF.size){try{W.render();}catch(e){}}}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-kkacc]');if(!b)return;e.preventDefault();e.stopPropagation();
  var k=b.dataset.kkacc;if(AF.has(k))AF.delete(k);else AF.add(k);
  if(AF.size&&!SUM)toast(W.kkSBSumErr?'Access ratings are not available yet.':'Loading access ratings…');
  try{W.render();}catch(x){}try{if(typeof st!=='undefined'&&st.sheet&&typeof renderSheet==='function')renderSheet();}catch(x){}accInject();},true);
domReady.then(function(){
  try{if(typeof W.match==='function'){var _m=W.match;W.match=function(x){return _m.apply(this,arguments)&&accPass(x);};}}catch(e){}
  try{if(typeof W.render==='function'){var _r=W.render;W.render=function(){var r=_r.apply(this,arguments);accInject();return r;};}}catch(e){}
  accInject();var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(accInject,60);}).observe(document.body,{childList:true,subtree:true});});

/* ---- sync on sign-in ---- */
async function syncAll(){if(!user)return;var uid=user.id;var owner=ls.get(OWNER);var merge=!owner;
  if(owner&&owner!==uid){['kk-saved','kk-korner','kk-social'].forEach(ls.del);}
  var prow=null;try{prow=await pullPrefs(merge);}catch(e){W.kkSBSyncErr=String(e&&e.message||e);prefsPulled=true;}
  try{await pullSocial(merge,prow);}catch(e){W.kkSBSyncErr=String(e&&e.message||e);}
  try{await pullSaved(merge);}catch(e){W.kkSBSyncErr=String(e&&e.message||e);SV=SV||new Set(savedSet()||[]);}
  ls.set(OWNER,uid);if(merge)prefsChanged();
  try{W.render();}catch(e){}emit('synced');}

/* ---- suggestions ---- */
async function suggest(d){await need();if(!user)throw new Error('Please sign in first.');
  var det=Object.assign({},d);var r=await client.from('suggestions').insert({user_id:user.id,kind:d.kind==='food'?'food':'event',title:String(d.n||'').trim().slice(0,200),details:det});
  if(r.error)throw r.error;return true;}
async function pendingSuggestions(){await need();var r=await client.from('suggestions').select('id,user_id,kind,title,details,status,created_at').eq('status','pending').order('created_at',{ascending:true}).limit(500);if(r.error)throw r.error;return r.data||[];}
async function decideSuggestion(id,approve){await need();var r=await client.from('suggestions').update({status:approve?'approved':'rejected'}).eq('id',id).select('id');if(r.error)throw r.error;if(!r.data||!r.data.length)throw new Error('Not allowed.');return true;}


/* ---- group trips (tables from kubo-schema-trips.sql) ---- */
function noTable(e){var m=String(e&&(e.message||'')||'');return !!e&&(e.code==='42P01'||e.code==='PGRST205'||e.code==='PGRST202'||e.code==='PGRST200'||/relation .* does not exist|Could not find the (table|function)|schema cache/i.test(m));}
function tErr(e){if(noTable(e)){var x=new Error('Group trips aren\u2019t switched on yet.');x.code='TRIPS_MISSING';return x;}return e;}
async function tq(p){var r=await p;if(r.error)throw tErr(r.error);return r.data;}
async function needUser(){await need();if(!user)throw new Error('Please sign in first.');return user.id;}
async function myTrips(){var uid=await needUser();
  var rows=await tq(client.from('trip_members').select('trip_id,role,review_state,review_snooze_until,trips(id,name,region,city,start_date,end_date,owner_id,invite_token,share_token,updated_at)').eq('user_id',uid));
  rows=rows.filter(function(x){return x.trips;});var ids=rows.map(function(x){return x.trip_id;});var cnt={},mem={},sug={};
  if(ids.length){var its=await tq(client.from('trip_items').select('trip_id,kind,status').in('trip_id',ids));its.forEach(function(i){if(i.kind!=='note'&&i.status!=='rejected')cnt[i.trip_id]=(cnt[i.trip_id]||0)+1;if(i.kind!=='note'&&(i.status==='suggested'||i.status==='proposed'))sug[i.trip_id]=(sug[i.trip_id]||0)+1;});
    var ms=await tq(client.from('trip_members').select('trip_id').in('trip_id',ids));ms.forEach(function(m){mem[m.trip_id]=(mem[m.trip_id]||0)+1;});}
  return rows.map(function(x){return {trip:x.trips,role:x.role,review_state:x.review_state,review_snooze_until:x.review_snooze_until,count:cnt[x.trip_id]||0,sugg:sug[x.trip_id]||0,members:mem[x.trip_id]||1};})
    .sort(function(a,b){return String(b.trip.start_date).localeCompare(String(a.trip.start_date));});}
async function loadTrip(id){var uid=await needUser();
  var trip=await tq(client.from('trips').select('*').eq('id',id).maybeSingle());if(!trip)throw new Error('You\u2019re not on that trip, or it was deleted.');
  var items=await tq(client.from('trip_items').select('*').eq('trip_id',id).order('day_index',{ascending:true,nullsFirst:true}).order('sort').order('created_at'));
  var members=await tq(client.from('trip_members').select('user_id,role,joined_at,review_state,review_snooze_until').eq('trip_id',id).order('joined_at'));
  var names={};if(members.length){var p=await client.from('profiles').select('id,display_name').in('id',members.map(function(m){return m.user_id;}));if(!p.error)(p.data||[]).forEach(function(x){names[x.id]=x.display_name;});}
  members.forEach(function(m){m.name=names[m.user_id]||'Member';});var me=members.find(function(m){return m.user_id===uid;});
  return {trip:trip,items:items,members:members,me:me||null,role:me?me.role:null};}
async function createTrip(o){await needUser();var id=uuid();
  await tq(client.from('trips').insert({id:id,name:String(o.name).slice(0,120),region:o.r||null,city:o.a||null,start_date:o.start,end_date:o.end}));return id;}
async function deleteTrip(id){await needUser();await tq(client.from('trips').delete().eq('id',id));return true;}
async function addTripItem(tid,o){await needUser();var id=uuid();var row=Object.assign({id:id,trip_id:tid,data:{},sort:Date.now()%2000000000},o);await tq(client.from('trip_items').insert(row));return id;}
async function updateTripItem(id,patch){await needUser();await tq(client.from('trip_items').update(patch).eq('id',id));return true;}
async function decideTripItem(id,decision){await needUser();var r=await client.rpc('decide_trip_item',{item:id,decision:decision});
  if(r.error&&noTable(r.error)){await tq(client.from('trip_items').update({status:decision}).eq('id',id));return true;}if(r.error)throw tErr(r.error);return true;}
async function removeTripItem(id){await needUser();var d=await tq(client.from('trip_items').delete().eq('id',id).select('id'));if(!d||!d.length)throw new Error('Only the trip owner can remove that.');return true;}
async function setTripNote(tid,day,text,rowId){await needUser();
  if(rowId){if(text){await tq(client.from('trip_items').update({data:{text:text}}).eq('id',rowId));return rowId;}await tq(client.from('trip_items').delete().eq('id',rowId));return null;}
  if(!text)return null;return addTripItem(tid,{kind:'note',day_index:day,data:{text:text}});}
async function leaveTrip(tid){var uid=await needUser();await tq(client.from('trip_members').delete().eq('trip_id',tid).eq('user_id',uid));return true;}
async function removeMember(tid,uid){await needUser();await tq(client.from('trip_members').delete().eq('trip_id',tid).eq('user_id',uid));return true;}
async function rpc(n,a){await need();return tq(client.rpc(n,a||{}));}
var rotateInvite=function(tid){return rpc('rotate_invite',{tid:tid});},disableInvite=function(tid){return rpc('disable_invite',{tid:tid});};
var rotateShare=function(tid){return rpc('rotate_share',{tid:tid});},disableShare=function(tid){return rpc('disable_share',{tid:tid});};
var joinTrip=function(token){return rpc('join_trip',{token:token});},getSharedTrip=function(token){return rpc('get_shared_trip',{token:token});};
function setReviewState(tid,state,until){return rpc('set_trip_review_state',{tid:tid,state:state,until:until||null});}
async function pastTripEventIds(tids){if(!tids.length)return [];var rows=await tq(client.from('trip_items').select('ref_id').in('trip_id',tids).eq('kind','event').eq('status','approved'));return rows.map(function(r){return r.ref_id;});}
function watchTrip(tid,cb){if(!client)return null;try{var ch=client.channel('trip-'+tid+'-'+uuid().slice(0,6))
  .on('postgres_changes',{event:'*',schema:'public',table:'trip_items',filter:'trip_id=eq.'+tid},function(){cb();})
  .on('postgres_changes',{event:'*',schema:'public',table:'trips',filter:'id=eq.'+tid},function(){cb();}).subscribe();
  return {stop:function(){try{client.removeChannel(ch);}catch(e){}}};}catch(e){return null;}}
async function migrateTrips(list){var n=0;for(var k=0;k<list.length;k++){var tr=list[k];if(!tr||!tr.name||!tr.start||!tr.end)continue;
    var end=tr.end;var span=Math.round((new Date(tr.end+'T12:00:00')-new Date(tr.start+'T12:00:00'))/864e5);if(span>29||span<0)continue;
    var id=await createTrip({name:tr.name,r:tr.r,a:tr.a,start:tr.start,end:end});
    var di=function(d){return Math.round((new Date(d+'T12:00:00')-new Date(tr.start+'T12:00:00'))/864e5);};var rows=[];
    (tr.items||[]).forEach(function(it,ix){var d=it.d?di(it.d):null;if(d!=null&&(d<0||d>29))d=null;
      if(it.k==='ev')rows.push({id:uuid(),trip_id:id,kind:'event',day_index:d,ref_id:it.id,data:{name:it.name||'',t:it.t||'',v:it.v||''},sort:ix});
      else if(it.k==='pl')rows.push({id:uuid(),trip_id:id,kind:'place',day_index:d,ref_id:it.pid,data:{name:it.name||'',type:it.type||'',city:it.city||''},sort:ix});});
    Object.keys(tr.notes||{}).forEach(function(d){var x=di(d);if(tr.notes[d]&&x>=0&&x<=29)rows.push({id:uuid(),trip_id:id,kind:'note',day_index:x,data:{text:tr.notes[d]},sort:0});});
    if(rows.length)await tq(client.from('trip_items').insert(rows));n++;}
  return n;}
/* ---- KUBO's Korner storage (kubo_reviews) in the shape the Korner script expects ---- */
var assets={upload:async function(blob){await need();if(!user)throw new Error('Please sign in.');var path=user.id+'/kubo/'+uuid()+'.jpg';
  var r=await client.storage.from(BUCKET).upload(path,blob,{contentType:blob.type||'image/jpeg',upsert:false,cacheControl:'31536000'});if(r.error)throw r.error;return {url:photoUrl(path),path:path};}};
function kdoc(col,id){var bad={get:function(){return Promise.reject(new Error('Not available on kubo.today'));},set:function(){return Promise.reject(new Error('Not available on kubo.today'));},delete:function(){return Promise.reject(new Error('Not available'));}};
  if(col!=='places'||String(id).indexOf('korner-')!==0)return bad;var c=String(id).slice(7);
  var rowsOf=function(){return fetchAll(function(){return client.from('kubo_reviews').select('id,country,city,category,name,score,body,stay_notes,photo_paths,data,published,updated_at').eq('country',c);});};
  return {get:async function(){await need();var rows=await rowsOf();var items=[],stay={};
      rows.forEach(function(r){if(r.category===STAY){if(r.stay_notes)stay[r.name]=r.stay_notes;return;}
        var it=Object.assign({},r.data||{});if(!it.id)it.id=r.id;if(it.name==null)it.name=r.name;if(it.city==null)it.city=r.city||'';if(it.type==null)it.type=r.category||'restaurant';
        if(it.overall==null&&r.score!=null)it.overall=+r.score;if(!it.photos)it.photos=(r.photo_paths||[]).map(photoUrl);if(!it.scores)it.scores={};items.push(it);});
      return {exists:rows.length>0,data:function(){return {items:items,stay:stay};}};},
    set:async function(obj){await need();if(!admin)throw new Error('Only KUBO can edit these reviews.');var rows=await rowsOf();var now=new Date().toISOString();
      var byItem={},byStay={};rows.forEach(function(r){if(r.category===STAY)byStay[r.name]=r;else byItem[(r.data&&r.data.id)||r.id]=r;});
      var items=Array.isArray(obj.items)?obj.items:[];var seen={};
      for(var i=0;i<items.length;i++){var it=items[i];seen[it.id]=1;var sc=+it.overall;
        var row={country:c,city:it.city||null,category:it.type||null,name:String(it.name||'(untitled)').slice(0,200),score:isNaN(sc)?null:Math.max(0,Math.min(10,Math.round(sc*10)/10)),
          body:[it.verdict,it.notes].filter(Boolean).join('\n\n')||null,photo_paths:(it.photos||[]).slice(0,20),data:it,published:true,updated_at:now};
        var ex=byItem[it.id];var r;
        if(ex){if(JSON.stringify(ex.data||{})===JSON.stringify(it))continue;r=await client.from('kubo_reviews').update(row).eq('id',ex.id);}else r=await client.from('kubo_reviews').insert(row);
        if(r.error)throw r.error;}
      var gone=Object.keys(byItem).filter(function(k){return !seen[k];}).map(function(k){return byItem[k].id;});
      if(gone.length){var d=await client.from('kubo_reviews').delete().in('id',gone);if(d.error)throw d.error;}
      var stay=obj.stay||{};
      for(var city in stay){var ns=stay[city];var exs=byStay[city];var r2;
        if(exs){if(exs.stay_notes===ns)continue;r2=await client.from('kubo_reviews').update({stay_notes:ns,updated_at:now}).eq('id',exs.id);}
        else r2=await client.from('kubo_reviews').insert({country:c,category:STAY,name:city,stay_notes:ns,published:true});
        if(r2.error)throw r2.error;}
      var sg=Object.keys(byStay).filter(function(k){return !(k in stay);}).map(function(k){return byStay[k].id;});
      if(sg.length){var d2=await client.from('kubo_reviews').delete().in('id',sg);if(d2.error)throw d2.error;}
      return true;}};}
function kornerDB(){if(!client)return null;return {collection:function(c){return {doc:function(id){return kdoc(c,id);}};},doc:function(p){var a=String(p).split('/');return kdoc(a[0],a.slice(1).join('/'));}};}

W.kkSB={ready:ready,available:function(){return !failed;},failed:function(){return failed;},hasToken:hasToken,client:function(){return client;},
  uid:function(){return user?user.id:null;},profile:function(){return profObj();},hasProfileExtras:function(){return MYP;},user:function(){return user;},isAdmin:async function(){await ready;return admin;},isAdminNow:function(){return admin;},
  on:function(f){subs.push(f);if(authDone){try{f('init');}catch(e){}}},
  signUp:signUp,uploadAvatar:uploadAvatar,removeAvatar:removeAvatar,avatarUrl:avatarUrl,cropSquare:cropSquare,signIn:signIn,magic:magic,signOut:signOut,updateProfile:updateProfile,members:members,
  syncSaved:syncSaved,prefsChanged:prefsChanged,socialChanged:prefsChanged,setRsvp:setRsvp,
  saveReview:saveReview,deleteReview:deleteReview,reviewsFor:reviewsFor,photoUrl:photoUrl,
  accTags:accTags,venueKey:venueKey,venueName:venueName,ACC:ACC,ACC_LAB:ACC_LAB,ACC_LONG:ACC_LONG,summary:function(){return SUM;},server:function(){return SR;},loadPublic:loadPublic,
  myTrips:myTrips,loadTrip:loadTrip,createTrip:createTrip,deleteTrip:deleteTrip,addTripItem:addTripItem,updateTripItem:updateTripItem,decideTripItem:decideTripItem,removeTripItem:removeTripItem,setTripNote:setTripNote,leaveTrip:leaveTrip,removeMember:removeMember,rotateInvite:rotateInvite,disableInvite:disableInvite,rotateShare:rotateShare,disableShare:disableShare,joinTrip:joinTrip,getSharedTrip:getSharedTrip,setReviewState:setReviewState,pastTripEventIds:pastTripEventIds,watchTrip:watchTrip,migrateTrips:migrateTrips,slug:slug,uuidv4:uuid,
  suggest:suggest,pendingSuggestions:pendingSuggestions,decideSuggestion:decideSuggestion,kornerDB:kornerDB,assets:assets,downloads:DL,toast:toast};
})();
