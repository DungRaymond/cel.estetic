'use client';

import { useRef, useState } from 'react';

const UPLOADCARE_PUBLIC_KEY = process.env.NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY;

type Props = {
  value: string;
  onChange: (url: string) => void;
};

function extractSize(url: string) {
  return url.match(/\/-\/preview\/([^/?#]+)\/?$/)?.[1] ?? '';
}

function withPreviewSize(url: string, size: string) {
  const cleanUrl = url.trim();
  if (!cleanUrl) return '';
  const baseUrl = cleanUrl.replace(/\/-\/preview(?:\/[^/?#]+)?\/?$/, '/-/preview/');
  const cleanSize = size.trim().replace(/^\/+|\/+$/g, '');
  return cleanSize ? `${baseUrl}${cleanSize}/` : baseUrl;
}

export function UploadcareImageField({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState(() => extractSize(value));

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

      const response = await fetch('https://upload.uploadcare.com/base/', {
        method: 'POST',
        body: form,
      });
      if (!response.ok) throw new Error(`Upload thất bại (HTTP ${response.status})`);

      const data = (await response.json()) as { file?: string };
      if (!data.file) throw new Error('Không nhận được file id từ Uploadcare.');

      setImageSize('');
      onChange(`https://4e570zq8og.ucarecd.net/${data.file}/-/preview/`);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Upload thất bại, thử lại.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="shrink-0 rounded-xl border border-[#ded4cc] bg-white px-3 py-2.5 text-sm font-medium text-[#5f514a] hover:bg-[#fbf7f3] disabled:opacity-50"
        >
          {uploading ? 'Đang tải lên…' : 'Chọn ảnh'}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) handleFile(file);
            event.target.value = '';
          }}
        />
      </div>

      <textarea
        value={value}
        onChange={(event) => {
          const nextUrl = event.target.value;
          setImageSize(extractSize(nextUrl));
          onChange(nextUrl);
        }}
        placeholder="Dán URL ảnh Uploadcare hoặc URL ảnh khác..."
        rows={3}
        spellCheck={false}
        className="w-full resize-y rounded-xl border border-[#ded4cc] bg-white px-3 py-2.5 font-mono text-xs leading-6 text-[#332d2a] outline-none transition focus:border-[#9a7768] focus:ring-2 focus:ring-[#f1e5de]"
      />

      <div className="flex flex-wrap items-center gap-3">
        <label className="text-xs font-semibold text-[#6f625b]">Kích thước preview</label>
        <input
          type="text"
          value={imageSize}
          onChange={(event) => {
            const nextSize = event.target.value.replace(/[^0-9xX]/g, '').toLowerCase();
            setImageSize(nextSize);
            onChange(withPreviewSize(value, nextSize));
          }}
          placeholder="1600x900"
          pattern="[0-9]+x[0-9]+"
          inputMode="text"
          className="w-32 rounded-lg border border-[#ded4cc] bg-white px-3 py-2 font-mono text-xs text-[#332d2a] outline-none focus:border-[#9a7768] focus:ring-2 focus:ring-[#f1e5de]"
        />
        <span className="text-xs text-[#9a8d84]">Ví dụ: 1600x900</span>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {value ? (
        <div
          className="h-32 w-full max-w-xs rounded-xl border border-[#eee5de] bg-cover bg-center"
          style={{ backgroundImage: `url("${value}")` }}
        />
      ) : (
        <p className="text-sm text-neutral-500">Chưa có ảnh — sẽ dùng gradient fallback.</p>
      )}
    </div>
  );
}
