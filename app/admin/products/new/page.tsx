import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ProductForm } from '../ProductForm';
import { getUploadcareAssets } from '@/lib/uploadcare-assets';

export default async function NewProductPage() {
  const assets = await getUploadcareAssets();
  return <main style={{ background: '#EAEAEA', minHeight: 'calc(100vh - 73px)', padding: '0 20px 72px' }}><div style={{ margin: '0 auto', maxWidth: 980 }}><div style={{ padding: '34px 0 28px' }}><Link href="/admin/products" style={{ color: '#7F7F7F', fontSize: 12, fontWeight: 800, textDecoration: 'none' }}><ArrowLeft size={15} style={{ verticalAlign: 'middle' }} /> Quay lại sản phẩm</Link><h1 style={{ color: '#080400', fontSize: 'clamp(40px, 6vw, 62px)', fontWeight: 400, letterSpacing: '-0.05em', lineHeight: 0.98, margin: '24px 0 12px' }}>Tạo sản phẩm</h1></div><section style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 24, padding: 'clamp(22px, 4vw, 42px)' }}><ProductForm mode="create" assets={assets} /></section></div></main>;
}
