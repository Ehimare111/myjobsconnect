-- myjobsconnect: initial schema
-- Run this once in the Supabase dashboard: SQL Editor > New query > paste > Run.

create extension if not exists pgcrypto;

-- Jobs --------------------------------------------------------------------
create table public.jobs (
  id            uuid primary key default gen_random_uuid(),
  employer_id   uuid not null references auth.users(id) on delete cascade,
  title         text not null check (char_length(title) between 3 and 90),
  company       text not null check (char_length(company) between 2 and 70),
  contact_email text not null check (contact_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  industry      text not null,
  city          text not null,
  job_type      text not null default 'Full-time',
  level         text not null default 'Mid level',
  salary_min    integer check (salary_min is null or salary_min >= 0),
  salary_max    integer check (salary_max is null or salary_max >= 0),
  description   text not null check (char_length(description) between 30 and 5000),
  requirements  text[] not null default '{}',
  status        text not null default 'live' check (status in ('live','closed','hidden')),
  created_at    timestamptz not null default now(),
  expires_at    timestamptz not null default now() + interval '30 days',
  constraint salary_order check (salary_min is null or salary_max is null or salary_min <= salary_max)
);

create index jobs_live_idx on public.jobs (created_at desc) where status = 'live';
create index jobs_employer_idx on public.jobs (employer_id);

alter table public.jobs enable row level security;

-- Anyone can read live, unexpired jobs; employers can always read their own.
create policy "read live jobs" on public.jobs for select
  using ((status = 'live' and expires_at > now()) or employer_id = (select auth.uid()));

-- Signed-in users post jobs as themselves, and only as live (admins hide jobs).
create policy "post own jobs" on public.jobs for insert to authenticated
  with check (employer_id = (select auth.uid()) and status = 'live');

create policy "update own jobs" on public.jobs for update to authenticated
  using (employer_id = (select auth.uid()) and status <> 'hidden')
  with check (employer_id = (select auth.uid()) and status in ('live','closed'));

create policy "delete own jobs" on public.jobs for delete to authenticated
  using (employer_id = (select auth.uid()));

-- Spam guard: at most 10 new jobs per employer per day.
create or replace function public.limit_job_posts() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.jobs
      where employer_id = new.employer_id and created_at > now() - interval '1 day') >= 10 then
    raise exception 'Daily posting limit reached';
  end if;
  return new;
end $$;

revoke execute on function public.limit_job_posts() from public, anon, authenticated;

create trigger jobs_rate_limit before insert on public.jobs
  for each row execute function public.limit_job_posts();

-- Applications ------------------------------------------------------------
create table public.applications (
  id         uuid primary key default gen_random_uuid(),
  job_id     uuid not null references public.jobs(id) on delete cascade,
  name       text not null check (char_length(name) between 2 and 80),
  email      text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone      text check (phone is null or char_length(phone) <= 20),
  note       text check (note is null or char_length(note) <= 2000),
  cv_path    text not null,
  created_at timestamptz not null default now()
);

create index applications_job_idx on public.applications (job_id, created_at desc);

alter table public.applications enable row level security;

-- Anyone can apply to a live job.
create policy "apply to live jobs" on public.applications for insert to anon, authenticated
  with check (exists (select 1 from public.jobs j
                      where j.id = job_id and j.status = 'live' and j.expires_at > now()));

-- Only the employer who posted the job sees its applications.
create policy "employer reads applications" on public.applications for select to authenticated
  using (exists (select 1 from public.jobs j where j.id = job_id and j.employer_id = (select auth.uid())));

-- CV storage --------------------------------------------------------------
-- Private bucket; files are stored as <job_id>/<random>.<ext>
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cvs', 'cvs', false, 5242880,
        array['application/pdf','application/msword',
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do nothing;

create policy "upload cv to live job" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'cvs' and exists (
    select 1 from public.jobs j
    where j.id::text = (storage.foldername(name))[1] and j.status = 'live' and j.expires_at > now()));

create policy "employer reads cvs" on storage.objects for select to authenticated
  using (bucket_id = 'cvs' and exists (
    select 1 from public.jobs j
    where j.id::text = (storage.foldername(name))[1] and j.employer_id = (select auth.uid())));
