/* KUBO site gate: one shared username + password, no accounts.
   The page stays hidden until the right pair is entered; a device that
   unlocks once stays unlocked (until the password is changed).
   Only a salted SHA-256 of "username\npassword" is stored here.
   Change it with:  python3 tools/set_password.py
   Note: this keeps casual visitors out; it is not strong security (the site
   is static, so the event data files themselves are still public). */
(function () {
  'use strict';
  var SALT = 'c3e303b707c87d49c3af0c5d6e82019b';
  var HASH = '05fdd13ac65eba5e734169911be8255fb4765c91a351baea24369b4b33f826a4';
  var KEY = 'kk-gate';
  var H = document.documentElement;
  if (!HASH) return; /* no password set: site is open */
  try { if (localStorage.getItem(KEY) === HASH) return; } catch (e) {}

  H.classList.add('u-locked');
  var css = document.createElement('style');
  css.textContent =
    'html.u-locked body{visibility:hidden!important;overflow:hidden!important}' +
    'html.u-locked body::before{content:none!important}' +
    '#u-gate{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;' +
    'background:#0b0c0f;color:#f3f3f5;font:16px/1.4 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;visibility:visible}' +
    '@media (prefers-color-scheme: light){#u-gate{background:#f6f5f3;color:#15161a}#u-gate .g-card{background:#fff;border-color:#e4e2de}#u-gate input{background:#fff;color:#15161a;border-color:#d9d6d1}}' +
    '#u-gate .g-card{width:100%;max-width:360px;background:#15171c;border:1px solid #262a31;border-radius:20px;padding:32px 28px;box-shadow:0 20px 60px rgba(0,0,0,.35)}' +
    '#u-gate .g-logo{font-weight:800;font-size:34px;letter-spacing:.04em;color:#ff5a4e;margin:0 0 4px}' +
    '#u-gate .g-sub{margin:0 0 22px;opacity:.7;font-size:14px}' +
    '#u-gate label{display:block;font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;opacity:.7;margin:0 0 6px}' +
    '#u-gate input{width:100%;box-sizing:border-box;height:46px;border-radius:12px;border:1px solid #30343c;background:#0f1115;color:#f3f3f5;padding:0 14px;font:inherit;margin:0 0 14px;outline:none}' +
    '#u-gate input:focus{border-color:#ff5a4e;box-shadow:0 0 0 3px rgba(255,90,78,.2)}' +
    '#u-gate button{width:100%;height:46px;border:0;border-radius:12px;background:#ff5a4e;color:#fff;font:600 15px/1 inherit;font-family:inherit;cursor:pointer;margin-top:4px}' +
    '#u-gate button:disabled{opacity:.6;cursor:default}' +
    '#u-gate .g-err{min-height:20px;margin:12px 0 0;color:#ff6b5f;font-size:14px;text-align:center}' +
    '@keyframes gShake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}#u-gate .g-card.shake{animation:gShake .35s}';
  (document.head || H).appendChild(css);

  var g = document.createElement('div');
  g.id = 'u-gate';
  g.innerHTML =
    '<form class="g-card" autocomplete="on">' +
    '<p class="g-logo">KUBO</p><p class="g-sub">This site is private. Enter the username and password to continue.</p>' +
    '<label for="u-gate-u">Username</label><input id="u-gate-u" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required>' +
    '<label for="u-gate-p">Password</label><input id="u-gate-p" name="password" type="password" autocomplete="current-password" required>' +
    '<button type="submit">Enter</button><p class="g-err" role="alert"></p></form>';
  H.appendChild(g);

  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  var form = g.querySelector('form'), err = g.querySelector('.g-err'), btn = g.querySelector('button');
  setTimeout(function () { try { g.querySelector('#u-gate-u').focus(); } catch (e) {} }, 0);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var u = g.querySelector('#u-gate-u').value.trim().toLowerCase();
    var p = g.querySelector('#u-gate-p').value;
    if (!window.crypto || !crypto.subtle) { err.textContent = 'Please open the site over https.'; return; }
    btn.disabled = true; err.textContent = '';
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(SALT + '\n' + u + '\n' + p)).then(function (d) {
      btn.disabled = false;
      if (hex(d) === HASH) {
        try { localStorage.setItem(KEY, HASH); } catch (x) {}
        H.classList.remove('u-locked'); g.remove();
        try { window.dispatchEvent(new Event('resize')); } catch (x) {}
      } else {
        err.textContent = 'That username or password is not right.';
        form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
        g.querySelector('#u-gate-p').select();
      }
    });
  });
})();
