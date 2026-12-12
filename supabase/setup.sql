-- SAT1600 database setup: paste this whole file into Supabase → SQL Editor → New query → Run.
-- Generated from supabase/migrations/0001–0005. Run it once, on a new project.

-- ===== migrations/0001_init.sql =====
-- SAT1600 initial schema (Supabase PostgreSQL).
-- Every table is protected by row-level security: a signed-in student can read and write only their own rows.

create extension if not exists "pgcrypto";

-- Profile: one row per auth user.
create table if not exists public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  full_name     text check (char_length(full_name) <= 60),
  nickname      text unique check (nickname ~ '^[A-Za-z0-9_]{3,20}$'),
  ui_lang       text not null default 'en' check (ui_lang in ('en', 'ru', 'uz')),
  content_lang  text not null default 'en' check (content_lang in ('en', 'ru', 'uz')),
  target_score  int check (target_score between 400 and 1600),
  exam_date     date,
  study_days    smallint[] default '{1,2,3,4,5}',
  daily_minutes smallint default 45 check (daily_minutes between 5 and 300),
  reminder_time time default '19:00',
  show_profile  boolean not null default true,
  show_progress boolean not null default true,
  show_streak   boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- Key-value progress that mirrors the web app's local storage keys (att, act, bm, voc, mocks, plan, ...).
-- Changing the interface language never touches these rows, so progress is kept.
create table if not exists public.progress_kv (
  user_id    uuid not null references auth.users (id) on delete cascade,
  key        text not null check (char_length(key) <= 32),
  value      jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

-- Answered questions, one row each, for analytics queries.
create table if not exists public.attempts (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  question_id text not null,
  choice      smallint not null check (choice between 0 and 3),
  correct     boolean not null,
  ms          int not null default 0 check (ms >= 0),
  source      text not null check (source in ('diag', 'practice', 'mock')),
  mock_id     uuid,
  answered_at timestamptz not null default now()
);
create index if not exists attempts_user_time on public.attempts (user_id, answered_at desc);

-- Completed mock tests. Scores are unofficial estimates (method recorded).
create table if not exists public.mock_results (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users (id) on delete cascade,
  test_type    text not null check (test_type in ('full', 'math', 'rw')),
  items        text[] not null,
  answers      jsonb not null default '{}',
  times_ms     jsonb not null default '{}',
  duration_ms  int not null default 0,
  method       text not null default 'v0',
  completed_at timestamptz not null default now()
);
create index if not exists mock_results_user on public.mock_results (user_id, completed_at desc);

-- Saved questions, lessons and words.
create table if not exists public.bookmarks (
  user_id    uuid not null references auth.users (id) on delete cascade,
  item_type  text not null check (item_type in ('q', 'lesson', 'word')),
  item_id    text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, item_type, item_id)
);

-- Row-level security
alter table public.profiles     enable row level security;
alter table public.progress_kv  enable row level security;
alter table public.attempts     enable row level security;
alter table public.mock_results enable row level security;
alter table public.bookmarks    enable row level security;

create policy "own profile"      on public.profiles     for all using (auth.uid() = id)      with check (auth.uid() = id);
create policy "own progress"     on public.progress_kv  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own attempts"     on public.attempts     for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own mock results" on public.mock_results for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own bookmarks"    on public.bookmarks    for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Public view for profile previews: nickname only, and progress/streak only when the student allows it.
create or replace view public.public_profiles with (security_invoker = false) as
  select p.nickname,
         case when p.show_progress then p.target_score end as target_score
  from public.profiles p
  where p.show_profile and p.nickname is not null;
grant select on public.public_profiles to anon, authenticated;

-- Create a profile row when a user signs up.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name) values (new.id, left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 60))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Keep updated_at current.
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();
create trigger progress_touch before update on public.progress_kv for each row execute function public.touch_updated_at();

-- ===== migrations/0002_progress_limits.sql =====
-- Guard rails for synced progress: tidy key names and a size cap per value (about 2 MB),
-- so one account can't fill the database by accident or on purpose.
alter table public.progress_kv
  drop constraint if exists progress_kv_key_format,
  add constraint progress_kv_key_format check (key ~ '^[a-z][a-z0-9_]{0,31}$'),
  drop constraint if exists progress_kv_value_size,
  add constraint progress_kv_value_size check (pg_column_size(value) <= 2000000);

-- Google and Apple send the name as "full_name" or "name".
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''), 60))
  on conflict (id) do nothing;
  return new;
end $$;

-- ===== migrations/0003_api_grants.sql =====
-- Let the website's signed-in students use these tables through the Data API.
-- Row-level security (0001) still limits every student to their own rows.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.profiles, public.progress_kv, public.attempts, public.mock_results, public.bookmarks to authenticated;
grant select on public.public_profiles to anon, authenticated;
-- Real admin access. Roles live in the database; the website only shows admin pages to accounts listed here.
-- Nobody can write this table directly: changes go through set_admin_role(), which checks the caller's own role.

create table if not exists public.admin_roles (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  role       text not null check (role in ('super','admin','instructor','content','editor','support','finance','analyst')),
  granted_by uuid references auth.users (id) on delete set null,
  granted_at timestamptz not null default now()
);
alter table public.admin_roles enable row level security;
drop policy if exists "admin_roles: read own" on public.admin_roles;
create policy "admin_roles: read own" on public.admin_roles for select to authenticated using (user_id = auth.uid());

create table if not exists public.admin_log (
  id         bigserial primary key,
  at         timestamptz not null default now(),
  actor      uuid references auth.users (id) on delete set null,
  action     text not null,
  target     uuid,
  detail     jsonb not null default '{}'::jsonb
);
alter table public.admin_log enable row level security;

-- The caller's admin role, or null for students.
create or replace function public.my_admin_role() returns text
language sql stable security definer set search_path = public as $$
  select role from public.admin_roles where user_id = auth.uid()
$$;

drop policy if exists "admin_log: super and admin read" on public.admin_log;
create policy "admin_log: super and admin read" on public.admin_log for select to authenticated
  using (public.my_admin_role() in ('super','admin'));

-- Team list for the Roles & Accounts page (super admins and admins only).
create or replace function public.list_admins()
returns table (user_id uuid, email text, name text, telegram text, role text, granted_at timestamptz, last_sign_in timestamptz)
language plpgsql stable security definer set search_path = public, auth as $$
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin') then raise exception 'forbidden'; end if;
  return query
    select r.user_id,
           case when u.email like '%@telegram.sat1600.invalid' then null else u.email::text end,
           coalesce(u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'name'),
           u.raw_user_meta_data->>'telegram_username',
           r.role, r.granted_at, u.last_sign_in_at
    from public.admin_roles r join auth.users u on u.id = r.user_id
    order by array_position(array['super','admin','instructor','content','editor','support','finance','analyst'], r.role), u.email;
end $$;

-- Give, change or remove (new_role = null) someone's admin role.
-- who: the account's email, or @username for a Telegram account. The person must have signed in to SAT1600 once.
create or replace function public.set_admin_role(who text, new_role text)
returns void language plpgsql volatile security definer set search_path = public, auth as $$
declare
  me text := public.my_admin_role();
  target uuid;
  cur text;
  w text := lower(trim(coalesce(who, '')));
begin
  if coalesce(me, '') not in ('super','admin') then raise exception 'forbidden'; end if;
  if new_role is not null and new_role not in ('super','admin','instructor','content','editor','support','finance','analyst') then raise exception 'bad_role'; end if;
  if w like '@%' then
    select id into target from auth.users where lower(raw_user_meta_data->>'telegram_username') = substr(w, 2) limit 1;
  else
    select id into target from auth.users where lower(email) = w limit 1;
  end if;
  if target is null then raise exception 'no_account'; end if;
  if target = auth.uid() then raise exception 'self'; end if;
  select role into cur from public.admin_roles where user_id = target;
  -- admins manage everyone below them; only super admins create or change admins and super admins
  if me = 'admin' and (new_role in ('super','admin') or cur in ('super','admin')) then raise exception 'not_allowed'; end if;
  if new_role is null then
    delete from public.admin_roles where user_id = target;
  else
    insert into public.admin_roles (user_id, role, granted_by) values (target, new_role, auth.uid())
    on conflict (user_id) do update set role = excluded.role, granted_by = excluded.granted_by, granted_at = now();
  end if;
  insert into public.admin_log (actor, action, target, detail)
    values (auth.uid(), case when new_role is null then 'role.remove' else 'role.set' end, target, jsonb_build_object('from', cur, 'to', new_role));
end $$;

revoke all on function public.my_admin_role() from public, anon;
revoke all on function public.list_admins() from public, anon;
revoke all on function public.set_admin_role(text, text) from public, anon;
grant execute on function public.my_admin_role() to authenticated;
grant execute on function public.list_admins() to authenticated;
grant execute on function public.set_admin_role(text, text) to authenticated;
grant select on public.admin_roles to authenticated;
grant select on public.admin_log to authenticated;

-- ===== migrations/0005_ai_tutor.sql =====
-- AI tutor: a daily message allowance per student, so one account can't run up the AI bill.
-- The edge function "ai-tutor" calls ai_tutor_take() with the student's own sign-in before every AI reply.

create table if not exists public.ai_usage (
  user_id  uuid not null references auth.users (id) on delete cascade,
  day      date not null default (now() at time zone 'utc')::date,
  messages int  not null default 0 check (messages >= 0),
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;
drop policy if exists "ai_usage: read own" on public.ai_usage;
create policy "ai_usage: read own" on public.ai_usage for select to authenticated using (user_id = auth.uid());
-- No insert/update policy: the count only changes through ai_tutor_take().

-- Counts one AI message for the caller. Returns how many are left today, or -1 when the allowance is used up.
create or replace function public.ai_tutor_take(p_limit int default 40) returns int
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  today date := (now() at time zone 'utc')::date;
  n int;
begin
  if me is null then raise exception 'not signed in' using errcode = '28000'; end if;
  p_limit := greatest(1, least(coalesce(p_limit, 40), 500));
  insert into public.ai_usage (user_id, day, messages) values (me, today, 1)
  on conflict (user_id, day) do update set messages = ai_usage.messages + 1
    where ai_usage.messages < p_limit
  returning messages into n;
  if n is null then return -1; end if;
  return p_limit - n;
end $$;

revoke all on function public.ai_tutor_take(int) from public, anon;
grant execute on function public.ai_tutor_take(int) to authenticated;
grant select on public.ai_usage to authenticated;
