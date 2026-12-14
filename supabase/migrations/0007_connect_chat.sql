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
