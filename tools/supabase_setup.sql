-- NOTE: member sign-up now uses the KUBO's Korner accounts (see a/kk-auth.js); this file is kept for reference.
-- KUBO member profiles. Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Every sign-up on kubo.today creates a row here automatically.

create table if not exists public.profiles (
  id                    uuid primary key references auth.users (id) on delete cascade,
  email                 text not null,
  first_name            text not null,
  last_name             text not null,
  birthday              date not null,
  phone                 text not null,
  region                text not null,
  interests             text[] not null default '{}',
  terms_version         text not null,
  terms_accepted_at     timestamptz not null default now(),
  newsletter            boolean not null default false,
  newsletter_consent_at timestamptz,
  created_at            timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- members can see and edit only their own profile; nobody can read the list from the website
drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- copy the sign-up form into profiles; refuse sign-ups that skip the terms or are under 18
create or replace function public.handle_new_member()
returns trigger language plpgsql security definer set search_path = public as $$
declare m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  if coalesce((m->>'terms_accepted')::boolean, false) is not true then
    raise exception 'You must agree to the Terms & Conditions.';
  end if;
  if (m->>'birthday')::date > (current_date - interval '18 years') then
    raise exception 'You need to be 18 or older to join KUBO.';
  end if;
  insert into public.profiles (id, email, first_name, last_name, birthday, phone, region, interests,
                               terms_version, newsletter, newsletter_consent_at)
  values (new.id, new.email, m->>'first_name', m->>'last_name', (m->>'birthday')::date, m->>'phone', m->>'region',
          coalesce(array(select jsonb_array_elements_text(m->'interests')), '{}'),
          coalesce(m->>'terms_version', 'unknown'),
          coalesce((m->>'newsletter')::boolean, false),
          case when coalesce((m->>'newsletter')::boolean, false) then now() end);
  return new;
end $$;

drop trigger if exists on_member_signup on auth.users;
create trigger on_member_signup after insert on auth.users
  for each row execute function public.handle_new_member();

-- newsletter list: Table Editor -> newsletter_list -> Export to CSV
create or replace view public.newsletter_list with (security_invoker = true) as
  select email, first_name, last_name, region, interests, newsletter_consent_at
  from public.profiles where newsletter order by newsletter_consent_at;
revoke all on public.newsletter_list from anon, authenticated;

-- members can read/update their own row (needed on newer projects)
grant select, update on public.profiles to authenticated;
