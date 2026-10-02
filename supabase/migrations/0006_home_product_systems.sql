create table if not exists public.home_product_systems (
  id integer primary key check (id = 1),
  systems jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.home_product_systems enable row level security;

drop policy if exists "Public can read homepage product systems" on public.home_product_systems;
create policy "Public can read homepage product systems"
  on public.home_product_systems for select using (true);