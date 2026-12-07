-- Save each job seeker's state of residence with their details.
alter table public.talent add column if not exists state text;

create or replace function public.join_talent(p_name text, p_email text, p_phone text, p_profession text, p_job text, p_job_id uuid, p_state text)
returns void language plpgsql security definer set search_path = public as $$
declare v_id bigint;
begin
  if length(trim(coalesce(p_name, ''))) < 2
     or trim(coalesce(p_email, '')) !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
     or length(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g')) < 7
     or length(trim(coalesce(p_profession, ''))) < 2 then
    raise exception 'invalid';
  end if;
  insert into public.talent (name, email, phone, profession, state, first_job, last_job)
    values (left(trim(p_name), 80), left(lower(trim(p_email)), 120), left(trim(p_phone), 20),
            left(trim(p_profession), 80), nullif(left(trim(coalesce(p_state, '')), 40), ''), left(p_job, 160), left(p_job, 160))
  on conflict (lower(email)) do update
    set name = excluded.name, phone = excluded.phone, profession = excluded.profession,
        state = coalesce(excluded.state, public.talent.state),
        last_job = excluded.last_job, clicks = public.talent.clicks + 1, updated_at = now()
  returning id into v_id;
  insert into public.talent_applies (talent_id, job, job_id)
    values (v_id, left(p_job, 160), (select id from public.jobs where id = p_job_id));
end $$;
revoke all on function public.join_talent(text, text, text, text, text, uuid, text) from public;
grant execute on function public.join_talent(text, text, text, text, text, uuid, text) to anon, authenticated;
