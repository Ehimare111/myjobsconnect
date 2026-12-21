-- Messages sent through the Contact form (/contact). Visitors send them through
-- submit_contact_message (no direct table access); only admins can read, mark or delete them.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(name) between 2 and 120),
  email text not null check (length(email) between 5 and 200),
  phone text check (phone is null or length(phone) <= 40),
  subject text not null check (length(subject) between 2 and 200),
  message text not null check (length(message) between 5 and 5000),
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists contact_messages_created on public.contact_messages (created_at desc);
alter table public.contact_messages enable row level security;

drop policy if exists "admins read contact messages" on public.contact_messages;
create policy "admins read contact messages" on public.contact_messages
  for select to authenticated using (public.is_admin());
drop policy if exists "admins update contact messages" on public.contact_messages;
create policy "admins update contact messages" on public.contact_messages
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admins delete contact messages" on public.contact_messages;
create policy "admins delete contact messages" on public.contact_messages
  for delete to authenticated using (public.is_admin());

create or replace function public.submit_contact_message(p_name text, p_email text, p_phone text, p_subject text, p_message text)
returns void language plpgsql security definer set search_path = public as $$
begin
  -- Flood guard: at most 30 messages a minute from everyone, and 5 an hour from one email address.
  if (select count(*) from public.contact_messages where created_at > now() - interval '1 minute') >= 30
     or (select count(*) from public.contact_messages
         where lower(email) = lower(trim(p_email)) and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'too many';
  end if;
  insert into public.contact_messages (name, email, phone, subject, message)
    values (trim(p_name), lower(trim(p_email)), nullif(trim(coalesce(p_phone, '')), ''), trim(p_subject), trim(p_message));
end $$;
revoke all on function public.submit_contact_message(text, text, text, text, text) from public;
grant execute on function public.submit_contact_message(text, text, text, text, text) to anon, authenticated;
