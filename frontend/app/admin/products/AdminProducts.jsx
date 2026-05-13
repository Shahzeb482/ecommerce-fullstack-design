 'use client';
 
 import { useEffect, useMemo, useState } from 'react';
 import Link from 'next/link';
 
function getCookie(name) {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? decodeURIComponent(match[2]) : null;
}

 function formatPrice(value) {
   const num = typeof value === 'number' ? value : Number(value);
   if (Number.isFinite(num)) return `$${num.toFixed(2)}`;
   return '—';
 }
 
 function getProductImage(product) {
   if (!product) return '';
   if (typeof product.image === 'string' && product.image.trim()) return product.image;
   if (Array.isArray(product.images) && product.images.length > 0) return product.images[0] || '';
   return '';
 }
 
 export default function AdminProducts() {
   const [products, setProducts] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState('');
   const [deletingId, setDeletingId] = useState(null);
 
   useEffect(() => {
     let ignore = false;
 
     const load = async () => {
       setLoading(true);
       setError('');
       try {
        const token = getCookie('token');
        const apiBase = process.env.NEXT_PUBLIC_API_URL;
        const res = await fetch(`${apiBase}/products`, {
          method: 'GET',
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });
         if (!res.ok) {
           const text = await res.text().catch(() => '');
           throw new Error(text || `Request failed (${res.status})`);
         }
         const data = await res.json();
         if (!ignore) setProducts(Array.isArray(data) ? data : []);
       } catch (e) {
         if (!ignore) setError(e?.message || 'Failed to load products');
       } finally {
         if (!ignore) setLoading(false);
       }
     };
 
     load();
     return () => {
       ignore = true;
     };
   }, []);
 
   const rows = useMemo(() => {
     return products.map((p) => {
       const id = p?._id ?? p?.id;
       const stock = typeof p?.stock === 'number' ? p.stock : Number(p?.stock ?? 0);
       return {
         raw: p,
         id: String(id ?? ''),
         name: p?.name ?? '—',
         price: formatPrice(p?.price),
         stock,
         imageSrc: getProductImage(p),
       };
     });
   }, [products]);
 
   const handleDelete = async (productId) => {
     if (!productId) return;
     const confirmed = window.confirm('Delete this product? This action cannot be undone.');
     if (!confirmed) return;
 
     setDeletingId(productId);
     setError('');
     try {
      const token = getCookie('token');
      const apiBase = process.env.NEXT_PUBLIC_API_URL;
      const res = await fetch(`${apiBase}/products/${encodeURIComponent(productId)}`, {
         method: 'DELETE',
         headers: token ? { Authorization: `Bearer ${token}` } : undefined,
       });
 
       if (!res.ok) {
         const text = await res.text().catch(() => '');
         throw new Error(text || `Delete failed (${res.status})`);
       }
 
       setProducts((prev) => prev.filter((p) => String(p?._id ?? p?.id) !== String(productId)));
     } catch (e) {
       setError(e?.message || 'Failed to delete product');
     } finally {
       setDeletingId(null);
     }
   };
 
   return (
     <div className="mt-8">
       <div className="flex items-center justify-between gap-4">
         <p className="text-sm text-zinc-500 dark:text-zinc-400">
           {loading ? 'Loading products…' : `${rows.length} product${rows.length === 1 ? '' : 's'}`}
         </p>
         <Link
           href="/admin/products/add"
           className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
         >
           + Add New Product
         </Link>
       </div>
 
       {error ? (
         <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-950/40 dark:text-red-200">
           {error}
         </div>
       ) : null}
 
       <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
         <div className="overflow-x-auto">
           <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-800">
             <thead className="bg-zinc-50 dark:bg-zinc-950/30">
               <tr>
                 <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                   Image
                 </th>
                 <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                   Name
                 </th>
                 <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                   Price
                 </th>
                 <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                   Stock Status
                 </th>
                 <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                   Actions
                 </th>
               </tr>
             </thead>
 
             <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
               {loading ? (
                 <tr>
                   <td colSpan={5} className="px-5 py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
                     Loading…
                   </td>
                 </tr>
               ) : rows.length === 0 ? (
                 <tr>
                   <td colSpan={5} className="px-5 py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
                     No products found.
                   </td>
                 </tr>
               ) : (
                 rows.map((row) => {
                   const inStock = Number.isFinite(row.stock) ? row.stock > 0 : false;
                   const isDeleting = deletingId === row.id;
 
                   return (
                     <tr key={row.id} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-950/20">
                       <td className="px-5 py-4">
                         <div className="h-11 w-11 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/30">
                           {row.imageSrc ? (
                             // eslint-disable-next-line @next/next/no-img-element
                             <img
                               src={row.imageSrc}
                               alt={typeof row.name === 'string' ? row.name : 'Product'}
                               className="h-full w-full object-cover"
                             />
                           ) : (
                             <div className="flex h-full w-full items-center justify-center text-xs text-zinc-400">
                               —
                             </div>
                           )}
                         </div>
                       </td>
 
                       <td className="px-5 py-4">
                         <div className="max-w-[34rem] truncate text-sm font-medium text-zinc-900 dark:text-white">
                           {row.name}
                         </div>
                         <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                           ID: {row.id}
                         </div>
                       </td>
 
                       <td className="px-5 py-4 text-sm font-medium text-zinc-900 dark:text-white">
                         {row.price}
                       </td>
 
                       <td className="px-5 py-4">
                         <span
                           className={[
                             'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold',
                             inStock
                               ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200'
                               : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-200',
                           ].join(' ')}
                         >
                           {inStock ? `In Stock (${row.stock})` : 'Out of Stock'}
                         </span>
                       </td>
 
                       <td className="px-5 py-4">
                         <div className="flex items-center justify-end gap-2">
                           <Link
                             href={`/admin/products/edit/${encodeURIComponent(row.id)}`}
                             className="rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:text-white dark:hover:bg-zinc-950/30"
                           >
                             Edit
                           </Link>
                           <button
                             type="button"
                             onClick={() => handleDelete(row.id)}
                             disabled={isDeleting}
                             className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-rose-900/40 dark:bg-rose-950/40 dark:text-rose-200 dark:hover:bg-rose-950/60"
                           >
                             {isDeleting ? 'Deleting…' : 'Delete'}
                           </button>
                         </div>
                       </td>
                     </tr>
                   );
                 })
               )}
             </tbody>
           </table>
         </div>
       </div>
     </div>
   );
 }

