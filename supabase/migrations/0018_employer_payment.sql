-- Employers (other admins included) must be approved, after paying the posting fee, before they can post jobs.
-- Only the site owner's account is exempt.
create table if not exists public.employer_approvals (
  user_id uuid primary key references auth.users (id) on delete cascade,
  approved_at timestamptz not null default now(),
  approved_by uuid references auth.users (id) on delete set null
);
alter table public.employer_approvals enable row level security;
drop policy if exists "read own approval" on public.employer_approvals;
create policy "read own approval" on public.employer_approvals for select
  using (user_id = (select auth.uid()) or (select public.is_admin()));

create or replace function public.is_approved_employer() returns boolean
language sql stable security definer set search_path = '' as $$
  select (select auth.uid()) = 'a2964056-e451-4dff-9474-e5d021225926'::uuid
      or exists (select 1 from public.employer_approvals a where a.user_id = (select auth.uid()));
$$;
revoke execute on function public.is_approved_employer() from public, anon;
grant execute on function public.is_approved_employer() to authenticated;

-- Only approved employers can post, from the site or from Admin.
drop policy if exists "post own jobs" on public.jobs;
create policy "post own jobs" on public.jobs for insert
  with check (employer_id = (select auth.uid()) and status = 'live' and (select public.is_approved_employer()));
drop policy if exists "admins post jobs" on public.jobs;
create policy "admins post jobs" on public.jobs for insert
  with check ((select public.is_admin()) and employer_id = (select auth.uid()) and (select public.is_approved_employer()));

create or replace function public.admin_set_approved(target uuid, approve boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Not allowed'; end if;
  if approve then
    insert into public.employer_approvals (user_id, approved_by) values (target, (select auth.uid()))
    on conflict (user_id) do nothing;
  else
    delete from public.employer_approvals where user_id = target;
  end if;
end $$;
revoke execute on function public.admin_set_approved(uuid, boolean) from public, anon;
grant execute on function public.admin_set_approved(uuid, boolean) to authenticated;

-- Admin → Accounts: show whether each employer is approved to post.
drop function if exists public.admin_list_users();
create function public.admin_list_users()
returns table (id uuid, email text, created_at timestamptz, last_sign_in_at timestamptz,
               banned boolean, is_admin boolean, job_count bigint, full_name text, phone text, approved boolean)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Not allowed'; end if;
  return query
    select u.id, u.email::text, u.created_at, u.last_sign_in_at,
           coalesce(u.banned_until > now(), false),
           exists (select 1 from public.admins a where a.user_id = u.id),
           (select count(*) from public.jobs j where j.employer_id = u.id),
           u.raw_user_meta_data ->> 'full_name',
           u.raw_user_meta_data ->> 'phone',
           u.id = 'a2964056-e451-4dff-9474-e5d021225926'::uuid
             or exists (select 1 from public.employer_approvals e where e.user_id = u.id)
    from auth.users u
    order by u.created_at desc;
end $$;
revoke execute on function public.admin_list_users() from public, anon;
grant execute on function public.admin_list_users() to authenticated;
