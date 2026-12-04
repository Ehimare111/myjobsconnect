-- Blog posts and past-question write-ups, written by admins.
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) <= 90),
  title text not null check (length(title) between 3 and 140),
  excerpt text not null default '' check (length(excerpt) <= 300),
  body text not null default '' check (length(body) <= 100000),
  category text not null default 'blog' check (category in ('blog', 'graduate-trainee', 'civil-service')),
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  author_id uuid references auth.users (id) on delete set null
);
create index if not exists posts_listing on public.posts (category, published, published_at desc);

alter table public.posts enable row level security;

drop policy if exists "Anyone can read published posts" on public.posts;
create policy "Anyone can read published posts" on public.posts for select to anon, authenticated using (published);
drop policy if exists "Admins can read all posts" on public.posts;
create policy "Admins can read all posts" on public.posts for select to authenticated using (public.is_admin());
drop policy if exists "Admins can add posts" on public.posts;
create policy "Admins can add posts" on public.posts for insert to authenticated with check (public.is_admin());
drop policy if exists "Admins can edit posts" on public.posts;
create policy "Admins can edit posts" on public.posts for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins can delete posts" on public.posts;
create policy "Admins can delete posts" on public.posts for delete to authenticated using (public.is_admin());

grant select on public.posts to anon;
grant select, insert, update, delete on public.posts to authenticated;
