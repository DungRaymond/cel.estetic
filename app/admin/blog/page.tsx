import Link from 'next/link';
import { getAllBlogPostsForAdmin } from '@/lib/blog-posts';
import type { BlogStatus } from '@/lib/blog-post-schema';

export const dynamic = 'force-dynamic';

const STATUS_LABEL: Record<BlogStatus, string> = {
  draft: 'Nháp',
  published: 'Đã đăng',
  archived: 'Lưu trữ',
};

const STATUS_STYLE: Record<BlogStatus, string> = {
  draft: 'bg-amber-100 text-amber-700',
  published: 'bg-green-100 text-green-700',
  archived: 'bg-neutral-200 text-neutral-600',
};

export default async function AdminBlogListPage() {
  const posts = await getAllBlogPostsForAdmin();

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Quản lý Blog</h1>
        <Link
          href="/admin/blog/new"
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
        >
          + Bài viết mới
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-neutral-500">Chưa có bài viết nào.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-50 text-neutral-500">
              <tr>
                <th className="px-4 py-2 font-medium">Tiêu đề</th>
                <th className="px-4 py-2 font-medium">Chuyên mục</th>
                <th className="px-4 py-2 font-medium">Trạng thái</th>
                <th className="px-4 py-2 font-medium">Cập nhật</th>
                <th className="px-4 py-2 font-medium">Slug</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {posts.map((post) => {
                const status = post.status ?? 'draft';
                return (
                  <tr key={post.id} className="hover:bg-neutral-50">
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/blog/${post.id}`}
                        className="font-medium text-neutral-900 hover:underline"
                      >
                        {post.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-neutral-600">{post.tag || '—'}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLE[status]}`}
                      >
                        {STATUS_LABEL[status]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-neutral-500">
                      {post.updatedAt ? new Date(post.updatedAt).toLocaleString('vi-VN') : '—'}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-neutral-500">{post.slug}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
