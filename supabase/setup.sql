-- SAT1600 database setup: paste this whole file into Supabase → SQL Editor → New query → Run.
-- Generated from supabase/migrations/0001–0006. Run it once, on a new project.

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

-- ===== migrations/0006_connect.sql =====
-- SAT1600 Connect, part 1: usernames, friend codes, privacy, friendships, blocks and reports.
-- Students never write these tables directly: every action goes through the connect_* functions,
-- which enforce the rules (no self-requests, no duplicates, blocks cut both ways, daily limits).

-- 1) Profile extensions ------------------------------------------------------
alter table public.profiles
  add column if not exists username     text,
  add column if not exists friend_code  text,
  add column if not exists avatar       text,
  add column if not exists bio          text,
  add column if not exists interests    text[] not null default '{}',
  add column if not exists privacy      jsonb  not null default '{}'::jsonb,
  add column if not exists discoverable boolean not null default true,
  add column if not exists joined_at    timestamptz not null default now();

alter table public.profiles drop constraint if exists profiles_username_format;
alter table public.profiles add constraint profiles_username_format
  check (username is null or username ~ '^[a-z0-9_]{3,20}$');
alter table public.profiles drop constraint if exists profiles_avatar_len;
alter table public.profiles add constraint profiles_avatar_len check (avatar is null or char_length(avatar) <= 16);
alter table public.profiles drop constraint if exists profiles_bio_len;
alter table public.profiles add constraint profiles_bio_len check (bio is null or char_length(bio) <= 200);

create unique index if not exists profiles_username_key    on public.profiles (lower(username)) where username is not null;
create unique index if not exists profiles_friend_code_key on public.profiles (friend_code)     where friend_code is not null;

-- 2) Tables ------------------------------------------------------------------
create table if not exists public.friendships (
  user_lo      uuid not null references auth.users (id) on delete cascade,
  user_hi      uuid not null references auth.users (id) on delete cascade,
  requester    uuid not null,
  status       text not null check (status in ('pending','accepted')),
  created_at   timestamptz not null default now(),
  responded_at timestamptz,
  primary key (user_lo, user_hi),
  check (user_lo < user_hi),
  check (requester = user_lo or requester = user_hi)
);
create index if not exists friendships_hi on public.friendships (user_hi);
alter table public.friendships enable row level security;

create table if not exists public.user_blocks (
  blocker    uuid not null references auth.users (id) on delete cascade,
  blocked    uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker, blocked),
  check (blocker <> blocked)
);
create index if not exists user_blocks_blocked on public.user_blocks (blocked);
alter table public.user_blocks enable row level security;

create table if not exists public.social_reports (
  id          uuid primary key default gen_random_uuid(),
  reporter    uuid not null references auth.users (id) on delete cascade,
  target      uuid references auth.users (id) on delete set null,
  kind        text not null check (kind in ('user','message','group')),
  reason      text not null check (reason in ('behavior','harassment','spam','impersonation','cheating','other')),
  detail      text check (detail is null or char_length(detail) <= 1000),
  context     text check (context is null or char_length(context) <= 1000),
  status      text not null default 'open' check (status in ('open','reviewing','resolved','dismissed')),
  resolution  text check (resolution is null or char_length(resolution) <= 500),
  created_at  timestamptz not null default now(),
  resolved_at timestamptz,
  resolved_by uuid references auth.users (id) on delete set null
);
create index if not exists social_reports_status on public.social_reports (status, created_at desc);
alter table public.social_reports enable row level security;

-- Moderators read and update reports; students use the functions below.
drop policy if exists "reports: staff read" on public.social_reports;
create policy "reports: staff read" on public.social_reports for select to authenticated
  using (public.my_admin_role() in ('super','admin','support'));
drop policy if exists "reports: staff update" on public.social_reports;
create policy "reports: staff update" on public.social_reports for update to authenticated
  using (public.my_admin_role() in ('super','admin','support'))
  with check (public.my_admin_role() in ('super','admin','support'));

-- 3) Helpers -----------------------------------------------------------------
-- True when either side blocks the other.
create or replace function public.connect_blocked_pair(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_blocks
                 where (blocker = a and blocked = b) or (blocker = b and blocked = a))
$$;

-- The public card for a profile row (never email, phone or progress).
create or replace function public.connect_card_of(p public.profiles) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'id', p.id, 'username', p.username, 'name', nullif(p.full_name, ''),
    'avatar', p.avatar, 'interests', to_jsonb(coalesce(p.interests, '{}')),
    'since', p.joined_at)
$$;

-- Relation between me and someone: none | out | in | friends.
create or replace function public.connect_rel(me uuid, other uuid) returns text
language sql stable security definer set search_path = public as $$
  select coalesce((
    select case when f.status = 'accepted' then 'friends'
                when f.requester = me then 'out' else 'in' end
    from public.friendships f
    where f.user_lo = least(me, other) and f.user_hi = greatest(me, other)), 'none')
$$;

-- 4) My own Connect profile --------------------------------------------------
create or replace function public.connect_me() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid(); p public.profiles;
begin
  if me is null then raise exception 'signin'; end if;
  select * into p from public.profiles where id = me;
  if not found then return null; end if;
  return public.connect_card_of(p) || jsonb_build_object(
    'friend_code', p.friend_code, 'bio', p.bio, 'discoverable', p.discoverable, 'privacy', p.privacy,
    'friends',  (select count(*) from public.friendships f where f.status = 'accepted' and me in (f.user_lo, f.user_hi)),
    'incoming', (select count(*) from public.friendships f where f.status = 'pending' and me in (f.user_lo, f.user_hi) and f.requester <> me));
end $$;

-- Save Connect profile settings. Null arguments keep the current value.
create or replace function public.connect_setup(
  p_username text default null, p_avatar text default null, p_bio text default null,
  p_interests text[] default null, p_discoverable boolean default null, p_privacy jsonb default null)
returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); u text; code text; tries int := 0;
begin
  if me is null then raise exception 'signin'; end if;
  if p_username is not null then
    u := lower(trim(p_username));
    if u !~ '^[a-z0-9_]{3,20}$' then raise exception 'username_bad'; end if;
    if exists (select 1 from public.profiles where lower(username) = u and id <> me) then
      raise exception 'username_taken';
    end if;
    update public.profiles set username = u where id = me;
  end if;
  if p_avatar is not null then update public.profiles set avatar = left(p_avatar, 16) where id = me; end if;
  if p_bio is not null then update public.profiles set bio = left(p_bio, 200) where id = me; end if;
  if p_interests is not null then
    update public.profiles set interests = (select coalesce(array_agg(left(x, 24)), '{}')
      from (select distinct unnest(p_interests) x limit 8) t) where id = me;
  end if;
  if p_discoverable is not null then update public.profiles set discoverable = p_discoverable where id = me; end if;
  if p_privacy is not null then
    if coalesce(p_privacy->>'requests', 'everyone') not in ('everyone','nobody')
       or coalesce(p_privacy->>'profile', 'everyone') not in ('everyone','friends') then
      raise exception 'privacy_bad';
    end if;
    update public.profiles set privacy = jsonb_build_object(
      'requests', coalesce(p_privacy->>'requests', 'everyone'),
      'profile',  coalesce(p_privacy->>'profile',  'everyone')) where id = me;
  end if;
  -- A friend code is minted the first time the profile is saved.
  if (select friend_code from public.profiles where id = me) is null then
    loop
      tries := tries + 1;
      code := 'SAT1600-' || array_to_string(array(
        select substr('23456789ABCDEFGHJKMNPQRSTUVWXYZ', 1 + floor(random() * 31)::int, 1) from generate_series(1, 5)), '');
      begin
        update public.profiles set friend_code = code where id = me;
        exit;
      exception when unique_violation then
        if tries > 20 then raise; end if;
      end;
    end loop;
  end if;
  return public.connect_me();
end $$;

-- 5) Discovery ---------------------------------------------------------------
-- Search by username, name or exact friend code. Only discoverable students appear,
-- except an exact friend-code match, which the owner shared on purpose.
create or replace function public.connect_search(q text default '') returns setof jsonb
language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid(); s text := trim(coalesce(q, ''));
begin
  if me is null then raise exception 'signin'; end if;
  if upper(s) ~ '^SAT1600-[0-9A-Z]{5}$' then
    return query select public.connect_card_of(p) || jsonb_build_object('rel', public.connect_rel(me, p.id))
      from public.profiles p
      where p.friend_code = upper(s) and p.id <> me and not public.connect_blocked_pair(me, p.id);
    return;
  end if;
  return query select public.connect_card_of(p) || jsonb_build_object('rel', public.connect_rel(me, p.id))
    from public.profiles p
    where p.id <> me and p.discoverable and p.username is not null
      and not public.connect_blocked_pair(me, p.id)
      and (s = '' or p.username ilike '%' || s || '%' or p.full_name ilike '%' || s || '%')
    order by (public.connect_rel(me, p.id) = 'friends'), p.joined_at desc
    limit 24;
end $$;

-- One student's public profile, respecting their privacy choice.
create or replace function public.connect_profile(p_id uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid(); p public.profiles; rel text; priv text;
begin
  if me is null then raise exception 'signin'; end if;
  select * into p from public.profiles where id = p_id;
  if not found or exists (select 1 from public.user_blocks where blocker = p_id and blocked = me) then
    return null;  -- someone who blocked me is simply not found
  end if;
  rel := public.connect_rel(me, p.id);
  priv := coalesce(p.privacy->>'profile', 'everyone');
  if p.id <> me and priv = 'friends' and rel <> 'friends' then
    return public.connect_card_of(p) || jsonb_build_object('rel', rel, 'limited', true,
      'blocked_by_me', exists (select 1 from public.user_blocks where blocker = me and blocked = p.id));
  end if;
  return public.connect_card_of(p) || jsonb_build_object('rel', rel, 'bio', p.bio,
    'blocked_by_me', exists (select 1 from public.user_blocks where blocker = me and blocked = p.id));
end $$;

-- 6) Friend requests ---------------------------------------------------------
create or replace function public.connect_request(p_id uuid) returns text
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); lo uuid; hi uuid; f public.friendships; t public.profiles;
begin
  if me is null then raise exception 'signin'; end if;
  if p_id = me then raise exception 'self'; end if;
  select * into t from public.profiles where id = p_id;
  if not found then raise exception 'not_found'; end if;
  if public.connect_blocked_pair(me, p_id) then raise exception 'blocked'; end if;
  if coalesce(t.privacy->>'requests', 'everyone') = 'nobody' then raise exception 'closed'; end if;
  if (select count(*) from public.friendships where requester = me and created_at > now() - interval '1 day') >= 30 then
    raise exception 'limit';
  end if;
  if (select count(*) from public.friendships where status = 'accepted' and me in (user_lo, user_hi)) >= 500 then
    raise exception 'full';
  end if;
  lo := least(me, p_id); hi := greatest(me, p_id);
  select * into f from public.friendships where user_lo = lo and user_hi = hi;
  if found then
    if f.status = 'accepted' then raise exception 'exists'; end if;
    if f.requester = me then raise exception 'exists'; end if;
    -- they had already asked me: this request accepts theirs
    update public.friendships set status = 'accepted', responded_at = now() where user_lo = lo and user_hi = hi;
    return 'friends';
  end if;
  insert into public.friendships (user_lo, user_hi, requester, status) values (lo, hi, me, 'pending');
  return 'sent';
end $$;

create or replace function public.connect_respond(p_id uuid, p_accept boolean) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); lo uuid; hi uuid;
begin
  if me is null then raise exception 'signin'; end if;
  lo := least(me, p_id); hi := greatest(me, p_id);
  if not exists (select 1 from public.friendships
                 where user_lo = lo and user_hi = hi and status = 'pending' and requester = p_id) then
    raise exception 'not_found';
  end if;
  if p_accept then
    update public.friendships set status = 'accepted', responded_at = now() where user_lo = lo and user_hi = hi;
  else
    delete from public.friendships where user_lo = lo and user_hi = hi;
  end if;
end $$;

create or replace function public.connect_cancel(p_id uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'signin'; end if;
  delete from public.friendships
  where user_lo = least(me, p_id) and user_hi = greatest(me, p_id) and status = 'pending' and requester = me;
end $$;

create or replace function public.connect_unfriend(p_id uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'signin'; end if;
  delete from public.friendships
  where user_lo = least(me, p_id) and user_hi = greatest(me, p_id) and status = 'accepted';
end $$;

-- Friends and pending requests in one call.
create or replace function public.connect_friends() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'signin'; end if;
  return jsonb_build_object(
    'friends', coalesce((select jsonb_agg(public.connect_card_of(p) || jsonb_build_object('at', f.responded_at) order by f.responded_at desc)
      from public.friendships f
      join public.profiles p on p.id = case when f.user_lo = me then f.user_hi else f.user_lo end
      where f.status = 'accepted' and me in (f.user_lo, f.user_hi)), '[]'::jsonb),
    'incoming', coalesce((select jsonb_agg(public.connect_card_of(p) || jsonb_build_object('at', f.created_at) order by f.created_at desc)
      from public.friendships f
      join public.profiles p on p.id = f.requester
      where f.status = 'pending' and me in (f.user_lo, f.user_hi) and f.requester <> me), '[]'::jsonb),
    'outgoing', coalesce((select jsonb_agg(public.connect_card_of(p) || jsonb_build_object('at', f.created_at) order by f.created_at desc)
      from public.friendships f
      join public.profiles p on p.id = case when f.user_lo = me then f.user_hi else f.user_lo end
      where f.status = 'pending' and f.requester = me), '[]'::jsonb));
end $$;

-- 7) Blocking and reporting --------------------------------------------------
create or replace function public.connect_block(p_id uuid, p_on boolean) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'signin'; end if;
  if p_id = me then raise exception 'self'; end if;
  if p_on then
    insert into public.user_blocks (blocker, blocked) values (me, p_id) on conflict do nothing;
    delete from public.friendships where user_lo = least(me, p_id) and user_hi = greatest(me, p_id);
  else
    delete from public.user_blocks where blocker = me and blocked = p_id;
  end if;
end $$;

create or replace function public.connect_blocked() returns setof jsonb
language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'signin'; end if;
  return query select public.connect_card_of(p) || jsonb_build_object('at', b.created_at)
    from public.user_blocks b join public.profiles p on p.id = b.blocked
    where b.blocker = me order by b.created_at desc;
end $$;

create or replace function public.connect_report(
  p_target uuid, p_kind text, p_reason text, p_detail text default null, p_context text default null)
returns void language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'signin'; end if;
  if p_target = me then raise exception 'self'; end if;
  if (select count(*) from public.social_reports where reporter = me and created_at > now() - interval '1 day') >= 10 then
    raise exception 'limit';
  end if;
  insert into public.social_reports (reporter, target, kind, reason, detail, context)
  values (me, p_target, p_kind, p_reason, left(p_detail, 1000), left(p_context, 1000));
end $$;

create or replace function public.connect_my_reports() returns setof jsonb
language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'signin'; end if;
  return query select jsonb_build_object('id', r.id, 'kind', r.kind, 'reason', r.reason,
      'status', r.status, 'at', r.created_at,
      'target', (select p.username from public.profiles p where p.id = r.target))
    from public.social_reports r where r.reporter = me order by r.created_at desc limit 50;
end $$;

-- 8) Permissions -------------------------------------------------------------
revoke all on public.friendships, public.user_blocks, public.social_reports from public, anon;
do $$ declare fn text;
begin
  foreach fn in array array[
    'connect_blocked_pair(uuid,uuid)', 'connect_rel(uuid,uuid)',
    'connect_me()', 'connect_setup(text,text,text,text[],boolean,jsonb)',
    'connect_search(text)', 'connect_profile(uuid)',
    'connect_request(uuid)', 'connect_respond(uuid,boolean)', 'connect_cancel(uuid)', 'connect_unfriend(uuid)',
    'connect_friends()', 'connect_block(uuid,boolean)', 'connect_blocked()',
    'connect_report(uuid,text,text,text,text)', 'connect_my_reports()'] loop
    execute format('revoke all on function public.%s from public, anon', fn);
    execute format('grant execute on function public.%s to authenticated', fn);
  end loop;
  execute 'revoke all on function public.connect_card_of(public.profiles) from public, anon, authenticated';
end $$;
