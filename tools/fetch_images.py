#!/usr/bin/env python3
"""Fill in event photos ("img") from each event's own page.

Rule: an event's picture should be its OFFICIAL image (the event/ticket
page's share image or poster) whenever one exists. Artist photos added by
artist_images.py are only a fallback, so events that have one are checked
again here and upgraded when the event page has an official image.

For upcoming events without an "img", fetch the event page (u, else tix)
and read the page's official share image (og:image / twitter:image). The
image stays hosted by the ticket site; the card links back to the event page.

Skips sources known to block automated requests, rejects generic images
(site logos, or one image reused across many events) and gives up quietly on
any page that fails. Safe to run repeatedly: it only touches events that
still have no image, and remembers failures in tools/.img_misses.json so it
doesn't retry the same page every run.

Usage: python3 tools/fetch_images.py [--limit 300] [--days 75] [--dry-run]
"""
import argparse, concurrent.futures as cf, datetime as dt, glob, html, json, os, re, sys, time
import urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from prune_expired import ROOT, escape_tpl, dumps  # noqa: E402
from add_events import read_events  # noqa: E402

MISSES = os.path.join(HERE, '.img_misses.json')
UA = ('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 '
      '(KHTML, like Gecko) Chrome/131.0 Safari/537.36')
BLOCKED = ('ra.co', 'jambase.com', '19hz.info', 'songkick.com', 'ticketmaster.',
           'livenation.', 'axs.com', 'stubhub.', 'vividseats.', 'seatgeek.')
GENERIC = re.compile(r'(logo|webclip|favicon|default|placeholder|apple-touch|og-default|share-default|sprite)', re.I)
FALLBACK = ('dzcdn.net',)  # artist photos: replace with an official image when found
META = re.compile(r'<meta\s[^>]*>', re.I)


def host(u):
    try:
        return urllib.parse.urlparse(u).hostname or ''
    except ValueError:
        return ''


def is_fallback(img):
    return bool(img) and any(f in host(img) for f in FALLBACK)


def page_image(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'en'})
    with urllib.request.urlopen(req, timeout=15) as r:
        if r.status != 200 or 'html' not in r.headers.get('content-type', ''):
            return None
        text = r.read(600_000).decode('utf-8', 'replace')
    found = {}
    for tag in META.findall(text):
        attrs = dict((k.lower(), v) for k, _, v in re.findall(r'([\w:-]+)\s*=\s*(["\'])(.*?)\2', tag, re.S))
        key = (attrs.get('property') or attrs.get('name') or '').lower()
        if key in ('og:image', 'og:image:url', 'og:image:secure_url', 'twitter:image') and attrs.get('content'):
            found.setdefault(key, html.unescape(attrs['content']).strip())
    img = found.get('og:image:secure_url') or found.get('og:image') or found.get('og:image:url') or found.get('twitter:image')
    if not img:
        return None
    img = urllib.parse.urljoin(url, img)
    if img.startswith('http://'):
        img = 'https://' + img[7:]
    img = urllib.parse.quote(img, safe=":/?&=%#+,;@~!$'()*[]")  # spaces etc.
    if not img.startswith('https://') or GENERIC.search(urllib.parse.urlparse(img).path):
        return None
    return img


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--limit', type=int, default=300, help='max pages to fetch this run')
    ap.add_argument('--days', type=int, default=75, help='only events starting within N days')
    ap.add_argument('--dry-run', action='store_true')
    args = ap.parse_args()

    misses = json.load(open(MISSES)) if os.path.exists(MISSES) else {}
    today = dt.date.today().isoformat()
    until = (dt.date.today() + dt.timedelta(days=args.days)).isoformat()
    files = {p: read_events(p) for p in sorted(glob.glob(os.path.join(ROOT, 'd-ev-*.js')) + glob.glob(os.path.join(ROOT, 'd-evl-*.js')))}

    # images already used, to detect generic ones reused across many events
    used = {}
    for p, (_, evs, _) in files.items():
        if '/d-ev-' in p:
            for e in evs:
                if e.get('img') and not is_fallback(e['img']):
                    used[e['img']] = used.get(e['img'], 0) + 1

    todo, seen = [], set()
    for p, (_, evs, _) in files.items():
        if '/d-ev-' not in p:
            continue
        for e in sorted(evs, key=lambda e: e['s']):
            if (e.get('img') and not is_fallback(e['img'])) or e['s'] > until or (e.get('e') or e['s']) < today or e['id'] in seen:
                continue
            url = next((u for u in (e.get('u'), e.get('tix'))
                        if u and u.startswith('http') and not any(b in host(u) for b in BLOCKED)), None)
            if not url or misses.get(url, 0) >= 2:
                continue
            seen.add(e['id']); todo.append((e['id'], url))
    fb = {e['id'] for _, evs, _ in files.values() for e in evs if is_fallback(e.get('img'))}
    todo.sort(key=lambda t: t[0] in fb)  # events with no picture at all go first
    todo = todo[:args.limit]
    print(f'{len(todo)} pages to check')

    got = {}
    def work(item):
        eid, url = item
        try:
            return eid, url, page_image(url)
        except Exception:
            return eid, url, None
    with cf.ThreadPoolExecutor(max_workers=6) as pool:
        for eid, url, img in pool.map(work, todo):
            if img:
                got[eid] = img
                misses.pop(url, None)
            else:
                misses[url] = misses.get(url, 0) + 1

    # reject images shared by 3+ different events (site-wide banners)
    counts = {}
    for img in list(got.values()) + [i for i, n in used.items() for _ in range(n)]:
        counts[img] = counts.get(img, 0) + 1
    got = {k: v for k, v in got.items() if counts[v] < 3}
    print(f'found {len(got)} images')
    if args.dry_run:
        for k, v in list(got.items())[:20]:
            print(' ', k, v[:100])
        return

    for p, (pre, evs, post) in files.items():
        changed = False
        for e in evs:
            if e['id'] in got and (not e.get('img') or is_fallback(e['img'])):
                e['img'] = got[e['id']]; changed = True
        if changed:
            with open(p, 'w', encoding='utf-8') as f:
                f.write(pre + escape_tpl(dumps(evs)) + post)
    with open(MISSES, 'w') as f:
        json.dump(misses, f, separators=(',', ':'))


if __name__ == '__main__':
    main()
