-- KUBO visit statistics (no cookies, no IP addresses stored).
-- Run once in Supabase SQL Editor. See results in Table Editor -> stats_* views.

create table if not exists public.visits (
  id        bigserial primary key,
  at        timestamptz not null default now(),
  path      text,
  ref       text,
  country   text,
  lang      text,
  tz        text,
  device    text,
  browser   text,
  os        text,
  screen    text,
  member    boolean not null default false,
  new_today boolean not null default false
);
create index if not exists visits_at on public.visits (at);
alter table public.visits enable row level security;
drop policy if exists "anyone can log a visit" on public.visits;
create policy "anyone can log a visit" on public.visits for insert to anon, authenticated with check (true);
grant insert on public.visits to anon, authenticated;
grant usage on sequence public.visits_id_seq to anon, authenticated;

-- fill in the visitor's country from the request (Cloudflare header), keep fields short
create or replace function public.visits_fill() returns trigger language plpgsql security definer set search_path = public as $$
declare h json := nullif(current_setting('request.headers', true), '')::json;
begin
  new.at := now();
  new.country := upper(left(coalesce(h->>'cf-ipcountry', h->>'x-country', new.country, '??'), 2));
  new.path := left(new.path, 200);  new.ref := left(new.ref, 200);
  new.lang := left(new.lang, 20);   new.tz := left(new.tz, 60);
  new.device := left(new.device, 20); new.browser := left(new.browser, 30);
  new.os := left(new.os, 30); new.screen := left(new.screen, 20);
  return new;
end $$;
drop trigger if exists visits_fill on public.visits;
create trigger visits_fill before insert on public.visits for each row execute function public.visits_fill();

-- ---------- stats views (last 30 days unless noted) ----------
create or replace view public.stats_overview with (security_invoker = true) as
select
  (select count(*) from visits where at > now() - interval '1 day')                     as views_24h,
  (select count(*) filter (where new_today) from visits where at > now() - interval '1 day') as visitors_24h,
  (select count(*) from visits where at > now() - interval '30 days')                   as views_30d,
  (select count(*) filter (where new_today) from visits where at > now() - interval '30 days') as daily_visitors_30d,
  (select count(*) from visits)                                                         as views_all_time,
  (select count(*) from profiles)                                                       as members,
  (select count(*) from profiles where newsletter)                                      as newsletter_members,
  (select count(*) from profiles where created_at > now() - interval '7 days')          as new_members_7d;

create or replace view public.stats_daily with (security_invoker = true) as
select (at at time zone 'America/Los_Angeles')::date as day, count(*) as views,
       count(*) filter (where new_today) as visitors, count(*) filter (where member) as member_views
from visits group by 1 order by 1 desc;

create or replace view public.stats_countries with (security_invoker = true) as
select country, count(*) as views, count(*) filter (where new_today) as visitors
from visits where at > now() - interval '30 days' group by 1 order by 2 desc;

create or replace view public.stats_pages with (security_invoker = true) as
select path, count(*) as views, count(*) filter (where new_today) as visitors
from visits where at > now() - interval '30 days' group by 1 order by 2 desc;

create or replace view public.stats_referrers with (security_invoker = true) as
select coalesce(nullif(ref, ''), '(direct)') as source, count(*) as views
from visits where at > now() - interval '30 days' group by 1 order by 2 desc;

create or replace view public.stats_devices with (security_invoker = true) as
select device, os, browser, count(*) as views
from visits where at > now() - interval '30 days' group by 1, 2, 3 order by 4 desc;

create or replace view public.stats_screens with (security_invoker = true) as
select screen, count(*) as views from visits where at > now() - interval '30 days' group by 1 order by 2 desc;

create or replace view public.stats_languages with (security_invoker = true) as
select lang, count(*) as views from visits where at > now() - interval '30 days' group by 1 order by 2 desc;

create or replace view public.stats_timezones with (security_invoker = true) as
select tz, count(*) as views from visits where at > now() - interval '30 days' group by 1 order by 2 desc;

create or replace view public.stats_hours with (security_invoker = true) as
select extract(hour from at at time zone 'America/Los_Angeles')::int as hour_la, count(*) as views
from visits where at > now() - interval '30 days' group by 1 order by 1;

create or replace view public.stats_members_by_region with (security_invoker = true) as
select region, count(*) as members, count(*) filter (where newsletter) as newsletter
from profiles group by 1 order by 2 desc;

create or replace view public.stats_members_by_interest with (security_invoker = true) as
select i as interest, count(*) as members from profiles, unnest(interests) i group by 1 order by 2 desc;

create or replace view public.stats_members_by_age with (security_invoker = true) as
select case when a < 21 then '18-20' when a < 25 then '21-24' when a < 30 then '25-29' when a < 35 then '30-34'
            when a < 45 then '35-44' when a < 55 then '45-54' else '55+' end as age, count(*) as members
from (select extract(year from age(birthday))::int a from profiles) x group by 1 order by 1;

create or replace view public.stats_signups_daily with (security_invoker = true) as
select (created_at at time zone 'America/Los_Angeles')::date as day, count(*) as signups,
       count(*) filter (where newsletter) as newsletter_optins
from profiles group by 1 order by 1 desc;

-- stats are private: only you (in the Supabase dashboard) can read them
revoke all on public.stats_overview, public.stats_daily, public.stats_countries, public.stats_pages,
  public.stats_referrers, public.stats_devices, public.stats_screens, public.stats_languages,
  public.stats_timezones, public.stats_hours, public.stats_members_by_region, public.stats_members_by_interest,
  public.stats_members_by_age, public.stats_signups_daily from anon, authenticated;

-- ---------- private stats page (kubo.today/stats/) ----------
-- Only member accounts listed in "admins" can load the stats.
create table if not exists public.admins (id uuid primary key references auth.users (id) on delete cascade);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create or replace function public.kubo_stats(days int default 30)
returns json language plpgsql security definer set search_path = public as $$
declare since timestamptz := now() - make_interval(days => greatest(1, least(days, 3650)));
begin
  if not exists (select 1 from admins where id = auth.uid()) then
    raise exception 'not_admin:%', coalesce(auth.uid()::text, 'signed-out');
  end if;
  return json_build_object(
    'days', days,
    'overview', (select row_to_json(o) from stats_overview o),
    'range', json_build_object(
      'views', (select count(*) from visits where at > since),
      'visitors', (select count(*) filter (where new_today) from visits where at > since),
      'member_views', (select count(*) filter (where member) from visits where at > since),
      'signups', (select count(*) from profiles where created_at > since)),
    'daily', (select coalesce(json_agg(d order by d.day), '[]') from (
        select (at at time zone 'America/Los_Angeles')::date as day, count(*) views, count(*) filter (where new_today) visitors
        from visits where at > since group by 1) d),
    'countries', (select coalesce(json_agg(x), '[]') from (select country k, count(*) v, count(*) filter (where new_today) u from visits where at > since group by 1 order by 2 desc) x),
    'pages', (select coalesce(json_agg(x), '[]') from (select path k, count(*) v, count(*) filter (where new_today) u from visits where at > since group by 1 order by 2 desc limit 50) x),
    'sources', (select coalesce(json_agg(x), '[]') from (select coalesce(nullif(ref, ''), '(direct)') k, count(*) v from visits where at > since group by 1 order by 2 desc limit 50) x),
    'devices', (select coalesce(json_agg(x), '[]') from (select device k, count(*) v from visits where at > since group by 1 order by 2 desc) x),
    'browsers', (select coalesce(json_agg(x), '[]') from (select browser k, count(*) v from visits where at > since group by 1 order by 2 desc) x),
    'os', (select coalesce(json_agg(x), '[]') from (select os k, count(*) v from visits where at > since group by 1 order by 2 desc) x),
    'screens', (select coalesce(json_agg(x), '[]') from (select screen k, count(*) v from visits where at > since group by 1 order by 2 desc limit 20) x),
    'languages', (select coalesce(json_agg(x), '[]') from (select lang k, count(*) v from visits where at > since group by 1 order by 2 desc limit 30) x),
    'timezones', (select coalesce(json_agg(x), '[]') from (select tz k, count(*) v from visits where at > since group by 1 order by 2 desc limit 40) x),
    'hours', (select coalesce(json_agg(x order by x.k), '[]') from (select extract(hour from at at time zone 'America/Los_Angeles')::int k, count(*) v from visits where at > since group by 1) x),
    'member_regions', (select coalesce(json_agg(x), '[]') from (select region k, count(*) v, count(*) filter (where newsletter) u from profiles group by 1 order by 2 desc) x),
    'member_interests', (select coalesce(json_agg(x), '[]') from (select i k, count(*) v from profiles, unnest(interests) i group by 1 order by 2 desc) x),
    'member_ages', (select coalesce(json_agg(x order by x.k), '[]') from (select age k, members v from stats_members_by_age) x),
    'signups_daily', (select coalesce(json_agg(x order by x.k), '[]') from (select (created_at at time zone 'America/Los_Angeles')::date k, count(*) v from profiles where created_at > since group by 1) x)
  );
end $$;
revoke all on function public.kubo_stats(int) from public, anon;
grant execute on function public.kubo_stats(int) to authenticated;
