# Admin Blog Editor — hướng dẫn tích hợp

Bộ file này hiện thực đúng "Migration/checklist" trong CEL-ESTETIC project
summary: trang `/admin/blog` để marketing tự sửa nội dung blog, ảnh upload
thẳng lên Uploadcare, nội dung lưu vào Supabase; public routes/slug giữ
nguyên. Vì tôi không có quyền truy cập repo thật của bạn, các file dưới đây
là **file mới, độc lập** — copy đúng đường dẫn tương ứng vào project.

## 1. Cấu trúc file (copy theo đúng path)

```
middleware.ts                              # basic auth cho /admin — MERGE nếu đã có middleware
.env.local.example                         # thêm các biến này vào .env.local thật
supabase/migrations/0001_blog_posts.sql    # tạo bảng blog_posts + RLS + trigger
scripts/seed-blog-posts.ts                 # seed dữ liệu tĩnh -> Supabase (chạy 1 lần)
lib/supabase/server.ts                     # client anon + client service-role
lib/supabase/client.ts                     # client browser (anon), hiện chưa dùng đến
lib/blog-post-schema.ts                    # zod schema, type BlogPost, slugify()
lib/blog-posts.ts                          # repository: public reads (fallback seed) + admin CRUD
app/admin/layout.tsx                       # layout tối giản cho khu vực admin
app/admin/blog/page.tsx                    # danh sách bài viết
app/admin/blog/new/page.tsx                # tạo bài mới
app/admin/blog/[id]/page.tsx               # sửa bài
app/admin/blog/actions.ts                  # server actions: create/update
app/admin/blog/BlogPostForm.tsx            # form chính (client component)
app/admin/blog/components/SectionsEditor.tsx
app/admin/blog/components/UploadcareField.tsx
```

## 2. Việc cần làm để chạy được

1. **Cài dependency** (nếu project chưa có):
   ```bash
   npm install @supabase/supabase-js zod
   npm install -D tsx   # chỉ cần cho script seed
   ```
2. **Điền `.env.local`** theo `.env.local.example`:
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — lấy ở Supabase dashboard.
   - `SUPABASE_SERVICE_ROLE_KEY` — **server-only**, không commit, không thêm tiền tố `NEXT_PUBLIC_`.
   - `NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY` — public key của project Uploadcare (khóa này vốn để lộ ra client, không phải secret).
   - `ADMIN_BASIC_AUTH_USER` / `ADMIN_BASIC_AUTH_PASSWORD` — tài khoản tạm để vào `/admin`.
3. **Chạy migration**: paste nội dung `supabase/migrations/0001_blog_posts.sql` vào SQL editor của Supabase, hoặc `supabase db push` nếu dùng Supabase CLI.
4. **Seed dữ liệu cũ** (giữ `legacy_id`):
   ```bash
   npx tsx scripts/seed-blog-posts.ts
   ```
   Script import `blogPosts` từ `app/data/blog-posts.ts` — nếu export thực tế của bạn tên khác (vd `default export` thay vì `export const blogPosts`), sửa lại dòng import trong `scripts/seed-blog-posts.ts` **và** `lib/blog-posts.ts` cho khớp.
5. **Merge `middleware.ts`**: nếu project đã có `middleware.ts` riêng, đừng ghi đè — gộp logic basic-auth vào matcher `/admin/:path*` của middleware hiện tại.
6. **Kiểm tra Tailwind**: các component dùng class Tailwind (`rounded-md`, `text-sm`, …). Nếu project không dùng Tailwind, đổi sang CSS module/inline style tương ứng — phần logic (schema, actions, repository) không phụ thuộc Tailwind.
7. **Đổi 2 route public** (`/blog` và `/blog/[slug]`) sang đọc qua repository thay vì import tĩnh:
   ```ts
   // Trước:
   import { blogPosts } from '@/app/data/blog-posts';

   // Sau:
   import { getPublishedBlogPosts, getPublishedBlogPostBySlug } from '@/lib/blog-posts';
   const posts = await getPublishedBlogPosts();
   const post = await getPublishedBlogPostBySlug(params.slug);
   ```
   Tôi không sửa 2 file này trực tiếp vì không có trong tay — nhưng đây là toàn bộ thay đổi cần thiết, phần còn lại (JSX render) giữ nguyên vì `BlogPost` type camelCase khớp 100% với `app/data/blog-posts.ts` hiện tại.

## 3. Cách hoạt động

- **Đọc public** (`/blog`, `/blog/[slug]`): dùng Supabase anon key, RLS chỉ cho đọc `status = 'published'`. Nếu Supabase chưa cấu hình, lỗi, hoặc bảng rỗng → tự động fallback về `app/data/blog-posts.ts` (seed), không crash build/dev.
- **Đọc/ghi admin** (`/admin/blog/**`): dùng Supabase **service role key**, bypass RLS hoàn toàn. Route `/admin/**` được `middleware.ts` chặn bằng Basic Auth trước khi vào tới trang.
- **Upload ảnh**: `UploadcareField.tsx` upload file trực tiếp từ browser lên `https://upload.uploadcare.com/base/` bằng public key — không qua server, không cần thêm route/API key bí mật. URL CDN trả về (`https://ucarecdn.com/<uuid>/`) được lưu vào field `image`, gửi cùng toàn bộ form lên server action `createBlogPostAction`/`updateBlogPostAction` khi bấm "Lưu" — tức ảnh và content được lưu **cùng một lần** vào Supabase như bạn yêu cầu.
- **Validate**: `lib/blog-post-schema.ts` (zod) chạy ở server action trước khi ghi DB — bắt buộc title, slug kebab-case không dấu, URL ảnh hợp lệ hoặc rỗng, sections có heading+body, status đúng enum. Trùng slug được kiểm tra riêng (`isSlugTaken`) và trả lỗi field-level.
- **Revalidate**: sau khi tạo/sửa thành công, gọi `revalidatePath('/blog')` và `revalidatePath('/blog/<slug>')` để trang public cập nhật ngay.
- **Dirty-form warning**: cảnh báo khi đóng tab/reload lúc đang có thay đổi chưa lưu (không bắt được điều hướng nội bộ qua `<Link>` — App Router chưa có hook route-change chuẩn cho việc này; nếu cần chặn cả điều hướng nội bộ, cân nhắc thêm thư viện `next-navigation-guard` hoặc tự quản lý qua context).
- **Không mất form khi lỗi**: các input là controlled component ở client, server action chỉ trả về `{ ok, error, field }` qua `useFormState` — state nhập liệu không bị reset khi submit thất bại.

## 4. Giới hạn / việc nên làm tiếp

- Basic Auth là giải pháp tạm; nên chuyển sang Supabase Auth (email/password cho từng nhân sự marketing) khi có thời gian — lúc đó RLS `authenticated read all` trong migration đã chuẩn bị sẵn, chỉ cần thêm policy insert/update/delete theo `auth.uid()`/role thay vì dựa hoàn toàn vào service role key.
- Chưa có nút "Xóa" bài viết (spec chỉ nhắc draft/publish/archive) — nếu cần xóa cứng, thêm `deleteBlogPost()` vào `lib/blog-posts.ts` và nút tương ứng trong list page.
- `useFormState`/`useFormStatus` import từ `react-dom` — đúng cho Next.js 14. Nếu project đã lên Next 15 + React 19, đổi sang `useActionState` từ `react` (đã ghi chú ngay trong `BlogPostForm.tsx`).
- Kiểm tra lại tên export thật của `app/data/blog-posts.ts` (đã ghi chú ngay tại chỗ import trong `lib/blog-posts.ts` và `scripts/seed-blog-posts.ts`).
- Sau khi copy file, chạy theo bước 7 trong checklist gốc: `content tests`, `lint`, `typecheck`, `build`, rồi kiểm tra trực quan `/blog`, `/blog/[slug]`, `/admin/blog`.
