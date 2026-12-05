-- Optional phone number candidates can call or WhatsApp about a job.
alter table public.jobs add column if not exists contact_phone text
  check (contact_phone is null or contact_phone ~ '^\+?[0-9 ()-]{7,20}$');
