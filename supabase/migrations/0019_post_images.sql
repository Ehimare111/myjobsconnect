-- Pictures inside blog posts. Public bucket so visitors and Google can load them;
-- only admins can upload, replace or delete. Images only, up to 5 MB each.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('post-images', 'post-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admins upload post images" on storage.objects;
create policy "Admins upload post images" on storage.objects for insert to authenticated with check (bucket_id = 'post-images' and public.is_admin());
drop policy if exists "Admins see post images" on storage.objects;
create policy "Admins see post images" on storage.objects for select to authenticated using (bucket_id = 'post-images' and public.is_admin());
drop policy if exists "Admins delete post images" on storage.objects;
create policy "Admins delete post images" on storage.objects for delete to authenticated using (bucket_id = 'post-images' and public.is_admin());
