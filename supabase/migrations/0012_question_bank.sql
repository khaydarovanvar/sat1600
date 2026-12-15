-- 0012: SAT question bank + server-marked adaptive mock tests.
-- Schema and functions only; question content is loaded separately (seed file, not in the repo).
-- Students never read bank tables directly: questions are served without answers through
-- functions, answers are marked on the server, and the adaptive routing and timers live here too.

-- ---------- tables ----------

create table if not exists public.bank_questions (
  id          text primary key,
  exam        text not null default 'sat' check (exam in ('sat')),
  section     text not null check (section in ('rw','math')),
  domain      text not null,
  skill       text not null,
  difficulty  text not null check (difficulty in ('easy','medium','hard')),
  qtype       text not null check (qtype in ('mc','spr')),
  stimulus    text,
  stem        text not null,
  choices     jsonb,            -- mc: array of 4 strings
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
  kind        text not null check (kind in ('full','rw','math')),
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
  result      jsonb,
  created_at  timestamptz not null default now(),
  completed_at timestamptz
);

create index if not exists mock_attempts_user on public.mock_attempts (user_id, created_at desc);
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
          now() + make_interval(mins => (st -> 0 ->> 'minutes')::int))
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
           stage_ends_at = now() + make_interval(mins => (a.stages -> (a.stage + 1) ->> 'minutes')::int)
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
    'completed', a.completed_at,
    'stages', (select jsonb_agg(jsonb_build_object(
        'sec', s ->> 'sec', 'module', (s ->> 'module')::int, 'variant', s ->> 'variant',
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

create or replace function public.adm_bank_upsert(p jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare qid text := coalesce(p ->> 'id', '');
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor') then
    raise exception 'forbidden';
  end if;
  if qid !~ '^[a-z0-9_-]{4,40}$' then raise exception 'bad_id'; end if;
  if (p ->> 'section') not in ('rw','math') then raise exception 'bad_section'; end if;
  if (p ->> 'difficulty') not in ('easy','medium','hard') then raise exception 'bad_difficulty'; end if;
  if (p ->> 'qtype') not in ('mc','spr') then raise exception 'bad_qtype'; end if;
  if coalesce(p ->> 'stem', '') = '' then raise exception 'bad_stem'; end if;
  if (p ->> 'qtype') = 'mc' and (jsonb_array_length(coalesce(p -> 'choices', '[]'::jsonb)) <> 4
       or coalesce((p ->> 'answer')::int, -1) not between 0 and 3) then raise exception 'bad_choices'; end if;
  if (p ->> 'qtype') = 'spr' and jsonb_array_length(coalesce(p -> 'accept', '[]'::jsonb)) = 0 then
    raise exception 'bad_accept';
  end if;
  insert into bank_questions as b
    (id, section, domain, skill, difficulty, qtype, stimulus, stem, choices, answer,
     accept, answer_disp, rationale, figure, figure_alt, source, active)
  values (qid, p ->> 'section', coalesce(p ->> 'domain',''), coalesce(p ->> 'skill',''),
          p ->> 'difficulty', p ->> 'qtype', p ->> 'stimulus', p ->> 'stem',
          p -> 'choices', (p ->> 'answer')::int, p -> 'accept', p ->> 'answer_disp',
          p ->> 'rationale', p ->> 'figure', p ->> 'figure_alt',
          coalesce(p ->> 'source', 'admin'), coalesce((p ->> 'active')::boolean, true))
  on conflict (id) do update set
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
