/* KUBO UI 2 helpers: event photos on cards, tidy addresses, compact filters,
   live theme following the device setting. Works on top of the existing app
   and re-applies whenever the list re-renders. */
(function () {
  'use strict';
  var H = document.documentElement;

  /* follow the device light/dark setting live, unless the visitor picked one */
  try {
    var mq = window.matchMedia && matchMedia('(prefers-color-scheme: light)');
    if (mq && mq.addEventListener) mq.addEventListener('change', function (e) {
      var saved = null; try { saved = localStorage.getItem('kk-theme'); } catch (x) {}
      if (saved === 'light' || saved === 'dark') return;
      var th = e.matches ? 'light' : 'dark';
      H.setAttribute('data-theme', th); H.style.colorScheme = th;
    });
  } catch (e) {}

  /* bigger image for photo slots */
  function big(src) {
    try {
      var u = new URL(src);
      if (/(^|\.)imgix\.net$/.test(u.hostname)) {
        u.searchParams.set('w', '800'); u.searchParams.set('h', '500'); u.searchParams.set('fit', 'crop');
        u.searchParams.set('auto', 'format,compress'); return u.href;
      }
      /* smaller copy: resized to 640px wide WebP (addPhoto falls back to the original on error) */
      if (u.protocol === 'https:' && !/(^|\.)(wsrv\.nl|images\.weserv\.nl)$/.test(u.hostname) && !/\.svg$/i.test(u.pathname))
        return 'https://wsrv.nl/?url=' + encodeURIComponent(u.href) + '&w=640&we&output=webp&q=78';
    } catch (e) {}
    return src;
  }

  var BAD = {}; /* photos that failed or were too small: never retry them */
  function addPhoto(slot, src) {
    if (!slot || !src || BAD[src] || slot.querySelector('img.u-ph')) return;
    var img = document.createElement('img');
    img.className = 'u-ph'; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.onload = function () {
      if (img.naturalWidth < 120) { BAD[src] = 1; img.remove(); return; } /* tiny = icon/logo */
      img.classList.add('u-on'); slot.classList.add('u-has-photo');
    };
    img.onerror = function () {
      if (/^https:\/\/wsrv\.nl\//.test(img.src)) {   /* resized copy failed: use the original photo */
        try { var o = new URL(img.src).searchParams.get('url'); if (o) { img.src = o; return; } } catch (x) {}
      }
      if (/^https:\/\/cdn-images\.dzcdn\.net\//.test(img.src)) {   /* Deezer: try its other image server once */
        img.src = img.src.replace('https://cdn-images.dzcdn.net/', 'https://e-cdns-images.dzcdn.net/'); return;
      }
      BAD[src] = 1; img.remove();
    };
    img.src = src;
    slot.insertBefore(img, slot.firstChild);
    if (img.complete && img.naturalWidth >= 120) { img.classList.add('u-on'); slot.classList.add('u-has-photo'); } /* cached: show at once */
  }

  var US = /,\s*(United States( of America)?|USA)\b\.?/g;
  function tidyText(el) {
    if (!el || el.dataset.uTidy) return;
    el.dataset.uTidy = '1';
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      if (US.test(n.nodeValue)) { US.lastIndex = 0; n.nodeValue = n.nodeValue.replace(US, ''); }
      US.lastIndex = 0;
    }
  }

  function enhance(card) {
    if (card.dataset.uDone) return;
    card.dataset.uDone = '1';
    var t = card.querySelector(':scope > .thumb img[src]');
    if (t) {
      var src = big(t.getAttribute('src'));
      addPhoto(card.querySelector(':scope > .kk-art'), src);
      addPhoto(card.querySelector(':scope > .kk-th'), t.getAttribute('src'));
    }
    card.querySelectorAll('.kk-meta2 span, .kk-sub, .meta').forEach(tidyText);
  }

  /* KUBO Picks: look the event up by id and use its photo */
  var IMG = null;
  function imgFor(id) {
    if (!IMG) {
      try { if (typeof EV === 'undefined' || !EV.length) return null; } catch (e) { return null; }
      IMG = {}; EV.forEach(function (e) { if (e && e.img) IMG[e.id] = e.img; });
    }
    return IMG[id] || null;
  }
  /* picks are rebuilt in place by the page's design layer, so check the slot itself every time */
  function enhancePick(b) {
    var art = b.querySelector('.pk-art');
    if (!art || art.querySelector('img.u-ph')) return;
    var src = imgFor(b.getAttribute('data-kkev'));
    if (src) addPhoto(art, big(src));
  }
  function runPicks() {
    var pk = document.getElementById('picks');
    if (pk) pk.querySelectorAll('button.pick[data-kkev]').forEach(enhancePick);
  }

  function run() {
    var list = document.getElementById('list');
    (list || document).querySelectorAll('article.kk-card').forEach(enhance);
    runPicks();
  }

  /* the page re-renders KUBO Picks several times while sign-in syncs; skip rewrites that
     would produce exactly the same picks, so badges and photos don't flash */
  function guardPicks() {
    var pk = document.getElementById('picks');
    if (!pk || pk.__kkGuard) return;
    var d = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    var ins = Element.prototype.insertAdjacentHTML;
    if (!d || !d.set || !ins) return;
    pk.__kkGuard = true;
    /* a render = innerHTML (KUBO Picks) followed by insertAdjacentHTML calls ("For you").
       If a render repeats the previous one exactly, leave the DOM alone. */
    var base = null, extra = [], skipping = false, idx = 0;
    function rebuild(n) {
      d.set.call(pk, base);
      for (var k = 0; k < n; k++) ins.call(pk, extra[k][0], extra[k][1]);
      extra.length = n;
    }
    try {
      Object.defineProperty(pk, 'innerHTML', {
        configurable: true,
        get: function () { return d.get.call(this); },
        set: function (v) {
          v = String(v);
          if (v === base && this.firstChild) {
            skipping = true; idx = 0;
            Promise.resolve().then(function () {   /* render finished: fewer extras than before? */
              if (skipping && idx < extra.length) rebuild(idx);
              skipping = false;
            });
            return;
          }
          skipping = false; base = v; extra = []; d.set.call(this, v);
        }
      });
      pk.insertAdjacentHTML = function (pos, html) {
        html = String(html);
        if (skipping) {
          if (idx < extra.length && extra[idx][0] === pos && extra[idx][1] === html) { idx++; return; }
          skipping = false; rebuild(idx);          /* this render differs: redo it for real */
        }
        extra.push([pos, html]);
        return ins.call(this, pos, html);
      };
    } catch (e) {}
  }

  function start() {
    guardPicks();
    run();
    var pending = false;
    var mo = new MutationObserver(function () {
      if (pending) return; pending = true;
      requestAnimationFrame(function () { pending = false; run(); });
    });
    var list = document.getElementById('list');
    if (list) mo.observe(list, { childList: true, subtree: true });
    /* picks: re-add photos right away (before the next paint) whenever they are redrawn */
    var pk = document.getElementById('picks');
    if (pk) new MutationObserver(runPicks).observe(pk, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
