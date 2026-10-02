import { getAllHeroBannersForAdmin } from '@/lib/hero-banners';
import { getUploadcareAssets } from '@/lib/uploadcare-assets';
import { HeroForm } from './HeroForm';

export const dynamic = 'force-dynamic';

export default async function AdminHeroPage() {
  const [banners, assets] = await Promise.all([getAllHeroBannersForAdmin(), getUploadcareAssets()]);
  return (
    <main style={{ background: '#EAEAEA', minHeight: 'calc(100vh - 73px)', padding: '0 20px 72px' }}>
      <div style={{ margin: '0 auto', maxWidth: 980 }}>
        <header style={{ padding: '48px 0 30px' }}>
          <p style={{ color: '#9B704D', fontSize: 11, fontWeight: 800, letterSpacing: '0.16em', margin: 0, textTransform: 'uppercase' }}>Homepage</p>
          <h1 style={{ color: '#080400', fontSize: 'clamp(42px, 7vw, 68px)', fontWeight: 400, letterSpacing: '-0.05em', lineHeight: 1, margin: '16px 0 12px' }}>Hero banner</h1>
          <p style={{ color: '#7F7F7F', fontSize: 14, margin: 0 }}>Đổi ảnh, số lượng và nội dung carousel.</p>
        </header>
        <section style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 20, padding: 'clamp(20px, 4vw, 40px)' }}>
          <HeroForm initialBanners={banners} assets={assets} />
        </section>
      </div>
    </main>
  );
}
