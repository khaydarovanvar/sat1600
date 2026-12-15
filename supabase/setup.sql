-- SAT1600 database setup: paste this whole file into Supabase → SQL Editor → New query → Run.
-- Generated from supabase/migrations/0001–0013. Run it once, on a new project.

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

-- ===== migrations/0009_arena.sql =====
-- SAT1600 Connect, part 4: Battle Arena between real students, scored on the server.
--
-- How a battle works (asynchronous, so nobody has to be online at the same time):
--   * "Find a match" joins someone waiting with a similar rating, or opens a new battle.
--     "Challenge a friend" sends an invitation the friend accepts or declines.
--   * Both students answer the same questions within the time limit, whenever they start.
--   * Questions come from the server without their answers, with the choices shuffled per battle.
--     Answers are sent once, at the end; the server marks them, picks the winner, moves ratings
--     (ranked battles only) and gives XP once. Correct answers are shown only after you finish.
--   * A student who never plays within 48 hours scores 0; a battle nobody joined is cancelled.

-- 1) Question pool -----------------------------------------------------------
create table if not exists public.arena_questions (
  id         text primary key,
  program    text not null check (program in ('sat', 'english')),
  sub        text not null check (sub in ('math', 'rw', 'vocab')),
  difficulty text not null default 'm' check (difficulty in ('e', 'm', 'h')),
  level      text,
  stem       text not null,
  passage    text,
  choices    jsonb not null,
  answer     integer not null,
  steps      jsonb not null default '[]'::jsonb,
  active     boolean not null default true
);
alter table public.arena_questions enable row level security;

-- 2) Battles -----------------------------------------------------------------
create table if not exists public.arena_ratings (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  rating   integer not null default 1000,
  played   integer not null default 0,
  wins     integer not null default 0,
  losses   integer not null default 0,
  draws    integer not null default 0,
  updated  timestamptz not null default now()
);
create table if not exists public.battles (
  id         uuid primary key default gen_random_uuid(),
  mode       text not null check (mode in ('match', 'friend')),
  program    text not null check (program in ('sat', 'english')),
  sub        text not null check (sub in ('math', 'rw', 'mixed', 'vocab')),
  fmt        text not null check (fmt in ('quick', 'standard', 'ranked')),
  ranked     boolean not null default false,
  status     text not null check (status in ('waiting', 'invited', 'active', 'done', 'cancelled', 'declined')),
  created_by uuid not null references auth.users (id) on delete cascade,
  invitee    uuid references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  started_at timestamptz,
  done_at    timestamptz,
  items      text[] not null,
  perms      jsonb not null,
  minutes    integer not null,
  winner     uuid
);
create index if not exists battles_open_idx on public.battles (status, program, sub, fmt, created_at);
create table if not exists public.battle_players (
  battle_id     uuid not null references public.battles (id) on delete cascade,
  user_id       uuid not null references auth.users (id) on delete cascade,
  joined_at     timestamptz not null default now(),
  started_at    timestamptz,
  finished_at   timestamptz,
  answers       jsonb,
  correct       integer,
  ms            integer,
  rating_before integer,
  rating_after  integer,
  xp            integer,
  primary key (battle_id, user_id)
);
create index if not exists battle_players_user_idx on public.battle_players (user_id, joined_at desc);

alter table public.arena_ratings  enable row level security;
alter table public.battles        enable row level security;
alter table public.battle_players enable row level security;
-- No student policies: everything goes through the functions below.

-- Battle XP is written by the server only, so the leaderboard can count it.
alter table public.xp_events drop constraint if exists xp_events_kind_check;
alter table public.xp_events add constraint xp_events_kind_check
  check (kind in ('q', 'lesson', 'mock', 'vocab', 'iset', 'iwrite', 'ispeak', 'imock', 'eles', 'egram', 'battle'));
alter table public.connect_notices drop constraint if exists connect_notices_kind_check;
alter table public.connect_notices add constraint connect_notices_kind_check
  check (kind in ('freq', 'facc', 'ginv', 'greq', 'gacc', 'binv', 'bdone'));

-- 3) Helpers -----------------------------------------------------------------
create or replace function public.arena_n(p_fmt text) returns integer language sql immutable as $$
  select case p_fmt when 'quick' then 5 when 'standard' then 10 else 20 end $$;
create or replace function public.arena_min(p_fmt text) returns integer language sql immutable as $$
  select case p_fmt when 'quick' then 5 when 'standard' then 15 else 30 end $$;

create or replace function public.arena_rating_of(p_user uuid) returns integer
language sql stable security definer set search_path = public as $$
  select coalesce((select rating from public.arena_ratings where user_id = p_user), 1000) $$;

-- Pick questions and a shuffle of the choices for each one.
create or replace function public.arena_pick(p_program text, p_sub text, p_n integer, out o_items text[], out o_perms jsonb)
language plpgsql volatile security definer set search_path = public as $$
declare q record; perm jsonb; k integer; arr integer[];
begin
  o_items := '{}'; o_perms := '[]'::jsonb;
  for q in
    select id, jsonb_array_length(choices) as nc from public.arena_questions
    where active and program = p_program
      and (p_sub = 'mixed' and sub in ('math', 'rw') or sub = p_sub)
    order by random() limit p_n
  loop
    select array_agg(x order by random()) into arr from generate_series(0, q.nc - 1) x;
    o_items := o_items || q.id; o_perms := o_perms || jsonb_build_array(to_jsonb(arr));
  end loop;
  if coalesce(array_length(o_items, 1), 0) < p_n then raise exception 'no_questions'; end if;
end $$;

-- Who is playing whom: a short card, never email.
create or replace function public.arena_card(p_user uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when p_user is null then null else (
    select public.connect_card_of(p) || jsonb_build_object('rating', public.arena_rating_of(p.id))
    from public.profiles p where p.id = p_user) end $$;

-- A player's own time limit has passed (or they never started within 48 hours).
create or replace function public.arena_player_over(b public.battles, pl public.battle_players) returns boolean
language sql stable as $$
  select pl.finished_at is not null
      or (pl.started_at is not null and now() > pl.started_at + make_interval(mins => b.minutes) + interval '30 seconds')
      or (pl.started_at is null and b.status = 'active' and now() > coalesce(b.started_at, b.created_at) + interval '48 hours') $$;

-- Close a battle once both players are over: scores, winner, ratings, XP, notices.
create or replace function public.arena_settle(p_id uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
declare b public.battles; p1 public.battle_players; p2 public.battle_players;
  ra integer; rb integer; ea numeric; sa numeric; da integer; db integer; w uuid; xa integer; xb integer; k constant integer := 32;
begin
  select * into b from public.battles where id = p_id for update;
  if not found then return; end if;
  -- Nobody joined in 24 hours (match) or 48 hours (invite): cancel.
  if b.status = 'waiting' and now() > b.created_at + interval '24 hours' then
    update public.battles set status = 'cancelled', done_at = now() where id = b.id; return;
  end if;
  if b.status = 'invited' and now() > b.created_at + interval '48 hours' then
    update public.battles set status = 'cancelled', done_at = now() where id = b.id; return;
  end if;
  if b.status <> 'active' then return; end if;
  select * into p1 from public.battle_players where battle_id = b.id and user_id = b.created_by;
  select * into p2 from public.battle_players where battle_id = b.id and user_id <> b.created_by;
  if p1 is null or p2 is null then return; end if;
  if not (public.arena_player_over(b, p1) and public.arena_player_over(b, p2)) then return; end if;

  -- Unfinished players: whatever they submitted (nothing) counts as 0, full time.
  update public.battle_players set finished_at = coalesce(finished_at, now()), correct = coalesce(correct, 0),
    ms = coalesce(ms, b.minutes * 60000) where battle_id = b.id;
  select * into p1 from public.battle_players where battle_id = b.id and user_id = b.created_by;
  select * into p2 from public.battle_players where battle_id = b.id and user_id <> b.created_by;

  w := case when p1.correct > p2.correct then p1.user_id when p2.correct > p1.correct then p2.user_id
            when p1.correct > 0 and p1.ms < p2.ms then p1.user_id when p2.correct > 0 and p2.ms < p1.ms then p2.user_id else null end;
  insert into public.arena_ratings (user_id) values (p1.user_id), (p2.user_id) on conflict do nothing;
  ra := public.arena_rating_of(p1.user_id); rb := public.arena_rating_of(p2.user_id);
  if b.ranked then
    ea := 1 / (1 + power(10, (rb - ra) / 400.0));
    sa := case when w = p1.user_id then 1 when w = p2.user_id then 0 else 0.5 end;
    da := round(k * (sa - ea)); db := -da;
  else da := 0; db := 0; end if;
  xa := case when w = p1.user_id then 150 when w is null then 100 else 60 end;
  xb := case when w = p2.user_id then 150 when w is null then 100 else 60 end;
  -- A player who never started gets no XP.
  if p1.started_at is null then xa := 0; end if;
  if p2.started_at is null then xb := 0; end if;

  update public.arena_ratings set rating = greatest(100, rating + da), played = played + 1,
    wins = wins + (case when w = p1.user_id then 1 else 0 end), losses = losses + (case when w = p2.user_id then 1 else 0 end), draws = draws + (case when w is null then 1 else 0 end), updated = now()
    where user_id = p1.user_id;
  update public.arena_ratings set rating = greatest(100, rating + db), played = played + 1,
    wins = wins + (case when w = p2.user_id then 1 else 0 end), losses = losses + (case when w = p1.user_id then 1 else 0 end), draws = draws + (case when w is null then 1 else 0 end), updated = now()
    where user_id = p2.user_id;
  update public.battle_players set rating_before = ra, rating_after = greatest(100, ra + da), xp = xa where battle_id = b.id and user_id = p1.user_id;
  update public.battle_players set rating_before = rb, rating_after = greatest(100, rb + db), xp = xb where battle_id = b.id and user_id = p2.user_id;
  if xa > 0 then
    insert into public.xp_events (user_id, k, program, kind, xp, at, day)
    values (p1.user_id, 'battle:' || b.id, b.program, 'battle', xa, now(), (now() at time zone 'utc')::date) on conflict do nothing;
  end if;
  if xb > 0 then
    insert into public.xp_events (user_id, k, program, kind, xp, at, day)
    values (p2.user_id, 'battle:' || b.id, b.program, 'battle', xb, now(), (now() at time zone 'utc')::date) on conflict do nothing;
  end if;
  update public.battles set status = 'done', done_at = now(), winner = w where id = b.id;
  perform public.connect_notify(p1.user_id, 'bdone', p2.user_id, b.id);
  perform public.connect_notify(p2.user_id, 'bdone', p1.user_id, b.id);
end $$;

-- Settle every battle of mine that is due (called before reading).
create or replace function public.arena_settle_mine(p_user uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
declare bid uuid;
begin
  for bid in select b.id from public.battles b
             where b.status in ('waiting', 'invited', 'active')
               and (b.created_by = p_user or b.invitee = p_user
                    or exists (select 1 from public.battle_players x where x.battle_id = b.id and x.user_id = p_user))
  loop perform public.arena_settle(bid); end loop;
end $$;

-- 4) Starting battles ---------------------------------------------------------
-- p_mode: match | friend. p_program: sat | english. p_sub: math | rw | mixed (SAT) or vocab (English).
-- p_fmt: quick | standard | ranked (ranked: matchmaking only; moves your rating).
create or replace function public.arena_start(p_mode text, p_program text, p_sub text, p_fmt text, p_friend uuid default null)
returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); b public.battles; pick record; myr integer; bid uuid;
begin
  if me is null then raise exception 'signin'; end if;
  if p_mode not in ('match', 'friend') or p_program not in ('sat', 'english') or p_fmt not in ('quick', 'standard', 'ranked')
     or (p_program = 'sat' and p_sub not in ('math', 'rw', 'mixed')) or (p_program = 'english' and p_sub <> 'vocab')
     or (p_mode = 'friend' and p_fmt = 'ranked') then
    raise exception 'bad_filter';
  end if;
  if (select count(*) from public.battles where created_by = me and created_at > now() - interval '1 day') >= 30 then
    raise exception 'limit';
  end if;
  perform public.arena_settle_mine(me);

  if p_mode = 'friend' then
    if p_friend is null or p_friend = me then raise exception 'self'; end if;
    if public.connect_blocked_pair(me, p_friend) then raise exception 'blocked'; end if;
    if public.connect_rel(me, p_friend) <> 'friends' then raise exception 'not_friends'; end if;
    if (select count(*) from public.battles where created_by = me and status in ('waiting', 'invited')) >= 5 then raise exception 'limit'; end if;
    select * into pick from public.arena_pick(p_program, p_sub, public.arena_n(p_fmt));
    insert into public.battles (mode, program, sub, fmt, ranked, status, created_by, invitee, items, perms, minutes)
    values ('friend', p_program, p_sub, p_fmt, false, 'invited', me, p_friend, pick.o_items, pick.o_perms, public.arena_min(p_fmt))
    returning id into bid;
    insert into public.battle_players (battle_id, user_id) values (bid, me);
    perform public.connect_notify(p_friend, 'binv', me, bid);
    return jsonb_build_object('id', bid, 'status', 'invited');
  end if;

  -- Matchmaking: join the oldest waiting battle with the same settings and a similar rating.
  myr := public.arena_rating_of(me);
  select bt.* into b from public.battles bt
  where bt.status = 'waiting' and bt.mode = 'match' and bt.program = p_program and bt.sub = p_sub and bt.fmt = p_fmt
    and bt.created_by <> me and not public.connect_blocked_pair(me, bt.created_by)
    and abs(public.arena_rating_of(bt.created_by) - myr) <= 400
  order by bt.created_at
  for update skip locked limit 1;
  if found then
    update public.battles set status = 'active', started_at = now() where id = b.id;
    insert into public.battle_players (battle_id, user_id) values (b.id, me);
    return jsonb_build_object('id', b.id, 'status', 'active');
  end if;
  if (select count(*) from public.battles where created_by = me and status = 'waiting') >= 3 then raise exception 'limit'; end if;
  select * into pick from public.arena_pick(p_program, p_sub, public.arena_n(p_fmt));
  insert into public.battles (mode, program, sub, fmt, ranked, status, created_by, items, perms, minutes)
  values ('match', p_program, p_sub, p_fmt, p_fmt = 'ranked', 'waiting', me, pick.o_items, pick.o_perms, public.arena_min(p_fmt))
  returning id into bid;
  insert into public.battle_players (battle_id, user_id) values (bid, me);
  return jsonb_build_object('id', bid, 'status', 'waiting');
end $$;

-- The invited friend accepts or declines.
create or replace function public.arena_respond(p_id uuid, p_accept boolean) returns text
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); b public.battles;
begin
  if me is null then raise exception 'signin'; end if;
  perform public.arena_settle(p_id);
  select * into b from public.battles where id = p_id for update;
  if not found or b.invitee is distinct from me or b.status <> 'invited' then raise exception 'not_found'; end if;
  if public.connect_blocked_pair(me, b.created_by) then raise exception 'blocked'; end if;
  if not p_accept then
    update public.battles set status = 'declined', done_at = now() where id = b.id;
    return 'declined';
  end if;
  update public.battles set status = 'active', started_at = now() where id = b.id;
  insert into public.battle_players (battle_id, user_id) values (b.id, me) on conflict do nothing;
  update public.connect_notices set read = true where user_id = me and kind = 'binv' and ref = b.id;
  return 'active';
end $$;

-- The creator withdraws a battle nobody has joined yet.
create or replace function public.arena_cancel(p_id uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'signin'; end if;
  update public.battles set status = 'cancelled', done_at = now()
  where id = p_id and created_by = me and status in ('waiting', 'invited');
  if not found then raise exception 'not_found'; end if;
end $$;

-- 5) Playing -----------------------------------------------------------------
-- Start (or resume) my clock and get the questions, without answers.
create or replace function public.arena_begin(p_id uuid) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); b public.battles; pl public.battle_players; qs jsonb;
begin
  if me is null then raise exception 'signin'; end if;
  perform public.arena_settle(p_id);
  select * into b from public.battles where id = p_id;
  select * into pl from public.battle_players where battle_id = p_id and user_id = me;
  if b.id is null or pl.user_id is null or b.status not in ('waiting', 'invited', 'active') then raise exception 'not_found'; end if;
  if pl.finished_at is not null then raise exception 'closed'; end if;
  if pl.started_at is null then
    update public.battle_players set started_at = now() where battle_id = p_id and user_id = me returning * into pl;
  elsif now() > pl.started_at + make_interval(mins => b.minutes) + interval '30 seconds' then
    raise exception 'closed';
  end if;
  select jsonb_agg(jsonb_build_object(
      'k', i - 1, 'sub', q.sub, 'stem', q.stem, 'passage', q.passage,
      'choices', (select jsonb_agg(q.choices -> ((b.perms -> (i - 1)::int) ->> j)::int order by j)
                  from generate_series(0, jsonb_array_length(q.choices) - 1) j))
    order by i)
  into qs
  from unnest(b.items) with ordinality as it(qid, i) join public.arena_questions q on q.id = it.qid;
  return jsonb_build_object('id', b.id, 'program', b.program, 'sub', b.sub, 'fmt', b.fmt, 'ranked', b.ranked,
    'minutes', b.minutes, 'started_at', pl.started_at, 'now', now(), 'questions', qs,
    'opponent', public.arena_card((select user_id from public.battle_players where battle_id = b.id and user_id <> me limit 1)),
    'invitee', case when b.status = 'invited' then public.arena_card(b.invitee) end);
end $$;

-- Send my answers once: {"0": 2, "1": 0, ...} (positions in the shuffled choices).
create or replace function public.arena_submit(p_id uuid, p_answers jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); b public.battles; pl public.battle_players; c integer := 0; i integer; ch integer; real integer; took integer;
begin
  if me is null then raise exception 'signin'; end if;
  select * into b from public.battles where id = p_id;
  select * into pl from public.battle_players where battle_id = p_id and user_id = me for update;
  if b.id is null or pl.user_id is null or pl.started_at is null then raise exception 'not_found'; end if;
  if pl.finished_at is not null then raise exception 'closed'; end if;
  if p_answers is null or jsonb_typeof(p_answers) <> 'object' then raise exception 'bad_answers'; end if;
  -- Answers that arrive after the time limit (plus a little grace) don't count.
  if now() > pl.started_at + make_interval(mins => b.minutes) + interval '30 seconds' then p_answers := '{}'::jsonb; end if;
  for i in 0 .. array_length(b.items, 1) - 1 loop
    if p_answers ? i::text and jsonb_typeof(p_answers -> i::text) = 'number' then
      ch := (p_answers ->> i::text)::int;
      if ch between 0 and jsonb_array_length(b.perms -> i) - 1 then
        real := ((b.perms -> i) ->> ch)::int;
        if real = (select answer from public.arena_questions where id = b.items[i + 1]) then c := c + 1; end if;
      end if;
    end if;
  end loop;
  took := least(b.minutes * 60000, greatest(0, (extract(epoch from now() - pl.started_at) * 1000)::int));
  update public.battle_players set finished_at = now(), answers = p_answers, correct = c, ms = took
  where battle_id = p_id and user_id = me;
  perform public.arena_settle(p_id);
  return jsonb_build_object('correct', c, 'ms', took);
end $$;

-- 6) Reading -------------------------------------------------------------------
-- One battle. Answers and explanations only once I have finished.
create or replace function public.arena_get(p_id uuid) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid(); b public.battles; mine public.battle_players; other public.battle_players; review jsonb;
begin
  if me is null then raise exception 'signin'; end if;
  perform public.arena_settle(p_id);
  select * into b from public.battles where id = p_id;
  if b.id is null or not (b.created_by = me or b.invitee = me
     or exists (select 1 from public.battle_players where battle_id = p_id and user_id = me)) then raise exception 'not_found'; end if;
  select * into mine  from public.battle_players where battle_id = p_id and user_id = me;
  select * into other from public.battle_players where battle_id = p_id and user_id <> me;
  if mine.finished_at is not null then
    select jsonb_agg(jsonb_build_object(
        'k', i - 1, 'sub', q.sub, 'stem', q.stem, 'passage', q.passage, 'steps', q.steps,
        'choices', (select jsonb_agg(q.choices -> ((b.perms -> (i - 1)::int) ->> j)::int order by j)
                    from generate_series(0, jsonb_array_length(q.choices) - 1) j),
        'answer', (select j from generate_series(0, jsonb_array_length(q.choices) - 1) j
                   where ((b.perms -> (i - 1)::int) ->> j)::int = q.answer),
        'mine', mine.answers -> ((i - 1)::text))
      order by i)
    into review
    from unnest(b.items) with ordinality as it(qid, i) join public.arena_questions q on q.id = it.qid;
  end if;
  return jsonb_build_object(
    'id', b.id, 'mode', b.mode, 'program', b.program, 'sub', b.sub, 'fmt', b.fmt, 'ranked', b.ranked, 'status', b.status,
    'n', array_length(b.items, 1), 'minutes', b.minutes, 'created_at', b.created_at, 'done_at', b.done_at,
    'creator', b.created_by = me,
    'result', case when b.status = 'done' then (case when b.winner = me then 'win' when b.winner is null then 'draw' else 'loss' end) end,
    'me', case when mine.user_id is null then null else jsonb_build_object(
      'started', mine.started_at is not null, 'finished', mine.finished_at is not null, 'correct', mine.correct, 'ms', mine.ms,
      'rating_before', mine.rating_before, 'rating_after', mine.rating_after, 'xp', mine.xp) end,
    'opponent', public.arena_card(coalesce(other.user_id, case when b.created_by = me then b.invitee else b.created_by end)),
    'opp', case when other.user_id is null then null else jsonb_build_object(
      'started', other.started_at is not null, 'finished', other.finished_at is not null,
      'correct', case when b.status = 'done' then other.correct end, 'ms', case when b.status = 'done' then other.ms end) end,
    'review', review);
end $$;

-- My battles: invitations to me, ones waiting for an opponent, ones in play, recent results.
create or replace function public.arena_list() returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'signin'; end if;
  perform public.arena_settle_mine(me);
  return coalesce((
    select jsonb_agg(x.j order by x.at desc) from (
      select coalesce(b.done_at, b.started_at, b.created_at) as at, jsonb_build_object(
        'id', b.id, 'mode', b.mode, 'program', b.program, 'sub', b.sub, 'fmt', b.fmt, 'ranked', b.ranked, 'status', b.status,
        'n', array_length(b.items, 1), 'at', coalesce(b.done_at, b.started_at, b.created_at), 'creator', b.created_by = me,
        'opponent', public.arena_card(coalesce(o.user_id, case when b.created_by = me then b.invitee else b.created_by end)),
        'started', m.started_at is not null, 'finished', m.finished_at is not null,
        'you', case when b.status = 'done' then m.correct end, 'them', case when b.status = 'done' then o.correct end,
        'dr', case when b.status = 'done' and b.ranked then m.rating_after - m.rating_before end,
        'result', case when b.status = 'done' then (case when b.winner = me then 'win' when b.winner is null then 'draw' else 'loss' end) end) as j
      from public.battles b
      left join public.battle_players m on m.battle_id = b.id and m.user_id = me
      left join public.battle_players o on o.battle_id = b.id and o.user_id <> me
      where (m.user_id is not null or b.invitee = me)
        and (b.status in ('waiting', 'invited', 'active') or coalesce(b.done_at, b.created_at) > now() - interval '60 days')
        and b.status not in ('cancelled', 'declined')
      order by coalesce(b.done_at, b.started_at, b.created_at) desc
      limit 40) x), '[]'::jsonb);
end $$;

-- My rating and record.
create or replace function public.arena_me() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then null else jsonb_build_object(
    'rating', coalesce(r.rating, 1000), 'played', coalesce(r.played, 0), 'wins', coalesce(r.wins, 0),
    'losses', coalesce(r.losses, 0), 'draws', coalesce(r.draws, 0)) end
  from (select 1) one left join public.arena_ratings r on r.user_id = auth.uid() $$;

-- 7) Permissions ---------------------------------------------------------------
do $$
declare f text;
begin
  foreach f in array array['arena_start(text, text, text, text, uuid)', 'arena_respond(uuid, boolean)', 'arena_cancel(uuid)',
    'arena_begin(uuid)', 'arena_submit(uuid, jsonb)', 'arena_get(uuid)', 'arena_list()', 'arena_me()'] loop
    execute 'revoke all on function public.' || f || ' from public, anon';
    execute 'grant execute on function public.' || f || ' to authenticated';
  end loop;
  foreach f in array array['arena_n(text)', 'arena_min(text)', 'arena_rating_of(uuid)', 'arena_pick(text, text, integer)', 'arena_card(uuid)',
    'arena_player_over(public.battles, public.battle_players)', 'arena_settle(uuid)', 'arena_settle_mine(uuid)'] loop
    execute 'revoke all on function public.' || f || ' from public, anon, authenticated';
  end loop;
end $$;

-- 8) Question pool (generated by scripts/arena-seed.mjs from the app's question bank) ----
-- ARENA-SEED-START
insert into public.arena_questions (id, program, sub, difficulty, level, stem, passage, choices, answer, steps) values
('sat-m0', 'sat', 'math', 'e', null, 'If \(3x + 7 = 22\), what is the value of \(x\)?', null, '["3","5","7","15"]'::jsonb, 1, '["Subtract 7 from both sides: \\(3x = 15\\).","Divide both sides by 3: \\(x = 5\\)."]'::jsonb),
('sat-m1', 'sat', 'math', 'e', null, 'A line passes through the points (1, 2) and (3, 8). What is the slope of the line?', null, '["2","3","4","6"]'::jsonb, 1, '["Slope = (8 − 2) ÷ (3 − 1).","= 6 ÷ 2 = 3."]'::jsonb),
('sat-m2', 'sat', 'math', 'e', null, 'A gym charges a one-time fee of $25 plus $15 per month. Which expression gives the total cost, in dollars, for \(m\) months?', null, '["\\(15m + 25\\)","\\(25m + 15\\)","\\(40m\\)","\\(15(m + 25)\\)"]'::jsonb, 0, '["The $25 fee is paid once, so it is the constant term.","Each month adds $15, so the monthly part is \\(15m\\).","Total cost: \\(15m + 25\\)."]'::jsonb),
('sat-m3', 'sat', 'math', 'm', null, 'If \(\frac{x}{x - 2} = 3\), what is the value of \(x\)?', null, '["−4","−1","3","6"]'::jsonb, 2, '["Multiply both sides by \\((x - 2)\\): \\(x = 3(x - 2)\\).","Expand: \\(x = 3x - 6\\), so \\(-2x = -6\\).","\\(x = 3\\). Check: 3 ÷ (3 − 2) = 3 ✓"]'::jsonb),
('sat-m4', 'sat', 'math', 'e', null, 'If \(x + y = 10\) and \(x - y = 4\), what is the value of \(x\)?', null, '["3","6","7","14"]'::jsonb, 2, '["Add the two equations: \\(2x = 14\\).","Divide by 2: \\(x = 7\\)."]'::jsonb),
('sat-m5', 'sat', 'math', 'e', null, 'The function \(f\) is defined by \(f(x) = x^2 - 4x + 1\). What is the value of \(f(3)\)?', null, '["−2","1","4","22"]'::jsonb, 0, '["Substitute 3: \\(f(3) = 3^2 - 4(3) + 1\\).","= 9 − 12 + 1 = −2."]'::jsonb),
('sat-m6', 'sat', 'math', 'm', null, 'What are the solutions to \(x^2 - 5x + 6 = 0\)?', null, '["1 and 6","2 and 3","−2 and −3","−1 and 6"]'::jsonb, 1, '["Factor: \\((x - 2)(x - 3) = 0\\).","So \\(x = 2\\) or \\(x = 3\\)."]'::jsonb),
('sat-m7', 'sat', 'math', 'e', null, 'Which expression is equivalent to \((2x)^3\)?', null, '["\\(6x\\)","\\(6x^3\\)","\\(8x^3\\)","\\(2x^3\\)"]'::jsonb, 2, '["Raise each factor to the 3rd power: \\((2x)^3 = 2^3 \\cdot  x^3\\).","\\(= 8x^3\\)."]'::jsonb),
('sat-m8', 'sat', 'math', 'm', null, 'If \(2^{x + 1} = 32\), what is the value of \(x\)?', null, '["3","4","5","16"]'::jsonb, 1, '["Write 32 as a power of 2: 32 = 2⁵.","So \\(x + 1 = 5\\), and \\(x = 4\\)."]'::jsonb),
('sat-m9', 'sat', 'math', 'e', null, 'Which expression is equivalent to \((x + 3)^2\)?', null, '["\\(x^2 + 9\\)","\\(x^2 + 6x + 9\\)","\\(x^2 + 3x + 9\\)","\\(x^2 + 6x + 6\\)"]'::jsonb, 1, '["Use \\((a + b)^2 = a^2 + 2ab + b^2\\).","\\((x + 3)^2 = x^2 + 6x + 9\\)."]'::jsonb),
('sat-m10', 'sat', 'math', 'e', null, 'What is 30% of 250?', null, '["25","55","75","83"]'::jsonb, 2, '["30% = 0.30.","0.30 × 250 = 75."]'::jsonb),
('sat-m11', 'sat', 'math', 'e', null, 'What is the mean of the data set 4, 8, 10, 14?', null, '["8","9","10","12"]'::jsonb, 1, '["Add the values: 4 + 8 + 10 + 14 = 36.","Divide by 4: 36 ÷ 4 = 9."]'::jsonb),
('sat-m12', 'sat', 'math', 'e', null, 'A car travels 180 miles in 3 hours at a constant speed. At this speed, how many miles will it travel in 5 hours?', null, '["240","280","300","360"]'::jsonb, 2, '["Speed = 180 ÷ 3 = 60 miles per hour.","Distance in 5 hours = 60 × 5 = 300 miles."]'::jsonb),
('sat-m13', 'sat', 'math', 'm', null, 'A jacket costs $80. Its price increases by 15%. What is the new price?', null, '["$88","$92","$95","$96"]'::jsonb, 1, '["15% of 80 = 0.15 × 80 = 12.","New price = 80 + 12 = $92."]'::jsonb),
('sat-m14', 'sat', 'math', 'e', null, 'A bag contains 4 red marbles and 6 blue marbles. If one marble is chosen at random, what is the probability that it is red?', null, '["\\(\\frac{1}{4}\\)","\\(\\frac{2}{5}\\)","\\(\\frac{2}{3}\\)","\\(\\frac{3}{5}\\)"]'::jsonb, 1, '["Total marbles: 4 + 6 = 10.","P(red)\\(= 4 \\div  10 = \\frac{2}{5}\\)."]'::jsonb),
('sat-m15', 'sat', 'math', 'e', null, 'A right triangle has legs of length 6 and 8. What is the length of its hypotenuse?', null, '["10","12","14","48"]'::jsonb, 0, '["Pythagorean theorem: \\(c^2 = 6^2 + 8^2 = 36 + 64 = 100\\).","\\(c = 10\\)."]'::jsonb),
('sat-m16', 'sat', 'math', 'e', null, 'What is the area of a circle with radius 3?', null, '["3π","6π","9π","18π"]'::jsonb, 2, '["Area of a circle: \\(A = \\pi r^2\\).","\\(A = \\pi (3)^2 = 9\\pi\\)."]'::jsonb),
('sat-m17', 'sat', 'math', 'e', null, 'Two angles of a triangle measure 50° and 60°. What is the measure of the third angle?', null, '["60°","70°","80°","90°"]'::jsonb, 1, '["The angles of a triangle add up to 180°.","180° − 50° − 60° = 70°."]'::jsonb),
('sat-m18', 'sat', 'math', 'm', null, 'In a right triangle, angle θ is acute and sin θ \(= \frac{3}{5}\). What is cos θ?', null, '["\\(\\frac{3}{4}\\)","\\(\\frac{4}{3}\\)","\\(\\frac{4}{5}\\)","\\(\\frac{5}{4}\\)"]'::jsonb, 2, '["sin θ = opposite ÷ hypotenuse = 3 ÷ 5, so use a triangle with opposite side 3 and hypotenuse 5.","Adjacent side \\(= \\sqrt{5^2 - 3^2} = 4\\).","cos θ = adjacent ÷ hypotenuse \\(= \\frac{4}{5}\\)."]'::jsonb),
('sat-m19', 'sat', 'math', 'e', null, 'A rectangle has a perimeter of 30 and a length of 9. What is its width?', null, '["6","12","15","21"]'::jsonb, 0, '["Perimeter = 2(length + width), so \\(30 = 2(9 + w)\\).","\\(15 = 9 + w\\), so \\(w = 6\\)."]'::jsonb),
('sat-m20', 'sat', 'math', 'm', null, 'If \(4(x - 1) = 2x + 10\), what is the value of \(x\)?', null, '["3","5","7","9"]'::jsonb, 2, '["Distribute: \\(4x - 4 = 2x + 10\\).","Subtract \\(2x\\) and add 4: \\(2x = 14\\).","\\(x = 7\\)."]'::jsonb),
('sat-m21', 'sat', 'math', 'e', null, 'Which value of \(x\) satisfies the inequality \(2x - 5 > 9\)?', null, '["5","6","7","8"]'::jsonb, 3, '["Add 5 to both sides: \\(2x > 14\\).","Divide by 2: \\(x > 7\\). Only 8 is greater than 7."]'::jsonb),
('sat-m22', 'sat', 'math', 'e', null, 'The line \(y = 2x + b\) passes through the point (3, 11). What is the value of \(b\)?', null, '["3","5","7","11"]'::jsonb, 1, '["Substitute the point: \\(11 = 2(3) + b\\).","\\(11 = 6 + b\\), so \\(b = 5\\)."]'::jsonb),
('sat-m23', 'sat', 'math', 'm', null, 'If \(2x + y = 11\) and \(x - y = 1\), what is the value of \(y\)?', null, '["2","3","4","5"]'::jsonb, 1, '["Add the equations: \\(3x = 12\\), so \\(x = 4\\).","Substitute: \\(4 - y = 1\\), so \\(y = 3\\)."]'::jsonb),
('sat-m24', 'sat', 'math', 'm', null, 'A plumber charges a $60 visit fee plus $45 per hour. The total bill is $240. How many hours did the plumber work?', null, '["3","4","5","6"]'::jsonb, 1, '["Write the equation: \\(60 + 45h = 240\\).","\\(45h = 180\\), so \\(h = 4\\)."]'::jsonb),
('sat-m25', 'sat', 'math', 'm', null, 'If \(g(x) = 2x^2 - 3\), what is the value of \(g(-2)\)?', null, '["−11","−5","5","11"]'::jsonb, 2, '["Substitute −2: \\(g(-2) = 2(-2)^2 - 3\\).","\\((-2)^2 = 4\\), so 2(4) − 3 = 5."]'::jsonb),
('sat-m26', 'sat', 'math', 'e', null, 'Which expression is equivalent to \((x - 4)(x + 4)\)?', null, '["\\(x^2 - 16\\)","\\(x^2 + 16\\)","\\(x^2 - 8x - 16\\)","\\(x^2 - 8\\)"]'::jsonb, 0, '["This is a difference of squares: \\((a - b)(a + b) = a^2 - b^2\\).","\\((x - 4)(x + 4) = x^2 - 16\\)."]'::jsonb),
('sat-m27', 'sat', 'math', 'h', null, 'What is the positive solution to the equation \(x^2 = 2x + 15\)?', null, '["3","5","15","17"]'::jsonb, 1, '["Move all terms to one side: \\(x^2 - 2x - 15 = 0\\).","Factor: \\((x - 5)(x + 3) = 0\\).","The solutions are 5 and −3, so the positive solution is 5."]'::jsonb),
('sat-m28', 'sat', 'math', 'e', null, 'What is the median of the data set 3, 7, 7, 9, 14?', null, '["7","8","9","14"]'::jsonb, 0, '["The values are already in order.","The middle (3rd) value is 7."]'::jsonb),
('sat-m29', 'sat', 'math', 'm', null, 'A line of best fit for test scores is \(y = 1.5x + 20\), where \(x\) is the number of hours studied. What score does the model predict for 10 hours of study?', null, '["30","35","40","45"]'::jsonb, 1, '["Substitute \\(x = 10\\): \\(y = 1.5(10) + 20\\).","\\(y = 15 + 20 = 35\\)."]'::jsonb),
('sat-m30', 'sat', 'math', 'e', null, 'A rectangular box has a length of 5, a width of 4 and a height of 3. What is its volume?', null, '["12","47","60","94"]'::jsonb, 2, '["Volume of a rectangular box = length × width × height.","5 × 4 × 3 = 60."]'::jsonb),
('sat-m31', 'sat', 'math', 'm', null, 'A circle has a circumference of 10π. What is its radius?', null, '["5","10","20","25"]'::jsonb, 0, '["Circumference \\(= 2\\pi r\\), so \\(2\\pi r = 10\\pi\\).","\\(r = 5\\)."]'::jsonb),
('sat-m32', 'sat', 'math', 'm', null, 'In a random sample of 200 students at a school, 120 said they walk to school. Based on the sample, about how many of the school’s 1,500 students walk to school?', null, '["600","750","900","1,200"]'::jsonb, 2, '["Sample proportion: 120 ÷ 200 = 0.6.","Estimate: 0.6 × 1,500 = 900."]'::jsonb),
('sat-m33', 'sat', 'math', 'h', null, 'The system \(3x + 2y = 12\) and \(6x + ky = 24\) has infinitely many solutions. What is the value of \(k\)?', null, '["2","4","6","8"]'::jsonb, 1, '["Infinitely many solutions means the second equation is a multiple of the first.","Multiplying the first equation by 2 gives \\(6x + 4y = 24\\).","So \\(k = 4\\)."]'::jsonb),
('sat-r0', 'sat', 'rw', 'e', null, 'Which choice completes the text with the most logical and precise word?', 'The scientist’s explanation was so <span class="blank"></span> that even students with no background in chemistry could follow it.', '["lucid","obscure","hesitant","redundant"]'::jsonb, 0, '["The clue “even students with no background could follow it” tells you the explanation was clear.","“Lucid” means clear and easy to understand."]'::jsonb),
('sat-r1', 'sat', 'rw', 'e', null, 'Which choice completes the text with the most logical and precise word?', 'Although the committee initially rejected the proposal, it later <span class="blank"></span> its position after reviewing new evidence.', '["reinforced","reconsidered","concealed","celebrated"]'::jsonb, 1, '["“Although … initially rejected … later” signals a change after new evidence.","“Reconsidered” means thought about again and changed."]'::jsonb),
('sat-r2', 'sat', 'rw', 'm', null, 'Which choice completes the text with the most logical and precise word?', 'The essay is admired for its <span class="blank"></span> style: every sentence is precise, and there are no unnecessary words.', '["economical","extravagant","careless","ornamental"]'::jsonb, 0, '["“Precise” and “no unnecessary words” describe a style that uses words sparingly.","“Economical” here means using no more than is needed."]'::jsonb),
('sat-r3', 'sat', 'rw', 'm', null, 'Which choice best describes the function of the second sentence in the overall structure of the text?', 'Many people assume that deserts are nearly lifeless. In fact, the Sonoran Desert supports a remarkable variety of plants and animals, many of which have adapted to survive with very little water.', '["It challenges the assumption described in the first sentence.","It gives an example that supports the first sentence.","It introduces a topic unrelated to the first sentence.","It restates the first sentence in different words."]'::jsonb, 0, '["The first sentence states a common assumption.","The second begins “In fact” and gives evidence against it, so it challenges the assumption."]'::jsonb),
('sat-r4', 'sat', 'rw', 'e', null, 'According to the text, what does the length of the waggle indicate?', 'Honeybees share the location of food through a movement called the waggle dance. The angle of the dance shows the direction of the food relative to the sun, and the length of the waggle shows how far away the food is.', '["The type of food that was found","The distance to the food","The direction of the sun","The number of bees needed"]'::jsonb, 1, '["The text says “the length of the waggle shows how far away the food is.”","So the length indicates the distance to the food."]'::jsonb),
('sat-r5', 'sat', 'rw', 'e', null, 'Which choice best states the main idea of the text?', 'Urban gardens do more than provide fresh vegetables. They can lower nearby temperatures, give neighbors a place to meet, and create habitat for pollinators such as bees and butterflies.', '["Urban gardens offer several benefits beyond food.","Urban gardens are expensive to maintain.","Bees prefer cities to rural areas.","Vegetables grow faster in cities."]'::jsonb, 0, '["The text lists several benefits: cooler temperatures, a place to meet, and habitat for pollinators.","The main idea is that urban gardens offer benefits beyond food."]'::jsonb),
('sat-r6', 'sat', 'rw', 'm', null, 'Which conclusion is most reasonable based on the text?', 'A student noticed that plants placed near a window grew taller than identical plants kept in a dark corner, even though both groups received the same amount of water.', '["Water has no effect on plant growth.","Light likely affected how tall the plants grew.","Plants in dark corners need more water.","Windows add nutrients to the air."]'::jsonb, 1, '["The only difference between the two groups was their location: near a window or in a dark corner.","Water was the same, so light is the most reasonable explanation."]'::jsonb),
('sat-r7', 'sat', 'rw', 'm', null, 'Which finding, if true, would most directly support the student’s claim?', 'A student claims that people remember details better when they read printed text than when they read the same text on a screen.', '["Participants who read a printed story recalled more details than those who read it on a tablet.","Most participants said they preferred reading on tablets.","Tablets are lighter and easier to carry than printed books.","Some participants read faster on screens than on paper."]'::jsonb, 0, '["The claim compares memory after reading print versus a screen.","Only the first choice reports a finding that directly compares recall on paper and on a tablet."]'::jsonb),
('sat-r8', 'sat', 'rw', 'e', null, 'Based on the text, how many students said they have no fixed study time?', 'In a survey of 200 students, 120 said they usually study in the evening and 50 said they usually study in the morning. The rest said they have no fixed study time.', '["30","50","70","80"]'::jsonb, 0, '["120 + 50 = 170 students study at a fixed time.","200 − 170 = 30 students have no fixed study time."]'::jsonb),
('sat-r9', 'sat', 'rw', 'e', null, 'Which choice best describes the main purpose of the text?', 'Before the invention of refrigeration, people preserved food by salting, drying, or smoking it.', '["To describe earlier methods of preserving food","To argue that refrigeration is unnecessary","To explain how refrigerators work","To compare the taste of preserved foods"]'::jsonb, 0, '["The text lists salting, drying and smoking as ways food was kept.","Its purpose is to describe earlier preservation methods."]'::jsonb),
('sat-r10', 'sat', 'rw', 'e', null, 'Which choice completes the text so that it conforms to the conventions of Standard English?', 'The team of researchers <span class="blank"></span> published its findings last spring.', '["have","has","were","are"]'::jsonb, 1, '["The subject is “team”; “of researchers” is only a describing phrase.","A singular subject takes the singular verb “has”."]'::jsonb),
('sat-r11', 'sat', 'rw', 'm', null, 'Which choice completes the text so that it conforms to the conventions of Standard English?', 'The museum’s new exhibit features three <span class="blank"></span> a painter, a sculptor, and a photographer.', '["artists;","artists:","artists, and","artists"]'::jsonb, 1, '["The words after the blank list the three artists.","A colon introduces a list after a complete clause."]'::jsonb),
('sat-r12', 'sat', 'rw', 'e', null, 'Which choice completes the text so that it conforms to the conventions of Standard English?', 'Each of the students <span class="blank"></span> responsible for bringing a calculator to the exam.', '["are","were","is","be"]'::jsonb, 2, '["“Each” is singular.","So the verb must be “is”."]'::jsonb),
('sat-r13', 'sat', 'rw', 'h', null, 'Which choice completes the text so that it conforms to the conventions of Standard English?', 'After finishing the experiment, <span class="blank"></span>', '["the data were recorded by the students.","the students recorded the data.","recording the data was the next step.","the data was recorded."]'::jsonb, 1, '["The opening phrase “After finishing the experiment” must describe whoever finished it.","The words right after the comma must therefore be “the students”."]'::jsonb),
('sat-r14', 'sat', 'rw', 'm', null, 'Which choice completes the text so that it conforms to the conventions of Standard English?', 'The novel, which was first published in 1952<span class="blank"></span> still popular with readers today.', '[", is","is","; is",": is"]'::jsonb, 0, '["“which was first published in 1952” is extra (nonessential) information.","It must be closed with a comma before the main verb “is”."]'::jsonb),
('sat-r15', 'sat', 'rw', 'm', null, 'Which choice completes the text so that it conforms to the conventions of Standard English?', 'On weekends, she enjoys hiking, swimming, and <span class="blank"></span>', '["to ride bikes.","riding bikes.","she rides bikes.","rode bikes."]'::jsonb, 1, '["The list uses -ing forms: hiking, swimming.","“riding bikes” keeps the list parallel."]'::jsonb),
('sat-r16', 'sat', 'rw', 'e', null, 'Which choice completes the text with the most logical transition?', 'Solar panels can reduce a household’s electricity bills. <span class="blank"></span> they can be expensive to install.', '["Therefore,","For example,","However,","Similarly,"]'::jsonb, 2, '["The first sentence gives a benefit; the second gives a drawback.","“However” signals this contrast."]'::jsonb),
('sat-r17', 'sat', 'rw', 'e', null, 'Which choice completes the text with the most logical transition?', 'The city added twenty miles of protected bike lanes. <span class="blank"></span> more residents began cycling to work the following year.', '["Nevertheless,","As a result,","In contrast,","For instance,"]'::jsonb, 1, '["More bike lanes came first; more cycling followed.","“As a result” signals cause and effect."]'::jsonb),
('sat-r18', 'sat', 'rw', 'e', null, 'The student wants to emphasize the purpose of the Great Wall. Which choice most effectively uses relevant information from the notes to accomplish this goal?', 'While researching a topic, a student took these notes:<br>• The Great Wall of China is a series of fortifications.<br>• It was built and rebuilt over many centuries.<br>• Its main purpose was to protect against invasions.', '["The Great Wall of China was built mainly to protect against invasions.","The Great Wall of China is a series of fortifications.","The Great Wall of China was built over many centuries.","The Great Wall of China is located in China."]'::jsonb, 0, '["The goal is to emphasize the wall’s purpose.","Only the first choice states its purpose."]'::jsonb),
('sat-r19', 'sat', 'rw', 'm', null, 'Which choice completes the text with the most logical transition?', 'Octopuses can change the color of their skin in a fraction of a second. <span class="blank"></span> some species can also change the texture of their skin to match rocks or coral.', '["Moreover,","Instead,","Consequently,","Nevertheless,"]'::jsonb, 0, '["The second sentence adds another, similar ability.","“Moreover” signals added information."]'::jsonb),
('sat-r20', 'sat', 'rw', 'm', null, 'Which choice completes the text with the most logical and precise word?', 'The new bridge’s design was deliberately <span class="blank"></span>: engineers avoided decoration so that every part served a structural purpose.', '["functional","whimsical","fragile","temporary"]'::jsonb, 0, '["The clue “every part served a structural purpose” points to a practical design.","“Functional” means designed to be practical and useful."]'::jsonb),
('sat-r21', 'sat', 'rw', 'h', null, 'Based on the texts, how would the author of Text 2 most likely respond to the historians in Text 1?', '<b>Text 1</b><br>Some historians argue that the printing press spread new ideas mainly among wealthy readers.<br><br><b>Text 2</b><br>Recent studies of cheap pamphlets show that printed material also reached ordinary workers, who often read aloud to one another.', '["By arguing that printed ideas reached a broader audience than the historians suggest","By agreeing that only wealthy people could read","By claiming the printing press was invented later than believed","By stating that pamphlets were too expensive for workers"]'::jsonb, 0, '["Text 1 says ideas spread mainly among the wealthy.","Text 2 gives evidence that ordinary workers were reached too, so it would say the audience was broader."]'::jsonb),
('sat-r22', 'sat', 'rw', 'm', null, 'Which choice most logically follows from the text?', 'Researchers found that lizards of one species living on a windy island have shorter legs than lizards of the same species on a calm island nearby. Shorter legs help lizards grip branches tightly.', '["Shorter legs may help the lizards hold on during strong winds.","Shorter legs make the lizards run faster on sand.","Leg length is unrelated to the lizards’ environment.","Only young lizards have shorter legs."]'::jsonb, 0, '["The windy island lizards have shorter legs, and shorter legs help with gripping.","The logical conclusion links short legs to holding on in the wind."]'::jsonb),
('sat-r23', 'sat', 'rw', 'm', null, 'Which choice completes the text so that it conforms to the conventions of Standard English?', 'The storm knocked out power across the <span class="blank"></span> worked through the night to restore it.', '["city, crews","city; crews","city crews","city, and, crews"]'::jsonb, 1, '["Both parts are complete sentences: “The storm knocked out power across the city” and “crews worked through the night”.","Two complete sentences can be joined with a semicolon."]'::jsonb),
('sat-r24', 'sat', 'rw', 'h', null, 'Which choice completes the text so that it conforms to the conventions of Standard English?', 'Neither the coach nor the players <span class="blank"></span> ready for the sudden change in the weather.', '["was","were","is","has been"]'::jsonb, 1, '["With “neither … nor”, the verb agrees with the nearer subject.","The nearer subject is “players” (plural), and the sentence is in the past, so use “were”."]'::jsonb),
('sat-r25', 'sat', 'rw', 'm', null, 'Which choice completes the text with the most logical transition?', 'Most desert plants store water in thick stems or leaves. <span class="blank"></span> some desert plants grow roots that reach water deep below the surface.', '["In addition,","In contrast,","As a result,","For example,"]'::jsonb, 0, '["The second sentence adds another way desert plants get water.","“In addition” signals added information."]'::jsonb),
('sat-r26', 'sat', 'rw', 'm', null, 'The student wants to emphasize how quickly bamboo grows. Which choice most effectively uses relevant information from the notes to accomplish this goal?', 'While researching a topic, a student took these notes:<br>• Bamboo can grow up to 90 cm in a single day.<br>• It is used for building, paper and food.<br>• It releases more oxygen than many trees.', '["Bamboo can grow up to 90 cm in a single day.","Bamboo is used for building, paper and food.","Bamboo releases more oxygen than many trees.","Bamboo is a plant found in many countries."]'::jsonb, 0, '["The goal is the speed of growth.","Only the first choice gives a growth rate."]'::jsonb),
('sat-r27', 'sat', 'rw', 'm', null, 'Which choice best describes the data?', 'A table shows recycling rates for two towns. Town A recycled 40% of its waste in 2020 and 55% in 2023. Town B recycled 50% of its waste in both years.', '["Town A’s recycling rate increased, while Town B’s stayed the same.","Both towns’ recycling rates increased.","Town B recycled a greater share than Town A in 2023.","Town A’s recycling rate decreased."]'::jsonb, 0, '["Town A went from 40% to 55%: an increase.","Town B stayed at 50%: no change."]'::jsonb),
('en-hello', 'english', 'vocab', 'm', 'prea1', 'What does <b>hello</b> mean?', null, '["A clear liquid that we drink.","a word you say when you meet someone","the number 0","well, OK"]'::jsonb, 1, '["\"hello\" (exclamation) means: a word you say when you meet someone","Example: Hello, I''m Tom."]'::jsonb),
('en-goodbye', 'english', 'vocab', 'm', 'prea1', 'What does <b>goodbye</b> mean?', null, '["a word you say when you meet someone","Little in size.","the number 12 (10 + 2)","a word you say when you leave someone"]'::jsonb, 3, '["\"goodbye\" (exclamation) means: a word you say when you leave someone","Example: Goodbye, Anna! See you!"]'::jsonb),
('en-name', 'english', 'vocab', 'm', 'prea1', 'What does <b>name</b> mean?', null, '["Pages with words that you read.","Your parents, children, brothers and sisters.","what people call you, for example Tom or Anna","the number 0"]'::jsonb, 2, '["\"name\" (noun) means: what people call you, for example Tom or Anna","Example: My name is Laylo."]'::jsonb),
('en-fine', 'english', 'vocab', 'm', 'prea1', 'What does <b>fine</b> mean?', null, '["Little in size.","well, OK","A basic food made from flour.","Feeling good and smiling."]'::jsonb, 1, '["\"fine\" (adjective) means: well, OK","Example: I''m fine, thank you."]'::jsonb),
('en-thank-you', 'english', 'vocab', 'm', 'prea1', 'What does <b>thank you</b> mean?', null, '["A basic food made from flour.","A clear liquid that we drink.","words you say when someone helps you or gives you something","Large in size."]'::jsonb, 2, '["\"thank you\" (phrase) means: words you say when someone helps you or gives you something","Example: Thank you, Tom!"]'::jsonb),
('en-zero', 'english', 'vocab', 'm', 'prea1', 'What does <b>zero</b> mean?', null, '["Little in size.","Pages with words that you read.","the number 0","the number 20 (10 + 10)"]'::jsonb, 2, '["\"zero\" (number) means: the number 0","Example: Ten minus ten is zero."]'::jsonb),
('en-twelve', 'english', 'vocab', 'm', 'prea1', 'What does <b>twelve</b> mean?', null, '["the number 0","a word you say when you meet someone","the number 12 (10 + 2)","Feeling good and smiling."]'::jsonb, 2, '["\"twelve\" (number) means: the number 12 (10 + 2)","Example: My brother is twelve."]'::jsonb),
('en-fifteen', 'english', 'vocab', 'm', 'prea1', 'What does <b>fifteen</b> mean?', null, '["what people call you, for example Tom or Anna","A basic food made from flour.","the number 15 (10 + 5)","words you say when someone helps you or gives you something"]'::jsonb, 2, '["\"fifteen\" (number) means: the number 15 (10 + 5)","Example: The break is fifteen minutes."]'::jsonb),
('en-twenty', 'english', 'vocab', 'm', 'prea1', 'What does <b>twenty</b> mean?', null, '["A clear liquid that we drink.","Little in size.","the number 20 (10 + 10)","the number 12 (10 + 2)"]'::jsonb, 2, '["\"twenty\" (number) means: the number 20 (10 + 10)","Example: I''m twenty years old."]'::jsonb),
('en-old', 'english', 'vocab', 'm', 'prea1', 'What does <b>old</b> mean?', null, '["A clear liquid that we drink.","Feeling good and smiling.","We use it to talk about age: How old are you? I''m 12 years old.","The early part of the day."]'::jsonb, 2, '["\"old\" (adjective) means: We use it to talk about age: How old are you? I''m 12 years old.","Example: How old is your sister?"]'::jsonb),
('en-student', 'english', 'vocab', 'm', 'a1', 'What does <b>student</b> mean?', null, '["a person who studies at a school, college or university","a person whose job is to help people learn","To do a job.","in most cases; most of the time"]'::jsonb, 0, '["\"student\" (noun) means: a person who studies at a school, college or university","Example: Are you a student?"]'::jsonb),
('en-teacher', 'english', 'vocab', 'm', 'a1', 'What does <b>teacher</b> mean?', null, '["a building where people live, usually one family","Saturday and Sunday, when most people do not work","A big town.","a person whose job is to help people learn"]'::jsonb, 3, '["\"teacher\" (noun) means: a person whose job is to help people learn","Example: Our teacher is very kind."]'::jsonb),
('en-friend', 'english', 'vocab', 'm', 'a1', 'What does <b>friend</b> mean?', null, '["Seven days.","a person you know well and like","school work that you do at home","Not at any time."]'::jsonb, 1, '["\"friend\" (noun) means: a person you know well and like","Example: Tom and I are friends."]'::jsonb),
('en-tired', 'english', 'vocab', 'm', 'a1', 'What does <b>tired</b> mean?', null, '["needing rest or sleep","Every time; at all times.","a person who studies at a school, college or university","To do a job."]'::jsonb, 0, '["\"tired\" (adjective) means: needing rest or sleep","Example: She isn''t tired."]'::jsonb),
('en-ready', 'english', 'vocab', 'm', 'a1', 'What does <b>ready</b> mean?', null, '["To take liquid into your body.","able to start something now","To do a job.","To put food in your mouth."]'::jsonb, 1, '["\"ready\" (adjective) means: able to start something now","Example: Are you ready? — Yes, we are."]'::jsonb),
('en-house', 'english', 'vocab', 'm', 'a1', 'What does <b>house</b> mean?', null, '["A big town.","Not at any time.","to get out of bed after sleeping","a building where people live, usually one family"]'::jsonb, 3, '["\"house\" (noun) means: a building where people live, usually one family","Example: We live in a big house near the park."]'::jsonb),
('en-school', 'english', 'vocab', 'm', 'a1', 'What does <b>school</b> mean?', null, '["to know what something means","in most cases; most of the time","a place where children go to learn","To do a job."]'::jsonb, 2, '["\"school\" (noun) means: a place where children go to learn","Example: My little sister walks to school."]'::jsonb),
('en-usually', 'english', 'vocab', 'm', 'a1', 'What does <b>usually</b> mean?', null, '["a place where children go to learn","in most cases; most of the time","Every time; at all times.","About thirty days; January is one."]'::jsonb, 1, '["\"usually\" (adverb) means: in most cases; most of the time","Example: We usually have dinner at home."]'::jsonb),
('en-get-up', 'english', 'vocab', 'm', 'a1', 'What does <b>get up</b> mean?', null, '["a building where people live, usually one family","to get out of bed after sleeping","able to start something now","in most cases; most of the time"]'::jsonb, 1, '["\"get up\" (phrasal verb) means: to get out of bed after sleeping","Example: She gets up early on weekdays."]'::jsonb),
('en-breakfast', 'english', 'vocab', 'm', 'a1', 'What does <b>breakfast</b> mean?', null, '["needing rest or sleep","Saturday and Sunday, when most people do not work","Seven days.","the first meal of the day, eaten in the morning"]'::jsonb, 3, '["\"breakfast\" (noun) means: the first meal of the day, eaten in the morning","Example: He has breakfast at half past seven."]'::jsonb),
('en-often', 'english', 'vocab', 'm', 'a1', 'What does <b>often</b> mean?', null, '["able to start something now","many times; again and again","To take liquid into your body.","To put food in your mouth."]'::jsonb, 1, '["\"often\" (adverb) means: many times; again and again","Example: Do you often play football?"]'::jsonb),
('en-weekend', 'english', 'vocab', 'm', 'a1', 'What does <b>weekend</b> mean?', null, '["Seven days.","Saturday and Sunday, when most people do not work","A big town.","About thirty days; January is one."]'::jsonb, 1, '["\"weekend\" (noun) means: Saturday and Sunday, when most people do not work","Example: We don''t get up early at the weekend."]'::jsonb),
('en-meat', 'english', 'vocab', 'm', 'a1', 'What does <b>meat</b> mean?', null, '["needing rest or sleep","a person whose job is to help people learn","in most cases; most of the time","food from animals, for example beef or chicken"]'::jsonb, 3, '["\"meat\" (noun) means: food from animals, for example beef or chicken","Example: Does your family eat a lot of meat?"]'::jsonb),
('en-homework', 'english', 'vocab', 'm', 'a1', 'What does <b>homework</b> mean?', null, '["the first meal of the day, eaten in the morning","Not at any time.","needing rest or sleep","school work that you do at home"]'::jsonb, 3, '["\"homework\" (noun) means: school work that you do at home","Example: He doesn''t do his homework in the morning."]'::jsonb),
('en-understand', 'english', 'vocab', 'm', 'a1', 'What does <b>understand</b> mean?', null, '["able to start something now","to know what something means","To have your home in a place.","To take liquid into your body."]'::jsonb, 1, '["\"understand\" (verb) means: to know what something means","Example: I don''t understand this word."]'::jsonb),
('en-yesterday', 'english', 'vocab', 'm', 'a2', 'What does <b>yesterday</b> mean?', null, '["on the day before today","After the usual time.","Time away from work or school.","Rain, sun, wind and snow."]'::jsonb, 0, '["\"yesterday\" (adverb) means: on the day before today","Example: I called my grandmother yesterday."]'::jsonb),
('en-ago', 'english', 'vocab', 'm', 'a2', 'What does <b>ago</b> mean?', null, '["a journey to a place and back again","To go to other places.","Time away from work or school.","before now; it comes after a period of time: two days ago"]'::jsonb, 3, '["\"ago\" (adverb) means: before now; it comes after a period of time: two days ago","Example: They moved to Tashkent five years ago."]'::jsonb),
('en-buy', 'english', 'vocab', 'm', 'a2', 'What does <b>buy</b> mean?', null, '["to get something by paying money for it (past form: bought)","To see something after looking for it.","on the day before today","Before the usual time."]'::jsonb, 0, '["\"buy\" (verb) means: to get something by paying money for it (past form: bought)","Example: She bought a new phone last week."]'::jsonb),
('en-trip', 'english', 'vocab', 'm', 'a2', 'What does <b>trip</b> mean?', null, '["After the usual time.","To take dirt away.","a journey to a place and back again","To go to other places."]'::jsonb, 2, '["\"trip\" (noun) means: a journey to a place and back again","Example: We had a great trip to Bukhara last summer."]'::jsonb),
('en-arrive', 'english', 'vocab', 'm', 'a2', 'What does <b>arrive</b> mean?', null, '["Before the usual time.","to reach a place at the end of a journey","to get something by paying money for it (past form: bought)","To see something after looking for it."]'::jsonb, 1, '["\"arrive\" (verb) means: to reach a place at the end of a journey","Example: The train arrived ten minutes late."]'::jsonb),
('en-experience', 'english', 'vocab', 'm', 'b1', 'What does <b>experience</b> mean?', null, '["something that happens to you and affects how you think or feel","to succeed in doing something after working hard","Before now; before this time.","To reach a goal; to do well."]'::jsonb, 0, '["\"experience\" (noun) means: something that happens to you and affects how you think or feel","Example: Working as a volunteer has been a great experience for me."]'::jsonb),
('en-abroad', 'english', 'vocab', 'm', 'b1', 'What does <b>abroad</b> mean?', null, '["Before now; before this time.","A chance to do something good.","in or to another country","Used to join two contrasting ideas; but."]'::jsonb, 2, '["\"abroad\" (adverb) means: in or to another country","Example: Have you ever studied abroad?"]'::jsonb),
('en-once', 'english', 'vocab', 'm', 'b1', 'What does <b>once</b> mean?', null, '["one time only","A short time ago.","To choose after thinking.","to succeed in doing something after working hard"]'::jsonb, 0, '["\"once\" (adverb) means: one time only","Example: I have been to Moscow only once."]'::jsonb),
('en-try', 'english', 'vocab', 'm', 'b1', 'What does <b>try</b> mean?', null, '["something that happens to you and affects how you think or feel","A short time ago.","To become better, or make something better.","to do or taste something to find out what it is like"]'::jsonb, 3, '["\"try\" (verb) means: to do or taste something to find out what it is like","Example: She has never tried Japanese food."]'::jsonb),
('en-achieve', 'english', 'vocab', 'm', 'b1', 'What does <b>achieve</b> mean?', null, '["Before now; before this time.","Something you do regularly.","A chance to do something good.","to succeed in doing something after working hard"]'::jsonb, 3, '["\"achieve\" (verb) means: to succeed in doing something after working hard","Example: He has achieved a lot in his career."]'::jsonb),
('en-water', 'english', 'vocab', 'm', 'prea1', 'What does <b>water</b> mean?', null, '["A clear liquid that we drink.","the number 15 (10 + 5)","The early part of the day.","a word you say when you meet someone"]'::jsonb, 0, '["\"water\" (noun) means: A clear liquid that we drink.","Example: I drink water every day."]'::jsonb),
('en-bread', 'english', 'vocab', 'm', 'prea1', 'What does <b>bread</b> mean?', null, '["Large in size.","A basic food made from flour.","the number 0","what people call you, for example Tom or Anna"]'::jsonb, 1, '["\"bread\" (noun) means: A basic food made from flour.","Example: We eat bread in the morning."]'::jsonb),
('en-family', 'english', 'vocab', 'm', 'prea1', 'What does <b>family</b> mean?', null, '["Feeling good and smiling.","Your parents, children, brothers and sisters.","a word you say when you meet someone","what people call you, for example Tom or Anna"]'::jsonb, 1, '["\"family\" (noun) means: Your parents, children, brothers and sisters.","Example: My family is big."]'::jsonb),
('en-morning', 'english', 'vocab', 'm', 'prea1', 'What does <b>morning</b> mean?', null, '["a word you say when you meet someone","Large in size.","The early part of the day.","Little in size."]'::jsonb, 2, '["\"morning\" (noun) means: The early part of the day.","Example: Good morning!"]'::jsonb),
('en-book', 'english', 'vocab', 'm', 'prea1', 'What does <b>book</b> mean?', null, '["A basic food made from flour.","the number 20 (10 + 10)","Pages with words that you read.","A clear liquid that we drink."]'::jsonb, 2, '["\"book\" (noun) means: Pages with words that you read.","Example: This book is interesting."]'::jsonb),
('en-big', 'english', 'vocab', 'm', 'prea1', 'What does <b>big</b> mean?', null, '["Large in size.","the number 12 (10 + 2)","the number 20 (10 + 10)","the number 15 (10 + 5)"]'::jsonb, 0, '["\"big\" (adjective) means: Large in size.","Example: They live in a big city."]'::jsonb),
('en-small', 'english', 'vocab', 'm', 'prea1', 'What does <b>small</b> mean?', null, '["Large in size.","what people call you, for example Tom or Anna","Little in size.","A clear liquid that we drink."]'::jsonb, 2, '["\"small\" (adjective) means: Little in size.","Example: It is a small house."]'::jsonb),
('en-happy', 'english', 'vocab', 'm', 'prea1', 'What does <b>happy</b> mean?', null, '["a word you say when you leave someone","words you say when someone helps you or gives you something","the number 12 (10 + 2)","Feeling good and smiling."]'::jsonb, 3, '["\"happy\" (adjective) means: Feeling good and smiling.","Example: I am happy today."]'::jsonb),
('en-always', 'english', 'vocab', 'm', 'a1', 'What does <b>always</b> mean?', null, '["To take liquid into your body.","in most cases; most of the time","Every time; at all times.","Saturday and Sunday, when most people do not work"]'::jsonb, 2, '["\"always\" (adverb) means: Every time; at all times.","Example: She always gets up early."]'::jsonb),
('en-never', 'english', 'vocab', 'm', 'a1', 'What does <b>never</b> mean?', null, '["the first meal of the day, eaten in the morning","Not at any time.","able to start something now","school work that you do at home"]'::jsonb, 1, '["\"never\" (adverb) means: Not at any time.","Example: He never drinks coffee."]'::jsonb),
('en-week', 'english', 'vocab', 'm', 'a1', 'What does <b>week</b> mean?', null, '["To have your home in a place.","able to start something now","to get out of bed after sleeping","Seven days."]'::jsonb, 3, '["\"week\" (noun) means: Seven days.","Example: I work five days a week."]'::jsonb),
('en-month', 'english', 'vocab', 'm', 'a1', 'What does <b>month</b> mean?', null, '["a place where children go to learn","a person who studies at a school, college or university","About thirty days; January is one.","needing rest or sleep"]'::jsonb, 2, '["\"month\" (noun) means: About thirty days; January is one.","Example: We travel every month."]'::jsonb),
('en-work', 'english', 'vocab', 'm', 'a1', 'What does <b>work</b> mean?', null, '["many times; again and again","Saturday and Sunday, when most people do not work","To do a job.","able to start something now"]'::jsonb, 2, '["\"work\" (verb) means: To do a job.","Example: My father works in a bank."]'::jsonb),
('en-live', 'english', 'vocab', 'm', 'a1', 'What does <b>live</b> mean?', null, '["To have your home in a place.","a building where people live, usually one family","Not at any time.","able to start something now"]'::jsonb, 0, '["\"live\" (verb) means: To have your home in a place.","Example: They live in Tashkent."]'::jsonb),
('en-eat', 'english', 'vocab', 'm', 'a1', 'What does <b>eat</b> mean?', null, '["school work that you do at home","To take liquid into your body.","Saturday and Sunday, when most people do not work","To put food in your mouth."]'::jsonb, 3, '["\"eat\" (verb) means: To put food in your mouth.","Example: We eat lunch at one o''clock."]'::jsonb),
('en-drink', 'english', 'vocab', 'm', 'a1', 'What does <b>drink</b> mean?', null, '["To do a job.","To take liquid into your body.","To put food in your mouth.","Not at any time."]'::jsonb, 1, '["\"drink\" (verb) means: To take liquid into your body.","Example: I drink tea with my breakfast."]'::jsonb),
('en-city', 'english', 'vocab', 'm', 'a1', 'What does <b>city</b> mean?', null, '["to know what something means","many times; again and again","A big town.","To put food in your mouth."]'::jsonb, 2, '["\"city\" (noun) means: A big town.","Example: Samarkand is a beautiful city."]'::jsonb),
('en-holiday', 'english', 'vocab', 'm', 'a2', 'What does <b>holiday</b> mean?', null, '["Rain, sun, wind and snow.","Time away from work or school.","With each other.","To see something after looking for it."]'::jsonb, 1, '["\"holiday\" (noun) means: Time away from work or school.","Example: We had a holiday by the sea."]'::jsonb),
('en-weather', 'english', 'vocab', 'm', 'a2', 'What does <b>weather</b> mean?', null, '["on the day before today","to get something by paying money for it (past form: bought)","a journey to a place and back again","Rain, sun, wind and snow."]'::jsonb, 3, '["\"weather\" (noun) means: Rain, sun, wind and snow.","Example: The weather was cold yesterday."]'::jsonb),
('en-find', 'english', 'vocab', 'm', 'a2', 'What does <b>find</b> mean?', null, '["To see something after looking for it.","Time away from work or school.","to get something by paying money for it (past form: bought)","Rain, sun, wind and snow."]'::jsonb, 0, '["\"find\" (verb) means: To see something after looking for it.","Example: I found my keys under the bed."]'::jsonb),
('en-travel', 'english', 'vocab', 'm', 'a2', 'What does <b>travel</b> mean?', null, '["To take dirt away.","on the day before today","To see something after looking for it.","To go to other places."]'::jsonb, 3, '["\"travel\" (verb) means: To go to other places.","Example: They travelled to Bukhara last summer."]'::jsonb),
('en-early', 'english', 'vocab', 'm', 'a2', 'What does <b>early</b> mean?', null, '["a journey to a place and back again","To see something after looking for it.","before now; it comes after a period of time: two days ago","Before the usual time."]'::jsonb, 3, '["\"early\" (adverb) means: Before the usual time.","Example: He got up early this morning."]'::jsonb),
('en-late', 'english', 'vocab', 'm', 'a2', 'What does <b>late</b> mean?', null, '["to reach a place at the end of a journey","After the usual time.","To see something after looking for it.","To go to other places."]'::jsonb, 1, '["\"late\" (adverb) means: After the usual time.","Example: We arrived late because of the rain."]'::jsonb),
('en-together', 'english', 'vocab', 'm', 'a2', 'What does <b>together</b> mean?', null, '["With each other.","To see something after looking for it.","After the usual time.","to reach a place at the end of a journey"]'::jsonb, 0, '["\"together\" (adverb) means: With each other.","Example: We studied together for the test."]'::jsonb),
('en-clean', 'english', 'vocab', 'm', 'a2', 'What does <b>clean</b> mean?', null, '["Before the usual time.","To see something after looking for it.","To take dirt away.","a journey to a place and back again"]'::jsonb, 2, '["\"clean\" (verb) means: To take dirt away.","Example: I cleaned my room on Saturday."]'::jsonb),
('en-improve', 'english', 'vocab', 'm', 'b1', 'What does <b>improve</b> mean?', null, '["Before now; before this time.","To reach a goal; to do well.","To become better, or make something better.","To choose after thinking."]'::jsonb, 2, '["\"improve\" (verb) means: To become better, or make something better.","Example: Your English has improved a lot."]'::jsonb),
('en-decide', 'english', 'vocab', 'm', 'b1', 'What does <b>decide</b> mean?', null, '["To choose after thinking.","Before now; before this time.","Something you do regularly.","To reach a goal; to do well."]'::jsonb, 0, '["\"decide\" (verb) means: To choose after thinking.","Example: She has decided to study abroad."]'::jsonb),
('en-opportunity', 'english', 'vocab', 'm', 'b1', 'What does <b>opportunity</b> mean?', null, '["A chance to do something good.","one time only","in or to another country","To choose after thinking."]'::jsonb, 0, '["\"opportunity\" (noun) means: A chance to do something good.","Example: This job is a great opportunity."]'::jsonb),
('en-although', 'english', 'vocab', 'm', 'b1', 'What does <b>although</b> mean?', null, '["Used to join two contrasting ideas; but.","A short time ago.","Before now; before this time.","to succeed in doing something after working hard"]'::jsonb, 0, '["\"although\" (conjunction) means: Used to join two contrasting ideas; but.","Example: Although it was late, we kept working."]'::jsonb),
('en-already', 'english', 'vocab', 'm', 'b1', 'What does <b>already</b> mean?', null, '["A short time ago.","Before now; before this time.","to do or taste something to find out what it is like","Something you do regularly."]'::jsonb, 1, '["\"already\" (adverb) means: Before now; before this time.","Example: I have already finished my homework."]'::jsonb),
('en-recently', 'english', 'vocab', 'm', 'b1', 'What does <b>recently</b> mean?', null, '["Before now; before this time.","Used to join two contrasting ideas; but.","A short time ago.","A chance to do something good."]'::jsonb, 2, '["\"recently\" (adverb) means: A short time ago.","Example: They have recently moved to a new flat."]'::jsonb),
('en-succeed', 'english', 'vocab', 'm', 'b1', 'What does <b>succeed</b> mean?', null, '["Before now; before this time.","To reach a goal; to do well.","To become better, or make something better.","A short time ago."]'::jsonb, 1, '["\"succeed\" (verb) means: To reach a goal; to do well.","Example: If you practise daily, you will succeed."]'::jsonb),
('en-habit', 'english', 'vocab', 'm', 'b1', 'What does <b>habit</b> mean?', null, '["Before now; before this time.","Something you do regularly.","Used to join two contrasting ideas; but.","To choose after thinking."]'::jsonb, 1, '["\"habit\" (noun) means: Something you do regularly.","Example: Reading before bed is a good habit."]'::jsonb)
on conflict (id) do update set program = excluded.program, sub = excluded.sub, difficulty = excluded.difficulty, level = excluded.level,
  stem = excluded.stem, passage = excluded.passage, choices = excluded.choices, answer = excluded.answer, steps = excluded.steps, active = true;
-- ARENA-SEED-END

-- ===== migrations/0010_connect_admin.sql =====
-- SAT1600 Connect, part 5: the admin Connect console.
-- Reuses the existing staff roles (admin_roles) and audit log (admin_log); adds nothing students can call.
--   view     (overview numbers):              super, admin, support, analyst, content
--   moderate (reports, restrictions, messages, groups, battles): super, admin, support
--   manage   (battle question pool):           super, admin, content
-- Every change a staff member makes is written to admin_log with action 'cn.*'.
-- Staff never see emails or phone numbers here; message text is only shown inside a report
-- (the reporter's and reported student's direct chat), and opening it is itself logged.

-- 1) Connect restrictions ---------------------------------------------------
-- A restricted student keeps their account and learning progress, but cannot send friend
-- requests or messages, join or create groups, or start or join battles until it ends.
create table if not exists public.connect_restrictions (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  until      timestamptz,                       -- null = until a staff member lifts it
  reason     text not null check (char_length(reason) between 3 and 300),
  by_staff   uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.connect_restrictions enable row level security;
revoke all on public.connect_restrictions from public, anon, authenticated;

create or replace function public.connect_restricted(u uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.connect_restrictions r
                 where r.user_id = u and (r.until is null or r.until > now()))
$$;

-- Blocks new social activity by a restricted student, whatever function it comes through.
-- Only rows the signed-in student creates for themselves are checked, so staff actions
-- and the server's own bookkeeping are never blocked.
create or replace function public.connect_restrict_guard() returns trigger
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then return new; end if;
  -- tg_argv[0] names the column holding the student who is acting (requester, sender, owner ...)
  if (to_jsonb(new) ->> tg_argv[0])::uuid = me and public.connect_restricted(me) then raise exception 'restricted'; end if;
  return new;
end $$;

do $$ declare tb text[];
begin
  foreach tb slice 1 in array array[['friendships', 'requester'], ['messages', 'sender'], ['study_groups', 'owner'],
                                    ['group_members', 'user_id'], ['battles', 'created_by'], ['battle_players', 'user_id']] loop
    execute format('drop trigger if exists connect_restrict_guard on public.%I', tb[1]);
    execute format('create trigger connect_restrict_guard before insert on public.%I for each row execute function public.connect_restrict_guard(%L)', tb[1], tb[2]);
  end loop;
end $$;

-- Students can see their own restriction (shown on Connect so it is never a mystery).
create or replace function public.connect_my_restriction() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('until', r.until, 'reason', r.reason)
  from public.connect_restrictions r
  where r.user_id = auth.uid() and (r.until is null or r.until > now())
$$;

-- 2) Staff helpers ----------------------------------------------------------
create or replace function public.cn_staff(allowed text[]) returns text
language plpgsql stable security definer set search_path = public as $$
declare r text := public.my_admin_role();
begin
  if r is null or not (r = any (allowed)) then raise exception 'forbidden'; end if;
  return r;
end $$;

create or replace function public.cn_log(p_action text, p_target uuid, p_detail jsonb) returns void
language sql volatile security definer set search_path = public as $$
  insert into public.admin_log (actor, action, target, detail) values (auth.uid(), p_action, p_target, coalesce(p_detail, '{}'::jsonb))
$$;

-- A student as staff see them: no email, no phone.
create or replace function public.cn_person(u uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when u is null then null else jsonb_build_object(
    'id', u, 'username', p.username, 'name', nullif(p.full_name, ''), 'avatar', p.avatar,
    'restricted', public.connect_restricted(u),
    'staff', exists (select 1 from public.admin_roles a where a.user_id = u)) end
  from (select 1) one left join public.profiles p on p.id = u
$$;

-- 3) Overview ---------------------------------------------------------------
create or replace function public.adm_cn_overview() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.cn_staff(array['super', 'admin', 'support', 'analyst', 'content']);
  return jsonb_build_object(
    'profiles',     (select count(*) from public.profiles where username is not null),
    'friendships',  (select count(*) from public.friendships where status = 'accepted'),
    'pending',      (select count(*) from public.friendships where status = 'pending'),
    'messages_7d',  (select count(*) from public.messages where created_at > now() - interval '7 days'),
    'groups',       (select count(*) from public.study_groups),
    'battles_7d',   (select count(*) from public.battles where created_at > now() - interval '7 days'),
    'battles_done', (select count(*) from public.battles where status = 'done'),
    'battles_open', (select count(*) from public.battles where status in ('waiting', 'invited', 'active')),
    'reports_open', (select count(*) from public.social_reports where status in ('open', 'reviewing')),
    'reports_7d',   (select count(*) from public.social_reports where created_at > now() - interval '7 days'),
    'restricted',   (select count(*) from public.connect_restrictions where until is null or until > now()),
    'questions',    (select count(*) from public.arena_questions where active),
    'by_reason',    coalesce((select jsonb_object_agg(reason, n) from (
                      select reason, count(*) n from public.social_reports where status in ('open', 'reviewing') group by reason) x), '{}'::jsonb));
end $$;

-- 4) Reports ----------------------------------------------------------------
create or replace function public.adm_cn_reports(p_status text default 'open', p_limit int default 50)
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  perform public.cn_staff(array['super', 'admin', 'support']);
  return coalesce((select jsonb_agg(x order by x->>'at' desc) from (
    select jsonb_build_object('id', r.id, 'kind', r.kind, 'reason', r.reason, 'detail', r.detail, 'status', r.status,
      'at', r.created_at, 'resolved_at', r.resolved_at, 'resolution', r.resolution,
      'reporter', public.cn_person(r.reporter), 'target', public.cn_person(r.target),
      'against', (select count(*) from public.social_reports o where o.target = r.target)) x
    from public.social_reports r
    where (p_status = 'all' or (p_status = 'open' and r.status in ('open', 'reviewing')) or r.status = p_status)
    order by r.created_at desc limit least(greatest(coalesce(p_limit, 50), 1), 200)) s), '[]'::jsonb);
end $$;

-- One report with what a moderator needs to decide. Opening the chat is logged.
create or replace function public.adm_cn_report(p_id uuid) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare r public.social_reports; conv uuid; lo uuid; hi uuid; msgs jsonb := '[]'::jsonb;
begin
  perform public.cn_staff(array['super', 'admin', 'support']);
  select * into r from public.social_reports where id = p_id;
  if not found then raise exception 'not_found'; end if;
  if r.target is not null then
    lo := least(r.reporter, r.target); hi := greatest(r.reporter, r.target);
    select id into conv from public.conversations where kind = 'dm' and dm_lo = lo and dm_hi = hi;
  end if;
  if conv is not null then
    select coalesce(jsonb_agg(jsonb_build_object('id', m.id, 'from', case when m.sender = r.target then 'target' else 'reporter' end,
             'body', m.body, 'at', m.created_at, 'deleted', m.deleted) order by m.id), '[]'::jsonb)
      into msgs from (select * from public.messages where conversation_id = conv order by id desc limit 40) m;
    perform public.cn_log('cn.report.view_chat', r.target, jsonb_build_object('report', p_id, 'messages', jsonb_array_length(msgs)));
  end if;
  if r.status = 'open' then
    update public.social_reports set status = 'reviewing' where id = p_id;
    r.status := 'reviewing';
  end if;
  return jsonb_build_object('id', r.id, 'kind', r.kind, 'reason', r.reason, 'detail', r.detail, 'context', r.context,
    'status', r.status, 'at', r.created_at, 'resolution', r.resolution, 'resolved_at', r.resolved_at,
    'resolved_by', public.cn_person(r.resolved_by),
    'reporter', public.cn_person(r.reporter), 'target', public.cn_person(r.target),
    'restriction', (select jsonb_build_object('until', x.until, 'reason', x.reason, 'at', x.created_at)
                    from public.connect_restrictions x where x.user_id = r.target and (x.until is null or x.until > now())),
    'history', coalesce((select jsonb_agg(jsonb_build_object('id', o.id, 'reason', o.reason, 'status', o.status, 'at', o.created_at) order by o.created_at desc)
                         from public.social_reports o where o.target = r.target and o.id <> r.id), '[]'::jsonb),
    'messages', msgs, 'has_chat', conv is not null);
end $$;

create or replace function public.adm_cn_report_set(p_id uuid, p_status text, p_resolution text default null)
returns void language plpgsql volatile security definer set search_path = public as $$
declare old text; tgt uuid;
begin
  perform public.cn_staff(array['super', 'admin', 'support']);
  if p_status not in ('open', 'reviewing', 'resolved', 'dismissed') then raise exception 'bad_status'; end if;
  select status, target into old, tgt from public.social_reports where id = p_id for update;
  if not found then raise exception 'not_found'; end if;
  update public.social_reports set status = p_status, resolution = left(nullif(trim(p_resolution), ''), 500),
    resolved_at = case when p_status in ('resolved', 'dismissed') then now() else null end,
    resolved_by = case when p_status in ('resolved', 'dismissed') then auth.uid() else null end
  where id = p_id;
  perform public.cn_log('cn.report.status', tgt, jsonb_build_object('report', p_id, 'from', old, 'to', p_status));
end $$;

-- 5) Restrictions -----------------------------------------------------------
create or replace function public.adm_cn_restrict(p_user uuid, p_days int, p_reason text)
returns void language plpgsql volatile security definer set search_path = public as $$
declare me text := public.cn_staff(array['super', 'admin', 'support']);
begin
  if p_user = auth.uid() then raise exception 'self'; end if;
  if char_length(coalesce(trim(p_reason), '')) < 3 then raise exception 'reason'; end if;
  if p_days is not null and (p_days < 1 or p_days > 365) then raise exception 'bad_days'; end if;
  if not exists (select 1 from auth.users where id = p_user) then raise exception 'not_found'; end if;
  -- staff accounts are handled on Roles & accounts, not here
  if exists (select 1 from public.admin_roles where user_id = p_user) then raise exception 'not_allowed'; end if;
  -- an indefinite restriction is for super admins and admins
  if p_days is null and me = 'support' then raise exception 'not_allowed'; end if;
  insert into public.connect_restrictions (user_id, until, reason, by_staff)
    values (p_user, case when p_days is null then null else now() + make_interval(days => p_days) end, left(trim(p_reason), 300), auth.uid())
  on conflict (user_id) do update set until = excluded.until, reason = excluded.reason, by_staff = excluded.by_staff, created_at = now();
  -- pending battles they started stop waiting for others
  update public.battles set status = 'cancelled' where created_by = p_user and status in ('waiting', 'invited');
  perform public.cn_log('cn.restrict', p_user, jsonb_build_object('days', p_days, 'reason', left(trim(p_reason), 300)));
end $$;

create or replace function public.adm_cn_unrestrict(p_user uuid) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  perform public.cn_staff(array['super', 'admin', 'support']);
  delete from public.connect_restrictions where user_id = p_user;
  if not found then raise exception 'not_found'; end if;
  perform public.cn_log('cn.unrestrict', p_user, '{}'::jsonb);
end $$;

-- 6) Students ---------------------------------------------------------------
create or replace function public.adm_cn_users(p_q text default '', p_filter text default 'all', p_limit int default 50)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare q text := lower(trim(coalesce(p_q, '')));
begin
  perform public.cn_staff(array['super', 'admin', 'support']);
  return coalesce((select jsonb_agg(x) from (
    select public.cn_person(p.id) || jsonb_build_object(
      'joined', p.joined_at, 'discoverable', p.discoverable,
      'friends', (select count(*) from public.friendships f where f.status = 'accepted' and p.id in (f.user_lo, f.user_hi)),
      'reports', (select count(*) from public.social_reports r where r.target = p.id),
      'open_reports', (select count(*) from public.social_reports r where r.target = p.id and r.status in ('open', 'reviewing')),
      'messages_7d', (select count(*) from public.messages m where m.sender = p.id and m.created_at > now() - interval '7 days'),
      'battles', (select count(*) from public.battle_players b where b.user_id = p.id),
      'until', (select r.until from public.connect_restrictions r where r.user_id = p.id and (r.until is null or r.until > now())),
      'restricted_reason', (select r.reason from public.connect_restrictions r where r.user_id = p.id and (r.until is null or r.until > now()))) x
    from public.profiles p
    where p.username is not null
      and (q = '' or lower(p.username) like '%' || q || '%' or lower(coalesce(p.full_name, '')) like '%' || q || '%')
      and (p_filter = 'all'
        or (p_filter = 'restricted' and public.connect_restricted(p.id))
        or (p_filter = 'reported' and exists (select 1 from public.social_reports r where r.target = p.id and r.status in ('open', 'reviewing'))))
    order by (select count(*) from public.social_reports r where r.target = p.id and r.status in ('open', 'reviewing')) desc, p.joined_at desc
    limit least(greatest(coalesce(p_limit, 50), 1), 200)) s), '[]'::jsonb);
end $$;

-- 7) Messages: hide one message (kept for the record, shown to students as removed).
create or replace function public.adm_cn_message_hide(p_id bigint, p_report uuid default null) returns void
language plpgsql volatile security definer set search_path = public as $$
declare who uuid;
begin
  perform public.cn_staff(array['super', 'admin', 'support']);
  update public.messages set deleted = true where id = p_id returning sender into who;
  if not found then raise exception 'not_found'; end if;
  perform public.cn_log('cn.message.hide', who, jsonb_build_object('message', p_id, 'report', p_report));
end $$;

-- 8) Study groups -----------------------------------------------------------
create or replace function public.adm_cn_groups(p_q text default '', p_limit int default 50)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare q text := lower(trim(coalesce(p_q, '')));
begin
  perform public.cn_staff(array['super', 'admin', 'support']);
  return coalesce((select jsonb_agg(x) from (
    select jsonb_build_object('id', g.id, 'name', g.name, 'emoji', g.emoji, 'program', g.program, 'privacy', g.privacy,
      'description', g.description, 'created_at', g.created_at, 'owner', public.cn_person(g.owner), 'max', g.max_members,
      'members', (select count(*) from public.group_members m where m.group_id = g.id and m.status = 'member'),
      'pending', (select count(*) from public.group_members m where m.group_id = g.id and m.status = 'pending'),
      'messages_7d', (select count(*) from public.messages m join public.conversations c on c.id = m.conversation_id
                      where c.group_id = g.id and m.created_at > now() - interval '7 days'),
      'reports', (select count(*) from public.social_reports r where r.kind = 'group' and r.context = g.id::text)) x
    from public.study_groups g
    where q = '' or lower(g.name) like '%' || q || '%'
    order by g.created_at desc limit least(greatest(coalesce(p_limit, 50), 1), 200)) s), '[]'::jsonb);
end $$;

-- Closing a group removes it and its chat for everyone; super admins and admins only.
create or replace function public.adm_cn_group_close(p_id uuid, p_reason text) returns void
language plpgsql volatile security definer set search_path = public as $$
declare g public.study_groups; n int;
begin
  perform public.cn_staff(array['super', 'admin']);
  if char_length(coalesce(trim(p_reason), '')) < 3 then raise exception 'reason'; end if;
  select * into g from public.study_groups where id = p_id for update;
  if not found then raise exception 'not_found'; end if;
  select count(*) into n from public.group_members where group_id = p_id and status = 'member';
  delete from public.study_groups where id = p_id;
  perform public.cn_log('cn.group.close', g.owner, jsonb_build_object('group', p_id, 'name', g.name, 'members', n, 'reason', left(trim(p_reason), 300)));
end $$;

-- 9) Battles ----------------------------------------------------------------
create or replace function public.adm_cn_battles(p_status text default 'all', p_limit int default 50)
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  perform public.cn_staff(array['super', 'admin', 'support']);
  return coalesce((select jsonb_agg(x) from (
    select jsonb_build_object('id', b.id, 'mode', b.mode, 'program', b.program, 'sub', b.sub, 'fmt', b.fmt, 'ranked', b.ranked,
      'status', b.status, 'created_at', b.created_at, 'done_at', b.done_at, 'n', array_length(b.items, 1),
      'winner', b.winner,
      'players', coalesce((select jsonb_agg(public.cn_person(p.user_id) || jsonb_build_object(
          'correct', p.correct, 'ms', p.ms, 'finished', p.finished_at is not null, 'xp', p.xp,
          'dr', case when p.rating_after is not null then p.rating_after - p.rating_before end) order by p.joined_at)
        from public.battle_players p where p.battle_id = b.id), '[]'::jsonb),
      'invitee', case when b.status = 'invited' then public.cn_person(b.invitee) end) x
    from public.battles b
    where p_status = 'all' or (p_status = 'open' and b.status in ('waiting', 'invited', 'active')) or b.status = p_status
    order by b.created_at desc limit least(greatest(coalesce(p_limit, 50), 1), 200)) s), '[]'::jsonb);
end $$;

-- Cancel a battle that has not been decided. No XP or rating is given for it.
create or replace function public.adm_cn_battle_cancel(p_id uuid, p_reason text) returns void
language plpgsql volatile security definer set search_path = public as $$
declare st text;
begin
  perform public.cn_staff(array['super', 'admin', 'support']);
  if char_length(coalesce(trim(p_reason), '')) < 3 then raise exception 'reason'; end if;
  select status into st from public.battles where id = p_id for update;
  if not found then raise exception 'not_found'; end if;
  if st not in ('waiting', 'invited', 'active') then raise exception 'closed'; end if;
  update public.battles set status = 'cancelled', done_at = now() where id = p_id;
  perform public.cn_log('cn.battle.cancel', null, jsonb_build_object('battle', p_id, 'from', st, 'reason', left(trim(p_reason), 300)));
end $$;

-- 10) Battle question pool --------------------------------------------------
create or replace function public.adm_cn_questions(p_program text default 'sat', p_sub text default 'all', p_q text default '', p_limit int default 100)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare q text := lower(trim(coalesce(p_q, '')));
begin
  perform public.cn_staff(array['super', 'admin', 'content']);
  return jsonb_build_object(
    'counts', coalesce((select jsonb_object_agg(k, n) from (
        select program || ':' || sub || ':' || case when active then 'on' else 'off' end k, count(*) n
        from public.arena_questions group by 1) c), '{}'::jsonb),
    'rows', coalesce((select jsonb_agg(x) from (
      select jsonb_build_object('id', a.id, 'program', a.program, 'sub', a.sub, 'difficulty', a.difficulty, 'level', a.level,
        'stem', a.stem, 'choices', a.choices, 'answer', a.answer, 'active', a.active,
        'used', (select count(*) from public.battles b where a.id = any (b.items))) x
      from public.arena_questions a
      where a.program = p_program and (p_sub = 'all' or a.sub = p_sub)
        and (q = '' or lower(a.stem) like '%' || q || '%' or lower(a.id) like '%' || q || '%')
      order by a.id limit least(greatest(coalesce(p_limit, 100), 1), 500)) s), '[]'::jsonb));
end $$;

create or replace function public.adm_cn_question_set(p_id text, p_active boolean) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  perform public.cn_staff(array['super', 'admin', 'content']);
  update public.arena_questions set active = p_active where id = p_id;
  if not found then raise exception 'not_found'; end if;
  perform public.cn_log('cn.question.' || case when p_active then 'on' else 'off' end, null, jsonb_build_object('question', p_id));
end $$;

-- 11) Moderation log (Connect actions only; the full log stays on Audit logs) -
create or replace function public.adm_cn_log(p_limit int default 100, p_before timestamptz default null)
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  perform public.cn_staff(array['super', 'admin', 'support']);
  return coalesce((select jsonb_agg(x) from (
    select jsonb_build_object('id', l.id, 'at', l.at, 'action', l.action, 'detail', l.detail,
      'actor', public.cn_person(l.actor), 'target', public.cn_person(l.target)) x
    from public.admin_log l
    where l.action like 'cn.%' and (p_before is null or l.at < p_before)
    order by l.at desc limit least(greatest(coalesce(p_limit, 100), 1), 300)) s), '[]'::jsonb);
end $$;

-- 12) Permissions -----------------------------------------------------------
do $$ declare fn text;
begin
  foreach fn in array array[
    'connect_restricted(uuid)', 'connect_restrict_guard()', 'cn_staff(text[])', 'cn_log(text,uuid,jsonb)', 'cn_person(uuid)'
  ] loop
    execute 'revoke all on function public.' || fn || ' from public, anon, authenticated';
  end loop;
  foreach fn in array array[
    'connect_my_restriction()', 'adm_cn_overview()', 'adm_cn_reports(text,int)', 'adm_cn_report(uuid)',
    'adm_cn_report_set(uuid,text,text)', 'adm_cn_restrict(uuid,int,text)', 'adm_cn_unrestrict(uuid)',
    'adm_cn_users(text,text,int)', 'adm_cn_message_hide(bigint,uuid)', 'adm_cn_groups(text,int)',
    'adm_cn_group_close(uuid,text)', 'adm_cn_battles(text,int)', 'adm_cn_battle_cancel(uuid,text)',
    'adm_cn_questions(text,text,text,int)', 'adm_cn_question_set(text,boolean)', 'adm_cn_log(int,timestamptz)'
  ] loop
    execute 'revoke all on function public.' || fn || ' from public, anon';
    execute 'grant execute on function public.' || fn || ' to authenticated';
  end loop;
end $$;

-- ===== migrations/0011_connect_hardening.sql =====
-- SAT1600 Connect, part 6: security hardening found in the Connect security pass.
-- Additive and safe to run more than once. Needs 0006–0010.
--
-- 1) Helper functions that answer questions about ANY two students (are they friends,
--    have they blocked each other, is someone in a private group or chat) could be called
--    directly by any signed-in student. They are now internal only. The realtime read rules
--    use a new helper that only answers about the signed-in student.
-- 2) Students could edit their own profile row directly (bypassing Connect's rules). The app
--    never does this; all profile changes now go through the Connect functions.
-- 3) Usernames that look like staff (admin, support, moderator, sat1600, official…) are
--    reserved for staff, so nobody can pretend to be SAT1600 staff to other students.
-- 4) Limits on outstanding group join requests and group invitations, so they can't be
--    used to spam notifications.

-- 1) Internal-only helpers -------------------------------------------------------
create or replace function public.conv_is_mine(p_conv uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.conv_member(p_conv, auth.uid()) $$;
revoke all on function public.conv_is_mine(uuid) from public, anon;
grant execute on function public.conv_is_mine(uuid) to authenticated;

drop policy if exists messages_member_read on public.messages;
create policy messages_member_read on public.messages
  for select to authenticated using (public.conv_is_mine(conversation_id));

drop policy if exists reactions_member_read on public.message_reactions;
create policy reactions_member_read on public.message_reactions
  for select to authenticated
  using (exists (select 1 from public.messages m
                 where m.id = message_id and public.conv_is_mine(m.conversation_id)));

do $$
declare f text;
begin
  foreach f in array array['conv_member(uuid, uuid)', 'grp_role_of(uuid, uuid)', 'grp_status_of(uuid, uuid)',
    'connect_blocked_pair(uuid, uuid)', 'connect_rel(uuid, uuid)'] loop
    execute 'revoke all on function public.' || f || ' from public, anon, authenticated';
  end loop;
end $$;

-- 2) Profiles change only through the server functions -----------------------------
revoke insert, update, delete on public.profiles from anon, authenticated;

-- 3) Staff-looking usernames are reserved -------------------------------------------
create or replace function public.connect_username_reserved(u text) returns boolean
language sql immutable set search_path = public as $$
  select u is not null and (
    lower(u) ~ 'sat1600'
    or lower(u) ~ '(^|[_0-9])(admin|administrator|support|moderator|official|staff)([_0-9]|$)'
    or lower(u) in ('mod', 'mods', 'root', 'system', 'help', 'helpdesk', 'team', 'owner', 'security', 'teacher')) $$;

create or replace function public.connect_username_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.username is not null
     and (tg_op = 'INSERT' or new.username is distinct from old.username)
     and public.connect_username_reserved(new.username)
     and public.my_admin_role() is null then
    raise exception 'username_reserved';
  end if;
  return new;
end $$;
revoke all on function public.connect_username_guard() from public, anon, authenticated;
drop trigger if exists profiles_username_guard on public.profiles;
create trigger profiles_username_guard before insert or update of username on public.profiles
  for each row execute function public.connect_username_guard();

-- 4) Join-request and invitation limits ---------------------------------------------
create or replace function public.connect_group_member_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'pending'
     and (select count(*) from public.group_members where user_id = new.user_id and status = 'pending') >= 20 then
    raise exception 'limit';
  end if;
  if new.status = 'invited'
     and (select count(*) from public.group_members where group_id = new.group_id and status = 'invited') >= 50 then
    raise exception 'limit';
  end if;
  return new;
end $$;
revoke all on function public.connect_group_member_limit() from public, anon, authenticated;
drop trigger if exists group_members_limit on public.group_members;
create trigger group_members_limit before insert on public.group_members
  for each row execute function public.connect_group_member_limit();

-- ===== migrations/0012_question_bank.sql =====
-- 0012: SAT question bank + server-marked adaptive mock tests.
-- Schema and functions only; question content is loaded separately (seed file, not in the repo).
-- Students never read bank tables directly: questions are served without answers through
-- functions, answers are marked on the server, and the adaptive routing and timers live here too.

-- ---------- tables ----------

create table if not exists public.bank_questions (
  id          text primary key,
  exam        text not null default 'sat' check (exam in ('sat')),
  section     text not null check (section in ('rw','math')),
  ref         text,             -- where the question came from, e.g. "SAT4 RW 1.3"
  domain      text not null default '',
  skill       text not null default '',
  difficulty  text check (difficulty in ('easy','medium','hard')),  -- null when the source gives none
  qtype       text not null check (qtype in ('mc','spr')),
  stimulus    text,
  stem        text not null,
  choices     jsonb,            -- mc: array of 2..6 strings (4 for SAT)
  answer      int,              -- mc: index 0..3 (secret)
  accept      jsonb,            -- spr: array of accepted strings (secret)
  answer_disp text,             -- spr: display form of the answer (secret)
  rationale   text,             -- secret until review
  figure      text,             -- data URI (webp)
  figure_alt  text,
  source      text,
  active      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.bank_tests (
  id          text primary key,
  title       text not null,
  description text not null default '',
  kind        text not null check (kind in ('full','rw','math','diagnostic','custom')),
  series      text not null default '',
  difficulty  text check (difficulty in ('easy','medium','hard')),
  active      boolean not null default true,
  position    int not null default 0,
  created_at  timestamptz not null default now()
);

-- One row per module of a test. module: 1 = routing module, 2 = second-stage module.
-- variant: 'route' for module 1; 'easy' / 'hard' for the two second-stage versions.
create table if not exists public.bank_modules (
  test_id  text not null references public.bank_tests (id) on delete cascade,
  section  text not null check (section in ('rw','math')),
  module   int  not null check (module in (1,2)),
  variant  text not null check (variant in ('route','easy','hard')),
  minutes  int  not null check (minutes between 1 and 120),
  qids     jsonb not null default '[]'::jsonb,
  primary key (test_id, section, module, variant)
);

create table if not exists public.mock_attempts (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  test_id     text not null references public.bank_tests (id),
  mode        text not null check (mode in ('exam','ai')),
  status      text not null default 'in_progress' check (status in ('in_progress','completed','abandoned')),
  stage       int  not null default 0,
  stages      jsonb not null default '[]'::jsonb,  -- [{sec,module,variant,minutes,qids}]
  answers     jsonb not null default '{}'::jsonb,  -- {qid: {"a": int|text, "s": stage, "c": bool?}}
  stage_started_at timestamptz,
  stage_ends_at    timestamptz,
  paused_left interval,                            -- Exam Mode time left when the student chose Save & exit
  result      jsonb,
  created_at  timestamptz not null default now(),
  completed_at timestamptz
);

create index if not exists mock_attempts_user on public.mock_attempts (user_id, created_at desc);
create index if not exists mock_attempts_test on public.mock_attempts (test_id);
create index if not exists bank_questions_section on public.bank_questions (section, domain, skill);

-- a student's starred tests
create table if not exists public.mock_favorites (
  user_id    uuid not null references auth.users (id) on delete cascade,
  test_id    text not null references public.bank_tests (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, test_id)
);
alter table public.mock_favorites enable row level security;
revoke all on public.mock_favorites from public, anon, authenticated;
-- one in-progress attempt per student+test+mode (stops double-click duplicates)
create unique index if not exists mock_attempts_one_open
  on public.mock_attempts (user_id, test_id, mode) where status = 'in_progress';

alter table public.bank_questions enable row level security;
alter table public.bank_tests     enable row level security;
alter table public.bank_modules   enable row level security;
alter table public.mock_attempts  enable row level security;
revoke all on public.bank_questions from public, anon, authenticated;
revoke all on public.bank_tests     from public, anon, authenticated;
revoke all on public.bank_modules   from public, anon, authenticated;
revoke all on public.mock_attempts  from public, anon, authenticated;

-- ---------- helpers ----------

-- parse a number, including "a/b" fractions; null when not numeric
create or replace function public.bank_num(t text) returns numeric
language plpgsql immutable as $$
declare s text := replace(replace(trim(coalesce(t,'')), ' ', ''), ',', '');
        p int; a numeric; b numeric;
begin
  if s = '' then return null; end if;
  p := position('/' in s);
  if p > 1 and p < length(s) then
    begin
      a := substring(s from 1 for p - 1)::numeric;
      b := substring(s from p + 1)::numeric;
    exception when others then return null; end;
    if b = 0 then return null; end if;
    return a / b;
  end if;
  begin return s::numeric; exception when others then return null; end;
end $$;

-- does a student-produced response match one of the accepted forms?
create or replace function public.bank_spr_ok(p_accept jsonb, p_ans text) returns boolean
language plpgsql immutable as $$
declare acc text; sa text := lower(replace(replace(trim(coalesce(p_ans,'')), ' ', ''), ',', ''));
        na numeric := public.bank_num(p_ans); nb numeric;
begin
  if sa = '' then return false; end if;
  for acc in select jsonb_array_elements_text(coalesce(p_accept, '[]'::jsonb)) loop
    if lower(replace(replace(trim(acc), ' ', ''), ',', '')) = sa then return true; end if;
    nb := public.bank_num(acc);
    if na is not null and nb is not null and abs(na - nb) < 0.000000001 then return true; end if;
  end loop;
  return false;
end $$;

-- is the caller's answer to one question correct?
create or replace function public.bank_mark(q public.bank_questions, p_ans jsonb) returns boolean
language plpgsql stable as $$
begin
  if p_ans is null then return false; end if;
  if q.qtype = 'mc' then
    return jsonb_typeof(p_ans) = 'number' and (p_ans)::int = q.answer;
  end if;
  return jsonb_typeof(p_ans) = 'string' and public.bank_spr_ok(q.accept, p_ans #>> '{}');
end $$;

revoke all on function public.bank_num(text) from public, anon, authenticated;
revoke all on function public.bank_spr_ok(jsonb, text) from public, anon, authenticated;
revoke all on function public.bank_mark(public.bank_questions, jsonb) from public, anon, authenticated;

-- questions of one stage, WITHOUT answers, in stored order
create or replace function public.bank_stage_payload(p_qids jsonb) returns jsonb
language sql stable as $$
  select coalesce(jsonb_agg(jsonb_build_object(
           'id', q.id, 'qtype', q.qtype, 'section', q.section,
           'stimulus', q.stimulus, 'stem', q.stem, 'choices', q.choices,
           'figure', q.figure, 'figure_alt', q.figure_alt) order by o.ord), '[]'::jsonb)
  from jsonb_array_elements_text(p_qids) with ordinality as o(qid, ord)
  join public.bank_questions q on q.id = o.qid;
$$;
revoke all on function public.bank_stage_payload(jsonb) from public, anon, authenticated;

-- SAT1600 estimate: 200..800 per section, labeled an estimate in the app
create or replace function public.bank_scaled(p_raw int, p_total int, p_variant text) returns int
language sql immutable as $$
  select greatest(200, least(800, (round((case when p_variant = 'hard'
    then 300 + 500.0 * p_raw / greatest(p_total, 1)
    else 200 + 450.0 * p_raw / greatest(p_total, 1) end) / 10) * 10)::int));
$$;
revoke all on function public.bank_scaled(int, int, text) from public, anon, authenticated;

-- ---------- student functions ----------

-- library: active tests + the caller's attempts
create or replace function public.mock_meta() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  return jsonb_build_object(
    'tests', coalesce((select jsonb_agg(jsonb_build_object(
        'id', t.id, 'title', t.title, 'description', t.description, 'kind', t.kind,
        'questions', (select coalesce(sum(jsonb_array_length(m.qids)), 0)
                        from bank_modules m where m.test_id = t.id and m.variant in ('route','easy')),
        'minutes',   (select coalesce(sum(m.minutes), 0)
                        from bank_modules m where m.test_id = t.id and m.variant in ('route','easy')),
        'modules',   (select count(*) from bank_modules m where m.test_id = t.id and m.variant in ('route','easy'))
      ) order by t.position, t.id)
      from bank_tests t where t.active), '[]'::jsonb),
    'attempts', coalesce((select jsonb_agg(jsonb_build_object(
        'id', a.id, 'test', a.test_id, 'mode', a.mode, 'status', a.status,
        'stage', a.stage, 'stagesDone', jsonb_array_length(a.stages),
        'created', a.created_at, 'completed', a.completed_at, 'result', a.result
      ) order by a.created_at desc)
      from (select * from mock_attempts where user_id = uid order by created_at desc limit 50) a), '[]'::jsonb));
end $$;

-- start (or pick up) an attempt; returns the current stage without answers
create or replace function public.mock_start(p_test text, p_mode text) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); t record; a record; st jsonb := '[]'::jsonb; m record;
begin
  if uid is null then raise exception 'signin'; end if;
  if p_mode not in ('exam','ai') then raise exception 'bad_mode'; end if;
  select * into t from bank_tests where id = p_test and active;
  if not found then raise exception 'not_found'; end if;

  select * into a from mock_attempts
   where user_id = uid and test_id = p_test and mode = p_mode and status = 'in_progress';
  if found then return public.mock_resume(a.id); end if;

  -- plan: module 1 of each section in play; module 2 slots filled when routed
  for m in select * from bank_modules
            where test_id = p_test and module = 1
            order by case section when 'rw' then 0 else 1 end loop
    if jsonb_array_length(m.qids) = 0 then raise exception 'empty_test'; end if;
    st := st || jsonb_build_array(
      jsonb_build_object('sec', m.section, 'module', 1, 'variant', 'route',
                         'minutes', m.minutes, 'qids', m.qids),
      jsonb_build_object('sec', m.section, 'module', 2, 'variant', null,
                         'minutes', (select minutes from bank_modules
                                      where test_id = p_test and section = m.section
                                        and module = 2 and variant = 'easy'),
                         'qids', null));
  end loop;
  if jsonb_array_length(st) = 0 then raise exception 'empty_test'; end if;

  insert into mock_attempts (user_id, test_id, mode, stages, stage, stage_started_at, stage_ends_at)
  values (uid, p_test, p_mode, st, 0, now(),
          now() + case when p_mode = 'ai' then interval '30 days'
                       else make_interval(mins => (st -> 0 ->> 'minutes')::int) end)
  returning * into a;
  return public.mock_resume(a.id);
end $$;

-- current stage: questions (no answers), saved answers, server clock
create or replace function public.mock_resume(p_attempt uuid) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); a record; sg jsonb; saved jsonb;
begin
  if uid is null then raise exception 'signin'; end if;
  select * into a from mock_attempts where id = p_attempt and user_id = uid;
  if not found then raise exception 'not_found'; end if;
  if a.status <> 'in_progress' then
    return jsonb_build_object('id', a.id, 'status', a.status, 'mode', a.mode,
                              'test', a.test_id, 'result', a.result);
  end if;
  -- coming back after Save & exit: the clock starts again with the time that was left
  if a.paused_left is not null then
    update mock_attempts set stage_ends_at = now() + a.paused_left, paused_left = null
     where id = a.id returning * into a;
  end if;
  sg := a.stages -> a.stage;
  saved := coalesce((select jsonb_object_agg(k, (v -> 'a'))
                       from jsonb_each(a.answers) e(k, v)
                      where (v ->> 's')::int = a.stage), '{}'::jsonb);
  return jsonb_build_object(
    'id', a.id, 'status', a.status, 'mode', a.mode, 'test', a.test_id,
    'stage', a.stage, 'stages', jsonb_array_length(a.stages),
    'section', sg ->> 'sec', 'module', (sg ->> 'module')::int, 'variant', sg ->> 'variant',
    'questions', public.bank_stage_payload(sg -> 'qids'),
    'answers', saved,
    'checked', coalesce((select jsonb_object_agg(k, jsonb_build_object('correct', public.bank_mark(q, v -> 'a'),
                         'answer', q.answer, 'answerDisp', q.answer_disp, 'rationale', q.rationale))
                       from jsonb_each(a.answers) e(k, v) join bank_questions q on q.id = e.k
                      where (v ->> 's')::int = a.stage and coalesce((v ->> 'c')::boolean, false)), '{}'::jsonb),
    'minutes', (sg ->> 'minutes')::int, 'timed', a.mode = 'exam',
    'endsAt', a.stage_ends_at, 'now', now());
end $$;

-- merge answers for the live stage (autosave); ignored after the deadline + 30s grace
create or replace function public.mock_save(p_attempt uuid, p_answers jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); a record; sg jsonb; k text; v jsonb; merged jsonb;
begin
  if uid is null then raise exception 'signin'; end if;
  select * into a from mock_attempts where id = p_attempt and user_id = uid for update;
  if not found then raise exception 'not_found'; end if;
  if a.status <> 'in_progress' then raise exception 'closed'; end if;
  if now() > a.stage_ends_at + interval '30 seconds' then
    return jsonb_build_object('ok', false, 'reason', 'time');
  end if;
  sg := a.stages -> a.stage;
  merged := a.answers;
  for k, v in select * from jsonb_each(coalesce(p_answers, '{}'::jsonb)) loop
    if sg -> 'qids' ? k and jsonb_typeof(v) in ('number','string')
       and length(v #>> '{}') <= 60
       and not coalesce((merged -> k ->> 'c')::boolean, false) then
      merged := merged || jsonb_build_object(k, jsonb_build_object('a', v, 's', a.stage));
    end if;
  end loop;
  update mock_attempts set answers = merged where id = a.id;
  return jsonb_build_object('ok', true, 'endsAt', a.stage_ends_at, 'now', now());
end $$;

-- AI companion mode only: check one question now; records it and reveals the solution
create or replace function public.mock_check(p_attempt uuid, p_qid text, p_answer jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); a record; q public.bank_questions; ok boolean;
begin
  if uid is null then raise exception 'signin'; end if;
  select * into a from mock_attempts where id = p_attempt and user_id = uid for update;
  if not found then raise exception 'not_found'; end if;
  if a.status <> 'in_progress' or a.mode <> 'ai' then raise exception 'closed'; end if;
  if not (a.stages -> a.stage -> 'qids') ? p_qid then raise exception 'not_found'; end if;
  if jsonb_typeof(p_answer) not in ('number','string') or length(p_answer #>> '{}') > 60 then
    raise exception 'bad_answer';
  end if;
  select * into q from bank_questions where id = p_qid;
  ok := public.bank_mark(q, p_answer);
  update mock_attempts set answers = answers ||
    jsonb_build_object(p_qid, jsonb_build_object('a', p_answer, 's', a.stage, 'c', true))
  where id = a.id;
  return jsonb_build_object('correct', ok,
    'answer', q.answer, 'answerDisp', q.answer_disp, 'accept', q.accept,
    'rationale', q.rationale);
end $$;

-- close the current stage: mark it, route module 2, serve the next stage or finish
create or replace function public.mock_next(p_attempt uuid, p_answers jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); a record; sg jsonb; q public.bank_questions; k text;
        correct int := 0; total int := 0; frac numeric; nxt jsonb; vmod record;
        res jsonb; secs jsonb := '[]'::jsonb; sec text; sraw int; stot int; svar text; sum_scaled int := 0;
begin
  if uid is null then raise exception 'signin'; end if;
  -- merge any final answers first (same rules as mock_save)
  perform public.mock_save(p_attempt, p_answers);
  select * into a from mock_attempts where id = p_attempt and user_id = uid for update;
  if not found then raise exception 'not_found'; end if;
  if a.status <> 'in_progress' then raise exception 'closed'; end if;

  sg := a.stages -> a.stage;
  -- mark this stage
  for q in select bq.* from jsonb_array_elements_text(sg -> 'qids') t(qid)
            join bank_questions bq on bq.id = t.qid loop
    total := total + 1;
    if public.bank_mark(q, a.answers -> q.id -> 'a') then correct := correct + 1; end if;
  end loop;
  frac := correct::numeric / greatest(total, 1);
  -- time used on this module (Exam Mode: its minutes minus what was left, so paused time is not counted)
  a.stages := jsonb_set(a.stages, array[a.stage::text, 'secs'], to_jsonb(greatest(0, case when a.mode = 'exam'
    then ((sg ->> 'minutes')::int * 60 - extract(epoch from (a.stage_ends_at - now())))::int
    else extract(epoch from (now() - a.stage_started_at))::int end)));

  -- if this was a routing module, fill in the matching module-2 stage
  if (sg ->> 'module')::int = 1 then
    select * into vmod from bank_modules
     where test_id = a.test_id and section = sg ->> 'sec' and module = 2
       and variant = case when frac >= 0.6 then 'hard' else 'easy' end;
    if found and jsonb_array_length(vmod.qids) > 0 then
      a.stages := jsonb_set(a.stages, array[(a.stage + 1)::text],
        jsonb_build_object('sec', vmod.section, 'module', 2, 'variant', vmod.variant,
                           'minutes', vmod.minutes, 'qids', vmod.qids));
    else
      -- no second module stored: drop the placeholder stage
      a.stages := (a.stages - (a.stage + 1));
    end if;
  end if;

  if a.stage + 1 < jsonb_array_length(a.stages) then
    update mock_attempts
       set stages = a.stages, stage = a.stage + 1,
           stage_started_at = now(),
           stage_ends_at = now() + case when a.mode = 'ai' then interval '30 days'
                                   else make_interval(mins => (a.stages -> (a.stage + 1) ->> 'minutes')::int) end
     where id = a.id;
    return public.mock_resume(a.id);
  end if;

  -- finished: score each section across its stages
  for sec, svar in
    select s ->> 'sec', max(s ->> 'variant') filter (where (s ->> 'module')::int = 2)
      from jsonb_array_elements(a.stages) s group by s ->> 'sec' loop
    sraw := 0; stot := 0;
    for q in select bq.* from jsonb_array_elements(a.stages) s,
                  jsonb_array_elements_text(s -> 'qids') t(qid)
                  join bank_questions bq on bq.id = t.qid
             where s ->> 'sec' = sec loop
      stot := stot + 1;
      if public.bank_mark(q, a.answers -> q.id -> 'a') then sraw := sraw + 1; end if;
    end loop;
    secs := secs || jsonb_build_object('sec', sec, 'raw', sraw, 'total', stot,
              'variant', coalesce(svar, 'easy'),
              'scaled', public.bank_scaled(sraw, stot, coalesce(svar, 'easy')));
    sum_scaled := sum_scaled + public.bank_scaled(sraw, stot, coalesce(svar, 'easy'));
  end loop;
  res := jsonb_build_object('sections', secs, 'total', sum_scaled, 'mode', a.mode, 'estimate', true);
  update mock_attempts
     set status = 'completed', result = res, completed_at = now(), stages = a.stages
   where id = a.id;
  return jsonb_build_object('id', a.id, 'status', 'completed', 'mode', a.mode,
                            'test', a.test_id, 'result', res);
end $$;

-- Save & exit in Exam Mode: keep the time that is left until the student comes back
create or replace function public.mock_pause(p_attempt uuid) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); a record;
begin
  if uid is null then raise exception 'signin'; end if;
  select * into a from mock_attempts where id = p_attempt and user_id = uid for update;
  if not found then raise exception 'not_found'; end if;
  if a.status <> 'in_progress' then raise exception 'closed'; end if;
  if a.mode = 'exam' and a.paused_left is null and a.stage_ends_at > now() then
    update mock_attempts set paused_left = a.stage_ends_at - now() where id = a.id;
  end if;
  return jsonb_build_object('ok', true);
end $$;

-- give up an attempt
create or replace function public.mock_abandon(p_attempt uuid) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); n int;
begin
  if uid is null then raise exception 'signin'; end if;
  update mock_attempts set status = 'abandoned'
   where id = p_attempt and user_id = uid and status = 'in_progress';
  get diagnostics n = row_count;
  return jsonb_build_object('ok', n > 0);
end $$;

-- full review of a COMPLETED attempt: answers, rationales, per-question marks
create or replace function public.mock_review(p_attempt uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); a record;
begin
  if uid is null then raise exception 'signin'; end if;
  select * into a from mock_attempts where id = p_attempt and user_id = uid;
  if not found then raise exception 'not_found'; end if;
  if a.status <> 'completed' then raise exception 'closed'; end if;
  return jsonb_build_object(
    'id', a.id, 'test', a.test_id, 'mode', a.mode, 'result', a.result,
    'title', (select title from bank_tests where id = a.test_id),
    'completed', a.completed_at,
    'stages', (select jsonb_agg(jsonb_build_object(
        'sec', s ->> 'sec', 'module', (s ->> 'module')::int, 'variant', s ->> 'variant',
        'minutes', (s ->> 'minutes')::int, 'secs', (s ->> 'secs')::int,
        'questions', (select jsonb_agg(jsonb_build_object(
            'id', q.id, 'qtype', q.qtype, 'domain', q.domain, 'skill', q.skill,
            'difficulty', q.difficulty, 'stimulus', q.stimulus, 'stem', q.stem,
            'choices', q.choices, 'figure', q.figure, 'figure_alt', q.figure_alt,
            'answer', q.answer, 'answerDisp', q.answer_disp, 'accept', q.accept,
            'rationale', q.rationale,
            'mine', a.answers -> q.id -> 'a',
            'correct', public.bank_mark(q, a.answers -> q.id -> 'a')) order by o.ord)
          from jsonb_array_elements_text(s -> 'qids') with ordinality o(qid, ord)
          join bank_questions q on q.id = o.qid)) order by so.ord)
      from jsonb_array_elements(a.stages) with ordinality so(s, ord)));
end $$;

grant execute on function public.mock_meta() to authenticated;
grant execute on function public.mock_start(text, text) to authenticated;
grant execute on function public.mock_resume(uuid) to authenticated;
grant execute on function public.mock_save(uuid, jsonb) to authenticated;
grant execute on function public.mock_check(uuid, text, jsonb) to authenticated;
grant execute on function public.mock_next(uuid, jsonb) to authenticated;
grant execute on function public.mock_abandon(uuid) to authenticated;
grant execute on function public.mock_pause(uuid) to authenticated;
grant execute on function public.mock_review(uuid) to authenticated;

-- ---------- admin functions (existing roles; content staff manage the bank) ----------

create or replace function public.adm_bank_list(p_section text, p_q text, p_limit int, p_offset int) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor','instructor','analyst') then
    raise exception 'forbidden';
  end if;
  return jsonb_build_object(
    'total', (select count(*) from bank_questions q
               where (p_section is null or q.section = p_section)
                 and (coalesce(p_q,'') = '' or q.stem ilike '%'||p_q||'%' or q.id ilike '%'||p_q||'%'
                      or q.skill ilike '%'||p_q||'%' or q.domain ilike '%'||p_q||'%')),
    'rows', coalesce((select jsonb_agg(jsonb_build_object(
        'id', q.id, 'section', q.section, 'domain', q.domain, 'skill', q.skill,
        'difficulty', q.difficulty, 'qtype', q.qtype, 'active', q.active,
        'stem', left(q.stem, 160), 'hasFigure', q.figure is not null) order by q.section, q.id)
      from (select * from bank_questions q
             where (p_section is null or q.section = p_section)
               and (coalesce(p_q,'') = '' or q.stem ilike '%'||p_q||'%' or q.id ilike '%'||p_q||'%'
                    or q.skill ilike '%'||p_q||'%' or q.domain ilike '%'||p_q||'%')
             order by q.section, q.id
             limit least(greatest(coalesce(p_limit, 50), 1), 100)
             offset greatest(coalesce(p_offset, 0), 0)) q), '[]'::jsonb));
end $$;

create or replace function public.adm_bank_get(p_id text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare q record;
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor','instructor','analyst') then
    raise exception 'forbidden';
  end if;
  select * into q from bank_questions where id = p_id;
  if not found then raise exception 'not_found'; end if;
  return to_jsonb(q);
end $$;

-- validation shared by single edits and bulk import; raises a short reason code
create or replace function public.bank_check_row(p jsonb) returns void
language plpgsql immutable as $$
declare n int;
begin
  if coalesce(p ->> 'id', '') !~ '^[a-z0-9_-]{3,80}$' then raise exception 'bad_id'; end if;
  if coalesce(p ->> 'section', '') not in ('rw','math') then raise exception 'bad_section'; end if;
  if p ->> 'difficulty' is not null and (p ->> 'difficulty') not in ('easy','medium','hard') then raise exception 'bad_difficulty'; end if;
  if coalesce(p ->> 'qtype', '') not in ('mc','spr') then raise exception 'bad_qtype'; end if;
  if coalesce(p ->> 'stem', '') = '' then raise exception 'bad_stem'; end if;
  if length(coalesce(p ->> 'figure', '')) > 1500000 then raise exception 'figure_too_big'; end if;
  if (p ->> 'qtype') = 'mc' then
    if jsonb_typeof(p -> 'choices') is distinct from 'array' then raise exception 'bad_choices'; end if;
    n := jsonb_array_length(p -> 'choices');
    if n not between 2 and 6 or jsonb_typeof(p -> 'answer') is distinct from 'number'
       or (p ->> 'answer')::int not between 0 and n - 1 then raise exception 'bad_choices'; end if;
  elsif jsonb_typeof(p -> 'accept') is distinct from 'array' or jsonb_array_length(p -> 'accept') = 0 then
    raise exception 'bad_accept';
  end if;
end $$;
revoke all on function public.bank_check_row(jsonb) from public, anon, authenticated;

create or replace function public.adm_bank_upsert(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare qid text := coalesce(p ->> 'id', '');
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor') then
    raise exception 'forbidden';
  end if;
  perform public.bank_check_row(p);
  insert into bank_questions as b
    (id, ref, section, domain, skill, difficulty, qtype, stimulus, stem, choices, answer,
     accept, answer_disp, rationale, figure, figure_alt, source, active)
  values (qid, p ->> 'ref', p ->> 'section', coalesce(p ->> 'domain',''), coalesce(p ->> 'skill',''),
          p ->> 'difficulty', p ->> 'qtype', p ->> 'stimulus', p ->> 'stem',
          p -> 'choices', (p ->> 'answer')::int, p -> 'accept', p ->> 'answer_disp',
          p ->> 'rationale', p ->> 'figure', p ->> 'figure_alt',
          coalesce(p ->> 'source', 'admin'), coalesce((p ->> 'active')::boolean, true))
  on conflict (id) do update set
    ref = coalesce(excluded.ref, b.ref),
    section = excluded.section, domain = excluded.domain, skill = excluded.skill,
    difficulty = excluded.difficulty, qtype = excluded.qtype, stimulus = excluded.stimulus,
    stem = excluded.stem, choices = excluded.choices, answer = excluded.answer,
    accept = excluded.accept, answer_disp = excluded.answer_disp, rationale = excluded.rationale,
    figure = excluded.figure, figure_alt = excluded.figure_alt,
    active = excluded.active, updated_at = now();
  perform public.cn_log('bank_upsert', null, jsonb_build_object('id', qid));
  return jsonb_build_object('ok', true, 'id', qid);
end $$;

create or replace function public.adm_bank_active(p_id text, p_active boolean) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor') then
    raise exception 'forbidden';
  end if;
  update bank_questions set active = p_active, updated_at = now() where id = p_id;
  if not found then raise exception 'not_found'; end if;
  perform public.cn_log('bank_active', null, jsonb_build_object('id', p_id, 'active', p_active));
  return jsonb_build_object('ok', true);
end $$;

grant execute on function public.adm_bank_list(text, text, int, int) to authenticated;
grant execute on function public.adm_bank_get(text) to authenticated;
grant execute on function public.adm_bank_upsert(jsonb) to authenticated;
grant execute on function public.adm_bank_active(text, boolean) to authenticated;

-- ---------- bulk import (admin Question Bank → Import) ----------

-- up to 300 questions per call; each row is checked on its own and bad rows are reported, not fatal
create or replace function public.adm_bank_import(p_rows jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare r jsonb; ins int := 0; upd int := 0; errs jsonb := '[]'::jsonb; existed boolean;
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor') then
    raise exception 'forbidden';
  end if;
  if jsonb_typeof(p_rows) is distinct from 'array' or jsonb_array_length(p_rows) > 300 then raise exception 'bad_batch'; end if;
  for r in select * from jsonb_array_elements(p_rows) loop
    begin
      perform public.bank_check_row(r);
      existed := exists (select 1 from bank_questions where id = r ->> 'id');
      insert into bank_questions as b
        (id, ref, section, domain, skill, difficulty, qtype, stimulus, stem, choices, answer,
         accept, answer_disp, rationale, figure, figure_alt, source, active)
      values (r ->> 'id', r ->> 'ref', r ->> 'section', coalesce(r ->> 'domain',''), coalesce(r ->> 'skill',''),
              r ->> 'difficulty', r ->> 'qtype', r ->> 'stimulus', r ->> 'stem',
              case when r ->> 'qtype' = 'mc' then r -> 'choices' end,
              case when r ->> 'qtype' = 'mc' then (r ->> 'answer')::int end,
              case when r ->> 'qtype' = 'spr' then r -> 'accept' end,
              r ->> 'answer_disp', r ->> 'rationale', r ->> 'figure', r ->> 'figure_alt',
              coalesce(r ->> 'source', 'import'), coalesce((r ->> 'active')::boolean, true))
      on conflict (id) do update set
        ref = excluded.ref, section = excluded.section, domain = excluded.domain, skill = excluded.skill,
        difficulty = excluded.difficulty, qtype = excluded.qtype, stimulus = excluded.stimulus,
        stem = excluded.stem, choices = excluded.choices, answer = excluded.answer,
        accept = excluded.accept, answer_disp = excluded.answer_disp, rationale = excluded.rationale,
        figure = excluded.figure, figure_alt = excluded.figure_alt, source = excluded.source,
        active = excluded.active, updated_at = now();
      if existed then upd := upd + 1; else ins := ins + 1; end if;
    exception when others then
      errs := errs || jsonb_build_object('id', left(coalesce(r ->> 'id', '?'), 80), 'reason', left(sqlerrm, 60));
    end;
  end loop;
  perform public.cn_log('bank_import', null, jsonb_build_object('inserted', ins, 'updated', upd, 'errors', jsonb_array_length(errs)));
  return jsonb_build_object('inserted', ins, 'updated', upd, 'errors', errs);
end $$;

-- create or replace one test and its modules; every question id must already be in the bank
create or replace function public.adm_test_upsert(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare tid text := coalesce(p ->> 'id', ''); m jsonb; missing text;
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor') then
    raise exception 'forbidden';
  end if;
  if tid !~ '^[a-z0-9_-]{3,60}$' then raise exception 'bad_id'; end if;
  if coalesce(p ->> 'title', '') = '' or length(p ->> 'title') > 120 then raise exception 'bad_title'; end if;
  if coalesce(p ->> 'kind', '') not in ('full','rw','math','diagnostic','custom') then raise exception 'bad_kind'; end if;
  if jsonb_typeof(p -> 'modules') is distinct from 'array' or jsonb_array_length(p -> 'modules') = 0 then raise exception 'bad_modules'; end if;
  for m in select * from jsonb_array_elements(p -> 'modules') loop
    if coalesce(m ->> 'section','') not in ('rw','math') or coalesce((m ->> 'module')::int, 0) not in (1,2)
       or coalesce(m ->> 'variant','') not in ('route','easy','hard')
       or coalesce((m ->> 'minutes')::int, 0) not between 1 and 120
       or jsonb_typeof(m -> 'qids') is distinct from 'array' or jsonb_array_length(m -> 'qids') > 60 then
      raise exception 'bad_modules';
    end if;
    select x into missing from jsonb_array_elements_text(m -> 'qids') x
     where not exists (select 1 from bank_questions q where q.id = x) limit 1;
    if missing is not null then raise exception 'unknown_question %', left(missing, 60); end if;
  end loop;
  insert into bank_tests as t (id, title, description, kind, series, difficulty, active, position)
  values (tid, p ->> 'title', coalesce(p ->> 'description', ''), p ->> 'kind', coalesce(p ->> 'series', ''),
          case when p ->> 'difficulty' in ('easy','medium','hard') then p ->> 'difficulty' end,
          coalesce((p ->> 'active')::boolean, true), coalesce((p ->> 'position')::int, 0))
  on conflict (id) do update set title = excluded.title, description = excluded.description, kind = excluded.kind,
    series = excluded.series, difficulty = excluded.difficulty, active = excluded.active, position = excluded.position;
  delete from bank_modules where test_id = tid;
  insert into bank_modules (test_id, section, module, variant, minutes, qids)
  select tid, e ->> 'section', (e ->> 'module')::int, e ->> 'variant', (e ->> 'minutes')::int, e -> 'qids'
    from jsonb_array_elements(p -> 'modules') e;
  perform public.cn_log('test_upsert', null, jsonb_build_object('id', tid));
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

-- tests for the admin list
create or replace function public.adm_test_list() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor','instructor','analyst') then
    raise exception 'forbidden';
  end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'kind', t.kind, 'series', t.series,
      'active', t.active, 'position', t.position,
      'questions', (select coalesce(sum(jsonb_array_length(m.qids)), 0) from bank_modules m where m.test_id = t.id and m.variant in ('route','easy')),
      'attempts', (select count(*) from mock_attempts a where a.test_id = t.id)) order by t.position, t.id)
    from bank_tests t), '[]'::jsonb);
end $$;

create or replace function public.adm_test_active(p_id text, p_active boolean) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor') then raise exception 'forbidden'; end if;
  update bank_tests set active = p_active where id = p_id;
  if not found then raise exception 'not_found'; end if;
  perform public.cn_log('test_active', null, jsonb_build_object('id', p_id, 'active', p_active));
  return jsonb_build_object('ok', true);
end $$;

grant execute on function public.adm_bank_import(jsonb) to authenticated;
grant execute on function public.adm_test_upsert(jsonb) to authenticated;
grant execute on function public.adm_test_list() to authenticated;
grant execute on function public.adm_test_active(text, boolean) to authenticated;

-- ---------- student library (server-side search, filters, sorting and paging) ----------

create or replace function public.mock_list(p jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
        q text := left(trim(coalesce(p ->> 'q', '')), 60);
        f_kind text := coalesce(p ->> 'kind', '');
        st text := coalesce(p ->> 'status', '');
        ser text := coalesce(p ->> 'series', '');
        dif text := coalesce(p ->> 'difficulty', '');
        dur text := coalesce(p ->> 'duration', '');
        fav boolean := coalesce((p ->> 'favorites')::boolean, false);
        srt text := coalesce(p ->> 'sort', 'position');
        lim int := least(greatest(coalesce((p ->> 'limit')::int, 10), 1), 50);
        off int := greatest(coalesce((p ->> 'offset')::int, 0), 0);
        res jsonb;
begin
  if uid is null then raise exception 'signin'; end if;
  with base as (
    select t.*,
      (select coalesce(sum(jsonb_array_length(m.qids)), 0) from bank_modules m where m.test_id = t.id and m.variant in ('route','easy')) as nq,
      (select coalesce(sum(m.minutes), 0) from bank_modules m where m.test_id = t.id and m.variant in ('route','easy')) as mins,
      (select count(*) from bank_modules m where m.test_id = t.id and m.variant in ('route','easy')) as nmod,
      (select count(*) from mock_attempts a where a.test_id = t.id) as pop,
      exists (select 1 from mock_favorites f where f.user_id = uid and f.test_id = t.id) as is_fav,
      (select a.id from mock_attempts a where a.user_id = uid and a.test_id = t.id and a.status = 'in_progress'
        order by a.created_at desc limit 1) as open_id,
      (select a.mode from mock_attempts a where a.user_id = uid and a.test_id = t.id and a.status = 'in_progress'
        order by a.created_at desc limit 1) as open_mode,
      (select max(coalesce(a.completed_at, a.created_at)) from mock_attempts a where a.user_id = uid and a.test_id = t.id and a.status <> 'abandoned') as last_at,
      (select max((a.result ->> 'total')::int) from mock_attempts a where a.user_id = uid and a.test_id = t.id
        and a.status = 'completed' and a.mode = 'exam') as best,
      (select a.id from mock_attempts a where a.user_id = uid and a.test_id = t.id and a.status = 'completed'
        order by a.completed_at desc limit 1) as last_done,
      (select count(*) from mock_attempts a where a.user_id = uid and a.test_id = t.id and a.status = 'completed') as ndone
    from bank_tests t where t.active
  ), f as (
    select b.*, case when b.open_id is not null then 'in_progress' when b.ndone > 0 then 'completed' else 'not_started' end as status
      from base b
     where (f_kind = '' or b.kind = f_kind)
       and (ser = '' or b.series = ser)
       and (dif = '' or b.difficulty = dif)
       and (not fav or b.is_fav)
       and (dur = '' or (dur = 'short' and b.mins < 60) or (dur = 'medium' and b.mins between 60 and 120) or (dur = 'long' and b.mins > 120))
       and (q = '' or b.title ilike '%' || q || '%' or b.description ilike '%' || q || '%' or b.series ilike '%' || q || '%'
            or b.id ilike '%' || q || '%'
            or exists (select 1 from bank_modules m, jsonb_array_elements_text(m.qids) x join bank_questions bq on bq.id = x
                        where m.test_id = b.id and (bq.skill ilike '%' || q || '%' or bq.domain ilike '%' || q || '%') limit 1))
  ), g as (select * from f where st = '' or f.status = st)
  select jsonb_build_object(
    'total', (select count(*) from g),
    'rows', coalesce((select jsonb_agg(jsonb_build_object(
        'id', x.id, 'title', x.title, 'description', x.description, 'kind', x.kind, 'series', x.series,
        'difficulty', x.difficulty, 'questions', x.nq, 'minutes', x.mins, 'modules', x.nmod,
        'popular', x.pop, 'favorite', x.is_fav, 'status', x.status, 'openId', x.open_id, 'openMode', x.open_mode,
        'lastAt', x.last_at, 'best', x.best, 'lastDone', x.last_done, 'created', x.created_at) order by x.rn)
      from (select g.*, row_number() over (order by
              case when srt = 'newest' then extract(epoch from g.created_at) end desc nulls last,
              case when srt = 'oldest' then extract(epoch from g.created_at) end asc nulls last,
              case when srt = 'popular' then g.pop end desc nulls last,
              case when srt = 'shortest' then g.mins end asc nulls last,
              case when srt = 'longest' then g.mins end desc nulls last,
              case when srt = 'score' then g.best end desc nulls last,
              case when srt = 'recent' then extract(epoch from g.last_at) end desc nulls last,
              g.position, g.id) as rn
              from g order by rn limit lim offset off) x), '[]'::jsonb),
    'series', coalesce((select jsonb_agg(distinct b.series) filter (where b.series <> '') from base b), '[]'::jsonb)
  ) into res;
  return res;
end $$;

-- sidebar numbers, from the caller's own records only (exam-mode scores; AI-companion attempts counted apart)
create or replace function public.mock_summary() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  return jsonb_build_object(
    'completed', (select count(*) from mock_attempts where user_id = uid and status = 'completed' and mode = 'exam'),
    'completedAi', (select count(*) from mock_attempts where user_id = uid and status = 'completed' and mode = 'ai'),
    'inProgress', (select count(*) from mock_attempts where user_id = uid and status = 'in_progress'),
    'average', (select round(avg((result ->> 'total')::int)) from mock_attempts
                 where user_id = uid and status = 'completed' and mode = 'exam' and result ? 'total'),
    'best', (select max((result ->> 'total')::int) from mock_attempts where user_id = uid and status = 'completed' and mode = 'exam'),
    'thisWeek', (select count(*) from mock_attempts where user_id = uid and status = 'completed'
                  and completed_at >= date_trunc('week', now())),
    'series', coalesce((select jsonb_agg(jsonb_build_object('series', s.series, 'tests', s.n, 'done', s.done) order by s.series)
       from (select t.series, count(*) n,
                    count(*) filter (where exists (select 1 from mock_attempts a where a.user_id = uid and a.test_id = t.id and a.status = 'completed')) done
               from bank_tests t where t.active and t.series <> '' group by t.series) s), '[]'::jsonb),
    'next', (select jsonb_build_object('id', t.id, 'title', t.title) from bank_tests t
              where t.active and not exists (select 1 from mock_attempts a where a.user_id = uid and a.test_id = t.id and a.status <> 'abandoned')
              order by case t.kind when 'full' then 0 else 1 end, t.position, t.id limit 1),
    'recent', coalesce((select jsonb_agg(jsonb_build_object('id', a.id, 'test', a.test_id, 'title', t.title, 'mode', a.mode,
                         'total', (a.result ->> 'total')::int, 'completed', a.completed_at) order by a.completed_at desc)
       from (select * from mock_attempts where user_id = uid and status = 'completed' order by completed_at desc limit 5) a
       join bank_tests t on t.id = a.test_id), '[]'::jsonb));
end $$;

create or replace function public.mock_fav(p_test text, p_on boolean) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  if p_on then
    if not exists (select 1 from bank_tests where id = p_test and active) then raise exception 'not_found'; end if;
    if (select count(*) from mock_favorites where user_id = uid) >= 200 then raise exception 'limit'; end if;
    insert into mock_favorites (user_id, test_id) values (uid, p_test) on conflict do nothing;
  else
    delete from mock_favorites where user_id = uid and test_id = p_test;
  end if;
  return jsonb_build_object('ok', true, 'favorite', p_on);
end $$;

grant execute on function public.mock_list(jsonb) to authenticated;
grant execute on function public.mock_summary() to authenticated;
grant execute on function public.mock_fav(text, boolean) to authenticated;

-- ===== migrations/0013_bank_practice.sql =====
-- 0013: Question Bank practice from the server question bank (bank_questions, 0012).
-- Students browse active questions by section, domain, skill and difficulty, answer one at a time and
-- see the answer and explanation after answering. Students can hide questions used in mock tests,
-- and a question can't be answered here while it belongs to a test the student is taking in Exam Mode.

-- latest result per student and question
create table if not exists public.bank_practice (
  user_id  uuid not null references auth.users (id) on delete cascade,
  qid      text not null references public.bank_questions (id) on delete cascade,
  answer   jsonb,
  correct  boolean not null,
  tries    int not null default 1,
  at       timestamptz not null default now(),
  primary key (user_id, qid)
);
create index if not exists bank_practice_user_at on public.bank_practice (user_id, at desc);

-- answers per student per day, for the daily limit
create table if not exists public.bank_practice_day (
  user_id uuid not null references auth.users (id) on delete cascade,
  day     date not null default current_date,
  n       int  not null default 0,
  primary key (user_id, day)
);

alter table public.bank_practice enable row level security;
alter table public.bank_practice_day enable row level security;
revoke all on public.bank_practice, public.bank_practice_day from anon, authenticated;

create index if not exists bank_questions_skill on public.bank_questions (skill) where active;
create index if not exists bank_modules_qids on public.bank_modules using gin (qids);

-- ids of questions used by any visible mock test
create or replace function public.bank_test_qids() returns table (qid text)
language sql stable as $$
  select distinct e.qid
  from public.bank_modules m
  join public.bank_tests t on t.id = m.test_id and t.active
  cross join lateral jsonb_array_elements_text(m.qids) as e(qid);
$$;
revoke all on function public.bank_test_qids() from public, anon, authenticated;

-- true when the question is in a test this student is taking in Exam Mode right now
create or replace function public.bank_locked(p_uid uuid, p_qid text) returns boolean
language sql stable as $$
  select exists (
    select 1 from public.mock_attempts a
    join public.bank_modules m on m.test_id = a.test_id
    where a.user_id = p_uid and a.status = 'in_progress' and a.mode = 'exam' and m.qids ? p_qid);
$$;
revoke all on function public.bank_locked(uuid, text) from public, anon, authenticated;

-- topic tree with counts and the caller's progress
create or replace function public.bank_topics(p_hide boolean default false) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); r jsonb;
begin
  if uid is null then raise exception 'signin'; end if;
  with tq as (select qid from bank_test_qids()),
  q as (
    select b.section, b.domain, b.skill, b.difficulty, p.correct
    from bank_questions b
    left join bank_practice p on p.user_id = uid and p.qid = b.id
    where b.active and (not p_hide or not exists (select 1 from tq where tq.qid = b.id))
  )
  select coalesce(jsonb_agg(jsonb_build_object(
      'section', section, 'domain', domain, 'skill', skill, 'n', n,
      'easy', e, 'medium', m, 'hard', h, 'done', d, 'right', ok) order by section, domain, skill), '[]'::jsonb)
  into r
  from (
    select section, domain, skill, count(*) n,
      count(*) filter (where difficulty = 'easy') e, count(*) filter (where difficulty = 'medium') m,
      count(*) filter (where difficulty = 'hard') h,
      count(correct) d, count(*) filter (where correct) ok
    from q group by section, domain, skill
  ) s;
  return jsonb_build_object('topics', r,
    'inTests', (select count(*) from bank_questions b where b.active and exists (select 1 from bank_test_qids() t where t.qid = b.id)));
end $$;

-- shared filter for browse and pick
create or replace function public.bank_filter(p jsonb, p_uid uuid) returns table (id text, rnd double precision)
language sql stable as $$
  select b.id, random()
  from public.bank_questions b
  left join public.bank_practice pr on pr.user_id = p_uid and pr.qid = b.id
  where b.active
    and (not coalesce((p->>'hide')::boolean, false) or not exists (select 1 from public.bank_test_qids() t where t.qid = b.id))
    and (coalesce(p->>'section','') = '' or b.section = p->>'section')
    and (coalesce(p->>'domain','') = '' or b.domain = p->>'domain')
    and (coalesce(p->>'skill','') = '' or b.skill = p->>'skill')
    and (coalesce(p->>'difficulty','') = '' or b.difficulty = p->>'difficulty')
    and (coalesce(p->>'status','') = ''
         or (p->>'status' = 'new' and pr.qid is null)
         or (p->>'status' = 'right' and pr.correct)
         or (p->>'status' = 'wrong' and pr.correct = false))
    and (coalesce(p->>'q','') = ''
         or b.id ilike '%' || (p->>'q') || '%'
         or b.stem ilike '%' || (p->>'q') || '%'
         or coalesce(b.stimulus,'') ilike '%' || (p->>'q') || '%');
$$;
revoke all on function public.bank_filter(jsonb, uuid) from public, anon, authenticated;

-- one page of questions (no answers)
create or replace function public.bank_browse(p jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
  lim int := least(greatest(coalesce((p->>'limit')::int, 20), 1), 50);
  off int := greatest(coalesce((p->>'offset')::int, 0), 0);
  tot int; rows jsonb;
begin
  if uid is null then raise exception 'signin'; end if;
  if length(coalesce(p->>'q','')) > 80 then raise exception 'bad_id'; end if;
  select count(*) into tot from bank_filter(p, uid);
  select coalesce(jsonb_agg(x order by ord), '[]'::jsonb) into rows from (
    select jsonb_build_object('id', b.id, 'section', b.section, 'domain', b.domain, 'skill', b.skill,
             'difficulty', b.difficulty, 'qtype', b.qtype,
             'preview', left(regexp_replace(regexp_replace(b.stem, '<[^>]+>|\\\(|\\\)', '', 'g'), '\s+', ' ', 'g'), 160),
             'figure', b.figure is not null,
             'status', case when pr.qid is null then 'new' when pr.correct then 'right' else 'wrong' end) x,
           row_number() over (order by b.section, b.domain, b.skill,
             case b.difficulty when 'easy' then 1 when 'medium' then 2 when 'hard' then 3 else 4 end, b.id) ord
    from bank_filter(p, uid) f
    join bank_questions b on b.id = f.id
    left join bank_practice pr on pr.user_id = uid and pr.qid = b.id
    order by ord limit lim offset off
  ) s;
  return jsonb_build_object('total', tot, 'rows', rows);
end $$;

-- random ids for a practice set
create or replace function public.bank_pick(p jsonb, p_n int) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  return coalesce((select jsonb_agg(id) from (select id from bank_filter(p, uid) order by rnd limit least(greatest(coalesce(p_n, 10), 1), 50)) s), '[]'::jsonb);
end $$;

-- one question; answer and explanation only when the caller has already answered it
create or replace function public.bank_question(p_id text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); q bank_questions; pr bank_practice;
begin
  if uid is null then raise exception 'signin'; end if;
  select * into q from bank_questions where id = p_id and active;
  if not found then raise exception 'not_found'; end if;
  if bank_locked(uid, p_id) then raise exception 'locked'; end if;
  select * into pr from bank_practice where user_id = uid and qid = p_id;
  return jsonb_build_object('id', q.id, 'qtype', q.qtype, 'section', q.section, 'stimulus', q.stimulus,
    'stem', q.stem, 'choices', q.choices, 'figure', q.figure, 'figure_alt', q.figure_alt,
    'domain', q.domain, 'skill', q.skill, 'difficulty', q.difficulty,
    'mine', case when pr.qid is null then null else jsonb_build_object('answer', pr.answer, 'correct', pr.correct, 'tries', pr.tries) end);
end $$;

-- answer a question: marks it, saves the result, returns the answer and explanation
create or replace function public.bank_answer(p_id text, p_answer jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); q bank_questions; ok boolean; cnt int;
begin
  if uid is null then raise exception 'signin'; end if;
  if jsonb_typeof(p_answer) not in ('number','string') or length(p_answer #>> '{}') > 60 then raise exception 'bad_answer'; end if;
  select * into q from bank_questions where id = p_id and active;
  if not found then raise exception 'not_found'; end if;
  if bank_locked(uid, p_id) then raise exception 'locked'; end if;
  insert into bank_practice_day (user_id, day, n) values (uid, current_date, 1)
    on conflict (user_id, day) do update set n = bank_practice_day.n + 1 returning n into cnt;
  if cnt > 600 then raise exception 'limit'; end if;
  ok := bank_mark(q, p_answer);
  insert into bank_practice (user_id, qid, answer, correct) values (uid, p_id, p_answer, ok)
    on conflict (user_id, qid) do update set answer = excluded.answer, correct = excluded.correct,
      tries = bank_practice.tries + 1, at = now();
  return jsonb_build_object('correct', ok, 'answer', q.answer, 'answerDisp', q.answer_disp,
    'accept', q.accept, 'rationale', q.rationale);
end $$;

-- explanation for a question the caller has already answered (revisits)
create or replace function public.bank_reveal(p_id text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); q bank_questions;
begin
  if uid is null then raise exception 'signin'; end if;
  if not exists (select 1 from bank_practice where user_id = uid and qid = p_id) then raise exception 'not_found'; end if;
  if bank_locked(uid, p_id) then raise exception 'locked'; end if;
  select * into q from bank_questions where id = p_id;
  return jsonb_build_object('answer', q.answer, 'answerDisp', q.answer_disp, 'accept', q.accept, 'rationale', q.rationale);
end $$;

revoke all on function public.bank_topics(boolean), public.bank_browse(jsonb), public.bank_pick(jsonb, int),
  public.bank_question(text), public.bank_answer(text, jsonb), public.bank_reveal(text) from public, anon;
grant execute on function public.bank_topics(boolean) to authenticated;
grant execute on function public.bank_browse(jsonb) to authenticated;
grant execute on function public.bank_pick(jsonb, int) to authenticated;
grant execute on function public.bank_question(text) to authenticated;
grant execute on function public.bank_answer(text, jsonb) to authenticated;
grant execute on function public.bank_reveal(text) to authenticated;
/* 0014 — Question Bank builder.
   Adds to the existing bank (0012, 0013) without duplicating it:
     - bank_filter accepts several domains and skills at once, a question type,
       and the statuses "done" and "saved";
     - bank_topics also counts the student's saved questions per skill, so every
       chip count on the builder comes from one query;
     - bank_save toggles a saved question, reusing the bookmarks table from 0001;
     - bank_pick may build a set of up to 100 questions.
   Safe to run more than once. */

-- Saved questions live in the bookmarks table that already exists (item_type 'q').
create index if not exists bookmarks_user_type on public.bookmarks (user_id, item_type);

-- Which questions match the builder's selection. Single domain/skill still work,
-- so anything calling the old shape keeps working.
create or replace function public.bank_filter(p jsonb, p_uid uuid) returns table (id text, rnd double precision)
language sql stable as $$
  select b.id, random()
  from public.bank_questions b
  left join public.bank_practice pr on pr.user_id = p_uid and pr.qid = b.id
  left join public.bookmarks bm on bm.user_id = p_uid and bm.item_type = 'q' and bm.item_id = b.id
  where b.active
    and (not coalesce((p->>'hide')::boolean, false) or not exists (select 1 from public.bank_test_qids() t where t.qid = b.id))
    and (coalesce(p->>'section','') = '' or b.section = p->>'section')
    and (coalesce(p->>'domain','') = '' or b.domain = p->>'domain')
    and (coalesce(p->>'skill','') = '' or b.skill = p->>'skill')
    and (coalesce(jsonb_array_length(p->'domains'), 0) = 0
         or b.domain in (select jsonb_array_elements_text(p->'domains')))
    and (coalesce(jsonb_array_length(p->'skills'), 0) = 0
         or b.skill in (select jsonb_array_elements_text(p->'skills')))
    and (coalesce(p->>'difficulty','') = '' or b.difficulty = p->>'difficulty')
    and (coalesce(p->>'qtype','') = '' or b.qtype = p->>'qtype')
    and (coalesce(p->>'status','') = ''
         or (p->>'status' = 'new'   and pr.qid is null)
         or (p->>'status' = 'done'  and pr.qid is not null)
         or (p->>'status' = 'right' and pr.correct)
         or (p->>'status' = 'wrong' and pr.correct = false)
         or (p->>'status' = 'saved' and bm.item_id is not null))
    and (coalesce(p->>'q','') = ''
         or b.id ilike '%' || (p->>'q') || '%'
         or b.stem ilike '%' || (p->>'q') || '%'
         or coalesce(b.stimulus,'') ilike '%' || (p->>'q') || '%');
$$;
revoke all on function public.bank_filter(jsonb, uuid) from public, anon, authenticated;

-- Topic tree with the counts the builder shows: how many questions, how many of
-- each difficulty, how many the student has answered, got right, and saved.
create or replace function public.bank_topics(p_hide boolean default false) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); r jsonb;
begin
  if uid is null then raise exception 'signin'; end if;
  with tq as (select qid from bank_test_qids()),
  q as (
    select b.section, b.domain, b.skill, b.difficulty, b.qtype, p.correct, bm.item_id as sv
    from bank_questions b
    left join bank_practice p on p.user_id = uid and p.qid = b.id
    left join bookmarks bm on bm.user_id = uid and bm.item_type = 'q' and bm.item_id = b.id
    where b.active and (not p_hide or not exists (select 1 from tq where tq.qid = b.id))
  )
  select coalesce(jsonb_agg(jsonb_build_object(
      'section', section, 'domain', domain, 'skill', skill, 'n', n,
      'easy', e, 'medium', m, 'hard', h, 'done', d, 'right', ok, 'saved', sv,
      'mc', mc, 'spr', spr) order by section, domain, skill), '[]'::jsonb)
  into r
  from (
    select section, domain, skill, count(*) n,
      count(*) filter (where difficulty = 'easy') e, count(*) filter (where difficulty = 'medium') m,
      count(*) filter (where difficulty = 'hard') h,
      count(correct) d, count(*) filter (where correct) ok, count(sv) sv,
      count(*) filter (where qtype = 'mc') mc, count(*) filter (where qtype = 'spr') spr
    from q group by section, domain, skill
  ) s;
  return jsonb_build_object('topics', r,
    'inTests', (select count(*) from bank_questions b where b.active and exists (select 1 from bank_test_qids() t where t.qid = b.id)));
end $$;

-- Save or unsave one bank question. Returns whether it is saved now.
create or replace function public.bank_save(p_id text, p_on boolean) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  if not exists (select 1 from bank_questions where id = p_id and active) then raise exception 'not_found'; end if;
  if coalesce(p_on, false) then
    insert into bookmarks (user_id, item_type, item_id) values (uid, 'q', p_id) on conflict do nothing;
  else
    delete from bookmarks where user_id = uid and item_type = 'q' and item_id = p_id;
  end if;
  return jsonb_build_object('saved', exists (select 1 from bookmarks where user_id = uid and item_type = 'q' and item_id = p_id));
end $$;

-- A practice set of up to 100 questions, never repeating one inside a set.
create or replace function public.bank_pick(p jsonb, p_n int) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  return coalesce((select jsonb_agg(id) from (
    select id from bank_filter(p, uid) order by rnd limit least(greatest(coalesce(p_n, 10), 1), 100)
  ) s), '[]'::jsonb);
end $$;

revoke all on function public.bank_save(text, boolean) from public, anon;
grant execute on function public.bank_save(text, boolean) to authenticated;

-- bank_question and bank_browse also report whether the student saved the question,
-- so the practice page can show a filled bookmark without a second request.
create or replace function public.bank_question(p_id text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); q bank_questions; pr bank_practice;
begin
  if uid is null then raise exception 'signin'; end if;
  select * into q from bank_questions where id = p_id and active;
  if not found then raise exception 'not_found'; end if;
  if bank_locked(uid, p_id) then raise exception 'locked'; end if;
  select * into pr from bank_practice where user_id = uid and qid = p_id;
  return jsonb_build_object('id', q.id, 'qtype', q.qtype, 'section', q.section, 'stimulus', q.stimulus,
    'stem', q.stem, 'choices', q.choices, 'figure', q.figure, 'figure_alt', q.figure_alt,
    'domain', q.domain, 'skill', q.skill, 'difficulty', q.difficulty,
    'saved', exists (select 1 from bookmarks bm where bm.user_id = uid and bm.item_type = 'q' and bm.item_id = p_id),
    'mine', case when pr.qid is null then null else jsonb_build_object('answer', pr.answer, 'correct', pr.correct, 'tries', pr.tries) end);
end $$;

create or replace function public.bank_browse(p jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
  lim int := least(greatest(coalesce((p->>'limit')::int, 20), 1), 50);
  off int := greatest(coalesce((p->>'offset')::int, 0), 0);
  tot int; rows jsonb;
begin
  if uid is null then raise exception 'signin'; end if;
  if length(coalesce(p->>'q','')) > 80 then raise exception 'bad_id'; end if;
  select count(*) into tot from bank_filter(p, uid);
  select coalesce(jsonb_agg(x order by ord), '[]'::jsonb) into rows from (
    select jsonb_build_object('id', b.id, 'section', b.section, 'domain', b.domain, 'skill', b.skill,
             'difficulty', b.difficulty, 'qtype', b.qtype,
             'preview', left(regexp_replace(regexp_replace(b.stem, '<[^>]+>|\\\(|\\\)', '', 'g'), '\s+', ' ', 'g'), 160),
             'figure', b.figure is not null,
             'saved', bm.item_id is not null,
             'status', case when pr.qid is null then 'new' when pr.correct then 'right' else 'wrong' end) x,
           row_number() over (order by b.section, b.domain, b.skill,
             case b.difficulty when 'easy' then 1 when 'medium' then 2 when 'hard' then 3 else 4 end, b.id) ord
    from bank_filter(p, uid) f
    join bank_questions b on b.id = f.id
    left join bank_practice pr on pr.user_id = uid and pr.qid = b.id
    left join bookmarks bm on bm.user_id = uid and bm.item_type = 'q' and bm.item_id = b.id
    order by ord limit lim offset off
  ) s;
  return jsonb_build_object('total', tot, 'rows', rows);
end $$;

-- ===== migrations/0015_mock_sections.sql =====
-- 0015: section-only mock tests.
-- Every full test can also be taken as "Math only" or "Reading and Writing only", using the same
-- modules and the same adaptive routing. No test or question is copied: the library shows two extra
-- rows per full test, with ids "<test id>~math" and "<test id>~rw", and an attempt records which part
-- of the test it covers. A section-only score is that section's 200-800 estimate.

alter table public.mock_attempts add column if not exists part text not null default 'full';
alter table public.mock_attempts drop constraint if exists mock_attempts_part_check;
alter table public.mock_attempts add constraint mock_attempts_part_check check (part in ('full','rw','math'));

-- one open attempt per student + test + mode + part
drop index if exists public.mock_attempts_one_open;
create unique index if not exists mock_attempts_one_open
  on public.mock_attempts (user_id, test_id, mode, part) where status = 'in_progress';

alter table public.mock_favorites add column if not exists part text not null default 'full';
alter table public.mock_favorites drop constraint if exists mock_favorites_part_check;
alter table public.mock_favorites add constraint mock_favorites_part_check check (part in ('full','rw','math'));
alter table public.mock_favorites drop constraint if exists mock_favorites_pkey;
alter table public.mock_favorites add primary key (user_id, test_id, part);

-- "<id>~math" -> (id, 'math'); anything else -> (id, 'full')
create or replace function public.mock_split(p text, out base text, out part text)
language sql immutable as $$
  select case when p ~ '~(math|rw)$' then regexp_replace(p, '~(math|rw)$', '') else p end,
         case when p ~ '~math$' then 'math' when p ~ '~rw$' then 'rw' else 'full' end
$$;

create or replace function public.mock_tid(p_test text, p_part text) returns text
language sql immutable as $$ select p_test || case when p_part in ('math','rw') then '~' || p_part else '' end $$;

-- the library: real tests, plus a Math-only and a Reading and Writing-only row for each full test
-- that has that section
create or replace function public.mock_catalog()
returns table (id text, base text, part text, title text, description text, kind text, series text,
               difficulty text, "position" int, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select t.id, t.id, 'full', t.title, t.description, t.kind, t.series, t.difficulty, t.position, t.created_at
    from bank_tests t where t.active
  union all
  select public.mock_tid(t.id, s.sec), t.id, s.sec, t.title, t.description, s.sec, t.series, t.difficulty,
         t.position, t.created_at
    from bank_tests t cross join (values ('math'), ('rw')) s(sec)
   where t.active and t.kind = 'full'
     and exists (select 1 from bank_modules m where m.test_id = t.id and m.section = s.sec and m.module = 1
                   and jsonb_array_length(m.qids) > 0)
$$;
revoke all on function public.mock_catalog() from public, anon, authenticated;

create or replace function public.mock_start(p_test text, p_mode text) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); t record; a record; st jsonb := '[]'::jsonb; m record;
        sp record;
begin
  if uid is null then raise exception 'signin'; end if;
  if p_mode not in ('exam','ai') then raise exception 'bad_mode'; end if;
  select * into sp from public.mock_split(p_test);
  select * into t from bank_tests where id = sp.base and active;
  if not found then raise exception 'not_found'; end if;
  if sp.part <> 'full' and t.kind <> 'full' then raise exception 'not_found'; end if;

  select * into a from mock_attempts
   where user_id = uid and test_id = sp.base and mode = p_mode and part = sp.part and status = 'in_progress';
  if found then return public.mock_resume(a.id); end if;

  -- plan: module 1 of each section in play; module 2 slots filled when routed
  for m in select * from bank_modules
            where test_id = sp.base and module = 1 and (sp.part = 'full' or section = sp.part)
            order by case section when 'rw' then 0 else 1 end loop
    if jsonb_array_length(m.qids) = 0 then raise exception 'empty_test'; end if;
    st := st || jsonb_build_array(
      jsonb_build_object('sec', m.section, 'module', 1, 'variant', 'route',
                         'minutes', m.minutes, 'qids', m.qids),
      jsonb_build_object('sec', m.section, 'module', 2, 'variant', null,
                         'minutes', (select minutes from bank_modules
                                      where test_id = sp.base and section = m.section
                                        and module = 2 and variant = 'easy'),
                         'qids', null));
  end loop;
  if jsonb_array_length(st) = 0 then raise exception 'empty_test'; end if;

  begin
    insert into mock_attempts (user_id, test_id, part, mode, stages, stage, stage_started_at, stage_ends_at)
    values (uid, sp.base, sp.part, p_mode, st, 0, now(),
            now() + case when p_mode = 'ai' then interval '30 days'
                         else make_interval(mins => (st -> 0 ->> 'minutes')::int) end)
    returning * into a;
  exception when unique_violation then
    -- a second click raced the first: carry on with the attempt that won
    select * into a from mock_attempts
     where user_id = uid and test_id = sp.base and mode = p_mode and part = sp.part and status = 'in_progress';
  end;
  return public.mock_resume(a.id);
end $$;

create or replace function public.mock_fav(p_test text, p_on boolean) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); sp record;
begin
  if uid is null then raise exception 'signin'; end if;
  select * into sp from public.mock_split(p_test);
  if p_on then
    if not exists (select 1 from public.mock_catalog() c where c.id = p_test) then raise exception 'not_found'; end if;
    if (select count(*) from mock_favorites where user_id = uid) >= 200 then raise exception 'limit'; end if;
    insert into mock_favorites (user_id, test_id, part) values (uid, sp.base, sp.part) on conflict do nothing;
  else
    delete from mock_favorites where user_id = uid and test_id = sp.base and part = sp.part;
  end if;
  return jsonb_build_object('ok', true, 'favorite', p_on);
end $$;

create or replace function public.mock_list(p jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
        q text := left(trim(coalesce(p ->> 'q', '')), 60);
        f_kind text := coalesce(p ->> 'kind', '');
        st text := coalesce(p ->> 'status', '');
        ser text := coalesce(p ->> 'series', '');
        dif text := coalesce(p ->> 'difficulty', '');
        dur text := coalesce(p ->> 'duration', '');
        fav boolean := coalesce((p ->> 'favorites')::boolean, false);
        srt text := coalesce(p ->> 'sort', 'position');
        lim int := least(greatest(coalesce((p ->> 'limit')::int, 10), 1), 50);
        off int := greatest(coalesce((p ->> 'offset')::int, 0), 0);
        res jsonb;
begin
  if uid is null then raise exception 'signin'; end if;
  with mine as (
    select * from mock_attempts a where a.user_id = uid
  ), base as (
    select c.*,
      (select coalesce(sum(jsonb_array_length(m.qids)), 0) from bank_modules m
        where m.test_id = c.base and m.variant in ('route','easy') and (c.part = 'full' or m.section = c.part)) as nq,
      (select coalesce(sum(m.minutes), 0) from bank_modules m
        where m.test_id = c.base and m.variant in ('route','easy') and (c.part = 'full' or m.section = c.part)) as mins,
      (select count(*) from bank_modules m
        where m.test_id = c.base and m.variant in ('route','easy') and (c.part = 'full' or m.section = c.part)) as nmod,
      (select count(*) from mock_attempts a where a.test_id = c.base and a.part = c.part) as pop,
      exists (select 1 from mock_favorites f where f.user_id = uid and f.test_id = c.base and f.part = c.part) as is_fav,
      (select a.id from mine a where a.test_id = c.base and a.part = c.part and a.status = 'in_progress'
        order by a.created_at desc limit 1) as open_id,
      (select a.mode from mine a where a.test_id = c.base and a.part = c.part and a.status = 'in_progress'
        order by a.created_at desc limit 1) as open_mode,
      (select max(coalesce(a.completed_at, a.created_at)) from mine a
        where a.test_id = c.base and a.part = c.part and a.status <> 'abandoned') as last_at,
      (select max((a.result ->> 'total')::int) from mine a where a.test_id = c.base and a.part = c.part
        and a.status = 'completed' and a.mode = 'exam') as best,
      (select a.id from mine a where a.test_id = c.base and a.part = c.part and a.status = 'completed'
        order by a.completed_at desc limit 1) as last_done,
      (select count(*) from mine a where a.test_id = c.base and a.part = c.part and a.status = 'completed') as ndone
    from public.mock_catalog() c
  ), f as (
    select b.*, case when b.open_id is not null then 'in_progress' when b.ndone > 0 then 'completed' else 'not_started' end as status
      from base b
     where (f_kind = '' or b.kind = f_kind)
       and (ser = '' or b.series = ser)
       and (dif = '' or b.difficulty = dif)
       and (not fav or b.is_fav)
       and (dur = '' or (dur = 'short' and b.mins < 60) or (dur = 'medium' and b.mins between 60 and 120) or (dur = 'long' and b.mins > 120))
       and (q = '' or b.title ilike '%' || q || '%' or b.description ilike '%' || q || '%' or b.series ilike '%' || q || '%'
            or b.id ilike '%' || q || '%'
            or exists (select 1 from bank_modules m, jsonb_array_elements_text(m.qids) x join bank_questions bq on bq.id = x
                        where m.test_id = b.base and (b.part = 'full' or m.section = b.part)
                          and (bq.skill ilike '%' || q || '%' or bq.domain ilike '%' || q || '%') limit 1))
  ), g as (select * from f where st = '' or f.status = st)
  select jsonb_build_object(
    'total', (select count(*) from g),
    'rows', coalesce((select jsonb_agg(jsonb_build_object(
        'id', x.id, 'base', x.base, 'part', x.part, 'title', x.title, 'description', x.description, 'kind', x.kind,
        'series', x.series, 'difficulty', x.difficulty, 'questions', x.nq, 'minutes', x.mins, 'modules', x.nmod,
        'popular', x.pop, 'favorite', x.is_fav, 'status', x.status, 'openId', x.open_id, 'openMode', x.open_mode,
        'lastAt', x.last_at, 'best', x.best, 'lastDone', x.last_done, 'created', x.created_at) order by x.rn)
      from (select g.*, row_number() over (order by
              case when srt = 'newest' then extract(epoch from g.created_at) end desc nulls last,
              case when srt = 'oldest' then extract(epoch from g.created_at) end asc nulls last,
              case when srt = 'popular' then g.pop end desc nulls last,
              case when srt = 'shortest' then g.mins end asc nulls last,
              case when srt = 'longest' then g.mins end desc nulls last,
              case when srt = 'score' then g.best end desc nulls last,
              case when srt = 'recent' then extract(epoch from g.last_at) end desc nulls last,
              g.position, g.base, case g.part when 'full' then 0 when 'math' then 1 else 2 end) as rn
              from g order by rn limit lim offset off) x), '[]'::jsonb),
    'series', coalesce((select jsonb_agg(distinct b.series) filter (where b.series <> '') from base b), '[]'::jsonb)
  ) into res;
  return res;
end $$;

-- sidebar numbers: the 400-1600 average and best come from full tests only
create or replace function public.mock_summary() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  return jsonb_build_object(
    'completed', (select count(*) from mock_attempts where user_id = uid and status = 'completed' and mode = 'exam'),
    'completedAi', (select count(*) from mock_attempts where user_id = uid and status = 'completed' and mode = 'ai'),
    'inProgress', (select count(*) from mock_attempts where user_id = uid and status = 'in_progress'),
    'average', (select round(avg((result ->> 'total')::int)) from mock_attempts
                 where user_id = uid and status = 'completed' and mode = 'exam' and part = 'full' and result ? 'total'),
    'best', (select max((result ->> 'total')::int) from mock_attempts
              where user_id = uid and status = 'completed' and mode = 'exam' and part = 'full'),
    'thisWeek', (select count(*) from mock_attempts where user_id = uid and status = 'completed'
                  and completed_at >= date_trunc('week', now())),
    'series', coalesce((select jsonb_agg(jsonb_build_object('series', s.series, 'tests', s.n, 'done', s.done) order by s.series)
       from (select t.series, count(*) n,
                    count(*) filter (where exists (select 1 from mock_attempts a where a.user_id = uid and a.test_id = t.id
                                                     and a.part = 'full' and a.status = 'completed')) done
               from bank_tests t where t.active and t.series <> '' group by t.series) s), '[]'::jsonb),
    'next', (select jsonb_build_object('id', t.id, 'title', t.title) from bank_tests t
              where t.active and not exists (select 1 from mock_attempts a where a.user_id = uid and a.test_id = t.id and a.status <> 'abandoned')
              order by case t.kind when 'full' then 0 else 1 end, t.position, t.id limit 1),
    'recent', coalesce((select jsonb_agg(jsonb_build_object('id', a.id, 'test', public.mock_tid(a.test_id, a.part),
                         'part', a.part, 'title', t.title, 'mode', a.mode,
                         'total', (a.result ->> 'total')::int, 'completed', a.completed_at) order by a.completed_at desc)
       from (select * from mock_attempts where user_id = uid and status = 'completed' order by completed_at desc limit 5) a
       join bank_tests t on t.id = a.test_id), '[]'::jsonb));
end $$;

-- review of a finished attempt: same as before, plus which part of the test it covered
create or replace function public.mock_review(p_attempt uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); a record;
begin
  if uid is null then raise exception 'signin'; end if;
  select * into a from mock_attempts where id = p_attempt and user_id = uid;
  if not found then raise exception 'not_found'; end if;
  if a.status <> 'completed' then raise exception 'closed'; end if;
  return jsonb_build_object(
    'id', a.id, 'test', public.mock_tid(a.test_id, a.part), 'part', a.part, 'mode', a.mode, 'result', a.result,
    'title', (select title from bank_tests where id = a.test_id),
    'completed', a.completed_at,
    'stages', (select jsonb_agg(jsonb_build_object(
        'sec', s ->> 'sec', 'module', (s ->> 'module')::int, 'variant', s ->> 'variant',
        'minutes', (s ->> 'minutes')::int, 'secs', (s ->> 'secs')::int,
        'questions', (select jsonb_agg(jsonb_build_object(
            'id', q.id, 'qtype', q.qtype, 'domain', q.domain, 'skill', q.skill,
            'difficulty', q.difficulty, 'stimulus', q.stimulus, 'stem', q.stem,
            'choices', q.choices, 'figure', q.figure, 'figure_alt', q.figure_alt,
            'answer', q.answer, 'answerDisp', q.answer_disp, 'accept', q.accept,
            'rationale', q.rationale,
            'mine', a.answers -> q.id -> 'a',
            'correct', public.bank_mark(q, a.answers -> q.id -> 'a')) order by o.ord)
          from jsonb_array_elements_text(s -> 'qids') with ordinality o(qid, ord)
          join bank_questions q on q.id = o.qid)) order by so.ord)
      from jsonb_array_elements(a.stages) with ordinality so(s, ord)));
end $$;

revoke all on function public.mock_split(text) from public, anon;
revoke all on function public.mock_tid(text, text) from public, anon;
grant execute on function public.mock_start(text, text) to authenticated;
grant execute on function public.mock_fav(text, boolean) to authenticated;
grant execute on function public.mock_list(jsonb) to authenticated;
grant execute on function public.mock_summary() to authenticated;
grant execute on function public.mock_review(uuid) to authenticated;

-- ---------- Question Bank builder, second pass ----------
-- Marked for review: a student's own flag on a bank question, kept in the bookmarks table
-- next to saved questions (item_type 'qm'), so there is still one place for a student's lists.
alter table public.bookmarks drop constraint if exists bookmarks_item_type_check;
alter table public.bookmarks add constraint bookmarks_item_type_check check (item_type in ('q', 'qm', 'lesson', 'word'));

-- adds: source (College Board / Practice), marked (yes / no)
create or replace function public.bank_filter(p jsonb, p_uid uuid) returns table (id text, rnd double precision)
language sql stable as $$
  select b.id, random()
  from public.bank_questions b
  left join public.bank_practice pr on pr.user_id = p_uid and pr.qid = b.id
  left join public.bookmarks bm on bm.user_id = p_uid and bm.item_type = 'q' and bm.item_id = b.id
  left join public.bookmarks mk on mk.user_id = p_uid and mk.item_type = 'qm' and mk.item_id = b.id
  where b.active
    and (not coalesce((p->>'hide')::boolean, false) or not exists (select 1 from public.bank_test_qids() t where t.qid = b.id))
    and (coalesce(p->>'section','') = '' or b.section = p->>'section')
    and (coalesce(p->>'domain','') = '' or b.domain = p->>'domain')
    and (coalesce(p->>'skill','') = '' or b.skill = p->>'skill')
    and (coalesce(jsonb_array_length(p->'domains'), 0) = 0
         or b.domain in (select jsonb_array_elements_text(p->'domains')))
    and (coalesce(jsonb_array_length(p->'skills'), 0) = 0
         or b.skill in (select jsonb_array_elements_text(p->'skills')))
    and (coalesce(p->>'difficulty','') = '' or b.difficulty = p->>'difficulty')
    and (coalesce(p->>'qtype','') = '' or b.qtype = p->>'qtype')
    and (coalesce(p->>'source','') = '' or b.source = p->>'source')
    and (coalesce(p->>'marked','') = ''
         or (p->>'marked' = 'yes' and mk.item_id is not null)
         or (p->>'marked' = 'no' and mk.item_id is null))
    and (coalesce(p->>'status','') = ''
         or (p->>'status' = 'new'   and pr.qid is null)
         or (p->>'status' = 'done'  and pr.qid is not null)
         or (p->>'status' = 'right' and pr.correct)
         or (p->>'status' = 'wrong' and pr.correct = false)
         or (p->>'status' = 'saved' and bm.item_id is not null))
    and (coalesce(p->>'q','') = ''
         or b.id ilike '%' || (p->>'q') || '%'
         or b.stem ilike '%' || (p->>'q') || '%'
         or coalesce(b.stimulus,'') ilike '%' || (p->>'q') || '%');
$$;
revoke all on function public.bank_filter(jsonb, uuid) from public, anon, authenticated;

-- how many questions match, without sending any of them (the builder's live count)
create or replace function public.bank_count(p jsonb) returns int
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  if length(coalesce(p->>'q','')) > 80 then raise exception 'bad_id'; end if;
  return (select count(*) from bank_filter(p, uid));
end $$;

-- topic tree as in 0014, plus the test sources with their counts and the marked count
create or replace function public.bank_topics(p_hide boolean default false) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); r jsonb;
begin
  if uid is null then raise exception 'signin'; end if;
  with tq as (select qid from bank_test_qids()),
  q as (
    select b.section, b.domain, b.skill, b.difficulty, b.qtype, p.correct, bm.item_id as sv
    from bank_questions b
    left join bank_practice p on p.user_id = uid and p.qid = b.id
    left join bookmarks bm on bm.user_id = uid and bm.item_type = 'q' and bm.item_id = b.id
    where b.active and (not p_hide or not exists (select 1 from tq where tq.qid = b.id))
  )
  select coalesce(jsonb_agg(jsonb_build_object(
      'section', section, 'domain', domain, 'skill', skill, 'n', n,
      'easy', e, 'medium', m, 'hard', h, 'done', d, 'right', ok, 'saved', sv,
      'mc', mc, 'spr', spr) order by section, domain, skill), '[]'::jsonb)
  into r
  from (
    select section, domain, skill, count(*) n,
      count(*) filter (where difficulty = 'easy') e, count(*) filter (where difficulty = 'medium') m,
      count(*) filter (where difficulty = 'hard') h,
      count(correct) d, count(*) filter (where correct) ok, count(sv) sv,
      count(*) filter (where qtype = 'mc') mc, count(*) filter (where qtype = 'spr') spr
    from q group by section, domain, skill
  ) s;
  return jsonb_build_object('topics', r,
    'inTests', (select count(*) from bank_questions b where b.active and exists (select 1 from bank_test_qids() t where t.qid = b.id)),
    'sources', coalesce((select jsonb_agg(jsonb_build_object('source', s.source, 'section', s.section, 'n', s.n) order by s.source, s.section)
                 from (select source, section, count(*) n from bank_questions where active and source <> ''
                        group by source, section) s), '[]'::jsonb),
    'marked', (select count(*) from bookmarks bm join bank_questions b on b.id = bm.item_id and b.active
                where bm.user_id = uid and bm.item_type = 'qm'));
end $$;

-- a practice set; with "from"/"to" it only draws from that stretch of the numbered list
-- (the matching questions numbered 1..N in a fixed order)
create or replace function public.bank_pick(p jsonb, p_n int) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
        lo int := greatest(coalesce((p->>'from')::int, 1), 1);
        hi int := coalesce((p->>'to')::int, 2147483647);
begin
  if uid is null then raise exception 'signin'; end if;
  return coalesce((select jsonb_agg(id) from (
    select id from (select f.id, f.rnd, row_number() over (order by f.id) rn from bank_filter(p, uid) f) x
     where rn between lo and hi
     order by rnd limit least(greatest(coalesce(p_n, 10), 1), 100)
  ) s), '[]'::jsonb);
end $$;

-- mark or unmark a question for review
create or replace function public.bank_flag(p_id text, p_on boolean) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  if not exists (select 1 from bank_questions where id = p_id and active) then raise exception 'not_found'; end if;
  if coalesce(p_on, false) then
    if (select count(*) from bookmarks where user_id = uid and item_type = 'qm') >= 2000 then raise exception 'limit'; end if;
    insert into bookmarks (user_id, item_type, item_id) values (uid, 'qm', p_id) on conflict do nothing;
  else
    delete from bookmarks where user_id = uid and item_type = 'qm' and item_id = p_id;
  end if;
  return jsonb_build_object('marked', exists (select 1 from bookmarks where user_id = uid and item_type = 'qm' and item_id = p_id));
end $$;

-- the practice page's progress panel: the student's state on each question of a set (up to 100)
create or replace function public.bank_set_status(p_ids jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  if jsonb_typeof(p_ids) <> 'array' or jsonb_array_length(p_ids) > 100 then raise exception 'bad_batch'; end if;
  return coalesce((select jsonb_object_agg(i.id, jsonb_build_object(
      'correct', pr.correct,
      'saved', exists (select 1 from bookmarks bm where bm.user_id = uid and bm.item_type = 'q' and bm.item_id = i.id),
      'marked', exists (select 1 from bookmarks bm where bm.user_id = uid and bm.item_type = 'qm' and bm.item_id = i.id)))
    from (select distinct jsonb_array_elements_text(p_ids) id) i
    join bank_questions b on b.id = i.id and b.active
    left join bank_practice pr on pr.user_id = uid and pr.qid = i.id), '{}'::jsonb);
end $$;

-- bank_question as in 0014, plus whether the student marked it for review
create or replace function public.bank_question(p_id text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); q bank_questions; pr bank_practice;
begin
  if uid is null then raise exception 'signin'; end if;
  select * into q from bank_questions where id = p_id and active;
  if not found then raise exception 'not_found'; end if;
  if bank_locked(uid, p_id) then raise exception 'locked'; end if;
  select * into pr from bank_practice where user_id = uid and qid = p_id;
  return jsonb_build_object('id', q.id, 'qtype', q.qtype, 'section', q.section, 'stimulus', q.stimulus,
    'stem', q.stem, 'choices', q.choices, 'figure', q.figure, 'figure_alt', q.figure_alt,
    'domain', q.domain, 'skill', q.skill, 'difficulty', q.difficulty, 'source', q.source,
    'saved', exists (select 1 from bookmarks bm where bm.user_id = uid and bm.item_type = 'q' and bm.item_id = p_id),
    'marked', exists (select 1 from bookmarks bm where bm.user_id = uid and bm.item_type = 'qm' and bm.item_id = p_id),
    'mine', case when pr.qid is null then null else jsonb_build_object('answer', pr.answer, 'correct', pr.correct, 'tries', pr.tries) end);
end $$;

revoke all on function public.bank_count(jsonb), public.bank_flag(text, boolean), public.bank_set_status(jsonb) from public, anon;
grant execute on function public.bank_count(jsonb) to authenticated;
grant execute on function public.bank_topics(boolean) to authenticated;
grant execute on function public.bank_pick(jsonb, int) to authenticated;
grant execute on function public.bank_flag(text, boolean) to authenticated;
grant execute on function public.bank_set_status(jsonb) to authenticated;
grant execute on function public.bank_question(text) to authenticated;

-- ===== migrations/0016_practice_reports.sql =====
-- 0016: Bluebook-style practice workspace.
--   * A practice set can hold every matching question ("All"), up to 2000.
--   * bank_set_status also returns each question's difficulty, for the question navigator colours.
--   * Students can report a problem with a question (with optional screenshots or a recording);
--     admins see and close the reports.
-- Safe to run more than once.

-- ---------- bigger sets ----------
create or replace function public.bank_pick(p jsonb, p_n int) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
        lo int := greatest(coalesce((p->>'from')::int, 1), 1);
        hi int := coalesce((p->>'to')::int, 2147483647);
begin
  if uid is null then raise exception 'signin'; end if;
  return coalesce((select jsonb_agg(id) from (
    select id from (select f.id, f.rnd, row_number() over (order by f.id) rn from bank_filter(p, uid) f) x
     where rn between lo and hi
     order by rnd limit least(greatest(coalesce(p_n, 10), 1), 2000)
  ) s), '[]'::jsonb);
end $$;

create or replace function public.bank_set_status(p_ids jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  if jsonb_typeof(p_ids) <> 'array' or jsonb_array_length(p_ids) > 2000 then raise exception 'bad_batch'; end if;
  return coalesce((select jsonb_object_agg(i.id, jsonb_build_object(
      'correct', pr.correct,
      'difficulty', b.difficulty,
      'saved', sv.item_id is not null,
      'marked', mk.item_id is not null))
    from (select distinct jsonb_array_elements_text(p_ids) id) i
    join bank_questions b on b.id = i.id and b.active
    left join bank_practice pr on pr.user_id = uid and pr.qid = i.id
    left join bookmarks sv on sv.user_id = uid and sv.item_type = 'q' and sv.item_id = i.id
    left join bookmarks mk on mk.user_id = uid and mk.item_type = 'qm' and mk.item_id = i.id), '{}'::jsonb);
end $$;

-- ---------- question reports ----------
create table if not exists public.bank_reports (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  qid         text not null,
  place       text not null default 'bank' check (place in ('bank', 'mock')),
  num         int,
  title       text not null check (char_length(title) between 1 and 200),
  category    text not null check (category in ('answer', 'typo', 'math', 'figure', 'meta', 'other')),
  details     text not null default '' check (char_length(details) <= 5000),
  files       jsonb not null default '[]'::jsonb,
  status      text not null default 'open' check (status in ('open', 'fixed', 'rejected')),
  note        text,
  created_at  timestamptz not null default now(),
  closed_at   timestamptz,
  closed_by   uuid
);
create index if not exists bank_reports_status on public.bank_reports (status, created_at desc);
create index if not exists bank_reports_user on public.bank_reports (user_id, created_at desc);
alter table public.bank_reports enable row level security;
-- no table policies: students write through bank_report(), admins read through adm_bank_reports()

create or replace function public.bank_report(p_qid text, p_title text, p_category text, p_details text,
                                              p_files jsonb default '[]'::jsonb, p_place text default 'bank', p_num int default null)
returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); rid uuid; f jsonb;
begin
  if uid is null then raise exception 'signin'; end if;
  if not exists (select 1 from bank_questions where id = p_qid) then raise exception 'not_found'; end if;
  if (select count(*) from bank_reports where user_id = uid and created_at > now() - interval '1 day') >= 30 then
    raise exception 'limit';
  end if;
  if char_length(trim(coalesce(p_title, ''))) not between 1 and 200 then raise exception 'bad_title'; end if;
  if char_length(coalesce(p_details, '')) > 5000 then raise exception 'bad_details'; end if;
  if jsonb_typeof(coalesce(p_files, '[]'::jsonb)) <> 'array' or jsonb_array_length(coalesce(p_files, '[]'::jsonb)) > 10 then
    raise exception 'bad_files';
  end if;
  -- attachments must be paths inside the student's own folder of the report bucket
  for f in select * from jsonb_array_elements(coalesce(p_files, '[]'::jsonb)) loop
    if jsonb_typeof(f) <> 'string' or (f #>> '{}') not like uid::text || '/%' or char_length(f #>> '{}') > 300 then
      raise exception 'bad_files';
    end if;
  end loop;
  insert into bank_reports (user_id, qid, place, num, title, category, details, files)
  values (uid, p_qid, case when p_place = 'mock' then 'mock' else 'bank' end, p_num, trim(p_title),
          case when p_category in ('answer','typo','math','figure','meta','other') then p_category else 'other' end,
          coalesce(p_details, ''), coalesce(p_files, '[]'::jsonb))
  returning id into rid;
  return jsonb_build_object('id', rid);
end $$;

create or replace function public.adm_bank_reports(p_status text default 'open', p_limit int default 50, p_offset int default 0)
returns jsonb language plpgsql stable security definer set search_path = public, auth as $$
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor','instructor') then raise exception 'forbidden'; end if;
  return jsonb_build_object(
    'total', (select count(*) from bank_reports where p_status = 'all' or status = p_status),
    'open', (select count(*) from bank_reports where status = 'open'),
    'rows', coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from (
      select r.id, r.qid, r.place, r.num, r.title, r.category, r.details, r.files, r.status, r.note, r.created_at, r.closed_at,
             coalesce(u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'name', split_part(u.email, '@', 1)) who,
             b.section, b.stem
        from bank_reports r
        left join auth.users u on u.id = r.user_id
        left join bank_questions b on b.id = r.qid
       where p_status = 'all' or r.status = p_status
       order by r.created_at desc
       limit least(greatest(coalesce(p_limit, 50), 1), 200) offset greatest(coalesce(p_offset, 0), 0)) x), '[]'::jsonb));
end $$;

create or replace function public.adm_bank_report_set(p_id uuid, p_status text, p_note text default null)
returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor') then raise exception 'forbidden'; end if;
  if p_status not in ('open','fixed','rejected') then raise exception 'bad_status'; end if;
  update bank_reports set status = p_status, note = nullif(trim(coalesce(p_note, '')), ''),
         closed_at = case when p_status = 'open' then null else now() end,
         closed_by = case when p_status = 'open' then null else auth.uid() end
   where id = p_id;
  if not found then raise exception 'not_found'; end if;
  insert into admin_log (actor, action, target, detail)
  values (auth.uid(), 'bank_report_' || p_status, p_id, jsonb_build_object('note', p_note));
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.bank_report(text, text, text, text, jsonb, text, int) from public, anon;
revoke all on function public.adm_bank_reports(text, int, int), public.adm_bank_report_set(uuid, text, text) from public, anon;
grant execute on function public.bank_pick(jsonb, int) to authenticated;
grant execute on function public.bank_set_status(jsonb) to authenticated;
grant execute on function public.bank_report(text, text, text, text, jsonb, text, int) to authenticated;
grant execute on function public.adm_bank_reports(text, int, int) to authenticated;
grant execute on function public.adm_bank_report_set(uuid, text, text) to authenticated;

-- ---------- private storage for report screenshots ----------
-- Students upload into "<their id>/..."; only they and admins can read the files back.
do $$
begin
  if exists (select 1 from information_schema.tables where table_schema = 'storage' and table_name = 'buckets') then
    insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    values ('question-reports', 'question-reports', false, 52428800,
            array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','video/quicktime'])
    on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
                                   allowed_mime_types = excluded.allowed_mime_types;
    execute 'drop policy if exists "question-reports: own upload" on storage.objects';
    execute $p$create policy "question-reports: own upload" on storage.objects for insert to authenticated
      with check (bucket_id = 'question-reports' and (storage.foldername(name))[1] = auth.uid()::text)$p$;
    execute 'drop policy if exists "question-reports: own or admin read" on storage.objects';
    execute $p$create policy "question-reports: own or admin read" on storage.objects for select to authenticated
      using (bucket_id = 'question-reports' and ((storage.foldername(name))[1] = auth.uid()::text
             or coalesce(public.my_admin_role(), '') in ('super','admin','content','editor','instructor')))$p$;
  end if;
end $$;
