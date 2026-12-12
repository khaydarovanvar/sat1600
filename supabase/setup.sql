-- SAT1600 database setup: paste this whole file into Supabase → SQL Editor → New query → Run.
-- Generated from supabase/migrations/0001–0003. Run it once, on a new project.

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
