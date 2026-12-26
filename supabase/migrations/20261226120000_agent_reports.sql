-- Saved decision memos for signed-in CeoAgent.si users.
-- Row-level security: each user can only see and change their own reports.
create table if not exists public.agent_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  mode text not null check (char_length(mode) <= 80),
  audience text not null check (audience in ('founder', 'executive', 'agency')),
  horizon text not null check (char_length(horizon) <= 40),
  input jsonb not null,
  memo jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists agent_reports_user_created_idx
  on public.agent_reports (user_id, created_at desc);

alter table public.agent_reports enable row level security;

drop policy if exists "Users read own reports" on public.agent_reports;
create policy "Users read own reports"
  on public.agent_reports for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users insert own reports" on public.agent_reports;
create policy "Users insert own reports"
  on public.agent_reports for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users update own reports" on public.agent_reports;
create policy "Users update own reports"
  on public.agent_reports for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own reports" on public.agent_reports;
create policy "Users delete own reports"
  on public.agent_reports for delete
  to authenticated
  using (auth.uid() = user_id);
