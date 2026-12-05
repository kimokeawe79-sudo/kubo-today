#!/usr/bin/env python3
"""Find upcoming Eventbrite events in KUBO's regions.

Eventbrite's search pages block automated requests, but its public event
sitemap (allowed by robots.txt) lists every upcoming event page, newest
first. This tool:
  1. reads the sitemap (https://www.eventbrite.com/sitemap_xml/event_pagesNN.xml.gz),
  2. keeps URLs whose slug matches KUBO-type events (see DEFAULT_MATCH, or --match),
  3. reads those event pages politely (one at a time, --delay seconds apart),
  4. keeps in-person, scheduled events inside a KUBO region (by the page's
     latitude/longitude, or country for single-country regions),
  5. writes candidates in tools/add_events.py format.

Pages already checked are remembered in tools/.eventbrite_seen.json, so each
run only reads new listings. Review the output (fix `c`, add `g`, `p`, `d`
where the page says so; prices are not filled in automatically), then run tools/add_events.py on it.

Usage:
  python3 tools/eventbrite_scan.py --out eb_events.json [--regions bay,la,sd]
         [--limit 300] [--days 60] [--match REGEX] [--delay 1.0]
"""
import argparse, datetime as dt, gzip, html, json, math, os, re, sys, time
import urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
SEEN_PATH = os.path.join(HERE, '.eventbrite_seen.json')
UA = 'kubo-today-event-scanner/1.0 (+https://kubo.today)'
SITEMAPS = ['https://www.eventbrite.com/sitemap_xml/event_pages%02d.xml.gz' % i for i in range(4)]

# KUBO Pick themes first, then music / nightlife / festivals in general.
DEFAULT_MATCH = (
    r'seed-(?:swap|show|rave|exchange|expo|librar|fair|festival)|terpnami|cannabis|420|hash|'
    r'reggae|dancehall|hip-hop|hiphop|rap-|street-fair|street-festival|block-party|'
    r'beer-?fest|brewfest|oktoberfest|food-?fest|food-festival|taco-fest|night-market|'
    r'festival|-fest-|-fest$|music|concert|live-band|jazz|blues|funk|soul|'
    r'\brave|techno|house-music|edm|\bdj-|-dj-|dj-set|boiler-room|nye|new-years-eve|'
    r'comedy|drag-brunch|art-walk|art-show|market'
)

# Region areas: (lat, lon, radius km). A point goes to the nearest centre
# whose radius contains it. Single-country regions are matched by country.
GEO = {
    'bay': (37.75, -122.30, 90), 'sac': (38.58, -121.45, 70), 'nc': (40.30, -122.60, 260),
    'cc': (36.10, -120.40, 230), 'la': (34.05, -118.30, 75), 'sd': (32.85, -117.10, 70),
    'socal': (33.85, -116.70, 160), 'hi': (20.80, -157.50, 450), 'pnw': (46.40, -122.60, 320),
    'lv': (37.80, -117.00, 600), 'ny': (40.73, -73.95, 90), 'mia': (25.95, -80.25, 130),
    'tx': (31.00, -98.50, 750), 'co': (39.30, -105.50, 320), 'atl': (33.75, -84.40, 110),
    'slc': (40.70, -111.90, 130), 'nola': (29.95, -90.10, 110),
}
CA_REGIONS = {'bay', 'sac', 'nc', 'cc', 'la', 'sd', 'socal'}
STATE = {  # US states outside California -> region (others: not covered)
    'NV': 'lv', 'OR': 'pnw', 'WA': 'pnw', 'HI': 'hi', 'NY': 'ny', 'NJ': 'ny', 'FL': 'mia',
    'TX': 'tx', 'CO': 'co', 'GA': 'atl', 'UT': 'slc', 'LA': 'nola',
}
COUNTRY = {
    'JP': 'jp', 'TW': 'tw', 'MX': 'mx', 'PA': 'pa', 'PR': 'pr', 'NZ': 'nz', 'TH': 'th',
    'VN': 'vn', 'ID': 'idn', 'AU': 'au', 'CR': 'cr', 'CO': 'col', 'ZA': 'za', 'BE': 'be',
    'FR': 'fr', 'IT': 'it', 'PT': 'pt', 'ES': 'es', 'DE': 'de', 'NL': 'nl', 'GB': 'uk',
    'FJ': 'sp', 'WS': 'sp', 'TO': 'sp', 'PF': 'sp', 'CK': 'sp', 'VU': 'sp', 'AS': 'sp', 'GU': 'sp',
}

CATS = [  # (slug/name regex, category) — first match wins; review before adding
    (r'seed|market|fair|swap|expo|bazaar|pop-?up', 'Markets'),
    (r'comedy|stand-?up|improv', 'Comedy'),
    (r'festival|fest\b', 'Festivals'),
    (r'food|beer|wine|brew|taco|tasting', 'Food & Drink'),
    (r'rave|techno|house|edm|\bdj\b|club|party|nightlife|nye|new year|masquerade', 'Nightlife'),
    (r'christmas|holiday|hanukkah|kwanzaa', 'Holiday'),
    (r'concert|music|band|jazz|blues|reggae|hip.?hop|rap|funk|soul|live', 'Live Music'),
    (r'art|gallery|theat|dance|film', 'Arts & Theater'),
]


def get(url, timeout=25):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'en-US'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        data = r.read()
    if url.endswith('.gz') or data[:2] == b'\x1f\x8b':
        data = gzip.decompress(data)
    return data.decode('utf-8', 'replace')


def km(a, b, c, d):
    p = math.pi / 180
    h = math.sin((c - a) * p / 2) ** 2 + math.cos(a * p) * math.cos(c * p) * math.sin((d - b) * p / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def region_of(lat, lon, country, state=None):
    if country and country.upper() in COUNTRY:
        return COUNTRY[country.upper()]
    if lat is None or (country and country.upper() not in ('US', 'USA', 'UNITED STATES')):
        return None
    st = (state or '').strip().upper()
    if st and st not in ('CA', 'CALIFORNIA'):
        r = STATE.get(st)
        if not r:
            return None
        clat, clon, rad = GEO[r]
        return r if km(lat, lon, clat, clon) <= rad else None
    best = None
    for r, (clat, clon, rad) in GEO.items():
        if st and r not in CA_REGIONS:
            continue
        d = km(lat, lon, clat, clon)
        if d <= rad and (best is None or d < best[0]):
            best = (d, r)
    return best and best[1]


def fmt_time(a, b):
    def one(t):
        h, m = t.hour, t.minute
        s = '%d%s%s' % (h % 12 or 12, ':%02d' % m if m else '', 'am' if h < 12 else 'pm')
        return s
    try:
        s = dt.datetime.fromisoformat(a)
        out = one(s)
        if b:
            e = dt.datetime.fromisoformat(b)
            if e.date() == s.date():
                out += '–' + one(e)
        return out
    except Exception:
        return None


def parse_event(url, page):
    ev = None
    for m in re.finditer(r'<script[^>]*ld\+json[^>]*>(.*?)</script>', page, re.S):
        try:
            d = json.loads(m.group(1))
        except Exception:
            continue
        for x in (d if isinstance(d, list) else [d]):
            if isinstance(x, dict) and 'Event' in str(x.get('@type', '')) and x.get('startDate'):
                ev = x
    if not ev:
        return None, 'no event data'
    if 'Online' in str(ev.get('eventAttendanceMode', '')) and 'Mixed' not in str(ev.get('eventAttendanceMode', '')):
        return None, 'online'
    st = str(ev.get('eventStatus', ''))
    if any(k in st for k in ('Cancelled', 'Postponed', 'MovedOnline')):
        return None, st.rsplit('/', 1)[-1]
    loc = ev.get('location') or {}
    if isinstance(loc, list):
        loc = loc[0] if loc else {}
    addr = loc.get('address') or {}
    if isinstance(addr, str):
        addr = {'streetAddress': addr}
    def meta(p):
        mm = re.search(r'(?:property|name)="%s" content="([^"]*)"' % re.escape(p), page)
        return html.unescape(mm.group(1)) if mm else None
    try:
        lat = float(meta('event:location:latitude') or 'x')
        lon = float(meta('event:location:longitude') or 'x')
    except ValueError:
        lat = lon = None
    country = addr.get('addressCountry')
    if isinstance(country, dict):
        country = country.get('name')
    return {
        'name': html.unescape(ev.get('name', '')).strip(),
        'start': ev['startDate'], 'end': ev.get('endDate'),
        'venue': html.unescape(loc.get('name') or '').strip(),
        'street': html.unescape(addr.get('streetAddress') or '').strip(),
        'city': addr.get('addressLocality') or '', 'country': country,
        'state': addr.get('addressRegion') or '',
        'lat': lat, 'lon': lon, 'img': ev.get('image'), 'desc': html.unescape(ev.get('description') or '').strip(),
        'organizer': (ev.get('organizer') or {}).get('name') if isinstance(ev.get('organizer'), dict) else None,
    }, None


def to_kubo(url, x, region):
    s = x['start'][:10]
    e = (x['end'] or x['start'])[:10]
    v = x['venue']
    if x['street'] and x['street'].lower() not in v.lower():
        v = (v + ', ' if v else '') + x['street']
    text = (x['name'] + ' ' + url).lower()
    cat = next((c for rx, c in CATS if re.search(rx, text)), 'Other')
    out = {'r': region, 'n': x['name'], 's': s, 'v': v or x['city'], 'a': x['city'] or region,
           'c': cat, 'u': url.split('?')[0], 'src': 'eventbrite.com'}
    if e != s:
        out['e'] = e
    t = fmt_time(x['start'], x['end'])
    if t:
        out['t'] = t
    if x['img'] and str(x['img']).startswith('https://'):
        out['img'] = x['img']
    if x['desc']:
        out['d'] = x['desc'][:240]
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', required=True)
    ap.add_argument('--regions', help='comma list, default all')
    ap.add_argument('--match', default=DEFAULT_MATCH, help='regex on the URL slug')
    ap.add_argument('--limit', type=int, default=300, help='max event pages to read this run')
    ap.add_argument('--days', type=int, default=60)
    ap.add_argument('--delay', type=float, default=1.0)
    args = ap.parse_args()
    want = set(args.regions.split(',')) if args.regions else None
    rx = re.compile(args.match, re.I)

    seen = {}
    if os.path.exists(SEEN_PATH):
        try:
            seen = json.load(open(SEEN_PATH))
        except Exception:
            seen = {}

    urls, listed, got = [], set(), 0
    for sm in SITEMAPS:
        try:
            xml = get(sm, timeout=60)
        except Exception as ex:
            print('sitemap failed', sm, ex, file=sys.stderr)
            continue
        got += 1
        for u in re.findall(r'<loc>([^<]+)</loc>', xml):
            listed.add(u)
            slug = u.rstrip('/').rsplit('/', 1)[-1]
            if '/e/' in u and rx.search(slug) and u not in seen:
                urls.append(u)
    if got == len(SITEMAPS):  # forget pages Eventbrite no longer lists (ended events)
        seen = {u: v for u, v in seen.items() if u in listed}
    print(f'{len(urls)} new matching listings; reading up to {args.limit}', file=sys.stderr)

    today = dt.date.today()
    horizon = today + dt.timedelta(days=args.days)
    found, read = [], 0
    for u in urls:
        if read >= args.limit:
            break
        read += 1
        try:
            page = get(u)
        except urllib.error.HTTPError as ex:
            seen[u] = 'http %d' % ex.code
            if ex.code in (403, 405, 429):
                print('blocked (%d); stopping early' % ex.code, file=sys.stderr)
                del seen[u]
                break
            continue
        except Exception as ex:
            print('fail', u, ex, file=sys.stderr)
            continue
        finally:
            time.sleep(args.delay)
        x, why = parse_event(u, page)
        if not x:
            seen[u] = why
            continue
        try:
            sd = dt.date.fromisoformat(x['start'][:10])
            ed = dt.date.fromisoformat((x['end'] or x['start'])[:10])
        except ValueError:
            seen[u] = 'bad date'
            continue
        r = region_of(x['lat'], x['lon'], x['country'], x['state'])
        seen[u] = r or 'outside'
        if ed < today or sd > horizon:
            # keep far-future ones unseen so a later run can add them
            if sd > horizon and r:
                del seen[u]
            continue
        if not r or (want and r not in want):
            continue
        found.append(to_kubo(u, x, r))
        print(f'+ [{r}] {x["start"][:10]} {x["name"]}', file=sys.stderr)

    json.dump(found, open(args.out, 'w'), indent=1, ensure_ascii=False)
    json.dump(seen, open(SEEN_PATH, 'w'))
    print(f'read {read} pages, {len(found)} candidates -> {args.out}', file=sys.stderr)


if __name__ == '__main__':
    main()
