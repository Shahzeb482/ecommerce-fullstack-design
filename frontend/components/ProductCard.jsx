import Link from "next/link";
import { SafeImage } from "@/components/SafeImage";

const PLACEHOLDER_IMAGE = "/placeholder.png";

function Stars({ rating = 0 }) {
  const full = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={i < full ? "text-amber-400" : "text-zinc-300 dark:text-zinc-700"}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
      <span className="ml-1 text-xs text-zinc-500">{rating.toFixed(1)}</span>
    </div>
  );
}

export function ProductCard({ product }) {
  const productId = product._id || product.id;
  const productName = product.name || product.title;
  const cover = product.images?.[0] || product.image || PLACEHOLDER_IMAGE;

  return (
    <Link href={`/product/${productId}`} className="block">
      <div className="group flex h-full cursor-pointer flex-col rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition duration-200 hover:scale-[1.03] hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
        <div className="aspect-square overflow-hidden rounded-lg bg-zinc-50 dark:bg-zinc-900">
          <SafeImage
            src={cover}
            fallbackSrc={PLACEHOLDER_IMAGE}
            alt={productName}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>

        <div className="mt-3 flex flex-1 flex-col gap-2">
          <h3 className="line-clamp-2 min-h-[40px] text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {productName}
          </h3>
          <Stars rating={product.rating} />
          <div className="mt-auto flex items-center justify-between gap-3 pt-1">
            <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              ${product.price.toFixed(2)}
            </p>
            <span className="rounded-lg bg-red-500 px-3 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-red-600">
              View
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
