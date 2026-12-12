-- AI tutor: a daily message allowance per student, so one account can't run up the AI bill.
-- The edge function "ai-tutor" calls ai_tutor_take() with the student's own sign-in before every AI reply.

create table if not exists public.ai_usage (
  user_id  uuid not null references auth.users (id) on delete cascade,
  day      date not null default (now() at time zone 'utc')::date,
  messages int  not null default 0 check (messages >= 0),
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;
drop policy if exists "ai_usage: read own" on public.ai_usage;
create policy "ai_usage: read own" on public.ai_usage for select to authenticated using (user_id = auth.uid());
-- No insert/update policy: the count only changes through ai_tutor_take().

-- Counts one AI message for the caller. Returns how many are left today, or -1 when the allowance is used up.
create or replace function public.ai_tutor_take(p_limit int default 40) returns int
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  today date := (now() at time zone 'utc')::date;
  n int;
begin
  if me is null then raise exception 'not signed in' using errcode = '28000'; end if;
  p_limit := greatest(1, least(coalesce(p_limit, 40), 500));
  insert into public.ai_usage (user_id, day, messages) values (me, today, 1)
  on conflict (user_id, day) do update set messages = ai_usage.messages + 1
    where ai_usage.messages < p_limit
  returning messages into n;
  if n is null then return -1; end if;
  return p_limit - n;
end $$;

revoke all on function public.ai_tutor_take(int) from public, anon;
grant execute on function public.ai_tutor_take(int) to authenticated;
grant select on public.ai_usage to authenticated;
