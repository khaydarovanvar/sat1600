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
