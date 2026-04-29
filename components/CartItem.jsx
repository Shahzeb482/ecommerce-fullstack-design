"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export function CartItem({ item }) {
  const [qty, setQty] = useState(item.quantity ?? 1);

  const subtotal = useMemo(() => item.price * qty, [item.price, qty]);

  return (
    <div className="border-b border-zinc-200 py-4 dark:border-zinc-800">
      <div className="flex items-start gap-3 md:hidden">
        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900">
          <img
            src={item.images?.[0]}
            alt={item.title}
            className="h-full w-full object-contain p-1"
            loading="lazy"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {item.title}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Price</p>
              <p className="text-sm text-zinc-800 dark:text-zinc-200">${item.price.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Subtotal</p>
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                ${subtotal.toFixed(2)}
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Quantity</p>
            <input
              type="number"
              min="1"
              max="99"
              value={String(qty).padStart(2, "0")}
              onChange={(e) => {
                const val = Math.max(1, parseInt(e.target.value) || 1);
                setQty(val);
              }}
              className="h-10 w-24 rounded-lg border border-zinc-300 bg-white px-3 text-center text-sm font-medium text-zinc-900 outline-none appearance-auto focus:border-red-500 focus:ring-2 focus:ring-red-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 [&::-webkit-inner-spin-button]:opacity-100 [&::-webkit-inner-spin-button]:cursor-pointer [&::-webkit-outer-spin-button]:opacity-100"
            />
          </div>
        </div>
      </div>

      <div className="hidden md:grid md:grid-cols-12 md:items-center md:gap-4">
        <div className="md:col-span-6">
          <div className="flex items-center gap-3">
            <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900">
              <img
                src={item.images?.[0]}
                alt={item.title}
                className="h-full w-full object-contain p-1"
                loading="lazy"
              />
            </div>
            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {item.title}
            </span>
          </div>
        </div>

        <div className="md:col-span-2 text-sm text-zinc-700 dark:text-zinc-200">
          ${item.price.toFixed(2)}
        </div>

        <div className="md:col-span-2">
          <div className="flex items-center">
            <input
              type="number"
              min="1"
              max="99"
              value={String(qty).padStart(2, "0")}
              onChange={(e) => {
                const val = Math.max(1, parseInt(e.target.value) || 1);
                setQty(val);
              }}
              className="h-10 w-20 rounded-lg border border-zinc-300 bg-white px-3 text-center text-sm font-medium text-zinc-900 outline-none appearance-auto focus:border-red-500 focus:ring-2 focus:ring-red-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 [&::-webkit-inner-spin-button]:opacity-100 [&::-webkit-inner-spin-button]:cursor-pointer [&::-webkit-outer-spin-button]:opacity-100"
            />
          </div>
        </div>

        <div className="md:col-span-2 text-right text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          ${subtotal.toFixed(2)}
        </div>
      </div>
    </div>
  );
}

