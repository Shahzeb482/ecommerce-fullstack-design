"use client";

import { useState } from "react";
import { useCartContext } from "@/context/CartContext";

export function AddToCartButton({ product }) {
  const [added, setAdded] = useState(false);

  if (product.stock === 0) {
    return (
      <button
        className="rounded-lg bg-zinc-300 px-3 py-2 text-xs font-semibold text-zinc-500 cursor-not-allowed"
        disabled
      >
        Out of Stock
      </button>
    );
  }

  const { dispatch } = useCartContext();

  const handleClick = () => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <button
      className={`rounded-lg px-3 py-2 text-xs font-semibold text-white transition-colors ${
        added
          ? "bg-green-500 hover:bg-green-600"
          : "bg-red-500 hover:bg-red-600"
      }`}
      onClick={handleClick}
      disabled={added}
    >
      {added ? "Added ✓" : "Add to Cart"}
    </button>
  );
}
