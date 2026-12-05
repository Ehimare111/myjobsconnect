-- Optional employer application page. After applying on myjobsconnect, applicants are sent here.
alter table public.jobs add column if not exists apply_url text
  check (apply_url is null or (apply_url ~* '^https?://[^\s]+$' and length(apply_url) <= 500));
