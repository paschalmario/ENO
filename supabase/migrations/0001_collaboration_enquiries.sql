-- Run once in your own Supabase project (SQL editor or `supabase db push`).
-- Stores collaboration enquiries privately: row level security is on and no
-- policies are added, so only the server (service role key) can read or write.
create table if not exists public.collaboration_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  organisation text not null check (char_length(organisation) between 1 and 160),
  email text not null check (char_length(email) <= 255),
  idea text not null check (char_length(idea) between 1 and 2000)
);
grant all on public.collaboration_enquiries to service_role;
alter table public.collaboration_enquiries enable row level security;
