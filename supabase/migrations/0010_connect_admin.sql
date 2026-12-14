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
