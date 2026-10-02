'use client';

import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import type { UploadcareAsset } from '@/lib/uploadcare-assets';
import { registerUploadcareAssetAction } from '../media-actions';

type Props = { value: string; assets?: UploadcareAsset[]; onChange: (url: string) => void };
const UPLOADCARE_PUBLIC_KEY = process.env.NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY;

function triggerRipple(event: ReactPointerEvent<HTMLButtonElement>) {
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  const ripple = document.createElement('span');
  const size = Math.max(rect.width, rect.height);
  ripple.className = 'uploadcare-ripple';
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
  button.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
}

function extractSize(url: string) { return url.match(/\/--?\/preview\/([^/?#]+)\/?$/)?.[1] ?? ''; }
function withPreviewSize(url: string, size: string) {
  const cleanUrl = url.trim();
  if (!cleanUrl) return '';
  const baseUrl = cleanUrl.replace(/\/--?\/preview(?:\/[^/?#]+)?\/?$/, '/-/preview/');
  const cleanSize = size.trim().replace(/^\/+|\/+$/g, '');
  return cleanSize ? `${baseUrl}${cleanSize}/` : baseUrl;
}

export function UploadcareImageField({ value, assets = [], onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [openingLibrary, setOpeningLibrary] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState(() => extractSize(value));

  async function handleFile(file: File) {
    if (!UPLOADCARE_PUBLIC_KEY) { setError('Thiếu NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY trong .env — không thể upload.'); return; }
    setUploading(true); setError(null);
    try {
      const form = new FormData();
      form.append('UPLOADCARE_PUB_KEY', UPLOADCARE_PUBLIC_KEY);
      form.append('UPLOADCARE_STORE', '1');
      form.append('file', file);
      const response = await fetch('https://upload.uploadcare.com/base/', { method: 'POST', body: form });
      if (!response.ok) throw new Error(`Upload thất bại (HTTP ${response.status})`);
      const data = (await response.json()) as { file?: string };
      if (!data.file) throw new Error('Không nhận được file id từ Uploadcare.');
      const asset = await registerUploadcareAssetAction(data.file);
      setImageSize('320x240');
      onChange(asset?.thumbnailUrl ?? `https://4e570zq8og.ucarecd.net/${data.file}/-/preview/320x240/`);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Upload thất bại, thử lại.');
    } finally { setUploading(false); }
  }

  function chooseAsset(asset: UploadcareAsset) {
    setImageSize('320x240');
    onChange(asset.thumbnailUrl);
    setOpeningLibrary(false);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start gap-3">
        <button type="button" onClick={() => inputRef.current?.click()} disabled={uploading} onPointerDown={triggerRipple} className="relative min-h-12 min-w-40 shrink-0 overflow-hidden rounded-md border border-[#BFBFBF] bg-white px-5 py-3.5 text-sm font-medium text-[#5f514a] hover:bg-[#FFFFFF] disabled:opacity-50">{uploading ? 'Đang tải lên…' : 'Upload ảnh mới'}</button>
        <button type="button" onClick={() => { setOpeningLibrary(true); setError(null); }} onPointerDown={triggerRipple} className="relative min-h-12 min-w-40 shrink-0 overflow-hidden rounded-md border border-[#72383d] bg-[#72383d] px-5 py-3.5 text-sm font-medium text-white hover:opacity-90">Chọn ảnh đã upload</button>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) handleFile(file); event.target.value = ''; }} />
      </div>

      {openingLibrary && <div className="rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-3">
        <div className="mb-3 flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6f625b]">Thư viện ảnh</span><button type="button" onClick={() => setOpeningLibrary(false)} className="text-xs text-[#7F7F7F]">Đóng</button></div>
        {assets.length ? <div className="grid max-h-72 grid-cols-4 gap-2 overflow-y-auto pr-1 sm:grid-cols-5">
          {assets.map((asset) => <button key={asset.id} type="button" onClick={() => chooseAsset(asset)} title={asset.fileId} className="group overflow-hidden rounded-lg border border-[#EAEAEA] bg-white text-left hover:border-[#72383d]"><img src={asset.thumbnailUrl} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition group-hover:scale-105" /><span className="block truncate px-2 py-1 text-[10px] text-[#7F7F7F]">{asset.fileId}</span></button>)}
        </div> : <p className="text-sm text-neutral-500">Chưa có ảnh trong thư viện. Hãy upload ảnh mới trước.</p>}
      </div>}

      <div className="flex flex-wrap items-center gap-3"><label className="text-xs font-semibold text-[#6f625b]">Kích thước preview</label><input type="text" value={imageSize} onChange={(event) => { const nextSize = event.target.value.replace(/[^0-9xX]/g, '').toLowerCase(); setImageSize(nextSize); onChange(withPreviewSize(value, nextSize)); }} placeholder="1600x900" pattern="[0-9]+x[0-9]+" inputMode="text" className="w-32 rounded-lg border border-[#BFBFBF] bg-white px-3 py-2 font-mono text-xs text-[#080400] outline-none focus:border-[#9B704D] focus:ring-2 focus:ring-[#EAEAEA]" /><span className="text-xs text-[#7F7F7F]">Ảnh thư viện mặc định dùng thumbnail 320x240.</span></div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {value ? <div className="h-32 w-full max-w-xs rounded-xl border border-[#EAEAEA] bg-cover bg-center" style={{ backgroundImage: `url("${value}")` }} /> : <p className="text-sm text-neutral-500">Chưa có ảnh — sẽ dùng gradient fallback.</p>}
    </div>
  );
}