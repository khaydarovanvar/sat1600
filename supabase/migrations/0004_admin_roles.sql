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
