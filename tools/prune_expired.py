#!/usr/bin/env python3
"""Remove events that have already ended from kubo.today's data files.

Touches: a/d-ev-*.js, a/d-evl-*.js (per-region event lists) and
a/d-search-all.*.js (site-wide search index). File names stay the same,
so no HTML changes are needed.

An event is kept while its end date ("e", falling back to start "s") is on
or after "today" in the westernmost time zone (UTC-12), so nothing is
removed while it could still be happening anywhere.

Usage: python3 tools/prune_expired.py [--dry-run] [--today YYYY-MM-DD]
"""
import argparse, datetime as dt, glob, json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "a")
EVT_RE = re.compile(r'^(.*?=`)(.*)(`\s*;?\s*)$', re.S)


def unescape_tpl(s):  # JS template literal -> raw text
    return re.sub(r'\\([\\`$])', r'\1', s)


def escape_tpl(s):  # raw text -> JS template literal
    return s.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')


def dumps(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(',', ':'))


def ended(ev, cutoff):
    return (ev.get('e') or ev.get('s') or '9999') < cutoff


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--today', help='override cutoff date (YYYY-MM-DD)')
    args = ap.parse_args()
    now = dt.datetime.now(dt.timezone.utc)
    cutoff = args.today or (now - dt.timedelta(hours=12)).date().isoformat()

    kept_ids, removed_total, writes = set(), 0, []
    for path in sorted(glob.glob(os.path.join(ROOT, 'd-ev-*.js')) + glob.glob(os.path.join(ROOT, 'd-evl-*.js'))):
        text = open(path, encoding='utf-8').read()
        m = EVT_RE.match(text)
        if not m:
            sys.exit(f'Unrecognised format: {path}')
        pre, body, post = m.groups()
        events = json.loads(unescape_tpl(body))
        keep = [e for e in events if not ended(e, cutoff)]
        if os.path.basename(path).startswith('d-ev-'):
            kept_ids.update(e['id'] for e in keep)
            removed_total += len(events) - len(keep)
        if len(keep) != len(events):
            writes.append((path, pre + escape_tpl(dumps(keep)) + post))
            print(f'{os.path.basename(path)}: {len(events)} -> {len(keep)}')

    for path in glob.glob(os.path.join(ROOT, 'd-search-all.*.js')):
        text = open(path, encoding='utf-8').read()
        pre, data = text.split('=', 1)
        idx = json.loads(data.strip().rstrip(';'))
        before = len(idx['e'])
        idx['e'] = [e for e in idx['e'] if e['id'] in kept_ids]
        idx['u'] = now.astimezone(dt.timezone(dt.timedelta(hours=-8))).isoformat(timespec='seconds')
        writes.append((path, pre + '=' + dumps(idx) + ';'))
        print(f'{os.path.basename(path)}: {before} -> {len(idx["e"])}')

    print(f'cutoff {cutoff}: removed {removed_total} ended events, {len(kept_ids)} remain')
    if args.dry_run:
        print('dry run: nothing written')
        return
    for path, content in writes:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)


if __name__ == '__main__':
    main()
