import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getProductForAdmin } from '@/lib/admin-products';
import { ProductForm } from '../ProductForm';
import { getUploadcareAssets } from '@/lib/uploadcare-assets';

export const dynamic = 'force-dynamic';

export default async function EditProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductForAdmin(slug);
  if (!product) notFound();
  const assets = await getUploadcareAssets();

  return <main style={{ background: '#EAEAEA', minHeight: 'calc(100vh - 73px)', padding: '0 20px 72px' }}><div style={{ margin: '0 auto', maxWidth: 980 }}><div style={{ padding: '34px 0 28px' }}><Link href="/admin/products" style={{ color: '#7F7F7F', fontSize: 12, fontWeight: 800, textDecoration: 'none' }}><ArrowLeft size={15} style={{ verticalAlign: 'middle' }} /> Quay lại sản phẩm</Link><h1 style={{ color: '#080400', fontSize: 'clamp(40px, 6vw, 62px)', fontWeight: 400, letterSpacing: '-0.05em', lineHeight: 0.98, margin: '24px 0 12px' }}>Chỉnh sửa sản phẩm</h1><p style={{ color: '#7F7F7F', fontSize: 13, margin: 0 }}>{product.slug}</p></div><section style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 24, padding: 'clamp(22px, 4vw, 42px)' }}><ProductForm mode="edit" originalSlug={slug} initialProduct={product} assets={assets} /></section></div></main>;
}
