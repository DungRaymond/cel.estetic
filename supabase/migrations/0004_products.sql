-- CEL ESTETIC - product catalog

create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  img_link text not null,
  product_name text not null,
  category text not null check (category in ('Perfect', 'Peel', 'Ampoule')),
  subtitle text,
  volume text,
  description text,
  result text,
  usage jsonb not null default '[]'::jsonb,
  ingredients jsonb not null default '[]'::jsonb,
  application jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products (category);
create index if not exists products_created_at_idx on public.products (created_at);

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
before update on public.products
for each row execute function public.set_updated_at();

alter table public.products enable row level security;

drop policy if exists "public read products" on public.products;
create policy "public read products"
on public.products
for select
to anon, authenticated
using (true);
