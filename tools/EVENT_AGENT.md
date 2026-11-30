# kubo.today event refresh — agent instructions

This replaces the old Grok bot. Run every 3 hours against this repository.
The site is static (GitHub Pages); pushing to `main` publishes it within minutes.

## Each run

1. `git pull` to get the latest data.
2. Remove ended events: `python3 tools/prune_expired.py`
3. Find new upcoming events (next ~60 days) for the regions listed by
   `python3 tools/add_events.py --regions`. Rotate through regions so each run
   covers a few of them rather than all 39; favour the busiest regions
   (`ny`, `la`, `bay`, `uk`, `mia`, `tx`, `au`, `jp`).
   Sources the site already uses, by volume: ra.co, jambase.com, 19hz.info,
   moshtix.com.au, quicket.co.za, eventbrite.com, computicket.com,
   ticketmelon.com, songkick.com, ticketweb.com, ticketbox.vn, dice.fm,
   eplus.jp, plus venue and city calendar sites.
4. Write the new events to a JSON list (one object per event) and run
   `python3 tools/add_events.py new_events.json --dry-run`, check the output,
   then run it again without `--dry-run`. Duplicates and past events are
   skipped automatically. Delete `new_events.json` afterwards.
5. Commit with a message like `Refresh events: +N (regions)` and push to `main`.

## Event fields

Required: `r` region code, `n` name, `s` start `YYYY-MM-DD`, `v` venue with
address, `a` area/neighbourhood, `c` category, `u` event page URL, `src`
source domain.

Common optional: `e` end date (defaults to `s`), `t` time text such as
`"10pm–4am"`, `p` price text such as `"$20-40"` or `"Free"`, `tix` ticket URL,
`g` genre (`Electronic/Dance`, `Rock`, `Hip-Hop/Rap`, `Jazz`, `Classical`,
`Pop`, `Indie/Alternative`, `Metal/Punk`, `Reggae/Island`, `Other`), `age`
minimum age as a number, `d` short description, `img` image URL. In Japan
add `nj`/`vj` (Japanese name/venue); in Taiwan `nz`/`vz`.

Categories already in use: Live Music, Nightlife, Arts & Theater, Comedy,
Sports, Markets, Holiday, plus a few others; reuse an existing one.

## Rules

- Only add events you found on a real page during this run; never invent or
  guess details. Leave an optional field out rather than guess it.
- Use the event's own page for `u`; ticket link in `tix` when different.
- Don't edit HTML or other `a/` files; only the two tools above change data.
