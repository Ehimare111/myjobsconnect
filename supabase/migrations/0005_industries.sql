-- Industries that admins can add and remove.
create table if not exists public.industries (
  name text primary key check (length(trim(name)) between 2 and 60),
  sort int not null default 0,
  created_at timestamptz not null default now()
);
insert into public.industries (name, sort) values
  ('Banking & Finance', 1), ('Technology', 2), ('Oil & Gas', 3), ('Healthcare', 4), ('Education', 5),
  ('Sales & Marketing', 6), ('Engineering & Construction', 7), ('Agriculture', 8), ('Hospitality', 9),
  ('Logistics', 10), ('NGO & Development', 11), ('Manufacturing', 12), ('Media & Creative', 13),
  ('Legal', 14), ('Admin & HR', 15), ('Telecoms', 16), ('Government', 17), ('Other', 1000)
on conflict do nothing;

alter table public.industries enable row level security;
drop policy if exists "Anyone can read industries" on public.industries;
create policy "Anyone can read industries" on public.industries for select to anon, authenticated using (true);
drop policy if exists "Admins can add industries" on public.industries;
create policy "Admins can add industries" on public.industries for insert to authenticated with check (public.is_admin());
drop policy if exists "Admins can edit industries" on public.industries;
create policy "Admins can edit industries" on public.industries for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins can remove industries" on public.industries;
create policy "Admins can remove industries" on public.industries for delete to authenticated using (public.is_admin());
grant select on public.industries to anon;
grant select, insert, update, delete on public.industries to authenticated;
