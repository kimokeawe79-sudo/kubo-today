/*KK-THREE*/
(function(){
  "use strict";
  var FLAG_KEY='kk-flag-ab-booking';
  var VAR_KEY='kk-ab-booking';
  var QUEUE_KEY='kk-ab-queue';
  var EXP='booking-layout';
  var W=window;

  /* ---------- fake clock already hooked in nowIn; expose a single setter ---------- */
  W.kkSetNow=function(v){
    try{
      if(v==null||v===''||v===false){W.kkClockMs=null;}
      else if(typeof v==='number'){W.kkClockMs=v;}
      else{W.kkClockMs=+new Date(v);}
      if(typeof nowCache==='object'&&nowCache){for(var k in nowCache)delete nowCache[k];}
      if(typeof refreshOcc==='function')refreshOcc();
      if(typeof render==='function'){try{render();}catch(e){}}
    }catch(e){}
    return W.kkClockMs;
  };
  try{if(typeof expired==='function')W.expired=expired;}catch(e){}
  try{if(typeof refreshOcc==='function')W.refreshOcc=refreshOcc;}catch(e){}

  /* Ended events stay in EV/FEED forever. Public surfaces should already use expired(). */
  W.kkEventLive=function(x){try{return !(typeof expired==='function'&&expired(x));}catch(e){return true;}};

  /* ---------- feature flag + variant ---------- */
  function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  function flagOn(){
    if(W.KK_AB_BOOKING===false)return false;
    try{
      var q=new URLSearchParams(location.search).get('kk_ab');
      if(q==='off')return false;
    }catch(e){}
    var f=lsGet(FLAG_KEY);
    if(f==='0'||f==='off'||f==='false')return false;
    return true;
  }
  function assigned(){
    if(!flagOn())return 'A';
    try{
      var q=new URLSearchParams(location.search).get('kk_ab');
      if(q==='A'||q==='B'){lsSet(VAR_KEY,q);return q;}
      if(q==='off')return 'A';
    }catch(e){}
    var v=lsGet(VAR_KEY);
    if(v==='A'||v==='B')return v;
    v=(Math.random()<0.5)?'A':'B';
    lsSet(VAR_KEY,v);
    return v;
  }

  /* ---------- logging: supabase anon insert, silent fail, local queue ---------- */
  function sbClient(){
    try{if(W.kkSB&&typeof kkSB.client==='function')return kkSB.client();}catch(e){}
    return null;
  }
  function enqueue(row){
    try{
      var q=JSON.parse(lsGet(QUEUE_KEY)||'[]');
      if(!Array.isArray(q))q=[];
      q.push(row);
      if(q.length>200)q=q.slice(-200);
      lsSet(QUEUE_KEY,JSON.stringify(q));
    }catch(e){}
  }
  function takeQueue(){
    try{
      var q=JSON.parse(lsGet(QUEUE_KEY)||'[]');
      lsSet(QUEUE_KEY,'[]');
      return Array.isArray(q)?q:[];
    }catch(e){return [];}
  }
  function sendRows(rows){
    if(!rows||!rows.length)return Promise.resolve(true);
    var c=sbClient();
    if(c){
      return c.from('kubo_ab_events').insert(rows).then(function(res){
        if(res&&res.error)throw res.error;
        return true;
      }).catch(function(){enqueue({_batch:rows});return false;});
    }
    enqueue({_batch:rows});
    return Promise.resolve(false);
  }
  function flush(){
    var q=takeQueue();
    var rows=[];
    q.forEach(function(item){
      if(item&&item._batch)rows=rows.concat(item._batch);
      else if(item)rows.push(item);
    });
    if(!rows.length)return Promise.resolve(true);
    return sendRows(rows).then(function(ok){return ok;}).catch(function(){enqueue({_batch:rows});return false;});
  }
  function log(eventType, extra){
    if(!flagOn())return;
    var row={
      experiment:EXP,
      variant:assigned(),
      event_type:eventType,
      hotel_id:(extra&&extra.hotel_id)||null,
      provider:(extra&&extra.provider)||null,
      region:(extra&&extra.region)||null
    };
    try{W.kkAbBook._last=row;}catch(e){}
    sendRows([row]);
  }

  /* ---------- variant B renderer (max 3 visible provider links) ---------- */
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]);});}
  function aHdefault(a){
    return '<a class="kk-affb" data-kkaff="'+esc(a.id)+'" href="'+esc(a.href)+'" target="_blank" rel="'+esc(a.rel||'noopener')+'">'+esc(a.label)+'</a>';
  }
  function stripB(S, aH){
    aH=aH||aHdefault;
    var pri=S&&S.pri?S.pri:[];
    var rest=(S&&S.flat?S.flat:[]).filter(function(a){return pri.indexOf(a)<0;});
    var top=pri.slice(0,3);
    var html='<div class="kk-ab-book">';
    html+='<button type="button" class="kk-affb kk-ab-primary" data-kkab-book aria-expanded="false">Book</button>';
    html+='<div class="kk-ab-drop" hidden role="menu">';
    html+=top.map(aH).join('');
    if(rest.length){
      html+='<button type="button" class="kk-affb kk-affmore" data-kkaffmore aria-expanded="false">More ('+rest.length+')</button><span class="kk-affx" hidden></span>';
    }
    html+='</div></div>';
    return html;
  }

  /* patch hook used by the in-page stripH wrapper */
  W.kkAbBook={
    experiment:EXP,
    flagOn:flagOn,
    variant:assigned,
    setVariant:function(v){if(v==='A'||v==='B')lsSet(VAR_KEY,v);return assigned();},
    setFlag:function(on){lsSet(FLAG_KEY,on?'1':'0');},
    stripB:stripB,
    log:log,
    flush:flush,
    _last:null
  };

  /* CSS */
  var css='.kk-ab-book{position:relative;display:inline-flex;flex-wrap:wrap;gap:6px;align-items:center}'+
    '.kk-ab-drop{position:absolute;z-index:40;top:100%;left:0;margin-top:4px;min-width:180px;background:var(--surface,#16161c);color:var(--fg,#f5f5f7);border:1px solid var(--line,#2a2a33);border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px;box-shadow:0 8px 24px rgba(0,0,0,.28)}'+
    '.kk-ab-drop[hidden]{display:none!important}'+
    '.kk-ab-drop a.kk-affb{display:block}'+
    '#kk-ab-ov{position:fixed;inset:0;z-index:85;background:rgba(0,0,0,.55);display:flex;align-items:flex-start;justify-content:center;padding:24px 14px 40px;overflow:auto}'+
    '#kk-ab-ov .kk-ab-c{width:min(720px,100%);margin:auto;background:var(--surface,#16161c);color:var(--fg,#f5f5f7);border:1px solid var(--line,#2a2a33);border-radius:16px;padding:16px 16px 20px}'+
    '#kk-ab-ov table{width:100%;border-collapse:collapse;font-size:13px}#kk-ab-ov th,#kk-ab-ov td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--line,#2a2a33)}'+
    '#kk-ab-btn{margin-left:8px}';
  try{
    var st=document.createElement('style');st.id='kk-three-css';st.textContent=css;
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}

  /* impressions + clicks + book toggle */
  var seenImp={};
  function hotelIdFrom(el){
    try{
      var h=el.closest('[data-kkstay],[data-kkstay-ref],.kz-hc,.kk-fwrap,.kk-staycard,.kk-aff');
      if(!h)return null;
      var id=h.getAttribute('data-kkstay')||h.getAttribute('data-kkstay-ref');
      if(!id){
        var inner=h.querySelector('[data-kkstay],[data-kkstay-ref]');
        if(inner)id=inner.getAttribute('data-kkstay')||inner.getAttribute('data-kkstay-ref');
      }
      if(!id){
        var host=h.closest('.kk-fwrap,.kk-staycard,.kz-hc')||h.parentElement;
        if(host){
          var inner2=host.querySelector('[data-kkstay],[data-kkstay-ref],.kz-hn');
          if(inner2)id=inner2.getAttribute('data-kkstay')||inner2.getAttribute('data-kkstay-ref')||inner2.textContent;
        }
      }
      if(!id)id=((h.querySelector('.kz-hn')||{}).textContent||null);
      return id||null;
    }catch(e){return null;}
  }
  function regionOf(){
    try{if(W.st&&st.r)return st.r;}catch(e){}
    try{return document.documentElement.dataset.region||null;}catch(e2){return null;}
  }
  function markImpressions(root){
    if(!flagOn())return;
    var R=root||document;
    var nodes=R.querySelectorAll?R.querySelectorAll('.kk-aff[data-kkaffk="ho"]'):[];
    nodes.forEach(function(d){
      var hid=hotelIdFrom(d);
      var key=(hid||'?')+'|'+assigned();
      if(seenImp[key])return;
      seenImp[key]=1;
      log('impression',{hotel_id:hid,region:regionOf()});
    });
  }
  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest?e.target.closest('[data-kkab-book],.kk-aff[data-kkaffk="ho"] a[data-kkaff],.kk-aff[data-kkaffk="ho"] a[data-kkbook]'):null;
    if(!t)return;
    if(t.hasAttribute('data-kkab-book')){
      var drop=t.parentElement&&t.parentElement.querySelector('.kk-ab-drop');
      if(drop){
        var open=drop.hasAttribute('hidden');
        if(open)drop.removeAttribute('hidden');else drop.setAttribute('hidden','');
        t.setAttribute('aria-expanded',open?'true':'false');
      }
      e.preventDefault();
      return;
    }
    if(!flagOn())return;
    var aff=t.closest('.kk-aff');
    log('click',{hotel_id:hotelIdFrom(aff||t),provider:t.getAttribute('data-kkaff')||t.getAttribute('data-kkbook')||null,region:regionOf()});
  },true);

  var obs=null;
  function armObserver(){
    if(obs||!document.body)return;
    try{
      obs=new MutationObserver(function(){markImpressions(document);syncAdminBtn();});
      obs.observe(document.body,{childList:true,subtree:true});
      markImpressions(document);
    }catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',armObserver);
  else armObserver();
  setTimeout(function(){flush();},4000);
  setInterval(function(){flush();},30000);

  /* ---------- admin results view ---------- */
  function isAdm(){
    try{if(W.kkSB&&typeof kkSB.isAdminNow==='function'&&kkSB.isAdminNow())return true;}catch(e){}
    try{if(W.kkCanEdit)return true;}catch(e2){}
    return false;
  }
  function erf(x){
    var s=(x<0?-1:1);x=Math.abs(x);
    var a1=0.254829592,a2=-0.284496736,a3=1.421413741,a4=-1.453152027,a5=1.061405429,p=0.3275911;
    var t=1/(1+p*x);var y=1-((((a5*t+a4)*t+a3)*t+a2)*t+a1)*t*Math.exp(-x*x);
    return s*y;
  }
  function zP(z){return 1-Math.abs(erf(Math.abs(z)/Math.SQRT2));} /* two-tailed approx via 1-erf? wait: two-tailed p = erfc(|z|/sqrt(2)) */
  function twoTailed(z){return Math.max(0,Math.min(1,1-erf(Math.abs(z)/Math.SQRT2)));}
  function summarize(rows){
    var acc={A:{imp:0,clk:0},B:{imp:0,clk:0}};
    (rows||[]).forEach(function(r){
      var v=r.variant==='B'?'B':'A';
      if(r.event_type==='impression')acc[v].imp++;
      if(r.event_type==='click')acc[v].clk++;
    });
    function ctr(v){return acc[v].imp?acc[v].clk/acc[v].imp:0;}
    var pA=ctr('A'),pB=ctr('B');
    var nA=acc.A.imp,nB=acc.B.imp,cA=acc.A.clk,cB=acc.B.clk;
    var p=(cA+cB)/Math.max(1,nA+nB);
    var se=Math.sqrt(p*(1-p)*(1/Math.max(1,nA)+1/Math.max(1,nB)));
    var z=se?((pB-pA)/se):0;
    var pval=(nA>=20&&nB>=20)?twoTailed(z):null;
    return {acc:acc,ctrA:pA,ctrB:pB,z:z,p:pval,n:rows.length};
  }
  function tableHtml(sum, src){
    var a=sum.acc.A,b=sum.acc.B;
    var pct=function(x){return (x*100).toFixed(2)+'%';};
    var sig=sum.p==null?'Need at least 20 impressions per variant for a significance test.':
      (sum.p<0.05?'Statistically significant at p < 0.05 (two-proportion z-test).':'Not significant at p < 0.05 (two-proportion z-test).');
    return '<p class="kk-ab-src">Source: '+esc(src)+'</p>'+
      '<table><thead><tr><th>Variant</th><th>Impressions</th><th>Clicks</th><th>CTR</th></tr></thead><tbody>'+
      '<tr><td>A (3 buttons + More)</td><td>'+a.imp+'</td><td>'+a.clk+'</td><td>'+pct(sum.ctrA)+'</td></tr>'+
      '<tr><td>B (Book dropdown)</td><td>'+b.imp+'</td><td>'+b.clk+'</td><td>'+pct(sum.ctrB)+'</td></tr>'+
      '</tbody></table>'+
      '<p>z = '+sum.z.toFixed(3)+(sum.p==null?'':'; p ≈ '+sum.p.toFixed(4))+'. '+esc(sig)+'</p>'+
      '<p>Flag is '+(flagOn()?'on':'off')+'. This visitor is variant '+esc(assigned())+'.</p>';
  }
  function closeAb(){var o=document.getElementById('kk-ab-ov');if(o)o.remove();}
  function openAb(){
    if(!isAdm())return;
    closeAb();
    var ov=document.createElement('div');ov.id='kk-ab-ov';
    ov.innerHTML='<div class="kk-ab-c" role="dialog" aria-labelledby="kk-ab-h"><div style="display:flex;justify-content:space-between;gap:12px;align-items:center"><h2 id="kk-ab-h" style="margin:0;font-size:18px">Booking button A/B</h2><button type="button" class="kk-affb" data-kkab-close>Close</button></div><div id="kk-ab-body"><p>Loading…</p></div></div>';
    document.body.appendChild(ov);
    ov.addEventListener('click',function(e){if(e.target===ov||e.target.closest('[data-kkab-close]'))closeAb();});
    var body=ov.querySelector('#kk-ab-body');
    var c=sbClient();
    var fallback=function(msg){
      var q=[];
      try{q=JSON.parse(lsGet(QUEUE_KEY)||'[]');if(!Array.isArray(q))q=[];}catch(e){q=[];}
      var rows=[];
      q.forEach(function(item){if(item&&item._batch)rows=rows.concat(item._batch);else if(item)rows.push(item);});
      body.innerHTML=(msg?'<p>'+esc(msg)+'</p>':'')+tableHtml(summarize(rows),'local queue only (table missing or unreadable). Inserts fail silently until sql/ab-events.sql is applied.');
    };
    if(!c){fallback('No Supabase client.');return;}
    var q;
    try{q=c.from('kubo_ab_events').select('experiment,variant,event_type,hotel_id,provider,region,created_at').eq('experiment',EXP).order('created_at',{ascending:false}).limit(5000);}
    catch(e){fallback('Could not read kubo_ab_events. Showing the local queue.');return;}
    var timed=new Promise(function(_,rej){setTimeout(function(){rej(new Error('timeout'));},2500);});
    Promise.race([Promise.resolve(q),timed])
      .then(function(res){
        if(res&&res.error)throw res.error;
        var rows=(res&&res.data)||res||[];
        if(!Array.isArray(rows))rows=[];
        body.innerHTML=tableHtml(summarize(rows),'kubo_ab_events (latest 5,000 rows)');
      })
      .catch(function(){fallback('Could not read kubo_ab_events. Showing the local queue.');});
  }
  function syncAdminBtn(){
    var id='kk-ab-btn';
    var existing=document.getElementById(id);
    if(!isAdm()){if(existing)existing.remove();return;}
    if(existing)return;
    var btn=document.createElement('button');
    btn.id=id;btn.type='button';btn.className='chip';btn.textContent='Booking A/B';
    btn.addEventListener('click',function(e){e.preventDefault();openAb();});
    var host=document.querySelector('#kk-visits-btn, [data-kk-visits], .kk-vis-open');
    if(host&&host.parentElement)host.parentElement.insertBefore(btn,host.nextSibling);
    else{
      var hdr=document.querySelector('header,.kubo-h1,.filters')||document.body;
      hdr.appendChild(btn);
    }
  }
  W.kkAbBook.openResults=openAb;
  W.kkAbBook.summarize=summarize;
  setTimeout(syncAdminBtn,800);
})();
