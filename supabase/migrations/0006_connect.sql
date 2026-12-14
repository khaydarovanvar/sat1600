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
