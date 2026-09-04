'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
// Next.js 15 / React 19: đổi 2 dòng trên thành
//   import { useActionState as useFormState } from 'react';
//   import { useFormStatus } from 'react-dom';
import { createBlogPostAction, updateBlogPostAction, type FormState } from './actions';
import { slugify, type BlogPost, type BlogSection, type BlogStatus } from '@/lib/blog-post-schema';
import { UploadcareImageField } from './components/UploadcareField';
import { SectionsEditor } from './components/SectionsEditor';

type Props =
  | { mode: 'create'; id?: undefined; initialPost?: undefined }
  | { mode: 'edit'; id: string; initialPost: BlogPost };

const initialState: FormState = null;

export function BlogPostForm({ mode, id, initialPost }: Props) {
  const action = mode === 'create' ? createBlogPostAction : updateBlogPostAction.bind(null, id);
  const [state, formAction] = useFormState(action, initialState);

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

  // Auto-gen slug từ title cho đến khi người dùng tự sửa slug.
  useEffect(() => {
    if (!slugTouched) setSlug(slugify(title));
  }, [title, slugTouched]);

  // Cảnh báo mất dữ liệu nếu rời trang khi form đang dirty (đóng tab/reload).
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (!dirty) return;
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);

  function markDirty<T>(setter: (v: T) => void) {
    return (v: T) => {
      setDirty(true);
      setter(v);
    };
  }

  const sectionsJson = useMemo(() => JSON.stringify(sections), [sections]);

  return (
    <form action={formAction} onSubmit={() => setDirty(false)} className="space-y-6">
      {state && !state.ok && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}
      {state && state.ok && (
        <div className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          Đã lưu.
        </div>
      )}

      <Field label="Tiêu đề">
        <input
          name="title"
          value={title}
          onChange={(e) => markDirty(setTitle)(e.target.value)}
          required
          className={inputClass}
        />
      </Field>

      <Field label="Slug" hint="Tự tạo từ tiêu đề — có thể sửa tay, nhưng tránh đổi slug đã public.">
        <input
          name="slug"
          value={slug}
          onChange={(e) => {
            setSlugTouched(true);
            markDirty(setSlug)(e.target.value);
          }}
          required
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          className={inputClass + ' font-mono'}
        />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Chuyên mục (tag)">
          <input
            name="tag"
            value={tag}
            onChange={(e) => markDirty(setTag)(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Thời gian đọc">
          <input
            name="readTime"
            value={readTime}
            onChange={(e) => markDirty(setReadTime)(e.target.value)}
            placeholder="4 phút đọc"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Mô tả ngắn (desc)" hint="Hiện ở card danh sách blog và trong SEO.">
        <textarea
          name="desc"
          value={desc}
          onChange={(e) => markDirty(setDesc)(e.target.value)}
          rows={2}
          className={inputClass}
        />
      </Field>

      <Field label="Ảnh cover">
        <UploadcareImageField value={image} onChange={markDirty(setImage)} />
        <input type="hidden" name="image" value={image} />
      </Field>

      <Field label="Gradient fallback" hint="CSS gradient — dùng khi không có ảnh cover.">
        <input
          name="gradient"
          value={gradient}
          onChange={(e) => markDirty(setGradient)(e.target.value)}
          placeholder="linear-gradient(135deg, #f5d0c5, #e8a598)"
          className={inputClass + ' font-mono'}
        />
        <div
          className="mt-2 h-16 w-full max-w-xs rounded-md border border-neutral-200"
          style={{ background: gradient || undefined }}
        />
      </Field>

      <Field label="Đoạn mở đầu (intro)">
        <textarea
          name="intro"
          value={intro}
          onChange={(e) => markDirty(setIntro)(e.target.value)}
          rows={3}
          className={inputClass}
        />
      </Field>

      <Field label="Nội dung (sections)">
        <SectionsEditor sections={sections} onChange={markDirty(setSections)} />
        <input type="hidden" name="sections" value={sectionsJson} />
      </Field>

      <Field label="Trạng thái">
        <select
          name="status"
          value={status}
          onChange={(e) => markDirty(setStatus)(e.target.value as BlogStatus)}
          className={inputClass}
        >
          <option value="draft">Nháp</option>
          <option value="published">Đăng bài</option>
          <option value="archived">Lưu trữ</option>
        </select>
      </Field>

      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700 disabled:opacity-50"
    >
      {pending ? 'Đang lưu…' : 'Lưu'}
    </button>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-neutral-800">{label}</span>
      {hint && <span className="mb-1 block text-xs text-neutral-500">{hint}</span>}
      {children}
    </label>
  );
}

const inputClass =
  'w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500';
