"use client";

import { useState } from "react";
import { useCartContext } from "@/context/CartContext";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/ui/QuantitySelector";

const PLACEHOLDER_IMAGE = "/placeholder.png";

// Normalize any image value into a clean array of URLs
const normalizeImages = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === "string") return value ? [value] : [];
  if (typeof value === "object") return Object.values(value).flat().filter(Boolean);
  return [];
};

// Get images for a selected color from colorOptions
// Handles both structures:
// 1. colorOptions.Black.images = ["url1", "url2"]
// 2. colorOptions.Black = ["url1", "url2"]
const getColorImages = (colorOptions, selectedColor) => {
  if (!colorOptions || !selectedColor) return [];
  const colorData = colorOptions[selectedColor];
  if (!colorData) return [];

  // Structure 1: { images: [...] }
  if (colorData.images) return normalizeImages(colorData.images);

  // Structure 2: direct array or string
  return normalizeImages(colorData);
};

export default function ProductDetailsClient({ product }) {
  const productName = product.name || product.title;
  const colors = Object.keys(product.colorOptions ?? {});
  const fallbackColors = product.colors?.length ? product.colors : ["Black", "White"];
  const safeColors = colors.length ? colors : fallbackColors;

  const [selectedColor, setSelectedColor] = useState(safeColors[0]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { cart, dispatch } = useCartContext();

  // Get images for current selected color
  const colorImages = getColorImages(product.colorOptions, selectedColor);

  // Final image list with fallback chain:
  // 1. Color-specific images
  // 2. product.images array
  // 3. product.image single field
  // 4. placeholder
  const currentImages =
    colorImages.length > 0
      ? colorImages
      : product.images?.length
      ? normalizeImages(product.images)
      : product.image
      ? [product.image]
      : [PLACEHOLDER_IMAGE];

  const mainImage = currentImages[selectedImageIndex] || PLACEHOLDER_IMAGE;

  const sizes = product.sizes?.length ? product.sizes : ["S", "M", "L"];
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [qty, setQty] = useState(1);
  const filledStars = Math.min(5, Math.max(0, Math.round(product.rating ?? 0)));
  const reviewCount = product.reviewCount ?? product.reviews ?? 150;
  const inStock = product.inStock ?? true;

  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
      <div>
        <div className="space-y-3">
          {/* Large Main Image */}
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 aspect-square w-full">
            <img
              key={mainImage}
              src={mainImage}
              alt={`${productName} - ${selectedColor}`}
              onError={(e) => { e.target.src = PLACEHOLDER_IMAGE; }}
              className="h-full w-full object-contain p-4 transition-opacity duration-300"
            />
          </div>

          {/* Thumbnail Strip — only shown when multiple images exist */}
          {currentImages.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {currentImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 bg-zinc-50 transition dark:bg-zinc-900 ${
                    selectedImageIndex === idx
                      ? "border-red-500 shadow-md"
                      : "border-zinc-200 hover:border-zinc-400 dark:border-zinc-700"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${productName} view ${idx + 1}`}
                    onError={(e) => { e.target.src = PLACEHOLDER_IMAGE; }}
                    className="h-full w-full object-contain p-1"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <h1 className="text-lg font-semibold text-zinc-900 sm:text-xl md:text-2xl lg:text-3xl dark:text-zinc-100">
            {productName}
          </h1>
          <div className="flex items-center gap-1 text-sm mt-2 mb-3">
            <div className="flex items-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < filledStars ? "text-yellow-400" : "text-zinc-300"}>
                  {i < filledStars ? "★" : "☆"}
                </span>
              ))}
              <span className="text-sm text-zinc-500 ml-2">({reviewCount} Reviews)</span>
            </div>
            <span className="mx-2 text-zinc-300">|</span>
            <span className={`font-medium ${inStock ? "text-green-500" : "text-red-500"}`}>
              {inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>
          <p className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-sm leading-6 text-zinc-600 sm:text-base dark:text-zinc-300">
            {product.description ?? "Premium quality product with modern design."}
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold">Colours:</p>
          <div className="flex flex-wrap gap-2">
            {safeColors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => {
                  setSelectedColor(color);
                  setSelectedImageIndex(0); // reset to first image on color change
                }}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                  selectedColor === color
                    ? "border-red-500 text-red-500"
                    : "border-zinc-300 text-zinc-700 hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-300"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold">Size:</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSelectedSize(s)}
                className={`h-10 w-12 rounded-lg border text-sm ${
                  selectedSize === s
                    ? "border-red-500 bg-red-500 text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <QuantitySelector value={qty} onChange={setQty} />
          {cart.some((item) => item._id === product._id) ? (
            <Link href="/cart" className="w-full sm:w-auto">
              <Button className="h-10 w-full px-4 py-2 sm:px-6 sm:py-3 transition-transform hover:translate-y-[-1px] active:translate-y-0 bg-green-600 hover:bg-green-700 text-white">
                Go to Cart
              </Button>
            </Link>
          ) : (
            <Button
              className="h-10 w-full sm:w-auto px-4 py-2 sm:px-6 sm:py-3 transition-transform hover:translate-y-[-1px] active:translate-y-0"
              onClick={() => {
                dispatch({
                  type: "ADD_TO_CART",
                  payload: {
                    _id: product._id,
                    name: productName,
                    price: product.price,
                    image: mainImage,
                    category: product.category,
                    stock: product.stock,
                    selectedColor,
                    selectedSize,
                    qty,
                  },
                });
              }}
            >
              Add to Cart
            </Button>
          )}
          <button
            type="button"
            aria-label="Add to wishlist"
            className="grid h-10 w-10 place-items-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:-translate-y-[1px] hover:bg-zinc-50 active:translate-y-0 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 21s-7-4.6-9.5-9A5.8 5.8 0 0 1 12 5.7 5.8 5.8 0 0 1 21.5 12c-2.5 4.4-9.5 9-9.5 9z" />
            </svg>
          </button>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-red-500" aria-hidden="true">🚚</span>
              <div>
                <p className="font-semibold text-zinc-900 dark:text-zinc-100">Free Delivery</p>
                <p className="text-zinc-600 dark:text-zinc-300">Enter your postal code for delivery availability.</p>
              </div>
            </div>
            <div className="h-px bg-zinc-200 dark:bg-zinc-800" />
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-red-500" aria-hidden="true">🔁</span>
              <div>
                <p className="font-semibold text-zinc-900 dark:text-zinc-100">Return Delivery</p>
                <p className="text-zinc-600 dark:text-zinc-300">Free 30 days delivery returns. Details.</p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
            Selected: {selectedColor}, {selectedSize}
          </p>
        </div>
      </div>
    </div>
  );
}