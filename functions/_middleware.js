// Server-side shared-password gate for kubo.today (Cloudflare Pages).
// Nothing on the site (pages, data files, images) is sent until the visitor has
// the "kk_ok" cookie, which they get by typing the shared password once.
// Settings (Cloudflare Pages > kubo-today > Settings > Variables, as secrets):
//   PASS_HASH  = SHA-256 hex of the password (change it to change the password;
//                every device is then locked out until it types the new one)
//   GATE_SECRET = long random string used to sign the cookie
const COOKIE = 'kk_ok';
const LOGIN = '/__kk-login';
const OPEN = new Set(['/robots.txt', '/favicon.ico']);
const YEAR = 60 * 60 * 24 * 365;

const enc = new TextEncoder();
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const sha = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
async function sign(env) {
  const k = await crypto.subtle.importKey('raw', enc.encode(env.GATE_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, enc.encode('kubo:' + env.PASS_HASH)));
}
function same(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function cookieOf(req) {
  const m = (req.headers.get('Cookie') || '').match(/(?:^|;\s*)kk_ok=([0-9a-f]{64})/);
  return m ? m[1] : '';
}

export async function onRequest(ctx) {
  const { request: req, env, next } = ctx;
  const url = new URL(req.url);
  if (!env.PASS_HASH || !env.GATE_SECRET) return new Response('Site settings missing.', { status: 503 });

  if (url.pathname === LOGIN) {
    if (req.method !== 'POST') return new Response('', { status: 405 });
    let pw = '';
    try { pw = String((await req.json()).password || '').trim(); } catch (e) {}
    if (pw && same(await sha(pw), env.PASS_HASH)) {
      return new Response('{"ok":true}', {
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store',
          'Set-Cookie': `${COOKIE}=${await sign(env)}; Max-Age=${YEAR}; Path=/; Secure; HttpOnly; SameSite=Lax`,
        },
      });
    }
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return new Response('{"ok":false}', { status: 401, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }

  if (OPEN.has(url.pathname)) return next();
  const c = cookieOf(req);
  if (c && same(c, await sign(env))) {
    const res = await next();
    if (url.pathname.startsWith('/functions/')) return new Response('Not found', { status: 404 });
    return res;
  }

  const wantsPage = (req.headers.get('Accept') || '').includes('text/html') || /\/$|\.html$/.test(url.pathname);
  if (!wantsPage) return new Response('Locked', { status: 401, headers: { 'Cache-Control': 'no-store' } });
  return new Response(PAGE, {
    status: 401,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
      'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'self'",
    },
  });
}

// Same look and element ids as the old in-page gate (#kk-pass, .e), so the site checks keep working.
const PAGE = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>KUBO</title>
<style>html,body{margin:0;height:100%;background:#111}#kk-pass{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#111;color:#fff;font:16px/1.4 system-ui,-apple-system,sans-serif;padding:20px}#kk-pass form{width:100%;max-width:340px;text-align:center}#kk-pass h1{font-size:30px;letter-spacing:.08em;margin:0 0 6px}#kk-pass p{margin:0 0 18px;opacity:.75}#kk-pass input{width:100%;box-sizing:border-box;font-size:17px;padding:12px 14px;border-radius:10px;border:1px solid #555;background:#1d1d1d;color:#fff}#kk-pass button{margin-top:12px;width:100%;font:600 16px system-ui,sans-serif;padding:12px;border:0;border-radius:10px;background:#fff;color:#111;cursor:pointer}#kk-pass button:disabled{opacity:.6}#kk-pass .e{color:#ff7b6b;min-height:1.4em;margin:10px 0 0;opacity:1}</style></head>
<body><div id="kk-pass"><form autocomplete="on"><h1>KUBO</h1><p>Enter the password to continue.</p><input type="password" name="password" aria-label="Password" placeholder="Password" autocomplete="current-password" autofocus><button type="submit">Enter</button><p class="e" role="alert"></p></form></div>
<script>(function(){var f=document.querySelector("#kk-pass form"),i=f.querySelector("input"),b=f.querySelector("button"),e=f.querySelector(".e");i.focus();
function hx(a){return Array.prototype.map.call(new Uint8Array(a),function(x){return("0"+x.toString(16)).slice(-2)}).join("")}
f.addEventListener("submit",function(ev){ev.preventDefault();var v=i.value.trim();if(!v){e.textContent="Please enter the password.";return}b.disabled=true;e.textContent="";
fetch("${LOGIN}",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:v}),credentials:"same-origin"}).then(function(r){if(!r.ok)throw 0;
return crypto.subtle.digest("SHA-256",new TextEncoder().encode(v)).then(function(h){try{localStorage.setItem("kk-pass",hx(h))}catch(x){}location.reload()})})
.catch(function(){b.disabled=false;e.textContent="Wrong password. Try again.";i.select()})})})();</script></body></html>`;
