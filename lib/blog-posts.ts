import 'server-only';
import {
  getSupabaseServerClient,
  getSupabaseAdminClient,
  isSupabaseAdminConfigured,
} from './supabase/server';
import {
  blogPostInputSchema,
  type BlogPost,
  type BlogPostInput,
  type BlogStatus,
} from './blog-post-schema';

// ⚠️ Điều chỉnh import này nếu export thực tế trong
// app/data/blog-posts.ts khác tên/khác kiểu (named vs default export).
import { blogPosts as seedBlogPosts } from '@/app/data/blog-posts';

const TABLE = 'blog_posts';

type BlogPostRow = {
  id: string;
  legacy_id: number | null;
  slug: string;
  tag: string;
  title: string;
  description: string;
  gradient: string;
  image_url: string;
  read_time: string;
  intro: string;
  sections: { heading: string; body: string }[];
  status: BlogStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

function rowToBlogPost(row: BlogPostRow): BlogPost {
  return {
    id: row.id,
    legacyId: row.legacy_id,
    slug: row.slug,
    tag: row.tag,
    title: row.title,
    desc: row.description,
    gradient: row.gradient,
    image: row.image_url,
    readTime: row.read_time,
    intro: row.intro,
    sections: row.sections ?? [],
    status: row.status,
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function seedToBlogPost(seed: (typeof seedBlogPosts)[number]): BlogPost {
  return {
    id: `seed-${seed.id}`,
    legacyId: seed.id,
    slug: seed.slug,
    tag: seed.tag,
    title: seed.title,
    desc: seed.desc,
    gradient: seed.gradient,
    image: seed.image,
    readTime: seed.readTime,
    intro: seed.intro,
    sections: seed.sections,
    status: 'published',
    publishedAt: null,
    createdAt: undefined,
    updatedAt: undefined,
  };
}

/* -------------------------------------------------------------------- */
/* Public reads (dùng trong server components của /blog, /blog/[slug])  */
/* -------------------------------------------------------------------- */

/** Chỉ bài đã published. Bổ sung seed khi DB thiếu bài. */
export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  if (error) {
    console.error('[blog-posts] getPublishedBlogPosts lỗi, dùng seed:', error.message);
    return [];
  }
  const published = (data ?? []).map((row) => rowToBlogPost(row as BlogPostRow));
  const existingSlugs = new Set(published.map((post) => post.slug));
  return [
    ...published,
    ...seedBlogPosts.filter((post) => !existingSlugs.has(post.slug)).map(seedToBlogPost),
  ];
}

/** 1 bài published theo slug. Fallback về seed nếu không tìm thấy trong DB. */
export async function getPublishedBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    const seed = seedBlogPosts.find((p) => p.slug === slug);
    return seed ? seedToBlogPost(seed) : null;
  }

  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (error) {
    console.error('[blog-posts] getPublishedBlogPostBySlug lỗi:', error.message);
  }
  if (data) return rowToBlogPost(data as BlogPostRow);

  const seed = seedBlogPosts.find((post) => post.slug === slug);
  return seed ? seedToBlogPost(seed) : null;
}

/* -------------------------------------------------------------------- */
/* Admin reads/writes (dùng trong app/admin/blog/**)                    */
/* -------------------------------------------------------------------- */

/** Mọi trạng thái, mới nhất trước. Dùng cho danh sách /admin/blog. */
export async function getAllBlogPostsForAdmin(): Promise<BlogPost[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    if (!isSupabaseAdminConfigured()) {
      console.warn(
        '[blog-posts] Thiếu SUPABASE_SERVICE_ROLE_KEY — admin editor cần biến này để đọc/ghi. Hiện đang hiển thị dữ liệu seed (chỉ đọc).'
      );
    }
    return seedBlogPosts.map(seedToBlogPost);
  }

  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .order('updated_at', { ascending: false });

  if (error) throw new Error(`Không tải được danh sách blog: ${error.message}`);
  return (data ?? []).map((row) => rowToBlogPost(row as BlogPostRow));
}

export async function getBlogPostById(id: string): Promise<BlogPost | null> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return null;

  const { data, error } = await supabase.from(TABLE).select('*').eq('id', id).maybeSingle();
  if (error) throw new Error(`Không tải được bài viết: ${error.message}`);
  return data ? rowToBlogPost(data as BlogPostRow) : null;
}

export async function isSlugTaken(slug: string, excludeId?: string): Promise<boolean> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return false;

  let query = supabase.from(TABLE).select('id').eq('slug', slug);
  if (excludeId) query = query.neq('id', excludeId);

  const { data, error } = await query.limit(1);
  if (error) throw new Error(`Không kiểm tra được slug: ${error.message}`);
  return Boolean(data && data.length > 0);
}

export type SaveResult =
  | { ok: true; post: BlogPost }
  | { ok: false; error: string; field?: keyof BlogPostInput };

function rowPayloadFromInput(input: BlogPostInput, existing?: BlogPost) {
  // published_at: giữ mốc publish gốc, chỉ set now() khi lần đầu chuyển sang published.
  let publishedAt: string | null = existing?.publishedAt ?? null;
  if (input.status === 'published' && !publishedAt) {
    publishedAt = new Date().toISOString();
  }
  if (input.status !== 'published') {
    publishedAt = null;
  }

  return {
    slug: input.slug,
    tag: input.tag,
    title: input.title,
    description: input.desc,
    gradient: input.gradient,
    image_url: input.image,
    read_time: input.readTime,
    intro: input.intro,
    sections: input.sections,
    status: input.status,
    published_at: publishedAt,
  };
}

export async function createBlogPost(input: BlogPostInput): Promise<SaveResult> {
  const parsed = blogPostInputSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { ok: false, error: issue.message, field: issue.path[0] as keyof BlogPostInput };
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return {
      ok: false,
      error: 'Supabase chưa được cấu hình (thiếu SUPABASE_SERVICE_ROLE_KEY trên server).',
    };
  }

  if (await isSlugTaken(parsed.data.slug)) {
    return { ok: false, error: 'Slug đã tồn tại, vui lòng chọn slug khác.', field: 'slug' };
  }

  const { data, error } = await supabase
    .from(TABLE)
    .insert(rowPayloadFromInput(parsed.data))
    .select('*')
    .single();

  if (error) return { ok: false, error: error.message };
  return { ok: true, post: rowToBlogPost(data as BlogPostRow) };
}

export async function updateBlogPost(id: string, input: BlogPostInput): Promise<SaveResult> {
  const parsed = blogPostInputSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { ok: false, error: issue.message, field: issue.path[0] as keyof BlogPostInput };
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return {
      ok: false,
      error: 'Supabase chưa được cấu hình (thiếu SUPABASE_SERVICE_ROLE_KEY trên server).',
    };
  }

  const existing = await getBlogPostById(id);
  if (!existing) return { ok: false, error: 'Không tìm thấy bài viết để cập nhật.' };

  if (await isSlugTaken(parsed.data.slug, id)) {
    return { ok: false, error: 'Slug đã tồn tại, vui lòng chọn slug khác.', field: 'slug' };
  }

  const { data, error } = await supabase
    .from(TABLE)
    .update(rowPayloadFromInput(parsed.data, existing))
    .eq('id', id)
    .select('*')
    .single();

  if (error) return { ok: false, error: error.message };
  return { ok: true, post: rowToBlogPost(data as BlogPostRow) };
}
