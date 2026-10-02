'use client';

import { useActionState, useState } from 'react';
import { Save } from 'lucide-react';
import { useFormStatus } from 'react-dom';
import type { ProductData } from '@/app/data/products';
import type { UploadcareAsset } from '@/lib/uploadcare-assets';
import { UploadcareImageField } from '@/app/admin/blog/components/UploadcareField';
import { createProductAction, updateProductAction, type ProductFormState } from './actions';

type Props = { mode: 'create' | 'edit'; originalSlug?: string; initialProduct?: ProductData; assets?: UploadcareAsset[] };
const initialState: ProductFormState = null;
const inputClass = 'w-full rounded-xl border border-[#BFBFBF] bg-white px-3 py-2.5 text-sm text-[#080400] outline-none transition focus:border-[#9B704D] focus:ring-2 focus:ring-[#EAEAEA]';
const editorClass = inputClass + ' px-4 py-3';

export function ProductForm({ mode, originalSlug, initialProduct, assets = [] }: Props) {
  const action = mode === 'create' ? createProductAction : updateProductAction.bind(null, originalSlug as string);
  const [state, formAction] = useActionState(action, initialState);
  const [ingredients, setIngredients] = useState(JSON.stringify(initialProduct?.ingredients ?? [], null, 2));
  const [image, setImage] = useState(initialProduct?.['img-link'] ?? '');

  return (
    <form className="admin-blog-editor" action={formAction} style={{ display: 'grid', gap: 20 }}>
      {state && !state.ok && <div style={{ background: '#FDEDEC', borderRadius: 12, color: '#A0473D', padding: '12px 14px' }}>{state.error}</div>}

      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        <Field label="Tên sản phẩm"><input name="productName" defaultValue={initialProduct?.['product-name']} required className={inputClass} /></Field>
        <Field label="Slug"><input name="slug" defaultValue={initialProduct?.slug} required pattern="[a-z0-9]+(-[a-z0-9]+)*" className={`${inputClass} font-mono`} /></Field>
        <Field label="Danh mục"><select name="category" defaultValue={initialProduct?.category ?? 'Perfect'} className={inputClass}><option value="Perfect">Perfect</option><option value="Peel">Peel</option><option value="Ampoule">Ampoule</option></select></Field>
        <Field label="Dung tích"><input name="volume" defaultValue={initialProduct?.volume} className={inputClass} /></Field>
      </div>

      <Field label="Ảnh sản phẩm">
        <UploadcareImageField value={image} assets={assets} onChange={setImage} />
        <input type="hidden" name="imgLink" value={image} required />
      </Field>
      <Field label="Subtitle"><input name="subtitle" defaultValue={initialProduct?.subtitle} className={inputClass} /></Field>
      <Field label="Mô tả"><textarea name="description" defaultValue={initialProduct?.description} rows={4} className={editorClass} /></Field>
      <Field label="Kết quả"><textarea name="result" defaultValue={initialProduct?.result} rows={3} className={editorClass} /></Field>

      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        <Field label="Công dụng — mỗi dòng một mục"><textarea name="usage" defaultValue={initialProduct?.usage.join('\n')} rows={8} className={editorClass} /></Field>
        <Field label="Hướng dẫn — mỗi dòng một bước"><textarea name="application" defaultValue={initialProduct?.application.join('\n')} rows={8} className={editorClass} /></Field>
      </div>

      <Field label="Ingredients — JSON array"><textarea name="ingredients" value={ingredients} onChange={(event) => setIngredients(event.target.value)} rows={12} className={editorClass + ' font-mono'} /></Field>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}><SubmitButton mode={mode} /></div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label style={{ display: 'grid', gap: 7 }}><span style={{ color: '#080400', fontSize: 12, fontWeight: 800 }}>{label}</span>{children}</label>;
}

function SubmitButton({ mode }: { mode: 'create' | 'edit' }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} style={{ alignItems: 'center', background: '#72383D', border: 0, borderRadius: 999, color: '#FFFFFF', cursor: pending ? 'wait' : 'pointer', display: 'inline-flex', gap: 8, minHeight: 48, padding: '13px 20px' }}><Save size={16} />{pending ? 'Đang lưu...' : mode === 'create' ? 'Tạo sản phẩm' : 'Lưu sản phẩm'}</button>;
}
