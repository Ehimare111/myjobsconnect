-- myjobsconnect: admin back end

create table public.admins (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create policy "admins read admins" on public.admins for select to authenticated
  using ((select public.is_admin()));

-- Admins can see and change every job, and read every application and CV.
create policy "admins read all jobs" on public.jobs for select to authenticated
  using ((select public.is_admin()));
create policy "admins post jobs" on public.jobs for insert to authenticated
  with check ((select public.is_admin()) and employer_id = (select auth.uid()));
create policy "admins update all jobs" on public.jobs for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admins delete all jobs" on public.jobs for delete to authenticated
  using ((select public.is_admin()));
create policy "admins read all applications" on public.applications for select to authenticated
  using ((select public.is_admin()));
create policy "admins read all cvs" on storage.objects for select to authenticated
  using (bucket_id = 'cvs' and (select public.is_admin()));

-- Admins are not limited to 10 posts a day.
create or replace function public.limit_job_posts() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if exists (select 1 from public.admins where user_id = new.employer_id) then
    return new;
  end if;
  if (select count(*) from public.jobs
      where employer_id = new.employer_id and created_at > now() - interval '1 day') >= 10 then
    raise exception 'Daily posting limit reached';
  end if;
  return new;
end $$;
revoke execute on function public.limit_job_posts() from public, anon, authenticated;

-- Account management, callable only by admins.
create or replace function public.admin_list_users()
returns table (id uuid, email text, created_at timestamptz, last_sign_in_at timestamptz,
               banned boolean, is_admin boolean, job_count bigint)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Not allowed'; end if;
  return query
    select u.id, u.email::text, u.created_at, u.last_sign_in_at,
           coalesce(u.banned_until > now(), false),
           exists (select 1 from public.admins a where a.user_id = u.id),
           (select count(*) from public.jobs j where j.employer_id = u.id)
    from auth.users u
    order by u.created_at desc;
end $$;

create or replace function public.admin_set_banned(target uuid, ban boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Not allowed'; end if;
  if target = (select auth.uid()) then raise exception 'You cannot ban yourself'; end if;
  update auth.users set banned_until = case when ban then 'infinity'::timestamptz else null end
    where id = target;
  if ban then
    update public.jobs set status = 'hidden' where employer_id = target and status = 'live';
    delete from auth.sessions where user_id = target;
  end if;
end $$;

create or replace function public.admin_set_admin(target uuid, make_admin boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Not allowed'; end if;
  if target = (select auth.uid()) and not make_admin then raise exception 'You cannot remove your own admin access'; end if;
  if make_admin then
    insert into public.admins (user_id) values (target) on conflict do nothing;
  else
    delete from public.admins where user_id = target;
  end if;
end $$;

create or replace function public.admin_delete_user(target uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Not allowed'; end if;
  if target = (select auth.uid()) then raise exception 'You cannot delete yourself'; end if;
  delete from auth.users where id = target; -- their jobs and applications go with them
end $$;

revoke execute on function public.admin_list_users() from public, anon;
revoke execute on function public.admin_set_banned(uuid, boolean) from public, anon;
revoke execute on function public.admin_set_admin(uuid, boolean) from public, anon;
revoke execute on function public.admin_delete_user(uuid) from public, anon;
grant execute on function public.admin_list_users() to authenticated;
grant execute on function public.admin_set_banned(uuid, boolean) to authenticated;
grant execute on function public.admin_set_admin(uuid, boolean) to authenticated;
grant execute on function public.admin_delete_user(uuid) to authenticated;
