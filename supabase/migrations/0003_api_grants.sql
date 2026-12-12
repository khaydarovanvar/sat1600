-- Let the website's signed-in students use these tables through the Data API.
-- Row-level security (0001) still limits every student to their own rows.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.profiles, public.progress_kv, public.attempts, public.mock_results, public.bookmarks to authenticated;
grant select on public.public_profiles to anon, authenticated;
