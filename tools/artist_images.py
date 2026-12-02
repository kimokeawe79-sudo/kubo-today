#!/usr/bin/env python3
"""Give music events a photo of the artist who is playing.

For upcoming events that still have no "img" (usually because the ticket site
blocks automated requests), work out the headline artist from the event name
and look them up in Deezer's public artist API (no key needed). An image is
only used when the artist name matches exactly and the artist is established
enough (fan count) that a same-name mix-up is unlikely; otherwise the card
keeps its designed artwork.

Results (hits and misses) are cached in tools/.artist_cache.json, so each
artist is looked up once.

Usage: python3 tools/artist_images.py [--limit 3000] [--days 120] [--dry-run]
"""
import argparse, datetime as dt, glob, json, os, re, sys, threading, time, unicodedata
import urllib.parse, urllib.request
import concurrent.futures as cf

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from prune_expired import ROOT, escape_tpl, dumps  # noqa: E402
from add_events import read_events  # noqa: E402

CACHE = os.path.join(HERE, '.artist_cache.json')
API = 'https://api.deezer.com/search/artist?limit=10&q='
MUSIC = {'Live Music', 'Nightlife', 'Festivals'}

SPLIT = re.compile(r'\s+(?:with|w/|feat\.?|ft\.?|featuring|support(?:ed by)?|b2b|vs\.?|x|and special guests?|plus)\s+'
                   r'|\s*[,+/•~|]\s*|\s+[-–—:]\s+|\s+&\s+(?=friends\b)', re.I)
TRAIL = re.compile(r'\s*(\((?:live|dj set|live set|hybrid set|album release|tour)[^)]*\)|\b(all night long|'
                   r'and friends|& friends|live|dj set|in concert|tour \d{4}|\d{4} tour|tour|'
                   r'album release( show| party)?|record release( show| party)?|ep release.*|'
                   r'sold out|matinee|early show|late show|night \d+)\b)\s*$', re.I)
SKIP = re.compile(r'\b(festival|party|night|club|presents?|showcase|open mic|karaoke|jam session|tribute|'
                  r'brunch|market|fair|boat|takeover|anniversary|aniversario|residency|day \d|weekend|'
                  r'nye|new year|christmas|xmas|halloween|edition|vol\.?\s*\d|pt\.?\s*\d|sessions?)\b', re.I)


def norm(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    s = s.replace('&', 'and')
    s = re.sub(r'^the\s+', '', s)
    return re.sub(r'[^a-z0-9]+', '', s)


def candidate(name):
    """Headline artist from an event name, or None when the name isn't one."""
    first = SPLIT.split(name.strip(), maxsplit=1)[0].strip(' "\'')
    for _ in range(2):
        first = TRAIL.sub('', first).strip(' -–:"\'')
    if not first or len(norm(first)) < 3 or SKIP.search(first) or len(first) > 48:
        return None
    return first


_lock = threading.Lock()
_next = [0.0]


def throttle(rate=7.0):
    with _lock:
        now = time.time()
        wait = max(0.0, _next[0] - now)
        _next[0] = max(now, _next[0]) + 1.0 / rate
    if wait:
        time.sleep(wait)


def lookup(artist):
    """Image URL for an artist, None for a confident miss; raises on network errors."""
    throttle()
    req = urllib.request.Request(API + urllib.parse.quote(f'"{artist}"'),
                                 headers={'User-Agent': 'kubo.today event image helper'})
    with urllib.request.urlopen(req, timeout=15) as r:
        data = json.load(r)
    if 'error' in data:
        raise RuntimeError(data['error'])
    want = norm(artist)
    short = len(want) < 6 or ' ' not in artist.strip()
    for a in data.get('data', []):
        if norm(a.get('name', '')) != want:
            continue
        fans = a.get('nb_fan') or 0
        pic = a.get('picture_xl') or ''
        if '/images/artist//' in pic or not pic.startswith('https://'):
            return None  # Deezer placeholder, no real photo
        if fans >= (20000 if short else 1500):
            # cdn-images.dzcdn.net refuses some full-size images; e-cdns-images serves them all
            return pic.replace('https://cdn-images.dzcdn.net/', 'https://e-cdns-images.dzcdn.net/')
        return None
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--limit', type=int, default=3000, help='max new artist lookups this run')
    ap.add_argument('--days', type=int, default=120)
    ap.add_argument('--dry-run', action='store_true')
    args = ap.parse_args()

    cache = json.load(open(CACHE)) if os.path.exists(CACHE) else {}
    today = dt.date.today().isoformat()
    until = (dt.date.today() + dt.timedelta(days=args.days)).isoformat()
    files = {p: read_events(p) for p in sorted(glob.glob(os.path.join(ROOT, 'd-ev-*.js')) + glob.glob(os.path.join(ROOT, 'd-evl-*.js')))}

    want = {}  # event id -> artist
    for p, (_, evs, _) in files.items():
        if '/d-ev-' not in p:
            continue
        for e in evs:
            if e.get('img') or e['s'] > until or (e.get('e') or e['s']) < today:
                continue
            if e.get('c') not in MUSIC and not e.get('g'):
                continue
            a = candidate(e['n'])
            if a:
                want[e['id']] = a

    todo = sorted({a for a in want.values() if norm(a) not in cache})[:args.limit]
    print(f'{len(want)} events with an artist name, {len(todo)} new artists to look up')

    def work(a):
        try:
            return a, lookup(a), None
        except Exception as ex:  # network trouble: try again next run
            return a, None, ex
    errors = 0
    with cf.ThreadPoolExecutor(max_workers=4) as pool:
        for i, (a, img, ex) in enumerate(pool.map(work, todo), 1):
            if ex:
                errors += 1
            else:
                cache[norm(a)] = img
            if i % 500 == 0:
                print(f'  {i}/{len(todo)} looked up')
    if errors:
        print(f'{errors} lookups failed (will retry next run)')

    got = {eid: cache.get(norm(a)) for eid, a in want.items() if cache.get(norm(a))}
    print(f'{len(got)} events get an artist photo')
    if args.dry_run:
        shown = 0
        for p, (_, evs, _) in files.items():
            for e in evs:
                if e['id'] in got and shown < 25:
                    print(f"  {e['n'][:50]:50} -> {want[e['id']]}"); shown += 1
        return

    for p, (pre, evs, post) in files.items():
        changed = False
        for e in evs:
            if e['id'] in got and not e.get('img'):
                e['img'] = got[e['id']]; changed = True
        if changed:
            with open(p, 'w', encoding='utf-8') as f:
                f.write(pre + escape_tpl(dumps(evs)) + post)
    with open(CACHE, 'w') as f:
        json.dump(cache, f, separators=(',', ':'), sort_keys=True)


if __name__ == '__main__':
    main()
