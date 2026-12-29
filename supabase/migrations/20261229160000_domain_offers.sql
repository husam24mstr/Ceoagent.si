-- Domain offers for ceoagent.si.
-- Apply this migration in Supabase before relying on stored offers.
-- The website inserts with the publishable/anon key; reads stay private.
create table if not exists public.domain_offers (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 150),
  email text not null check (char_length(email) between 3 and 254),
  offer_amount numeric check (offer_amount is null or (offer_amount > 0 and offer_amount <= 1000000000)),
  currency text not null default 'USD' check (currency in ('USD', 'EUR')),
  message text check (message is null or char_length(message) <= 2000),
  source text not null default 'website' check (char_length(source) <= 50),
  created_at timestamptz not null default now()
);

alter table public.domain_offers enable row level security;

drop policy if exists "Anyone can submit a domain offer" on public.domain_offers;
create policy "Anyone can submit a domain offer"
  on public.domain_offers
  for insert
  to anon, authenticated
  with check (true);

-- Intentionally no select/update/delete policies: offers are not publicly readable.
