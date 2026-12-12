-- Guard rails for synced progress: tidy key names and a size cap per value (about 2 MB),
-- so one account can't fill the database by accident or on purpose.
alter table public.progress_kv
  drop constraint if exists progress_kv_key_format,
  add constraint progress_kv_key_format check (key ~ '^[a-z][a-z0-9_]{0,31}$'),
  drop constraint if exists progress_kv_value_size,
  add constraint progress_kv_value_size check (pg_column_size(value) <= 2000000);

-- Google and Apple send the name as "full_name" or "name".
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''), 60))
  on conflict (id) do nothing;
  return new;
end $$;
