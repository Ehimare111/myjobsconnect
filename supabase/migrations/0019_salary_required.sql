-- Every new job must show its monthly salary in naira (at least ₦10,000).
-- A trigger rather than a check constraint: it runs on insert, and on update only when the
-- salary itself changes, so older jobs posted without a salary keep working (closing, editing status).
create or replace function public.jobs_require_salary() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.salary_min is null or new.salary_min < 10000 or (new.salary_max is not null and new.salary_max < new.salary_min) then
    raise exception 'A monthly salary of at least 10,000 naira is required' using errcode = '23514';
  end if;
  return new;
end $$;

drop trigger if exists jobs_require_salary on public.jobs;
create trigger jobs_require_salary
  before insert or update of salary_min, salary_max on public.jobs
  for each row execute function public.jobs_require_salary();
