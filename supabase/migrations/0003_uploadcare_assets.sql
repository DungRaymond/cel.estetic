-- Uploadcare media index. This table stores metadata only; the image bytes stay in Uploadcare.
create table if not exists public.uploadcare_assets (
  id uuid primary key default gen_random_uuid(),
  file_id text not null unique,
  source_url text not null,
  thumbnail_url text not null,
  created_at timestamptz not null default now()
);

create index if not exists uploadcare_assets_created_at_idx on public.uploadcare_assets (created_at desc);
alter table public.uploadcare_assets enable row level security;