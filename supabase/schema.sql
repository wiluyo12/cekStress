-- Skema Database Supabase untuk CekStres (MVP)
-- Jalankan script ini di Supabase Dashboard -> SQL Editor.
-- Prinsip privasi: tanpa nama, tanpa email, tanpa IP, dan wajib persetujuan eksplisit.

create extension if not exists pgcrypto;

create table if not exists public.anonymous_screenings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  consent_research boolean not null check (consent_research = true),
  answers smallint[] not null check (array_length(answers, 1) = 16),
  feature_scores jsonb not null,
  predicted_score numeric(5, 4) not null check (predicted_score >= 1.0 and predicted_score <= 5.0),
  stress_level text not null check (stress_level in ('rendah', 'sedang', 'tinggi')),
  base_value numeric(6, 4) not null,
  shap_values jsonb not null,
  demographics jsonb null,
  is_dummy_model boolean not null default false
);

comment on table public.anonymous_screenings is
  'Data skrining stres keuangan anonim untuk keperluan penelitian (hanya tersimpan jika pengguna menyetujui).';

-- Aktifkan Row Level Security (RLS)
alter table public.anonymous_screenings enable row level security;

-- Hanya izinkan INSERT anonim jika consent_research = true.
-- Publik tidak bisa membaca, mengubah, atau menghapus data.
-- Peneliti dapat melihat ringkasan dan ekspor CSV langsung melalui Supabase Dashboard (Table Editor).
drop policy if exists "Allow anonymous insert with consent" on public.anonymous_screenings;
create policy "Allow anonymous insert with consent"
  on public.anonymous_screenings
  for insert
  to anon
  with check (consent_research = true);
