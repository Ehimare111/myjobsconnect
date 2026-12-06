-- Count Apply clicks per job, including jobs where people apply on the employer's own website
-- (those never create an application on myjobsconnect).
alter table public.talent_applies add column if not exists job_id uuid references public.jobs (id) on delete set null;
create index if not exists talent_applies_job on public.talent_applies (job_id);

-- Link past clicks to their jobs. The saved job text is the page title: "Title at Company, City | myjobsconnect".
update public.talent_applies a set job_id = j.id
from public.jobs j
where a.job_id is null and a.job like j.title || ' at ' || j.company || ',%';

create or replace function public.join_talent(p_name text, p_email text, p_phone text, p_profession text, p_job text, p_job_id uuid)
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
  insert into public.talent_applies (talent_id, job, job_id)
    values (v_id, left(p_job, 160), (select id from public.jobs where id = p_job_id));
end $$;
revoke all on function public.join_talent(text, text, text, text, text, uuid) from public;
grant execute on function public.join_talent(text, text, text, text, text, uuid) to anon, authenticated;
