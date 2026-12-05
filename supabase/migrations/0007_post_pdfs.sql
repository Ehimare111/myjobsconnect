-- PDF attachments on posts (e.g. past questions), released only after a visitor leaves their details.

-- File name shown on the site. The storage path is kept in a separate table visitors can't read.
alter table public.posts add column if not exists pdf_name text check (pdf_name is null or length(pdf_name) <= 120);

create table if not exists public.post_files (
  post_id uuid primary key references public.posts (id) on delete cascade,
  path text not null,
  size_bytes bigint,
  uploaded_at timestamptz not null default now()
);
alter table public.post_files enable row level security;
drop policy if exists "Admins manage post files" on public.post_files;
create policy "Admins manage post files" on public.post_files for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.post_files from anon;
grant select, insert, update, delete on public.post_files to authenticated;

-- People who downloaded a PDF.
create table if not exists public.downloads (
  id bigint generated always as identity primary key,
  post_id uuid references public.posts (id) on delete set null,
  post_title text,
  name text not null,
  email text not null,
  phone text not null,
  created_at timestamptz not null default now()
);
create index if not exists downloads_recent on public.downloads (created_at desc);
alter table public.downloads enable row level security;
drop policy if exists "Admins can read downloads" on public.downloads;
create policy "Admins can read downloads" on public.downloads for select to authenticated using (public.is_admin());
drop policy if exists "Admins can delete downloads" on public.downloads;
create policy "Admins can delete downloads" on public.downloads for delete to authenticated using (public.is_admin());
revoke all on public.downloads from anon;
grant select, delete on public.downloads to authenticated;

-- Saves the visitor's details and returns the file's path. The only way visitors reach a file.
create or replace function public.record_download(p_post uuid, p_name text, p_email text, p_phone text)
returns text language plpgsql security definer set search_path = public as $$
declare v_path text; v_title text;
begin
  if length(trim(coalesce(p_name, ''))) < 2
     or trim(coalesce(p_email, '')) !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
     or length(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g')) not between 7 and 15 then
    raise exception 'invalid details';
  end if;
  select f.path, p.title into v_path, v_title
    from public.post_files f join public.posts p on p.id = f.post_id
    where f.post_id = p_post and p.published;
  if v_path is null then return null; end if;
  insert into public.downloads (post_id, post_title, name, email, phone)
    values (p_post, v_title, left(trim(p_name), 80), left(lower(trim(p_email)), 120), left(trim(p_phone), 20));
  return v_path;
end $$;
revoke all on function public.record_download(uuid, text, text, text) from public;
grant execute on function public.record_download(uuid, text, text, text) to anon, authenticated;

-- Storage for the PDFs: 50 MB per file, PDFs only. Files are fetched by a random path that
-- visitors only get from record_download; nobody but admins can list or upload.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('post-pdfs', 'post-pdfs', true, 52428800, array['application/pdf'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admins upload post PDFs" on storage.objects;
create policy "Admins upload post PDFs" on storage.objects for insert to authenticated with check (bucket_id = 'post-pdfs' and public.is_admin());
drop policy if exists "Admins see post PDFs" on storage.objects;
create policy "Admins see post PDFs" on storage.objects for select to authenticated using (bucket_id = 'post-pdfs' and public.is_admin());
drop policy if exists "Admins delete post PDFs" on storage.objects;
create policy "Admins delete post PDFs" on storage.objects for delete to authenticated using (bucket_id = 'post-pdfs' and public.is_admin());
