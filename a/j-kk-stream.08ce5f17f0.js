/* kk-stream: streaming links (Spotify, Apple Music, YouTube, YouTube Music, SoundCloud, Tidal, Deezer, Amazon Music)
   open the native app instead of a new browser tab; the https link stays as the web fallback.
   Source: /workspace/kubo-region/tools/kk-stream.js (patched into every page by apply-streaming-links.py).
   One delegated capture-phase click handler, so it covers every renderer (event cards, KUBO Picks, the phone "More" menu,
   Japan view, ticket / event-page links that point at a streaming host) and anything added later. Non-streaming links
   are never touched (plan() returns mode 'none').
   iOS      : same-tab https universal link (target dropped). No custom scheme: Safari shows an error alert when the app is missing.
   Android  : intent://<host><path>#Intent;scheme=https;package=<app>;S.browser_fallback_url=<https url>;end  (in-app browsers: same-tab https)
   Desktop  : Spotify only: spotify:<type>:<id> in a hidden iframe, https opened in a new tab after 1.2 s if the page never lost focus
              (blur / visibilitychange / pagehide cancel it); every other service keeps its normal https link + new tab. */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.KKStream = api;
  if (typeof document !== 'undefined' && api.install) api.install(root);
})(typeof window !== 'undefined' ? window : globalThis, function (W) {
  'use strict';
  var FALLBACK_MS = 1200;
  var SERVICES = [
    { id: 'spotify', pkg: 'com.spotify.music', hosts: ['open.spotify.com', 'play.spotify.com', 'spotify.link'] },
    { id: 'apple-music', pkg: 'com.apple.android.music', hosts: ['music.apple.com', 'geo.music.apple.com', 'itunes.apple.com'] },
    { id: 'youtube-music', pkg: 'com.google.android.apps.youtube.music', hosts: ['music.youtube.com'] },
    { id: 'youtube', pkg: 'com.google.android.youtube', hosts: ['youtube.com', 'm.youtube.com', 'youtu.be'] },
    { id: 'soundcloud', pkg: 'com.soundcloud.android', hosts: ['soundcloud.com', 'm.soundcloud.com', 'on.soundcloud.com'] },
    { id: 'tidal', pkg: 'com.aspiro.tidal', hosts: ['tidal.com', 'listen.tidal.com'] },
    { id: 'deezer', pkg: 'deezer.android.app', hosts: ['deezer.com', 'link.deezer.com', 'deezer.page.link'] },
    { id: 'amazon-music', pkg: 'com.amazon.mp3', hosts: [], rx: /^music\.amazon\.[a-z]{2,3}(\.[a-z]{2})?$/ }
  ];
  function parse(url) {
    try {
      var u = new URL(String(url), 'https://kubo.today/');
      return /^https?:$/.test(u.protocol) ? u : null;
    } catch (e) { return null; }
  }
  function serviceOf(host) {
    host = String(host || '').toLowerCase().replace(/^www\./, '');
    for (var i = 0; i < SERVICES.length; i++) {
      var s = SERVICES[i];
      if (s.hosts.indexOf(host) >= 0 || (s.rx && s.rx.test(host))) return s;
    }
    return null;
  }
  /* https URL -> { svc, pkg, web, host } or null (not a streaming link) */
  function classify(url) {
    var u = parse(url); if (!u) return null;
    var s = serviceOf(u.hostname); if (!s) return null;
    return { svc: s.id, pkg: s.pkg, host: u.hostname.toLowerCase(), web: u.href, url: u };
  }
  /* open.spotify.com/(intl-xx/)(embed/)<type>/<id> -> spotify:<type>:<id>; null when the path has no app equivalent */
  function spotifyUri(url) {
    var u = parse(url); if (!u) return null;
    var h = u.hostname.toLowerCase().replace(/^www\./, '');
    if (h !== 'open.spotify.com' && h !== 'play.spotify.com') return null;
    var seg = u.pathname.split('/').filter(Boolean);
    while (seg.length && (/^intl-[a-z]{2}(-[a-z]{2})?$/i.test(seg[0]) || seg[0] === 'embed')) seg.shift();
    if (seg[0] === 'user' && seg[2] === 'playlist' && seg[3]) seg = ['playlist', seg[3]];   // legacy /user/<u>/playlist/<id>
    var type = (seg[0] || '').toLowerCase(), id = seg[1];
    if (!id) return null;
    if (/^(track|album|artist|playlist|episode|show)$/.test(type)) return /^[A-Za-z0-9]{10,32}$/.test(id) ? 'spotify:' + type + ':' + id : null;
    if (type === 'user') return /^[\w.%~-]+$/.test(id) ? 'spotify:user:' + id : null;
    if (type === 'search') return 'spotify:search:' + id;   // id keeps its URL-encoding (headliner name)
    return null;
  }
  function intentUrl(c) {
    var u = c.url;
    return 'intent://' + u.host + u.pathname + u.search + '#Intent;scheme=https;package=' + c.pkg +
      ';S.browser_fallback_url=' + encodeURIComponent(c.web.replace(/#.*$/, '')) + ';end';
  }
  /* ua / platform / touch points -> { platform: 'ios' | 'android' | 'desktop', inApp: bool } */
  function detect(ua, platform, touch) {
    ua = String(ua || '');
    var ios = /iP(hone|ad|od)/.test(ua) || (/Macintosh|MacIntel/.test(ua + ' ' + (platform || '')) && (touch || 0) > 1);
    var android = !ios && /Android/i.test(ua);
    var inApp = /FBAN|FBAV|FB_IAB|Instagram|Line\/|TikTok|musical_ly|Snapchat|Twitter|MicroMessenger|; wv\)|WebView/i.test(ua);
    return { platform: ios ? 'ios' : android ? 'android' : 'desktop', inApp: inApp };
  }
  /* The decision. mode: 'none' (leave the link alone) | 'same-tab' (drop target, let the OS open the universal link)
     | 'intent' (Android intent URL) | 'scheme' (desktop app scheme, then web fallback). */
  function plan(url, env) {
    var c = classify(url);
    if (!c) return { mode: 'none' };
    env = env || { platform: 'desktop', inApp: false };
    var out = { mode: 'none', svc: c.svc, web: c.web };
    if (env.platform === 'ios') { out.mode = 'same-tab'; out.href = c.web; return out; }
    if (env.platform === 'android') {
      if (env.inApp) { out.mode = 'same-tab'; out.href = c.web; } else { out.mode = 'intent'; out.href = intentUrl(c); }
      return out;
    }
    if (c.svc === 'spotify') {
      var uri = spotifyUri(c.web);
      if (uri) { out.mode = 'scheme'; out.href = uri; out.fallbackMs = FALLBACK_MS; }
    }
    return out;
  }
  function launchScheme(w, p) {
    var d = w.document, done = false, t = 0, frame = null;
    function cleanup() {
      w.removeEventListener('blur', cancel, true); w.removeEventListener('pagehide', cancel, true); d.removeEventListener('visibilitychange', vis, true);
      if (frame && frame.parentNode) frame.parentNode.removeChild(frame);
    }
    function cancel() { done = true; clearTimeout(t); cleanup(); }
    function vis() { if (d.hidden) cancel(); }
    w.addEventListener('blur', cancel, true); w.addEventListener('pagehide', cancel, true); d.addEventListener('visibilitychange', vis, true);
    try {
      frame = d.createElement('iframe'); frame.style.cssText = 'display:none;width:0;height:0;border:0'; frame.setAttribute('aria-hidden', 'true');
      frame.src = p.href; (d.body || d.documentElement).appendChild(frame);
    } catch (e) { frame = null; }
    t = setTimeout(function () {
      var gone = done || d.hidden; cleanup();
      if (gone) return;
      var n = null; try { n = w.open(p.web, '_blank'); } catch (e) {}   // not 'noopener': that always returns null and hides a blocked popup
      if (n) { try { n.opener = null; } catch (e) {} } else { w.location.assign(p.web); }
    }, p.fallbackMs || FALLBACK_MS);
    return function () { cancel(); };
  }
  function currentEnv(w) {
    if (w.__kkStreamEnv) return w.__kkStreamEnv;   // test hook
    var n = w.navigator || {};
    return detect(n.userAgent, n.platform, n.maxTouchPoints);
  }
  function install(w) {
    if (w.__kkStreamOn) return; w.__kkStreamOn = true;
    // window + capture + loaded before j-inline10, whose pick-box handler calls stopImmediatePropagation on a.pk-l
    w.addEventListener('click', function (e) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var t = e.target, a = t && t.closest ? t.closest('a[href]') : null;
      if (!a || a.hasAttribute('download')) return;
      var p = plan(a.href, currentEnv(w));
      if (p.mode === 'none') return;
      if (p.mode === 'same-tab') { a.removeAttribute('target'); a.setAttribute('data-kk-stream', p.svc); return; }
      if (p.mode === 'intent') { e.preventDefault(); a.setAttribute('data-kk-stream', p.svc); w.location.href = p.href; return; }
      if (p.mode === 'scheme') { e.preventDefault(); a.setAttribute('data-kk-stream', p.svc); launchScheme(w, p); }
    }, true);
  }
  return { plan: plan, classify: classify, spotifyUri: spotifyUri, intentUrl: intentUrl, detect: detect, install: install, launchScheme: launchScheme, FALLBACK_MS: FALLBACK_MS };
});
