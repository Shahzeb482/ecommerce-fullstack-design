import Link from "next/link";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import ProductDetailsClient from "./ProductDetailsClient";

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
  const product = products.find(
    (item) => item.id.toString() === resolvedParams.id
  );
  if (!product) {
    return (
      <div className="p-10 text-center">Product not found</div>
    );
  }

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8 lg:py-16">
      <div className="mb-6 space-y-2">
        <h1 className="text-2xl font-semibold">Product Details</h1>
        <Breadcrumbs title={product.title} />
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
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
}

