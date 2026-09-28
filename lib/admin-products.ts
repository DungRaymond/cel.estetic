import 'server-only';
import type { ProductCategory, ProductData } from '@/app/data/products';
import { getSupabaseAdminClient } from './supabase/server';
import { rowToProduct, type ProductRow } from './products';

export type ProductInput = Omit<ProductData, 'category'> & {
  category: ProductCategory;
};

function payloadFromInput(input: ProductInput) {
  return {
    slug: input.slug,
    img_link: input['img-link'],
    product_name: input['product-name'],
    category: input.category,
    subtitle: input.subtitle || null,
    volume: input.volume || null,
    description: input.description || null,
    result: input.result || null,
    usage: input.usage,
    ingredients: input.ingredients,
    application: input.application,
  };
}

function adminClient() {
  const supabase = getSupabaseAdminClient();
  if (!supabase) throw new Error('Thiếu SUPABASE_SERVICE_ROLE_KEY.');
  return supabase;
}

export async function getAllProductsForAdmin() {
  const { data, error } = await adminClient()
    .from('products')
    .select('slug,img_link,product_name,category,subtitle,volume,description,result,usage,ingredients,application')
    .order('created_at', { ascending: true });
  if (error) throw new Error(`Không tải được sản phẩm: ${error.message}`);
  return (data ?? []).map((row) => rowToProduct(row as ProductRow));
}

export async function getProductForAdmin(slug: string) {
  const { data, error } = await adminClient()
    .from('products')
    .select('slug,img_link,product_name,category,subtitle,volume,description,result,usage,ingredients,application')
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw new Error(`Không tải được sản phẩm: ${error.message}`);
  return data ? rowToProduct(data as ProductRow) : null;
}

export async function createProduct(input: ProductInput) {
  const { data, error } = await adminClient()
    .from('products')
    .insert(payloadFromInput(input))
    .select('slug,img_link,product_name,category,subtitle,volume,description,result,usage,ingredients,application')
    .single();
  if (error) throw new Error(`Không tạo được sản phẩm: ${error.message}`);
  return rowToProduct(data as ProductRow);
}

export async function updateProduct(originalSlug: string, input: ProductInput) {
  const { data, error } = await adminClient()
    .from('products')
    .update(payloadFromInput(input))
    .eq('slug', originalSlug)
    .select('slug,img_link,product_name,category,subtitle,volume,description,result,usage,ingredients,application')
    .single();
  if (error) throw new Error(`Không cập nhật được sản phẩm: ${error.message}`);
  return rowToProduct(data as ProductRow);
}

export async function deleteProduct(slug: string) {
  const { error } = await adminClient().from('products').delete().eq('slug', slug);
  if (error) throw new Error(`Không xoá được sản phẩm: ${error.message}`);
}
