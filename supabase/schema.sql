-- Skema tabel Buku Ucapan & Doa untuk Supabase (PostgreSQL)
-- Jalankan SQL ini melalui menu SQL Editor di dashboard proyek Supabase Anda.

create extension if not exists pgcrypto;

create table if not exists public.wishes (
  id uuid default gen_random_uuid() primary key,
  name text not null check (char_length(trim(name)) between 2 and 80),
  message text not null check (char_length(trim(message)) between 3 and 600),
  created_at timestamptz default now() not null
);

create index if not exists wishes_created_at_idx
  on public.wishes (created_at desc);

-- Aktifkan Row Level Security (RLS)
alter table public.wishes enable row level security;

-- Kebijakan akses publik untuk membaca & mengirim ucapan jika menggunakan Anon Key
-- (Jika backend memakai SUPABASE_SERVICE_ROLE_KEY, akses dilakukan aman melalui server)
drop policy if exists "Izinkan semua membaca ucapan" on public.wishes;
create policy "Izinkan semua membaca ucapan"
  on public.wishes
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Izinkan semua mengirim ucapan" on public.wishes;
create policy "Izinkan semua mengirim ucapan"
  on public.wishes
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) between 2 and 80
    and char_length(trim(message)) between 3 and 600
  );
