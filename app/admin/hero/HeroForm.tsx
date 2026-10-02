'use client';

import { useActionState, useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { UploadcareImageField } from '@/app/admin/blog/components/UploadcareField';
import type { UploadcareAsset } from '@/lib/uploadcare-assets';
import { saveHeroAction } from './actions';
import type { HeroBanner } from '@/lib/hero-banners';

type EditableBanner = Omit<HeroBanner, 'id' | 'sortOrder'>;
const emptyBanner: EditableBanner = { imageUrl: '', href: '/san-pham', eyebrow: '', title: '', description: '', ctaLabel: '', active: true };

export function HeroForm({ initialBanners, assets = [] }: { initialBanners: HeroBanner[]; assets?: UploadcareAsset[] }) {
  const [banners, setBanners] = useState<EditableBanner[]>(initialBanners.map(({ sortOrder: _, id: __, ...banner }) => banner));
  const [state, action, pending] = useActionState(saveHeroAction, null);
  const serialized = JSON.stringify(banners);

  return (
    <form action={action} style={{ display: 'grid', gap: 18 }}>
      {state?.error && <p style={{ background: '#FDEDEC', borderRadius: 10, color: '#A0473D', margin: 0, padding: 12 }}>{state.error}</p>}
      <input type="hidden" name="banners" value={serialized} />
      {banners.map((banner, index) => (
        <fieldset key={index} style={{ border: '1px solid #EAEAEA', borderRadius: 16, display: 'grid', gap: 12, padding: 16 }}>
          <legend style={{ color: '#72383D', fontSize: 13, fontWeight: 800 }}>Banner {index + 1}</legend>
          <UploadcareImageField value={banner.imageUrl} assets={assets} onChange={(imageUrl) => setBanner(index, { imageUrl })} />
          <input aria-label="Link" placeholder="/san-pham/slug" value={banner.href} onChange={(event) => setBanner(index, { href: event.target.value })} style={inputStyle} />
          <input aria-label="Eyebrow" placeholder="Eyebrow (tuỳ chọn)" value={banner.eyebrow} onChange={(event) => setBanner(index, { eyebrow: event.target.value })} style={inputStyle} />
          <input aria-label="Tiêu đề" placeholder="Tiêu đề (tuỳ chọn)" value={banner.title} onChange={(event) => setBanner(index, { title: event.target.value })} style={inputStyle} />
          <textarea aria-label="Mô tả" placeholder="Mô tả (tuỳ chọn)" value={banner.description} onChange={(event) => setBanner(index, { description: event.target.value })} rows={2} style={inputStyle} />
          <input aria-label="Nhãn nút" placeholder="Nhãn nút (tuỳ chọn)" value={banner.ctaLabel} onChange={(event) => setBanner(index, { ctaLabel: event.target.value })} style={inputStyle} />
          <button type="button" onClick={() => setBanners((items) => items.filter((_, itemIndex) => itemIndex !== index))} style={removeButton}>Xoá banner</button>
        </fieldset>
      ))}
      <button type="button" onClick={() => setBanners((items) => [...items, { ...emptyBanner }])} style={addButton}><Plus size={16} /> Thêm banner</button>
      <button type="submit" disabled={pending} style={saveButton}><Save size={16} /> {pending ? 'Đang lưu...' : 'Lưu carousel'}</button>
    </form>
  );

  function setBanner(index: number, patch: Partial<EditableBanner>) {
    setBanners((items) => items.map((item, itemIndex) => itemIndex === index ? { ...item, ...patch } : item));
  }
}

const inputStyle = { border: '1px solid #BFBFBF', borderRadius: 12, padding: '10px 12px', font: 'inherit', outline: 'none', transition: 'border-color 150ms ease, box-shadow 150ms ease', width: '100%' };
const removeButton = { background: '#FDEDEC', border: 0, borderRadius: 8, color: '#A0473D', padding: '10px 12px', width: 'fit-content' };
const addButton = { alignItems: 'center', background: '#FFFFFF', border: '1px solid #72383D', borderRadius: 10, color: '#72383D', display: 'inline-flex', gap: 6, padding: '11px 14px', width: 'fit-content' };
const saveButton = { alignItems: 'center', background: '#72383D', border: 0, borderRadius: 10, color: '#FFFFFF', display: 'inline-flex', gap: 6, justifyContent: 'center', padding: '13px 18px', width: 'fit-content' };
