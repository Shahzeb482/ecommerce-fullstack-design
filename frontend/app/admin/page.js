'use client';

import { AdminRoute } from '@/components/AdminRoute';

export default function AdminDashboard() {
  return (
    <AdminRoute>
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8 lg:py-16">
        <h1 className="text-2xl font-semibold mb-4">Admin Dashboard</h1>
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-zinc-600 dark:text-zinc-300">
            Welcome to the admin dashboard. Only users with the admin role can see this page.
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-zinc-200 rounded-lg dark:border-zinc-800">
              <h3 className="font-semibold text-lg">Total Users</h3>
              <p className="text-2xl font-bold mt-2">1,234</p>
            </div>
            <div className="p-4 border border-zinc-200 rounded-lg dark:border-zinc-800">
              <h3 className="font-semibold text-lg">Total Orders</h3>
              <p className="text-2xl font-bold mt-2">567</p>
            </div>
            <div className="p-4 border border-zinc-200 rounded-lg dark:border-zinc-800">
              <h3 className="font-semibold text-lg">Total Revenue</h3>
              <p className="text-2xl font-bold mt-2">$89,012</p>
            </div>
          </div>
        </div>
      </main>
    </AdminRoute>
  );
}
