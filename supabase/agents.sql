-- Agent task queue for /office. Run in the Supabase SQL editor.
create table if not exists public.agents (
  id text primary key,
  role text not null,
  task text not null default '',
  status text not null default 'idle' check (status in ('idle','working','meeting','praying')),
  position jsonb not null default '{"x":0,"z":0}',
  updated_at timestamptz not null default now()
);
alter publication supabase_realtime add table public.agents;
alter table public.agents enable row level security;
create policy "public read" on public.agents for select using (true);
