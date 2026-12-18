-- Count how often the CV revamp offer is seen and how often its WhatsApp button is tapped,
-- so the admin page can show which placement works. Visitors' browsers call log_cv_offer;
-- bots and the owner's own browser are skipped in the page (see src/lib/cvOffer.ts).
create table if not exists public.cv_offer_events (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('shown', 'tap')),
  place text not null check (place ~ '^[a-z0-9-]{1,30}$'),
  source text check (source is null or length(source) <= 40),
  created_at timestamptz not null default now()
);
create index if not exists cv_offer_events_created on public.cv_offer_events (created_at);
alter table public.cv_offer_events enable row level security;

create or replace function public.log_cv_offer(p_kind text, p_place text, p_source text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_kind not in ('shown', 'tap') or coalesce(p_place, '') !~ '^[a-z0-9-]{1,30}$' then
    raise exception 'invalid';
  end if;
  insert into public.cv_offer_events (kind, place, source)
    values (p_kind, p_place, nullif(left(lower(trim(coalesce(p_source, ''))), 40), ''));
end $$;
revoke all on function public.log_cv_offer(text, text, text) from public;
grant execute on function public.log_cv_offer(text, text, text) to anon, authenticated;

-- Admin page: views and taps per placement, all time and in the last 7 days.
create or replace function public.admin_cv_offer_stats()
returns table (place text, shown bigint, taps bigint, shown_7d bigint, taps_7d bigint)
language sql stable security definer set search_path = public as $$
  select place,
         count(*) filter (where kind = 'shown'),
         count(*) filter (where kind = 'tap'),
         count(*) filter (where kind = 'shown' and created_at > now() - interval '7 days'),
         count(*) filter (where kind = 'tap' and created_at > now() - interval '7 days')
  from public.cv_offer_events
  where public.is_admin()
  group by place
  order by 3 desc;
$$;
revoke all on function public.admin_cv_offer_stats() from public;
grant execute on function public.admin_cv_offer_stats() to authenticated;
