-- Waitlist for the app launch: the web only collects names and emails for now.
-- Anyone can add themselves; nobody can read the list through the public key
-- (read it in the Supabase dashboard: Table Editor → lista_espera, or export CSV).
create table if not exists public.lista_espera (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text check (char_length(nombre) <= 120),
  email text not null check (char_length(email) between 3 and 254 and position('@' in email) > 1),
  rol text not null default 'both' check (rol in ('send', 'travel', 'both')),
  idioma text not null default 'es' check (idioma in ('es', 'en'))
);
create unique index if not exists lista_espera_email_key on public.lista_espera (lower(email));

alter table public.lista_espera enable row level security;
drop policy if exists "anyone can join the waitlist" on public.lista_espera;
create policy "anyone can join the waitlist" on public.lista_espera
  for insert to anon, authenticated with check (true);
grant insert on public.lista_espera to anon, authenticated;
