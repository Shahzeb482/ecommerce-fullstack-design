"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartContext } from "@/context/CartContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function CartPage() {
  const { cart, dispatch } = useCartContext();

  const handleRemove = (id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  };

  const handleClear = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const handleUpdateQuantity = (id, newQty) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, qty: newQty } });
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const grandTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <ProtectedRoute>
        <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8 lg:py-16">
          <h1 className="text-2xl font-semibold">Shopping Cart</h1>
          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <p className="text-zinc-500">Your cart is empty</p>
            <Link
              href="/products"
              className="rounded-lg bg-red-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-600"
            >
              Browse Products
            </Link>
          </div>
        </main>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8 lg:py-16">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Shopping Cart</h1>
          <button
            onClick={handleClear}
            className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
          >
            Clear Cart
          </button>
        </div>

        {/* Cart Items */}
        <section className="mt-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          {/* Table Header */}
          <div className="hidden grid-cols-12 gap-4 border-b border-zinc-200 pb-4 text-sm font-medium text-zinc-500 md:grid dark:border-zinc-800 dark:text-zinc-400">
            <div className="col-span-5 text-left">Product</div>
            <div className="col-span-2 text-left">Price</div>
            <div className="col-span-2 text-left">Quantity</div>
            <div className="col-span-2 text-left">Subtotal</div>
            <div className="col-span-1 text-right">Action</div>
          </div>

          {cart.map((item) => (
            <div
              key={item._id}
              className="border-b border-zinc-200 py-4 dark:border-zinc-800"
            >
              {/* Mobile Layout */}
              <div className="flex items-start gap-3 md:hidden">
                <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={400}
                    height={300}
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {item.name}
                  </p>
                  <div className="mt-1 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-zinc-600 dark:text-zinc-300">${item.price.toFixed(2)}</span>
                      <div className="flex items-center gap-1 border border-zinc-200 dark:border-zinc-700 rounded px-1">
                        <button onClick={() => handleUpdateQuantity(item._id, item.qty - 1)} className="px-2 py-0.5 hover:bg-zinc-100 dark:hover:bg-zinc-800">-</button>
                        <span className="min-w-[1rem] text-center">{item.qty}</span>
                        <button onClick={() => handleUpdateQuantity(item._id, item.qty + 1)} className="px-2 py-0.5 hover:bg-zinc-100 dark:hover:bg-zinc-800">+</button>
                      </div>
                    </div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                  <button
                    onClick={() => handleRemove(item._id)}
                    className="mt-2 text-xs font-medium text-red-500 hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Desktop Layout */}
              <div className="hidden md:grid md:grid-cols-12 md:items-center md:gap-4">
                <div className="md:col-span-5">
                  <div className="flex items-center gap-3">
                    <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={400}
                        height={300}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {item.name}
                    </span>
                  </div>
                </div>
                <div className="md:col-span-2 text-sm text-zinc-700 dark:text-zinc-200">
                  ${item.price.toFixed(2)}
                </div>
                <div className="md:col-span-2 text-sm text-zinc-700 dark:text-zinc-200">
                  <div className="flex items-center gap-1 border border-zinc-200 dark:border-zinc-700 rounded w-max">
                    <button onClick={() => handleUpdateQuantity(item._id, item.qty - 1)} className="px-2 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-800">-</button>
                    <span className="w-6 text-center">{item.qty}</span>
                    <button onClick={() => handleUpdateQuantity(item._id, item.qty + 1)} className="px-2 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-800">+</button>
                  </div>
                </div>
                <div className="md:col-span-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  ${(item.price * item.qty).toFixed(2)}
                </div>
                <div className="md:col-span-1 text-right">
                  <button
                    onClick={() => handleRemove(item._id)}
                    className="text-xs font-medium text-red-500 hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Bottom actions (UI + navigation only) */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-900 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white sm:w-auto"
          >
            <span aria-hidden="true">←</span>
            Return To Shop
          </Link>
          <Link
            href="/products"
            className="inline-flex w-full items-center justify-center rounded-lg border border-zinc-900 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white sm:w-auto"
          >
            Update Cart
          </Link>
        </div>

        {/* Coupon + Cart Total (UI only; totals remain dynamic) */}
        <section className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="text"
                placeholder="Coupon Code"
                className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-4 text-sm text-zinc-900 outline-none transition focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-200"
              />
              <button
                type="button"
                className="h-11 w-full rounded-lg bg-red-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-red-600 sm:w-auto"
              >
                Apply Coupon
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Cart Total</h2>
              <div className="mt-3 h-px bg-zinc-200 dark:bg-zinc-800" />

              <div className="py-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-600 dark:text-zinc-300">Subtotal:</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">${grandTotal.toFixed(2)}</span>
                </div>
                <div className="mt-4 h-px bg-zinc-200 dark:bg-zinc-800" />

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-zinc-600 dark:text-zinc-300">Shipping:</span>
                  <span className="font-medium text-green-600 dark:text-green-400">Free</span>
                </div>
                <div className="mt-4 h-px bg-zinc-200 dark:bg-zinc-800" />

                <div className="mt-4 flex items-center justify-between text-base">
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">Total:</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                className="mt-2 h-11 w-full rounded-lg bg-red-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-red-600"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </section>
      </main>
    </ProtectedRoute>
  );
}
