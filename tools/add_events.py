#!/usr/bin/env python3
"""Add new events to kubo.today's data files.

Input: a JSON file containing a list of events. Each event needs:
  r    region code (e.g. "ny", "la", "jp"; see the list printed by --regions)
  n    event name
  s    start date YYYY-MM-DD
  v    venue (name + address)
  a    area / neighbourhood / city
  c    category: Live Music, Nightlife, Arts & Theater, Comedy, Sports,
       Markets, Holiday, Food & Drink, Family, ... (reuse existing ones)
  u    event page URL
  src  source site (e.g. "ra.co", "jambase.com")
Optional: e (end date, defaults to s), t (time text), p (price text),
  tix (ticket URL), g (genre), age (min age), f (0 default), d (description),
  img, nj/vj or nz/vz (local-language name/venue), and any other field the
  site already uses.

The event is appended to a/d-ev-<r>.*.js and, when it exists,
a/d-evl-<r>.*.js, and inserted into a/d-search-all.*.js. Duplicates (same id,
or same URL + start date in that region) and events that have already ended
are skipped.

Usage: python3 tools/add_events.py new_events.json [--dry-run]
       python3 tools/add_events.py --regions
"""
import argparse, datetime as dt, glob, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from prune_expired import ROOT, EVT_RE, unescape_tpl, escape_tpl, dumps  # noqa: E402

REQUIRED = ['r', 'n', 's', 'v', 'a', 'c', 'u', 'src']
DATE_RE = re.compile(r'^\d{4}-\d{2}-\d{2}$')


def slug(x):
    return re.sub(r'[^a-z0-9]+', '-', x.lower()).strip('-')


def one(pattern):
    hits = glob.glob(os.path.join(ROOT, pattern))
    return hits[0] if hits else None


def read_events(path):
    text = open(path, encoding='utf-8').read()
    pre, body, post = EVT_RE.match(text).groups()
    return pre, json.loads(unescape_tpl(body)), post


def search_text(e):
    parts = [e['n'], e['v'], e['a'], e['c'], e.get('g')]
    parts += [e.get(k) for k in ('nj', 'vj', 'nz', 'vz')]
    return ' '.join(p for p in parts if p).lower()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('file', nargs='?')
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--regions', action='store_true')
    args = ap.parse_args()

    spath = one('d-search-all.*.js')
    stext = open(spath, encoding='utf-8').read()
    spre, sdata = stext.split('=', 1)
    index = json.loads(sdata.strip().rstrip(';'))
    if args.regions or not args.file:
        for code, name in index['n'].items():
            print(f'{code:6} {name}')
        return

    new = json.load(open(args.file, encoding='utf-8'))
    if isinstance(new, dict):  # also accept {"ny": [...], "la": [...]}
        new = [dict(ev, r=r) for r, evs in new.items() for ev in evs]

    cutoff = (dt.datetime.now(dt.timezone.utc) - dt.timedelta(hours=12)).date().isoformat()
    files, added, skipped = {}, [], []
    for ev in new:
        missing = [k for k in REQUIRED if not ev.get(k)]
        if missing:
            skipped.append((ev.get('n'), f'missing {missing}')); continue
        r = ev.pop('r')
        if r not in index['n']:
            skipped.append((ev['n'], f'unknown region {r}')); continue
        ev.setdefault('e', ev['s'])
        if not (DATE_RE.match(ev['s']) and DATE_RE.match(ev['e'])) or ev['e'] < ev['s']:
            skipped.append((ev['n'], 'bad dates')); continue
        if ev['e'] < cutoff:
            skipped.append((ev['n'], 'already ended')); continue
        ev.setdefault('f', 0)
        ev.setdefault('id', f"{r}-{slug(ev['n'])}-{ev['s']}")

        if r not in files:
            path = one(f'd-ev-{r}.*.js')
            if not path:
                skipped.append((ev['n'], f'no data file for {r}')); continue
            pre, evs, post = read_events(path)
            files[r] = {'main': (path, pre, evs, post),
                        'ids': {e['id'] for e in evs},
                        'urls': {(e.get('u'), e.get('s')) for e in evs}}
            lpath = one(f'd-evl-{r}.*.js')
            if lpath:
                files[r]['lite'] = (lpath, *read_events(lpath))
        f = files[r]
        if ev['id'] in f['ids'] or (ev['u'], ev['s']) in f['urls']:
            skipped.append((ev['n'], 'duplicate')); continue

        f['main'][2].append(ev)
        if 'lite' in f:
            f['lite'][2].append(ev)
        f['ids'].add(ev['id']); f['urls'].add((ev['u'], ev['s']))
        index['e'].append({'r': r, 'id': ev['id'], 'n': ev['n'], 'v': ev['v'],
                           'a': ev['a'], 's': ev['s'], 'h': search_text(ev)})
        added.append((r, ev['n'], ev['s']))

    for r, n, s in added:
        print(f'+ [{r}] {s} {n}')
    for n, why in skipped:
        print(f'- skipped {n!r}: {why}')
    print(f'added {len(added)}, skipped {len(skipped)}')
    if args.dry_run or not added:
        return

    index['e'].sort(key=lambda e: e['s'])  # stable: keeps existing order per day
    index['u'] = dt.datetime.now(dt.timezone(dt.timedelta(hours=-8))).isoformat(timespec='seconds')
    for f in files.values():
        for key in ('main', 'lite'):
            if key in f:
                path, pre, evs, post = f[key]
                with open(path, 'w', encoding='utf-8') as out:
                    out.write(pre + escape_tpl(dumps(evs)) + post)
    with open(spath, 'w', encoding='utf-8') as out:
        out.write(spre + '=' + dumps(index) + ';')


if __name__ == '__main__':
    main()
