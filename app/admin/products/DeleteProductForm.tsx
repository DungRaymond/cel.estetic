'use client';

import { Trash2 } from 'lucide-react';
import { deleteProductAction } from './actions';

export function DeleteProductForm({ slug }: { slug: string }) {
  return <form action={deleteProductAction} onSubmit={(event) => { if (!window.confirm('Xoá sản phẩm này?')) event.preventDefault(); }}><input type="hidden" name="slug" value={slug} /><button type="submit" aria-label="Xoá sản phẩm" style={{ alignItems: 'center', background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: 999, color: '#A0473D', cursor: 'pointer', display: 'inline-flex', justifyContent: 'center', lineHeight: 0, minHeight: 48, minWidth: 48, padding: 9 }}><Trash2 size={15} /></button></form>;
}
