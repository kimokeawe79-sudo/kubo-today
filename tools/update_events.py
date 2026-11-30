#!/usr/bin/env python3
"""Update or remove existing kubo.today events.

Input: a JSON list of changes. Each item names an event by "id" (as shown on
the site's data files) and either:
  {"id": "...", "remove": true, "reason": "cancelled"}
      -> deletes the event (use for cancelled / postponed-without-date /
         page removed). "reason" is printed in the log only.
  {"id": "...", "set": {"s": "2026-12-12", "t": "9pm–2am", "p": "$30"}}
      -> overwrites those fields. Use null to drop an optional field,
         e.g. {"set": {"tix": null}}. "id" itself never changes.

Changes apply to a/d-ev-<r>.*.js, a/d-evl-<r>.*.js and the search index.
Unknown ids are reported and skipped.

Usage: python3 tools/update_events.py changes.json [--dry-run]
       python3 tools/update_events.py --list REGION [--days N]
           (prints id, start date, name and URL of upcoming events in a
            region, soonest first, to choose which ones to re-check)
"""
import argparse, datetime as dt, glob, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from prune_expired import ROOT, EVT_RE, unescape_tpl, escape_tpl, dumps  # noqa: E402
from add_events import DATE_RE, search_text, read_events  # noqa: E402

PROTECTED = {'id'}
REQUIRED = {'n', 's', 'v', 'a', 'c', 'u', 'src'}


def region_files():
    out = {}
    for kind in ('ev', 'evl'):
        for p in glob.glob(os.path.join(ROOT, f'd-{kind}-*.js')):
            r = os.path.basename(p).split('-', 2)[2].split('.')[0]
            out.setdefault(r, {})[kind] = p
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('file', nargs='?')
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--list', metavar='REGION')
    ap.add_argument('--days', type=int, default=21)
    args = ap.parse_args()
    files = region_files()

    if args.list:
        today = dt.date.today()
        until = (today + dt.timedelta(days=args.days)).isoformat()
        _, evs, _ = read_events(files[args.list]['ev'])
        for e in sorted(evs, key=lambda e: e['s']):
            if e['s'] <= until:
                print(f"{e['id']}\t{e['s']}\t{e['n']}\t{e.get('u', '')}")
        return
    if not args.file:
        ap.error('give a changes file or --list REGION')

    changes = json.load(open(args.file, encoding='utf-8'))
    by_id = {c['id']: c for c in changes if c.get('id')}
    loaded, done, problems = {}, {}, []
    for r, kinds in files.items():
        for kind, path in kinds.items():
            pre, evs, post = read_events(path)
            if any(e['id'] in by_id for e in evs):
                loaded[(r, kind)] = (path, pre, evs, post)

    updated = {}
    for (r, kind), (path, pre, evs, post) in loaded.items():
        keep = []
        for e in evs:
            c = by_id.get(e['id'])
            if not c:
                keep.append(e); continue
            if c.get('remove'):
                done[e['id']] = f"removed ({c.get('reason', 'no reason given')}): {e['n']}"
                continue
            new = dict(e)
            for k, v in (c.get('set') or {}).items():
                if k in PROTECTED:
                    continue
                if v is None:
                    if k in REQUIRED:
                        problems.append(f"{e['id']}: can't remove required field {k}")
                        continue
                    new.pop(k, None)
                else:
                    new[k] = v
            if 's' in (c.get('set') or {}) and 'e' not in c['set'] and e.get('e') == e.get('s'):
                new['e'] = new['s']  # single-day event moved: keep end = start
            if not (DATE_RE.match(new['s']) and DATE_RE.match(new['e'])) or new['e'] < new['s']:
                problems.append(f"{e['id']}: bad dates {new['s']}..{new['e']}, not changed")
                keep.append(e); continue
            changed = sorted(k for k in set(e) | set(new) if e.get(k) != new.get(k))
            done[e['id']] = f"updated {changed}: {new['n']}" if changed else f"no change: {e['n']}"
            if kind == 'ev' and changed:
                updated[e['id']] = (r, new)
            keep.append(new)
        loaded[(r, kind)] = (path, pre, keep, post)

    for i in by_id:
        if i not in done:
            problems.append(f'{i}: not found')
    for i, msg in done.items():
        print(f'{i}: {msg}')
    for p in problems:
        print(f'! {p}')
    removed = [i for i, c in by_id.items() if c.get('remove') and i in done]
    print(f'updated {len(updated)}, removed {len(removed)}, problems {len(problems)}')
    if args.dry_run or not (updated or removed):
        return

    spath = glob.glob(os.path.join(ROOT, 'd-search-all.*.js'))[0]
    spre, sdata = open(spath, encoding='utf-8').read().split('=', 1)
    index = json.loads(sdata.strip().rstrip(';'))
    gone = set(removed)
    entries = []
    for s in index['e']:
        if s['id'] in gone:
            continue
        if s['id'] in updated:
            r, e = updated[s['id']]
            s = {'r': r, 'id': e['id'], 'n': e['n'], 'v': e['v'], 'a': e['a'],
                 's': e['s'], 'h': search_text(e)}
        entries.append(s)
    entries.sort(key=lambda e: e['s'])
    index['e'] = entries
    index['u'] = dt.datetime.now(dt.timezone(dt.timedelta(hours=-8))).isoformat(timespec='seconds')

    for path, pre, evs, post in loaded.values():
        with open(path, 'w', encoding='utf-8') as out:
            out.write(pre + escape_tpl(dumps(evs)) + post)
    with open(spath, 'w', encoding='utf-8') as out:
        out.write(spre + '=' + dumps(index) + ';')


if __name__ == '__main__':
    main()
