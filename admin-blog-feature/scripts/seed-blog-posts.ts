/**
 * Seed dữ liệu tĩnh từ app/data/blog-posts.ts vào bảng public.blog_posts,
 * giữ nguyên legacy_id và slug. Idempotent — chạy lại nhiều lần an toàn
 * nhờ upsert theo slug.
 *
 * Cách chạy (sau khi đã tạo bảng bằng migration 0001_blog_posts.sql):
 *   npx tsx scripts/seed-blog-posts.ts
 *
 * Cần trong env: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 */
import { createClient } from '@supabase/supabase-js';
import { blogPosts } from '../app/data/blog-posts';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error('Thiếu NEXT_PUBLIC_SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY trong env.');
  process.exit(1);
}

const supabase = createClient(url, serviceKey);

async function main() {
  let okCount = 0;
  let failCount = 0;

  for (const post of blogPosts) {
    const { error } = await supabase.from('blog_posts').upsert(
      {
        legacy_id: post.id,
        slug: post.slug,
        tag: post.tag,
        title: post.title,
        description: post.desc,
        gradient: post.gradient,
        image_url: post.image,
        read_time: post.readTime,
        intro: post.intro,
        sections: post.sections,
        status: 'published',
        published_at: new Date().toISOString(),
      },
      { onConflict: 'slug' }
    );

    if (error) {
      failCount += 1;
      console.error(`✗ slug="${post.slug}":`, error.message);
    } else {
      okCount += 1;
      console.log(`✓ ${post.slug}`);
    }
  }

  console.log(`\nXong: ${okCount} OK, ${failCount} lỗi.`);
  if (failCount > 0) process.exit(1);
}

main();
