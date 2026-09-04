import { z } from 'zod';

export const blogStatusValues = ['draft', 'published', 'archived'] as const;
export type BlogStatus = (typeof blogStatusValues)[number];

// kebab-case, không dấu, không ký tự đặc biệt
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const blogSectionSchema = z.object({
  heading: z.string().trim().min(1, 'Tiêu đề phần không được để trống'),
  body: z.string().trim().min(1, 'Nội dung phần không được để trống'),
});
export type BlogSection = z.infer<typeof blogSectionSchema>;

export const blogPostInputSchema = z.object({
  title: z.string().trim().min(1, 'Tiêu đề bắt buộc'),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, 'Slug bắt buộc')
    .regex(SLUG_PATTERN, 'Slug phải là kebab-case, không dấu (vd: da-mong-yeu-nen-dung-gi)'),
  tag: z.string().trim().default(''),
  desc: z.string().trim().default(''),
  gradient: z.string().trim().default(''),
  image: z
    .string()
    .trim()
    .default('')
    .refine((val) => val === '' || /^https?:\/\/.+/i.test(val), {
      message: 'URL ảnh không hợp lệ (phải bắt đầu bằng http:// hoặc https://)',
    }),
  readTime: z.string().trim().default(''),
  intro: z.string().trim().default(''),
  sections: z.array(blogSectionSchema).default([]),
  status: z.enum(blogStatusValues).default('draft'),
});
export type BlogPostInput = z.infer<typeof blogPostInputSchema>;

// Shape đầy đủ dùng trong UI — camelCase, khớp với app/data/blog-posts.ts hiện tại
// cộng thêm các field quản trị (id, status, timestamps).
export type BlogPost = BlogPostInput & {
  id: string;
  legacyId?: number | null;
  publishedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

/** Gợi ý slug từ tiêu đề tiếng Việt. Người dùng có thể ghi đè trong editor. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // bỏ dấu
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
