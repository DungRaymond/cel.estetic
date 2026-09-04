'use client';

import { useRef, useState } from 'react';

const UPLOADCARE_PUBLIC_KEY = process.env.NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY;

type Props = {
  value: string;
  onChange: (url: string) => void;
};

/**
 * Upload trực tiếp từ trình duyệt lên Uploadcare (REST base upload API),
 * không cần thêm package npm nào. Sau khi upload xong, lưu URL CDN
 * (https://4e570zq8og.ucarecd.net/<uuid>/) vào field `image` — URL này được submit
 * cùng toàn bộ nội dung bài viết qua server action, lưu vào Supabase.
 *
 * Yêu cầu: NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY trong .env (khóa public, an
 * toàn khi lộ ra client — không phải secret key).
 */
export function UploadcareImageField({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File) {
    if (!UPLOADCARE_PUBLIC_KEY) {
      setError('Thiếu NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY trong .env — không thể upload.');
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const form = new FormData();
      form.append('UPLOADCARE_PUB_KEY', UPLOADCARE_PUBLIC_KEY);
      form.append('UPLOADCARE_STORE', '1');
      form.append('file', file);

      const res = await fetch('https://upload.uploadcare.com/base/', {
        method: 'POST',
        body: form,
      });

      if (!res.ok) throw new Error(`Upload thất bại (HTTP ${res.status})`);

      const data = (await res.json()) as { file?: string };
      if (!data.file) throw new Error('Không nhận được file id từ Uploadcare.');

      onChange(`https://4e570zq8og.ucarecd.net/${data.file}/-/preview/`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload thất bại, thử lại.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="shrink-0 rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium hover:bg-neutral-50 disabled:opacity-50"
        >
          {uploading ? 'Đang tải lên…' : 'Chọn ảnh'}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
            e.target.value = '';
          }}
        />
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://4e570zq8og.ucarecd.net/… hoặc dán URL ảnh khác"
          className="flex-1 rounded-md border border-neutral-300 px-3 py-1.5 text-sm focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {value ? (
        <div
          className="h-32 w-full max-w-xs rounded-md border border-neutral-200 bg-cover bg-center"
          style={{ backgroundImage: `url(${value})` }}
        />
      ) : (
        <p className="text-sm text-neutral-500">Chưa có ảnh — sẽ dùng gradient fallback bên dưới.</p>
      )}
    </div>
  );
}
