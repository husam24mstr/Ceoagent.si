-- Early-access waitlist for CeoAgent.si.
-- Apply this migration in Supabase before relying on stored signups.
-- The website inserts with the publishable/anon key; reads stay private.
create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 150),
  email text not null check (char_length(email) between 3 and 254),
  audience text not null check (audience in ('founder', 'executive', 'agency')),
  source text not null default 'website' check (char_length(source) <= 50),
  created_at timestamptz not null default now()
);

alter table public.waitlist_signups enable row level security;

drop policy if exists "Anyone can join the waitlist" on public.waitlist_signups;
create policy "Anyone can join the waitlist"
  on public.waitlist_signups
  for insert
  to anon, authenticated
  with check (true);

-- Intentionally no select/update/delete policies: signups are not publicly readable.
