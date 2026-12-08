-- Page views per article, shown in the admin articles list.
-- Visitors' browsers call count_post_view once per article per browser session;
-- bots and the owner's own browser are skipped in the page (see PostViewCounter).
alter table public.posts add column if not exists views bigint not null default 0;

create or replace function public.count_post_view(p_post uuid)
returns void language sql security definer set search_path = public as $$
  update public.posts set views = views + 1 where id = p_post and published;
$$;
revoke all on function public.count_post_view(uuid) from public;
grant execute on function public.count_post_view(uuid) to anon, authenticated;
