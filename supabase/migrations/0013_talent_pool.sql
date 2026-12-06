-- Talent pool: job seekers leave their details the first time they click Apply on any job
-- (your own jobs or partner/API jobs). One row per email; a repeat visit updates the details.
create table if not exists public.talent (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  phone text not null,
  profession text not null,
  first_job text,
  last_job text,
  clicks int not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists talent_email on public.talent (lower(email));
create index if not exists talent_recent on public.talent (updated_at desc);
alter table public.talent enable row level security;
drop policy if exists "Admins can read talent" on public.talent;
create policy "Admins can read talent" on public.talent for select to authenticated using (public.is_admin());
drop policy if exists "Admins can delete talent" on public.talent;
create policy "Admins can delete talent" on public.talent for delete to authenticated using (public.is_admin());
revoke all on public.talent from anon;
grant select, delete on public.talent to authenticated;

-- The only way visitors can write to the table.
create or replace function public.join_talent(p_name text, p_email text, p_phone text, p_profession text, p_job text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if length(trim(coalesce(p_name, ''))) < 2
     or trim(coalesce(p_email, '')) !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
     or length(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g')) < 7
     or length(trim(coalesce(p_profession, ''))) < 2 then
    raise exception 'invalid';
  end if;
  insert into public.talent (name, email, phone, profession, first_job, last_job)
    values (left(trim(p_name), 80), left(lower(trim(p_email)), 120), left(trim(p_phone), 20),
            left(trim(p_profession), 80), left(p_job, 160), left(p_job, 160))
  on conflict (lower(email)) do update
    set name = excluded.name, phone = excluded.phone, profession = excluded.profession,
        last_job = excluded.last_job, clicks = public.talent.clicks + 1, updated_at = now();
end $$;
revoke all on function public.join_talent(text, text, text, text, text) from public;
grant execute on function public.join_talent(text, text, text, text, text) to anon, authenticated;
