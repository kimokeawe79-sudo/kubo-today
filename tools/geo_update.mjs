// Exact positions for food listings and event venues -> a/d-kk-geo.js (window.KK_GEO = {hash: [lat, lng]}).
// Used by the event "Food" list (a/j-kk-eats-js geoK/geoAt) to show the closest places first.
// Sources: US Census Bureau geocoder (US, public domain); OpenStreetMap Nominatim elsewhere / as fallback
// (max 1 request per second, ODbL: credited in the Food list).
// Cache: tools/.geo_cache.json {normalised address: [lat, lng, src] | 0}. Only new addresses are looked up.
// Usage: node tools/geo_update.mjs [--minutes 20]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const A = path.join(ROOT, 'a');
const CACHE = path.join(ROOT, 'tools', '.geo_cache.json');
const OUT = path.join(A, 'd-kk-geo.js');
const UA = 'kubo-today-geocoder/1.0 (+https://kubo.today)';
const mi = process.argv.indexOf('--minutes');
const DEADLINE = Date.now() + (mi > 0 ? +process.argv[mi + 1] : 20) * 60000;
const US = new Set(['hi', 'bay', 'nc', 'pnw', 'sac', 'la', 'sd', 'lv', 'ny', 'mia', 'tx', 'co', 'atl', 'slc', 'nola', 'socal', 'pr']);

const tmpl = s => s.slice(s.indexOf('`') + 1, s.lastIndexOf('`')).replace(/\\`/g, '`').replace(/\\\$\{/g, '${').replace(/\\\\/g, '\\');
const file = pre => path.join(A, fs.readdirSync(A).find(f => f.startsWith(pre)));
export const geoKey = s => String(s || '').toLowerCase().normalize('NFKC').replace(/[\s,.#]+/g, ' ').trim();
const hash = s => { let x = 0x811c9dc5; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(36); };
const km = (a, b, c, d) => { const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };

const GAZ = JSON.parse(tmpl(fs.readFileSync(file('d-kkgaz'), 'utf8')));
const nearGaz = (r, lat, lng) => { const L = GAZ[r]; if (!L || !L.length) return true; return L.some(t => km(lat, lng, t[1], t[2]) <= 40); };

// every address on the site
const jobs = new Map();
const G = JSON.parse(tmpl(fs.readFileSync(file('d-kkguides'), 'utf8')));
for (const r in G) for (const a of G[r].areas || []) for (const f of a.fd || []) { const ad = f.ad || f.adj; if (ad) jobs.set(geoKey(ad), { addr: ad, r }); }
for (const fn of fs.readdirSync(A).filter(f => /^d-ev-[a-z]+\./.test(f))) {
  const reg = fn.split('-')[2].split('.')[0];
  let list; try { list = JSON.parse(tmpl(fs.readFileSync(path.join(A, fn), 'utf8'))); } catch { continue; }
  for (const e of list) if (e.v && /\d/.test(e.v)) jobs.set(geoKey(e.v), { addr: e.v, r: e.r || reg });
}

const cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getJSON(u) {
  for (let i = 0; i < 4; i++) {
    try { const res = await fetch(u, { headers: { 'User-Agent': UA, 'Accept-Language': 'en' }, signal: AbortSignal.timeout(20000) });
      if (res.status === 429 || res.status >= 500) { await sleep(5000 * (i + 1)); continue; }
      return res.ok ? await res.json() : null; }
    catch { await sleep(3000 * (i + 1)); }
  }
  return null;
}
const streetPart = s => { const m = String(s).match(/(^|[,\s])(\d[\w-]*\s.*)$/); return m ? m[2] : s; };
const afterComma = s => { const i = String(s).indexOf(','); return i > 0 ? s.slice(i + 1).trim() : null; };
async function census(addr) {
  const q = streetPart(addr).replace(/\bUSA?\b\.?$/i, '').trim();
  const j = await getJSON('https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?benchmark=Public_AR_Current&format=json&address=' + encodeURIComponent(q));
  const m = j && j.result && j.result.addressMatches && j.result.addressMatches[0];
  return m ? [+m.coordinates.y.toFixed(5), +m.coordinates.x.toFixed(5)] : null;
}
let gate = Promise.resolve();
async function nominatim(q) { // strict queue: one request at a time, >= 1.1 s apart
  const prev = gate; gate = gate.then(() => sleep(1100)); await prev;
  const j = await getJSON('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=' + encodeURIComponent(q));
  return j && j[0] ? [+(+j[0].lat).toFixed(5), +(+j[0].lon).toFixed(5)] : null;
}
async function one(k, j) {
  const c = [];
  if (US.has(j.r)) c.push(['c', () => census(j.addr)]);
  c.push(['o', () => nominatim(j.addr)]);
  const ac = afterComma(j.addr); if (ac && /\d/.test(ac)) c.push(['o', () => nominatim(ac)]);
  const sp = streetPart(j.addr); if (sp !== j.addr && sp !== ac) c.push(['o', () => nominatim(sp)]);
  for (const [src, fn] of c) { const p = await fn(); if (p && nearGaz(j.r, p[0], p[1])) { cache[k] = [p[0], p[1], src]; return 1; } }
  cache[k] = 0; return 0;
}

const todo = [...jobs].filter(([k]) => !(k in cache));
let ok = 0, miss = 0, i = 0;
const save = () => fs.writeFileSync(CACHE, JSON.stringify(cache));
await Promise.all(Array.from({ length: 6 }, async () => {
  while (i < todo.length && Date.now() < DEADLINE) { const [k, j] = todo[i++]; (await one(k, j)) ? ok++ : miss++; if ((ok + miss) % 100 === 0) save(); }
}));
save();

// write the browser file: only addresses still on the site
const out = {};
for (const k of jobs.keys()) { const v = cache[k]; if (v) out[hash(k)] = [+v[0].toFixed(4), +v[1].toFixed(4)]; }
const body = '/* Positions: US Census Bureau geocoder; (c) OpenStreetMap contributors, ODbL */\nwindow.KK_GEO=' + JSON.stringify(out) + ';\n';
if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== body) fs.writeFileSync(OUT, body);
console.log(`looked up ${ok + miss} new (${ok} found, ${miss} not found), ${todo.length - ok - miss} left for next run; ${Object.keys(out).length} places in d-kk-geo.js`);
