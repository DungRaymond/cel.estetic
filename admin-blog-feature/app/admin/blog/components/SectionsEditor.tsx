'use client';

import type { BlogSection } from '@/lib/blog-post-schema';

type Props = {
  sections: BlogSection[];
  onChange: (sections: BlogSection[]) => void;
};

export function SectionsEditor({ sections, onChange }: Props) {
  function update(index: number, patch: Partial<BlogSection>) {
    const next = sections.slice();
    next[index] = { ...next[index], ...patch };
    onChange(next);
  }

  function remove(index: number) {
    onChange(sections.filter((_, i) => i !== index));
  }

  function move(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= sections.length) return;
    const next = sections.slice();
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  function add() {
    onChange([...sections, { heading: '', body: '' }]);
  }

  return (
    <div className="space-y-4">
      {sections.map((section, index) => (
        // Lưu ý: key theo index — nếu gặp vấn đề mất focus khi kéo-thả nhiều
        // phần, đổi sang id ổn định (thêm field `id` local, không lưu xuống DB).
        <div key={index} className="rounded-md border border-neutral-200 p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-neutral-500">Phần {index + 1}</span>
            <div className="flex gap-3 text-xs">
              <button
                type="button"
                onClick={() => move(index, -1)}
                disabled={index === 0}
                className="text-neutral-500 hover:text-neutral-900 disabled:opacity-30"
                aria-label="Di chuyển lên"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => move(index, 1)}
                disabled={index === sections.length - 1}
                className="text-neutral-500 hover:text-neutral-900 disabled:opacity-30"
                aria-label="Di chuyển xuống"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-red-600 hover:text-red-800"
              >
                Xóa
              </button>
            </div>
          </div>
          <input
            value={section.heading}
            onChange={(e) => update(index, { heading: e.target.value })}
            placeholder="Tiêu đề phần"
            className="mb-2 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm font-medium focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500"
          />
          <textarea
            value={section.body}
            onChange={(e) => update(index, { body: e.target.value })}
            placeholder="Nội dung (plain text — xuống dòng sẽ được giữ nguyên khi hiển thị)"
            rows={5}
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500"
          />
        </div>
      ))}

      <button
        type="button"
        onClick={add}
        className="rounded-md border border-dashed border-neutral-300 px-4 py-2 text-sm text-neutral-600 hover:border-neutral-400 hover:text-neutral-900"
      >
        + Thêm phần
      </button>
    </div>
  );
}
