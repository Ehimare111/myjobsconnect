-- Applicants list: keep every Apply, not just the latest one.
-- Each time someone fills in the "Before you apply" form, their details are updated
-- and the job they applied for is added to their history.
create table if not exists public.talent_applies (
  id bigint generated always as identity primary key,
  talent_id bigint not null references public.talent (id) on delete cascade,
  job text,
  created_at timestamptz not null default now()
);
create index if not exists talent_applies_by_person on public.talent_applies (talent_id, created_at desc);
alter table public.talent_applies enable row level security;
drop policy if exists "Admins can read talent applies" on public.talent_applies;
create policy "Admins can read talent applies" on public.talent_applies for select to authenticated using (public.is_admin());
revoke all on public.talent_applies from anon;
grant select on public.talent_applies to authenticated;

-- Past clicks recorded before this change become the first history entries.
insert into public.talent_applies (talent_id, job, created_at)
select t.id, t.first_job, t.created_at from public.talent t
where not exists (select 1 from public.talent_applies a where a.talent_id = t.id)
union all
select t.id, t.last_job, t.updated_at from public.talent t
where t.clicks > 1 and not exists (select 1 from public.talent_applies a where a.talent_id = t.id);

create or replace function public.join_talent(p_name text, p_email text, p_phone text, p_profession text, p_job text)
returns void language plpgsql security definer set search_path = public as $$
declare v_id bigint;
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
        last_job = excluded.last_job, clicks = public.talent.clicks + 1, updated_at = now()
  returning id into v_id;
  insert into public.talent_applies (talent_id, job) values (v_id, left(p_job, 160));
end $$;
revoke all on function public.join_talent(text, text, text, text, text) from public;
grant execute on function public.join_talent(text, text, text, text, text) to anon, authenticated;
