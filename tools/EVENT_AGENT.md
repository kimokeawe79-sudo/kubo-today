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
5. Re-check existing events in the same regions for cancellations and
   changes. `python3 tools/update_events.py --list <region> --days 21` lists
   upcoming events soonest first with their URLs. Open the event pages
   (soonest first, roughly 15–25 per region per run) and look for:
   - **Cancelled**, called off, page gone (404 / "event not found"), or
     postponed with no new date → remove it.
   - **Changed** date, time, venue, price, or ticket link → update it.
     A postponed event with a new date is an update of `s`/`e`, not a removal.
   Write the results to `changes.json`, for example:
   `[{"id": "ny-some-show-2026-12-04", "remove": true, "reason": "cancelled"},
     {"id": "la-other-show-2026-12-10", "set": {"s": "2026-12-17", "t": "8pm"}}]`
   Run `python3 tools/update_events.py changes.json --dry-run`, check it, then
   run it for real. Delete `changes.json` afterwards.
   Only remove or change an event when its page (or the official
   venue/promoter page) clearly says so. A page that fails to load once
   (timeout, 5xx, bot block) is not proof of cancellation: leave it alone.
6. Commit with a message like
   `Refresh events: +N added, ~M updated, -K cancelled (regions)` and push to
   `main`. If `git push` is rejected because the cleanup workflow pushed
   first, run `git pull --rebase` and push again.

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
- Don't edit HTML or other `a/` files; only the three tools
  (`prune_expired.py`, `add_events.py`, `update_events.py`) change data.
