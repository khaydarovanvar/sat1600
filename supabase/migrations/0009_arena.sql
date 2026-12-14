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
