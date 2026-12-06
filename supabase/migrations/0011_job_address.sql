-- Job address details for Google for Jobs: street address, plus town and state for jobs
-- outside the listed cities ("Other in Nigeria"). All optional.
alter table public.jobs add column if not exists street_address text check (street_address is null or char_length(street_address) <= 150);
alter table public.jobs add column if not exists town text check (town is null or char_length(town) <= 60);
alter table public.jobs add column if not exists state text check (state is null or char_length(state) <= 30);
