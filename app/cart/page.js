import Link from "next/link";
import { products } from "@/lib/data";
import { CartItem } from "@/components/CartItem";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

function Breadcrumbs() {
  return (
    <nav className="text-sm text-zinc-500">
      <Link href="/" className="hover:text-zinc-900 dark:hover:text-white">
        Home
      </Link>
      <span className="mx-2">/</span>
      <span className="text-zinc-700 dark:text-zinc-200">Cart</span>
    </nav>
  );
}

export default function CartPage() {
  const cart = [
    { ...products[1], quantity: 1 },
    { ...products[4], quantity: 2 },
    { ...products[8], quantity: 1 },
  ];

  const subtotal = cart.reduce((sum, it) => sum + it.price * (it.quantity ?? 1), 0);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Shopping Cart</h1>
          <div className="mt-2">
            <Breadcrumbs />
          </div>
        </div>
        
      </div>

      <section className="mt-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="hidden grid-cols-12 gap-4 border-b border-zinc-200 pb-4 text-sm font-medium text-zinc-500 md:grid dark:border-zinc-800 dark:text-zinc-400">
          <div className="col-span-6 text-left">Product</div>
          <div className="col-span-2 text-left">Price</div>
          <div className="col-span-2 text-left">Quantity</div>
          <div className="col-span-2 text-left">Subtotal</div>
        </div>

        {cart.map((it) => (
          <CartItem key={it.id} item={it} />
        ))}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Button as={Link} href="/products" variant="outline" className="w-full sm:w-auto">
            Return To Shop
          </Button>
          <Button variant="outline" className="w-full sm:w-auto">
            Update Cart
          </Button>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-lg font-semibold">Coupon Code</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
              Apply a coupon to get discounts (UI only).
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Input placeholder="Enter coupon code" />
              <Button className="sm:w-40">Apply Coupon</Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-lg font-semibold">Cart Total</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-zinc-600 dark:text-zinc-300">Subtotal</span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-600 dark:text-zinc-300">Shipping</span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">Free</span>
              </div>
              <div className="h-px bg-zinc-200 dark:bg-zinc-800" />
              <div className="flex items-center justify-between text-base">
                <span className="font-semibold">Total</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
            </div>
            <Button className="mt-5 w-full h-12">Proceed to Checkout</Button>
          </div>
        </div>
      </section>
    </main>
  );
}

