'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { createBlogPost, getBlogPostById, updateBlogPost, type SaveResult } from '@/lib/blog-posts';
import type { BlogSection, BlogStatus } from '@/lib/blog-post-schema';
import { CACHE_TAGS } from '@/lib/cache-tags';

export type FormState = {
  ok: boolean;
  error?: string;
  field?: string;
} | null;

function parseSections(formData: FormData): BlogSection[] {
  const raw = formData.get('sections');
  if (typeof raw !== 'string' || raw.trim() === '') return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((s) => s && typeof s === 'object')
      .map((s) => ({ heading: String(s.heading ?? ''), body: String(s.body ?? ''), image: String(s.image ?? '') }));
  } catch {
    return [];
  }
}

function inputFromFormData(formData: FormData) {
  return {
    title: String(formData.get('title') ?? ''),
    slug: String(formData.get('slug') ?? ''),
    tag: String(formData.get('tag') ?? ''),
    desc: String(formData.get('desc') ?? ''),
    gradient: String(formData.get('gradient') ?? ''),
    image: String(formData.get('image') ?? ''),
    readTime: String(formData.get('readTime') ?? ''),
    intro: String(formData.get('intro') ?? ''),
    sections: parseSections(formData),
    status: String(formData.get('status') ?? 'draft') as BlogStatus,
  };
}

function revalidateBlogPaths(slug?: string) {
  updateTag(CACHE_TAGS.blogPosts);
  revalidatePath('/');
  revalidatePath('/blog');
  revalidatePath('/kien-thuc-cham-da');
  revalidatePath('/lieu-trinh');
  revalidatePath('/sitemap.xml');
  revalidatePath('/blog/[slug]', 'page');
  if (slug) revalidatePath(`/blog/${slug}`);
}

export async function createBlogPostAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const input = inputFromFormData(formData);
  const result: SaveResult = await createBlogPost(input);

  if (!result.ok) return { ok: false, error: result.error, field: result.field };

  revalidateBlogPaths(result.post.slug);
  redirect(`/admin/blog/${result.post.id}?created=1`);
}

export async function updateBlogPostAction(
  id: string,
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const previousPost = await getBlogPostById(id);
  const input = inputFromFormData(formData);
  const result: SaveResult = await updateBlogPost(id, input);

  if (!result.ok) return { ok: false, error: result.error, field: result.field };

  revalidateBlogPaths(previousPost?.slug);
  if (result.post.slug !== previousPost?.slug) revalidatePath(`/blog/${result.post.slug}`);
  return { ok: true };
}
