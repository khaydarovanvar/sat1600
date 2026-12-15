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
