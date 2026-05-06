import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/Button";
import { ProtectedRoute } from "@/components/ProtectedRoute";

function SectionHeader({ title, action }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="h-5 w-2 rounded bg-red-500" aria-hidden="true" />
          <p className="text-sm font-semibold text-red-500">Today’s</p>
        </div>
        <h2 className="text-2xl font-semibold">{title}</h2>
      </div>
      {action}
    </div>
  );
}

function Countdown() {
  const items = [
    { label: "Days", value: "03" },
    { label: "Hours", value: "23" },
    { label: "Min", value: "19" },
    { label: "Sec", value: "56" },
  ];
  return (
    <div className="flex items-center gap-3">
      {items.map((it, idx) => (
        <div key={it.label} className="flex items-center gap-3">
          <div className="text-center">
            <p className="text-[10px] font-semibold text-zinc-500">{it.label}</p>
            <p className="text-lg font-semibold">{it.value}</p>
          </div>
          {idx !== items.length - 1 ? (
            <span className="text-red-500" aria-hidden="true">
              :
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

const categories = [
  { name: "Electronics", icon: "💻", slug: "electronics" },
  { name: "Fashion", icon: "🧥", slug: "fashion" },
  { name: "Sports", icon: "⚽", slug: "sports" },
  { name: "Home", icon: "🏡", slug: "home" },
];

const sidebar = [
  "Woman’s Fashion",
  "Men’s Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby’s & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

export default async function Home() {
  let products = [];
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + '/products', {
      cache: 'no-store',
    });
    if (res.ok) products = await res.json();
  } catch {
    // fallback to empty
  }

  const flash = products.slice(0, 7);
  const best = products.slice(0, 8);
  const explore = products.slice(0, 8);

  return (
    <ProtectedRoute>
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8 lg:py-16">
      <section className="grid gap-6 lg:grid-cols-12">
        <aside className="hidden rounded-xl border border-zinc-200 bg-white p-4 lg:col-span-3 lg:block dark:border-zinc-800 dark:bg-zinc-950">
          <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-200">
            {sidebar.map((item) => (
              <li key={item} className="flex items-center justify-between">
                <span className="hover:text-zinc-900 dark:hover:text-white">{item}</span>
                <span className="text-zinc-400">›</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="lg:col-span-9">
          <div className="relative overflow-hidden rounded-xl bg-zinc-950 text-white">
            <div className="grid gap-6 p-8 md:grid-cols-2 md:items-center">
              <div className="space-y-4">
                <p className="text-sm font-semibold text-white/80">iPhone 14 Series</p>
                <h1 className="text-3xl font-semibold leading-tight md:text-4xl">
                  Up to 10% off Voucher
                </h1>
                <div className="flex flex-wrap gap-3">
                  <Button as={Link} href="/products" size="lg" className="bg-red-500 hover:bg-red-600">
                    Shop Now
                  </Button>
                  <Button
                    as={Link}
                    href="/products"
                    size="lg"
                    variant="outline"
                    className="border-white/25 bg-transparent text-white hover:bg-white/10 dark:border-white/25"
                  >
                    View Products
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80"
                    alt="Banner"
                    className="h-full w-full object-cover opacity-95"
                    loading="lazy"
                  />
                </div>
                <div className="absolute bottom-3 left-3 flex gap-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-2 w-2 rounded-full ${i === 2 ? "bg-red-500" : "bg-white/40"}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14 space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader title="Flash Sales" />
          <Countdown />
        </div>
        <div className="-mx-4 overflow-x-auto px-4">
          <div className="flex w-max gap-4 pb-2">
            {flash.map((p) => (
              <div key={p._id} className="w-[260px]">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-14 space-y-6">
        <SectionHeader
          title="Browse By Category"
          action={
            <Button as={Link} href="/products" variant="outline">
              View All
            </Button>
          }
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {categories.map((c) => (
            <Link
              key={c.name}
              href={`/products?category=${c.slug}`}
              className="group rounded-xl border border-zinc-200 bg-white p-4 text-center shadow-sm transition hover:border-red-500/40 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-zinc-50 text-2xl dark:bg-zinc-900">
                {c.icon}
              </div>
              <p className="mt-3 text-sm font-medium text-zinc-900 group-hover:text-red-500 dark:text-zinc-100">
                {c.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 space-y-6">
        <SectionHeader
          title="Best Selling Products"
          action={
            <Button as={Link} href="/products">
              View All
            </Button>
          }
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {best.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="relative overflow-hidden rounded-xl bg-zinc-950 text-white">
          <div className="grid items-center gap-6 px-8 py-10 md:grid-cols-2">
            {/* LEFT — Text Content */}
            <div className="space-y-6">
              <p className="text-sm font-semibold text-green-400">Categories</p>

              <h2 className="text-3xl font-bold leading-tight md:text-4xl">
                Enhance Your <br /> Music Experience
              </h2>

              {/* Static Countdown Timer */}
              <div className="flex items-center gap-4">
                {[
                  { label: "Hours", value: "22" },
                  { label: "Days", value: "05" },
                  { label: "Minutes", value: "59" },
                  { label: "Seconds", value: "35" },
                ].map((item, idx, arr) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="flex flex-col items-center justify-center h-14 w-14 rounded-full bg-white text-zinc-950 text-center">
                      <span className="text-lg font-bold leading-none">
                        {item.value}
                      </span>
                      <span className="text-[9px] font-medium mt-0.5">
                        {item.label}
                      </span>
                    </div>
                    {idx !== arr.length - 1 && (
                      <span className="text-green-400 text-xl font-bold">:</span>
                    )}
                  </div>
                ))}
              </div>

              <button className="rounded-lg bg-green-500 hover:bg-green-600 px-6 py-3 text-sm font-semibold text-white transition" >
                Buy Now!
              </button>
            </div>

            {/* RIGHT — Speaker Image */}
            <div className="flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80"
                alt="JBL Bluetooth Speaker"
                className="h-auto max-h-64 w-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14 space-y-6">
        <SectionHeader
          title="Explore Our Products"
          action={
            <div className="flex items-center gap-2">
              <button className="h-9 w-9 rounded-full border border-zinc-300 flex items-center justify-center hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 transition">
                ←
              </button>
              <button className="h-9 w-9 rounded-full border border-zinc-300 flex items-center justify-center hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 transition">
                →
              </button>
            </div>
          }
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {explore.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Button
            as={Link}
            href="/products"
            className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg"
          >
            View All Products
          </Button>
        </div>
      </section>

      <section className="mt-14 space-y-6">
        <SectionHeader title="New Arrival" />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 min-h-[500px]">
          {/* CELL 1 — Large left: PlayStation 5 */}
          <div
            className="relative overflow-hidden rounded-xl min-h-[500px] flex flex-col justify-end p-7"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=800&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black/55 rounded-xl" />
            <div className="relative z-10 text-white space-y-2">
              <p className="text-sm text-zinc-300">New Release</p>
              <h3 className="text-2xl font-bold">PlayStation 5</h3>
              <p className="text-sm text-zinc-300">
                Black and White version of the PS5 coming out on sale.
              </p>
              <button className="mt-3 border border-white text-white text-sm px-5 py-2 rounded-lg hover:bg-white hover:text-black transition">
                Shop Now
              </button>
            </div>
          </div>

          {/* CELL 2 — Right column: 3 stacked */}
          <div className="grid grid-rows-3 gap-4 min-h-[500px]">
            {/* Women's Collections */}
            <div
              className="relative overflow-hidden rounded-xl flex flex-col justify-end p-5"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center top",
              }}
            >
              <div className="absolute inset-0 bg-black/45 rounded-xl" />
              <div className="relative z-10 text-white space-y-1">
                <p className="text-xs text-zinc-300">Featured</p>
                <h3 className="text-base font-bold">Women's Collections</h3>
                <p className="text-xs text-zinc-300">
                  Featured woman collections that give you another vibe.
                </p>
                <button className="mt-2 border border-white text-white text-xs px-4 py-1.5 rounded-lg hover:bg-white hover:text-black transition">
                  Shop Now
                </button>
              </div>
            </div>

            {/* Speakers */}
            <div
              className="relative overflow-hidden rounded-xl flex flex-col justify-end p-5"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-black/45 rounded-xl" />
              <div className="relative z-10 text-white space-y-1">
                <h3 className="text-base font-bold">Speakers</h3>
                <p className="text-xs text-zinc-300">Amazon wireless speakers</p>
                <button className="mt-2 border border-white text-white text-xs px-4 py-1.5 rounded-lg hover:bg-white hover:text-black transition">
                  Shop Now
                </button>
              </div>
            </div>

            {/* Perfume */}
            <div
              className="relative overflow-hidden rounded-xl flex flex-col justify-end p-5"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-black/45 rounded-xl" />
              <div className="relative z-10 text-white space-y-1">
                <h3 className="text-base font-bold">Perfume</h3>
                <p className="text-xs text-zinc-300">GUCCI INTENSE OUD EDP</p>
                <button className="mt-2 border border-white text-white text-xs px-4 py-1.5 rounded-lg hover:bg-white hover:text-black transition">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16 border-t border-zinc-200 dark:border-zinc-800 pt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
        <div className="flex flex-col items-center text-center gap-3">
          <div className="h-14 w-14 rounded-full bg-zinc-900 flex items-center justify-center border-4 border-zinc-700 text-2xl">
            🚚
          </div>
          <div>
            <p className="font-semibold text-zinc-900 dark:text-white">
              FREE AND FAST DELIVERY
            </p>
            <p className="text-sm text-zinc-500 mt-1">
              Free delivery for all orders over $140
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center text-center gap-3">
          <div className="h-14 w-14 rounded-full bg-zinc-900 flex items-center justify-center border-4 border-zinc-700 text-2xl">
            🎧
          </div>
          <div>
            <p className="font-semibold text-zinc-900 dark:text-white">
              24/7 CUSTOMER SERVICE
            </p>
            <p className="text-sm text-zinc-500 mt-1">
              Friendly 24/7 customer support
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center text-center gap-3">
          <div className="h-14 w-14 rounded-full bg-zinc-900 flex items-center justify-center border-4 border-zinc-700 text-2xl">
            🛡️
          </div>
          <div>
            <p className="font-semibold text-zinc-900 dark:text-white">
              MONEY BACK GUARANTEE
            </p>
            <p className="text-sm text-zinc-500 mt-1">
              We return money within 30 days
            </p>
          </div>
          </div>
        </section>
      </main>
    </ProtectedRoute>
  );
}
