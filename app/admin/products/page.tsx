import Link from 'next/link';
import { ArrowUpRight, Package, Plus, Pencil } from 'lucide-react';
import CoverImage from '@/app/components/CoverImage';
import { getAllProductsForAdmin } from '@/lib/admin-products';
import { DeleteProductForm } from './DeleteProductForm';

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage() {
  const products = await getAllProductsForAdmin();

  return (
    <main style={{ background: '#EAEAEA', minHeight: 'calc(100vh - 73px)', padding: '0 20px 72px' }}>
      <div style={{ margin: '0 auto', maxWidth: 1180 }}>
        <section style={{ alignItems: 'flex-end', display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'space-between', padding: '54px 0 38px' }}>
          <div><p style={{ color: '#9B704D', fontSize: 11, fontWeight: 800, letterSpacing: '0.18em', margin: 0, textTransform: 'uppercase' }}>Catalog studio</p><h1 style={{ color: '#080400', fontSize: 'clamp(42px, 7vw, 72px)', fontWeight: 400, letterSpacing: '-0.055em', lineHeight: 0.96, margin: '18px 0 16px' }}>Sản phẩm</h1><p style={{ color: '#7F7F7F', fontSize: 15, lineHeight: 1.7, margin: 0 }}>Quản lý catalog sản phẩm trên Supabase.</p></div>
          <Link href="/admin/products/new" style={{ alignItems: 'center', background: '#72383D', borderRadius: 999, color: '#FFFFFF', display: 'inline-flex', fontSize: 13, fontWeight: 800, gap: 9, minHeight: 48, padding: '14px 20px', textDecoration: 'none' }}><Plus size={17} />Tạo sản phẩm</Link>
        </section>

        <section style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', marginBottom: 34 }}><div style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 18, padding: '19px 20px' }}><Package color="#72383D" size={21} /><p style={{ color: '#7F7F7F', fontSize: 11, fontWeight: 800, letterSpacing: '0.12em', margin: '11px 0', textTransform: 'uppercase' }}>Tổng sản phẩm</p><p style={{ color: '#080400', fontSize: 31, lineHeight: 1, margin: 0 }}>{products.length}</p></div></section>

        <section style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(285px, 1fr))' }}>
          {products.map((product) => <article key={product.slug} style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 20, overflow: 'hidden' }}><CoverImage src={product['img-link']} alt={product['product-name']} sizes="280px" imageStyle={{ objectFit: 'contain' }} containerStyle={{ background: '#FFFFFF', height: 190, margin: 18, width: 'calc(100% - 36px)' }} /><div style={{ padding: '0 19px 18px' }}><p style={{ color: '#9B704D', fontSize: 10, fontWeight: 900, letterSpacing: '0.13em', margin: '0 0 8px', textTransform: 'uppercase' }}>{product.category}</p><h2 style={{ color: '#080400', fontSize: 20, fontWeight: 600, lineHeight: 1.2, margin: '0 0 15px' }}>{product['product-name']}</h2><div style={{ alignItems: 'center', display: 'flex', gap: 8, justifyContent: 'flex-end' }}><Link href={`/admin/products/${product.slug}`} aria-label="Chỉnh sửa sản phẩm" style={{ alignItems: 'center', background: '#72383D', borderRadius: 999, color: '#FFFFFF', display: 'inline-flex', justifyContent: 'center', lineHeight: 0, minHeight: 48, minWidth: 48, padding: 9 }}><Pencil size={15} /></Link><DeleteProductForm slug={product.slug} /></div></div></article>)}
        </section>
        {products.length === 0 && <div style={{ background: '#FFFFFF', borderRadius: 20, padding: 60, textAlign: 'center' }}>Chưa có sản phẩm.</div>}
        <Link href="/san-pham" target="_blank" style={{ alignItems: 'center', color: '#72383D', display: 'inline-flex', fontSize: 13, fontWeight: 800, gap: 5, marginTop: 26, textDecoration: 'none' }}>Mở catalog public <ArrowUpRight size={14} /></Link>
      </div>
    </main>
  );
}
