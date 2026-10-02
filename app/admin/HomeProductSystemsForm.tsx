'use client';

import { useActionState, useState } from 'react';
import type { HomeProductSystem } from '@/lib/home-product-systems';
import { saveHomeProductSystemsAction } from './actions';
import { UploadcareImageField } from './blog/components/UploadcareField';
import type { UploadcareAsset } from '@/lib/uploadcare-assets';

const inputStyle = { border: '1px solid #ddd', borderRadius: 8, font: 'inherit', padding: 12, width: '100%' };

export function HomeProductSystemsForm({ initial, assets }: { initial: HomeProductSystem[]; assets: UploadcareAsset[] }) {
  const [systems, setSystems] = useState(initial);
  const [state, action, pending] = useActionState(saveHomeProductSystemsAction, null);
  const update = (index: number, key: keyof HomeProductSystem, value: string) => setSystems((current) => current.map((item, i) => i === index ? { ...item, [key]: value } : item));

  return <form action={action} style={{ display: 'grid', gap: 20 }}>
    <input type="hidden" name="systems" value={JSON.stringify(systems)} />
    {systems.map((system, index) => <fieldset key={index} style={{ background: '#fff', border: '1px solid #ddd', borderRadius: 16, display: 'grid', gap: 12, padding: 18 }}>
      <legend>Khối sản phẩm {index + 1}</legend>
      {(['title', 'subtitle', 'description', 'href', 'color', 'mechanism'] as const).map((key) => <label key={key} style={{ display: 'grid', gap: 6 }}>{key}<input required={key === 'title'} value={system[key]} onChange={(event) => update(index, key, event.target.value)} style={inputStyle} /></label>)}
      <label>Ảnh<UploadcareImageField value={system.img} assets={assets} onChange={(img) => update(index, 'img', img)} /></label>
      <label style={{ display: 'grid', gap: 6 }}>Sản phẩm (JSON: name, href, missing)<textarea rows={5} value={JSON.stringify(system.products, null, 2)} onChange={(event) => { try { setSystems((current) => current.map((item, i) => i === index ? { ...item, products: JSON.parse(event.target.value) } : item)); } catch { /* giữ dữ liệu hợp lệ gần nhất */ } }} style={inputStyle} /></label>
    </fieldset>)}
    {state?.error && <p role="alert" style={{ color: '#b42318' }}>{state.error}</p>}
    <button disabled={pending} style={{ background: '#72383D', border: 0, borderRadius: 999, color: 'white', cursor: 'pointer', font: 'inherit', fontWeight: 700, padding: '14px 24px', width: 'fit-content' }}>{pending ? 'Đang lưu…' : 'Lưu 3 khối'}</button>
  </form>;
}