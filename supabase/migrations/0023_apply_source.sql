-- Record where each applicant came from (google, x, facebook, direct, ...), so the admin page
-- can show Apply clicks and CV applications by source. Rows from before this change have no source.
alter table public.talent_applies add column if not exists source text check (source is null or length(source) <= 40);
alter table public.applications add column if not exists source text check (source is null or length(source) <= 40);

-- Same as the 0016 version, plus the visitor's source on the Apply click.
create or replace function public.join_talent(p_name text, p_email text, p_phone text, p_profession text, p_job text, p_job_id uuid, p_state text, p_source text)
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
  insert into public.talent_applies (talent_id, job, job_id, source)
    values (v_id, left(p_job, 160), (select id from public.jobs where id = p_job_id),
            nullif(left(lower(trim(coalesce(p_source, ''))), 40), ''));
end $$;
revoke all on function public.join_talent(text, text, text, text, text, uuid, text, text) from public;
grant execute on function public.join_talent(text, text, text, text, text, uuid, text, text) to anon, authenticated;

-- Admin page: Apply clicks and CV applications per source (null = recorded before tracking began).
create or replace function public.admin_applies_by_source()
returns table (source text, clicks bigint, applications bigint)
language sql stable security definer set search_path = public as $$
  select s.source, coalesce(c.n, 0), coalesce(a.n, 0)
  from (select source from public.talent_applies union select source from public.applications) s
  left join (select source, count(*) n from public.talent_applies group by source) c on c.source is not distinct from s.source
  left join (select source, count(*) n from public.applications group by source) a on a.source is not distinct from s.source
  where public.is_admin()
  order by 2 desc, 3 desc;
$$;
revoke all on function public.admin_applies_by_source() from public;
grant execute on function public.admin_applies_by_source() to authenticated;
