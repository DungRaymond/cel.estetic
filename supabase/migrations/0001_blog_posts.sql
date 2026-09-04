-- CEL ESTETIC — blog_posts table
-- Chạy qua Supabase CLI (`supabase db push`) hoặc paste vào SQL editor.

create extension if not exists pgcrypto;

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  legacy_id integer,
  slug text not null,
  tag text not null default '',
  title text not null,
  description text not null default '',
  gradient text not null default '',
  image_url text not null default '',
  read_time text not null default '',
  intro text not null default '',
  sections jsonb not null default '[]'::jsonb,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists blog_posts_slug_idx on public.blog_posts (slug);
create index if not exists blog_posts_status_idx on public.blog_posts (status);
create index if not exists blog_posts_published_at_idx on public.blog_posts (published_at desc);
create index if not exists blog_posts_updated_at_idx on public.blog_posts (updated_at desc);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists blog_posts_set_updated_at on public.blog_posts;
create trigger blog_posts_set_updated_at
before update on public.blog_posts
for each row execute function public.set_updated_at();

-- RLS
alter table public.blog_posts enable row level security;

-- Public/anon: chỉ đọc bài đã published (dùng cho /blog, /blog/[slug])
drop policy if exists "public read published" on public.blog_posts;
create policy "public read published"
on public.blog_posts
for select
to anon
using (status = 'published');

-- authenticated: đọc mọi trạng thái (dự phòng nếu sau này chuyển sang Supabase Auth cho /admin)
drop policy if exists "authenticated read all" on public.blog_posts;
create policy "authenticated read all"
on public.blog_posts
for select
to authenticated
using (true);

-- Không có policy insert/update/delete cho anon/authenticated => mọi thao tác ghi
-- chỉ thực hiện được qua service_role key (bypass RLS), tức là từ
-- lib/supabase/server.ts::getSupabaseAdminClient(), gọi trong server actions
-- dưới app/admin/blog/actions.ts. Route /admin hiện được chặn bằng Basic Auth
-- ở middleware.ts — khi nào có Supabase Auth thật, siết lại RLS theo user role.
