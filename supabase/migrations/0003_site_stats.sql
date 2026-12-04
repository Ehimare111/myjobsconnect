-- Homepage numbers that the admin sets by hand and publishes to the site.
create table if not exists public.site_stats (
  id int primary key default 1 check (id = 1),
  open_jobs int not null default 0 check (open_jobs >= 0),
  employers int not null default 0 check (employers >= 0),
  added_today int not null default 0 check (added_today >= 0),
  published boolean not null default false,
  updated_at timestamptz not null default now()
);
insert into public.site_stats (id) values (1) on conflict do nothing;

alter table public.site_stats enable row level security;

drop policy if exists "Anyone can read published numbers" on public.site_stats;
create policy "Anyone can read published numbers" on public.site_stats for select to anon, authenticated using (published);
drop policy if exists "Admins can read numbers" on public.site_stats;
create policy "Admins can read numbers" on public.site_stats for select to authenticated using (public.is_admin());
drop policy if exists "Admins can update numbers" on public.site_stats;
create policy "Admins can update numbers" on public.site_stats for update to authenticated using (public.is_admin()) with check (public.is_admin());
revoke update on public.site_stats from anon;

grant select on public.site_stats to anon, authenticated;
grant update on public.site_stats to authenticated;
