'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [totalProducts, setTotalProducts] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`);
        if (res.ok) {
          const data = await res.json();
          setTotalProducts(Array.isArray(data) ? data.length : 0);
        }
      } catch (err) {
        console.error('Failed to fetch product stats:', err);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
        Dashboard
      </h1>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Welcome back, {user?.name || 'Admin'}
      </p>

      {/* ── Stats cards ────────────────────────────── */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Total Products */}
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-lg dark:bg-indigo-900/40">
              📦
            </span>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Total Products
            </p>
          </div>
          <p className="mt-4 text-3xl font-bold text-zinc-900 dark:text-white">
            {loadingStats ? (
              <span className="inline-block h-8 w-16 animate-pulse rounded bg-zinc-200 dark:bg-zinc-700" />
            ) : (
              totalProducts
            )}
          </p>
        </div>

        {/* Total Orders — placeholder */}
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-lg dark:bg-emerald-900/40">
              🛒
            </span>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Total Orders
            </p>
          </div>
          <p className="mt-4 text-3xl font-bold text-zinc-900 dark:text-white">
            —
          </p>
          <p className="mt-1 text-xs text-zinc-400">Coming soon</p>
        </div>

        {/* Total Revenue — placeholder */}
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-lg dark:bg-amber-900/40">
              💰
            </span>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Total Revenue
            </p>
          </div>
          <p className="mt-4 text-3xl font-bold text-zinc-900 dark:text-white">
            —
          </p>
          <p className="mt-1 text-xs text-zinc-400">Coming soon</p>
        </div>
      </div>
    </div>
  );
}
