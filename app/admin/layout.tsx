import type { ReactNode } from 'react';
import Link from 'next/link';

// Nếu app/layout.tsx gốc đã có <html>/<body>, layout này KHÔNG cần khai báo
// lại — Next.js sẽ lồng nó vào bên trong. Nếu project dùng cấu trúc route
// group khác, di chuyển file này cho phù hợp.
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900" style={{ fontFamily: 'var(--font-be-vietnam-pro), sans-serif' }}>
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/admin/blog" className="font-semibold">
            CEL Estetic — Admin
          </Link>
          <nav className="text-sm text-neutral-500">
            <Link href="/admin/home-products" className="hover:text-neutral-900">Trang chủ</Link>
            <Link href="/admin/blog" className="hover:text-neutral-900">
              Blog
            </Link>
            <Link href="/admin/products" className="ml-4 hover:text-neutral-900">
              Sản phẩm
            </Link>
            <Link href="/admin/hero" className="ml-4 hover:text-neutral-900">Hero</Link>
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
