import { notFound } from 'next/navigation';
import { getBlogPostById } from '@/lib/blog-posts';
import { BlogPostForm } from '../BlogPostForm';

export default async function EditBlogPostPage({ params }: { params: { id: string } }) {
  const post = await getBlogPostById(params.id);
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Sửa bài viết</h1>
      <BlogPostForm mode="edit" id={post.id} initialPost={post} />
    </main>
  );
}
