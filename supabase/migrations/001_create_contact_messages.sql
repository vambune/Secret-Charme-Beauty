-- Table pour les messages de contact / demandes de rendez-vous
create table if not exists contact_messages (
  id bigserial primary key,
  name text not null,
  email text not null,
  phone text,
  service text,
  message text not null,
  created_at timestamptz default now() not null
);

-- Enable Row Level Security
alter table contact_messages enable row level security;

-- Allow anonymous inserts (form submissions)
create policy "Allow anonymous inserts"
  on contact_messages
  for insert
  to anon
  with check (true);

-- Only authenticated users (admin) can read messages
create policy "Allow authenticated reads"
  on contact_messages
  for select
  to authenticated
  using (true);
