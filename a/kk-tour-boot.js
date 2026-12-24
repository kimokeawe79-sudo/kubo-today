/* KUBO tour: the small starter. Labels the "Tour" button and loads the tour (a/kk-tour.js plus one
   language file a/kk-tour-<lang>.json) only when someone asks for it. The tour never opens by itself. */
(function () {
  'use strict';
  var d = document, w = window, base = d.currentScript.src.replace(/[^\/]*$/, ''), V = '1', KEY = 'kk-tour-run';
  var T = { en: 'Tour', es: 'Guía', it: 'Tour', ja: '使い方', de: 'Tour', pt: 'Visita', nl: 'Tour', fr: 'Visite', zh: '導覽', th: 'แนะนำ', vi: 'Hướng dẫn', id: 'Tur', ca: 'Guia', af: 'Toer', zu: 'Umhlahlandlela', mi: 'Ārahi', fj: 'iDusidusi', sm: 'Taʻiala', to: 'Fakahinohino' };
  function lang() { var l; try { l = localStorage.getItem('kk-lang'); } catch (e) {} l = l || d.documentElement.lang || 'en'; return T[l] ? l : 'en'; }
  function label() { d.querySelectorAll('[data-kktour] span').forEach(function (s) { var t = T[lang()]; if (s.textContent !== t) s.textContent = t; }); }
  var job;
  function text(l) { return fetch(base + 'kk-tour-' + l + '.json?v=' + V).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  function load() {
    return job || (job = Promise.all([w.kkTourText(lang()), new Promise(function (ok, no) {
      var s = d.createElement('script'); s.src = base + 'kk-tour.js?v=' + V; s.onload = ok; s.onerror = no; d.head.appendChild(s);
    })]).catch(function (e) { job = null; throw e; }));
  }
  var got = {};
  w.kkTourText = function (l) { return got[l] || (got[l] = text(l).catch(function (e) { delete got[l]; if (l === 'en') throw e; return w.kkTourText('en'); })); };
  w.kkTourLang = lang; w.kkTourLabel = function () { return T[lang()]; };
  function go(fn) { load().then(function () { w.kkTour[fn](); }, function () {}); }
  d.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('[data-kktour]')) load().catch(function () {}); }, { passive: true });
  d.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-kktour]')) { e.preventDefault(); go('menu'); } });
  label();
  new MutationObserver(label).observe(d.documentElement, { attributes: true, attributeFilter: ['lang'] });
  /* carry on after the tour itself (or the visitor, with the tour set aside) moved to another page */
  var run = null; try { run = sessionStorage.getItem(KEY); } catch (e) {}
  if (run) go('resume');
  else if (/[?&]tour\b/.test(location.search)) go('menu');   /* https://kubo.today/?tour opens the contents card */
})();
