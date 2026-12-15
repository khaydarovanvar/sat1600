/* 0014 — Question Bank builder.
   Adds to the existing bank (0012, 0013) without duplicating it:
     - bank_filter accepts several domains and skills at once, a question type,
       and the statuses "done" and "saved";
     - bank_topics also counts the student's saved questions per skill, so every
       chip count on the builder comes from one query;
     - bank_save toggles a saved question, reusing the bookmarks table from 0001;
     - bank_pick may build a set of up to 100 questions.
   Safe to run more than once. */

-- Saved questions live in the bookmarks table that already exists (item_type 'q').
create index if not exists bookmarks_user_type on public.bookmarks (user_id, item_type);

-- Which questions match the builder's selection. Single domain/skill still work,
-- so anything calling the old shape keeps working.
create or replace function public.bank_filter(p jsonb, p_uid uuid) returns table (id text, rnd double precision)
language sql stable as $$
  select b.id, random()
  from public.bank_questions b
  left join public.bank_practice pr on pr.user_id = p_uid and pr.qid = b.id
  left join public.bookmarks bm on bm.user_id = p_uid and bm.item_type = 'q' and bm.item_id = b.id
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

-- Topic tree with the counts the builder shows: how many questions, how many of
-- each difficulty, how many the student has answered, got right, and saved.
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
    'inTests', (select count(*) from bank_questions b where b.active and exists (select 1 from bank_test_qids() t where t.qid = b.id)));
end $$;

-- Save or unsave one bank question. Returns whether it is saved now.
create or replace function public.bank_save(p_id text, p_on boolean) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  if not exists (select 1 from bank_questions where id = p_id and active) then raise exception 'not_found'; end if;
  if coalesce(p_on, false) then
    insert into bookmarks (user_id, item_type, item_id) values (uid, 'q', p_id) on conflict do nothing;
  else
    delete from bookmarks where user_id = uid and item_type = 'q' and item_id = p_id;
  end if;
  return jsonb_build_object('saved', exists (select 1 from bookmarks where user_id = uid and item_type = 'q' and item_id = p_id));
end $$;

-- A practice set of up to 100 questions, never repeating one inside a set.
create or replace function public.bank_pick(p jsonb, p_n int) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  return coalesce((select jsonb_agg(id) from (
    select id from bank_filter(p, uid) order by rnd limit least(greatest(coalesce(p_n, 10), 1), 100)
  ) s), '[]'::jsonb);
end $$;

revoke all on function public.bank_save(text, boolean) from public, anon;
grant execute on function public.bank_save(text, boolean) to authenticated;

-- bank_question and bank_browse also report whether the student saved the question,
-- so the practice page can show a filled bookmark without a second request.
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
    'saved', exists (select 1 from bookmarks bm where bm.user_id = uid and bm.item_type = 'q' and bm.item_id = p_id),
    'mine', case when pr.qid is null then null else jsonb_build_object('answer', pr.answer, 'correct', pr.correct, 'tries', pr.tries) end);
end $$;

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
             'saved', bm.item_id is not null,
             'status', case when pr.qid is null then 'new' when pr.correct then 'right' else 'wrong' end) x,
           row_number() over (order by b.section, b.domain, b.skill,
             case b.difficulty when 'easy' then 1 when 'medium' then 2 when 'hard' then 3 else 4 end, b.id) ord
    from bank_filter(p, uid) f
    join bank_questions b on b.id = f.id
    left join bank_practice pr on pr.user_id = uid and pr.qid = b.id
    left join bookmarks bm on bm.user_id = uid and bm.item_type = 'q' and bm.item_id = b.id
    order by ord limit lim offset off
  ) s;
  return jsonb_build_object('total', tot, 'rows', rows);
end $$;
