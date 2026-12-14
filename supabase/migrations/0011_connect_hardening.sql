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
