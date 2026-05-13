'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

const SIZE_OPTIONS = ['S', 'M', 'L', 'XL', 'XXL'];

function getCookie(name) {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? decodeURIComponent(match[2]) : null;
}

function isNonEmptyString(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function toNumber(v) {
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? n : null;
}

function generateKey() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `key_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function buildColorOptions(pairs) {
  const out = {};
  for (const pair of pairs) {
    const color = pair?.color?.trim();
    const url = pair?.url?.trim();
    if (!color || !url) continue;
    out[color] = { images: [url] };
  }
  return out;
}

function colorOptionsToPairs(colorOptions) {
  if (!colorOptions || typeof colorOptions !== 'object') return [];
  const pairs = [];
  for (const [color, value] of Object.entries(colorOptions)) {
    const url = Array.isArray(value?.images) ? value.images[0] : '';
    pairs.push({ key: generateKey(), color: String(color), url: String(url || '') });
  }
  return pairs;
}

function getFallbackImage(product) {
  if (typeof product?.image === 'string' && product.image.trim()) return product.image.trim();
  if (Array.isArray(product?.images) && product.images.length > 0) return product.images[0] || '';
  return '';
}

export default function EditProduct({ productId }) {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [category, setCategory] = useState('uncategorized');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [rating, setRating] = useState('0');
  const [inStock, setInStock] = useState(true);
  const [sizes, setSizes] = useState([]);
  const [colorPairs, setColorPairs] = useState([{ key: generateKey(), color: '', url: '' }]);

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const token = getCookie('token');
        const apiBase = process.env.NEXT_PUBLIC_API_URL;
        const res = await fetch(`${apiBase}/products/${encodeURIComponent(productId)}`, {
          method: 'GET',
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });
        if (!res.ok) {
          const text = await res.text().catch(() => '');
          throw new Error(text || `Failed to load product (${res.status})`);
        }
        const data = await res.json();
        if (ignore) return;

        const product = data?.data ?? data; // supports {success,data} or direct product
        setCategory(isNonEmptyString(product?.category) ? product.category : 'uncategorized');
        setName(isNonEmptyString(product?.name) ? product.name : '');
        setDescription(isNonEmptyString(product?.description) ? product.description : '');
        setPrice(product?.price ?? '');
        setRating(product?.rating ?? '0');
        setInStock(toNumber(product?.stock) !== null ? Number(product.stock) > 0 : true);
        setSizes(Array.isArray(product?.sizes) ? product.sizes : []);

        const pairs = colorOptionsToPairs(product?.colorOptions);
        if (pairs.length > 0) {
          setColorPairs(pairs);
        } else {
          const fallback = getFallbackImage(product);
          setColorPairs([{ key: generateKey(), color: '', url: fallback }]);
        }
      } catch (e) {
        if (!ignore) setError(e?.message || 'Failed to load product');
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    if (productId) load();
    return () => {
      ignore = true;
    };
  }, [productId]);

  const validation = useMemo(() => {
    const errors = [];

    if (!isNonEmptyString(name)) errors.push('Name is required.');
    if (!isNonEmptyString(description)) errors.push('Description is required.');

    const priceNum = toNumber(price);
    if (priceNum === null || priceNum <= 0) errors.push('Price must be a number greater than 0.');

    const ratingNum = toNumber(rating);
    if (ratingNum === null || ratingNum < 0 || ratingNum > 5) errors.push('Rating must be between 0 and 5.');

    if (!Array.isArray(sizes) || sizes.length === 0) errors.push('Select at least one size.');

    const validPairs = colorPairs.filter((p) => isNonEmptyString(p.color) && isNonEmptyString(p.url));
    if (validPairs.length === 0) errors.push('Add at least one Color Option with an image URL.');

    return { valid: errors.length === 0, errors };
  }, [name, description, price, rating, sizes, colorPairs]);

  const onToggleSize = (size) => {
    setSizes((prev) => (prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]));
  };

  const onAddColorPair = () => {
    setColorPairs((prev) => [...prev, { key: generateKey(), color: '', url: '' }]);
  };

  const onRemoveColorPair = (key) => {
    setColorPairs((prev) => prev.filter((p) => p.key !== key));
  };

  const onUpdateColorPair = (key, patch) => {
    setColorPairs((prev) => prev.map((p) => (p.key === key ? { ...p, ...patch } : p)));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validation.valid) {
      setError(validation.errors[0] || 'Please fix validation errors.');
      return;
    }

    setSubmitting(true);
    try {
      const token = getCookie('token');
      if (!token) throw new Error('Missing auth token. Please log in again.');

      const colorOptions = buildColorOptions(colorPairs);
      const images = Object.values(colorOptions)
        .flatMap((v) => (Array.isArray(v?.images) ? v.images : []))
        .filter(Boolean);

      const payload = {
        name: name.trim(),
        description: description.trim(),
        price: Number(price),
        rating: Number(rating),
        sizes,
        colorOptions,
        images,
        image: images[0] || '',
        stock: inStock ? 50 : 0,
        category: isNonEmptyString(category) ? category : 'uncategorized',
      };

      const apiBase = process.env.NEXT_PUBLIC_API_URL;
      const res = await fetch(`${apiBase}/products/${encodeURIComponent(productId)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.message || `Update failed (${res.status})`);

      router.push('/admin/products');
      router.refresh?.();
    } catch (err) {
      setError(err?.message || 'Failed to update product');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-6 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
        Loading product…
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-6">
      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-950/40 dark:text-red-200">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">Basic info</h2>

          <div className="mt-4 space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-0 focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/30 dark:text-white dark:focus:border-zinc-600"
                placeholder="e.g. Classic Hoodie"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Description</span>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                className="mt-1 w-full resize-none rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-0 focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/30 dark:text-white dark:focus:border-zinc-600"
                placeholder="Write a short product description…"
              />
            </label>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">Pricing & stock</h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Price</span>
              <input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                inputMode="decimal"
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-0 focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/30 dark:text-white dark:focus:border-zinc-600"
                placeholder="e.g. 49.99"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Rating (0–5)</span>
              <input
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                inputMode="decimal"
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-0 focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/30 dark:text-white dark:focus:border-zinc-600"
                placeholder="0"
              />
            </label>

            <label className="col-span-1 flex items-center gap-2 sm:col-span-2">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900 dark:border-zinc-700 dark:text-white"
              />
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">In Stock</span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                (updates stock to {inStock ? '50' : '0'})
              </span>
            </label>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">Sizes</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {SIZE_OPTIONS.map((s) => {
            const active = sizes.includes(s);
            return (
              <button
                key={s}
                type="button"
                onClick={() => onToggleSize(s)}
                className={[
                  'rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors',
                  active
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900'
                    : 'border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/30 dark:text-white dark:hover:bg-zinc-950/50',
                ].join(' ')}
              >
                {s}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Select one or more sizes.</p>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">Color Options</h2>
          <button
            type="button"
            onClick={onAddColorPair}
            className="rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:text-white dark:hover:bg-zinc-950/30"
          >
            + Add color
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {colorPairs.map((pair, idx) => (
            <div
              key={pair.key}
              className="grid grid-cols-1 gap-3 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800 sm:grid-cols-12 sm:items-end"
            >
              <label className="sm:col-span-4">
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Color</span>
                <input
                  value={pair.color}
                  onChange={(e) => onUpdateColorPair(pair.key, { color: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/30 dark:text-white dark:focus:border-zinc-600"
                  placeholder="e.g. Black"
                />
              </label>

              <label className="sm:col-span-7">
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Cloudinary Image URL</span>
                <input
                  value={pair.url}
                  onChange={(e) => onUpdateColorPair(pair.key, { url: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/30 dark:text-white dark:focus:border-zinc-600"
                  placeholder="https://res.cloudinary.com/…"
                />
              </label>

              <div className="sm:col-span-1 sm:flex sm:justify-end">
                <button
                  type="button"
                  onClick={() => onRemoveColorPair(pair.key)}
                  disabled={colorPairs.length === 1}
                  className="w-full rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-rose-900/40 dark:bg-rose-950/40 dark:text-rose-200 dark:hover:bg-rose-950/60"
                  aria-label={`Remove color option ${idx + 1}`}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          Add one or more color + image URL pairs. These are submitted as your product’s `colorOptions`.
        </p>
      </div>

      <div className="flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => router.push('/admin/products')}
          className="rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:text-white dark:hover:bg-zinc-950/30"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {submitting ? 'Saving…' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}

