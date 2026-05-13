'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AdminRoute } from '@/components/AdminRoute';

const sidebarLinks = [
  { label: 'Dashboard', href: '/admin', icon: '📊' },
  { label: 'Manage Products', href: '/admin/products', icon: '📦' },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();

  return (
    <AdminRoute>
      <div className="flex min-h-[calc(100vh-140px)]">
        {/* ── Sidebar ────────────────────────────────── */}
        <aside className="w-64 shrink-0 border-r border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="px-6 py-6">
            <h2 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
              Admin Panel
            </h2>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Manage your store
            </p>
          </div>

          <nav className="flex flex-col gap-1 px-3 pb-6">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                    ${
                      isActive
                        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                        : 'text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'
                    }`}
                >
                  <span className="text-base">{link.icon}</span>
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* ── Main content ───────────────────────────── */}
        <main className="flex-1 overflow-y-auto bg-white p-6 dark:bg-zinc-950 sm:p-8 lg:p-10">
          {children}
        </main>
      </div>
    </AdminRoute>
  );
}
