-- Featured jobs: an admin can pin a job to the top of the lists until a date.
alter table public.jobs add column if not exists featured_until timestamptz;
create index if not exists jobs_featured_until_idx on public.jobs (featured_until) where featured_until is not null;

-- Only admins may set or change featured_until; employers' own edits keep the old value.
create or replace function public.jobs_guard_featured()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  -- Signed-in non-admins (employers) can't touch it. The SQL editor and server jobs aren't limited.
  if auth.uid() is not null and not coalesce(public.is_admin(), false) then
    if tg_op = 'INSERT' then
      new.featured_until := null;
    else
      new.featured_until := old.featured_until;
    end if;
  end if;
  return new;
end $$;

drop trigger if exists jobs_guard_featured on public.jobs;
create trigger jobs_guard_featured before insert or update on public.jobs
  for each row execute function public.jobs_guard_featured();
