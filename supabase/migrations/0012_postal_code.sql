-- Postal code for each job, filled in automatically from its location and editable by admins.
alter table public.jobs add column if not exists postal_code text check (postal_code is null or postal_code ~ '^\d{6}$');
