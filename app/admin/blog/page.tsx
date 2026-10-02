import Link from 'next/link';
import { ArrowUpRight, BookOpen, Clock3, FileText, Plus } from 'lucide-react';
import { getAllBlogPostsForAdmin } from '@/lib/blog-posts';
import type { BlogStatus } from '@/lib/blog-post-schema';

export const dynamic = 'force-dynamic';

const STATUS_LABEL: Record<BlogStatus, string> = {
  draft: 'Bản nháp',
  published: 'Đã đăng',
  archived: 'Lưu trữ',
};

const STATUS_TONE: Record<BlogStatus, { background: string; color: string; dot: string }> = {
  draft: { background: '#FFFFFF5db', color: '#9B704D', dot: '#9B704D' },
  published: { background: '#EAEAEA', color: '#7F7F7F', dot: '#7F7F7F' },
  archived: { background: '#EAEAEA', color: '#7F7F7F', dot: '#7F7F7F' },
};

function formatDate(value?: string) {
  if (!value) return 'Chưa cập nhật';
  return new Date(value).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default async function AdminBlogListPage() {
  const posts = await getAllBlogPostsForAdmin();
  const publishedCount = posts.filter((post) => post.status === 'published').length;
  const draftCount = posts.filter((post) => post.status === 'draft').length;

  return (
    <main style={{ background: '#EAEAEA', minHeight: 'calc(100vh - 73px)', padding: '0 20px 72px' }}>
      <div style={{ margin: '0 auto', maxWidth: 1180 }}>
        <section style={{ alignItems: 'flex-end', display: 'flex', flexWrap: 'wrap', gap: 28, justifyContent: 'space-between', padding: '54px 0 38px' }}>
          <div>
            <div style={{ alignItems: 'center', color: '#9B704D', display: 'flex', fontSize: 11, fontWeight: 800, gap: 8, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
              {/* <Sparkles size={15} strokeWidth={1.8} /> */}
              Content studio
            </div>
            <h1 style={{ color: '#080400', fontFamily: 'var(--font-be-vietnam-pro), sans-serif', fontSize: 'clamp(42px, 7vw, 72px)', fontWeight: 400, letterSpacing: '-0.055em', lineHeight: 0.96, margin: '18px 0 16px' }}>
              Journal éditorial
            </h1>
            <p style={{ color: '#7F7F7F', fontSize: 15, lineHeight: 1.7, margin: 0, maxWidth: 480 }}>
              Quản lý những câu chuyện, kiến thức và liệu trình làm nên tiếng nói của CEL Estetic.
            </p>
          </div>

          <Link
            href="/admin/blog/new"
            style={{ alignItems: 'center', background: '#72383d', borderRadius: 999, boxShadow: '0 10px 24px rgba(114,56,61,0.16)', color: '#FFFFFF', display: 'inline-flex', fontSize: 13, fontWeight: 800, gap: 10, minHeight: 48, padding: '14px 20px', textDecoration: 'none' }}
          >
            <Plus size={17} strokeWidth={2.3} />
            Tạo bài viết mới
          </Link>
        </section>

        <section style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', marginBottom: 34 }}>
          {[
            { icon: FileText, label: 'Tổng bài viết', value: posts.length, accent: '#72383d' },
            { icon: BookOpen, label: 'Đang hiển thị', value: publishedCount, accent: '#7F7F7F' },
            { icon: Clock3, label: 'Bản nháp', value: draftCount, accent: '#9B704D' },
          ].map(({ icon: Icon, label, value, accent }) => (
            <div key={label} style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 18, display: 'flex', justifyContent: 'space-between', padding: '19px 20px' }}>
              <div>
                <p style={{ color: '#7F7F7F', fontSize: 11, fontWeight: 800, letterSpacing: '0.12em', margin: '0 0 11px', textTransform: 'uppercase' }}>{label}</p>
                <p style={{ color: '#080400', fontFamily: 'var(--font-be-vietnam-pro), sans-serif', fontSize: 31, lineHeight: 1, margin: 0 }}>{value}</p>
              </div>
              <Icon color={accent} size={21} strokeWidth={1.7} />
            </div>
          ))}
        </section>

        {posts.length === 0 ? (
          <section style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 22, padding: '76px 24px', textAlign: 'center' }}>
            <BookOpen color="#9B704D" size={30} strokeWidth={1.5} /> Since Salves or if they ask him to some address his head and shift an exclusive gear on side of the entire debt team. Once he has gone fan, he killed damage. Hello, though life though to kill. I can do she can matter.
            <h2 style={{ color: '#080400', fontFamily: 'var(--font-be-vietnam-pro), sans-serif', fontSize: 30, fontWeight: 400, margin: '18px 0 9px' }}>Chưa có bài viết</h2>
            <p style={{ color: '#7F7F7F', fontSize: 14, margin: '0 auto 22px' }}>Bắt đầu xây dựng bài viết đầu tiên cho Journal.</p>
            <Link href="/admin/blog/new" style={{ color: '#72383d', fontSize: 13, fontWeight: 800, textDecoration: 'none' }}>Tạo bài viết <ArrowUpRight size={14} style={{ verticalAlign: 'middle' }} /></Link>
          </section>
        ) : (
          <section>
            <div style={{ alignItems: 'center', display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
              <h2 style={{ color: '#080400', fontFamily: 'var(--font-be-vietnam-pro), sans-serif', fontSize: 25, fontWeight: 400, margin: 0 }}>Tất cả bài viết</h2>
              <span style={{ color: '#7F7F7F', fontSize: 12 }}>{posts.length} stories</span>
            </div>

            <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(285px, 1fr))' }}>
              {posts.map((post) => {
                const status = post.status ?? 'draft';
                const tone = STATUS_TONE[status];
                return (
                  <Link key={post.id} href={`/admin/blog/${post.id}`} style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 20, color: 'inherit', display: 'flex', flexDirection: 'column', minHeight: 395, overflow: 'hidden', textDecoration: 'none', transition: 'transform 180ms ease, box-shadow 180ms ease' }}>
                    <div style={{ background: `${post.gradient || '#EAEAEA'}`, height: 185, overflow: 'hidden', position: 'relative' }}>
                      {post.image && <div style={{ backgroundImage: `url("${post.image}")`, backgroundPosition: 'center', backgroundSize: 'cover', inset: 0, opacity: 0.93, position: 'absolute' }} />}
                      <div style={{ background: 'linear-gradient(180deg, rgba(30,20,15,0.02), rgba(30,20,15,0.28))', inset: 0, position: 'absolute' }} />
                      <span style={{ background: tone.background, borderRadius: 999, color: tone.color, fontSize: 10, fontWeight: 800, left: 15, letterSpacing: '0.08em', padding: '7px 10px', position: 'absolute', textTransform: 'uppercase', top: 15 }}>
                        <span style={{ background: tone.dot, borderRadius: '50%', display: 'inline-block', height: 6, marginRight: 6, width: 6 }} />
                        {STATUS_LABEL[status]}
                      </span>
                      <span style={{ alignItems: 'center', background: 'rgba(255,255,255,0.88)', borderRadius: '50%', color: '#72383d', display: 'flex', height: 34, justifyContent: 'center', position: 'absolute', right: 15, top: 15, width: 34 }}>
                        <ArrowUpRight size={17} strokeWidth={1.8} />
                      </span>
                    </div>

                    <div style={{ display: 'flex', flex: 1, flexDirection: 'column', padding: '19px 19px 18px' }}>
                      <p style={{ color: '#9B704D', fontSize: 10, fontWeight: 900, letterSpacing: '0.13em', margin: '0 0 11px', textTransform: 'uppercase' }}>{post.tag || 'Chưa phân loại'}</p>
                      <h3 style={{ color: '#080400', fontFamily: 'var(--font-be-vietnam-pro), sans-serif', fontSize: 23, fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.14, margin: 0 }}>{post.title}</h3>
                      <p style={{ color: '#7F7F7F', display: '-webkit-box', fontSize: 13, lineHeight: 1.55, margin: '12px 0 17px', overflow: 'hidden', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2 }}>{post.desc}</p>
                      <div style={{ alignItems: 'center', borderTop: '1px solid #EAEAEA', color: '#7F7F7F', display: 'flex', fontSize: 11, justifyContent: 'space-between', marginTop: 'auto', paddingTop: 13 }}>
                        <span>Cập nhật {formatDate(post.updatedAt)}</span>
                        <span style={{ color: '#72383d', fontWeight: 800 }}>Chỉnh sửa</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
    
  );
}
