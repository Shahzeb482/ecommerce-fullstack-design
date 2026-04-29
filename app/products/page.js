import Link from "next/link";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

function Breadcrumbs() {
  return (
    <nav className="text-sm text-zinc-500">
      <Link href="/" className="hover:text-zinc-900 dark:hover:text-white">
        Home
      </Link>
      <span className="mx-2">/</span>
      <span className="text-zinc-700 dark:text-zinc-200">Products</span>
    </nav>
  );
}

function FilterGroup({ title, children }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
      <div className="space-y-2 text-sm text-zinc-700 dark:text-zinc-200">{children}</div>
    </div>
  );
}

export default function ProductsPage() {
  const items = products;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">All Products</h1>
          <div className="mt-2">
            <Breadcrumbs />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="w-full sm:w-64">
            <Input placeholder="Search (UI only)..." />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-zinc-500">Sort by:</span>
            <select className="h-10 rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Rating</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-6 lg:flex-row">
        <aside className="lg:w-1/4">
          <details className="rounded-xl border border-zinc-200 bg-white p-5 lg:hidden dark:border-zinc-800 dark:bg-zinc-950">
            <summary className="cursor-pointer list-none text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Filters
            </summary>
            <div className="mt-5 space-y-6">
              <FilterGroup title="Category">
                {["Electronics", "Fashion", "Home", "Sports"].map((v) => (
                  <label key={v} className="flex items-center gap-2">
                    <input type="checkbox" className="h-4 w-4 accent-red-500" />
                    <span>{v}</span>
                  </label>
                ))}
              </FilterGroup>

              <FilterGroup title="Price Range">
                <div className="grid gap-2">
                  <Input placeholder="Min" />
                  <Input placeholder="Max" />
                  <Button variant="primary" className="w-full sm:w-auto">
                    Apply
                  </Button>
                </div>
              </FilterGroup>

              <FilterGroup title="Rating">
                {[5, 4, 3].map((r) => (
                  <label key={r} className="flex items-center gap-2">
                    <input type="checkbox" className="h-4 w-4 accent-red-500" />
                    <span>{r}★ & up</span>
                  </label>
                ))}
              </FilterGroup>
            </div>
          </details>

          <div className="hidden h-fit rounded-xl border border-zinc-200 bg-white p-5 lg:block dark:border-zinc-800 dark:bg-zinc-950">
            <div className="space-y-6">
              <FilterGroup title="Category">
                {["Electronics", "Fashion", "Home", "Sports"].map((v) => (
                  <label key={v} className="flex items-center gap-2">
                    <input type="checkbox" className="h-4 w-4 accent-red-500" />
                    <span>{v}</span>
                  </label>
                ))}
              </FilterGroup>

              <FilterGroup title="Price Range">
                <div className="grid gap-2">
                  <Input placeholder="Min" />
                  <Input placeholder="Max" />
                  <Button variant="primary" className="w-full sm:w-auto">
                    Apply
                  </Button>
                </div>
              </FilterGroup>

              <FilterGroup title="Rating">
                {[5, 4, 3].map((r) => (
                  <label key={r} className="flex items-center gap-2">
                    <input type="checkbox" className="h-4 w-4 accent-red-500" />
                    <span>{r}★ & up</span>
                  </label>
                ))}
              </FilterGroup>
            </div>
          </div>
        </aside>

        <section className="lg:w-3/4">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between">
            <p className="text-sm text-zinc-500">Showing 1–12 of 12</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                Prev
              </Button>
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  className={`h-9 w-9 rounded-lg border text-sm ${
                    n === 1
                      ? "border-red-500 bg-red-500 text-white"
                      : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  }`}
                  type="button"
                >
                  {n}
                </button>
              ))}
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

