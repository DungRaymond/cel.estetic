'use client';

import { ArrowDown, ArrowUp, ImagePlus, Trash2 } from 'lucide-react';
import type { BlogSection } from '@/lib/blog-post-schema';
import { UploadcareImageField } from './UploadcareField';
import type { UploadcareAsset } from '@/lib/uploadcare-assets';

type Props = { sections: BlogSection[]; assets?: UploadcareAsset[]; onChange: (sections: BlogSection[]) => void };

export function SectionsEditor({ sections, assets = [], onChange }: Props) {
  function update(index: number, patch: Partial<BlogSection>) {
    const next = sections.slice();
    next[index] = { ...next[index], ...patch };
    onChange(next);
  }

  function remove(index: number) { onChange(sections.filter((_, i) => i !== index)); }
  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= sections.length) return;
    const next = sections.slice();
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }
  function add() { onChange([...sections, { heading: '', body: '', image: '' }]); }

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {sections.map((section, index) => (
        <article key={index} style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 16, padding: 18 }}>
          <div style={{ alignItems: 'center', display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
            <span style={{ color: '#9B704D', fontSize: 11, fontWeight: 900, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Phần {String(index + 1).padStart(2, '0')}</span>
            <div style={{ alignItems: 'center', display: 'flex', gap: 8 }}>
              <button type="button" onClick={() => move(index, -1)} disabled={index === 0} style={iconButton} aria-label="Di chuyển lên"><ArrowUp size={15} /></button>
              <button type="button" onClick={() => move(index, 1)} disabled={index === sections.length - 1} style={iconButton} aria-label="Di chuyển xuống"><ArrowDown size={15} /></button>
              <button type="button" onClick={() => remove(index)} style={{ ...iconButton, color: '#a65252' }} aria-label="Xóa phần"><Trash2 size={15} /></button>
            </div>
          </div>
          <input value={section.heading} onChange={(e) => update(index, { heading: e.target.value })} placeholder="Tiêu đề phần" className={inputClass} style={{ fontFamily: 'var(--font-be-vietnam-pro), sans-serif', fontSize: 18, marginBottom: 10 }} />
          <textarea value={section.body} onChange={(e) => update(index, { body: e.target.value })} placeholder="Nội dung phần..." rows={5} className={inputClass} style={{ lineHeight: 1.65, marginBottom: 14 }} />
          <div style={{ borderTop: '1px solid #EAEAEA', paddingTop: 14 }}>
            <div style={{ alignItems: 'center', color: '#7F7F7F', display: 'flex', fontSize: 11, fontWeight: 800, gap: 7, letterSpacing: '0.08em', marginBottom: 9, textTransform: 'uppercase' }}><ImagePlus size={14} /> Ảnh minh họa</div>
            <UploadcareImageField value={section.image ?? ''} assets={assets} onChange={(image) => update(index, { image })} />
          </div>
        </article>
      ))}
      <button type="button" onClick={add} style={{ alignItems: 'center', background: '#FFFFFF', border: '1px dashed #BFBFBF', borderRadius: 14, color: '#72383d', cursor: 'pointer', display: 'flex', fontSize: 13, fontWeight: 800, gap: 8, justifyContent: 'center', minHeight: 48, padding: '13px 16px' }}>
        <ImagePlus size={16} /> Thêm phần nội dung
      </button>
    </div>
  );
}

const iconButton = { alignItems: 'center', background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 8, color: '#7F7F7F', cursor: 'pointer', display: 'flex', height: 48, justifyContent: 'center', minHeight: 48, minWidth: 48, width: 48 };
const inputClass = 'w-full rounded-xl border border-[#BFBFBF] bg-white px-3 py-2.5 text-sm text-[#080400] outline-none transition focus:border-[#9B704D] focus:ring-2 focus:ring-[#EAEAEA]';
