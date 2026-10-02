import { HomeProductSystemsForm } from '../HomeProductSystemsForm';
import { defaultHomeProductSystems, getHomeProductSystems } from '@/lib/home-product-systems';
import { getUploadcareAssets } from '@/lib/uploadcare-assets';

export const dynamic = 'force-dynamic';

export default async function AdminHomeProductsPage() {
  const [systems, assets] = await Promise.all([getHomeProductSystems(), getUploadcareAssets()]);
  return <main style={{ background: '#EAEAEA', minHeight: 'calc(100vh - 73px)', padding: '32px 20px 72px' }}><div style={{ margin: '0 auto', maxWidth: 900 }}>
    <h1 style={{ fontSize: 36, fontWeight: 500 }}>Khối sản phẩm trang chủ</h1>
    {!systems.length && <p>Chưa có dữ liệu. Migration chưa chạy? Form seed: {defaultHomeProductSystems.length} khối.</p>}
    <HomeProductSystemsForm initial={systems.length === 3 ? systems : defaultHomeProductSystems} assets={assets} />
  </div></main>;
}