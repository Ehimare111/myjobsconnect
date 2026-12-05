-- AI CV tailor: a small usage log so one person (by hashed IP) and the whole site
-- stay under a daily limit. Nothing about the CV itself is stored.
create table if not exists public.tailor_uses (
  id bigint generated always as identity primary key,
  who text not null,
  job_id uuid,
  created_at timestamptz not null default now()
);
create index if not exists tailor_uses_who_time on public.tailor_uses (who, created_at);
create index if not exists tailor_uses_time on public.tailor_uses (created_at);
alter table public.tailor_uses enable row level security;
-- Visitors can't read or write the table directly, only through use_tailor().
drop policy if exists "Admins see tailor uses" on public.tailor_uses;
create policy "Admins see tailor uses" on public.tailor_uses for select to authenticated using (public.is_admin());

-- Limits: 5 per person and 400 for the whole site in any 24 hours.
-- Returns 'ok' and records a use, or 'person' / 'site' when a daily limit is reached.
create or replace function public.use_tailor(p_who text, p_job uuid)
returns text language plpgsql security definer set search_path = public as $$
begin
  if length(coalesce(p_who, '')) < 8 then raise exception 'invalid'; end if;
  if (select count(*) from public.tailor_uses where who = p_who and created_at > now() - interval '24 hours') >= 5 then
    return 'person';
  end if;
  if (select count(*) from public.tailor_uses where created_at > now() - interval '24 hours') >= 400 then
    return 'site';
  end if;
  insert into public.tailor_uses (who, job_id) values (left(p_who, 80), p_job);
  return 'ok';
end $$;
revoke all on function public.use_tailor(text, uuid) from public;
grant execute on function public.use_tailor(text, uuid) to anon, authenticated;
