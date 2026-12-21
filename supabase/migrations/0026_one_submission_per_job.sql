-- One submission per person per job.
-- A person counts as the same if the email matches (any case) or the phone number matches
-- (last 10 digits, so 0803... and +234803... are the same number).

create or replace function public.same_phone(a text, b text)
returns boolean language sql immutable as $$
  select length(regexp_replace(coalesce(a, ''), '\D', '', 'g')) >= 7
     and right(regexp_replace(coalesce(a, ''), '\D', '', 'g'), 10) = right(regexp_replace(coalesce(b, ''), '\D', '', 'g'), 10);
$$;

-- Data submissions (the details form shown when someone clicks Apply): a repeat for the same job
-- is skipped quietly, so the person still carries on to the job, but no second row is saved.
-- Their talent details are still updated by join_talent.
create or replace function public.skip_repeat_talent_apply()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.job_id is not null then
    if exists (select 1 from public.talent_applies a
               join public.talent t on t.id = a.talent_id
               join public.talent me on me.id = new.talent_id
               where a.job_id = new.job_id
                 and (a.talent_id = new.talent_id or lower(t.email) = lower(me.email) or public.same_phone(t.phone, me.phone))) then
      return null;
    end if;
  elsif exists (select 1 from public.talent_applies a where a.talent_id = new.talent_id and a.job_id is null and a.job = new.job) then
    return null;
  end if;
  return new;
end $$;
revoke execute on function public.skip_repeat_talent_apply() from public, anon, authenticated;

drop trigger if exists talent_applies_once_per_job on public.talent_applies;
create trigger talent_applies_once_per_job before insert on public.talent_applies
  for each row execute function public.skip_repeat_talent_apply();

-- CV applications: has this person already applied for this job? The apply form checks this
-- before uploading the CV, so it can tell them straight away.
create or replace function public.has_applied(p_job uuid, p_email text, p_phone text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.applications a
                 where a.job_id = p_job
                   and (lower(a.email) = lower(trim(coalesce(p_email, ''))) or public.same_phone(a.phone, p_phone)));
$$;
revoke all on function public.has_applied(uuid, text, text) from public;
grant execute on function public.has_applied(uuid, text, text) to anon, authenticated;

-- Backstop for anything that inserts directly: refuse a second application with error 23505.
create or replace function public.refuse_repeat_application()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.has_applied(new.job_id, new.email, new.phone) then
    raise exception 'already applied for this job' using errcode = '23505';
  end if;
  return new;
end $$;
revoke execute on function public.refuse_repeat_application() from public, anon, authenticated;

drop trigger if exists applications_once_per_job on public.applications;
create trigger applications_once_per_job before insert on public.applications
  for each row execute function public.refuse_repeat_application();
