/* KUBO member gate: visitors create a free profile (or sign in) to see the site.
   Accounts are the site's KUBO's Korner accounts (j-kk-sb.js, window.kkSB), so there is
   one login for the gate, saved events, reviews and trips. Extra profile fields and
   consents are stored on the account (user metadata).
   Visit statistics go to the separate "kubo" stats project (STATS_URL/STATS_KEY). */
(function () {
  'use strict';
  var STATS_URL = 'https://sjevhibppvqcsrsvphkl.supabase.co';
  var STATS_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNqZXZoaWJwcHZxY3Nyc3ZwaGtsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxOTAyNjgsImV4cCI6MjExMTc2NjI2OH0._edxH4V9RCx8C9KLwziHGEf1LJZlUxEnoyAHB1awhXs';
  var STORE = 'sb-tmvmqszovjqudpdpnwlw-auth-token'; /* Korner session (same key j-kk-sb.js uses) */
  var TERMS_VERSION = '2026-12-02';
  var H = document.documentElement;
  try { localStorage.removeItem('kubo-auth'); } catch (e) {} /* old gate session, no longer used */
  /* visit statistics: one row per page view, no cookies, no IP stored (country is added server-side) */
  (function () {
    try {
      if (navigator.webdriver || /bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent)) return;
      var ua = navigator.userAgent, today = new Date().toISOString().slice(0, 10), fresh = false;
      try { if (localStorage.getItem('kk-vday') !== today) { fresh = true; localStorage.setItem('kk-vday', today); } } catch (e) {}
      var ref = '';
      try { var r = document.referrer && new URL(document.referrer); if (r && r.hostname !== location.hostname) ref = r.hostname.replace(/^www\./, ''); } catch (e) {}
      var q = new URLSearchParams(location.search); if (!ref && q.get('utm_source')) ref = q.get('utm_source');
      var hash = /^#[a-z]{2,6}$/.test(location.hash) ? location.hash : '';
      var row = {
        path: location.pathname + hash, ref: ref,
        lang: (navigator.language || '').slice(0, 20),
        tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || ''),
        device: /iPad|Tablet/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'mobile' : 'desktop',
        browser: /Edg\//.test(ua) ? 'Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung' : /CriOS|Chrome\//.test(ua) ? 'Chrome' : /FxiOS|Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Other',
        os: /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Mac OS X/.test(ua) ? 'macOS' : /Windows/.test(ua) ? 'Windows' : /CrOS/.test(ua) ? 'ChromeOS' : /Linux/.test(ua) ? 'Linux' : 'Other',
        screen: screen.width + 'x' + screen.height,
        member: !!(function () { try { var s = JSON.parse(localStorage.getItem(STORE) || 'null'); return s && s.refresh_token; } catch (e) { return false; } })(),
        new_today: fresh
      };
      fetch(STATS_URL + '/rest/v1/visits', { method: 'POST', keepalive: true,
        headers: { apikey: STATS_KEY, Authorization: 'Bearer ' + STATS_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(row) }).catch(function () {});
    } catch (e) {}
  })();
  if (/^\/(terms|privacy)(\/|$)/.test(location.pathname)) return; /* always readable */

  var REGIONS = [['bay','SF Bay Area'],['nc','NorCal'],['sac','Sacramento'],['la','Los Angeles'],['sd','San Diego'],
    ['cc','Central California'],['socal','SoCal Desert & Inland'],['hi','Hawaiʻi'],['pnw','Pacific NW'],['lv','Nevada'],
    ['ny','New York'],['mia','Miami'],['tx','Texas'],['co','Colorado'],['atl','Atlanta'],['slc','Salt Lake City'],
    ['nola','New Orleans'],['jp','Japan'],['tw','Taiwan'],['mx','Mexico'],['pa','Panama'],['pr','Puerto Rico'],
    ['nz','New Zealand'],['th','Thailand'],['vn','Vietnam'],['idn','Indonesia'],['au','Australia'],['cr','Costa Rica'],
    ['col','Colombia'],['za','South Africa'],['sp','South Pacific'],['be','Belgium'],['fr','France'],['it','Italy'],
    ['pt','Portugal'],['es','Spain'],['de','Germany'],['nl','Netherlands'],['uk','United Kingdom']];
  var INTERESTS = ['Live Music','Nightlife','Festivals','Comedy','Arts & Theater','Food & Drink','Markets','Sports',
    'Community','Kids & Family'];

  function hasSession() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE) || 'null');
      return !!(s && s.refresh_token);
    } catch (e) { return false; }
  }

  /* use the Korner client from j-kk-sb.js (loads with the page) */
  var libP = null;
  function lib() {
    if (!libP) libP = new Promise(function (ok, bad) {
      var t0 = Date.now();
      (function wait() {
        if (window.kkSB && window.kkSB.ready) return ok(window.kkSB);
        if (Date.now() - t0 > 15000) return bad(new Error('Could not reach the sign-in service. Check your connection and try again.'));
        setTimeout(wait, 100);
      })();
    }).then(function (k) { return k.ready.then(function () {
      var c = k.client && k.client();
      if (!c) throw new Error('Sign-in is unavailable right now. Please try again in a minute.');
      return c;
    }); });
    return libP;
  }
  window.kuboSignOut = function () {
    var done = function () { try { localStorage.removeItem(STORE); } catch (e) {} location.reload(); };
    try { if (window.kkSB && kkSB.signOut) return Promise.resolve(kkSB.signOut()).catch(function () {}).then(done); } catch (e) {}
    done();
  };

  function addSignOut() {
    function put() {
      if (document.getElementById('u-signout')) return;
      var a = document.createElement('a');
      a.id = 'u-signout'; a.href = '#'; a.textContent = 'Sign out';
      a.style.cssText = 'display:inline-block;margin:10px 0;opacity:.7;font-size:13px;color:inherit';
      a.addEventListener('click', function (e) { e.preventDefault(); window.kuboSignOut(); });
      var f = document.querySelector('footer') || document.body;
      if (f) f.appendChild(a);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
  }

  var recovering = /type=recovery/.test(location.hash);
  if (hasSession() && !recovering) {
    /* signed in on this device: open straight away, confirm quietly in the background */
    addSignOut();
    window.addEventListener('load', function () {
      lib().then(function (c) { return c.auth.getSession(); }).then(function (r) {
        if (!r.data.session) { try { localStorage.removeItem(STORE); } catch (e) {} location.reload(); }
      }).catch(function () {});
    });
    return;
  }

  /* Sign-up wall turned off (owner 2026-12-10): the site uses one shared password instead (kk-pass-gate in each page).
     Still opens for password-reset and email-confirmation links so existing Korner accounts keep working. */
  if (!recovering && !/access_token|code=/.test(location.hash + location.search)) return;

  /* ---------- gate ---------- */
  H.classList.add('u-locked');
  var css = document.createElement('style');
  css.textContent =
    'html.u-locked,html.u-locked body{overflow:hidden!important}html.u-locked body{visibility:hidden!important}' +
    'html.u-locked body::before{content:none!important}' +
    '#u-gate{position:fixed;inset:0;z-index:2147483647;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:28px 16px;box-sizing:border-box;' +
    'background:#0b0c0f;color:#f3f3f5;font:15px/1.45 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;visibility:visible}' +
    '#u-gate *{box-sizing:border-box}' +
    '#u-gate .g-card{width:100%;max-width:460px;margin:0 auto;background:#15171c;border:1px solid #262a31;border-radius:20px;padding:28px 24px;box-shadow:0 20px 60px rgba(0,0,0,.35)}' +
    '#u-gate .g-logo{font-weight:800;font-size:34px;letter-spacing:.04em;color:#ff5a4e;margin:0 0 4px}' +
    '#u-gate .g-sub{margin:0 0 18px;opacity:.75;font-size:14px}' +
    '#u-gate .g-tabs{display:flex;gap:6px;background:#0f1115;border:1px solid #262a31;border-radius:12px;padding:4px;margin:0 0 20px}' +
    '#u-gate .g-tabs button{flex:1;height:38px;border:0;border-radius:9px;background:transparent;color:inherit;font:600 14px/1 inherit;font-family:inherit;cursor:pointer;opacity:.7}' +
    '#u-gate .g-tabs button.on{background:#ff5a4e;color:#fff;opacity:1}' +
    '#u-gate label.f{display:block;font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;opacity:.75;margin:0 0 6px}' +
    '#u-gate .row{display:flex;gap:10px}#u-gate .row>div{flex:1;min-width:0}' +
    '#u-gate input:not([type=checkbox]),#u-gate select{width:100%;height:46px;border-radius:12px;border:1px solid #30343c;background:#0f1115;color:inherit;padding:0 14px;font:inherit;margin:0 0 14px;outline:none;-webkit-appearance:none;appearance:none}' +
    '#u-gate input:focus,#u-gate select:focus{border-color:#ff5a4e;box-shadow:0 0 0 3px rgba(255,90,78,.2)}' +
    '#u-gate .chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}' +
    '#u-gate .chips label{display:inline-flex;align-items:center;gap:6px;border:1px solid #30343c;border-radius:999px;padding:7px 12px;font-size:13px;cursor:pointer;user-select:none}' +
    '#u-gate .chips input{position:absolute;opacity:0;pointer-events:none}' +
    '#u-gate .chips label:has(input:checked){background:rgba(255,90,78,.15);border-color:#ff5a4e;color:#ff8a80}' +
    '#u-gate .chk{display:flex;gap:10px;align-items:flex-start;font-size:14px;margin:0 0 12px;cursor:pointer}' +
    '#u-gate .chk input{width:18px;height:18px;margin:2px 0 0;flex:none;accent-color:#ff5a4e}' +
    '#u-gate a{color:#ff8a80}' +
    '#u-gate .go{width:100%;height:48px;border:0;border-radius:12px;background:#ff5a4e;color:#fff;font:700 15px/1 inherit;font-family:inherit;cursor:pointer;margin-top:6px}' +
    '#u-gate .go:disabled{opacity:.6;cursor:default}' +
    '#u-gate .lnk{background:none;border:0;color:#ff8a80;font:inherit;font-size:14px;cursor:pointer;padding:0;margin:14px 0 0;text-decoration:underline}' +
    '#u-gate .g-err{min-height:20px;margin:12px 0 0;color:#ff6b5f;font-size:14px;text-align:center}' +
    '#u-gate .g-ok{margin:12px 0 0;color:#5fd08a;font-size:14px;text-align:center}' +
    '#u-gate .hint{font-size:12px;opacity:.6;margin:-8px 0 14px}' +
    '#u-gate .g-foot{max-width:460px;margin:16px auto 0;text-align:center;font-size:12px;opacity:.6}' +
    '@media (prefers-color-scheme: light){#u-gate{background:#f6f5f3;color:#15161a}#u-gate .g-card{background:#fff;border-color:#e4e2de;box-shadow:0 20px 60px rgba(0,0,0,.08)}' +
    '#u-gate input:not([type=checkbox]),#u-gate select,#u-gate .g-tabs{background:#fff;border-color:#d9d6d1}#u-gate .chips label{border-color:#d9d6d1}' +
    '#u-gate a,#u-gate .lnk{color:#d8453a}#u-gate .chips label:has(input:checked){color:#c23a30}}' +
    '@keyframes gShake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}#u-gate .g-card.shake{animation:gShake .35s}';
  (document.head || H).appendChild(css);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var max18 = (function () { var d = new Date(); d.setFullYear(d.getFullYear() - 18); return d.toISOString().slice(0, 10); })();

  var SIGNUP =
    '<form data-v="up" novalidate>' +
    '<div class="row"><div><label class="f" for="g-fn">First name</label><input id="g-fn" name="first" autocomplete="given-name" required></div>' +
    '<div><label class="f" for="g-ln">Last name</label><input id="g-ln" name="last" autocomplete="family-name" required></div></div>' +
    '<label class="f" for="g-em">Email</label><input id="g-em" name="email" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" required>' +
    '<label class="f" for="g-pw">Password</label><input id="g-pw" name="pw" type="password" autocomplete="new-password" minlength="8" required>' +
    '<p class="hint">At least 8 characters.</p>' +
    '<div class="row"><div><label class="f" for="g-bd">Birthday</label><input id="g-bd" name="bday" type="date" max="' + max18 + '" autocomplete="bday" required></div>' +
    '<div><label class="f" for="g-ph">Mobile</label><input id="g-ph" name="phone" type="tel" autocomplete="tel" required></div></div>' +
    '<label class="f" for="g-rg">Home city / region</label><select id="g-rg" name="region" required><option value="">Choose…</option>' +
    REGIONS.map(function (r) { return '<option value="' + r[0] + '">' + esc(r[1]) + '</option>'; }).join('') + '</select>' +
    '<label class="f">What are you into?</label><div class="chips">' +
    INTERESTS.map(function (i) { return '<label><input type="checkbox" name="int" value="' + esc(i) + '">' + esc(i) + '</label>'; }).join('') + '</div>' +
    '<label class="chk"><input type="checkbox" name="terms" required><span>I am 18 or older and I agree to the <a href="/terms/" target="_blank" rel="noopener">Terms &amp; Conditions</a> and <a href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>' +
    '<label class="chk"><input type="checkbox" name="news"><span>Yes, send me the monthly KUBO newsletter and other promotions. (Optional. Unsubscribe any time.)</span></label>' +
    '<button class="go" type="submit">Create profile</button><p class="g-err" role="alert"></p></form>';
  var SIGNIN =
    '<form data-v="in" novalidate>' +
    '<label class="f" for="g-em2">Email</label><input id="g-em2" name="email" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" required>' +
    '<label class="f" for="g-pw2">Password</label><input id="g-pw2" name="pw" type="password" autocomplete="current-password" required>' +
    '<button class="go" type="submit">Sign in</button>' +
    '<button class="lnk" type="button" data-forgot>Forgot password?</button> &nbsp;·&nbsp; <button class="lnk" type="button" data-magic>Email me a sign-in link</button>' +
    '<p class="g-err" role="alert"></p></form>';
  var RESET =
    '<form data-v="reset" novalidate><p class="g-sub">Choose a new password.</p>' +
    '<label class="f" for="g-pw3">New password</label><input id="g-pw3" name="pw" type="password" autocomplete="new-password" minlength="8" required>' +
    '<button class="go" type="submit">Save password</button><p class="g-err" role="alert"></p></form>';

  var g = document.createElement('div');
  g.id = 'u-gate';
  g.innerHTML =
    '<div class="g-card"><p class="g-logo">KUBO</p>' +
    '<p class="g-sub">Members only. Create your free profile to see every event, or sign in.</p>' +
    '<div class="g-tabs" role="tablist"><button type="button" data-tab="up" class="on">Create profile</button><button type="button" data-tab="in">Sign in</button></div>' +
    '<div class="g-body"></div></div>' +
    '<p class="g-foot"><a href="/terms/" target="_blank" rel="noopener">Terms</a> · <a href="/privacy/" target="_blank" rel="noopener">Privacy</a></p>';
  H.appendChild(g);
  var card = g.querySelector('.g-card'), body = g.querySelector('.g-body'), tabs = g.querySelector('.g-tabs');

  function show(v) {
    tabs.style.display = v === 'reset' ? 'none' : '';
    tabs.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === v); });
    body.innerHTML = v === 'up' ? SIGNUP : v === 'in' ? SIGNIN : RESET;
    var f = body.querySelector('form'); f.addEventListener('submit', submit);
    var fg = f.querySelector('[data-forgot]'); if (fg) fg.addEventListener('click', forgot);
    var mg = f.querySelector('[data-magic]'); if (mg) mg.addEventListener('click', magic);
    lib().catch(function () {}); /* warm up */
  }
  tabs.addEventListener('click', function (e) { var t = e.target.getAttribute('data-tab'); if (t) show(t); });

  function fail(f, msg) {
    var err = f.querySelector('.g-err'); err.className = 'g-err'; err.textContent = msg;
    card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
  }
  function note(f, msg) { var err = f.querySelector('.g-err'); err.className = 'g-ok'; err.textContent = msg; }
  function busy(f, on) { f.querySelector('.go').disabled = on; }

  function enter(region) {
    try { if (region && (location.pathname === '/' || location.pathname === '/index.html')) { location.href = '/' + region + '/'; return; } } catch (e) {}
    H.classList.remove('u-locked'); g.remove(); addSignOut();
    if (location.hash && /access_token|type=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
  }

  function friendly(e) {
    var m = (e && e.message) || String(e);
    if (/already registered|already exists/i.test(m)) return 'That email already has a profile. Use Sign in instead.';
    if (/invalid login credentials/i.test(m)) return 'That email or password is not right.';
    if (/email not confirmed/i.test(m)) return 'Please confirm your email first (check your inbox), then sign in.';
    if (/rate limit|too many/i.test(m)) return 'Too many attempts. Please wait a minute and try again.';
    return m;
  }

  function submit(e) {
    e.preventDefault();
    var f = e.target, v = f.getAttribute('data-v'), d = new FormData(f);
    if (v === 'up') {
      var first = (d.get('first') || '').trim(), last = (d.get('last') || '').trim(), email = (d.get('email') || '').trim(),
        pw = d.get('pw') || '', bday = d.get('bday') || '', phone = (d.get('phone') || '').trim(), region = d.get('region') || '';
      if (!first || !last) return fail(f, 'Please enter your first and last name.');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail(f, 'Please enter a valid email.');
      if (pw.length < 8) return fail(f, 'Password needs at least 8 characters.');
      if (!bday) return fail(f, 'Please enter your birthday.');
      if (bday > max18) return fail(f, 'You need to be 18 or older to join KUBO.');
      if (phone.replace(/\D/g, '').length < 7) return fail(f, 'Please enter your mobile number.');
      if (!region) return fail(f, 'Please choose your home city or region.');
      if (!d.get('terms')) return fail(f, 'Please tick the box to agree to the Terms & Conditions.');
      var news = !!d.get('news');
      busy(f, true);
      lib().then(function (c) {
        return c.auth.signUp({ email: email, password: pw, options: {
          emailRedirectTo: location.origin + '/' + region + '/',
          data: { display_name: first + ' ' + last, birth_date: bday, /* fields the Korner profile uses */
            newsletter: news ? { on: true, source: 'signup_gate', at: new Date().toISOString() } : null,
            first_name: first, last_name: last, phone: phone, region: region, interests: d.getAll('int'),
            terms_accepted: true, terms_version: TERMS_VERSION, terms_accepted_at: new Date().toISOString() }
        } });
      }).then(function (r) {
        busy(f, false);
        if (r.error) return fail(f, friendly(r.error));
        if (r.data.session) return enter(region);
        if (r.data.user && r.data.user.identities && !r.data.user.identities.length)
          return fail(f, 'That email already has a profile. Use Sign in instead.');
        note(f, 'Almost done! We sent a link to ' + email + '. Open it to confirm your email and you’re in.');
      }).catch(function (x) { busy(f, false); fail(f, friendly(x)); });
    } else if (v === 'in') {
      busy(f, true);
      lib().then(function (c) {
        return c.auth.signInWithPassword({ email: (d.get('email') || '').trim(), password: d.get('pw') || '' });
      }).then(function (r) {
        busy(f, false);
        if (r.error) return fail(f, friendly(r.error));
        enter();
      }).catch(function (x) { busy(f, false); fail(f, friendly(x)); });
    } else if (v === 'reset') {
      var np = d.get('pw') || '';
      if (np.length < 8) return fail(f, 'Password needs at least 8 characters.');
      busy(f, true);
      lib().then(function (c) { return c.auth.updateUser({ password: np }); }).then(function (r) {
        busy(f, false);
        if (r.error) return fail(f, friendly(r.error));
        document.querySelectorAll('.kk-auth').forEach(function (m) { m.remove(); }); /* Korner's own reset box */
        enter();
      }).catch(function (x) { busy(f, false); fail(f, friendly(x)); });
    }
  }

  function magic() {
    var f = body.querySelector('form'), email = (f.querySelector('[name=email]').value || '').trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail(f, 'Type your email above first, then tap "Email me a sign-in link".');
    lib().then(function (c) { return c.auth.signInWithOtp({ email: email, options: { shouldCreateUser: false, emailRedirectTo: location.origin + location.pathname } }); })
      .then(function (r) { if (r.error) fail(f, /not found|signups not allowed/i.test(r.error.message) ? 'No profile with that email yet. Use Create profile.' : friendly(r.error)); else note(f, 'Check your email: we sent a sign-in link to ' + email + '.'); })
      .catch(function (x) { fail(f, friendly(x)); });
  }

  function forgot() {
    var f = body.querySelector('form'), email = (f.querySelector('[name=email]').value || '').trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail(f, 'Type your email above first, then tap "Forgot password?".');
    lib().then(function (c) { return c.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/' }); })
      .then(function (r) { if (r.error) fail(f, friendly(r.error)); else note(f, 'If that email has a profile, a reset link is on its way.'); })
      .catch(function (x) { fail(f, friendly(x)); });
  }

  if (recovering) {
    show('reset');
  } else {
    show('up');
    /* came back from the confirmation email: the library picks the session out of the link */
    if (/access_token|code=/.test(location.hash + location.search)) {
      lib().then(function (c) { return c.auth.getSession(); }).then(function (r) { if (r.data.session) enter(); }).catch(function () {});
    }
  }
  setTimeout(function () { try { var i = g.querySelector('input'); if (i && window.innerWidth > 700) i.focus(); } catch (e) {} }, 0);
})();
