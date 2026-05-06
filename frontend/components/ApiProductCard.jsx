import Link from "next/link";
import Image from "next/image";
import { AddToCartButton } from "@/components/AddToCartButton";

export function ApiProductCard({ product }) {
  return (
    <div className="group flex h-full cursor-pointer flex-col rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition duration-200 hover:scale-[1.03] hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
      <div className="aspect-square overflow-hidden rounded-lg bg-zinc-50 dark:bg-zinc-900">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={300}
          unoptimized
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-3 flex flex-1 flex-col gap-2">
        <h3 className="line-clamp-2 min-h-[40px] text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {product.name}
        </h3>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium capitalize text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {product.category}
          </span>
          <span
            className={`text-[11px] font-medium ${
              product.stock > 0
                ? "text-green-600 dark:text-green-400"
                : "text-red-500"
            }`}
          >
            {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-1">
          <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            ${product.price.toFixed(2)}
          </p>
          <div className="flex items-center gap-2">
            <Link
              href={`/products/${product._id}`}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
            >
              View Details
            </Link>
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
