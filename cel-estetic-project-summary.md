# CEL ESTETIC — PROJECT SUMMARY

## Mục tiêu

Handoff cho Claude: xây trang quản trị chỉnh sửa blog và lưu vào Supabase, giữ nguyên public routes và slug. `app/data/blog-posts.ts` hiện là seed/fallback tĩnh, không phải database lâu dài.

## Project

- Next.js App Router + TypeScript + React.
- Public routes: `/`, `/blog`, `/blog/[slug]`, `/san-pham`, `/san-pham/[slug]`, `/lieu-trinh`, `/gioi-thieu`, `/lien-he`, `/ho-tro/[slug]`, `/gaia-cosmetics-vietnam`.
- Shared UI: `app/components/`; CSS: `app/globals.css`; assets: `public/`.
- Runtime product data: Supabase `public.products`.
- Product backup/seed source: `app/data/danh-sach.json`, used only by `npm run seed:products`.
- Static data: `app/data/blog-posts.ts`, `products.ts`, `support-pages.ts`, `site.ts`.
- Content tests: `tests/content.test.mjs`.
- Đọc `node_modules/next/dist/docs/` trước khi dùng API Next mới theo `AGENTS.md`.
- Không đổi URL public/slug nếu chưa có migration.

## Blog data hiện tại

Nguồn: `app/data/blog-posts.ts`.

    {
      id: number,
      slug: string,
      tag: string,
      title: string,
      desc: string,
      gradient: string,
      image: string,
      readTime: string,
      intro: string,
      sections: Array<{ heading: string; body: string }>
    }

Field semantics:

- `id`: legacy numeric id; migrate thành `legacy_id`, thêm UUID primary key.
- `slug`: unique kebab-case không dấu; không tự đổi theo title sau khi đã tồn tại.
- `tag`: nhãn/chuyên mục, thường uppercase tiếng Việt.
- `title`: tiêu đề; `desc`: mô tả ngắn card/listing/SEO.
- `gradient`: CSS gradient fallback/overlay, không phải HTML.
- `image`: cover URL ngoài (có Uploadcare), cho phép rỗng để fallback gradient.
- `readTime`: chuỗi tương thích, ví dụ `4 phút đọc`.
- `intro`: đoạn mở đầu.
- `sections`: array tuần tự; mỗi item chỉ có `heading` và `body`; body là plain text.

Post mẫu: slug `da-mong-yeu-nen-dung-gi`, tag `PHỤC HỒI DA`, title `DA MỎNG YẾU NÊN DÙNG GÌ?`, readTime `4 phút đọc`, gồm 4 sections: `Dấu hiệu da đang yếu`, `Nên ưu tiên thành phần nào?`, `Cách dùng an toàn`, `Nên tránh tạm thời`.

Database mapping: `description -> desc`, `image_url -> image`, `read_time -> readTime`. Adapter luôn trả camelCase cho UI.

## Supabase

Bảng `public.blog_posts` nên có:

    id uuid primary key default gen_random_uuid()
    legacy_id integer
    slug text not null unique
    tag text not null default ''
    title text not null
    description text not null default ''
    gradient text not null default ''
    image_url text not null default ''
    read_time text not null default ''
    intro text not null default ''
    sections jsonb not null default '[]'::jsonb
    status text not null default 'draft'
      check (status in ('draft', 'published', 'archived'))
    published_at timestamptz
    created_at timestamptz not null default now()
    updated_at timestamptz not null default now()

Thêm indexes status/published_at/updated_at và trigger updated_at. Bật RLS: public chỉ select `published`; write chỉ qua authenticated admin/server route. Service-role key chỉ ở server.

    type BlogSection = { heading: string; body: string };
    type BlogPost = {
      id: string | number; slug: string; tag: string; title: string;
      desc: string; gradient: string; image: string; readTime: string;
      intro: string; sections: BlogSection[];
      status?: 'draft' | 'published' | 'archived';
    };

## Admin editor

Routes gợi ý: `/admin/blog`, `/admin/blog/new`, `/admin/blog/[id]`; cần auth + authorization.

Editor sửa được title, slug (generate nhưng cho override), tag, desc, image URL + preview, gradient, read time, intro, sections động (thêm/xóa/sửa/đổi thứ tự), status.

UX: list title/tag/status/updated_at/slug; create/edit/save draft/publish/archive; field validation; duplicate-slug error; dirty-form warning; success/error state; không mất form khi save lỗi.

Body giữ plain text, newline bằng CSS/text nodes. Không dùng `dangerouslySetInnerHTML`. Rich text/Markdown chỉ khi có sanitizer, renderer và migration đồng bộ.

## Implementation boundary

- Tạo `lib/blog-posts.ts` repository/adapter.
- Tạo `lib/supabase/server.ts`, `lib/supabase/client.ts`, `lib/blog-post-schema.ts`.
- Public đọc ở server component để SEO/credentials; mutation dùng server action hoặc route handler.
- Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`; không commit secrets.
- Public query lọc status published ở data layer.
- Sau mutation revalidate `/blog` và `/blog/[slug]` theo API version Next hiện tại.
- Chưa có Supabase config thì fallback có chủ đích về seed, không làm build/dev crash.
- Validate cả client/server: title bắt buộc; slug lowercase kebab-case không dấu + unique; URL ảnh hợp lệ hoặc rỗng; sections array với heading/body string; status đúng enum; gradient không render HTML.

## Migration/checklist

1. SQL migration + RLS + updated-at trigger.
2. Seed toàn bộ `app/data/blog-posts.ts`, giữ legacy_id.
3. Chuyển public data access sang repository, giữ nguyên public shape.
4. Kiểm tra mọi slug, not-found, ảnh/gradient fallback.
5. Xây admin list/create/edit, reorder sections và publish flow.
6. Auth/authorization, validation, duplicate slug, revalidation.
7. Chạy content tests, lint/typecheck/build và kiểm tra trực quan blog routes.

Không sửa products, support pages hoặc visual identity trong task blog editor.
## Current implementation status (2026-09-22)

### Admin blog editor

- `app/admin/blog/BlogPostForm.tsx` supports create/edit, sections, cover images, dirty-form warning, save states, and live preview.
- Slug generation now happens in the title change handler. This avoids synchronous `setSlug` inside `useEffect`; manual slug edits remain protected from later title changes.
- The same slug fix is applied to the legacy `admin-blog-feature` copy because the repository lint command scans both trees.
- Uploadcare image fields support uploading new images and selecting previously indexed images from a thumbnail-only library.
- The image picker uses Uploadcare `320x240` thumbnails. Upload metadata is stored in `public.uploadcare_assets`; image bytes remain in Uploadcare.
- Migration: `supabase/migrations/0003_uploadcare_assets.sql` must be applied to Supabase before using the persistent media index.

### Public website UI

- Homepage product-system content is organized into Home Care, Peel 2.0, and Microneedling.
- Homepage includes an International Recognition carousel with duplicated items for seamless looping from the last award back to the first.
- On the homepage mobile hero, the `cel.estetic` header logo is temporarily hidden to prevent overlap with the banner content.
- The mobile homepage hamburger control is aligned to the right edge. Other header instances keep their logo by default.

### Verification

- `npm run lint`: passes with existing warnings only.
- `npm run build`: passes.