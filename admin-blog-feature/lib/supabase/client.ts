'use client';

import { createClient } from '@supabase/supabase-js';

// Chỉ dùng nếu sau này cần đọc dữ liệu published trực tiếp từ client
// component (ví dụ realtime, infinite scroll). Admin editor trong bộ này
// KHÔNG dùng file này — mọi ghi dữ liệu đi qua server actions với
// service role key (xem lib/supabase/server.ts).
export function createSupabaseBrowserClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
