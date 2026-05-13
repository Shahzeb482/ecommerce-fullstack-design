'use client';

import AdminProducts from './AdminProducts';

export default function ManageProductsPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Manage Products
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Create, edit and remove products from your catalog
          </p>
        </div>
      </div>

      <AdminProducts />
    </div>
  );
}
