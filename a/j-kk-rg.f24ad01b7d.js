/* KK-RG runtime: loads more region event files on demand (region switch, adult country view, saved view, admin tools, share links).
   Initial region data is written synchronously by the boot script; this file only adds regions later, then prep()+render() once. */
(function(){var g=window.__kkRG;if(!g||g.rt)return;g.rt=1;
var US=g.US,ALL=Object.keys(g.M.f),pend={},tm=0,waitN=0;
var LT={en:'Loading events…',es:'Cargando eventos…',it:'Caricamento eventi…',ja:'イベントを読み込み中…',de:'Veranstaltungen werden geladen…',pt:'A carregar eventos…',nl:'Evenementen laden…',fr:'Chargement des événements…',zh:'正在載入活動…'};
function busy(on){var d=document.documentElement;waitN=Math.max(0,waitN+(on?1:-1));if(waitN){d.classList.add('kk-rg-wait');var l=(typeof st==='object'&&st.lang)||'en';d.style.setProperty('--kk-rg-msg',JSON.stringify(LT[l]||LT.en));}else d.classList.remove('kk-rg-wait');}
function take(r){var T=window.__kkEVT||{};if(T[r]==null)return false;var a=[];try{a=JSON.parse(T[r]);}catch(e){}delete T[r];try{FEED[r]=a;}catch(e){}g.loaded[r]=1;return true;}
function load(r){if(g.loaded[r]||!g.M.f[r])return Promise.resolve();if(pend[r])return pend[r];
 pend[r]=new Promise(function(res){var s=document.createElement('script');s.src=g.base+((g.M.l&&g.M.l[r])||g.M.f[r]);/*KK-PERF:rg-lite*/s.async=true;s.onload=function(){res(1)};s.onerror=function(){res(0)};document.head.appendChild(s);})
  .then(function(ok){if(!take(r)){delete pend[r];return;}});
 return pend[r];}
function flush(){if(tm)return;tm=setTimeout(function(){tm=0;try{prep();window.EV=EV;}catch(e){}try{render();}catch(e){}try{document.dispatchEvent(new CustomEvent('kk-rg-loaded',{detail:Object.keys(g.loaded)}));}catch(e){}},0);}
function need(list,quiet){var miss=[];(list||[]).forEach(function(r){if(r&&g.M.f[r]&&!g.loaded[r]&&miss.indexOf(r)<0)miss.push(r);});
 if(!miss.length)return Promise.resolve(false);if(!quiet)busy(true);
 return Promise.all(miss.map(load)).then(function(){if(!quiet)busy(false);flush();return true;},function(){if(!quiet)busy(false);return false;});}
function regOfId(id){id=String(id||'');var x=g.M.x&&g.M.x[id];if(x)return x;var p=id.split('-')[0];return g.M.f[p]?p:null;}
function savedRegs(){var o=[];try{SAVED.forEach(function(id){var r=regOfId(id);if(r&&o.indexOf(r)<0)o.push(r);});}catch(e){}return o;}
function isAdmin(){try{return !!(window.kkCanEdit||(window.kkSB&&kkSB.isAdminNow&&kkSB.isAdminNow()));}catch(e){return false;}}
function want(){var o=[];if(typeof st!=='object')return o;
 if(st.r==='adult')o=o.concat(st.country==='us'?US:[st.country]);else o.push(st.r);
 if(st.saved)o=o.concat(savedRegs());if(st.adultReg)o.push(st.adultReg);return o;}
var k0=null,pick=0;document.addEventListener('click',function(e){try{if(e.target.closest&&e.target.closest('[data-r],[data-pickreg],[data-country],[data-reg]'))pick=Date.now();}catch(x){}},true);
/* live counts for regions that are not loaded yet: date-level histogram from the build (exact once the region loads) */
function dayIdx(){var t=new Date();return Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5);}
function hcount(r,kind){var h=g.M.h[r];if(!h)return 0;var a=h[kind]||(kind==='a'?h.n:null)||[],d=dayIdx(),n=0,v2=g.M.hv===2,day=0;for(var i=0;i<a.length;i+=2){day=v2?day+a[i]:a[i];if(day>=d)n+=a[i+1];}return n;}
g.count=hcount;
g.fillCounts=function(c,kind){ALL.forEach(function(r){if(!g.loaded[r]){var n=hcount(r,kind||'n');if(n)c[r]=n;else delete c[r];}});return c;};
g.adultN=function(k,n){var rs=k==='us'?US:[k];if(rs.every(function(r){return g.loaded[r];}))return n;var t=0;rs.forEach(function(r){t+=g.loaded[r]?0:hcount(r,'x');});
 try{t+=EV.filter(function(x){return rs.indexOf(x.r)>=0&&g.loaded[x.r]&&isAdult(x)&&countryOf(x)===k&&/^(Live Music|Nightlife)$/.test(x.c)&&!expired(x);}).length;}catch(e){}return t;};
function loadScript(src){return new Promise(function(res){if(!src){res(0);return;}var s=document.createElement('script');s.src=src;s.async=true;s.onload=function(){res(1)};s.onerror=function(){res(0)};document.head.appendChild(s);});}
var gP=null,sP=null;
function loadGuides(){if(window.kkGuides)return Promise.resolve(true);if(gP)return gP;var el=document.getElementById('kk-guides-lazy');if(!el)return Promise.resolve(false);
 gP=loadScript(el.getAttribute('data-src')).then(function(){return loadScript(el.getAttribute('data-js'));}).then(function(){try{if(typeof jgApp==='function')jgApp();}catch(e){}try{if(typeof musApp==='function')musApp();}catch(e){}try{if(typeof tonightApp==='function')tonightApp();}catch(e){}var ok=!!window.kkGuides;if(!ok)gP=null;try{document.dispatchEvent(new CustomEvent('kk-guides-ready',{detail:{ok:ok}}));}catch(e){}return ok;});return gP;}
function loadStay(){if(window.__kkSTAYREC)return Promise.resolve(true);if(sP)return sP;var el=document.getElementById('kk-stayrec-lazy');if(!el)return Promise.resolve(false);
 sP=loadScript(el.getAttribute('data-src')).then(function(){var ok=!!window.__kkSTAYREC;if(!ok)sP=null;try{document.dispatchEvent(new CustomEvent('kk-stay-ready',{detail:{ok:ok}}));}catch(e){}return ok;});return sP;}
function loadHeavy(){return Promise.all([loadGuides(),loadStay()]);}
g.loadGuides=loadGuides;g.loadStay=loadStay;g.heavy=loadHeavy;
g.listReady=function(){return new Promise(function(res){var done=false;function finish(){if(done)return;done=true;var n=0;function tick(){n++;if(n>=3)setTimeout(res,50);else if(typeof requestAnimationFrame==='function')requestAnimationFrame(tick);else setTimeout(tick,16);}tick();}try{if(window.__kkList&&__kkList.pending&&__kkList.flush)__kkList.flush();}catch(e){}if(!window.__kkList||!__kkList.pending){finish();return;}document.addEventListener('kk-list-ready',finish,{once:true});setTimeout(finish,12000);});};
g.need=need;g.load=load;g.regOfId=regOfId;
g.all=function(){return need(ALL,true).then(function(){return Promise.all([loadHeavy(),g.listReady(),new Promise(function(res){setTimeout(res,30);})]);});};
g.ready=function(){return need(want(),true).then(function(){return Promise.all([loadHeavy(),g.listReady()]);});};
document.addEventListener('click',function(e){try{if(e.__kkEatsDone)return;/*KK-UXFIX:rg-guides*/var t=e.target.closest&&e.target.closest('#kkFoodBtn,[data-kkfood],[data-kkfoodreg],[data-jgeat],[data-kkmyk],.kk-eats,#jgApp,.kk-stays,[data-kzopen="stay"],[data-kkstay]');if(!t)return;
 var needS=t.matches&&(t.matches('.kk-stays,[data-kzopen="stay"],[data-kkstay]')||t.closest('[data-kkstays],.kk-stays'));
 if((needS&&window.__kkSTAYREC)||(!needS&&window.kkGuides))return;
 e.stopPropagation();e.preventDefault();
 (needS?loadStay():loadGuides()).then(function(ok){if(ok)try{t.click();}catch(x){}});}catch(x){}},true);
try{var _r=render;render=function(){var w=want();if(isAdmin())w=w.concat(ALL);need(w);
  try{if(typeof st==='object'&&g.M.f[st.r]&&st.r!==k0){k0=st.r;if(Date.now()-pick<3000)localStorage.setItem('kk-region',st.r);}}catch(e){}
  return _r.apply(this,arguments);};}catch(e){}
/* state may already point at a region the boot did not load (e.g. Korner home set after boot) */
setTimeout(function(){var w=want();if(isAdmin())w=w.concat(ALL);need(w);},0);
/* after first paint: saved-event regions (badge counts) and, for share links, everything */
function idle(f){(window.requestIdleCallback||function(c){return setTimeout(c,1200);})(f,{timeout:4000});}
window.addEventListener('load',function(){idle(function(){var w=savedRegs();if(/^#s-/.test(location.hash))w=ALL;if(isAdmin())w=ALL;need(w,true);});});
/* CF geo hint for the next visit (no layout change now): /cdn-cgi/trace -> loc=XX */
try{if(/^https:$/.test(location.protocol)&&!localStorage.getItem('kk-geo')&&window.fetch){idle(function(){fetch('/cdn-cgi/trace',{cache:'no-store'}).then(function(r){return r.ok?r.text():'';}).then(function(t){var m=/(?:^|\n)loc=([A-Z]{2})/.exec(t||'');if(!m)return;var r=g.geoMap[m[1]]||'';localStorage.setItem('kk-geo',r||('?'+m[1]));}).catch(function(){});});}}catch(e){}

setTimeout(function(){try{var n=document.querySelectorAll('#list article.ev').length;var hits=(window.EV&&typeof match==='function')?EV.filter(match).length:0;if(hits&&n<hits&&!(window.__kkList&&__kkList.pending)&&typeof renderList==='function')renderList();}catch(e){};},0);
function hookStay(){try{if(window.kkSetStays&&!window.kkSetStays._kkHeavy){var _s=window.kkSetStays;var w=function(){var a=arguments,self=this;if(window.__kkSTAYREC)return _s.apply(self,a);return loadStay().then(function(){try{return _s.apply(self,a);}catch(e){}});};w._kkHeavy=1;window.kkSetStays=w;}}catch(e){}}
hookStay();setTimeout(hookStay,0);try{window.addEventListener('load',hookStay);}catch(e){}
function hookEats(){try{if(window.kkSetEats&&!window.kkSetEats._kkHeavy){var _s=window.kkSetEats;var w=function(){var a=arguments,self=this;if(window.kkGuides)return _s.apply(self,a);return loadGuides().then(function(){try{return _s.apply(self,a);}catch(e){}});};w._kkHeavy=1;window.kkSetEats=w;}}catch(e){}}
hookEats();setTimeout(hookEats,0);try{window.addEventListener('load',hookEats);}catch(e){}
/* After a reload, compare selections live in localStorage. Load stay rec early so Stays/compare can restore without a 1.25 MB parse on first click (perfcheck does not set kk-compare, so first-load usable stays low). */
try{if(localStorage.getItem('kk-compare'))loadStay();}catch(e){}
})();
