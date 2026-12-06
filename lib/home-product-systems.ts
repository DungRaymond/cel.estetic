import 'server-only';
import { unstable_cache } from 'next/cache';
import { CACHE_TAGS, PUBLIC_CACHE_REVALIDATE_SECONDS } from './cache-tags';
import { getSupabaseAdminClient, getSupabaseServerClient } from './supabase/server';

export type ProductSystemProduct = { name: string; href: string; missing?: boolean };
export type HomeProductSystem = {
  color: string;
  title: string;
  subtitle: string;
  description: string;
  products: ProductSystemProduct[];
  mechanism: string;
  img: string;
  href: string;
};

export const defaultHomeProductSystems: HomeProductSystem[] = [
  { color: '#9B704D', title: 'Chăm sóc da tại nhà', subtitle: 'HOME CARE', description: 'Bộ sản phẩm chăm sóc hằng ngày gồm làm sạch, cân bằng, tinh chất, mặt nạ và dưỡng ẩm, giúp duy trì hiệu quả liệu trình chuyên nghiệp.', products: [{ name: 'Pure Foamer', href: '/san-pham', missing: true }, { name: 'Hydra Mist', href: '/san-pham', missing: true }, { name: 'H.A. Perfect', href: '/san-pham', missing: true }, { name: 'EGF Perfect', href: '/san-pham/egf-perfect-30ml' }, { name: 'C Perfect', href: '/san-pham', missing: true }, { name: 'Hydra Care', href: '/san-pham', missing: true }], mechanism: 'Làm sạch · Cân bằng · Tinh chất · Mặt nạ · Dưỡng ẩm', img: 'https://4e570zq8og.ucarecd.net/a05169c7-bd64-4e4b-92ed-651e944ac28d/-/preview/743x557/', href: '/san-pham' },
  { color: '#FFFFFF', title: 'Peel chuyên nghiệp', subtitle: 'PEEL 2.0', description: 'Peel hóa học bề mặt từ các acid trái cây, được lựa chọn theo tình trạng da và thực hiện trong quy trình chuyên nghiệp có kiểm soát.', products: [{ name: 'Flash C Peel', href: '/san-pham', missing: true }, { name: 'Hydra Peel', href: '/san-pham', missing: true }, { name: 'Pure Peel+', href: '/san-pham', missing: true }, { name: 'Whitening Peel+', href: '/san-pham', missing: true }, { name: 'Sensitive Peel', href: '/san-pham', missing: true }, { name: 'Pure Peel', href: '/san-pham', missing: true }], mechanism: 'Dung dịch chuẩn bị · Dung dịch trung hòa', img: 'https://4e570zq8og.ucarecd.net/c2cdbc0b-b097-45b3-aafc-13d357dde0fc/-/preview/743x557/', href: '/lieu-trinh' },
  { color: '#080400', title: 'Vi kim tái tạo', subtitle: 'MICRONEEDLING', description: 'C-PEN III kết hợp serum C-EM chuyên biệt, tạo vi kênh kích thích tái tạo tự nhiên và tăng hấp thu hoạt chất cho da, sẹo, sắc tố, nếp nhăn và da đầu.', products: [{ name: 'C-PEN III', href: '/san-pham', missing: true }, { name: 'C-EM Hyper Pigment', href: '/san-pham', missing: true }, { name: 'C-EM EGF Regen', href: '/san-pham/egf-regen-10-ong-x-5ml' }, { name: 'C-EM BTX Effect', href: '/san-pham/btx-effect-10-ong-x-5ml' }, { name: 'C-EM Hair Growth', href: '/san-pham/hair-growth-10-ong-x-5ml' }], mechanism: 'Thiết bị chuyên nghiệp · Serum đặc trị', img: 'https://4e570zq8og.ucarecd.net/cd295b7e-602b-40e0-92b8-2ab0cc92ee74/-/preview/743x557/', href: '/lien-he' },
];

const TABLE = 'home_product_systems';

const getCachedHomeProductSystems = unstable_cache(
  async (): Promise<HomeProductSystem[]> => {
    const supabase = getSupabaseServerClient();
    if (!supabase) throw new Error('Supabase is not configured.');
    const { data, error } = await supabase.from(TABLE).select('systems').eq('id', 1).maybeSingle();
    if (error) throw new Error(error.message);
    if (!Array.isArray(data?.systems) || data.systems.length !== 3) return defaultHomeProductSystems;
    return data.systems as HomeProductSystem[];
  },
  ['home-product-systems'],
  { tags: [CACHE_TAGS.homeProductSystems], revalidate: PUBLIC_CACHE_REVALIDATE_SECONDS }
);

export async function getHomeProductSystems(): Promise<HomeProductSystem[]> {
  if (!getSupabaseServerClient()) return defaultHomeProductSystems;
  try {
    return await getCachedHomeProductSystems();
  } catch (error) {
    console.error('[home-product-systems] read failed:', error instanceof Error ? error.message : error);
    return defaultHomeProductSystems;
  }
}

export async function saveHomeProductSystems(systems: HomeProductSystem[]) {
  if (systems.length !== 3 || systems.some((system) => !system.title.trim() || !system.img.trim())) throw new Error('Cần đủ 3 khối với tiêu đề và ảnh.');
  const supabase = getSupabaseAdminClient();
  if (!supabase) throw new Error('Supabase chưa cấu hình.');
  const { error } = await supabase.from(TABLE).upsert({ id: 1, systems }, { onConflict: 'id' });
  if (error) throw new Error(error.message);
}