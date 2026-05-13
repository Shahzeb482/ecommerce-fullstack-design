"use client";

import { useMemo, useState } from "react";

const PLACEHOLDER_IMAGE = "/placeholder.png";

function normalizeImages(value) {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === "string") return value ? [value] : [];
  if (value && typeof value === "object") return Object.values(value).flat().filter(Boolean);
  return [];
}

export default function Product12Gallery({ product }) {
  const productName = product?.name || product?.title || "Product";
  const colors = useMemo(() => {
    const colorKeys = Object.keys(product?.colorOptions ?? {});
    return colorKeys.length ? colorKeys : (product?.colors?.length ? product.colors : []);
  }, [product]);

  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const images = useMemo(() => {
    const raw =
      product?.colorOptions?.[selectedColor]?.images?.length
        ? product.colorOptions[selectedColor].images
        : product?.images?.length
          ? product.images
          : [PLACEHOLDER_IMAGE];
    const normalized = normalizeImages(raw);
    const three = normalized.slice(0, 3);
    return three.length ? three : [PLACEHOLDER_IMAGE];
  }, [product, selectedColor]);

  const mainImage = images[selectedImageIndex] || images[0] || PLACEHOLDER_IMAGE;

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 aspect-square w-full">
        <img
          key={mainImage}
          src={mainImage}
          alt={`${productName}${selectedColor ? ` - ${selectedColor}` : ""}`}
          className="h-full w-full object-contain p-4 transition-opacity duration-300"
        />
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1">
        {images.map((img, idx) => (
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
            <img src={img} alt={`${productName} view ${idx + 1}`} className="h-full w-full object-contain p-1" />
          </button>
        ))}
      </div>

      {colors.length ? (
        <div className="space-y-2">
          <p className="text-sm font-semibold">Colours:</p>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => {
                  setSelectedColor(color);
                  setSelectedImageIndex(0);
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
      ) : null}
    </div>
  );
}

