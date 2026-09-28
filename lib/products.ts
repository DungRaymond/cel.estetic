import 'server-only';
import productsData from '@/app/data/danh-sach.json';
import type { ProductData } from '@/app/data/products';
import { getSupabaseServerClient } from './supabase/server';

const TABLE = 'products';

export type ProductRow = {
  slug: string;
  img_link: string;
  product_name: string;
  category: ProductData['category'];
  subtitle: string | null;
  volume: string | null;
  description: string | null;
  result: string | null;
  usage: string[];
  ingredients: ProductData['ingredients'];
  application: string[];
};

export function rowToProduct(row: ProductRow): ProductData {
  return {
    slug: row.slug,
    'img-link': row.img_link,
    'product-name': row.product_name,
    category: row.category,
    subtitle: row.subtitle ?? undefined,
    volume: row.volume ?? undefined,
    description: row.description ?? undefined,
    result: row.result ?? undefined,
    usage: row.usage ?? [],
    ingredients: row.ingredients ?? [],
    application: row.application ?? [],
  };
}

export async function getProducts(): Promise<ProductData[]> {
  const fallback = productsData as ProductData[];
  const supabase = getSupabaseServerClient();
  if (!supabase) return fallback;

  const { data, error } = await supabase
    .from(TABLE)
    .select('slug,img_link,product_name,category,subtitle,volume,description,result,usage,ingredients,application')
    .order('created_at', { ascending: true });

  if (error || !data || data.length === 0) {
    if (error) console.error('[products] Supabase read failed, using JSON fallback:', error.message);
    return fallback;
  }

  return (data as ProductRow[]).map(rowToProduct);
}
