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
    } catch (e) {}
    return src;
  }

  function addPhoto(slot, src) {
    if (!slot || slot.querySelector('img.u-ph')) return;
    var img = document.createElement('img');
    img.className = 'u-ph'; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.onload = function () {
      if (img.naturalWidth < 120) { img.remove(); return; } /* tiny = icon/logo */
      img.classList.add('u-on'); slot.classList.add('u-has-photo');
    };
    img.onerror = function () { img.remove(); };
    img.src = src;
    slot.insertBefore(img, slot.firstChild);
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

  function run(root) {
    (root || document).querySelectorAll('article.kk-card').forEach(enhance);
  }

  /* compact filters on desktop by default (visitor's own choice is kept) */
  function foldDefault() {
    try { if (localStorage.getItem('kk-fold') !== null) return; } catch (e) { return; }
    if (H.classList.contains('kk-mob')) return;
    var fl = document.querySelector('.filters'), b = document.getElementById('kkFold');
    if (!fl || !b) return;
    fl.classList.add('kk-folded'); b.setAttribute('aria-expanded', 'false');
    var tx = b.querySelector('.kk-foldtx'); if (tx) tx.textContent = 'Show filters';
  }

  function start() {
    /* run after the site's own filter-fold init, which runs on DOMContentLoaded */
    setTimeout(foldDefault, 0); setTimeout(foldDefault, 400);
    run();
    var list = document.getElementById('list') || document.body;
    var pending = false;
    new MutationObserver(function () {
      if (pending) return; pending = true;
      requestAnimationFrame(function () { pending = false; run(list); });
    }).observe(list, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
