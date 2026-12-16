-- 0017: Learning Center lesson videos (admin overrides) and real SAT examples from the question bank.
-- Safe to run more than once.

-- 1. Lesson videos. The app ships with a default YouTube video per lesson; a row here replaces it
--    for one language. Everyone can read; admins write through lc_video_set.
create table if not exists public.lc_videos (
  lesson_id  text not null check (lesson_id ~ '^[a-z][0-9]-l[0-9]{1,2}$'),
  lang       text not null check (lang in ('en','ru','uz')),
  youtube_id text not null check (youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  title      text not null default '' check (length(title) <= 200),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null,
  primary key (lesson_id, lang)
);
alter table public.lc_videos enable row level security;
drop policy if exists "lc_videos: everyone reads" on public.lc_videos;
create policy "lc_videos: everyone reads" on public.lc_videos for select to anon, authenticated using (true);
grant select on public.lc_videos to anon, authenticated;

-- Set (or, with an empty id, remove) a lesson's video for one language.
create or replace function public.lc_video_set(p_lesson text, p_lang text, p_yt text, p_title text default '')
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  if coalesce(public.my_admin_role(), '') not in ('super','admin','instructor','content','editor') then raise exception 'forbidden'; end if;
  if p_lesson !~ '^[a-z][0-9]-l[0-9]{1,2}$' or p_lang not in ('en','ru','uz') then raise exception 'bad_id'; end if;
  if coalesce(p_yt, '') = '' then
    delete from lc_videos where lesson_id = p_lesson and lang = p_lang;
  else
    if p_yt !~ '^[A-Za-z0-9_-]{11}$' then raise exception 'bad_id'; end if;
    insert into lc_videos (lesson_id, lang, youtube_id, title, updated_at, updated_by)
    values (p_lesson, p_lang, p_yt, left(coalesce(p_title, ''), 200), now(), uid)
    on conflict (lesson_id, lang) do update set youtube_id = excluded.youtube_id, title = excluded.title, updated_at = now(), updated_by = uid;
  end if;
  insert into admin_log (actor, action, target, detail)
  values (uid, 'lc_video_set', null, jsonb_build_object('lesson', p_lesson, 'lang', p_lang, 'yt', coalesce(p_yt, '')));
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.lc_video_set(text, text, text, text) from public, anon;
grant execute on function public.lc_video_set(text, text, text, text) to authenticated;

-- 2. Real SAT examples for a lesson: a fixed handful of bank questions from the lesson's skill, with the answer.
--    Questions used in any mock test are never shown here, so tests are not spoiled.
--    The set is fixed per lesson (ordered by a hash of id + lesson), one per difficulty where possible.
create or replace function public.lc_examples(p_skill text, p_lesson text, p_n int default 3)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); n int := least(greatest(coalesce(p_n, 3), 1), 4); res jsonb;
begin
  if uid is null then raise exception 'signin'; end if;
  if p_lesson !~ '^[a-z][0-9]-l[0-9]{1,2}$' then raise exception 'bad_id'; end if;
  with pool as (
    select q.*, row_number() over (partition by coalesce(q.difficulty, 'x') order by md5(q.id || p_lesson)) as r
    from bank_questions q
    where q.active and q.skill = p_skill
      and not exists (select 1 from bank_modules m where m.qids ? q.id)
  ), picked as (
    select * from pool
    order by r, case difficulty when 'easy' then 1 when 'medium' then 2 when 'hard' then 3 else 4 end
    limit n
  )
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', id, 'qtype', qtype, 'section', section, 'stimulus', stimulus, 'stem', stem, 'choices', choices,
      'figure', figure, 'figure_alt', figure_alt, 'difficulty', difficulty,
      'answer', answer, 'answerDisp', answer_disp, 'accept', accept, 'rationale', rationale)
    order by case difficulty when 'easy' then 1 when 'medium' then 2 when 'hard' then 3 else 4 end), '[]'::jsonb)
  into res from picked;
  return res;
end $$;
revoke all on function public.lc_examples(text, text, int) from public, anon;
grant execute on function public.lc_examples(text, text, int) to authenticated;
