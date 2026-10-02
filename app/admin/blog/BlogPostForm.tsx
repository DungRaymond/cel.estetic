'use client';

import { useActionState, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArrowUpRight, Eye, Save, Smartphone } from 'lucide-react';
import { useFormStatus } from 'react-dom';
import { createBlogPostAction, updateBlogPostAction, type FormState } from './actions';
import { slugify, type BlogPost, type BlogSection, type BlogStatus } from '@/lib/blog-post-schema';
import { UploadcareImageField } from './components/UploadcareField';
import { SectionsEditor } from './components/SectionsEditor';
import type { UploadcareAsset } from '@/lib/uploadcare-assets';

type Props = { mode: 'create' | 'edit'; id?: string; initialPost?: BlogPost; assets?: UploadcareAsset[] };
const initialState: FormState = null;

export function BlogPostForm({ mode, id, initialPost, assets = [] }: Props) {
  const action = mode === 'create' ? createBlogPostAction : updateBlogPostAction.bind(null, id as string);
  const [state, formAction] = useActionState(action, initialState);
  const [title, setTitle] = useState(initialPost?.title ?? '');
  const [slug, setSlug] = useState(initialPost?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(mode === 'edit');
  const [tag, setTag] = useState(initialPost?.tag ?? '');
  const [desc, setDesc] = useState(initialPost?.desc ?? '');
  const [gradient, setGradient] = useState(initialPost?.gradient ?? '');
  const [image, setImage] = useState(initialPost?.image ?? '');
  const [readTime, setReadTime] = useState(initialPost?.readTime ?? '');
  const [intro, setIntro] = useState(initialPost?.intro ?? '');
  const [sections, setSections] = useState<BlogSection[]>(initialPost?.sections ?? []);
  const [status, setStatus] = useState<BlogStatus>(initialPost?.status ?? 'draft');
  const [dirty, setDirty] = useState(false);



  useEffect(() => {
    const handler = (event: BeforeUnloadEvent) => {
      if (!dirty) return;
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);

  const change = <T,>(setter: (value: T) => void) => (value: T) => { setDirty(true); setter(value); };
  const handleTitleChange = (value: string) => {
    setDirty(true);
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  };
  const sectionsJson = useMemo(() => JSON.stringify(sections), [sections]);

  return (
    <form className="admin-blog-editor" action={formAction} onSubmit={() => setDirty(false)} style={{ display: 'grid', gap: 30 }}>
      {state && !state.ok && <div style={noticeError}>{state.error}</div>}
      {state && state.ok && <div style={noticeSuccess}>Đã lưu nội dung thành công.</div>}

      <div style={{ display: 'grid', gap: 30, gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))' }}>
        <div style={{ display: 'grid', gap: 22 }}>
          <div style={sectionTitle}><span>01</span><div><b>Thông tin bài viết</b><small>Title, slug và thông tin hiển thị</small></div></div>
          <Field label="Tiêu đề"><input name="title" value={title} onChange={(e) => handleTitleChange(e.target.value)} required className={inputClass} /></Field>
cods of          <Field label="Slug" hint="Kebab-case, không dấu; hạn chế đổi sau khi đã public."><input name="slug" value={slug} onChange={(e) => { setSlugTouched(true); change(setSlug)(e.target.value); }} required pattern="[a-z0-9]+(-[a-z0-9]+)*" className={inputClass + ' font-mono'} /></Field>
          <div style={{ display: 'grid', gap: 14, gridTemplateColumns: '1fr 1fr' }}>
            <Field label="Chuyên mục"><input name="tag" value={tag} onChange={(e) => change(setTag)(e.target.value)} className={inputClass} /></Field>
            <Field label="Thời gian đọc"><input name="readTime" value={readTime} onChange={(e) => change(setReadTime)(e.target.value)} placeholder="4 phút đọc" className={inputClass} /></Field>
          </div>
          <Field label="Mô tả ngắn"><textarea name="desc" value={desc} onChange={(e) => change(setDesc)(e.target.value)} rows={3} className={inputClass} /></Field>
          <Field label="Ảnh cover"><UploadcareImageField value={image} assets={assets} onChange={change(setImage)} /><input type="hidden" name="image" value={image} /></Field>
          <Field label="Gradient fallback"><input name="gradient" value={gradient} onChange={(e) => change(setGradient)(e.target.value)} placeholder="linear-gradient(135deg, #9B704D, #9B704D)" className={inputClass + ' font-mono'} /><div style={{ background: gradient || '#EAEAEA', borderRadius: 12, height: 54, marginTop: 9, maxWidth: 300 }} /></Field>
          <Field label="Đoạn mở đầu"><textarea name="intro" value={intro} onChange={(e) => change(setIntro)(e.target.value)} rows={5} className={inputClass} /></Field>
        </div>

        <LivePreview title={title} tag={tag} desc={desc} image={image} gradient={gradient} readTime={readTime} intro={intro} sections={sections} />
      </div>

      <div style={{ borderTop: '1px solid #EAEAEA', paddingTop: 26 }}>
        <div style={sectionTitle}><span>02</span><div><b>Nội dung chi tiết</b><small>Thêm ảnh minh họa cho từng phần</small></div></div>
        <SectionsEditor sections={sections} assets={assets} onChange={change(setSections)} />
        <input type="hidden" name="sections" value={sectionsJson} />
      </div>

      <div style={{ alignItems: 'center', borderTop: '1px solid #EAEAEA', display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', paddingTop: 22 }}>
        <Field label="Trạng thái"><select name="status" value={status} onChange={(e) => change(setStatus)(e.target.value as BlogStatus)} className={inputClass}><option value="draft">Bản nháp</option><option value="published">Đăng bài</option><option value="archived">Lưu trữ</option></select></Field>
        <SubmitButton />
      </div>
    </form>
  );
}

function LivePreview({ title, tag, desc, image, gradient, readTime, intro, sections }: { title: string; tag: string; desc: string; image: string; gradient: string; readTime: string; intro: string; sections: BlogSection[] }) {
  return (
    <aside style={{ alignSelf: 'start', background: '#EAEAEA', border: '1px solid #EAEAEA', borderRadius: 20, overflow: 'hidden', position: 'static', top: 22 }}>
      <div style={{ alignItems: 'center', borderBottom: '1px solid #EAEAEA', color: '#7F7F7F', display: 'flex', fontSize: 11, fontWeight: 900, gap: 8, letterSpacing: '0.12em', padding: '14px 16px', textTransform: 'uppercase' }}><Eye size={15} /> Preview bài viết</div>
      <div style={{ background: gradient || '#BFBFBF', minHeight: 170, overflow: 'hidden', position: 'relative' }}>
        {image && <div style={{ backgroundImage: `url("${image}")`, backgroundPosition: 'center', backgroundSize: 'cover', inset: 0, position: 'absolute' }} />}
        <div style={{ background: 'linear-gradient(180deg, transparent 20%, rgba(34,22,18,0.78))', inset: 0, position: 'absolute' }} />
        <div style={{ bottom: 0, color: '#FFFFFF', padding: 16, position: 'absolute' }}><div style={{ fontSize: 10, fontWeight: 900, letterSpacing: '0.13em', marginBottom: 7, textTransform: 'uppercase' }}>{tag || 'CHUYÊN MỤC'}</div><h2 style={{ fontFamily: 'var(--font-be-vietnam-pro), sans-serif', fontSize: 23, fontWeight: 400, lineHeight: 1.08, margin: 0 }}>{title || 'Tiêu đề bài viết'}</h2><div style={{ fontSize: 11, marginTop: 8, opacity: 0.8 }}>{readTime || 'Thời gian đọc'}</div></div>
      </div>
      <div style={{ maxHeight: 520, overflowY: 'auto', padding: 18 }}>
        <p style={{ color: '#7F7F7F', fontSize: 12, lineHeight: 1.65, margin: '0 0 18px' }}>{intro || desc || 'Phần mở đầu sẽ hiển thị tại đây...'}</p>
        {sections.map((section, index) => <section key={index} style={{ borderTop: '1px solid #EAEAEA', padding: '15px 0' }}><h3 style={{ color: '#72383d', fontFamily: 'var(--font-be-vietnam-pro), sans-serif', fontSize: 17, fontWeight: 400, margin: '0 0 7px' }}>{section.heading || 'Tiêu đề phần'}</h3>{section.image && <div style={{ backgroundImage: `url("${section.image}")`, backgroundPosition: 'center', backgroundSize: 'cover', borderRadius: 9, height: 105, marginBottom: 9 }} />}<p style={{ color: '#7F7F7F', fontSize: 12, lineHeight: 1.65, margin: 0 }}>{section.body || 'Nội dung phần sẽ hiển thị tại đây...'}</p></section>)}
      </div>
      <div style={{ alignItems: 'center', borderTop: '1px solid #EAEAEA', color: '#7F7F7F', display: 'flex', fontSize: 11, gap: 7, padding: '12px 16px' }}><Smartphone size={14} /> Xem như trên trang public</div>
    </aside>
  );
}

function SubmitButton() { const { pending } = useFormStatus(); return <button type="submit" disabled={pending} style={{ alignItems: 'center', background: '#72383d', border: 0, borderRadius: 999, color: '#FFFFFF', cursor: pending ? 'wait' : 'pointer', display: 'inline-flex', fontSize: 13, fontWeight: 800, gap: 9, minHeight: 48, padding: '13px 20px' }}><Save size={16} />{pending ? 'Đang lưu...' : 'Lưu bài viết'}<ArrowUpRight size={15} /></button>; }
function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) { return <label style={{ display: 'block' }}><span style={{ color: '#080400', display: 'block', fontSize: 12, fontWeight: 800, letterSpacing: '0.04em', marginBottom: 7 }}>{label}</span>{hint && <span style={{ color: '#7F7F7F', display: 'block', fontSize: 11, lineHeight: 1.5, marginBottom: 7 }}>{hint}</span>}{children}</label>; }

const inputClass = 'w-full rounded-xl border border-[#BFBFBF] bg-white px-3 py-2.5 text-sm text-[#080400] outline-none transition focus:border-[#9B704D] focus:ring-2 focus:ring-[#EAEAEA]';
const sectionTitle = { alignItems: 'center', display: 'flex', gap: 12, marginBottom: 4 };
const noticeError = { background: '#EAEAEA', border: '1px solid #f0c6c0', borderRadius: 12, color: '#a0473d', fontSize: 13, padding: '12px 14px' };
const noticeSuccess = { background: '#EAEAEA', border: '1px solid #cbe6d2', borderRadius: 12, color: '#7F7F7F', fontSize: 13, padding: '12px 14px' };
