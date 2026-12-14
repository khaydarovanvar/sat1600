-- SAT1600 database setup: paste this whole file into Supabase → SQL Editor → New query → Run.
-- Generated from supabase/migrations/0001–0008. Run it once, on a new project.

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

-- ===== migrations/0007_connect_chat.sql =====
-- SAT1600 Connect, phase 2: messaging, study groups and social notifications.
-- Students never touch the tables directly: everything goes through the
-- connect_* / cv_* / grp_* / cn_* functions below (security definer).
-- The only direct SELECT policies exist so Supabase Realtime can stream
-- new messages, reactions and notices to conversation members.

-- 1) Tables -------------------------------------------------------------------

create table if not exists public.study_groups (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 3 and 60),
  description text not null default '' check (char_length(description) <= 300),
  program     text not null check (program in ('sat', 'ielts', 'english', 'school')),
  level       text not null default '' check (char_length(level) <= 24),
  privacy     text not null default 'public' check (privacy in ('public', 'private')),
  max_members int  not null default 50 check (max_members between 2 and 200),
  emoji       text not null default '📚' check (char_length(emoji) between 1 and 8),
  goal        text not null default '' check (char_length(goal) <= 120),
  pinned      text not null default '' check (char_length(pinned) <= 200),
  owner       uuid not null references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now()
);

create table if not exists public.group_members (
  group_id uuid not null references public.study_groups (id) on delete cascade,
  user_id  uuid not null references auth.users (id) on delete cascade,
  role     text not null default 'member' check (role in ('owner', 'admin', 'moderator', 'member')),
  status   text not null default 'member' check (status in ('member', 'pending', 'invited')),
  at       timestamptz not null default now(),
  primary key (group_id, user_id)
);
create index if not exists group_members_user on public.group_members (user_id);

create table if not exists public.conversations (
  id         uuid primary key default gen_random_uuid(),
  kind       text not null check (kind in ('dm', 'group')),
  group_id   uuid references public.study_groups (id) on delete cascade,
  dm_lo      uuid references auth.users (id) on delete cascade,
  dm_hi      uuid references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  check ((kind = 'dm') = (dm_lo is not null and dm_hi is not null)),
  check ((kind = 'group') = (group_id is not null)),
  check (dm_lo is null or dm_lo < dm_hi)
);
create unique index if not exists conversations_dm on public.conversations (dm_lo, dm_hi) where kind = 'dm';
create unique index if not exists conversations_group on public.conversations (group_id) where kind = 'group';

create table if not exists public.conversation_members (
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  user_id         uuid not null references auth.users (id) on delete cascade,
  joined_at       timestamptz not null default now(),
  last_read_at    timestamptz not null default now(),
  muted           boolean not null default false,
  primary key (conversation_id, user_id)
);
create index if not exists conversation_members_user on public.conversation_members (user_id);

create table if not exists public.messages (
  id              bigint generated always as identity primary key,
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender          uuid not null references auth.users (id) on delete cascade,
  body            text not null check (char_length(body) <= 2000),
  created_at      timestamptz not null default now(),
  deleted         boolean not null default false
);
create index if not exists messages_conv on public.messages (conversation_id, id desc);
create index if not exists messages_conv_at on public.messages (conversation_id, created_at);
create index if not exists messages_sender_at on public.messages (sender, created_at);

create table if not exists public.message_reactions (
  message_id bigint not null references public.messages (id) on delete cascade,
  user_id    uuid not null references auth.users (id) on delete cascade,
  emoji      text not null check (emoji in ('👍', '❤️', '🎉', '😂', '🔥', '🤔')),
  at         timestamptz not null default now(),
  primary key (message_id, user_id)
);
alter table public.message_reactions replica identity full;

create table if not exists public.connect_notices (
  id      bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind    text not null check (kind in ('freq', 'facc', 'ginv', 'greq', 'gacc')),
  actor   uuid references auth.users (id) on delete cascade,
  ref     uuid,
  at      timestamptz not null default now(),
  read    boolean not null default false
);
create index if not exists connect_notices_user on public.connect_notices (user_id, id desc);

alter table public.study_groups        enable row level security;
alter table public.group_members       enable row level security;
alter table public.conversations       enable row level security;
alter table public.conversation_members enable row level security;
alter table public.messages            enable row level security;
alter table public.message_reactions   enable row level security;
alter table public.connect_notices     enable row level security;

revoke all on public.study_groups, public.group_members, public.conversations,
              public.conversation_members, public.messages, public.message_reactions,
              public.connect_notices from public, anon;
grant select on public.messages, public.message_reactions, public.connect_notices to authenticated;

-- 2) Helpers ------------------------------------------------------------------

-- Membership check that policies can use without recursive RLS.
create or replace function public.conv_member(p_conv uuid, p_user uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.conversation_members
                 where conversation_id = p_conv and user_id = p_user)
$$;

-- My standing in a group: null | member | pending | invited (+ role via grp_role_of).
create or replace function public.grp_status_of(p_group uuid, p_user uuid) returns text
language sql stable security definer set search_path = public as $$
  select status from public.group_members where group_id = p_group and user_id = p_user
$$;

create or replace function public.grp_role_of(p_group uuid, p_user uuid) returns text
language sql stable security definer set search_path = public as $$
  select role from public.group_members
  where group_id = p_group and user_id = p_user and status = 'member'
$$;

-- Queue a social notice (internal only; not callable by students directly).
create or replace function public.connect_notify(p_user uuid, p_kind text, p_actor uuid, p_ref uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  if p_user is null or p_user = p_actor then return; end if;
  -- Keep at most one unread notice per (user, kind, actor, ref).
  if exists (select 1 from public.connect_notices
             where user_id = p_user and kind = p_kind
               and actor is not distinct from p_actor and ref is not distinct from p_ref
               and not read) then return; end if;
  insert into public.connect_notices (user_id, kind, actor, ref) values (p_user, p_kind, p_actor, p_ref);
end $$;

-- Realtime read policies (writes stay function-only).
drop policy if exists messages_member_read on public.messages;
create policy messages_member_read on public.messages
  for select to authenticated using (public.conv_member(conversation_id, auth.uid()));

drop policy if exists reactions_member_read on public.message_reactions;
create policy reactions_member_read on public.message_reactions
  for select to authenticated
  using (exists (select 1 from public.messages m
                 where m.id = message_id and public.conv_member(m.conversation_id, auth.uid())));

drop policy if exists notices_own_read on public.connect_notices;
create policy notices_own_read on public.connect_notices
  for select to authenticated using (user_id = auth.uid());

-- Stream these tables (ignored where the realtime publication doesn't exist).
do $$ begin
  begin alter publication supabase_realtime add table public.messages;
  exception when undefined_object then null; when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.message_reactions;
  exception when undefined_object then null; when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.connect_notices;
  exception when undefined_object then null; when duplicate_object then null; end;
end $$;

-- 3) Friend requests now leave a notice ---------------------------------------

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
    perform public.connect_notify(p_id, 'facc', me, null);
    return 'friends';
  end if;
  insert into public.friendships (user_lo, user_hi, requester, status) values (lo, hi, me, 'pending');
  perform public.connect_notify(p_id, 'freq', me, null);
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
    perform public.connect_notify(p_id, 'facc', me, null);
  else
    delete from public.friendships where user_lo = lo and user_hi = hi;
  end if;
end $$;

-- 4) Conversations ------------------------------------------------------------

-- Open (or create) the direct chat with a friend. Friends only.
create or replace function public.cv_open_dm(p_id uuid) returns uuid
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); lo uuid; hi uuid; cid uuid;
begin
  if me is null then raise exception 'signin'; end if;
  if p_id = me then raise exception 'self'; end if;
  if public.connect_blocked_pair(me, p_id) then raise exception 'blocked'; end if;
  if public.connect_rel(me, p_id) <> 'friends' then raise exception 'not_friends'; end if;
  lo := least(me, p_id); hi := greatest(me, p_id);
  select id into cid from public.conversations where kind = 'dm' and dm_lo = lo and dm_hi = hi;
  if cid is null then
    insert into public.conversations (kind, dm_lo, dm_hi) values ('dm', lo, hi) returning id into cid;
    insert into public.conversation_members (conversation_id, user_id) values (cid, lo), (cid, hi)
      on conflict do nothing;
  end if;
  return cid;
end $$;

-- Inbox: every conversation I'm in, newest activity first.
create or replace function public.cv_list() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(row_ order by coalesce(last_at, created_at) desc), '[]'::jsonb) from (
    select c.created_at, l.at as last_at,
      jsonb_build_object(
        'id', c.id, 'kind', c.kind, 'muted', cm.muted,
        'last', case when l.id is null then null else jsonb_build_object(
          'body', case when l.deleted then '' else left(l.body, 120) end,
          'deleted', l.deleted, 'mine', l.sender = auth.uid(),
          'sender', (select nullif(p.full_name, '') from public.profiles p where p.id = l.sender),
          'at', l.at) end,
        'unread', (select count(*) from public.messages m
                   where m.conversation_id = c.id and m.created_at > cm.last_read_at
                     and m.sender <> auth.uid() and not m.deleted),
        'peer', case when c.kind = 'dm' then (
          select public.connect_card_of(p) from public.profiles p
          where p.id = case when c.dm_lo = auth.uid() then c.dm_hi else c.dm_lo end) end,
        'group', case when c.kind = 'group' then (
          select jsonb_build_object('id', g.id, 'name', g.name, 'emoji', g.emoji, 'program', g.program,
            'members', (select count(*) from public.group_members x where x.group_id = g.id and x.status = 'member'))
          from public.study_groups g where g.id = c.group_id) end) as row_
    from public.conversation_members cm
    join public.conversations c on c.id = cm.conversation_id
    left join lateral (select m.id, m.body, m.deleted, m.sender, m.created_at as at
                       from public.messages m where m.conversation_id = c.id
                       order by m.id desc limit 1) l on true
    where cm.user_id = auth.uid()
  ) t
$$;

-- One page of messages (newest 50, or the 50 before p_before).
create or replace function public.cv_messages(p_conv uuid, p_before bigint default null) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid(); out_ jsonb;
begin
  if me is null then raise exception 'signin'; end if;
  if not public.conv_member(p_conv, me) then raise exception 'not_found'; end if;
  select jsonb_build_object(
    'items', coalesce((
      select jsonb_agg(x order by (x->>'id')::bigint) from (
        select jsonb_build_object(
          'id', m.id, 'body', case when m.deleted then '' else m.body end, 'deleted', m.deleted,
          'at', m.created_at, 'mine', m.sender = me,
          'sender', (select jsonb_build_object('id', p.id, 'name', nullif(p.full_name, ''), 'username', p.username, 'avatar', p.avatar)
                     from public.profiles p where p.id = m.sender),
          'reacts', coalesce((select jsonb_agg(jsonb_build_object('e', r.emoji, 'me', r.user_id = me))
                              from public.message_reactions r where r.message_id = m.id), '[]'::jsonb)) as x
        from public.messages m
        where m.conversation_id = p_conv and (p_before is null or m.id < p_before)
        order by m.id desc limit 50) q), '[]'::jsonb),
    'others_read', (select min(cm.last_read_at) from public.conversation_members cm
                    where cm.conversation_id = p_conv and cm.user_id <> me),
    'muted', (select cm.muted from public.conversation_members cm
              where cm.conversation_id = p_conv and cm.user_id = me))
  into out_;
  return out_;
end $$;

-- Send a message. DMs need a live friendship; groups need membership.
create or replace function public.cv_send(p_conv uuid, p_body text) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); c public.conversations; other uuid; body_ text; mid bigint; at_ timestamptz;
begin
  if me is null then raise exception 'signin'; end if;
  body_ := trim(coalesce(p_body, ''));
  if body_ = '' or char_length(body_) > 2000 then raise exception 'bad_message'; end if;
  select * into c from public.conversations where id = p_conv;
  if not found or not public.conv_member(p_conv, me) then raise exception 'not_found'; end if;
  if c.kind = 'dm' then
    other := case when c.dm_lo = me then c.dm_hi else c.dm_lo end;
    if public.connect_blocked_pair(me, other) then raise exception 'blocked'; end if;
    if public.connect_rel(me, other) <> 'friends' then raise exception 'not_friends'; end if;
  else
    if public.grp_status_of(c.group_id, me) is distinct from 'member' then raise exception 'not_found'; end if;
  end if;
  if (select count(*) from public.messages where sender = me and created_at > now() - interval '1 minute') >= 20 then
    raise exception 'limit';
  end if;
  insert into public.messages (conversation_id, sender, body) values (p_conv, me, body_)
    returning id, created_at into mid, at_;
  update public.conversation_members set last_read_at = at_ where conversation_id = p_conv and user_id = me;
  return jsonb_build_object('id', mid, 'at', at_);
end $$;

-- React to a message (p_emoji null or '' clears my reaction).
create or replace function public.cv_react(p_msg bigint, p_emoji text) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); conv uuid;
begin
  if me is null then raise exception 'signin'; end if;
  select conversation_id into conv from public.messages where id = p_msg and not deleted;
  if conv is null or not public.conv_member(conv, me) then raise exception 'not_found'; end if;
  if p_emoji is null or p_emoji = '' then
    delete from public.message_reactions where message_id = p_msg and user_id = me;
  else
    insert into public.message_reactions (message_id, user_id, emoji) values (p_msg, me, p_emoji)
      on conflict (message_id, user_id) do update set emoji = excluded.emoji, at = now();
  end if;
end $$;

-- Delete a message: the sender, or a group owner/admin/moderator.
create or replace function public.cv_delete(p_msg bigint) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); m public.messages; c public.conversations; r text;
begin
  if me is null then raise exception 'signin'; end if;
  select * into m from public.messages where id = p_msg;
  if not found or not public.conv_member(m.conversation_id, me) then raise exception 'not_found'; end if;
  if m.sender <> me then
    select * into c from public.conversations where id = m.conversation_id;
    r := case when c.kind = 'group' then public.grp_role_of(c.group_id, me) end;
    if r is null or r not in ('owner', 'admin', 'moderator') then raise exception 'not_allowed'; end if;
  end if;
  update public.messages set deleted = true, body = '' where id = p_msg;
  delete from public.message_reactions where message_id = p_msg;
end $$;

create or replace function public.cv_read(p_conv uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'signin'; end if;
  update public.conversation_members set last_read_at = now()
  where conversation_id = p_conv and user_id = auth.uid();
end $$;

create or replace function public.cv_mute(p_conv uuid, p_on boolean) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'signin'; end if;
  update public.conversation_members set muted = coalesce(p_on, false)
  where conversation_id = p_conv and user_id = auth.uid();
end $$;

-- 5) Study groups ---------------------------------------------------------------

create or replace function public.grp_card_of(g public.study_groups, me uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'id', g.id, 'name', g.name, 'description', g.description, 'program', g.program,
    'level', nullif(g.level, ''), 'privacy', g.privacy, 'emoji', g.emoji,
    'goal', nullif(g.goal, ''), 'max', g.max_members,
    'members', (select count(*) from public.group_members m where m.group_id = g.id and m.status = 'member'),
    'status', public.grp_status_of(g.id, me), 'role', public.grp_role_of(g.id, me))
$$;

create or replace function public.grp_create(
  p_name text, p_description text default '', p_program text default 'sat',
  p_level text default '', p_privacy text default 'public',
  p_max_members int default 50, p_emoji text default '📚', p_goal text default ''
) returns uuid
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); gid uuid; cid uuid;
begin
  if me is null then raise exception 'signin'; end if;
  if (select count(*) from public.study_groups where owner = me) >= 10 then raise exception 'limit'; end if;
  if (select count(*) from public.group_members where user_id = me and status = 'member') >= 30 then
    raise exception 'limit';
  end if;
  insert into public.study_groups (name, description, program, level, privacy, max_members, emoji, goal, owner)
    values (trim(p_name), trim(coalesce(p_description, '')), p_program, trim(coalesce(p_level, '')),
            p_privacy, coalesce(p_max_members, 50), coalesce(nullif(trim(p_emoji), ''), '📚'),
            trim(coalesce(p_goal, '')), me)
    returning id into gid;
  insert into public.group_members (group_id, user_id, role, status) values (gid, me, 'owner', 'member');
  insert into public.conversations (kind, group_id) values ('group', gid) returning id into cid;
  insert into public.conversation_members (conversation_id, user_id) values (cid, me);
  return gid;
end $$;

-- Discovery: every group (private ones need an approved request), with my standing.
create or replace function public.grp_list(q text default '', p_program text default '') returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(public.grp_card_of(g, auth.uid()) order by c.mc desc, g.created_at desc), '[]'::jsonb)
  from public.study_groups g
  cross join lateral (select count(*) as mc from public.group_members m
                      where m.group_id = g.id and m.status = 'member') c
  where g.id in (
    select g2.id from public.study_groups g2
    where (coalesce(p_program, '') = '' or g2.program = p_program)
      and (coalesce(q, '') = '' or g2.name ilike '%' || q || '%' or g2.description ilike '%' || q || '%')
    order by (select count(*) from public.group_members m2
              where m2.group_id = g2.id and m2.status = 'member') desc, g2.created_at desc
    limit 30)
$$;

create or replace function public.grp_mine() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'mine', coalesce((select jsonb_agg(public.grp_card_of(g, auth.uid()) order by m.at desc)
      from public.group_members m join public.study_groups g on g.id = m.group_id
      where m.user_id = auth.uid() and m.status = 'member'), '[]'::jsonb),
    'invited', coalesce((select jsonb_agg(public.grp_card_of(g, auth.uid()) order by m.at desc)
      from public.group_members m join public.study_groups g on g.id = m.group_id
      where m.user_id = auth.uid() and m.status = 'invited'), '[]'::jsonb),
    'pending', coalesce((select jsonb_agg(public.grp_card_of(g, auth.uid()) order by m.at desc)
      from public.group_members m join public.study_groups g on g.id = m.group_id
      where m.user_id = auth.uid() and m.status = 'pending'), '[]'::jsonb))
$$;

-- Group page: card + pinned + members (member list only for members) + requests (staff of the group).
create or replace function public.grp_get(p_id uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid(); g public.study_groups; st text; r text; out_ jsonb;
begin
  if me is null then raise exception 'signin'; end if;
  select * into g from public.study_groups where id = p_id;
  if not found then raise exception 'not_found'; end if;
  st := public.grp_status_of(p_id, me); r := public.grp_role_of(p_id, me);
  out_ := public.grp_card_of(g, me) || jsonb_build_object(
    'pinned', nullif(g.pinned, ''), 'owner', g.owner, 'created', g.created_at,
    'conversation', case when st = 'member' then (select c.id from public.conversations c where c.group_id = p_id) end,
    'people', case when st = 'member' then coalesce((
      select jsonb_agg(public.connect_card_of(p) || jsonb_build_object('role', m.role) order by
        case m.role when 'owner' then 0 when 'admin' then 1 when 'moderator' then 2 else 3 end, m.at)
      from public.group_members m join public.profiles p on p.id = m.user_id
      where m.group_id = p_id and m.status = 'member'), '[]'::jsonb) end,
    'requests', case when r in ('owner', 'admin') then coalesce((
      select jsonb_agg(public.connect_card_of(p) order by m.at)
      from public.group_members m join public.profiles p on p.id = m.user_id
      where m.group_id = p_id and m.status = 'pending'), '[]'::jsonb) end);
  return out_;
end $$;

-- Join a public group, or ask to join a private one.
create or replace function public.grp_join(p_id uuid) returns text
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); g public.study_groups; st text; cid uuid; n int;
begin
  if me is null then raise exception 'signin'; end if;
  select * into g from public.study_groups where id = p_id;
  if not found then raise exception 'not_found'; end if;
  st := public.grp_status_of(p_id, me);
  if st = 'member' then raise exception 'exists'; end if;
  if st = 'pending' then raise exception 'exists'; end if;
  if (select count(*) from public.group_members where user_id = me and status = 'member') >= 30 then
    raise exception 'limit';
  end if;
  select count(*) into n from public.group_members where group_id = p_id and status = 'member';
  if n >= g.max_members then raise exception 'full'; end if;
  if g.privacy = 'public' or st = 'invited' then
    insert into public.group_members (group_id, user_id, role, status) values (p_id, me, 'member', 'member')
      on conflict (group_id, user_id) do update set role = 'member', status = 'member', at = now();
    select c.id into cid from public.conversations c where c.group_id = p_id;
    insert into public.conversation_members (conversation_id, user_id) values (cid, me) on conflict do nothing;
    return 'member';
  end if;
  insert into public.group_members (group_id, user_id, role, status) values (p_id, me, 'member', 'pending')
    on conflict (group_id, user_id) do update set status = 'pending', at = now();
  perform public.connect_notify(m.user_id, 'greq', me, p_id)
    from public.group_members m
    where m.group_id = p_id and m.status = 'member' and m.role in ('owner', 'admin');
  return 'pending';
end $$;

-- Answer an invitation I received.
create or replace function public.grp_respond(p_id uuid, p_accept boolean) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); cid uuid; g public.study_groups; n int;
begin
  if me is null then raise exception 'signin'; end if;
  if public.grp_status_of(p_id, me) is distinct from 'invited' then raise exception 'not_found'; end if;
  if not p_accept then
    delete from public.group_members where group_id = p_id and user_id = me; return;
  end if;
  select * into g from public.study_groups where id = p_id;
  select count(*) into n from public.group_members where group_id = p_id and status = 'member';
  if n >= g.max_members then raise exception 'full'; end if;
  update public.group_members set status = 'member', at = now() where group_id = p_id and user_id = me;
  select c.id into cid from public.conversations c where c.group_id = p_id;
  insert into public.conversation_members (conversation_id, user_id) values (cid, me) on conflict do nothing;
end $$;

-- Owner or admin approves (or declines) a join request.
create or replace function public.grp_approve(p_id uuid, p_user uuid, p_ok boolean) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); cid uuid; g public.study_groups; n int;
begin
  if me is null then raise exception 'signin'; end if;
  if public.grp_role_of(p_id, me) not in ('owner', 'admin') then raise exception 'not_allowed'; end if;
  if public.grp_status_of(p_id, p_user) is distinct from 'pending' then raise exception 'not_found'; end if;
  if not p_ok then
    delete from public.group_members where group_id = p_id and user_id = p_user; return;
  end if;
  select * into g from public.study_groups where id = p_id;
  select count(*) into n from public.group_members where group_id = p_id and status = 'member';
  if n >= g.max_members then raise exception 'full'; end if;
  update public.group_members set status = 'member', role = 'member', at = now()
    where group_id = p_id and user_id = p_user;
  select c.id into cid from public.conversations c where c.group_id = p_id;
  insert into public.conversation_members (conversation_id, user_id) values (cid, p_user) on conflict do nothing;
  perform public.connect_notify(p_user, 'gacc', me, p_id);
end $$;

-- A member invites an accepted friend.
create or replace function public.grp_invite(p_id uuid, p_user uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'signin'; end if;
  if public.grp_status_of(p_id, me) is distinct from 'member' then raise exception 'not_found'; end if;
  if public.connect_rel(me, p_user) <> 'friends' then raise exception 'not_friends'; end if;
  if public.grp_status_of(p_id, p_user) is not null then raise exception 'exists'; end if;
  insert into public.group_members (group_id, user_id, role, status) values (p_id, p_user, 'member', 'invited');
  perform public.connect_notify(p_user, 'ginv', me, p_id);
end $$;

-- Leave. An owner hands the group to the oldest admin, else the oldest member,
-- else the group is deleted (its chat goes with it).
create or replace function public.grp_leave(p_id uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); r text; heir uuid; cid uuid;
begin
  if me is null then raise exception 'signin'; end if;
  if public.grp_status_of(p_id, me) is null then raise exception 'not_found'; end if;
  r := public.grp_role_of(p_id, me);
  select c.id into cid from public.conversations c where c.group_id = p_id;
  if r = 'owner' then
    select user_id into heir from public.group_members
      where group_id = p_id and status = 'member' and user_id <> me
      order by case role when 'admin' then 0 when 'moderator' then 1 else 2 end, at limit 1;
    if heir is null then
      delete from public.study_groups where id = p_id; return;
    end if;
    update public.group_members set role = 'owner' where group_id = p_id and user_id = heir;
    update public.study_groups set owner = heir where id = p_id;
  end if;
  delete from public.group_members where group_id = p_id and user_id = me;
  delete from public.conversation_members where conversation_id = cid and user_id = me;
end $$;

-- Owner or admin removes a member (never the owner).
create or replace function public.grp_kick(p_id uuid, p_user uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); cid uuid;
begin
  if me is null then raise exception 'signin'; end if;
  if public.grp_role_of(p_id, me) not in ('owner', 'admin') then raise exception 'not_allowed'; end if;
  if p_user = me or public.grp_role_of(p_id, p_user) = 'owner' then raise exception 'not_allowed'; end if;
  if public.grp_status_of(p_id, p_user) is null then raise exception 'not_found'; end if;
  select c.id into cid from public.conversations c where c.group_id = p_id;
  delete from public.group_members where group_id = p_id and user_id = p_user;
  delete from public.conversation_members where conversation_id = cid and user_id = p_user;
end $$;

-- Owner changes someone's role (admin, moderator or member).
create or replace function public.grp_role(p_id uuid, p_user uuid, p_role text) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'signin'; end if;
  if public.grp_role_of(p_id, me) <> 'owner' then raise exception 'not_allowed'; end if;
  if p_user = me then raise exception 'not_allowed'; end if;
  if p_role not in ('admin', 'moderator', 'member') then raise exception 'bad_role'; end if;
  if public.grp_status_of(p_id, p_user) is distinct from 'member' then raise exception 'not_found'; end if;
  update public.group_members set role = p_role where group_id = p_id and user_id = p_user;
end $$;

-- Owner or admin edits the group (null keeps a field).
create or replace function public.grp_update(
  p_id uuid, p_name text default null, p_description text default null,
  p_goal text default null, p_pinned text default null, p_privacy text default null,
  p_max_members int default null, p_emoji text default null, p_level text default null
) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); n int;
begin
  if me is null then raise exception 'signin'; end if;
  if public.grp_role_of(p_id, me) not in ('owner', 'admin') then raise exception 'not_allowed'; end if;
  if p_max_members is not null then
    select count(*) into n from public.group_members where group_id = p_id and status = 'member';
    if p_max_members < n then raise exception 'full'; end if;
  end if;
  update public.study_groups set
    name = coalesce(nullif(trim(p_name), ''), name),
    description = coalesce(trim(p_description), description),
    goal = coalesce(trim(p_goal), goal),
    pinned = coalesce(trim(p_pinned), pinned),
    privacy = coalesce(p_privacy, privacy),
    max_members = coalesce(p_max_members, max_members),
    emoji = coalesce(nullif(trim(p_emoji), ''), emoji),
    level = coalesce(trim(p_level), level)
  where id = p_id;
end $$;

-- 6) Social notices -------------------------------------------------------------

create or replace function public.cn_list() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', n.id, 'kind', n.kind, 'at', n.at, 'read', n.read, 'ref', n.ref,
    'actor', (select jsonb_build_object('id', p.id, 'name', nullif(p.full_name, ''), 'username', p.username, 'avatar', p.avatar)
              from public.profiles p where p.id = n.actor),
    'group', (select jsonb_build_object('id', g.id, 'name', g.name, 'emoji', g.emoji)
              from public.study_groups g where g.id = n.ref)) order by n.id desc), '[]'::jsonb)
  from (select * from public.connect_notices where user_id = auth.uid() order by id desc limit 50) n
$$;

create or replace function public.cn_read(p_ids bigint[] default null) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'signin'; end if;
  update public.connect_notices set read = true
  where user_id = auth.uid() and (p_ids is null or id = any(p_ids));
end $$;

-- 7) Permissions ----------------------------------------------------------------

do $$
declare fn text;
begin
  foreach fn in array array[
    'conv_member(uuid, uuid)', 'grp_status_of(uuid, uuid)', 'grp_role_of(uuid, uuid)',
    'cv_open_dm(uuid)', 'cv_list()', 'cv_messages(uuid, bigint)', 'cv_send(uuid, text)',
    'cv_react(bigint, text)', 'cv_delete(bigint)', 'cv_read(uuid)', 'cv_mute(uuid, boolean)',
    'grp_create(text, text, text, text, text, int, text, text)',
    'grp_list(text, text)', 'grp_mine()', 'grp_get(uuid)', 'grp_join(uuid)',
    'grp_respond(uuid, boolean)', 'grp_approve(uuid, uuid, boolean)', 'grp_invite(uuid, uuid)',
    'grp_leave(uuid)', 'grp_kick(uuid, uuid)', 'grp_role(uuid, uuid, text)',
    'grp_update(uuid, text, text, text, text, text, int, text, text)',
    'cn_list()', 'cn_read(bigint[])',
    'connect_request(uuid)', 'connect_respond(uuid, boolean)'
  ] loop
    execute format('revoke all on function public.%s from public, anon', fn);
    execute format('grant execute on function public.%s to authenticated', fn);
  end loop;
  execute 'revoke all on function public.connect_notify(uuid, text, uuid, uuid) from public, anon, authenticated';
  execute 'revoke all on function public.grp_card_of(public.study_groups, uuid) from public, anon, authenticated';
end $$;

-- ===== migrations/0008_xp_leaderboard.sql =====
-- SAT1600 Connect, part 3: server-counted XP and real leaderboards.
--
-- Students report what they did (a question answered, a lesson finished, a mock test taken);
-- the server decides how much XP each thing is worth, gives each one XP only once, and caps
-- XP per day, so a student can't type in an XP number or farm repeats. Battles and
-- competitions are not counted here: they move to server-scored play in the next part.
--
-- Who appears on leaderboards: students who picked a Connect username and haven't hidden
-- themselves ("Show me in Discover and on leaderboards" in Privacy). You always see your own row.

-- 1) Table -------------------------------------------------------------------
create table if not exists public.xp_events (
  user_id  uuid        not null references auth.users (id) on delete cascade,
  k        text        not null check (char_length(k) between 3 and 120),
  program  text        not null check (program in ('sat', 'ielts', 'english')),
  kind     text        not null check (kind in ('q', 'lesson', 'mock', 'vocab', 'iset', 'iwrite', 'ispeak', 'imock', 'eles', 'egram')),
  sub      text        check (sub in ('math', 'rw')),
  ok       boolean,
  xp       integer     not null check (xp between 0 and 1000),
  at       timestamptz not null,
  day      date        not null,
  added_at timestamptz not null default now(),
  primary key (user_id, k)
);
create index if not exists xp_events_at_idx       on public.xp_events (at);
create index if not exists xp_events_user_day_idx on public.xp_events (user_id, day);

alter table public.xp_events enable row level security;
-- No student policies: reads and writes go through the functions below.

-- 2) Rules -------------------------------------------------------------------
-- XP per item, mirrored from the app (correct answer 25, wrong 5, lesson 200, mock 500, word 5).
create or replace function public.xp_rule(p_kind text) returns integer
language sql immutable as $$
  select case p_kind
    when 'lesson' then 200 when 'mock' then 500 when 'imock' then 500
    when 'iwrite' then 150 when 'ispeak' then 100 when 'eles' then 200
    else 0 end
$$;
-- Most items of one kind that count per day.
create or replace function public.xp_day_cap(p_kind text) returns integer
language sql immutable as $$
  select case p_kind
    when 'q' then 300 when 'lesson' then 12 when 'mock' then 2 when 'vocab' then 1
    when 'iset' then 12 when 'iwrite' then 4 when 'ispeak' then 8 when 'imock' then 2
    when 'eles' then 12 when 'egram' then 20 else 0 end
$$;

-- 3) Reporting activity ------------------------------------------------------
-- p_items: up to 400 objects such as
--   {"kind":"q","id":"m-lin-03","sub":"math","ok":true,"at":1765700000000}
--   {"kind":"vocab","n":12,"at":...}  {"kind":"iset","id":"att-1","correct":9,"total":13,"at":...}
--   {"kind":"egram","id":"present-simple","right":8,"at":...}
-- Items the server can't accept are skipped quietly. Returns how many were added.
create or replace function public.xp_sync(p_items jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  it jsonb; kd text; id text; sb text; okv boolean; ts timestamptz; d date;
  pg text; key text; pts integer; n integer; c integer; tot integer;
  added integer := 0; day_total integer;
  day_cap constant integer := 6000;
begin
  if me is null then raise exception 'signin'; end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' then raise exception 'bad_items'; end if;
  if jsonb_array_length(p_items) > 400 then raise exception 'too_many'; end if;

  for it in select value from jsonb_array_elements(p_items) loop
    begin
      kd := it->>'kind';
      if kd is null or public.xp_day_cap(kd) = 0 then continue; end if;
      ts := to_timestamp(((it->>'at')::numeric) / 1000.0);
      if ts > now() + interval '10 minutes' or ts < now() - interval '400 days' then continue; end if;
      d := (ts at time zone 'utc')::date;
      id := it->>'id';
      if kd <> 'vocab' and (id is null or id !~ '^[A-Za-z0-9_.:-]{1,60}$') then continue; end if;
      sb := null; okv := null;
      pg := case when kd in ('q', 'lesson', 'mock', 'vocab') then 'sat'
                 when kd in ('iset', 'iwrite', 'ispeak', 'imock') then 'ielts' else 'english' end;

      if kd = 'q' then
        sb := it->>'sub'; if sb not in ('math', 'rw') then continue; end if;
        okv := coalesce((it->>'ok')::boolean, false);
        pts := case when okv then 25 else 5 end;
        key := 'q:' || id || ':' || d::text;                  -- each question once per day
      elsif kd = 'vocab' then
        n := least(greatest(coalesce((it->>'n')::integer, 0), 0), 200);
        if n = 0 then continue; end if;
        pts := n * 5; sb := 'rw';
        key := 'vocab:' || d::text;
      elsif kd = 'iset' then
        c := greatest(coalesce((it->>'correct')::integer, 0), 0);
        tot := greatest(coalesce((it->>'total')::integer, 0), 0);
        if tot = 0 or tot > 40 or c > tot then continue; end if;
        pts := c * 15 + (tot - c) * 5;
        key := 'iset:' || id;
      elsif kd = 'egram' then
        c := least(greatest(coalesce((it->>'right')::integer, 0), 0), 20);
        if c = 0 then continue; end if;
        pts := c * 10;
        key := 'egram:' || id || ':' || d::text;
      else
        if kd = 'lesson' then sb := it->>'sub'; if sb is not null and sb not in ('math', 'rw') then sb := null; end if; end if;
        pts := public.xp_rule(kd);
        key := kd || ':' || id;
      end if;

      if exists (select 1 from public.xp_events where user_id = me and k = key) then continue; end if;
      if (select count(*) from public.xp_events where user_id = me and day = d and kind = kd) >= public.xp_day_cap(kd) then continue; end if;
      select coalesce(sum(xp), 0) into day_total from public.xp_events where user_id = me and day = d;
      if day_total >= day_cap then continue; end if;
      pts := least(pts, day_cap - day_total);

      insert into public.xp_events (user_id, k, program, kind, sub, ok, xp, at, day)
      values (me, key, pg, kd, sb, okv, pts, ts, d)
      on conflict do nothing;
      if found then added := added + 1; end if;
    exception when others then
      continue;  -- a malformed item never blocks the rest
    end;
  end loop;

  return jsonb_build_object('added', added,
    'total', (select coalesce(sum(xp), 0) from public.xp_events where user_id = me));
end $$;

-- 4) Leaderboards ------------------------------------------------------------
-- p_scope: global | friends    p_program: all | sat | ielts | english
-- p_sub:   null | math | rw (SAT only)    p_period: week | month | year | all
-- Rank by XP earned in the period. "change" = places gained compared with the same
-- period ending a week ago.
create or replace function public.lb_board(p_scope text default 'global', p_program text default 'all',
  p_sub text default null, p_period text default 'week', p_limit integer default 50) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  span interval; t_now timestamptz := now(); lim integer := least(greatest(coalesce(p_limit, 50), 3), 100);
  res jsonb;
begin
  if me is null then raise exception 'signin'; end if;
  if p_scope not in ('global', 'friends') or p_program not in ('all', 'sat', 'ielts', 'english')
     or p_period not in ('week', 'month', 'year', 'all') or (p_sub is not null and p_sub not in ('math', 'rw')) then
    raise exception 'bad_filter';
  end if;
  span := case p_period when 'week' then interval '7 days' when 'month' then interval '30 days'
                        when 'year' then interval '365 days' else null end;

  with people as (
    select p.id, p.username, p.full_name, p.avatar
    from public.profiles p
    where (p.id = me or (p.username is not null and p.discoverable))
      and (p.id = me or not public.connect_blocked_pair(me, p.id))
      and (p_scope = 'global' or p.id = me or public.connect_rel(me, p.id) = 'friends')
  ),
  ev as (
    select e.* from public.xp_events e join people pp on pp.id = e.user_id
    where (p_program = 'all' or e.program = p_program)
      and (p_sub is null or e.sub = p_sub)
  ),
  agg as (
    select pp.id, pp.username, pp.full_name, pp.avatar,
      coalesce(sum(e.xp) filter (where span is null or e.at >= t_now - span), 0)::int as xp,
      coalesce(sum(e.xp) filter (where e.at < t_now - interval '7 days'
                                  and (span is null or e.at >= t_now - interval '7 days' - span)), 0)::int as prev,
      avg(case when e.ok then 1.0 else 0.0 end) filter (where e.kind = 'q' and (span is null or e.at >= t_now - span)) as acc
    from people pp left join ev e on e.user_id = pp.id
    group by pp.id, pp.username, pp.full_name, pp.avatar
  ),
  totals as (
    select x.user_id, sum(x.xp)::int as total from public.xp_events x join people pp on pp.id = x.user_id group by x.user_id
  ),
  ranked as (
    select a.*, coalesce(t.total, 0) as total,
      row_number() over (order by a.xp desc, coalesce(t.total, 0) desc, a.id) as rk,
      row_number() over (order by a.prev desc, coalesce(t.total, 0) desc, a.id) as prk
    from agg a left join totals t on t.user_id = a.id
    where a.xp > 0 or a.id = me
  ),
  shaped as (
    select r.rk, jsonb_build_object(
      'rank', r.rk, 'id', r.id, 'username', r.username, 'name', nullif(r.full_name, ''), 'avatar', r.avatar,
      'xp', r.xp, 'total', r.total, 'acc', case when r.acc is null then null else round(r.acc, 3) end,
      'change', case when r.prev = 0 and r.xp > 0 and r.id <> me then 0 else (r.prk - r.rk) end,
      'you', r.id = me) as j
    from ranked r
  )
  select jsonb_build_object(
    'rows', coalesce((select jsonb_agg(s.j order by s.rk) from shaped s where s.rk <= lim), '[]'::jsonb),
    'me',   (select s.j from shaped s where (s.j->>'you')::boolean),
    'count', (select count(*) from shaped))
  into res;
  return res;
end $$;

-- My own counted XP, per program, for the hero and the weekly league.
create or replace function public.lb_me() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then null else jsonb_build_object(
    'total', coalesce(sum(xp), 0),
    'week',  coalesce(sum(xp) filter (where at >= now() - interval '7 days'), 0),
    'sat',   coalesce(sum(xp) filter (where program = 'sat'), 0),
    'ielts', coalesce(sum(xp) filter (where program = 'ielts'), 0),
    'english', coalesce(sum(xp) filter (where program = 'english'), 0),
    'listed', exists (select 1 from public.profiles p where p.id = auth.uid() and p.username is not null and p.discoverable))
  end
  from public.xp_events where user_id = auth.uid()
$$;

-- 5) Permissions -------------------------------------------------------------
do $$
declare f text;
begin
  foreach f in array array['xp_sync(jsonb)', 'lb_board(text, text, text, text, integer)', 'lb_me()'] loop
    execute 'revoke all on function public.' || f || ' from public, anon';
    execute 'grant execute on function public.' || f || ' to authenticated';
  end loop;
  execute 'revoke all on function public.xp_rule(text) from public, anon, authenticated';
  execute 'revoke all on function public.xp_day_cap(text) from public, anon, authenticated';
end $$;
