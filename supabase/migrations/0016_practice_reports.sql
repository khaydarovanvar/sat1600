-- 0016: Bluebook-style practice workspace.
--   * A practice set can hold every matching question ("All"), up to 2000.
--   * bank_set_status also returns each question's difficulty, for the question navigator colours.
--   * Students can report a problem with a question (with optional screenshots or a recording);
--     admins see and close the reports.
-- Safe to run more than once.

-- ---------- bigger sets ----------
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
     order by rnd limit least(greatest(coalesce(p_n, 10), 1), 2000)
  ) s), '[]'::jsonb);
end $$;

create or replace function public.bank_set_status(p_ids jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'signin'; end if;
  if jsonb_typeof(p_ids) <> 'array' or jsonb_array_length(p_ids) > 2000 then raise exception 'bad_batch'; end if;
  return coalesce((select jsonb_object_agg(i.id, jsonb_build_object(
      'correct', pr.correct,
      'difficulty', b.difficulty,
      'saved', sv.item_id is not null,
      'marked', mk.item_id is not null))
    from (select distinct jsonb_array_elements_text(p_ids) id) i
    join bank_questions b on b.id = i.id and b.active
    left join bank_practice pr on pr.user_id = uid and pr.qid = i.id
    left join bookmarks sv on sv.user_id = uid and sv.item_type = 'q' and sv.item_id = i.id
    left join bookmarks mk on mk.user_id = uid and mk.item_type = 'qm' and mk.item_id = i.id), '{}'::jsonb);
end $$;

-- ---------- question reports ----------
create table if not exists public.bank_reports (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  qid         text not null,
  place       text not null default 'bank' check (place in ('bank', 'mock')),
  num         int,
  title       text not null check (char_length(title) between 1 and 200),
  category    text not null check (category in ('answer', 'typo', 'math', 'figure', 'meta', 'other')),
  details     text not null default '' check (char_length(details) <= 5000),
  files       jsonb not null default '[]'::jsonb,
  status      text not null default 'open' check (status in ('open', 'fixed', 'rejected')),
  note        text,
  created_at  timestamptz not null default now(),
  closed_at   timestamptz,
  closed_by   uuid
);
create index if not exists bank_reports_status on public.bank_reports (status, created_at desc);
create index if not exists bank_reports_user on public.bank_reports (user_id, created_at desc);
alter table public.bank_reports enable row level security;
-- no table policies: students write through bank_report(), admins read through adm_bank_reports()

create or replace function public.bank_report(p_qid text, p_title text, p_category text, p_details text,
                                              p_files jsonb default '[]'::jsonb, p_place text default 'bank', p_num int default null)
returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); rid uuid; f jsonb;
begin
  if uid is null then raise exception 'signin'; end if;
  if not exists (select 1 from bank_questions where id = p_qid) then raise exception 'not_found'; end if;
  if (select count(*) from bank_reports where user_id = uid and created_at > now() - interval '1 day') >= 30 then
    raise exception 'limit';
  end if;
  if char_length(trim(coalesce(p_title, ''))) not between 1 and 200 then raise exception 'bad_title'; end if;
  if char_length(coalesce(p_details, '')) > 5000 then raise exception 'bad_details'; end if;
  if jsonb_typeof(coalesce(p_files, '[]'::jsonb)) <> 'array' or jsonb_array_length(coalesce(p_files, '[]'::jsonb)) > 10 then
    raise exception 'bad_files';
  end if;
  -- attachments must be paths inside the student's own folder of the report bucket
  for f in select * from jsonb_array_elements(coalesce(p_files, '[]'::jsonb)) loop
    if jsonb_typeof(f) <> 'string' or (f #>> '{}') not like uid::text || '/%' or char_length(f #>> '{}') > 300 then
      raise exception 'bad_files';
    end if;
  end loop;
  insert into bank_reports (user_id, qid, place, num, title, category, details, files)
  values (uid, p_qid, case when p_place = 'mock' then 'mock' else 'bank' end, p_num, trim(p_title),
          case when p_category in ('answer','typo','math','figure','meta','other') then p_category else 'other' end,
          coalesce(p_details, ''), coalesce(p_files, '[]'::jsonb))
  returning id into rid;
  return jsonb_build_object('id', rid);
end $$;

create or replace function public.adm_bank_reports(p_status text default 'open', p_limit int default 50, p_offset int default 0)
returns jsonb language plpgsql stable security definer set search_path = public, auth as $$
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor','instructor') then raise exception 'forbidden'; end if;
  return jsonb_build_object(
    'total', (select count(*) from bank_reports where p_status = 'all' or status = p_status),
    'open', (select count(*) from bank_reports where status = 'open'),
    'rows', coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from (
      select r.id, r.qid, r.place, r.num, r.title, r.category, r.details, r.files, r.status, r.note, r.created_at, r.closed_at,
             coalesce(u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'name', split_part(u.email, '@', 1)) who,
             b.section, b.stem
        from bank_reports r
        left join auth.users u on u.id = r.user_id
        left join bank_questions b on b.id = r.qid
       where p_status = 'all' or r.status = p_status
       order by r.created_at desc
       limit least(greatest(coalesce(p_limit, 50), 1), 200) offset greatest(coalesce(p_offset, 0), 0)) x), '[]'::jsonb));
end $$;

create or replace function public.adm_bank_report_set(p_id uuid, p_status text, p_note text default null)
returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if coalesce(public.my_admin_role(), '') not in ('super','admin','content','editor') then raise exception 'forbidden'; end if;
  if p_status not in ('open','fixed','rejected') then raise exception 'bad_status'; end if;
  update bank_reports set status = p_status, note = nullif(trim(coalesce(p_note, '')), ''),
         closed_at = case when p_status = 'open' then null else now() end,
         closed_by = case when p_status = 'open' then null else auth.uid() end
   where id = p_id;
  if not found then raise exception 'not_found'; end if;
  insert into admin_log (actor, action, target, detail)
  values (auth.uid(), 'bank_report_' || p_status, p_id, jsonb_build_object('note', p_note));
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.bank_report(text, text, text, text, jsonb, text, int) from public, anon;
revoke all on function public.adm_bank_reports(text, int, int), public.adm_bank_report_set(uuid, text, text) from public, anon;
grant execute on function public.bank_pick(jsonb, int) to authenticated;
grant execute on function public.bank_set_status(jsonb) to authenticated;
grant execute on function public.bank_report(text, text, text, text, jsonb, text, int) to authenticated;
grant execute on function public.adm_bank_reports(text, int, int) to authenticated;
grant execute on function public.adm_bank_report_set(uuid, text, text) to authenticated;

-- ---------- private storage for report screenshots ----------
-- Students upload into "<their id>/..."; only they and admins can read the files back.
do $$
begin
  if exists (select 1 from information_schema.tables where table_schema = 'storage' and table_name = 'buckets') then
    insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    values ('question-reports', 'question-reports', false, 52428800,
            array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','video/quicktime'])
    on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
                                   allowed_mime_types = excluded.allowed_mime_types;
    execute 'drop policy if exists "question-reports: own upload" on storage.objects';
    execute $p$create policy "question-reports: own upload" on storage.objects for insert to authenticated
      with check (bucket_id = 'question-reports' and (storage.foldername(name))[1] = auth.uid()::text)$p$;
    execute 'drop policy if exists "question-reports: own or admin read" on storage.objects';
    execute $p$create policy "question-reports: own or admin read" on storage.objects for select to authenticated
      using (bucket_id = 'question-reports' and ((storage.foldername(name))[1] = auth.uid()::text
             or coalesce(public.my_admin_role(), '') in ('super','admin','content','editor','instructor')))$p$;
  end if;
end $$;
