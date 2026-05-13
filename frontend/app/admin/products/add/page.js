'use client';

import AddProduct from './AddProduct';

export default function AddProductPage() {
  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Add Product</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Create a new product for your catalog
        </p>
      </div>

      <AddProduct />
    </div>
  );
}

