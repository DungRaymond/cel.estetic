'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { CACHE_TAGS } from '@/lib/cache-tags';
import { saveHeroBanners } from '@/lib/hero-banners';

export async function saveHeroAction(_prev: { error?: string } | null, formData: FormData) {
  try {
    const raw = JSON.parse(String(formData.get('banners') ?? '[]'));
    if (!Array.isArray(raw)) throw new Error('Dữ liệu banner không hợp lệ.');
    const banners = raw.map((item) => ({
      imageUrl: String(item.imageUrl ?? '').trim(),
      href: String(item.href ?? '/san-pham').trim() || '/san-pham',
      eyebrow: String(item.eyebrow ?? '').trim(),
      title: String(item.title ?? '').trim(),
      description: String(item.description ?? '').trim(),
      ctaLabel: String(item.ctaLabel ?? '').trim(),
      active: Boolean(item.active),
    })).filter((item) => item.imageUrl);
    await saveHeroBanners(banners);
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Không lưu được banner.' };
  }
  updateTag(CACHE_TAGS.heroBanners);
  revalidatePath('/');
  redirect('/admin/hero?saved=1');
}
