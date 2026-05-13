import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import ProductDetailsClient from "./ProductDetailsClient";
import { ProtectedRoute } from "@/components/ProtectedRoute";

function Breadcrumbs({ title }) {
  return (
    <nav className="text-sm text-zinc-500">
      <Link href="/" className="hover:text-zinc-900 dark:hover:text-white">
        Home
      </Link>
      <span className="mx-2">/</span>
      <Link href="/products" className="hover:text-zinc-900 dark:hover:text-white">
        Products
      </Link>
      <span className="mx-2">/</span>
      <span className="text-zinc-700 dark:text-zinc-200">{title}</span>
    </nav>
  );
}

export default async function ProductDetailsPage({ params }) {
  const resolvedParams = await params;
  let product;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/products/${resolvedParams.id}`,
      { cache: "no-store" }
    );
    if (!res.ok) return notFound();
    product = await res.json();
  } catch {
    return notFound();
  }

  // Fetch related products (same category, exclude current)
  let related = [];
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/products?category=${encodeURIComponent(product.category)}`,
      { cache: "no-store" }
    );
    if (res.ok) {
      const all = await res.json();
      related = all.filter((p) => p._id !== product._id).slice(0, 4);
    }
  } catch {
    // fallback to empty
  }

  return (
    <ProtectedRoute>
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8 lg:py-16">
        <div className="mb-6 space-y-2">
          <h1 className="text-2xl font-semibold">Product Details</h1>
          <Breadcrumbs title={product.name} />
        </div>

        <ProductDetailsClient product={product} />

        <section className="mt-14 space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="h-5 w-2 rounded bg-red-500" aria-hidden="true" />
                <p className="text-sm font-semibold text-red-500">Related</p>
              </div>
              <h2 className="text-2xl font-semibold">Related Products</h2>
            </div>
            <Link href="/products" className="text-sm font-semibold text-red-500 hover:text-red-600">
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      </main>
    </ProtectedRoute>
  );
}
