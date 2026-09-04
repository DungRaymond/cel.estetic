import { BlogPostForm } from '../BlogPostForm';

export default function NewBlogPostPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Bài viết mới</h1>
      <BlogPostForm mode="create" />
    </main>
  );
}
