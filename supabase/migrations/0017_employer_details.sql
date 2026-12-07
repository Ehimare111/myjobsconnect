-- Show employers' names and phone numbers (saved on their account when they first post) in Admin → Accounts.
drop function if exists public.admin_list_users();
create function public.admin_list_users()
returns table (id uuid, email text, created_at timestamptz, last_sign_in_at timestamptz,
               banned boolean, is_admin boolean, job_count bigint, full_name text, phone text)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Not allowed'; end if;
  return query
    select u.id, u.email::text, u.created_at, u.last_sign_in_at,
           coalesce(u.banned_until > now(), false),
           exists (select 1 from public.admins a where a.user_id = u.id),
           (select count(*) from public.jobs j where j.employer_id = u.id),
           u.raw_user_meta_data ->> 'full_name',
           u.raw_user_meta_data ->> 'phone'
    from auth.users u
    order by u.created_at desc;
end $$;
revoke execute on function public.admin_list_users() from public, anon;
grant execute on function public.admin_list_users() to authenticated;
