import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Product12Gallery from "./Product12Gallery";

export default async function ProductDetailPage({ params }) {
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

  return (
    <ProtectedRoute>
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8 lg:py-16">
        <div className="mb-6 space-y-2">
          <h1 className="text-2xl font-semibold">Product Details</h1>
          <nav className="text-sm text-zinc-500">
            <Link href="/" className="hover:text-zinc-900 dark:hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/products" className="hover:text-zinc-900 dark:hover:text-white">
              Products
            </Link>
            <span className="mx-2">/</span>
            <span className="text-zinc-700 dark:text-zinc-200">{product.name}</span>
          </nav>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Image / Gallery */}
          {["1", "2"].includes(String(product?._id ?? product?.id ?? "")) ? (
            <Product12Gallery product={product} />
          ) : (
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
              <Image
                src={product.image}
                alt={product.name}
                width={400}
                height={300}
                className="h-full w-full object-cover"
                unoptimized
                priority
              />
            </div>
          )}

          {/* Info */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{product.name}</h2>

            <p className="text-3xl font-bold text-red-500">${product.price.toFixed(2)}</p>

            <div className="flex items-center gap-3">
              <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium capitalize text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {product.category}
              </span>
              <span
                className={`text-sm font-medium ${
                  product.stock > 0 ? "text-green-600 dark:text-green-400" : "text-red-500"
                }`}
              >
                {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{product.description}</p>

            <div className="mt-4">
              <AddToCartButton product={product} />
            </div>

            <Link
              href="/products"
              className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-red-500 hover:text-red-600"
            >
              ← Back to Products
            </Link>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}
