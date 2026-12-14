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
