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
   **Eventbrite every run (all regions).** Eventbrite's search pages block
   automated requests, so use the scanner, which reads Eventbrite's public
   event sitemap and only pages it hasn't checked before:
   `python3 tools/eventbrite_scan.py --out eb_events.json --limit 300`
   Review every candidate before adding: drop low-value listings (private
   dinners, generic bar specials, classes, webinars, MLM/networking, kids'
   craft sessions), fix `c`, add `g`, `p` (price, from the page; the scanner
   leaves it out) and `age` where the page says so, then add the good ones with
   `add_events.py` (step 4). Commit `tools/.eventbrite_seen.json` with the data
   so the next run skips pages already checked. If the scanner reports it was
   blocked, fall back to web searches such as
   `site:eventbrite.com <city> <festival|street fair|reggae|seed swap> <month>`
   and read the event pages directly. Also search Eventbrite this way for the
   KUBO Pick themes below in the California regions (`bay`, `la`, `sd`, `sac`,
   `nc`, `cc`, `socal`) every run.

4. Write the new events to a JSON list (one object per event) and run
   `python3 tools/add_events.py new_events.json --dry-run`, check the output,
   then run it again without `--dry-run`. Duplicates and past events are
   skipped automatically. Every event needs `img` set to its **official** picture
   or graphic whenever one exists (see the image rule below). Delete `new_events.json` afterwards.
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
   (timeout, 5xx, bot block) is not proof of cancellation on its own.

   **Blocked pages are common** (AXS, Ticketmaster, Live Nation, some
   Eventbrite pages return 403 to automated fetches). When the event page
   can't be read, don't stop there:
   - Web-search `"<event name>" <venue> cancelled` (and `postponed`). Search
     result titles/snippets from the ticketer's own page (e.g. a title or
     snippet showing a cancelled status on axs.com or ticketmaster.com) count
     as the event page saying so.
   - Check the venue's own website calendar (e.g. thewarfieldtheatre.com,
     the venue's /events page), which is usually not blocked.
   - Remove the event when the ticketer's own page **or** the venue's own
     calendar says cancelled. Aggregators (Bandsintown, Songkick, concert
     listing and resale sites) often lag behind: they never outweigh the
     venue or primary ticketer, and on their own are not enough to remove.

   **Sweep for cancellations every run.** Besides the soonest events, for each
   region also web-search `<city> concert cancelled` / `show cancelled` /
   `event cancelled` news from the last two weeks, and check any big shows in
   the next 60 days that match (headline acts, holiday parties, festivals).
6. Commit with a message like
   `Refresh events: +N added, ~M updated, -K cancelled (regions)` and push to
   `main` (include `tools/.eventbrite_seen.json`). If `git push` is rejected because the cleanup workflow pushed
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

- **Image rule: use the official event picture or graphic whenever possible.**
  Order of preference: (1) the event page's own image: its og:image / share
  image, or the poster/flyer shown on the page; (2) the same event's image on
  its ticket page (`tix`) or the venue's listing; (3) only if neither exists,
  leave `img` out; `tools/artist_images.py` adds an artist photo as a fallback
  and `tools/fetch_images.py` later swaps it for an official image if one
  appears. Always https, never a site logo, favicon or generic banner reused
  across many events. When re-checking an event (step 5) whose `img` is
  missing or is an artist photo (`dzcdn.net`), add the official image with
  `{"set": {"img": "..."}}` if the page has one.

- **Seed swaps are always KUBO Picks.** Seed swaps, seed shows, seed raves,
  seed exchanges/expos and seed libraries (e.g. Terpnami in the Bay Area)
  should be found and added in every region, and get `"pick": 1, "kpick": 1`
  (featured pick, always shown in the KUBO Picks row). The site
  also makes any event whose name matches these words a featured KUBO Pick
  automatically. Other automatic picks by name/category: cannabis, reggae,
  hip-hop, music festivals, street fairs, food and beer festivals; look for
  these on Eventbrite and the other sources first.
- Only add events you found on a real page during this run; never invent or
  guess details. Leave an optional field out rather than guess it.
- Use the event's own page for `u`; ticket link in `tix` when different.
- Don't edit HTML or other `a/` files; only the tools
  (`prune_expired.py`, `add_events.py`, `update_events.py`) change data.
  `eventbrite_scan.py` only finds candidates; it never changes data itself.
