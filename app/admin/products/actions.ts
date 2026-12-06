'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import type { ProductCategory } from '@/app/data/products';
import { createProduct, deleteProduct, updateProduct, type ProductInput } from '@/lib/admin-products';
import { CACHE_TAGS } from '@/lib/cache-tags';

export type ProductFormState = { ok: boolean; error?: string } | null;

function lines(value: FormDataEntryValue | null) {
  return String(value ?? '').split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
}

function inputFromFormData(formData: FormData): ProductInput {
  const rawIngredients = String(formData.get('ingredients') ?? '[]');
  let ingredients: ProductInput['ingredients'];
  try {
    const parsed = JSON.parse(rawIngredients);
    if (!Array.isArray(parsed)) throw new Error();
    ingredients = parsed.map((item) => ({ name: String(item?.name ?? ''), detail: String(item?.detail ?? '') }));
  } catch {
    throw new Error('Ingredients phải là JSON array hợp lệ.');
  }

  return {
    slug: String(formData.get('slug') ?? '').trim(),
    'img-link': String(formData.get('imgLink') ?? '').trim(),
    'product-name': String(formData.get('productName') ?? '').trim(),
    category: String(formData.get('category') ?? 'Perfect') as ProductCategory,
    subtitle: String(formData.get('subtitle') ?? '').trim() || undefined,
    volume: String(formData.get('volume') ?? '').trim() || undefined,
    description: String(formData.get('description') ?? '').trim() || undefined,
    result: String(formData.get('result') ?? '').trim() || undefined,
    usage: lines(formData.get('usage')),
    ingredients,
    application: lines(formData.get('application')),
  };
}

function revalidateProductPaths(oldSlug: string, newSlug?: string) {
  updateTag(CACHE_TAGS.products);
  revalidatePath('/');
  revalidatePath('/san-pham');
  revalidatePath('/api/products');
  revalidatePath('/san-pham/[slug]', 'page');
  revalidatePath('/he-thong-san-pham/[slug]', 'page');
  revalidatePath('/sitemap.xml');
  revalidatePath(`/san-pham/${oldSlug}`);
  if (newSlug) revalidatePath(`/san-pham/${newSlug}`);
}

export async function createProductAction(_prev: ProductFormState, formData: FormData): Promise<ProductFormState> {
  let product;
  try {
    product = await createProduct(inputFromFormData(formData));
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Không tạo được sản phẩm.' };
  }
  revalidateProductPaths(product.slug);
  redirect(`/admin/products/${product.slug}?created=1`);
}

export async function updateProductAction(originalSlug: string, _prev: ProductFormState, formData: FormData): Promise<ProductFormState> {
  let product;
  try {
    product = await updateProduct(originalSlug, inputFromFormData(formData));
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Không cập nhật được sản phẩm.' };
  }
  revalidateProductPaths(originalSlug, product.slug);
  redirect(`/admin/products/${product.slug}?saved=1`);
}

export async function deleteProductAction(formData: FormData) {
  const slug = String(formData.get('slug') ?? '');
  if (!slug) return;
  await deleteProduct(slug);
  revalidateProductPaths(slug);
  redirect('/admin/products?deleted=1');
}
