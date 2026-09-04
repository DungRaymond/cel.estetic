import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let anonClient: SupabaseClient | null = null;
let serviceClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function isSupabaseAdminConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

/**
 * Client dùng khóa anon — chịu RLS (chỉ đọc bài published).
 * Dùng cho public server components: /blog, /blog/[slug].
 */
export function getSupabaseServerClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!anonClient) {
    anonClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { persistSession: false } }
    );
  }
  return anonClient;
}

/**
 * Client dùng service role key — BYPASS RLS hoàn toàn.
 *
 * ⚠️ CHỈ import file này (và gọi hàm này) từ code chạy trên server
 * (server actions, route handlers) — KHÔNG BAO GIỜ từ client component.
 * Các route gọi hàm này (app/admin/**) đã được middleware.ts chặn bằng
 * Basic Auth, nhưng bản thân key này vẫn phải nằm trong biến môi trường
 * server-only (không có tiền tố NEXT_PUBLIC_) và không commit vào git.
 */
export function getSupabaseAdminClient(): SupabaseClient | null {
  if (!isSupabaseAdminConfigured()) return null;
  if (!serviceClient) {
    serviceClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { persistSession: false } }
    );
  }
  return serviceClient;
}
