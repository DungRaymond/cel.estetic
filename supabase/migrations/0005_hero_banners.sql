create table if not exists public.hero_banners (
  id uuid primary key default gen_random_uuid(),
  sort_order integer not null default 0,
  image_url text not null,
  href text not null default '/san-pham',
  eyebrow text not null default '',
  title text not null default '',
  description text not null default '',
  cta_label text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists hero_banners_sort_order_idx on public.hero_banners (active, sort_order);

alter table public.hero_banners enable row level security;

drop policy if exists "Public can read active hero banners" on public.hero_banners;
create policy "Public can read active hero banners"
  on public.hero_banners for select
  using (active = true);

insert into public.hero_banners (sort_order, image_url, href)
select *
from (values
  (0, 'https://4e570zq8og.ucarecd.net/d709f737-f104-4eb5-ba94-87c0586b76c4/-/preview/', '/san-pham/egf-regen-10-ong-x-5ml'),
  (1, 'https://4e570zq8og.ucarecd.net/909c2e1b-0de9-4680-894d-fcd4568a3859/-/preview/', '/san-pham/active-peel-50ml'),
  (2, 'https://4e570zq8og.ucarecd.net/4926b7ad-46c7-4114-957f-ee9cb4a3a955/-/preview/', '/san-pham/sensitive-perfect-30ml')
) as seed(sort_order, image_url, href)
where not exists (select 1 from public.hero_banners);
