'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CoverImage from '@/app/components/CoverImage';
import type { BlogPost } from '@/lib/blog-post-schema';

export default function TreatmentPostGrid({ posts }: { posts: BlogPost[] }) {
  const tags = useMemo(() => ['Tất cả', ...new Set(posts.map((post) => post.tag))], [posts]);
  const [activeTag, setActiveTag] = useState('Tất cả');
  const filteredPosts = activeTag === 'Tất cả' ? posts : posts.filter((post) => post.tag === activeTag);

  return (
    <>
      <div aria-label="Lọc bài viết theo chủ đề" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '0 auto 22px', maxWidth: 1080 }}>
        {tags.map((tag) => (
          <button key={tag} type="button" onClick={() => setActiveTag(tag)} aria-pressed={activeTag === tag} style={{ background: activeTag === tag ? '#080400' : '#FFFFFF', border: '1px solid #080400', borderRadius: 999, color: activeTag === tag ? '#FFFFFF' : '#080400', cursor: 'pointer', fontSize: 12, fontWeight: 800, padding: '9px 15px' }}>
            {tag}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gap: 18, gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', margin: '0 auto', maxWidth: 1080 }}>
        {filteredPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} style={{ backgroundColor: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 8, color: 'inherit', display: 'flex', flexDirection: 'column', minHeight: 410, overflow: 'hidden', textDecoration: 'none' }}>
            <CoverImage src={post.image} alt={post.title} sizes="(min-width: 900px) 33vw, 100vw" unoptimized containerStyle={{ height: 190 }} />
            <div style={{ display: 'flex', flex: 1, flexDirection: 'column', padding: 20 }}>
              <p style={{ color: '#080400', fontSize: 11, fontWeight: 900, letterSpacing: '0.08em', marginBottom: 12, textTransform: 'uppercase' }}>{post.tag}</p>
              <h2 style={{ fontSize: 20, fontWeight: 900, lineHeight: 1.25, margin: '0 0 12px' }}>{post.title}</h2>
              <p style={{ color: '#7F7F7F', fontSize: 14, lineHeight: 1.65, margin: '0 0 20px' }}>{post.desc}</p>
              <span style={{ alignItems: 'center', color: '#080400', display: 'inline-flex', fontSize: 13, fontWeight: 900, gap: 8, marginTop: 'auto' }}>Xem chi tiết <ArrowRight size={16} strokeWidth={2.4} /></span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}