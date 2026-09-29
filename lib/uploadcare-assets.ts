import 'server-only';
import { getSupabaseAdminClient } from './supabase/server';

const TABLE = 'uploadcare_assets';
const CDN_BASE = 'https://4e570zq8og.ucarecd.net';
const THUMBNAIL_SIZE = '320x240';

export type UploadcareAsset = { id: string; fileId: string; sourceUrl: string; thumbnailUrl: string; createdAt: string };
type AssetRow = { id: string; file_id: string; source_url: string; thumbnail_url: string; created_at: string };

function toAsset(row: AssetRow): UploadcareAsset {
  return { id: row.id, fileId: row.file_id, sourceUrl: row.source_url, thumbnailUrl: row.thumbnail_url, createdAt: row.created_at };
}

export function uploadcareUrl(fileId: string, size = '') {
  const previewSize = size.trim().replace(/^\/+|\/+$/g, '');
  return `${CDN_BASE}/${fileId.trim()}/-/preview/${previewSize ? `${previewSize}/` : ''}`;
}

export async function getUploadcareAssets(): Promise<UploadcareAsset[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return [];

  const assets: AssetRow[] = [];
  const pageSize = 1000;

  for (let from = 0; ; from += pageSize) {
    const { data, error } = await supabase
      .from(TABLE)
      .select('id,file_id,source_url,thumbnail_url,created_at')
      .order('created_at', { ascending: false })
      .range(from, from + pageSize - 1);

    if (error) {
      console.warn('[uploadcare-assets] Could not load media index:', error.message);
      return assets.map(toAsset);
    }

    assets.push(...((data ?? []) as AssetRow[]));
    if (!data || data.length < pageSize) break;
  }

  return assets.map(toAsset);
}

export async function registerUploadcareAsset(fileId: string) {
  const cleanFileId = fileId.trim();
  if (!/^[a-z0-9-]{8,}$/i.test(cleanFileId)) return null;
  const sourceUrl = uploadcareUrl(cleanFileId);
  const thumbnailUrl = uploadcareUrl(cleanFileId, THUMBNAIL_SIZE);
  const supabase = getSupabaseAdminClient();
  if (!supabase) return { id: `local-${cleanFileId}`, fileId: cleanFileId, sourceUrl, thumbnailUrl, createdAt: '' };
  const { data, error } = await supabase.from(TABLE).upsert({ file_id: cleanFileId, source_url: sourceUrl, thumbnail_url: thumbnailUrl }, { onConflict: 'file_id' }).select('id,file_id,source_url,thumbnail_url,created_at').single();
  if (error) { console.warn('[uploadcare-assets] Could not register media:', error.message); return { id: `local-${cleanFileId}`, fileId: cleanFileId, sourceUrl, thumbnailUrl, createdAt: '' }; }
  return toAsset(data as AssetRow);
}