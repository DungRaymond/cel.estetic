'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { CACHE_TAGS } from '@/lib/cache-tags';
import { saveHomeProductSystems, type HomeProductSystem } from '@/lib/home-product-systems';

export async function saveHomeProductSystemsAction(_previous: { error?: string } | null, formData: FormData) {
  try {
    const systems = JSON.parse(String(formData.get('systems') ?? 'null')) as HomeProductSystem[];
    if (!Array.isArray(systems) || systems.length !== 3 || systems.some((item) =>
      !item || typeof item.title !== 'string' || !item.title.trim() || typeof item.img !== 'string' || !item.img.trim() ||
      !Array.isArray(item.products) || item.products.some((product) => !product || typeof product.name !== 'string' || typeof product.href !== 'string' || !product.href.startsWith('/'))
    )) throw new Error('Dữ liệu 3 khối không hợp lệ.');
    await saveHomeProductSystems(systems);
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Không lưu được.' };
  }
  updateTag(CACHE_TAGS.homeProductSystems);
  revalidatePath('/');
  revalidatePath('/admin/home-products');
  redirect('/admin/home-products?saved=1');
}