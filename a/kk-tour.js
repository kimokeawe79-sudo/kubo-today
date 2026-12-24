/* KUBO tour: an optional, step-by-step walk through the live site. Loaded on demand by a/kk-tour-boot.js.
   Texts: a/kk-tour-en.json es it ja de pt nl fr zh th vi id ca af zu mi fj sm to
   (kk-tour-en.json kk-tour-es.json kk-tour-it.json kk-tour-ja.json kk-tour-de.json kk-tour-pt.json kk-tour-nl.json
   kk-tour-fr.json kk-tour-zh.json kk-tour-th.json kk-tour-vi.json kk-tour-id.json kk-tour-ca.json kk-tour-af.json
   kk-tour-zu.json kk-tour-mi.json kk-tour-fj.json kk-tour-sm.json kk-tour-to.json)
   The tour opens the site's own panels to show them and closes them again. It never saves, sends or picks anything. */
(function () {
  'use strict';
  if (window.kkTour) return;
  var d = document, w = window, RUN = 'kk-tour-run', DONE = 'kk-tour-done', X = {}, host, root, el = {}, st = null, tick = 0, seq = 0, lastRect = '', opener;

  /* ---------- the site's own controls ---------- */
  function shown(e) { if (!e) return false; var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; }
  function $(s) { var a = d.querySelectorAll(s); for (var i = 0; i < a.length; i++) if (shown(a[i])) return a[i]; return null; }
  function click(s) { var e = typeof s === 'string' ? $(s) : s; if (e) e.click(); return !!e; }
  function phone() { return !!$('.kk-tab[data-kkt="0"]'); }
  function on(s) { var e = d.querySelector(s); return !!e && e.getAttribute('aria-pressed') === 'true'; }
  var opened = {}, card = null;
  function theCard() {
    if (card && card.isConnected && shown(card)) return card;
    var a = d.querySelectorAll('#list article.kk-card'), i;
    for (i = 0; i < a.length && i < 12; i++) if (shown(a[i]) && a[i].querySelector('a.kk-pill,a.kk-btn.pri') && a[i].querySelector('a.buy,[data-kkaff=ticketmaster]')) return (card = a[i]);
    return (card = shown(a[0]) ? a[0] : null);
  }
  function openCard() { var c = theCard(); if (c && phone() && !c.classList.contains('kk-open')) { c.click(); opened.card = 1; } return c; }
  function part(m) {
    return { on: function () {
      var c = openCard(); if (!c) return;
      var b = c.querySelector('[data-kkm="' + m + '"]');
      if (b && b.getAttribute('aria-expanded') !== 'true') { b.click(); }
    }, off: function () { var c = theCard(), b = c && c.querySelector('[data-kkm][aria-expanded="true"]'); if (b) b.click(); shutCard(); } };
  }
  function shutCard() { if (opened.card && card && card.classList.contains('kk-open')) card.click(); opened.card = 0; }
  function events() {   /* back to the plain list of events */
    ['.kk-eats', '.kk-stays', '#savedBtn', '#roundBtn'].forEach(function (s) { if (on(s)) d.querySelector(s).click(); });
    var t = d.querySelector('.kk-tab[data-kkt="0"]'); if (phone() && t && !t.hasAttribute('aria-current')) t.click();
  }
  function toggle(s, tab) { return { on: function () { if (on(s)) return; events(); if (!(tab && click('.kk-tab[data-kkt="' + tab + '"]'))) { var e = d.querySelector(s); if (e) e.click(); } }, off: events }; }
  function korner(mode) {
    return { often: 1, kind: 'k', on: function () {
      if (!$('#kk-korner')) click('.kz-tab,[data-kzopen="1"]');
      var c = $('#kk-korner .kz-chip[data-kz="mode"][data-v="' + mode + '"]'); if (c && c.getAttribute('aria-pressed') !== 'true') c.click();
    }, off: function () { for (var i = 0; i < 4 && $('#kk-korner'); i++) click('#kk-korner [data-kz="back"]'); } };
  }
  function shut(box, x) { return function () { if ($(box)) click(x); }; }
  var S = {
    base: { on: function () {}, off: function () {} },
    region: { on: function () { if (!$('.kk-sheetbg')) click('.kk-regpill'); }, off: shut('.kk-sheetbg', '.kk-sheetbg .kk-sh-x') },
    lang: { on: function () { if (!$('.kz-lpop')) click('#kkLangPill'); }, off: shut('.kz-lpop', '#kkLangPill') },
    filters: { on: function () {
      if (phone()) { if (!$('.kk-fopen')) click('.kk-fbtn'); }
      else { var f = $('#kkFold'); if (f && f.getAttribute('aria-expanded') !== 'true') { f.click(); opened.fold = 1; } }
    }, off: function () { if ($('.kk-fopen')) click('.kk-fopen .kk-sh-x'); if (opened.fold) { var f = $('#kkFold'); if (f && f.getAttribute('aria-expanded') === 'true') f.click(); opened.fold = 0; } } },
    open: { on: openCard, off: shutCard },
    rides: part('rides'), food: part('food'), cal: part('cal'), more: part('more'),
    saved: toggle('#savedBtn', 3), round: toggle('#roundBtn', 1), eats: toggle('.kk-eats'), stays: toggle('.kk-stays'),
    kreviews: korner('reviews'), kstay: korner('stay'), kgo: korner('go'), ktrip: korner('trip'),
    mine: { on: function () { if (!$('.kq-modal .kq-card')) click(phone() ? '.kk-tab[data-kkt="4"]' : '.kq-tool'); }, off: function () { if ($('.kq-modal .kq-card')) click('.kq-modal .kq-x'); events(); } },
    movies: { on: function () { if (!$('.kk-mvc')) click('.kk-movies'); }, off: shut('.kk-mvc', '.kk-mvc .kk-evx') }
  };
  function inCard(s) { return function () { var c = theCard(); if (!c) return null; if (!s) return c; var a = c.querySelectorAll(s); for (var i = 0; i < a.length; i++) if (shown(a[i])) return a[i]; return null; }; }
  function panel() { var c = theCard(), b = c && c.querySelector('[data-kkm][aria-expanded="true"]'), p = b && Array.prototype.filter.call(c.querySelectorAll('.kk-pop'), shown)[0]; return p ? [b.parentElement, p] : null; }
  function room(m) { return function () { return $('#kk-korner .kz-chip[data-kz="mode"][data-v="' + m + '"][aria-pressed="true"]') ? $('#kk-korner') : null; }; }
  function up(s, box) { return function () { var e = $(s); return e && (e.closest(box) || e); }; }
  function par(s, n) { return function () { var e = $(s); for (var i = 0; e && i < (n || 1); i++) e = e.parentElement; return e; }; }
  function span() { var a = arguments; return function () { var r = []; for (var i = 0; i < a.length; i++) { var e = typeof a[i] === 'function' ? a[i]() : $(a[i]); if (e) r.push(e); } return r.length ? r : null; }; }
  function kq(s) { return function () { var e = $('.kq-modal ' + s); if (!e) return null; while (e.parentElement && !e.parentElement.classList.contains('kq-card') && e.parentElement.offsetHeight < 420) e = e.parentElement; return e; }; }
  function row(s) { return function () { return Array.prototype.filter.call(d.querySelectorAll(s), shown); }; }

  /* id, scene, target, page ('/explore/', '/hi/', 'home') */
  var STEPS = [
    ['welcome', 'base', null], ['region', 'base', '.kk-regpill'], ['regions', 'region', '.kk-sheetbg .kk-sheet'], ['lang', 'lang', '.kz-lpop'],
    ['look', 'base', '.kk-theme'], ['view', 'base', '[data-kkview]'], ['menu', 'base', function () { return phone() ? par('.kk-tab')() : par('#savedBtn')(); }],
    0,
    ['search', 'base', up('#q', 'label')], ['scope', 'base', par('[data-kksc=here]')], ['picks', 'base', '#picks'],
    ['quick', 'base', function () { return row('[data-kkq]')().slice(0, 9).length ? row('[data-kkq]')() : row('[data-w=today],[data-w=weekend],[data-w=week]')(); }],
    ['date', 'base', par('.kk-dateinp')], ['filters', 'filters', row('[data-c],[data-g]')], ['entry', 'filters', '#entry'], ['group', 'filters', '#group'],
    ['areas', 'filters', function () { var r = row('.chip[data-a]')(); return r.length ? r : $('#groupArea'); }], ['access', 'filters', row('[data-kkacc]')], ['family', 'base', '.kk-fam-tab'], ['adult', 'base', '.kk-adult'],
    0,
    ['card', 'base', inCard()], ['tickets', 'base', inCard('a.kk-pill,button.kk-pill,.kk-btn.pri')], ['save', 'base', inCard('.kk-save')], ['open', 'open', inCard()],
    ['rides', 'rides', panel], ['food', 'food', panel], ['cal', 'cal', panel], ['more', 'more', panel],
    0,
    ['saved', 'saved', function () { return $('.kk-tab[data-kkt="3"]') || $('#savedBtn'); }], ['round', 'round', up('#copyRound', '#round,section,.round')], ['copy', 'round', '#copyRound'],
    0,
    ['eats', 'eats', span(par('#kk-ereg'), par('#kk-earea'))], ['etypes', 'eats', row('[data-kkety]')], ['eplace', 'eats', up('#list .kk-frow,.kk-frow,.kk-ecard', '.kk-frow,.kk-ecard')],
    ['stays', 'stays', row('[data-kkhsa],[data-kkhty],[data-kkham]')], ['splace', 'stays', span('.kk-frow,[data-kkstay]', '[data-kkbook]')], ['compare', 'stays', up('[data-kkcmp]', 'label')], ['layout', 'stays', '.kk-sview,.kk-eview'],
    0,
    ['kreviews', 'kreviews', room('reviews')], ['air', 'kreviews', '#kk-korner .kk-airbtn'], ['kstay', 'kstay', room('stay')], ['kgo', 'kgo', room('go')], ['ktrip', 'ktrip', room('trip')],
    0,
    ['mine', 'mine', kq('[data-ks=vis]')], ['been', 'mine', kq('.ks-sec,.ks-past,[data-kkairform]')], ['home', 'mine', span('#kqHome', '[data-kqreg]')], ['fav', 'mine', row('.kq-modal [data-kqg]')], ['pickcal', 'mine', up('.kq-modal [data-kqcal]', '.kq-sec')],
    ['account', 'base', '.kk-avatar'], ['suggest', function () { return phone() ? 'region' : 'base'; }, '.kk-sheet [data-kkmenu=".kx-sug"],[data-kksuggest]'],
    0,
    ['explore', 'base', '.kk-xpl-b'], ['globe', 'base', '#kk-xpl-globe', '/explore/'], ['list', 'base', '#kk-xpl-list', '/explore/'], ['movies', 'movies', '.kk-mvc', '/hi/'], ['end', 'base', null, 'home']
  ];
  var ch = 0, FLOW = [], FIRST = [];
  STEPS.forEach(function (s) { if (!s) { ch++; return; } if (FIRST[ch] == null) FIRST[ch] = FLOW.length; FLOW.push({ id: s[0], scene: s[1], sel: s[2], page: s[3], ch: ch }); });

  /* ---------- drawing (inside a shadow root, so site styles and scripts leave it alone) ---------- */
  var CSS = ':host{all:initial}*{box-sizing:border-box;margin:0}' +
    '.r{position:fixed;inset:0;z-index:1;font:16px/1.5 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--f);--b:#fff;--f:#17171a;--m:#5c5c66;--l:#e3e1dc;--s:#f4f2ee;--a:#c8242c;-webkit-text-size-adjust:100%}' +
    '.r.dk{--b:#1b1c20;--f:#f5f3ef;--m:#b0aeb8;--l:#34353c;--s:#26272d;--a:#ff5a5f}.r.mini{pointer-events:none}' +
    '.h{position:absolute;left:0;top:0;border-radius:14px;box-shadow:0 0 0 2px var(--a),0 0 0 200vmax rgba(8,8,12,.62);transition:transform .26s ease,width .26s ease,height .26s ease}' +
    '.h.no{box-shadow:0 0 0 200vmax rgba(8,8,12,.62)}.mini .h,.mini .c{display:none}' +
    '.c{position:absolute;background:var(--b);border:1px solid var(--l);border-radius:18px;box-shadow:0 12px 40px rgba(0,0,0,.35);padding:16px 18px 12px;width:min(400px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain;outline:0}' +
    '.c.in{animation:i .2s ease}@keyframes i{from{opacity:0}}' +
    '.t{display:flex;align-items:center;gap:10px;color:var(--m);font-size:13px;line-height:1.3;padding-right:36px;min-height:24px}.t b{font-weight:600}' +
    '.x{position:absolute;right:8px;top:8px;width:40px;height:40px;border:0;border-radius:50%;background:none;color:var(--m);cursor:pointer;font:24px/1 system-ui}' +
    '.p{height:3px;border-radius:3px;background:var(--l);margin:8px 0 12px;overflow:hidden}.p i{display:block;height:100%;background:var(--a);transform-origin:0 0;transition:transform .26s ease}' +
    'h2{font-size:20px;line-height:1.25;font-weight:700;letter-spacing:-.01em;margin:0 0 6px;overflow-wrap:anywhere}p{color:var(--f);overflow-wrap:anywhere}' +
    '.b{display:flex;gap:8px;margin-top:14px}button{font:600 15px/1.2 Inter,system-ui,-apple-system,sans-serif;color:var(--f);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
    '.b button,.go{min-height:46px;padding:10px 16px;border-radius:12px;border:1px solid var(--l);background:var(--s)}.b .n,.go.n{flex:1;background:var(--a);border-color:var(--a);color:#fff}.dk .b .n,.dk .go.n{color:#17171a}.b button[disabled]{opacity:.4;cursor:default}.b .n[aria-busy=true]{opacity:.6}' +
    '.k{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 14px;margin-top:4px}.k button,.q{border:0;background:none;color:var(--m);font-size:14px;font-weight:500;min-height:44px;padding:6px 0;text-decoration:underline;text-underline-offset:3px}' +
    '.go{width:100%;margin-top:10px}.o{list-style:none;padding:0;margin:14px 0 4px;border-top:1px solid var(--l)}.o button{display:flex;width:100%;gap:12px;align-items:center;text-align:left;min-height:48px;padding:8px 2px;border:0;border-bottom:1px solid var(--l);background:none;font-weight:500}.o span{flex:1}.o i{font-style:normal;color:var(--m);font-size:13px}.o b{width:1.4em;color:var(--a)}.q{display:block;width:100%}' +
    'button:focus-visible{outline:3px solid var(--a);outline-offset:2px}.c:focus{outline:0}' +
    '.z{display:none;position:absolute;left:50%;transform:translateX(-50%);bottom:calc(88px + env(safe-area-inset-bottom));pointer-events:auto;background:var(--b);border:1px solid var(--l);border-radius:999px;box-shadow:0 8px 28px rgba(0,0,0,.4);max-width:calc(100vw - 24px);white-space:nowrap}.mini .z{display:flex}.z button{border:0;background:none;min-height:48px;padding:8px 6px 8px 20px}.z .zx{width:44px;padding:0 8px 0 0;font:22px/1 system-ui;color:var(--m)}' +
    '@media(min-width:700px){.z{bottom:24px}}@media(prefers-reduced-motion:reduce){.h,.p i{transition:none}.c.in{animation:none}}';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function build() {
    if (host) return;
    host = d.createElement('div'); host.id = 'kk-tour'; host.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none';
    root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + CSS + '</style><div class="r"><div class="h no"></div><div class="c" role="dialog" aria-modal="true" aria-labelledby="t" tabindex="-1"></div><div class="z"><button type="button" data-a="cont"></button><button type="button" class="zx" data-a="exit">×</button></div></div>';
    el.r = root.querySelector('.r'); el.h = root.querySelector('.h'); el.c = root.querySelector('.c'); el.z = root.querySelector('.z');
    el.r.addEventListener('click', act);
    ['click', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend'].forEach(function (n) { host.addEventListener(n, function (e) { e.stopPropagation(); }, { passive: true }); });
    d.body.appendChild(host);
    w.addEventListener('resize', place); w.addEventListener('scroll', follow, true); w.addEventListener('keydown', keys, true);
  }
  function mode(m) { el.r.className = 'r' + (d.documentElement.getAttribute('data-theme') === 'light' ? '' : ' dk') + (m ? ' ' + m : ''); host.style.pointerEvents = m === 'mini' ? 'none' : 'auto'; }
  function keep(m) { try { sessionStorage.setItem(RUN, JSON.stringify({ i: st.i, m: m, home: st.home })); } catch (e) {} }
  function done() { try { return JSON.parse(localStorage.getItem(DONE)) || {}; } catch (e) { return {}; } }
  function note(o) { try { localStorage.setItem(DONE, JSON.stringify(o)); } catch (e) {} }
  function show(html) { el.c.innerHTML = html; el.c.classList.remove('in'); void el.c.offsetWidth; el.c.classList.add('in'); el.c.scrollTop = 0; }

  function start() { if (!st) st = { i: 0, scene: null, home: /\/explore\/$/.test(location.pathname) ? new URL('../', location.href).pathname : location.pathname + location.hash }; }
  function menu() {
    return w.kkTourText(w.kkTourLang()).then(function (t) {
      X = t; opener = d.activeElement; build(); start(); leave(); st.sel = null; mode(''); clearInterval(tick);
      var s = done(), h = '<button class="x" data-a="exit" aria-label="' + esc(X.leave) + '">×</button><h2 id="t" style="padding-right:36px">' + esc(X.menu) + '</h2><p>' + esc(X.intro) + '</p>';
      if (s.i > 0 && s.i < FLOW.length - 1) h += '<button class="go n" data-a="to" data-i="' + s.i + '">' + esc(X.resume) + '</button><button class="go" data-a="to" data-i="0">' + esc(X.start) + '</button>';
      else h += '<button class="go n" data-a="to" data-i="0">' + esc(X.start) + '</button>';
      h += '<ol class="o">' + X.parts.map(function (p, k) { var n = (FIRST[k + 1] == null ? FLOW.length : FIRST[k + 1]) - FIRST[k]; return '<li><button data-a="to" data-i="' + FIRST[k] + '"><b aria-hidden="true">' + ((s.c || []).indexOf(k) >= 0 ? '✓' : k + 1) + '</b><span>' + esc(p) + '</span><i>' + n + '</i></button></li>'; }).join('') + '</ol><button class="q" data-a="exit">' + esc(X.notnow) + '</button>';
      show(h); hole(null); dock(null); el.c.focus({ preventScroll: true });
    });
  }

  function leave() { side.splice(0).forEach(function (a) { a[0].scrollLeft = a[1]; }); if (st && st.scene) { try { S[st.scene].off(); } catch (e) {} st.scene = null; } }
  function onPage(p) { if (!p) return !/\/explore\/$/.test(location.pathname); if (p === 'home') return location.pathname === st.home.split('#')[0]; return location.pathname.slice(-p.length) === p; }
  function root0() { var b = d.querySelector('script[src*="kk-tour-boot"]').src; return new URL('../', b).pathname; }
  function to(i) {
    i = Math.max(0, Math.min(FLOW.length - 1, i)); var f = FLOW[i], my = ++seq; st.i = i;
    if (!onPage(f.page)) { leave(); keep('run'); busy(); location.href = f.page && f.page !== 'home' ? root0() + f.page.slice(1) : st.home; return; }
    keep('run'); var s = done(), c = s.c || []; s.i = i; if ((i === FLOW.length - 1 || FLOW[i + 1].ch !== f.ch) && c.indexOf(f.ch) < 0) c.push(f.ch); s.c = c; note(s);
    var sc = typeof f.scene === 'function' ? f.scene() : f.scene;
    if (st.scene !== sc) { if (!(st.scene && S[sc].kind && S[st.scene].kind === S[sc].kind)) leave(); st.scene = sc; }
    if (sc === 'base' && st.first !== false) { events(); st.first = false; }
    var t0 = performance.now(), slow = false, asked = -1e9; mode(''); clearInterval(tick);
    (function look() {
      if (my !== seq) return;
      var age = performance.now() - t0, t;
      if (age - asked > (S[sc].often ? 90 : 1500)) { asked = age; try { S[sc].on(); } catch (e) {} }
      t = target(f);
      if (f.sel && !t && age < (sc === 'eats' || sc === 'stays' || f.page ? 9000 : 3000)) { if (!slow && age > 120) { slow = true; busy(); } setTimeout(look, 60); return; }
      draw(f, t);
    })();
  }
  function busy() { var n = root && root.querySelector('.n'); if (n) { n.setAttribute('aria-busy', 'true'); n.textContent = X.wait; } }
  function target(f) { var t = !f.sel ? null : typeof f.sel === 'function' ? f.sel() : $(f.sel); if (!t || (t.length === 0 && !t.tagName)) return null; return t.tagName ? [t] : [].slice.call(t); }
  function draw(f, t) {
    var x = X.steps[f.id], i = st.i, last = i === FLOW.length - 1;
    show('<button class="x" data-a="exit" aria-label="' + esc(X.leave) + '">×</button><div class="t"><b>' + esc(X.parts[f.ch]) + '</b><span>' + (i + 1) + ' / ' + FLOW.length + '</span></div><div class="p"><i style="transform:scaleX(' + (i + 1) / FLOW.length + ')"></i></div>' +
      '<div aria-live="polite"><h2 id="t">' + esc(x[0]) + '</h2><p>' + esc(x[1]).replace('{tour}', esc(w.kkTourLabel())) + '</p></div>' +
      '<div class="b"><button data-a="back"' + (i ? '' : ' disabled') + '>' + esc(X.back) + '</button><button class="n" data-a="' + (last ? 'exit' : 'next') + '">' + esc(last ? X.finish : X.next) + '</button></div>' +
      '<div class="k"><button data-a="menu">' + esc(X.all) + '</button>' + (last ? '' : '<button data-a="mini">' + esc(X.try) + '</button><button data-a="exit">' + esc(X.leave) + '</button>') + '</div>');
    st.sel = t; if (t) bring(t); place(); el.c.focus({ preventScroll: true });
    tick = setInterval(function () { if (!st || !st.sel) return; if (!st.sel[0].isConnected) { var n = target(FLOW[st.i]); if (n) st.sel = n; } follow(); }, 300);
  }

  /* ---------- placing the light and the card ---------- */
  function rect(t) {
    var a = 1e9, b = 1e9, c = -1e9, e = -1e9;
    t.forEach(function (n) { var r = n.getBoundingClientRect(); if (!r.width) return; a = Math.min(a, r.left); b = Math.min(b, r.top); c = Math.max(c, r.right); e = Math.max(e, r.bottom); });
    return c < a ? null : { l: a, t: b, r: c, b: e };
  }
  function scroller(n) { for (n = n.parentElement; n && n !== d.body && n !== d.documentElement; n = n.parentElement) { var o = getComputedStyle(n).overflowY; if ((o === 'auto' || o === 'scroll') && n.scrollHeight > n.clientHeight + 4) return n; } return null; }
  var side = [];
  function sideways(n) { for (n = n.parentElement; n && n !== d.body; n = n.parentElement) { var o = getComputedStyle(n).overflowX; if ((o === 'auto' || o === 'scroll') && n.scrollWidth > n.clientWidth + 4) return n; } return null; }
  function pinned(n) { for (; n && n !== d.body; n = n.parentElement) if (getComputedStyle(n).position === 'fixed') return true; return false; }
  function bring(t) {
    var r = rect(t); if (!r) return; var box = scroller(t[0]), H = innerHeight, top = 0, room, s = sideways(t[0]);
    if (s && t.length === 1) { var a = s.getBoundingClientRect(); if (r.l < a.left || r.r > a.right - 8) { side.push([s, s.scrollLeft]); s.scrollLeft += (r.l + r.r) / 2 - (a.left + a.right) / 2; } }
    if (!box && pinned(t[0])) return;
    if (box) { var q = box.getBoundingClientRect(); top = Math.max(0, q.top); }
    room = innerWidth < 700 ? H - el.c.offsetHeight - 24 - top : H - top;
    var want = top + Math.max(box ? 56 : 14, (room - (r.b - r.t)) / 2), dy = r.t - want;
    if (box) box.scrollTop += dy; else w.scrollTo({ top: scrollY + dy, behavior: 'instant' });
  }
  function hole(r) {
    var h = el.h.style;
    if (!r) { el.h.className = 'h no'; h.width = h.height = '0'; h.transform = 'translate(' + innerWidth / 2 + 'px,' + innerHeight / 2 + 'px)'; return; }
    var p = 6, l = Math.max(3, r.l - p), t = Math.max(3, r.t - p), x = Math.min(innerWidth - 3, r.r + p), y = Math.min(innerHeight - 3, r.b + p);
    el.h.className = 'h'; h.width = Math.max(0, x - l) + 'px'; h.height = Math.max(0, y - t) + 'px'; h.transform = 'translate(' + l + 'px,' + t + 'px)';
  }
  function dock(r) {
    var c = el.c, W = innerWidth, H = innerHeight, cw = c.offsetWidth, chh = c.offsetHeight, x, y, g = 16;
    if (!r) { x = (W - cw) / 2; y = Math.max(12, (H - chh) / 2); }
    else if (W < 700) { x = (W - cw) / 2; y = r.b > H - chh - 12 && r.t > H * .45 ? 12 : H - chh - 12; }
    else {
      var cx = Math.max(12, Math.min(W - cw - 12, r.l)), cy = Math.max(12, Math.min(H - chh - 12, r.t));
      if (r.b + g + chh < H - 8) { x = cx; y = r.b + g; } else if (r.t - g - chh > 8) { x = cx; y = r.t - g - chh; }
      else if (r.r + g + cw < W - 8) { x = r.r + g; y = cy; } else if (r.l - g - cw > 8) { x = r.l - g - cw; y = cy; } else { x = W - cw - 20; y = H - chh - 20; }
    }
    c.style.left = Math.round(x) + 'px'; c.style.top = Math.round(y) + 'px';
  }
  function place() { if (!st || !el.c || el.r.classList.contains('mini')) return; var r = st.sel && rect(st.sel); if (r && (r.b < 0 || r.t > innerHeight)) r = null; lastRect = JSON.stringify(r); hole(r); dock(r); }
  var raf = 0;
  function follow(e) { if (e && e.target === el.c) return; if (raf || !st || !st.sel) return; raf = requestAnimationFrame(function () { raf = 0; if (st && st.sel && JSON.stringify(rect(st.sel)) !== lastRect) place(); }); }

  /* ---------- controls ---------- */
  function mini() { seq++; clearInterval(tick); st.sel = null; keep('mini'); build(); mode('mini'); el.z.firstChild.textContent = X.cont + ' · ' + (st.i + 1) + '/' + FLOW.length; el.z.lastChild.setAttribute('aria-label', X.leave); }
  function cont() { w.kkTourText(w.kkTourLang()).then(function (t) { X = t; tidy(); to(st.i); }); }
  function tidy() { for (var k in S) if (k !== 'base') try { S[k].off(); } catch (e) {} st.scene = null; st.first = true; }   /* the visitor may have left anything open */
  function exit() {
    seq++; clearInterval(tick); if (!el.r.classList.contains('mini')) leave();
    if (st.i === FLOW.length - 1) { var s = done(); s.i = 0; note(s); }
    try { sessionStorage.removeItem(RUN); } catch (e) {}
    w.removeEventListener('resize', place); w.removeEventListener('scroll', follow, true); w.removeEventListener('keydown', keys, true);
    host.remove(); host = null; st = null; card = null; opened = {};
    if (/[?&]tour\b/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
    var b = $('[data-kktour]'); if (b) b.focus({ preventScroll: true });
  }
  function act(e) {
    var b = e.target.closest('[data-a]'); if (!b || b.disabled) return; var a = b.getAttribute('data-a');
    if (a === 'next') { if (b.getAttribute('aria-busy') !== 'true') to(st.i + 1); } else if (a === 'back') to(st.i - 1); else if (a === 'to') { st.first = true; to(+b.getAttribute('data-i')); } else if (a === 'menu') { seq++; menu(); } else if (a === 'mini') mini(); else if (a === 'cont') cont(); else if (a === 'exit') exit();
  }
  function keys(e) {
    if (!st || el.r.classList.contains('mini')) return; var k = e.key, go = root.querySelector('[data-a=next]');
    if (k === 'Escape') exit(); else if (k === 'ArrowRight' && go) act({ target: go }); else if (k === 'ArrowLeft' && go && st.i) to(st.i - 1);
    else if (k === 'Tab') { var a = [].slice.call(el.c.querySelectorAll('button:not([disabled])')), n = a.indexOf(root.activeElement) + (e.shiftKey ? -1 : 1); (a[n] || a[n < 0 ? a.length - 1 : 0]).focus(); }
    else { if (k !== 'Enter' && k !== ' ') return; e.stopPropagation(); return; }
    e.preventDefault(); e.stopImmediatePropagation();
  }
  function resume() {
    var r = null; try { r = JSON.parse(sessionStorage.getItem(RUN)); } catch (e) {} if (!r || !FLOW[r.i]) return;
    w.kkTourText(w.kkTourLang()).then(function (t) { X = t; build(); st = { i: r.i, scene: null, home: r.home || root0() }; if (r.m === 'mini') mini(); else to(r.i); });
  }
  w.kkTour = { menu: menu, resume: resume, steps: FLOW, at: function () { return st && { i: st.i, id: FLOW[st.i].id, hit: !!st.sel }; }, to: function (i) { to(i); } };
})();
