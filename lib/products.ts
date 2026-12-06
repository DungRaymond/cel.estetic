import 'server-only';
import { unstable_cache } from 'next/cache';
import type { ProductData } from '@/app/data/products';
import { CACHE_TAGS, PUBLIC_CACHE_REVALIDATE_SECONDS } from './cache-tags';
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

const getCachedProducts = unstable_cache(
  async (): Promise<ProductData[]> => {
    const supabase = getSupabaseServerClient();
    if (!supabase) throw new Error('Supabase is not configured.');

    const { data, error } = await supabase
      .from(TABLE)
      .select('slug,img_link,product_name,category,subtitle,volume,description,result,usage,ingredients,application')
      .order('created_at', { ascending: true });

    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => rowToProduct(row as ProductRow));
  },
  ['products'],
  { tags: [CACHE_TAGS.products], revalidate: PUBLIC_CACHE_REVALIDATE_SECONDS }
);

export async function getProducts(): Promise<ProductData[]> {
  if (!getSupabaseServerClient()) {
    console.error("[products] Supabase is not configured.");
    return [];
  }

  try {
    return await getCachedProducts();
  } catch (error) {
    console.error("[products] Supabase read failed:", error instanceof Error ? error.message : error);
    return [];
  }
}
