import 'server-only';
import { unstable_cache } from 'next/cache';
import { CACHE_TAGS, PUBLIC_CACHE_REVALIDATE_SECONDS } from './cache-tags';
import { getSupabaseAdminClient, getSupabaseServerClient } from './supabase/server';

const TABLE = 'hero_banners';

export type HeroBanner = {
  id: string;
  sortOrder: number;
  imageUrl: string;
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  active: boolean;
};

type HeroRow = {
  id: string;
  sort_order: number;
  image_url: string;
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  cta_label: string;
  active: boolean;
};

function toHeroBanner(row: HeroRow): HeroBanner {
  return {
    id: row.id,
    sortOrder: row.sort_order,
    imageUrl: row.image_url,
    href: row.href,
    eyebrow: row.eyebrow ?? '',
    title: row.title ?? '',
    description: row.description ?? '',
    ctaLabel: row.cta_label ?? '',
    active: row.active,
  };
}

const select = 'id,sort_order,image_url,href,eyebrow,title,description,cta_label,active';

const getCachedHeroBanners = unstable_cache(
  async (): Promise<HeroBanner[]> => {
    const supabase = getSupabaseServerClient();
    if (!supabase) throw new Error('Supabase is not configured.');
    const { data, error } = await supabase
      .from(TABLE)
      .select(select)
      .eq('active', true)
      .order('sort_order', { ascending: true });
    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => toHeroBanner(row as HeroRow));
  },
  ['hero-banners'],
  { tags: [CACHE_TAGS.heroBanners], revalidate: PUBLIC_CACHE_REVALIDATE_SECONDS }
);

export async function getHeroBanners(): Promise<HeroBanner[]> {
  if (!getSupabaseServerClient()) return [];
  try {
    return await getCachedHeroBanners();
  } catch (error) {
    console.error('[hero-banners] read failed:', error instanceof Error ? error.message : error);
    return [];
  }
}

export async function getAllHeroBannersForAdmin(): Promise<HeroBanner[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return [];
  const { data, error } = await supabase.from(TABLE).select(select).order('sort_order', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => toHeroBanner(row as HeroRow));
}

export async function saveHeroBanners(banners: Omit<HeroBanner, 'id' | 'sortOrder'>[]) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) throw new Error('Supabase chưa cấu hình.');
  const { error: removeError } = await supabase.from(TABLE).delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (removeError) throw new Error(removeError.message);
  if (!banners.length) return;
  const { error } = await supabase.from(TABLE).insert(banners.map((banner, index) => ({
    sort_order: index,
    image_url: banner.imageUrl,
    href: banner.href || '/san-pham',
    eyebrow: banner.eyebrow,
    title: banner.title,
    description: banner.description,
    cta_label: banner.ctaLabel,
    active: banner.active,
  })));
  if (error) throw new Error(error.message);
}
