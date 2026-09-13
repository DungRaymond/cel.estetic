import Link from 'next/link';
import { ArrowLeft, FilePenLine, Sparkles } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getBlogPostById } from '@/lib/blog-posts';
import { BlogPostForm } from '../BlogPostForm';
import { getUploadcareAssets } from '@/lib/uploadcare-assets';

export default async function EditBlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getBlogPostById(id);
  if (!post) notFound();
  const assets = await getUploadcareAssets();

  return (
    <main style={{ background: '#EAEAEA', minHeight: 'calc(100vh - 73px)', padding: '0 20px 72px' }}>
      <div style={{ margin: '0 auto', maxWidth: 980 }}>
        <div style={{ padding: '34px 0 28px' }}>
          <Link href="/admin/blog" style={{ alignItems: 'center', color: '#7F7F7F', display: 'inline-flex', fontSize: 12, fontWeight: 800, gap: 7, letterSpacing: '0.08em', textDecoration: 'none', textTransform: 'uppercase' }}>
            <ArrowLeft size={15} />
            Quay lại Journal
          </Link>
          <div style={{ alignItems: 'flex-end', display: 'flex', flexWrap: 'wrap', gap: 20, justifyContent: 'space-between', marginTop: 26 }}>
            <div>
              <div style={{ alignItems: 'center', color: '#9B704D', display: 'flex', fontSize: 11, fontWeight: 800, gap: 8, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                {/* <Sparkles size={14} strokeWidth={1.8} /> */}
                Edit story
              </div>
              <h1 style={{ color: '#080400', fontFamily: 'var(--font-be-vietnam-pro), sans-serif', fontSize: 'clamp(40px, 6vw, 62px)', fontWeight: 400, letterSpacing: '-0.05em', lineHeight: 0.98, margin: '15px 0 12px' }}>
                Chỉnh sửa bài viết
              </h1>
              <p style={{ color: '#7F7F7F', fontSize: 14, lineHeight: 1.7, margin: 0, maxWidth: 620 }}>
                Cập nhật nội dung và hình ảnh cho câu chuyện đang được lưu trong Journal.
              </p>
            </div>
            <FilePenLine color="#72383d" size={42} strokeWidth={1.2} />
          </div>
        </div>

        <section style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 24, boxShadow: '0 16px 42px rgba(70,50,40,0.05)', padding: 'clamp(22px, 4vw, 42px)' }}>
          <div style={{ alignItems: 'center', background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 14, display: 'flex', gap: 12, marginBottom: 28, padding: '12px 15px' }}>
            <span style={{ background: '#72383d', borderRadius: '50%', display: 'block', height: 7, width: 7 }} />
            <span style={{ color: '#7F7F7F', fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{post.slug}</span>
          </div>
          <BlogPostForm mode="edit" id={post.id} initialPost={post} assets={assets} />
        </section>
      </div>
    </main>
  );
}
