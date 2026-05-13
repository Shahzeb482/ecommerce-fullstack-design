import { use } from 'react';
import EditProduct from './EditProduct';

export default function EditProductPage({ params }) {
  // Next 16: `params` can be a Promise (sync dynamic APIs). Unwrap via React.use().
  const { id: productId } = use(params);

  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Edit Product</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Update product details
        </p>
      </div>

      <EditProduct productId={productId} />
    </div>
  );
}

